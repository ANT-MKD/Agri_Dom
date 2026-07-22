import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { RESTAURANT_ROUTES } from './paths';
import { RoleGuard } from '@/components/shared/RoleGuard';
import { RestaurantLayout } from '@/features/restaurant/layout/RestaurantLayout';

const CataloguePage = lazy(() => import('@/pages/restaurant/CataloguePage'));
const ProductDetailPage = lazy(() => import('@/pages/restaurant/ProductDetailPage'));
const CheckoutPage = lazy(() => import('@/pages/restaurant/CheckoutPage'));
const TrackingPage = lazy(() => import('@/pages/restaurant/TrackingPage'));
const OrdersPage = lazy(() => import('@/pages/restaurant/OrdersPage'));
const OrderDetailPage = lazy(() => import('@/pages/restaurant/OrderDetailPage'));
const FavoritesPage = lazy(() => import('@/pages/restaurant/FavoritesPage'));
const HistoryPage = lazy(() => import('@/pages/restaurant/HistoryPage'));
const SuppliersPage = lazy(() => import('@/pages/restaurant/SuppliersPage'));
const InvoicesPage = lazy(() => import('@/pages/restaurant/InvoicesPage'));
const MessagesPage = lazy(() => import('@/pages/restaurant/MessagesPage'));
const NotificationsPage = lazy(() => import('@/pages/restaurant/NotificationsPage'));
const SettingsPage = lazy(() => import('@/pages/restaurant/SettingsPage'));
const CheckoutConfirmationPage = lazy(() => import('@/pages/restaurant/CheckoutConfirmationPage'));
const RecurringOrdersPage = lazy(() => import('@/pages/restaurant/RecurringOrdersPage'));
const SupplierDetailPage = lazy(() => import('@/pages/restaurant/SupplierDetailPage'));
const RestaurantSupportPage = lazy(() => import('@/pages/restaurant/SupportPage'));
const RestaurantSupportNewPage = lazy(() => import('@/pages/restaurant/SupportNewPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
    </div>
  );
}

export function RestaurantRoutes() {
  return (
    <RoleGuard allowed="restaurant">
      <Routes>
        <Route element={<RestaurantLayout />}>
          <Route index element={<Navigate to={RESTAURANT_ROUTES.catalogue} replace />} />
          <Route
            path="catalogue"
            element={
              <Suspense fallback={<PageLoader />}>
                <CataloguePage />
              </Suspense>
            }
          />
          <Route
            path="products/:id"
            element={
              <Suspense fallback={<PageLoader />}>
                <ProductDetailPage />
              </Suspense>
            }
          />
          <Route
            path="checkout"
            element={
              <Suspense fallback={<PageLoader />}>
                <CheckoutPage />
              </Suspense>
            }
          />
          <Route
            path="checkout/confirmation"
            element={
              <Suspense fallback={<PageLoader />}>
                <CheckoutConfirmationPage />
              </Suspense>
            }
          />
          <Route
            path="recurring"
            element={
              <Suspense fallback={<PageLoader />}>
                <RecurringOrdersPage />
              </Suspense>
            }
          />
          <Route
            path="suppliers/:id"
            element={
              <Suspense fallback={<PageLoader />}>
                <SupplierDetailPage />
              </Suspense>
            }
          />
          <Route
            path="support"
            element={
              <Suspense fallback={<PageLoader />}>
                <RestaurantSupportPage />
              </Suspense>
            }
          />
          <Route
            path="support/new"
            element={
              <Suspense fallback={<PageLoader />}>
                <RestaurantSupportNewPage />
              </Suspense>
            }
          />
          <Route
            path="tracking"
            element={
              <Suspense fallback={<PageLoader />}>
                <TrackingPage />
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
            path="favorites"
            element={
              <Suspense fallback={<PageLoader />}>
                <FavoritesPage />
              </Suspense>
            }
          />
          <Route
            path="history"
            element={
              <Suspense fallback={<PageLoader />}>
                <HistoryPage />
              </Suspense>
            }
          />
          <Route
            path="suppliers"
            element={
              <Suspense fallback={<PageLoader />}>
                <SuppliersPage />
              </Suspense>
            }
          />
          <Route
            path="invoices"
            element={
              <Suspense fallback={<PageLoader />}>
                <InvoicesPage />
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
