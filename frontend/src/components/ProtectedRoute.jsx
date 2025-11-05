import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requireVerified = false }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (requireVerified && !user.isVerified) return <Navigate to="/verify-info" replace />;
  return children;
};

export default ProtectedRoute;
