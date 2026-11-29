import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  FileText,
  CheckCircle,
  Calendar,
  Award,
  ArrowRight,
  AlertCircle,
  Clock,
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { studentService } from '../../services/student.service';
import { jobService } from '../../services/job.service';
import { applicationService } from '../../services/application.service';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/applications/StatusBadge';
import ApplicationsChart from '../../components/charts/ApplicationsChart';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import { formatDate } from '../../utils/helpers';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [availableJobsCount, setAvailableJobsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [profRes, appRes, jobsRes] = await Promise.all([
          studentService.getProfile().catch(() => ({ data: { data: null } })),
          applicationService.getMyApplications().catch(() => ({ data: { data: [] } })),
          jobService.getAll({ limit: 1 }).catch(() => ({ data: { pagination: { total: 0 } } })),
        ]);

        const profileData = profRes.data.data;
        const apps = appRes.data.data || [];
        setProfile(profileData);
        setApplications(apps);
        setAvailableJobsCount(jobsRes.data?.pagination?.total || 0);
      } catch (err) {
        console.error('Error loading student dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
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

  const shortlistedCount = applications.filter((a) => a.status === 'shortlisted').length;
  const interviewCount = applications.filter((a) => a.status === 'interview_scheduled').length;
  const selectedCount = applications.filter((a) => a.status === 'selected').length;

  // Profile completion calculation
  let completion = 40;
  if (profile?.skills?.length > 0) completion += 20;
  if (profile?.resumeUrl) completion += 20;
  if (profile?.projects?.length > 0) completion += 20;

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="card bg-gradient-to-r from-primary-900 via-primary-800 to-primary-700 text-white border-0 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {user?.name}! 👋
            </h1>
            <p className="text-primary-100 text-sm max-w-xl">
              Track your campus recruitment journey, review new high-paying openings, and prepare for scheduled interviews.
            </p>
          </div>
          <Link
            to="/student/jobs"
            className="btn-primary bg-white text-primary-900 hover:bg-primary-50 hover:text-primary-900 self-start md:self-center text-sm font-semibold shadow-md"
          >
            Browse Openings <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        {/* Profile completion bar */}
        {completion < 100 && (
          <div className="mt-6 pt-5 border-t border-primary-600/50">
            <div className="flex items-center justify-between text-xs text-primary-200 mb-2">
              <span>Profile Completion: {completion}%</span>
              <Link to="/student/profile" className="text-white underline font-semibold">
                Complete Profile
              </Link>
            </div>
            <div className="w-full h-2 bg-primary-950/40 rounded-full overflow-hidden">
              <div
                className="h-full bg-success-500 rounded-full transition-all duration-500"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Available Openings"
          value={availableJobsCount}
          icon={Briefcase}
          color="blue"
        />
        <StatCard
          title="My Applications"
          value={applications.length}
          icon={FileText}
          color="purple"
        />
        <StatCard
          title="Shortlisted"
          value={shortlistedCount}
          icon={CheckCircle}
          color="yellow"
        />
        <StatCard
          title="Final Selections"
          value={selectedCount}
          icon={Award}
          color="green"
        />
      </div>

      {/* Content Columns: Recent Applications + Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Applications */}
        <div className="card lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="section-title text-base">Recent Applications</h3>
            <Link
              to="/student/applications"
              className="text-xs text-primary-600 font-semibold hover:underline flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {applications.length === 0 ? (
            <div className="py-8 text-center text-xs text-gray-400">
              You haven't applied to any opportunities yet.
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {applications.slice(0, 5).map((app) => (
                <div
                  key={app._id}
                  className="py-3 flex items-center justify-between gap-4 hover:bg-gray-50/50 px-2 rounded-lg transition-colors"
                >
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-semibold text-gray-900">
                      {app.job?.title || 'Engineering Role'}
                    </h4>
                    <p className="text-xs text-gray-500">{app.job?.company?.name || 'Company'}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={app.status} />
                    <span className="text-[11px] text-gray-400 hidden sm:inline">
                      {formatDate(app.appliedAt)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Application Breakdown Chart */}
        <div className="card space-y-4">
          <h3 className="section-title text-base">Application Status</h3>
          <p className="text-xs text-gray-500">Distribution across evaluation phases</p>
          <ApplicationsChart
            data={[
              { status: 'Applied', count: applications.filter((a) => a.status === 'applied').length },
              { status: 'Shortlisted', count: shortlistedCount },
              { status: 'Interview', count: interviewCount },
              { status: 'Selected', count: selectedCount },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
