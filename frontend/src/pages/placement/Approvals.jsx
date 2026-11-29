import React, { useState, useEffect } from 'react';
import { Check, X, Building2, MapPin, Calendar, FileText } from 'lucide-react';
import { placementService } from '../../services/placement.service';
import Badge from '../../components/common/Badge';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const PlacementApprovals = () => {
  const [pendingJobs, setPendingJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApprovals = async () => {
    setLoading(true);
    try {
      const res = await placementService.getApprovals();
      setPendingJobs(res.data?.data || []);
    } catch {
      toast.error('Failed to load pending queue');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovals();
  }, []);

  const handleApprove = async (jobId) => {
    try {
      await placementService.approveJob(jobId);
      toast.success('Job approved and published live to students!');
      fetchApprovals();
    } catch {
      toast.error('Approval failed');
    }
  };

  const handleReject = async (jobId) => {
    const reason = window.prompt('Specify institutional reason for rejecting this posting:');
    if (!reason) return;

    try {
      await placementService.rejectJob(jobId, reason);
      toast.success('Job requisition rejected');
      fetchApprovals();
    } catch {
      toast.error('Rejection failed');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Requisition Approval Queue</h1>
        <p className="text-xs text-gray-500 mt-1">
          Review corporate criteria, salary terms, and branch eligibility before publishing to students
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : pendingJobs.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Building2}
            title="All clear! No pending submissions"
            description="When corporate recruiters publish new job openings, they will appear here for verification."
          />
        </div>
      ) : (
        <div className="space-y-4">
          {pendingJobs.map((job) => (
            <div key={job._id} className="card p-5 space-y-4 hover:border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-primary-600 font-bold">
                    <Building2 className="w-5 h-5 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">{job.title}</h3>
                    <p className="text-xs text-primary-600 font-semibold">{job.company?.name || 'Recruiter'}</p>
                  </div>
                </div>

                <Badge variant="warning" size="sm">
                  Awaiting Verification
                </Badge>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-gray-600 bg-gray-50 p-3 rounded-xl">
                <div>
                  <span className="text-gray-400 block">Type</span>
                  <span className="font-semibold capitalize">{job.jobType?.replace('_', ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-400 block">Min CGPA</span>
                  <span className="font-semibold">{job.minCgpa || 'Any'}</span>
                </div>
                <div>
                  <span className="text-gray-400 block">Branches</span>
                  <span className="font-semibold">{job.eligibleBranches?.join(', ') || 'All'}</span>
                </div>
                <div>
                  <span className="text-gray-400 block">Deadline</span>
                  <span className="font-semibold">{formatDate(job.deadline)}</span>
                </div>
              </div>

              <p className="text-xs text-gray-600 line-clamp-2">{job.description}</p>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
                <button
                  onClick={() => handleReject(job._id)}
                  className="btn-danger text-xs py-1.5 px-3"
                >
                  <X className="w-3.5 h-3.5 mr-1" /> Reject Requisition
                </button>
                <button
                  onClick={() => handleApprove(job._id)}
                  className="btn-primary text-xs py-1.5 px-4"
                >
                  <Check className="w-3.5 h-3.5 mr-1" /> Approve & Publish Live
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlacementApprovals;
