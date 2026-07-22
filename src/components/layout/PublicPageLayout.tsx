import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { AuroraBackground } from '@/components/shared/AuroraBackground';
import { LandingFooter } from '@/components/layout/LandingFooter';
import { LandingNavbar } from '@/components/layout/LandingNavbar';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { cn } from '@/lib/utils';

interface PublicPageLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  narrow?: boolean;
  withAurora?: boolean;
}

export function PublicPageLayout({
  children,
  title,
  subtitle,
  backHref = PUBLIC_ROUTES.home,
  backLabel = "Retour à l'accueil",
  narrow = false,
  withAurora = true,
}: PublicPageLayoutProps) {
  return (
    <div className="relative min-h-screen bg-base">
      {withAurora && <AuroraBackground />}
      <LandingNavbar />
      <main className="relative z-10 px-6 pb-16 pt-24 lg:px-10">
        <div className={cn('mx-auto', narrow ? 'max-w-3xl' : 'max-w-4xl')}>
          <Link
            to={backHref}
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>

          <header className="mb-10">
            <p className="section-label">DIAMBAR AGRO</p>
            <h1 className="font-display text-3xl font-bold text-primary md:text-4xl">{title}</h1>
            {subtitle && (
              <p className="mt-3 max-w-2xl text-secondary leading-relaxed">{subtitle}</p>
            )}
          </header>

          {children}
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
