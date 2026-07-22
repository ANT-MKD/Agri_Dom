import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import { useAuth } from '@/app/providers/useAuth';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { APP_NAME } from '@/lib/constants';
import { RESTAURANT_PROFILE } from '@/data/mock/restaurant';
import { useRestaurantData } from '../context/useRestaurantData';
import { RESTAURANT_NAV } from '../config/navigation';
import { cn } from '@/lib/utils';

interface RestaurantSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function RestaurantSidebar({ collapsed, onToggleCollapse }: RestaurantSidebarProps) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { activeOrdersCount } = useRestaurantData();

  return (
    <aside
      className={cn(
        'fixed top-0 left-0 z-40 hidden h-screen flex-col border-r border-subtle bg-void transition-[width] duration-300 ease-in-out lg:flex',
        collapsed ? 'w-[4.5rem]' : 'w-64',
      )}
    >
      <div
        className={cn(
          'border-b border-subtle',
          collapsed ? 'flex flex-col items-center gap-2 px-2 py-4' : 'p-6',
        )}
      >
        <Link
          to={PUBLIC_ROUTES.home}
          className={cn(
            'font-display font-bold text-primary',
            collapsed ? 'text-xl' : 'text-lg',
          )}
          title={APP_NAME}
        >
          {collapsed ? 'D' : APP_NAME}
        </Link>
        {!collapsed && (
          <span className="inline-flex rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-600">
            🍽️ Restaurant
          </span>
        )}
      </div>

      <nav className={cn('flex-1 overflow-y-auto py-4', collapsed ? 'px-2' : 'px-3')}>
        {RESTAURANT_NAV.map((item) => {
          const active =
            location.pathname === item.href || location.pathname.startsWith(`${item.href}/`);
          const badge =
            item.href.includes('orders') && activeOrdersCount > 0
              ? activeOrdersCount
              : item.badge;
          return (
            <Link
              key={item.href}
              to={item.href}
              title={collapsed ? item.label : undefined}
              className={cn(
                'relative mb-1 flex items-center rounded-xl text-sm transition-colors',
                collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5',
                active
                  ? collapsed
                    ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    : 'border-l-2 border-amber-500 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                  : 'text-secondary hover:bg-surface hover:text-primary',
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span className="flex-1">{item.label}</span>}
              {!collapsed && badge !== undefined && (
                <span className="rounded-full bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] text-amber-600">
                  {badge}
                </span>
              )}
              {collapsed && badge !== undefined && (
                <span className="absolute right-1 top-1 min-w-[0.5rem] rounded-full bg-amber-500 px-0.5 text-[8px] font-bold text-white">
                  {typeof badge === 'number' && badge > 9 ? '9+' : badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className={cn('border-t border-subtle', collapsed ? 'p-2' : 'p-4')}>
        <button
          type="button"
          onClick={onToggleCollapse}
          className={cn(
            'mb-2 flex w-full items-center rounded-xl text-muted transition-colors hover:bg-white/5 hover:text-primary',
            collapsed ? 'justify-center p-2.5' : 'gap-2 px-3 py-2.5 text-sm',
          )}
          aria-label={collapsed ? 'Agrandir le menu' : 'Réduire le menu'}
          title={collapsed ? 'Agrandir le menu' : 'Réduire le menu'}
        >
          {collapsed ? (
            <ChevronRight className="h-5 w-5" />
          ) : (
            <>
              <ChevronLeft className="h-5 w-5 shrink-0" />
              <span>Réduire</span>
            </>
          )}
        </button>

        <div
          className={cn(
            'card-surface flex items-center',
            collapsed ? 'justify-center p-2' : 'gap-3 p-3',
          )}
        >
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-sm font-semibold text-amber-600"
            title={user?.displayName ?? RESTAURANT_PROFILE.name}
          >
            {user?.firstName?.[0] ?? 'L'}
          </div>
          {!collapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-primary">
                  {user?.displayName ?? RESTAURANT_PROFILE.name}
                </p>
                <p className="text-xs text-muted">
                  Plan {RESTAURANT_PROFILE.plan} · {RESTAURANT_PROFILE.location}
                </p>
              </div>
              <button
                type="button"
                onClick={logout}
                className="text-muted hover:text-red-500"
                aria-label="Déconnexion"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
        {collapsed && (
          <button
            type="button"
            onClick={logout}
            className="mt-2 flex w-full justify-center rounded-xl p-2 text-muted hover:bg-white/5 hover:text-red-500"
            aria-label="Déconnexion"
            title="Déconnexion"
          >
            <LogOut className="h-5 w-5" />
          </button>
        )}
      </div>
    </aside>
  );
}
