import { GEO } from '@/data/mock/geo';

export interface DriverContact {
  id: string;
  name: string;
  role: 'farmer' | 'restaurant' | 'support';
  subtitle: string;
  avatar: string;
  phone: string;
}

export interface DriverChatMessage {
  id: string;
  from: 'me' | 'them';
  text: string;
  at: string;
}

export interface DriverConversation {
  id: string;
  contactId: string;
  missionRef?: string;
  lastMessage: string;
  lastAt: string;
  unread: number;
  messages: DriverChatMessage[];
}

export const DRIVER_CONTACTS: DriverContact[] = [
  {
    id: 'farmer1',
    name: 'Mamadou Diallo',
    role: 'farmer',
    subtitle: 'Ferme Diallo — Thiès',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    phone: '+221771234567',
  },
  {
    id: 'r1',
    name: 'Le Baobab',
    role: 'restaurant',
    subtitle: GEO.dakarPlateau.label,
    avatar: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100&h=100&fit=crop',
    phone: '+221771112233',
  },
  {
    id: 'support',
    name: 'Support DIAMBAR',
    role: 'support',
    subtitle: 'Assistance livreurs',
    avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
    phone: '+221338212345',
  },
];

const h = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();

const STORAGE_KEY = 'diambar-driver-messages';

export function getDriverUnreadMessagesCount(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list: DriverConversation[] = raw
      ? JSON.parse(raw)
      : DRIVER_CONVERSATIONS;
    return list.reduce((a, c) => a + (c.unread ?? 0), 0);
  } catch {
    return DRIVER_CONVERSATIONS.reduce((a, c) => a + c.unread, 0);
  }
}

export const DRIVER_CONVERSATIONS: DriverConversation[] = [
  {
    id: 'dc1',
    contactId: 'farmer1',
    missionRef: 'CMD-2820',
    lastMessage: 'Je suis en route vers votre ferme.',
    lastAt: h(0.5),
    unread: 1,
    messages: [
      { id: '1', from: 'them', text: 'Bonjour Oumar, la commande est prête.', at: h(2) },
      { id: '2', from: 'me', text: 'Je suis en route vers votre ferme.', at: h(0.5) },
    ],
  },
  {
    id: 'dc2',
    contactId: 'r1',
    missionRef: 'CMD-2820',
    lastMessage: 'Merci, on attend la livraison.',
    lastAt: h(3),
    unread: 0,
    messages: [
      { id: '1', from: 'them', text: 'Merci, on attend la livraison.', at: h(3) },
    ],
  },
  {
    id: 'dc3',
    contactId: 'support',
    lastMessage: 'Votre dossier est validé.',
    lastAt: h(24),
    unread: 0,
    messages: [
      { id: '1', from: 'them', text: 'Bienvenue sur DIAMBAR Agro Livreur.', at: h(48) },
      { id: '2', from: 'them', text: 'Votre dossier est validé.', at: h(24) },
    ],
  },
];
