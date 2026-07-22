import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ADMIN_ROUTES } from './paths';
import { RoleGuard } from '@/components/shared/RoleGuard';
import { AdminLayout } from '@/features/admin/layout/AdminLayout';

const AdminDashboardPage = lazy(() => import('@/pages/admin/AdminDashboardPage'));
const AdminUsersPage = lazy(() => import('@/pages/admin/AdminUsersPage'));
const AdminFarmerDetailPage = lazy(() => import('@/pages/admin/AdminFarmerDetailPage'));
const AdminRestaurantDetailPage = lazy(() => import('@/pages/admin/AdminRestaurantDetailPage'));
const AdminDriverDetailPage = lazy(() => import('@/pages/admin/AdminDriverDetailPage'));
const AdminOrdersPage = lazy(() => import('@/pages/admin/AdminOrdersPage'));
const AdminOrderDetailPage = lazy(() => import('@/pages/admin/AdminOrderDetailPage'));
const AdminDeliveriesPage = lazy(() => import('@/pages/admin/AdminDeliveriesPage'));
const AdminFinancesPage = lazy(() => import('@/pages/admin/AdminFinancesPage'));
const AdminAnalyticsPage = lazy(() => import('@/pages/admin/AdminAnalyticsPage'));
const AdminMessagesPage = lazy(() => import('@/pages/admin/AdminMessagesPage'));
const AdminNotificationsPage = lazy(() => import('@/pages/admin/AdminNotificationsPage'));
const AdminSupportPage = lazy(() => import('@/pages/admin/AdminSupportPage'));
const AdminSupportTicketPage = lazy(() => import('@/pages/admin/AdminSupportTicketPage'));
const AdminDisputesPage = lazy(() => import('@/pages/admin/AdminDisputesPage'));
const AdminSettingsPage = lazy(() => import('@/pages/admin/AdminSettingsPage'));
const AdminAuditPage = lazy(() => import('@/pages/admin/AdminAuditPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-600 border-t-transparent" />
    </div>
  );
}

export function AdminRoutes() {
  return (
    <RoleGuard allowed="admin">
      <Routes>
        <Route element={<AdminLayout />}>
          <Route index element={<Navigate to={ADMIN_ROUTES.dashboard} replace />} />
          <Route path="dashboard" element={<Suspense fallback={<PageLoader />}><AdminDashboardPage /></Suspense>} />
          <Route path="users" element={<Navigate to={ADMIN_ROUTES.usersFarmers} replace />} />
          <Route path="users/farmers" element={<Suspense fallback={<PageLoader />}><AdminUsersPage /></Suspense>} />
          <Route path="users/farmers/:id" element={<Suspense fallback={<PageLoader />}><AdminFarmerDetailPage /></Suspense>} />
          <Route path="users/restaurants" element={<Suspense fallback={<PageLoader />}><AdminUsersPage /></Suspense>} />
          <Route path="users/restaurants/:id" element={<Suspense fallback={<PageLoader />}><AdminRestaurantDetailPage /></Suspense>} />
          <Route path="users/drivers" element={<Suspense fallback={<PageLoader />}><AdminUsersPage /></Suspense>} />
          <Route path="users/drivers/:id" element={<Suspense fallback={<PageLoader />}><AdminDriverDetailPage /></Suspense>} />
          <Route path="orders" element={<Suspense fallback={<PageLoader />}><AdminOrdersPage /></Suspense>} />
          <Route path="orders/:id" element={<Suspense fallback={<PageLoader />}><AdminOrderDetailPage /></Suspense>} />
          <Route path="deliveries" element={<Suspense fallback={<PageLoader />}><AdminDeliveriesPage /></Suspense>} />
          <Route path="finances" element={<Suspense fallback={<PageLoader />}><AdminFinancesPage /></Suspense>} />
          <Route path="analytics" element={<Suspense fallback={<PageLoader />}><AdminAnalyticsPage /></Suspense>} />
          <Route path="messages" element={<Suspense fallback={<PageLoader />}><AdminMessagesPage /></Suspense>} />
          <Route path="notifications" element={<Suspense fallback={<PageLoader />}><AdminNotificationsPage /></Suspense>} />
          <Route path="support" element={<Suspense fallback={<PageLoader />}><AdminSupportPage /></Suspense>} />
          <Route path="support/:id" element={<Suspense fallback={<PageLoader />}><AdminSupportTicketPage /></Suspense>} />
          <Route path="disputes" element={<Suspense fallback={<PageLoader />}><AdminDisputesPage /></Suspense>} />
          <Route path="audit" element={<Suspense fallback={<PageLoader />}><AdminAuditPage /></Suspense>} />
          <Route path="settings" element={<Suspense fallback={<PageLoader />}><AdminSettingsPage /></Suspense>} />
        </Route>
      </Routes>
    </RoleGuard>
  );
}
