import type { FarmerProductStatus } from '@/types/farmer';

export function computeProductStatus(
  stockKg: number,
  minStockKg: number,
  currentStatus: FarmerProductStatus,
): FarmerProductStatus {
  if (currentStatus === 'inactive' || currentStatus === 'draft') return currentStatus;
  if (stockKg <= 0) return 'out_of_stock';
  if (stockKg < minStockKg) return 'low_stock';
  return 'active';
}

export function generateSku(name: string): string {
  const slug = name
    .slice(0, 3)
    .toUpperCase()
    .replace(/[^A-Z]/g, 'T');
  const num = Math.floor(Math.random() * 900) + 100;
  return `SKU-${slug}-${num}`;
}

export const STATUS_LABELS: Record<FarmerProductStatus, string> = {
  active: 'Actif',
  low_stock: 'Stock faible',
  out_of_stock: 'Rupture',
  inactive: 'Inactif',
  draft: 'Brouillon',
};

export const CATEGORY_LABELS: Record<string, string> = {
  legumes: 'Légumes',
  fruits: 'Fruits',
  viande: 'Viande',
  volaille: 'Volaille',
  cereales: 'Céréales',
  tubercules: 'Tubercules',
  epices: 'Épices',
};

export function stockPercent(stock: number, min: number): number {
  const max = Math.max(min * 3, stock, 1);
  return Math.min(100, Math.round((stock / max) * 100));
}
