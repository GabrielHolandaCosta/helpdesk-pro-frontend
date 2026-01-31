import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ProtectedRoute } from './ProtectedRoute';
import { ROUTES } from '@/core/constants';
import { useAuthStore } from '@/store/authStore';

// Pages
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage';
import { TicketListPage } from '@/features/tickets/pages/TicketListPage';
import { TicketDetailPage } from '@/features/tickets/pages/TicketDetailPage';
import { CreateTicketPage } from '@/features/tickets/pages/CreateTicketPage';
import { NotFoundPage } from '@/shared/pages/NotFoundPage';
import { ForbiddenPage } from '@/shared/pages/ForbiddenPage';
import { Layout } from '@/shared/components/Layout';

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore();
  if (isAuthenticated()) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }
  return <>{children}</>;
};

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path={ROUTES.LOGIN} element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        } />

        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<DashboardPage />} />
          <Route path={ROUTES.TICKETS} element={<TicketListPage />} />
          <Route path={ROUTES.CREATE_TICKET} element={<CreateTicketPage />} />
          <Route path={ROUTES.TICKET_DETAIL} element={<TicketDetailPage />} />
        </Route>

        <Route path={ROUTES.FORBIDDEN} element={<ForbiddenPage />} />
        <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
