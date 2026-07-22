import { Home, MapPin, MessageSquare, Settings, Wallet, type LucideIcon } from 'lucide-react';
import { DRIVER_ROUTES } from '@/app/routes/paths';

export interface DriverNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Clé pour badge dynamique dans le layout */
  badgeKey?: 'available' | 'messages';
}

export const DRIVER_NAV: DriverNavItem[] = [
  { label: 'Accueil', href: DRIVER_ROUTES.home, icon: Home },
  { label: 'Missions', href: DRIVER_ROUTES.missions, icon: MapPin, badgeKey: 'available' },
  { label: 'Revenus', href: DRIVER_ROUTES.revenue, icon: Wallet },
  { label: 'Messages', href: DRIVER_ROUTES.messages, icon: MessageSquare, badgeKey: 'messages' },
  { label: 'Paramètres', href: DRIVER_ROUTES.settings, icon: Settings },
];

export const DRIVER_BOTTOM_NAV = DRIVER_NAV;
