import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { getRoleDashboard } from '../utils/helpers';

const RoleRoute = ({ roles, children }) => {
  const { user, role } = useAuth();

  if (!user) return null;

  if (!roles.includes(role)) {
    return <Navigate to={getRoleDashboard(role)} replace />;
  }

  return children;
};

export default RoleRoute;
