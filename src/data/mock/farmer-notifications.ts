import { FARMER_ROUTES } from '@/app/routes/paths';

export type NotificationType = 'order' | 'payment' | 'stock' | 'system' | 'message';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  at: string;
  read: boolean;
  href?: string;
}

const now = Date.now();
const h = (hoursAgo: number) => new Date(now - hoursAgo * 3_600_000).toISOString();
const d = (daysAgo: number) => new Date(now - daysAgo * 86_400_000).toISOString();

export const FARMER_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    type: 'order',
    title: 'Nouvelle commande',
    body: '#CMD-2847 — Le Baobab — 42 500 FCFA',
    at: h(0.08),
    read: false,
    href: FARMER_ROUTES.orders,
  },
  {
    id: 'n2',
    type: 'payment',
    title: 'Paiement reçu',
    body: '34 200 FCFA via Wave — commande #CMD-2840',
    at: h(2),
    read: false,
    href: FARMER_ROUTES.revenue,
  },
  {
    id: 'n3',
    type: 'stock',
    title: 'Alerte stock faible',
    body: 'Oignons violets — 18 kg restants (seuil : 25 kg)',
    at: h(5),
    read: false,
    href: FARMER_ROUTES.stock,
  },
  {
    id: 'n4',
    type: 'message',
    title: 'Nouveau message',
    body: 'Le Baobab : « La livraison est bien partie ? »',
    at: h(8),
    read: false,
    href: FARMER_ROUTES.messages,
  },
  {
    id: 'n5',
    type: 'order',
    title: 'Commande confirmée',
    body: 'Chez Aminata a confirmé la commande #CMD-2842',
    at: d(1),
    read: true,
    href: FARMER_ROUTES.orders,
  },
  {
    id: 'n6',
    type: 'system',
    title: 'Compte vérifié',
    body: 'Votre profil producteur est maintenant certifié DIAMBAR.',
    at: d(2),
    read: true,
    href: FARMER_ROUTES.settings,
  },
  {
    id: 'n7',
    type: 'payment',
    title: 'Virement en cours',
    body: '18 750 FCFA seront crédités sous 24 h',
    at: d(3),
    read: true,
    href: FARMER_ROUTES.revenue,
  },
  {
    id: 'n8',
    type: 'stock',
    title: 'Réapprovisionnement conseillé',
    body: 'Tomates rondes — forte demande cette semaine',
    at: d(10),
    read: true,
    href: FARMER_ROUTES.products,
  },
];

export type NotificationChannelPrefs = Record<
  NotificationType,
  { email: boolean; sms: boolean; push: boolean }
>;

export const DEFAULT_NOTIFICATION_PREFS: NotificationChannelPrefs = {
  order: { email: true, sms: true, push: true },
  payment: { email: true, sms: false, push: true },
  stock: { email: false, sms: false, push: true },
  message: { email: false, sms: false, push: true },
  system: { email: true, sms: false, push: false },
};

export const NOTIFICATION_TYPE_LABELS: Record<NotificationType, string> = {
  order: 'Commandes',
  payment: 'Paiements',
  stock: 'Stock',
  message: 'Messages',
  system: 'Système',
};
