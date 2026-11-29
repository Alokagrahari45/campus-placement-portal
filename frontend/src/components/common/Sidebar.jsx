import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Briefcase, FileText, Bookmark, Calendar,
  User, PlusSquare, Users, CheckSquare, BarChart2, LogOut,
  GraduationCap, Shield, Building2, ClipboardList, TrendingUp,
  X, Award,
} from 'lucide-react';
import clsx from 'clsx';
import useAuth from '../../hooks/useAuth';
import { getInitials } from '../../utils/helpers';

const navConfig = {
  student: [
    { label: 'Dashboard', icon: LayoutDashboard, to: '/student/dashboard' },
    { label: 'Browse Jobs', icon: Briefcase, to: '/student/jobs' },
    { label: 'My Applications', icon: FileText, to: '/student/applications' },
    { label: 'Bookmarks', icon: Bookmark, to: '/student/bookmarks' },
    { label: 'Interviews', icon: Calendar, to: '/student/interviews' },
    { label: 'Profile', icon: User, to: '/student/profile' },
  ],
  recruiter: [
    { label: 'Dashboard', icon: LayoutDashboard, to: '/recruiter/dashboard' },
    { label: 'My Jobs', icon: Briefcase, to: '/recruiter/jobs' },
    { label: 'Post Job', icon: PlusSquare, to: '/recruiter/jobs/create' },
    { label: 'Applicants', icon: Users, to: '/recruiter/applicants' },
    { label: 'Interviews', icon: Calendar, to: '/recruiter/interviews' },
  ],
  placement_officer: [
    { label: 'Dashboard', icon: LayoutDashboard, to: '/placement/dashboard' },
    { label: 'Approvals', icon: CheckSquare, to: '/placement/approvals' },
    { label: 'Drives', icon: Award, to: '/placement/drives' },
    { label: 'Reports', icon: BarChart2, to: '/placement/reports' },
    { label: 'Students', icon: GraduationCap, to: '/placement/students' },
  ],
  admin: [
    { label: 'Dashboard', icon: LayoutDashboard, to: '/admin/dashboard' },
    { label: 'Users', icon: Users, to: '/admin/users' },
    { label: 'Departments', icon: Building2, to: '/admin/departments' },
    { label: 'Analytics', icon: TrendingUp, to: '/admin/analytics' },
    { label: 'Audit Logs', icon: ClipboardList, to: '/admin/audit-logs' },
  ],
};

const roleBadgeColor = {
  student: 'bg-primary-600',
  recruiter: 'bg-secondary-600',
  placement_officer: 'bg-success-600',
  admin: 'bg-danger-600',
};

const roleLabel = {
  student: 'Student',
  recruiter: 'Recruiter',
  placement_officer: 'P. Officer',
  admin: 'Admin',
};

const Sidebar = ({ role, isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = navConfig[role] || [];

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={clsx(
          'fixed lg:static inset-y-0 left-0 z-30 w-64 bg-gray-900 flex flex-col transition-transform duration-300',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-gray-800 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-sm leading-tight">
              Campus<br />
              <span className="text-primary-400">Portal</span>
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-gray-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-1">
          {links.map(({ label, icon: Icon, to }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => onClose?.()}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                )
              }
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User Info */}
        <div className="border-t border-gray-800 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-semibold">
                {getInitials(user?.name || user?.firstName + ' ' + user?.lastName)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">
                {user?.name || `${user?.firstName} ${user?.lastName}`}
              </p>
              <span
                className={clsx(
                  'text-xs text-white px-2 py-0.5 rounded-full inline-block mt-0.5',
                  roleBadgeColor[role] || 'bg-gray-600'
                )}
              >
                {roleLabel[role] || role}
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors text-sm"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
