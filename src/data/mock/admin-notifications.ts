import { ADMIN_ROUTES, adminSupportTicket } from '@/app/routes/paths';
import type { AppNotification } from '@/data/mock/farmer-notifications';

const h = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();

export const ADMIN_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'an1',
    type: 'system',
    title: 'Nouveau compte en attente',
    body: 'Snack Pikine — restaurant à valider',
    at: h(0.5),
    read: false,
    href: ADMIN_ROUTES.usersRestaurants,
  },
  {
    id: 'an2',
    type: 'order',
    title: 'Litige ouvert',
    body: 'CMD-2851 — retard de livraison signalé',
    at: h(1),
    read: false,
    href: ADMIN_ROUTES.disputes,
  },
  {
    id: 'an3',
    type: 'message',
    title: 'Nouveau message support',
    body: 'Mamadou Diallo — paiement Wave',
    at: h(2),
    read: false,
    href: adminSupportTicket('t1'),
  },
  {
    id: 'an4',
    type: 'payment',
    title: 'Paiement livreur en attente',
    body: '12 400 FCFA à traiter (3 livreurs)',
    at: h(4),
    read: false,
    href: ADMIN_ROUTES.finances,
  },
  {
    id: 'an5',
    type: 'order',
    title: 'Livraison active',
    body: 'CMD-2820 — suivi GPS disponible',
    at: h(0.2),
    read: true,
    href: ADMIN_ROUTES.deliveries,
  },
];
