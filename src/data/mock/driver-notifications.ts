import { DRIVER_ROUTES, driverMissionDetail } from '@/app/routes/paths';
import type { AppNotification } from '@/data/mock/farmer-notifications';

const now = Date.now();
const h = (hoursAgo: number) => new Date(now - hoursAgo * 3_600_000).toISOString();

export const DRIVER_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'dn1',
    type: 'order',
    title: 'Nouvelle mission disponible',
    body: 'CMD-2835 — Hôtel Téranga — 4 200 FCFA',
    at: h(0.2),
    read: false,
    href: DRIVER_ROUTES.missions,
  },
  {
    id: 'dn2',
    type: 'order',
    title: 'Mission en cours',
    body: 'Collecte chez Mamadou Diallo — CMD-2820',
    at: h(1),
    read: false,
    href: driverMissionDetail('m1'),
  },
  {
    id: 'dn3',
    type: 'payment',
    title: 'Paiement en attente',
    body: '4 500 FCFA seront versés sur Wave après livraison',
    at: h(5),
    read: false,
    href: DRIVER_ROUTES.revenue,
  },
  {
    id: 'dn4',
    type: 'message',
    title: 'Message de Mamadou Diallo',
    body: 'La commande est prête pour enlèvement',
    at: h(2),
    read: true,
    href: DRIVER_ROUTES.messages,
  },
  {
    id: 'dn5',
    type: 'system',
    title: 'Zone Dakar très demandée',
    body: '5 missions disponibles ce matin dans votre secteur',
    at: h(8),
    read: true,
    href: DRIVER_ROUTES.home,
  },
];
