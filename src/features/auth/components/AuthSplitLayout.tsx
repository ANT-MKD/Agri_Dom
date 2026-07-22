import { Link } from 'react-router-dom';
import { AuroraBackground } from '@/components/shared/AuroraBackground';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { APP_NAME, APP_SLOGAN } from '@/lib/constants';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { AuthImageSlideshow } from './AuthImageSlideshow';

const MINI_STATS = [
  { value: '50+', label: 'Agriculteurs' },
  { value: '120+', label: 'Commandes/semaine' },
  { value: '4.9★', label: 'Satisfaction' },
];

interface AuthSplitLayoutProps {
  children: React.ReactNode;
}

export function AuthSplitLayout({ children }: AuthSplitLayoutProps) {
  return (
    <div className="relative flex min-h-screen">
      <AuroraBackground />

      {/* Colonne gauche — diaporama Unsplash */}
      <div className="relative hidden w-1/2 flex-col overflow-hidden border-r border-subtle lg:flex">
        <AuthImageSlideshow />

        <div className="relative z-10 flex items-center justify-between p-8">
          <Link
            to={PUBLIC_ROUTES.home}
            className="font-display text-xl font-bold text-white drop-shadow-md"
          >
            {APP_NAME}
          </Link>
          <ThemeToggle />
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center px-12">
          <p className="text-center font-display text-lg font-semibold tracking-wide text-emerald-300 drop-shadow-sm">
            {APP_SLOGAN}
          </p>
        </div>

        <div className="relative z-10 flex justify-center gap-8 border-t border-white/10 bg-black/30 px-8 py-8 backdrop-blur-sm">
          {MINI_STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-mono text-xl font-semibold text-white">{stat.value}</p>
              <p className="text-xs text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Colonne droite — formulaire */}
      <div className="relative flex flex-1 flex-col bg-base">
        <div className="flex items-center justify-between border-b border-subtle p-4 lg:hidden">
          <Link to={PUBLIC_ROUTES.home} className="font-display font-bold text-primary">
            {APP_NAME}
          </Link>
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center p-6 md:p-10">{children}</div>
      </div>
    </div>
  );
}
