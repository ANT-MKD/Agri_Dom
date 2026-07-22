import {
  BarChart3,
  Bell,
  LayoutDashboard,
  MessageSquare,
  Package,
  Settings,
  ShoppingBag,
  TrendingUp,
  Warehouse,
  type LucideIcon,
} from 'lucide-react';
import { FARMER_ROUTES } from '@/app/routes/paths';

export interface FarmerNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number | string;
  badgeKey?: 'orders' | 'messages';
  badgeVariant?: 'red' | 'green';
}

export const FARMER_NAV: FarmerNavItem[] = [
  { label: 'Tableau de bord', href: FARMER_ROUTES.dashboard, icon: LayoutDashboard },
  { label: 'Mes Produits', href: FARMER_ROUTES.products, icon: Package },
  { label: 'Gestion du Stock', href: FARMER_ROUTES.stock, icon: Warehouse },
  { label: 'Commandes reçues', href: FARMER_ROUTES.orders, icon: ShoppingBag, badgeKey: 'orders' as const, badgeVariant: 'red' as const },
  { label: 'Mes Revenus', href: FARMER_ROUTES.revenue, icon: TrendingUp },
  { label: 'Analytics', href: FARMER_ROUTES.analytics, icon: BarChart3 },
  { label: 'Messages', href: FARMER_ROUTES.messages, icon: MessageSquare, badgeKey: 'messages' as const, badgeVariant: 'green' as const },
  { label: 'Notifications', href: FARMER_ROUTES.notifications, icon: Bell },
  { label: 'Paramètres', href: FARMER_ROUTES.settings, icon: Settings },
];

export const FARMER_BOTTOM_NAV = [
  FARMER_NAV[0],
  FARMER_NAV[1],
  FARMER_NAV[3],
  FARMER_NAV[6],
  FARMER_NAV[7],
];
