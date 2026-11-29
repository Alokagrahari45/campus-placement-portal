import React, { useState, useEffect } from 'react';
import { Search, Building, Briefcase, X, Sparkles } from 'lucide-react';
import { jobService } from '../../services/job.service';
import { studentService } from '../../services/student.service';
import JobList from '../../components/jobs/JobList';
import JobFilters from '../../components/jobs/JobFilters';
import SearchInput from '../../components/common/SearchInput';
import Pagination from '../../components/common/Pagination';
import usePagination from '../../hooks/usePagination';
import useDebounce from '../../hooks/useDebounce';
import toast from 'react-hot-toast';

const DEFAULT_FILTERS = {
  company: '',
  jobType: '',
  workMode: '',
  minSalary: '',
  location: '',
  sortBy: 'latest',
};

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [totalJobs, setTotalJobs] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const debouncedSearch = useDebounce(searchTerm, 350);

  const {
    currentPage,
    totalPages,
    paginationRange,
    goToPage,
    hasNextPage,
    hasPrevPage,
  } = usePagination({
    totalItems: totalJobs,
    itemsPerPage: 9,
  });

  // Pre-load student's bookmarked job IDs so icons display accurately
  useEffect(() => {
    studentService
      .getBookmarks()
      .then((res) => {
        const list = res.data?.data || [];
        const ids = new Set(
          list
            .filter((b) => b && (b.job?._id || b.job || b._id))
            .map((b) => b.job?._id || b.job || b._id)
        );
        setBookmarkedIds(ids);
      })
      .catch(() => {});
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 9,
        search: debouncedSearch || undefined,
        ...filters,
      };

      // clean undefined or empty values
      Object.keys(params).forEach((k) => !params[k] && delete params[k]);

      const res = await jobService.getAll(params);
      const data = res.data?.data || [];
      const meta = res.data?.pagination || { total: data.length };
      setJobs(data);
      setTotalJobs(meta.total || data.length);
    } catch (err) {
      toast.error('Failed to load opportunities');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [debouncedSearch, filters, currentPage]);

  const handleBookmarkToggle = async (jobId) => {
    const isBookmarked = bookmarkedIds.has(jobId);
    try {
      if (isBookmarked) {
        await studentService.removeBookmark(jobId);
        setBookmarkedIds((prev) => {
          const next = new Set(prev);
          next.delete(jobId);
          return next;
        });
        toast.success('Bookmark removed');
      } else {
        await studentService.addBookmark(jobId);
        setBookmarkedIds((prev) => new Set(prev).add(jobId));
        toast.success('Saved to Bookmarks');
      }
    } catch (err) {
      toast.error('Bookmark action failed');
    }
  };

  const removeFilter = (key) => {
    setFilters((prev) => ({ ...prev, [key]: '' }));
  };

  const activeFilterCount = Object.keys(filters).filter(
    (k) => k !== 'sortBy' && filters[k]
  ).length;

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="page-title">Explore Opportunities</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary-50 text-primary-700 border border-primary-200">
              {totalJobs} Openings
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Verified campus placements & internship drives with direct career links
          </p>
        </div>
        <div className="w-full sm:w-80">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search company (Google), role, or skills..."
          />
        </div>
      </div>

      {/* Active filters pill bar */}
      {(activeFilterCount > 0 || searchTerm) && (
        <div className="flex flex-wrap items-center gap-2 pt-1 pb-1">
          <span className="text-xs font-semibold text-gray-500">Active filters:</span>
          {searchTerm && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-gray-200 text-gray-700 rounded-md text-xs font-medium shadow-sm">
              Search: "{searchTerm}"
              <button onClick={() => setSearchTerm('')} className="hover:text-red-500">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.company && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary-50 border border-primary-200 text-primary-700 rounded-md text-xs font-medium shadow-sm">
              <Building className="w-3 h-3" /> {filters.company}
              <button onClick={() => removeFilter('company')} className="hover:text-red-500">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.jobType && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-purple-50 border border-purple-200 text-purple-700 rounded-md text-xs font-medium shadow-sm">
              <Briefcase className="w-3 h-3" /> {filters.jobType === 'full_time' ? 'Full Time' : 'Internship'}
              <button onClick={() => removeFilter('jobType')} className="hover:text-red-500">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.workMode && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 border border-gray-200 text-gray-700 rounded-md text-xs font-medium">
              Mode: {filters.workMode}
              <button onClick={() => removeFilter('workMode')} className="hover:text-red-500">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.minSalary && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-md text-xs font-medium">
              Min: ₹{(parseInt(filters.minSalary) / 100000).toFixed(0)} LPA
              <button onClick={() => removeFilter('minSalary')} className="hover:text-red-500">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.location && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 border border-gray-200 text-gray-700 rounded-md text-xs font-medium">
              Location: {filters.location}
              <button onClick={() => removeFilter('location')} className="hover:text-red-500">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          <button
            onClick={() => {
              setFilters(DEFAULT_FILTERS);
              setSearchTerm('');
            }}
            className="text-xs text-red-600 hover:underline font-medium ml-1"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main Grid: Filters + Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        <div className="lg:col-span-1">
          <JobFilters
            filters={filters}
            onChange={setFilters}
            onReset={() => {
              setFilters(DEFAULT_FILTERS);
              setSearchTerm('');
            }}
          />
        </div>

        <div className="lg:col-span-3 space-y-6">
          <JobList
            jobs={jobs}
            loading={loading}
            onBookmark={handleBookmarkToggle}
            bookmarkedIds={bookmarkedIds}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            paginationRange={paginationRange}
            onPageChange={goToPage}
            hasNextPage={hasNextPage}
            hasPrevPage={hasPrevPage}
          />
        </div>
      </div>
    </div>
  );
};

export default Jobs;
