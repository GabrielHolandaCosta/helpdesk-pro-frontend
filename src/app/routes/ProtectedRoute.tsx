import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { ROUTES } from '@/core/constants';

interface ProtectedRouteProps {
  children: ReactNode;
  requireSupport?: boolean;
}

export const ProtectedRoute = ({ children, requireSupport = false }: ProtectedRouteProps) => {
  const { isAuthenticated, isSupport } = useAuthStore();

  if (!isAuthenticated()) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  if (requireSupport && !isSupport()) {
    return <Navigate to={ROUTES.FORBIDDEN} replace />;
  }

  return <>{children}</>;
};
