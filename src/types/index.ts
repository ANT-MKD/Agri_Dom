export type UserRole = 'farmer' | 'restaurant' | 'driver' | 'admin';

export type ProductCategory =
  | 'legumes'
  | 'fruits'
  | 'viande'
  | 'volaille'
  | 'cereales'
  | 'tubercules'
  | 'epices';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'in_delivery'
  | 'delivered'
  | 'cancelled';

export interface Farmer {
  id: string;
  name: string;
  location: string;
  rating: number;
  specialties: string[];
  verified: boolean;
  productCount: number;
  avatarUrl?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  location: string;
  type: string;
  isPremium?: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  pricePerKg: number;
  farmerId: string;
  farmerName: string;
  stockKg: number;
  unit: string;
  imageUrl: string;
  minOrderKg?: number;
}

export interface Driver {
  id: string;
  name: string;
  vehicle: string;
  zones: string[];
  rating: number;
  missionsCount: number;
  avatarUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  text: string;
  avatarUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period?: string;
  badge?: string;
  audience: string;
  features: string[];
  recommended?: boolean;
}
