import {
  BarChart3,
  ClipboardList,
  Headphones,
  LayoutDashboard,
  MessageSquare,
  Scale,
  Settings,
  ShoppingBag,
  Truck,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { ADMIN_ROUTES } from '@/app/routes/paths';

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badgeKey?: 'pending' | 'tickets' | 'deliveries' | 'messages';
}

export const ADMIN_NAV: AdminNavItem[] = [
  { label: 'Tableau de bord', href: ADMIN_ROUTES.dashboard, icon: LayoutDashboard },
  { label: 'Utilisateurs', href: ADMIN_ROUTES.usersFarmers, icon: Users, badgeKey: 'pending' },
  { label: 'Commandes', href: ADMIN_ROUTES.orders, icon: ShoppingBag },
  { label: 'Livraisons', href: ADMIN_ROUTES.deliveries, icon: Truck, badgeKey: 'deliveries' },
  { label: 'Litiges', href: ADMIN_ROUTES.disputes, icon: Scale },
  { label: 'Finances', href: ADMIN_ROUTES.finances, icon: Wallet },
  { label: 'Analytics', href: ADMIN_ROUTES.analytics, icon: BarChart3 },
  { label: 'Messages', href: ADMIN_ROUTES.messages, icon: MessageSquare, badgeKey: 'messages' },
  { label: 'Support', href: ADMIN_ROUTES.support, icon: Headphones, badgeKey: 'tickets' },
  { label: "Journal d'audit", href: ADMIN_ROUTES.audit, icon: ClipboardList },
  { label: 'Paramètres', href: ADMIN_ROUTES.settings, icon: Settings },
];

export const ADMIN_USER_TABS = [
  { label: 'Agriculteurs', href: ADMIN_ROUTES.usersFarmers },
  { label: 'Restaurants', href: ADMIN_ROUTES.usersRestaurants },
  { label: 'Livreurs', href: ADMIN_ROUTES.usersDrivers },
] as const;
