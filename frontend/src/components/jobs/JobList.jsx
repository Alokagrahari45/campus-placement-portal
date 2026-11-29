import React from 'react';
import JobCard from './JobCard';
import { JobCardSkeleton } from '../common/LoadingSkeleton';
import EmptyState from '../common/EmptyState';
import { Briefcase } from 'lucide-react';

const JobList = ({
  jobs = [],
  loading = false,
  onBookmark,
  bookmarkedIds = new Set(),
  showEligibility = false,
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <JobCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="card">
        <EmptyState
          icon={Briefcase}
          title="No opportunities found"
          description="Try adjusting your search criteria or clear active filters to discover more openings."
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {jobs.map((job) => (
        <JobCard
          key={job._id}
          job={job}
          onBookmark={onBookmark}
          isBookmarked={bookmarkedIds.has(job._id)}
          showEligibility={showEligibility}
        />
      ))}
    </div>
  );
};

export default JobList;
