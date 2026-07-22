import type { UserRole } from '@/types';

export const ADMIN_ACCESS_CODE = 'DIAMBAR2025';

export const CITIES = [
  'Dakar',
  'Thiès',
  'Mbour',
  'Saint-Louis',
  'Ziguinchor',
  'Autre',
] as const;

export const PRODUCT_TYPE_OPTIONS = [
  'Légumes',
  'Fruits',
  'Céréales',
  'Viande/Volaille',
  'Tubercules',
  'Épices',
] as const;

export const CUISINE_TYPES = [
  'Sénégalaise',
  'Internationale',
  'Fast-food',
  'Hôtel',
  'Autre',
] as const;

export const VEHICLE_TYPES = ['Moto', 'Vélo', 'Voiture', 'Camionnette'] as const;

export const DELIVERY_ZONES = [
  'Dakar-Plateau',
  'Dakar-Banlieue',
  'Thiès',
  'Mbour',
] as const;

export interface RoleOption {
  id: UserRole;
  emoji: string;
  title: string;
  description: string;
  color: 'emerald' | 'amber' | 'blue' | 'violet';
}

export const ROLE_OPTIONS: RoleOption[] = [
  {
    id: 'farmer',
    emoji: '🌾',
    title: 'Agriculteur',
    description: 'Je vends mes produits agricoles',
    color: 'emerald',
  },
  {
    id: 'restaurant',
    emoji: '🍽️',
    title: 'Restaurant',
    description: "Je m'approvisionne directement",
    color: 'amber',
  },
  {
    id: 'driver',
    emoji: '🚚',
    title: 'Livreur',
    description: 'Je livre les commandes',
    color: 'blue',
  },
  {
    id: 'admin',
    emoji: '🔧',
    title: 'Administrateur',
    description: 'Je gère la plateforme',
    color: 'violet',
  },
];

/** Comptes démo pour connexion mock */
export const DEMO_ACCOUNTS: Record<
  string,
  { password: string; role: UserRole; firstName: string; lastName: string; displayName?: string }
> = {
  'mamadou@diambar.sn': {
    password: 'demo1234',
    role: 'farmer',
    firstName: 'Mamadou',
    lastName: 'Diallo',
  },
  'baobab@diambar.sn': {
    password: 'demo1234',
    role: 'restaurant',
    firstName: 'Le',
    lastName: 'Baobab',
    displayName: 'Le Baobab',
  },
  'oumar@diambar.sn': {
    password: 'demo1234',
    role: 'driver',
    firstName: 'Oumar',
    lastName: 'Ba',
  },
  'admin@diambar.sn': {
    password: 'admin2025',
    role: 'admin',
    firstName: 'Admin',
    lastName: 'Diambar',
  },
};
