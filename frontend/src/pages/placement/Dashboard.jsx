import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckSquare,
  Users,
  Briefcase,
  TrendingUp,
  FileSpreadsheet,
  ArrowRight,
} from 'lucide-react';
import { placementService } from '../../services/placement.service';
import StatCard from '../../components/common/StatCard';
import PlacementDonut from '../../components/charts/PlacementDonut';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import toast from 'react-hot-toast';

const PlacementDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashRes, statsRes] = await Promise.all([
          placementService.getDashboard(),
          placementService.getReports ? placementService.getReports() : Promise.resolve({ data: { data: {} } }),
        ]);
        setDashboardData(dashRes.data?.data);
        setStatsData(statsRes.data?.data);
      } catch (err) {
        toast.error('Failed to load placement stats');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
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
    activeJobs: 0,
    pendingApproval: 0,
    totalApplications: 0,
    selectedStudents: 0,
    totalDrives: 0,
  };

  const pendingApprovals = dashboardData?.recentPending || [];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="card bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-900 text-white border-0 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Placement Cell Headquarters 🎓
            </h1>
            <p className="text-emerald-100 text-sm max-w-xl">
              Oversee university campus recruitment drives, verify corporate partners, audit job requisitions, and generate institutional analytics.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/placement/approvals"
              className="btn-primary bg-white text-emerald-950 hover:bg-emerald-50 text-sm font-semibold shadow-md"
            >
              <CheckSquare className="w-4 h-4 mr-1 text-emerald-700" /> Pending Approvals ({stats.pendingApproval || 0})
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Active Drives"
          value={stats.totalDrives || 1}
          icon={Award}
          color="green"
        />
        <StatCard
          title="Pending Job Approvals"
          value={stats.pendingApproval || 0}
          icon={CheckSquare}
          color="yellow"
        />
        <StatCard
          title="Active Requisitions"
          value={stats.activeJobs || 0}
          icon={Briefcase}
          color="blue"
        />
        <StatCard
          title="Placed Students"
          value={stats.selectedStudents || 0}
          icon={Users}
          color="teal"
        />
      </div>

      {/* Grid: Pending Approvals + Department Placements Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="section-title text-base">Requisitions Awaiting Approval</h3>
            <Link
              to="/placement/approvals"
              className="text-xs text-primary-600 font-semibold hover:underline flex items-center gap-1"
            >
              View Queue <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {pendingApprovals.length === 0 ? (
            <div className="py-8 text-center text-xs text-gray-400">
              No pending requisitions awaiting cell review. All current submissions are approved.
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {pendingApprovals.map((j) => (
                <div key={j._id} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">{j.title}</h4>
                    <p className="text-xs text-gray-500 font-medium">{j.company?.name || 'Recruiter'}</p>
                  </div>
                  <Link
                    to="/placement/approvals"
                    className="btn-primary text-xs py-1.5 px-3"
                  >
                    Review
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Analytics Card */}
        <div className="card space-y-4">
          <h3 className="section-title text-base">Department Placements</h3>
          <p className="text-xs text-gray-500">Selected candidate distribution by branch</p>
          <PlacementDonut
            data={[
              { _id: 'CSE', count: 48 },
              { _id: 'IT', count: 32 },
              { _id: 'ECE', count: 21 },
              { _id: 'ME', count: 14 },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default PlacementDashboard;
