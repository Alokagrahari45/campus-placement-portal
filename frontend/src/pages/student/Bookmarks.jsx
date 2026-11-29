import React, { useState, useEffect } from 'react';
import { studentService } from '../../services/student.service';
import JobList from '../../components/jobs/JobList';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import EmptyState from '../../components/common/EmptyState';
import { Bookmark } from 'lucide-react';
import toast from 'react-hot-toast';

const Bookmarks = () => {
  const [bookmarkedJobs, setBookmarkedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookmarks = async () => {
    setLoading(true);
    try {
      const res = await studentService.getBookmarks();
      const list = res.data?.data || [];
      // If bookmark doc wraps job, filter out any null/deleted jobs:
      const formatted = list
        .filter((b) => b && (b.job || b._id))
        .map((b) => (b.job ? b.job : b));
      setBookmarkedJobs(formatted);
    } catch (err) {
      toast.error('Failed to load bookmarks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const handleRemoveBookmark = async (jobId) => {
    try {
      await studentService.removeBookmark(jobId);
      setBookmarkedJobs((prev) => prev.filter((j) => j._id !== jobId));
      toast.success('Bookmark removed');
    } catch (err) {
      toast.error('Action failed');
    }
  };

  const bookmarkedIds = new Set(bookmarkedJobs.map((j) => j._id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Saved Opportunities</h1>
        <p className="text-xs text-gray-500 mt-1">
          Review positions you've shortlisted to prepare your applications
        </p>
      </div>

      <JobList
        jobs={bookmarkedJobs}
        loading={loading}
        onBookmark={handleRemoveBookmark}
        bookmarkedIds={bookmarkedIds}
      />
    </div>
  );
};

export default Bookmarks;
