import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { DRIVER_ROUTES } from './paths';
import { RoleGuard } from '@/components/shared/RoleGuard';
import { DriverLayout } from '@/features/driver/layout/DriverLayout';

const DriverHomePage = lazy(() => import('@/pages/driver/DriverHomePage'));
const DriverMissionsPage = lazy(() => import('@/pages/driver/DriverMissionsPage'));
const DriverMissionDetailPage = lazy(() => import('@/pages/driver/DriverMissionDetailPage'));
const DriverRevenuePage = lazy(() => import('@/pages/driver/DriverRevenuePage'));
const DriverMessagesPage = lazy(() => import('@/pages/driver/DriverMessagesPage'));
const DriverNotificationsPage = lazy(() => import('@/pages/driver/DriverNotificationsPage'));
const DriverSettingsPage = lazy(() => import('@/pages/driver/DriverSettingsPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-600 border-t-transparent" />
    </div>
  );
}

export function DriverRoutes() {
  return (
    <RoleGuard allowed="driver">
      <Routes>
        <Route element={<DriverLayout />}>
          <Route index element={<Navigate to={DRIVER_ROUTES.home} replace />} />
          <Route
            path="home"
            element={
              <Suspense fallback={<PageLoader />}>
                <DriverHomePage />
              </Suspense>
            }
          />
          <Route
            path="missions"
            element={
              <Suspense fallback={<PageLoader />}>
                <DriverMissionsPage />
              </Suspense>
            }
          />
          <Route
            path="missions/:id"
            element={
              <Suspense fallback={<PageLoader />}>
                <DriverMissionDetailPage />
              </Suspense>
            }
          />
          <Route
            path="revenue"
            element={
              <Suspense fallback={<PageLoader />}>
                <DriverRevenuePage />
              </Suspense>
            }
          />
          <Route
            path="messages"
            element={
              <Suspense fallback={<PageLoader />}>
                <DriverMessagesPage />
              </Suspense>
            }
          />
          <Route
            path="notifications"
            element={
              <Suspense fallback={<PageLoader />}>
                <DriverNotificationsPage />
              </Suspense>
            }
          />
          <Route
            path="settings"
            element={
              <Suspense fallback={<PageLoader />}>
                <DriverSettingsPage />
              </Suspense>
            }
          />
          <Route
            path="profile"
            element={<Navigate to={`${DRIVER_ROUTES.settings}?tab=profile`} replace />}
          />
        </Route>
      </Routes>
    </RoleGuard>
  );
}
