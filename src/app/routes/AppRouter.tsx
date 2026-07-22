import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ScrollToTop } from '@/components/shared/ScrollToTop';
import { CookieConsentBanner } from '@/components/shared/CookieConsentBanner';
import { FarmerRoutes } from './FarmerRoutes';
import { RestaurantRoutes } from './RestaurantRoutes';
import { DriverRoutes } from './DriverRoutes';
import { AdminRoutes } from './AdminRoutes';
import { PUBLIC_ROUTES } from './paths';

const LandingPage = lazy(() => import('@/pages/public/LandingPage'));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage'));
const OnboardingPage = lazy(() => import('@/pages/auth/OnboardingPage'));
const NotFoundPage = lazy(() => import('@/pages/public/NotFoundPage'));
const AboutPage = lazy(() => import('@/pages/public/AboutPage'));
const HelpPage = lazy(() => import('@/pages/public/HelpPage'));
const ContactPage = lazy(() => import('@/pages/public/ContactPage'));
const TermsPage = lazy(() => import('@/pages/public/TermsPage'));
const PrivacyPage = lazy(() => import('@/pages/public/PrivacyPage'));
const PricingPage = lazy(() => import('@/pages/public/PricingPage'));
const HowItWorksPage = lazy(() => import('@/pages/public/HowItWorksPage'));
const PartnersPage = lazy(() => import('@/pages/public/PartnersPage'));
const DriversJoinPage = lazy(() => import('@/pages/public/DriversJoinPage'));
const LegalMentionsPage = lazy(() => import('@/pages/public/LegalMentionsPage'));
const CookiesPage = lazy(() => import('@/pages/public/CookiesPage'));
const SitemapPage = lazy(() => import('@/pages/public/SitemapPage'));
const StatusPage = lazy(() => import('@/pages/public/StatusPage'));
function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-base">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path={PUBLIC_ROUTES.home} element={<LandingPage />} />

          <Route path={PUBLIC_ROUTES.login} element={<LoginPage />} />
          <Route path={PUBLIC_ROUTES.register} element={<RegisterPage />} />
          <Route path={PUBLIC_ROUTES.forgotPassword} element={<ForgotPasswordPage />} />
          <Route path={PUBLIC_ROUTES.onboarding} element={<OnboardingPage />} />
          <Route path={PUBLIC_ROUTES.about} element={<AboutPage />} />
          <Route path={PUBLIC_ROUTES.help} element={<HelpPage />} />
          <Route path={PUBLIC_ROUTES.contact} element={<ContactPage />} />
          <Route path={PUBLIC_ROUTES.terms} element={<TermsPage />} />
          <Route path={PUBLIC_ROUTES.privacy} element={<PrivacyPage />} />
          <Route path={PUBLIC_ROUTES.legalMentions} element={<LegalMentionsPage />} />
          <Route path={PUBLIC_ROUTES.cookies} element={<CookiesPage />} />
          <Route path={PUBLIC_ROUTES.pricing} element={<PricingPage />} />
          <Route path={PUBLIC_ROUTES.howItWorks} element={<HowItWorksPage />} />
          <Route path={PUBLIC_ROUTES.partners} element={<PartnersPage />} />
          <Route path={PUBLIC_ROUTES.driversJoin} element={<DriversJoinPage />} />
          <Route path={PUBLIC_ROUTES.sitemap} element={<SitemapPage />} />
          <Route path={PUBLIC_ROUTES.status} element={<StatusPage />} />

          <Route path="/farmer/*" element={<FarmerRoutes />} />

          <Route path="/restaurant/*" element={<RestaurantRoutes />} />
          <Route path="/driver/*" element={<DriverRoutes />} />
          <Route path="/admin/*" element={<AdminRoutes />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <CookieConsentBanner />
    </BrowserRouter>
  );
}
