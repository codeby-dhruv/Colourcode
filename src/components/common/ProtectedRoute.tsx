import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { ROUTES } from '@/constants/routes';
import type { UserRole } from '@/types';

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated || !user) {
    return <Navigate to={ROUTES.auth.login} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === 'admin') return <Navigate to={ROUTES.admin.dashboard} replace />;
    return <Navigate to={ROUTES.home} replace />;
  }

  return <Outlet />;
}

export function PublicRoute() {
  const { isAuthenticated, user } = useAuthStore();

  if (isAuthenticated && user) {
    if (user.role === 'admin') return <Navigate to={ROUTES.admin.dashboard} replace />;
    return <Navigate to={ROUTES.home} replace />;
  }

  return <Outlet />;
}

export function AuthInit({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
