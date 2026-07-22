import type { OrderStatus, ProductCategory } from '@/types';

export interface CatalogProduct {
  id: string;
  name: string;
  category: ProductCategory;
  pricePerKg: number;
  farmerId: string;
  farmerName: string;
  farmerRating: number;
  stockKg: number;
  minOrderKg: number;
  unit: string;
  imageUrl: string;
  galleryUrls: string[];
  description: string;
  pickupLocation: string;
  distanceKm: number;
  availableFrom?: string;
  organicCertified?: boolean;
  certifiedReasonable?: boolean;
  reviewCount: number;
  rating: number;
  isNew?: boolean;
  availableNow: boolean;
}

export interface CatalogFarmer {
  id: string;
  name: string;
  location: string;
  phone: string;
  rating: number;
  productCount: number;
  verified: boolean;
  avatarUrl: string;
  bio: string;
  totalRevenueWithRestaurant?: number;
  isNew?: boolean;
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  rating: number;
  date: string;
  text: string;
}

export interface CartLine {
  productId: string;
  quantityKg: number;
}

export type PaymentMethod = 'wave' | 'orange_money' | 'free_money' | 'cash_on_delivery';
export type DeliveryMode = 'home' | 'pickup';

export interface RestaurantOrder {
  id: string;
  reference: string;
  status: OrderStatus;
  createdAt: string;
  items: { productId: string; name: string; farmerName: string; quantityKg: number; unitPrice: number; imageUrl: string }[];
  subtotal: number;
  deliveryFee: number;
  commission: number;
  total: number;
  farmerId: string;
  farmerName: string;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  driverRating?: number;
  driverAvatarUrl?: string;
  deliveryAddress: string;
  deliverySlot?: string;
  note?: string;
  paymentMethod: PaymentMethod;
  deliveryMode: DeliveryMode;
  etaMinutes?: number;
  timeline: { label: string; time?: string; done: boolean; current?: boolean }[];
}

export interface RestaurantInvoice {
  id: string;
  number: string;
  date: string;
  dueDate?: string;
  orderReference: string;
  amount: number;
  status: 'paid' | 'pending';
}

export interface RestaurantMessage {
  id: string;
  contactId: string;
  contactName: string;
  contactRole: string;
  phone: string;
  lastMessage: string;
  time: string;
  unread: number;
  avatarUrl?: string;
}

export interface ChatMessage {
  id: string;
  from: 'me' | 'them';
  text: string;
  time: string;
}
