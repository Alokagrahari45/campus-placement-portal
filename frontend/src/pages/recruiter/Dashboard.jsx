import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Users,
  CheckCircle,
  Calendar,
  Award,
  PlusSquare,
  ArrowRight,
  Download,
} from 'lucide-react';
import { recruiterService } from '../../services/recruiter.service';
import useAuth from '../../hooks/useAuth';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/applications/StatusBadge';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const RecruiterDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await recruiterService.getDashboard();
        setDashboardData(res.data?.data);
      } catch (err) {
        toast.error('Failed to load recruiter stats');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  const stats = dashboardData?.stats || {
    totalJobs: 0,
    totalApplicants: 0,
    shortlisted: 0,
    selected: 0,
  };

  const recentApps = dashboardData?.recentApplications || [];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="card bg-gradient-to-r from-purple-950 via-purple-900 to-primary-900 text-white border-0 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Recruiter Command Center 🚀
            </h1>
            <p className="text-purple-200 text-sm max-w-xl">
              Publish campus requisitions, review qualified applicants, schedule interview rounds, and submit hiring outcomes.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/recruiter/jobs/create"
              className="btn-primary bg-white text-purple-950 hover:bg-purple-50 text-sm font-semibold shadow-md"
            >
              <PlusSquare className="w-4 h-4 mr-1 text-purple-700" /> Post New Opening
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Active Requisitions"
          value={stats.totalJobs}
          icon={Briefcase}
          color="purple"
        />
        <StatCard
          title="Total Candidates"
          value={stats.totalApplicants}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Shortlisted"
          value={stats.shortlisted}
          icon={CheckCircle}
          color="yellow"
        />
        <StatCard
          title="Hired / Selected"
          value={stats.selected}
          icon={Award}
          color="green"
        />
      </div>

      {/* Recent Applications Feed */}
      <div className="card space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <h3 className="section-title text-base">Incoming Candidate Applications</h3>
          <Link
            to="/recruiter/jobs"
            className="text-xs text-primary-600 font-semibold hover:underline flex items-center gap-1"
          >
            Review By Job <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentApps.length === 0 ? (
          <div className="py-8 text-center text-xs text-gray-400">
            No applicant activity recorded yet. Post an opening to start receiving submissions.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase font-semibold">
                <tr>
                  <th className="px-4 py-3">Applicant Name</th>
                  <th className="px-4 py-3">Job Applied</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Submission Date</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentApps.map((app) => (
                  <tr key={app._id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-semibold text-gray-900">
                      {app.student?.name || 'Candidate'}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {app.job?.title || 'Job Opening'}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="px-4 py-3 text-gray-400">
                      {formatDate(app.appliedAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        to={`/recruiter/jobs/${app.job?._id || app.job}/applicants`}
                        className="text-primary-600 font-semibold hover:underline"
                      >
                        Evaluate
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecruiterDashboard;
