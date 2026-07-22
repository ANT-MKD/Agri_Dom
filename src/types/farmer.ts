import type { ProductCategory } from './index';

export type FarmerProductStatus = 'active' | 'low_stock' | 'out_of_stock' | 'inactive' | 'draft';

export interface FarmerProduct {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  sku: string;
  barcode: string;
  unit: string;
  pricePerKg: number;
  minPrice: number;
  stockKg: number;
  minStockKg: number;
  minOrderKg: number;
  availableFrom: string;
  pickupLocation: string;
  imageUrl: string;
  status: FarmerProductStatus;
  visibleInCatalog: boolean;
  allowRecurring: boolean;
  organicCertified: boolean;
  internalNotes: string;
  ordersThisMonth: number;
  updatedAt: string;
}

export type FarmerOrderStatus =
  | 'pending'
  | 'confirmed'
  | 'ready'
  | 'in_delivery'
  | 'delivered'
  | 'cancelled';

export interface FarmerOrderLine {
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export interface FarmerOrder {
  id: string;
  restaurantName: string;
  totalAmount: number;
  status: FarmerOrderStatus;
  createdAt: string;
  deliveryAddress: string;
  note?: string;
  driverName?: string;
  lines: FarmerOrderLine[];
  timeline: { status: string; at: string }[];
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  type: 'entry' | 'exit' | 'adjustment';
  quantity: number;
  reason?: string;
  reference?: string;
  operator: string;
  createdAt: string;
}

export interface FarmerActivity {
  id: string;
  type: 'order' | 'stock' | 'payment' | 'review';
  message: string;
  createdAt: string;
}

export interface FarmerTransaction {
  id: string;
  date: string;
  orderId: string;
  restaurantName: string;
  grossAmount: number;
  commission: number;
  netAmount: number;
  paymentStatus: 'paid' | 'pending';
  paymentMethod: string;
}

export type ProductFormValues = Omit<FarmerProduct, 'id' | 'ordersThisMonth' | 'updatedAt' | 'status'> & {
  status?: FarmerProductStatus;
};
