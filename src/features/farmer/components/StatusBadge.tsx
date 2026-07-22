import { cn } from '@/lib/utils';
import { STATUS_LABELS } from '../utils/product';
import type { FarmerProductStatus, FarmerOrderStatus } from '@/types/farmer';

const productColors: Record<FarmerProductStatus, string> = {
  active: 'bg-emerald-600/15 text-emerald-600 dark:text-emerald-400',
  low_stock: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  out_of_stock: 'bg-red-500/15 text-red-500',
  inactive: 'bg-gray-500/15 text-muted',
  draft: 'bg-gray-500/15 text-muted',
};

const orderColors: Record<FarmerOrderStatus, string> = {
  pending: 'bg-amber-500/15 text-amber-600',
  confirmed: 'bg-blue-500/15 text-blue-500',
  ready: 'bg-violet-500/15 text-violet-500',
  in_delivery: 'bg-emerald-600/15 text-emerald-600',
  delivered: 'bg-emerald-600/15 text-emerald-400',
  cancelled: 'bg-red-500/15 text-red-500',
};

const orderLabels: Record<FarmerOrderStatus, string> = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  ready: 'Prête',
  in_delivery: 'En livraison',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

export function ProductStatusBadge({ status }: { status: FarmerProductStatus }) {
  return (
    <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', productColors[status])}>
      {STATUS_LABELS[status]}
    </span>
  );
}

export function OrderStatusBadge({ status }: { status: FarmerOrderStatus }) {
  return (
    <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', orderColors[status])}>
      {orderLabels[status]}
    </span>
  );
}
