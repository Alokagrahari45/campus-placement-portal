import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Briefcase,
  Building2,
  FileText,
  Shield,
  Activity,
  Award,
  ArrowRight,
} from 'lucide-react';
import { adminService } from '../../services/admin.service';
import StatCard from '../../components/common/StatCard';
import TrendChart from '../../components/charts/TrendChart';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const res = await adminService.getDashboard();
        setData(res.data?.data);
      } catch (err) {
        toast.error('Failed to load admin metrics');
      } finally {
        setLoading(false);
      }
    };

    fetchAdminStats();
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

  const stats = data?.stats || {
    totalUsers: 0,
    totalStudents: 0,
    totalRecruiters: 0,
    totalJobs: 0,
    totalApplications: 0,
    selectedCount: 0,
    totalDepartments: 6,
  };

  const recentUsers = data?.recentUsers || [];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="card bg-gradient-to-r from-red-950 via-gray-900 to-primary-950 text-white border-0 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Enterprise System Administration 🛡️
            </h1>
            <p className="text-gray-300 text-sm max-w-xl">
              Platform-wide control: user access management, role delegation, security audit inspection, and academic department configuration.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/admin/users"
              className="btn-primary bg-white text-gray-900 hover:bg-gray-100 text-sm font-semibold shadow-md"
            >
              <Users className="w-4 h-4 mr-1 text-primary-600" /> Manage Users ({stats.totalUsers})
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Registered Students"
          value={stats.totalStudents}
          icon={Users}
          color="purple"
        />
        <StatCard
          title="Partner Recruiters"
          value={stats.totalRecruiters}
          icon={Building2}
          color="yellow"
        />
        <StatCard
          title="Total Applications"
          value={stats.totalApplications}
          icon={FileText}
          color="green"
        />
      </div>

      {/* Grid: Recent Registrations & System Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="section-title text-base">Recent Platform Registrations</h3>
            <Link
              to="/admin/users"
              className="text-xs text-primary-600 font-semibold hover:underline flex items-center gap-1"
            >
              All Users <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase font-semibold">
                <tr>
                  <th className="px-4 py-2.5">Name</th>
                  <th className="px-4 py-2.5">Email</th>
                  <th className="px-4 py-2.5">Role</th>
                  <th className="px-4 py-2.5">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentUsers.map((u) => (
                  <tr key={u._id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-2.5 font-semibold text-gray-900">{u.name}</td>
                    <td className="px-4 py-2.5 text-gray-600">{u.email}</td>
                    <td className="px-4 py-2.5 capitalize font-medium text-primary-600">{u.role}</td>
                    <td className="px-4 py-2.5 text-gray-400">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Activity */}
        <div className="card space-y-4">
          <h3 className="section-title text-base">Quick Administration</h3>
          <div className="space-y-2">
            <Link
              to="/admin/departments"
              className="p-3 rounded-xl border border-gray-100 hover:border-primary-200 bg-gray-50 flex items-center justify-between text-xs font-semibold text-gray-800 transition-colors"
            >
              <span>Manage Academic Departments</span>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </Link>
            <Link
              to="/admin/audit-logs"
              className="p-3 rounded-xl border border-gray-100 hover:border-primary-200 bg-gray-50 flex items-center justify-between text-xs font-semibold text-gray-800 transition-colors"
            >
              <span>Review Security Audit Trails</span>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </Link>
            <Link
              to="/admin/analytics"
              className="p-3 rounded-xl border border-gray-100 hover:border-primary-200 bg-gray-50 flex items-center justify-between text-xs font-semibold text-gray-800 transition-colors"
            >
              <span>Comprehensive System Analytics</span>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
