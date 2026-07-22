import { AuroraBackground } from '@/components/shared/AuroraBackground';
import { LandingNavbar } from '@/components/layout/LandingNavbar';
import { LandingFooter } from '@/components/layout/LandingFooter';
import { HeroSection } from '@/features/landing/sections/HeroSection';
import { PartnersSection } from '@/features/landing/sections/PartnersSection';
import { HowItWorksSection } from '@/features/landing/sections/HowItWorksSection';
import { FeaturesSection } from '@/features/landing/sections/FeaturesSection';
import { EcosystemSection } from '@/features/landing/sections/EcosystemSection';
import { TrackingSection } from '@/features/landing/sections/TrackingSection';
import { TestimonialsSection } from '@/features/landing/sections/TestimonialsSection';
import { PricingSection } from '@/features/landing/sections/PricingSection';
import { FaqSection } from '@/features/landing/sections/FaqSection';
import { CtaSection } from '@/features/landing/sections/CtaSection';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-base">
      <AuroraBackground />
      <LandingNavbar />
      <main className="relative z-10">
        <HeroSection />
        <PartnersSection />
        <HowItWorksSection />
        <FeaturesSection />
        <EcosystemSection />
        <TrackingSection />
        <TestimonialsSection />
        <PricingSection />
        <FaqSection />
        <CtaSection />
      </main>
      <LandingFooter />
    </div>
  );
}
