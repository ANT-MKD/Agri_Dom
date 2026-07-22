import {
  ADMIN_ROUTES,
  DRIVER_ROUTES,
  FARMER_ROUTES,
  RESTAURANT_ROUTES,
  driverMissionDetail,
} from '@/app/routes/paths';
import type { AppNotification } from '@/data/mock/farmer-notifications';
import type { UserRole } from '@/types';
import { isPushEnabled } from '@/lib/notification-prefs';
import { loadNotifications, pushNotification } from './store';
import type { NotificationType } from '@/data/mock/farmer-notifications';

type Template = Omit<AppNotification, 'id' | 'at' | 'read'>;

const SIMULATION_TEMPLATES: Record<UserRole, Template[]> = {
  farmer: [
    {
      type: 'order',
      title: 'Nouvelle commande',
      body: 'Un restaurant vient de passer commande',
      href: FARMER_ROUTES.orders,
    },
    {
      type: 'stock',
      title: 'Stock à surveiller',
      body: 'Un produit approche du seuil minimum',
      href: FARMER_ROUTES.stock,
    },
    {
      type: 'message',
      title: 'Nouveau message',
      body: 'Un restaurant vous a écrit',
      href: FARMER_ROUTES.messages,
    },
  ],
  restaurant: [
    {
      type: 'order',
      title: 'Commande confirmée',
      body: 'Votre commande est en préparation',
      href: RESTAURANT_ROUTES.orders,
    },
    {
      type: 'order',
      title: 'Livraison en route',
      body: 'Le livreur a pris en charge votre commande',
      href: RESTAURANT_ROUTES.tracking,
    },
    {
      type: 'message',
      title: 'Message fournisseur',
      body: 'Un agriculteur a répondu à votre message',
      href: RESTAURANT_ROUTES.messages,
    },
  ],
  driver: [
    {
      type: 'order',
      title: 'Mission disponible',
      body: 'Une nouvelle course est disponible près de vous',
      href: DRIVER_ROUTES.missions,
    },
    {
      type: 'payment',
      title: 'Gain crédité',
      body: 'Une mission vient d’être finalisée',
      href: DRIVER_ROUTES.revenue,
    },
    {
      type: 'message',
      title: 'Message client',
      body: 'Le restaurant vous a contacté',
      href: DRIVER_ROUTES.messages,
    },
  ],
  admin: [
    {
      type: 'system',
      title: 'Validation en attente',
      body: 'Un nouveau compte nécessite votre attention',
      href: ADMIN_ROUTES.usersFarmers,
    },
    {
      type: 'order',
      title: 'Activité plateforme',
      body: 'Une commande vient de changer de statut',
      href: ADMIN_ROUTES.orders,
    },
    {
      type: 'message',
      title: 'Support',
      body: 'Nouveau message sur un ticket',
      href: ADMIN_ROUTES.support,
    },
  ],
};

/** Simule une notification entrante (démo, sans backend) */
export function maybeSimulateNotification(role: UserRole): AppNotification | null {
  if (Math.random() > 0.22) return null;

  const templates = SIMULATION_TEMPLATES[role];
  const template = templates[Math.floor(Math.random() * templates.length)];
  const recent = loadNotifications(role).slice(0, 5);
  if (recent.some((n) => n.title === template.title && !n.read)) return null;

  const href =
    role === 'driver' && template.type === 'order'
      ? driverMissionDetail('m1')
      : template.href;

  const type = template.type as NotificationType;
  if (!isPushEnabled(role, type)) return null;

  return pushNotification(role, {
    ...template,
    href,
    at: new Date().toISOString(),
  });
}
