import {
  Bell,
  Clock,
  FileText,
  Headphones,
  Heart,
  Home,
  MapPin,
  MessageSquare,
  RefreshCw,
  Settings,
  ShoppingCart,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';

export interface RestaurantNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number | string;
}

export const RESTAURANT_NAV: RestaurantNavItem[] = [
  { label: 'Accueil / Catalogue', href: RESTAURANT_ROUTES.catalogue, icon: Home },
  { label: 'Mes Commandes', href: RESTAURANT_ROUTES.orders, icon: ShoppingCart },
  { label: 'Suivi Livraisons', href: RESTAURANT_ROUTES.tracking, icon: MapPin },
  { label: 'Favoris', href: RESTAURANT_ROUTES.favorites, icon: Heart },
  { label: 'Mes Fournisseurs', href: RESTAURANT_ROUTES.suppliers, icon: Users },
  { label: 'Commandes récurrentes', href: RESTAURANT_ROUTES.recurring, icon: RefreshCw },
  { label: 'Historique', href: RESTAURANT_ROUTES.history, icon: Clock },
  { label: 'Factures', href: RESTAURANT_ROUTES.invoices, icon: FileText },
  { label: 'Messages', href: RESTAURANT_ROUTES.messages, icon: MessageSquare },
  { label: 'Support', href: RESTAURANT_ROUTES.support, icon: Headphones },
  { label: 'Notifications', href: RESTAURANT_ROUTES.notifications, icon: Bell },
  { label: 'Paramètres', href: RESTAURANT_ROUTES.settings, icon: Settings },
];

export const RESTAURANT_BOTTOM_NAV = [
  RESTAURANT_NAV[0],
  RESTAURANT_NAV[1],
  RESTAURANT_NAV[2],
  RESTAURANT_NAV[7],
  RESTAURANT_NAV[8],
];
