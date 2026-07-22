import { describe, expect, it } from 'vitest';
import { farmerProductToCatalog } from './platform-catalog';
import type { FarmerProduct } from '@/types/farmer';
import type { CatalogFarmer } from '@/types/restaurant';

const farmer: CatalogFarmer = {
  id: 'f1',
  name: 'Ferme Mamadou',
  location: 'Thiès',
  phone: '+221',
  rating: 4.8,
  productCount: 3,
  verified: true,
  avatarUrl: '',
  bio: '',
};

const product: FarmerProduct = {
  id: 'fp1',
  name: 'Tomates bio',
  category: 'legumes',
  description: 'Fraîches',
  sku: 'TOM-1',
  barcode: '',
  unit: 'kg',
  pricePerKg: 1500,
  minPrice: 1200,
  stockKg: 50,
  minStockKg: 10,
  minOrderKg: 2,
  availableFrom: '2025-01-01',
  pickupLocation: 'Thiès',
  imageUrl: '/img.jpg',
  status: 'active',
  visibleInCatalog: true,
  allowRecurring: true,
  organicCertified: true,
  internalNotes: '',
  ordersThisMonth: 4,
  updatedAt: new Date().toISOString(),
};

describe('platform-catalog', () => {
  it('expose le stock agriculteur dans le catalogue restaurant', () => {
    const catalog = farmerProductToCatalog(product, farmer);
    expect(catalog.id).toBe('fp1');
    expect(catalog.stockKg).toBe(50);
    expect(catalog.pricePerKg).toBe(1500);
    expect(catalog.availableNow).toBe(true);
  });

  it('marque indisponible si stock épuisé', () => {
    const out = farmerProductToCatalog({ ...product, stockKg: 0, status: 'out_of_stock' }, farmer);
    expect(out.availableNow).toBe(false);
  });
});
