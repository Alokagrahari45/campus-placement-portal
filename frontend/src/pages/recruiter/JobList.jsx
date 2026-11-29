import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusSquare, Users, Edit3, Trash2, Calendar, MapPin, Eye } from 'lucide-react';
import { recruiterService } from '../../services/recruiter.service';
import { jobService } from '../../services/job.service';
import Badge from '../../components/common/Badge';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const RecruiterJobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await recruiterService.getJobs();
      setJobs(res.data?.data || []);
    } catch (err) {
      toast.error('Failed to load job listings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleCloseJob = async (id) => {
    if (!window.confirm('Are you sure you want to close this job listing?')) return;
    try {
      await jobService.delete(id);
      toast.success('Job closed successfully');
      fetchJobs();
    } catch {
      toast.error('Failed to close job');
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Manage Job Openings</h1>
          <p className="text-xs text-gray-500 mt-1">
            Review active campus hiring requisitions and evaluate applicant funnels
          </p>
        </div>
        <Link to="/recruiter/jobs/create" className="btn-primary text-xs py-2 px-3">
          <PlusSquare className="w-4 h-4 mr-1" /> Post New Job
        </Link>
      </div>

      {jobs.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={PlusSquare}
            title="No job postings yet"
            description="Create your first job or internship opportunity to attract top CSE talent."
          />
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-primary-200 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-gray-900 text-base">{job.title}</h3>
                  <Badge
                    variant={
                      job.status === 'active'
                        ? 'success'
                        : job.status === 'pending_approval'
                        ? 'warning'
                        : 'default'
                    }
                    size="sm"
                  >
                    <span className="capitalize">{job.status.replace('_', ' ')}</span>
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  <span className="capitalize font-medium text-gray-700">
                    {job.jobType?.replace('_', ' ')} • {job.workMode}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" /> {job.location || 'Pan-India'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" /> Deadline: {formatDate(job.deadline)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end md:self-center">
                <Link
                  to={`/recruiter/jobs/${job._id}/applicants`}
                  className="btn-primary text-xs py-1.5 px-3"
                >
                  <Users className="w-3.5 h-3.5 mr-1" /> View Applicants
                </Link>
                <Link
                  to={`/recruiter/jobs/${job._id}/edit`}
                  className="btn-secondary text-xs p-2"
                  title="Edit Opening"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </Link>
                {job.status !== 'closed' && (
                  <button
                    onClick={() => handleCloseJob(job._id)}
                    className="btn-danger text-xs p-2"
                    title="Close Job"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecruiterJobList;
