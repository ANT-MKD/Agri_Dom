import { CATALOG_FARMERS, CATALOG_PRODUCTS } from '@/data/mock/restaurant';
import { INITIAL_FARMER_PRODUCTS } from '@/data/mock/farmer';
import type { CatalogFarmer, CatalogProduct } from '@/types/restaurant';
import type { FarmerProduct } from '@/types/farmer';

const PRODUCTS_KEY = 'diambar-farmer-products';
export const CATALOG_CHANNEL = 'diambar-catalog-update';

const PRIMARY_FARMER_ID = 'f1';

function loadFarmerProducts(): FarmerProduct[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) return JSON.parse(raw) as FarmerProduct[];
  } catch {
    /* ignore */
  }
  return INITIAL_FARMER_PRODUCTS.map((p) => ({ ...p }));
}

function saveFarmerProducts(products: FarmerProduct[]): void {
  try {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    window.dispatchEvent(new CustomEvent(CATALOG_CHANNEL));
  } catch {
    /* ignore */
  }
}

function getFarmerMeta(farmerId: string): CatalogFarmer {
  return (
    CATALOG_FARMERS.find((f) => f.id === farmerId) ?? {
      id: farmerId,
      name: 'Producteur DIAMBAR',
      location: 'Sénégal',
      phone: '',
      rating: 4.5,
      productCount: 0,
      verified: true,
      avatarUrl: '',
      bio: '',
    }
  );
}

export function farmerProductToCatalog(
  product: FarmerProduct,
  farmer: CatalogFarmer,
): CatalogProduct {
  const available =
    product.visibleInCatalog &&
    product.status !== 'draft' &&
    product.status !== 'inactive' &&
    product.status !== 'out_of_stock' &&
    product.stockKg > 0;

  return {
    id: product.id,
    name: product.name,
    category: product.category,
    pricePerKg: product.pricePerKg,
    farmerId: farmer.id,
    farmerName: farmer.name,
    farmerRating: farmer.rating,
    stockKg: product.stockKg,
    minOrderKg: product.minOrderKg,
    unit: product.unit,
    imageUrl: product.imageUrl,
    galleryUrls: [product.imageUrl],
    description: product.description,
    pickupLocation: product.pickupLocation,
    distanceKm: farmer.id === PRIMARY_FARMER_ID ? 45 : 60,
    availableFrom: product.availableFrom,
    organicCertified: product.organicCertified,
    certifiedReasonable: true,
    reviewCount: product.ordersThisMonth * 3 + 12,
    rating: farmer.rating,
    isNew: Date.now() - new Date(product.updatedAt).getTime() < 14 * 86_400_000,
    availableNow: available,
  };
}

/** Catalogue restaurant = produits agriculteur (f1) + catalogue seed des autres producteurs */
export function loadPlatformCatalog(): CatalogProduct[] {
  const farmer = getFarmerMeta(PRIMARY_FARMER_ID);
  const live = loadFarmerProducts()
    .filter(
      (p) =>
        p.visibleInCatalog &&
        p.status !== 'draft' &&
        p.status !== 'inactive',
    )
    .map((p) => farmerProductToCatalog(p, farmer));

  const legacyIds = new Set(live.map((p) => p.id));
  const supplemental = CATALOG_PRODUCTS.filter(
    (p) => p.farmerId !== PRIMARY_FARMER_ID && !legacyIds.has(p.id),
  );

  return [...live, ...supplemental];
}

export function subscribeCatalog(listener: () => void): () => void {
  const handler = () => listener();
  window.addEventListener(CATALOG_CHANNEL, handler);
  return () => window.removeEventListener(CATALOG_CHANNEL, handler);
}

/** Déduit le stock agriculteur après commande restaurant */
export function deductStockForOrder(
  items: { productId: string; quantityKg: number }[],
): void {
  const products = loadFarmerProducts();
  const next = products.map((p) => {
    const line = items.find((i) => i.productId === p.id);
    if (!line) return p;
    const stockKg = Math.max(0, p.stockKg - line.quantityKg);
    return {
      ...p,
      stockKg,
      status:
        stockKg <= 0
          ? ('out_of_stock' as const)
          : stockKg <= p.minStockKg
            ? ('low_stock' as const)
            : p.status === 'out_of_stock'
              ? ('active' as const)
              : p.status,
      updatedAt: new Date().toISOString(),
    };
  });
  saveFarmerProducts(next);
}

export function getCatalogProduct(productId: string): CatalogProduct | undefined {
  return loadPlatformCatalog().find((p) => p.id === productId);
}
