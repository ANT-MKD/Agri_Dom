import { cn } from '@/lib/utils';
import type { AdminOrderStatus } from '@/types/admin';

const LABELS: Record<AdminOrderStatus, string> = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  ready: 'Prête',
  in_delivery: 'En livraison',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

const STYLES: Record<AdminOrderStatus, string> = {
  pending: 'border-amber-500/30 bg-amber-500/15 text-amber-600',
  confirmed: 'border-blue-500/30 bg-blue-500/15 text-blue-600',
  ready: 'border-violet-500/30 bg-violet-500/15 text-violet-600',
  in_delivery: 'border-sky-500/30 bg-sky-500/15 text-sky-600',
  delivered: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-600',
  cancelled: 'border-red-500/30 bg-red-500/15 text-red-600',
};

export function OrderStatusBadge({ status }: { status: AdminOrderStatus }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold',
        STYLES[status],
      )}
    >
      {LABELS[status]}
    </span>
  );
}
