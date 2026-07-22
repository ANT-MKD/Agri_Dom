import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, MessageSquare, Search, ShoppingCart } from 'lucide-react';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import { NotificationBell } from '@/components/notifications/NotificationBell';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { getUnreadCount } from '@/lib/chat/store';
import { useRestaurantData } from '../context/useRestaurantData';
import { Input } from '@/components/ui/input';

interface RestaurantHeaderProps {
  onMenuClick: () => void;
  search?: string;
  onSearchChange?: (value: string) => void;
  showSearch?: boolean;
}

export function RestaurantHeader({
  onMenuClick,
  search = '',
  onSearchChange,
  showSearch = false,
}: RestaurantHeaderProps) {
  const { cartItemCount, setCartOpen } = useRestaurantData();
  const unreadMessages = getUnreadCount('restaurant');

  return (
    <header className="sticky top-0 z-30 border-b border-subtle bg-base/95 backdrop-blur-sm">
      <div className="flex items-center gap-3 px-4 py-3 md:px-6">
        <button type="button" className="lg:hidden" onClick={onMenuClick} aria-label="Menu">
          <Menu className="h-5 w-5" />
        </button>

        {showSearch && onSearchChange ? (
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Rechercher un produit..."
              className="pl-9"
            />
          </div>
        ) : (
          <div className="flex-1" />
        )}

        <ThemeToggle />
        <Link
          to={RESTAURANT_ROUTES.messages}
          className="relative rounded-xl border border-subtle bg-surface p-2.5 hover:bg-elevated"
          aria-label="Messages"
        >
          <MessageSquare className="h-5 w-5" />
          {unreadMessages > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[9px] font-bold text-white">
              {unreadMessages > 9 ? '9+' : unreadMessages}
            </span>
          )}
        </Link>
        <NotificationBell
          role="restaurant"
          href={RESTAURANT_ROUTES.notifications}
          accent="amber"
        />
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="relative rounded-xl border border-subtle bg-surface p-2.5 hover:bg-elevated"
          aria-label="Panier"
        >
          <ShoppingCart className="h-5 w-5" />
          {cartItemCount > 0 && (
            <motion.span
              key={cartItemCount}
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-white"
            >
              {cartItemCount}
            </motion.span>
          )}
        </button>
        <Link
          to={RESTAURANT_ROUTES.catalogue}
          className="hidden text-sm font-medium text-emerald-600 sm:inline"
        >
          Catalogue
        </Link>
      </div>
    </header>
  );
}
