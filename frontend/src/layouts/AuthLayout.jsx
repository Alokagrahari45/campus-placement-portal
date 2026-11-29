import { Outlet, Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { getRoleDashboard } from '../utils/helpers';

const AuthLayout = () => {
  const { isAuthenticated, role } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={getRoleDashboard(role)} replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
