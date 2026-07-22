import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, MessageSquare } from 'lucide-react';
import { useAuth } from '@/app/providers/useAuth';
import { ADMIN_ROUTES } from '@/app/routes/paths';
import { NotificationBell } from '@/components/notifications/NotificationBell';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { getUnreadCount } from '@/lib/chat/store';
import { cn } from '@/lib/utils';

const PAGE_TITLES: Record<string, string> = {
  [ADMIN_ROUTES.dashboard]: 'Tableau de bord',
  [ADMIN_ROUTES.orders]: 'Commandes',
  [ADMIN_ROUTES.deliveries]: 'Livraisons',
  [ADMIN_ROUTES.finances]: 'Finances',
  [ADMIN_ROUTES.analytics]: 'Analytics',
  [ADMIN_ROUTES.support]: 'Support',
  [ADMIN_ROUTES.settings]: 'Paramètres',
  [ADMIN_ROUTES.messages]: 'Messages',
  [ADMIN_ROUTES.notifications]: 'Notifications',
  [ADMIN_ROUTES.disputes]: 'Litiges',
};

function getBreadcrumb(pathname: string): string[] {
  if (pathname.includes('/users/farmers')) return ['Utilisateurs', 'Agriculteurs'];
  if (pathname.includes('/users/restaurants')) return ['Utilisateurs', 'Restaurants'];
  if (pathname.includes('/users/drivers')) return ['Utilisateurs', 'Livreurs'];
  if (pathname.includes('/orders/')) return ['Commandes', 'Détail'];
  if (pathname.includes('/support/')) return ['Support', 'Ticket'];
  if (pathname.includes('/users/farmers/')) return ['Utilisateurs', 'Agriculteur'];
  if (pathname.includes('/users/restaurants/')) return ['Utilisateurs', 'Restaurant'];
  if (pathname.includes('/users/drivers/')) return ['Utilisateurs', 'Livreur'];
  const title = Object.entries(PAGE_TITLES).find(([path]) => pathname === path)?.[1];
  return title ? [title] : ['Administration'];
}

interface AdminHeaderProps {
  onMenuClick?: () => void;
}

export function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const crumbs = getBreadcrumb(pathname);
  const unreadMessages = getUnreadCount('admin');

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
          <Link to={ADMIN_ROUTES.dashboard} className="text-muted hover:text-primary">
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
          to={ADMIN_ROUTES.messages}
          className={cn(
            'relative flex h-10 w-10 items-center justify-center rounded-xl border border-default bg-surface',
          )}
          aria-label="Messages"
        >
          <MessageSquare className="h-4 w-4" />
          {unreadMessages > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-500 px-1 text-[9px] font-bold text-white">
              {unreadMessages > 9 ? '9+' : unreadMessages}
            </span>
          )}
        </Link>
        <NotificationBell role="admin" href={ADMIN_ROUTES.notifications} accent="violet" />
        <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-violet-500/20 text-sm font-semibold text-violet-600 sm:flex">
          {user?.firstName?.[0] ?? 'A'}
        </div>
      </div>
    </header>
  );
}
