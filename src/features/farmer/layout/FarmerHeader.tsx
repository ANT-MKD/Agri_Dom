import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, MessageSquare, Search } from 'lucide-react';
import { CommandPalette } from '@/components/shared/CommandPalette';
import { useAuth } from '@/app/providers/useAuth';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { NotificationBell } from '@/components/notifications/NotificationBell';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { getUnreadCount } from '@/lib/chat/store';
import { cn } from '@/lib/utils';

const PAGE_TITLES: Record<string, string> = {
  [FARMER_ROUTES.dashboard]: 'Tableau de bord',
  [FARMER_ROUTES.products]: 'Mes Produits',
  [FARMER_ROUTES.productsNew]: 'Nouveau produit',
  [FARMER_ROUTES.stock]: 'Gestion du Stock',
  [FARMER_ROUTES.stockInventory]: 'Inventaire',
  [FARMER_ROUTES.orders]: 'Commandes reçues',
  [FARMER_ROUTES.revenue]: 'Mes Revenus',
  [FARMER_ROUTES.analytics]: 'Analytics',
  [FARMER_ROUTES.messages]: 'Messages',
  [FARMER_ROUTES.notifications]: 'Notifications',
  [FARMER_ROUTES.settings]: 'Paramètres',
};

function getBreadcrumb(pathname: string): string[] {
  if (pathname.includes('/products/') && pathname.includes('/edit')) {
    return ['Mes Produits', 'Modifier'];
  }
  if (pathname.includes('/stock/') && pathname.includes('/entry')) {
    return ['Stock', 'Entrée'];
  }
  if (pathname.includes('/stock/') && pathname.includes('/exit')) {
    return ['Stock', 'Sortie'];
  }
  if (pathname === FARMER_ROUTES.productsNew) {
    return ['Mes Produits', 'Nouveau'];
  }
  const title = PAGE_TITLES[pathname];
  return title ? [title] : ['Espace agriculteur'];
}

interface FarmerHeaderProps {
  onMenuClick?: () => void;
}

export function FarmerHeader({ onMenuClick }: FarmerHeaderProps) {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const crumbs = getBreadcrumb(pathname);
  const unreadMessages = getUnreadCount('farmer');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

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
          <Link to={FARMER_ROUTES.dashboard} className="text-muted hover:text-primary">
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
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          className="hidden items-center gap-2 rounded-xl border border-default bg-surface px-3 py-2 md:flex"
        >
          <Search className="h-4 w-4 text-muted" />
          <span className="w-40 text-left text-sm text-muted">Rechercher…</span>
          <kbd className="rounded bg-elevated px-1.5 text-[10px] text-muted">Ctrl+K</kbd>
        </button>
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
        <ThemeToggle />
        <Link
          to={FARMER_ROUTES.messages}
          className={cn(
            'relative flex h-10 w-10 items-center justify-center rounded-xl border border-default bg-surface',
          )}
          aria-label="Messages"
        >
          <MessageSquare className="h-4 w-4" />
          {unreadMessages > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[9px] font-bold text-white">
              {unreadMessages > 9 ? '9+' : unreadMessages}
            </span>
          )}
        </Link>
        <NotificationBell role="farmer" href={FARMER_ROUTES.notifications} accent="emerald" />
        <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-emerald-600/20 text-sm font-semibold text-emerald-600 sm:flex">
          {user?.firstName?.[0] ?? 'M'}
        </div>
      </div>
    </header>
  );
}
