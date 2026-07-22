export interface FarmerRestaurantContact {
  id: string;
  name: string;
  city: string;
  type: string;
  avatar: string;
  phone: string;
}

export interface FarmerChatMessage {
  id: string;
  from: 'me' | 'them';
  text: string;
  at: string;
}

export interface FarmerConversation {
  id: string;
  restaurantId: string;
  lastMessage: string;
  lastAt: string;
  unread: number;
  messages: FarmerChatMessage[];
}

export const FARMER_RESTAURANTS: FarmerRestaurantContact[] = [
  {
    id: 'r1',
    name: 'Le Baobab',
    city: 'Dakar Plateau',
    type: 'Gastronomique',
    avatar: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100&h=100&fit=crop',
    phone: '+221771234567',
  },
  {
    id: 'r2',
    name: 'Support DIAMBAR',
    city: 'Dakar',
    type: 'Support',
    avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
    phone: '+221338212345',
  },
  {
    id: 'r3',
    name: 'Chez Aminata',
    city: 'Thiès',
    type: 'Traditionnel',
    avatar: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=100&h=100&fit=crop',
    phone: '+221771987654',
  },
];

const today = new Date();
const isoHoursAgo = (h: number) => new Date(today.getTime() - h * 3_600_000).toISOString();
const isoDaysAgo = (d: number) => new Date(today.getTime() - d * 86_400_000).toISOString();

export const FARMER_CONVERSATIONS: FarmerConversation[] = [
  {
    id: 'c1',
    restaurantId: 'r1',
    lastMessage: 'La livraison est bien partie ?',
    lastAt: isoHoursAgo(0.5),
    unread: 2,
    messages: [
      {
        id: 'm1',
        from: 'them',
        text: 'Bonjour Mamadou, la commande #CMD-2847 part quand ?',
        at: isoHoursAgo(2),
      },
      {
        id: 'm2',
        from: 'me',
        text: 'Bonjour ! Je prépare les 50 kg ce matin, prêt vers 11 h.',
        at: isoHoursAgo(1.5),
      },
      {
        id: 'm3',
        from: 'them',
        text: 'La livraison est bien partie ?',
        at: isoHoursAgo(0.5),
      },
    ],
  },
  {
    id: 'c2',
    restaurantId: 'r2',
    lastMessage: 'Votre compte est vérifié ✓',
    lastAt: isoDaysAgo(1),
    unread: 0,
    messages: [
      {
        id: 'm4',
        from: 'them',
        text: 'Bienvenue sur DIAMBAR AGRO ! Votre dossier a été validé.',
        at: isoDaysAgo(2),
      },
      {
        id: 'm5',
        from: 'them',
        text: 'Votre compte est vérifié ✓',
        at: isoDaysAgo(1),
      },
    ],
  },
  {
    id: 'c3',
    restaurantId: 'r3',
    lastMessage: 'Merci pour les tomates !',
    lastAt: isoDaysAgo(3),
    unread: 0,
    messages: [
      {
        id: 'm6',
        from: 'them',
        text: 'Les tomates étaient excellentes cette semaine.',
        at: isoDaysAgo(3),
      },
      {
        id: 'm7',
        from: 'me',
        text: 'Merci Chez Aminata, à la semaine prochaine !',
        at: isoDaysAgo(3),
      },
      {
        id: 'm8',
        from: 'them',
        text: 'Merci pour les tomates !',
        at: isoDaysAgo(3),
      },
    ],
  },
];
