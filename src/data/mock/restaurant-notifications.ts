import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import type { AppNotification } from '@/data/mock/farmer-notifications';

const now = Date.now();
const h = (hoursAgo: number) => new Date(now - hoursAgo * 3_600_000).toISOString();
const d = (daysAgo: number) => new Date(now - daysAgo * 86_400_000).toISOString();

export const RESTAURANT_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'rn1',
    type: 'order',
    title: 'Commande en livraison',
    body: 'CMD-2820 — votre livreur est en route',
    at: h(0.3),
    read: false,
    href: RESTAURANT_ROUTES.tracking,
  },
  {
    id: 'rn2',
    type: 'order',
    title: 'Commande confirmée',
    body: 'Mamadou Diallo a accepté votre commande #CMD-2847',
    at: h(1),
    read: false,
    href: RESTAURANT_ROUTES.orders,
  },
  {
    id: 'rn3',
    type: 'message',
    title: 'Message agriculteur',
    body: '« Les tomates seront prêtes demain matin »',
    at: h(3),
    read: false,
    href: RESTAURANT_ROUTES.messages,
  },
  {
    id: 'rn4',
    type: 'payment',
    title: 'Paiement Wave confirmé',
    body: '42 500 FCFA — commande #CMD-2840',
    at: h(6),
    read: true,
    href: RESTAURANT_ROUTES.invoices,
  },
  {
    id: 'rn5',
    type: 'system',
    title: 'Offre Premium',
    body: 'Livraison prioritaire disponible ce mois-ci',
    at: d(2),
    read: true,
    href: RESTAURANT_ROUTES.settings,
  },
];
