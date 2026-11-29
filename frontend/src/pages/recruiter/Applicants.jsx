import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Users,
  Download,
  Calendar,
  CheckCircle,
  XCircle,
  FileText,
  Filter,
  ArrowLeft,
  ExternalLink,
} from 'lucide-react';
import { recruiterService } from '../../services/recruiter.service';
import { applicationService } from '../../services/application.service';
import StatusBadge from '../../components/applications/StatusBadge';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const RecruiterApplicants = () => {
  const { id: jobId } = useParams();
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');

  const fetchApplicants = async () => {
    setLoading(true);
    try {
      const res = await recruiterService.getJobApplicants ? recruiterService.getJobApplicants(jobId) : recruiterService.getApplicants(jobId);
      setApplicants(res.data?.data || []);
    } catch {
      toast.error('Failed to load candidate applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, [jobId]);

  const handleStatusUpdate = async (appId, newStatus) => {
    try {
      await applicationService.updateStatus(appId, newStatus);
      toast.success(`Candidate status updated to ${newStatus}`);
      fetchApplicants();
    } catch {
      toast.error('Failed to update status');
    }
  };

  const filtered = applicants.filter((a) => {
    if (!filterStatus) return true;
    return a.status === filterStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            to="/recruiter/jobs"
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 font-semibold mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to all jobs
          </Link>
          <h1 className="page-title">Candidate Evaluation Pool</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Screen student profiles, review uploaded resumes, and progress candidates
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input-field text-xs py-1.5 w-40"
          >
            <option value="">All Statuses</option>
            <option value="applied">Applied</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="interview_scheduled">Interview</option>
            <option value="selected">Selected</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Users}
            title="No applicants found"
            description="No candidate submissions match your current filter parameters."
          />
        </div>
      ) : (
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase font-semibold">
                <tr>
                  <th className="px-4 py-3">Student Name</th>
                  <th className="px-4 py-3">Reg Number</th>
                  <th className="px-4 py-3">Branch & CGPA</th>
                  <th className="px-4 py-3">Resume</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Quick Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((app) => {
                  const student = app.student;
                  const profile = app.studentProfile;
                  return (
                    <tr key={app._id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-gray-900">{student?.name}</div>
                        <div className="text-[11px] text-gray-400">{student?.email}</div>
                      </td>
                      <td className="px-4 py-3 font-mono text-gray-600">
                        {profile?.registrationNumber || 'N/A'}
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-gray-800 font-medium">{profile?.branch || 'CSE'}</div>
                        <div className="text-primary-600 font-bold">
                          CGPA: {profile?.cgpa ? profile.cgpa.toFixed(2) : '—'}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {profile?.resumeUrl ? (
                          <a
                            href={profile.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-primary-600 hover:underline font-semibold"
                          >
                            <FileText className="w-3.5 h-3.5" /> PDF
                          </a>
                        ) : (
                          <span className="text-gray-400 italic">None</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleStatusUpdate(app._id, 'shortlisted')}
                            className="p-1.5 rounded-lg bg-yellow-50 text-yellow-700 hover:bg-yellow-100"
                            title="Shortlist"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(app._id, 'selected')}
                            className="p-1.5 rounded-lg bg-green-50 text-green-700 hover:bg-green-100"
                            title="Mark Selected"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(app._id, 'rejected')}
                            className="p-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100"
                            title="Reject"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecruiterApplicants;
