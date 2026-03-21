import { Navigate, Outlet, useLocation } from '@tanstack/react-router';
import { useAuth } from '@/features/auth/context/AuthContext';
import { PageSkeleton } from '@/components/PageSkeleton';

export function RequireAuth() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <PageSkeleton />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" search={{ redirect: location.pathname }} />;
  }

  return <Outlet />;
}
