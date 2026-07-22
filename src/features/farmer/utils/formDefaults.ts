import type { FarmerProduct, ProductFormValues } from '@/types/farmer';

export const EMPTY_PRODUCT_FORM: ProductFormValues = {
  name: '',
  category: 'legumes',
  description: '',
  sku: '',
  barcode: '',
  unit: 'kg',
  pricePerKg: 0,
  minPrice: 0,
  stockKg: 0,
  minStockKg: 20,
  minOrderKg: 5,
  availableFrom: new Date().toISOString().slice(0, 10),
  pickupLocation: 'Ferme Diallo — Thiès',
  imageUrl: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=300&fit=crop',
  visibleInCatalog: true,
  allowRecurring: false,
  organicCertified: false,
  internalNotes: '',
};

export function productToFormValues(product: FarmerProduct): ProductFormValues {
  const { id, ordersThisMonth, updatedAt, status, ...rest } = product;
  return { ...rest, status };
}
