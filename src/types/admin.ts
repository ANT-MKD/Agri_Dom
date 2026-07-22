import type { UserRole } from '@/types';

export type AdminUserStatus = 'active' | 'suspended' | 'pending';

export type VerificationDocStatus = 'pending' | 'approved' | 'rejected';

export interface VerificationDocument {
  id: string;
  label: string;
  category: 'identity' | 'business' | 'vehicle' | 'profile';
  status: VerificationDocStatus;
  uploadedAt: string;
  previewUrl?: string;
  fileName?: string;
}

export interface AdminFarmerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  status: AdminUserStatus;
  verified: boolean;
  productsCount: number;
  ordersCount: number;
  revenueMonth: number;
  joinedAt: string;
  avatarUrl: string;
  bio?: string;
  productTypes?: string[];
  documents?: VerificationDocument[];
  adminNotes?: string;
  waveNumber?: string;
  orangeNumber?: string;
}

export interface AdminRestaurantUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  type: string;
  status: AdminUserStatus;
  isPremium: boolean;
  ordersCount: number;
  spendMonth: number;
  joinedAt: string;
  avatarUrl?: string;
  contactName?: string;
  documents?: VerificationDocument[];
  adminNotes?: string;
  billingEmail?: string;
  deliveryZones?: string[];
}

export interface AdminDriverUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: AdminUserStatus;
  rating: number;
  missionsTotal: number;
  missionsMonth: number;
  vehicle: string;
  licensePlate: string;
  zones: string[];
  joinedAt: string;
  avatarUrl: string;
  documentsVerified: { license: boolean; idCard: boolean };
  documents?: VerificationDocument[];
  adminNotes?: string;
  waveNumber?: string;
}

export type AdminOrderStatus =
  | 'pending'
  | 'confirmed'
  | 'ready'
  | 'in_delivery'
  | 'delivered'
  | 'cancelled';

export interface AdminOrderLine {
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export interface AdminPlatformOrder {
  id: string;
  reference: string;
  restaurantName: string;
  restaurantId?: string;
  farmerName: string;
  farmerId?: string;
  driverName?: string;
  driverId?: string;
  status: AdminOrderStatus;
  total: number;
  commission: number;
  createdAt: string;
  city: string;
  deliveryAddress?: string;
  note?: string;
  lines?: AdminOrderLine[];
  timeline?: { status: string; at: string }[];
}

export type AdminTicketStatus = 'open' | 'in_progress' | 'resolved';
export type AdminTicketPriority = 'low' | 'medium' | 'high';

export interface AdminSupportTicket {
  id: string;
  subject: string;
  fromName: string;
  fromRole: UserRole;
  status: AdminTicketStatus;
  priority: AdminTicketPriority;
  createdAt: string;
  lastMessage: string;
  threadId: string;
  orderRef?: string;
}

export type AdminDisputeStatus = 'open' | 'investigating' | 'resolved';

export interface AdminDispute {
  id: string;
  orderRef: string;
  reportedBy: string;
  reporterRole: UserRole;
  reason: string;
  status: AdminDisputeStatus;
  createdAt: string;
}

export interface AdminPlatformSettings {
  name: string;
  commissionPercent: number;
  supportEmail: string;
  maintenance: boolean;
  deliveryFeePerKm: number;
}

export interface AdminDailyStat {
  day: string;
  gmv: number;
  orders: number;
}
