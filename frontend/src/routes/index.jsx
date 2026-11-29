import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';

// Layouts
import AuthLayout from '../layouts/AuthLayout';
import StudentLayout from '../layouts/StudentLayout';
import RecruiterLayout from '../layouts/RecruiterLayout';
import PlacementLayout from '../layouts/PlacementLayout';
import AdminLayout from '../layouts/AdminLayout';

// Public pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import Landing from '../pages/Landing';

// Student pages
import StudentDashboard from '../pages/student/Dashboard';
import StudentProfile from '../pages/student/Profile';
import StudentJobs from '../pages/student/Jobs';
import JobDetail from '../pages/student/JobDetail';
import MyApplications from '../pages/student/MyApplications';
import Bookmarks from '../pages/student/Bookmarks';
import StudentInterviews from '../pages/student/Interviews';

// Recruiter pages
import RecruiterDashboard from '../pages/recruiter/Dashboard';
import RecruiterJobList from '../pages/recruiter/JobList';
import CreateJob from '../pages/recruiter/CreateJob';
import EditJob from '../pages/recruiter/EditJob';
import Applicants from '../pages/recruiter/Applicants';
import RecruiterInterviews from '../pages/recruiter/Interviews';

// Placement pages
import PlacementDashboard from '../pages/placement/Dashboard';
import Approvals from '../pages/placement/Approvals';
import Drives from '../pages/placement/Drives';
import Reports from '../pages/placement/Reports';
import PlacementStudents from '../pages/placement/Students';

// Admin pages
import AdminDashboard from '../pages/admin/Dashboard';
import Users from '../pages/admin/Users';
import Departments from '../pages/admin/Departments';
import AuditLogs from '../pages/admin/AuditLogs';
import Analytics from '../pages/admin/Analytics';

const AppRoutes = () => {
  return (
    <Routes>
      {/* 
        Default Main Entry: When user opens http://localhost:5173/
        If not authenticated -> renders Login page directly
        If authenticated -> automatically redirects to their role dashboard
      */}
      <Route element={<AuthLayout />}>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      {/* Optional public landing page */}
      <Route path="/landing" element={<Landing />} />

      {/* Student workspace routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute>
            <RoleRoute roles={['student']}>
              <StudentLayout />
            </RoleRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="jobs" element={<StudentJobs />} />
        <Route path="jobs/:id" element={<JobDetail />} />
        <Route path="applications" element={<MyApplications />} />
        <Route path="bookmarks" element={<Bookmarks />} />
        <Route path="interviews" element={<StudentInterviews />} />
        <Route path="profile" element={<StudentProfile />} />
      </Route>

      {/* Recruiter workspace routes */}
      <Route
        path="/recruiter"
        element={
          <ProtectedRoute>
            <RoleRoute roles={['recruiter']}>
              <RecruiterLayout />
            </RoleRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<RecruiterDashboard />} />
        <Route path="jobs" element={<RecruiterJobList />} />
        <Route path="jobs/create" element={<CreateJob />} />
        <Route path="jobs/:id/edit" element={<EditJob />} />
        <Route path="applicants" element={<Applicants />} />
        <Route path="interviews" element={<RecruiterInterviews />} />
      </Route>

      {/* Placement Officer workspace routes */}
      <Route
        path="/placement"
        element={
          <ProtectedRoute>
            <RoleRoute roles={['placement_officer']}>
              <PlacementLayout />
            </RoleRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<PlacementDashboard />} />
        <Route path="approvals" element={<Approvals />} />
        <Route path="drives" element={<Drives />} />
        <Route path="reports" element={<Reports />} />
        <Route path="students" element={<PlacementStudents />} />
      </Route>

      {/* Admin workspace routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <RoleRoute roles={['admin']}>
              <AdminLayout />
            </RoleRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="departments" element={<Departments />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="audit-logs" element={<AuditLogs />} />
      </Route>

      {/* Fallback to single main URL */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
