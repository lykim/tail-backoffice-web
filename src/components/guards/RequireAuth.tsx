import { Navigate, Outlet, useLocation } from '@tanstack/react-router';
import { useAuth } from '@/features/auth/context/AuthContext';

export function RequireAuth() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" search={{ redirect: location.pathname }} />;
  }

  return <Outlet />;
}
