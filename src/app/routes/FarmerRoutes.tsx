import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { FARMER_ROUTES } from './paths';
import { RoleGuard } from '@/components/shared/RoleGuard';
import { FarmerLayout } from '@/features/farmer/layout/FarmerLayout';

const DashboardPage = lazy(() => import('@/pages/farmer/DashboardPage'));
const ProductsPage = lazy(() => import('@/pages/farmer/ProductsPage'));
const ProductFormPage = lazy(() => import('@/pages/farmer/ProductFormPage'));
const StockPage = lazy(() => import('@/pages/farmer/StockPage'));
const StockEntryPage = lazy(() => import('@/pages/farmer/StockEntryPage'));
const StockExitPage = lazy(() => import('@/pages/farmer/StockExitPage'));
const StockInventoryPage = lazy(() => import('@/pages/farmer/StockInventoryPage'));
const StockHistoryPage = lazy(() => import('@/pages/farmer/StockHistoryPage'));
const OrdersPage = lazy(() => import('@/pages/farmer/OrdersPage'));
const OrderRejectPage = lazy(() => import('@/pages/farmer/OrderRejectPage'));
const OrderDetailPage = lazy(() => import('@/pages/farmer/OrderDetailPage'));
const RevenuePage = lazy(() => import('@/pages/farmer/RevenuePage'));
const AnalyticsPage = lazy(() => import('@/pages/farmer/AnalyticsPage'));
const MessagesPage = lazy(() => import('@/pages/farmer/MessagesPage'));
const NotificationsPage = lazy(() => import('@/pages/farmer/NotificationsPage'));
const SettingsPage = lazy(() => import('@/pages/farmer/SettingsPage'));
const WithdrawalsPage = lazy(() => import('@/pages/farmer/WithdrawalsPage'));
const ProductsImportPage = lazy(() => import('@/pages/farmer/ProductsImportPage'));
const SubscriptionPage = lazy(() => import('@/pages/farmer/SubscriptionPage'));
const ProfilePreviewPage = lazy(() => import('@/pages/farmer/ProfilePreviewPage'));
const FarmerSupportPage = lazy(() => import('@/pages/farmer/SupportPage'));
const FarmerSupportNewPage = lazy(() => import('@/pages/farmer/SupportNewPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
    </div>
  );
}

export function FarmerRoutes() {
  return (
    <RoleGuard allowed="farmer">
      <Routes>
        <Route element={<FarmerLayout />}>
          <Route index element={<Navigate to={FARMER_ROUTES.dashboard} replace />} />
          <Route
            path="dashboard"
            element={
              <Suspense fallback={<PageLoader />}>
                <DashboardPage />
              </Suspense>
            }
          />
          <Route
            path="products"
            element={
              <Suspense fallback={<PageLoader />}>
                <ProductsPage />
              </Suspense>
            }
          />
          <Route
            path="products/new"
            element={
              <Suspense fallback={<PageLoader />}>
                <ProductFormPage />
              </Suspense>
            }
          />
          <Route
            path="products/:id/edit"
            element={
              <Suspense fallback={<PageLoader />}>
                <ProductFormPage />
              </Suspense>
            }
          />
          <Route
            path="stock"
            element={
              <Suspense fallback={<PageLoader />}>
                <StockPage />
              </Suspense>
            }
          />
          <Route
            path="stock/inventory"
            element={
              <Suspense fallback={<PageLoader />}>
                <StockInventoryPage />
              </Suspense>
            }
          />
          <Route
            path="stock/:productId/history"
            element={
              <Suspense fallback={<PageLoader />}>
                <StockHistoryPage />
              </Suspense>
            }
          />
          <Route
            path="stock/:productId/entry"
            element={
              <Suspense fallback={<PageLoader />}>
                <StockEntryPage />
              </Suspense>
            }
          />
          <Route
            path="stock/:productId/exit"
            element={
              <Suspense fallback={<PageLoader />}>
                <StockExitPage />
              </Suspense>
            }
          />
          <Route
            path="orders"
            element={
              <Suspense fallback={<PageLoader />}>
                <OrdersPage />
              </Suspense>
            }
          />
          <Route
            path="orders/:id"
            element={
              <Suspense fallback={<PageLoader />}>
                <OrderDetailPage />
              </Suspense>
            }
          />
          <Route
            path="orders/:id/reject"
            element={
              <Suspense fallback={<PageLoader />}>
                <OrderRejectPage />
              </Suspense>
            }
          />
          <Route
            path="revenue"
            element={
              <Suspense fallback={<PageLoader />}>
                <RevenuePage />
              </Suspense>
            }
          />
          <Route
            path="revenue/withdrawals"
            element={
              <Suspense fallback={<PageLoader />}>
                <WithdrawalsPage />
              </Suspense>
            }
          />
          <Route
            path="products/import"
            element={
              <Suspense fallback={<PageLoader />}>
                <ProductsImportPage />
              </Suspense>
            }
          />
          <Route
            path="subscription"
            element={
              <Suspense fallback={<PageLoader />}>
                <SubscriptionPage />
              </Suspense>
            }
          />
          <Route
            path="profile"
            element={
              <Suspense fallback={<PageLoader />}>
                <ProfilePreviewPage />
              </Suspense>
            }
          />
          <Route
            path="support"
            element={
              <Suspense fallback={<PageLoader />}>
                <FarmerSupportPage />
              </Suspense>
            }
          />
          <Route
            path="support/new"
            element={
              <Suspense fallback={<PageLoader />}>
                <FarmerSupportNewPage />
              </Suspense>
            }
          />
          <Route
            path="analytics"
            element={
              <Suspense fallback={<PageLoader />}>
                <AnalyticsPage />
              </Suspense>
            }
          />
          <Route
            path="messages"
            element={
              <Suspense fallback={<PageLoader />}>
                <MessagesPage />
              </Suspense>
            }
          />
          <Route
            path="notifications"
            element={
              <Suspense fallback={<PageLoader />}>
                <NotificationsPage />
              </Suspense>
            }
          />
          <Route
            path="settings"
            element={
              <Suspense fallback={<PageLoader />}>
                <SettingsPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </RoleGuard>
  );
}
