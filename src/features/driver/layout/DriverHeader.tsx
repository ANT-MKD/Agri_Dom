import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, MessageSquare } from 'lucide-react';
import { useAuth } from '@/app/providers/useAuth';
import { DRIVER_ROUTES } from '@/app/routes/paths';
import { NotificationBell } from '@/components/notifications/NotificationBell';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { getUnreadCount } from '@/lib/chat/store';

const PAGE_TITLES: Record<string, string> = {
  [DRIVER_ROUTES.home]: 'Accueil',
  [DRIVER_ROUTES.missions]: 'Missions',
  [DRIVER_ROUTES.revenue]: 'Revenus',
  [DRIVER_ROUTES.messages]: 'Messages',
  [DRIVER_ROUTES.notifications]: 'Notifications',
  [DRIVER_ROUTES.settings]: 'Paramètres',
  [DRIVER_ROUTES.profile]: 'Profil',
};

function getBreadcrumb(pathname: string): string[] {
  if (pathname.includes('/missions/')) return ['Missions', 'Détail'];
  const title = PAGE_TITLES[pathname];
  return title ? [title] : ['Espace livreur'];
}

interface DriverHeaderProps {
  onMenuClick?: () => void;
}

export function DriverHeader({ onMenuClick }: DriverHeaderProps) {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const crumbs = getBreadcrumb(pathname);
  const unreadMessages = getUnreadCount('driver');

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-subtle bg-base/90 px-4 backdrop-blur-xl md:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-default lg:hidden"
          onClick={onMenuClick}
          aria-label="Menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <nav className="flex items-center gap-1 text-sm">
          <Link to={DRIVER_ROUTES.home} className="text-muted hover:text-primary">
            Diambar Agro
          </Link>
          {crumbs.map((c) => (
            <span key={c} className="flex items-center gap-1">
              <ChevronRight className="h-3 w-3 text-muted" />
              <span className="text-primary">{c}</span>
            </span>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Link
          to={DRIVER_ROUTES.messages}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-default bg-surface"
          aria-label="Messages"
        >
          <MessageSquare className="h-4 w-4" />
          {unreadMessages > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-sky-500 px-1 text-[9px] font-bold text-white">
              {unreadMessages > 9 ? '9+' : unreadMessages}
            </span>
          )}
        </Link>
        <NotificationBell role="driver" href={DRIVER_ROUTES.notifications} accent="sky" />
        <Link
          to={DRIVER_ROUTES.settings}
          className="hidden h-9 w-9 items-center justify-center rounded-full bg-sky-500/20 text-sm font-semibold text-sky-600 sm:flex"
          title="Paramètres"
        >
          {user?.firstName?.[0] ?? 'O'}
        </Link>
      </div>
    </header>
  );
}
