import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { OrderStatusBadge } from './StatusBadge';
import type { FarmerOrder } from '@/types/farmer';

interface OrderCardProps {
  order: FarmerOrder;
  onConfirm?: () => void;
  onReject?: () => void;
  onMarkReady?: () => void;
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const h = Math.floor(diff / 3600000);
  if (h < 1) return 'il y a quelques min';
  if (h < 24) return `il y a ${h}h`;
  return `il y a ${Math.floor(h / 24)}j`;
}

export function OrderCard({ order, onConfirm, onReject, onMarkReady }: OrderCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <article className="card-surface overflow-hidden">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
        onClick={() => setOpen(!open)}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-sm text-muted">#{order.id}</span>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="mt-1 font-semibold text-primary">{order.restaurantName}</p>
          <p className="text-sm text-muted">{timeAgo(order.createdAt)}</p>
        </div>
        <div className="flex items-center gap-3">
          <p className="font-mono text-lg font-semibold text-accent">{formatFCFA(order.totalAmount)}</p>
          {open ? <ChevronUp className="h-5 w-5 text-muted" /> : <ChevronDown className="h-5 w-5 text-muted" />}
        </div>
      </button>

      {open && (
        <div className="border-t border-subtle px-5 pb-5">
          <ul className="mt-4 space-y-2">
            {order.lines.map((line, i) => (
              <li key={i} className="flex justify-between text-sm">
                <span className="text-secondary">
                  {line.productName} — {line.quantity} {line.unit}
                </span>
                <span className="font-mono text-muted">
                  {formatFCFA(line.quantity * line.unitPrice)}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">
            <strong>Livraison :</strong> {order.deliveryAddress}
          </p>
          {order.note && (
            <p className="mt-1 text-sm text-secondary">Note : {order.note}</p>
          )}
          {order.driverName && (
            <p className="mt-1 text-sm text-secondary">Livreur : {order.driverName}</p>
          )}

          <ul className="mt-4 space-y-1 border-l-2 border-emerald-600/30 pl-4">
            {order.timeline.map((t, i) => (
              <li key={i} className="text-xs text-muted">
                {t.status} — {new Date(t.at).toLocaleString('fr-FR')}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-2">
            {order.status === 'pending' && (
              <>
                <Button size="sm" onClick={onConfirm}>
                  Confirmer
                </Button>
                <Button size="sm" variant="ghost" className="text-red-500" onClick={onReject}>
                  Refuser
                </Button>
              </>
            )}
            {order.status === 'confirmed' && (
              <Button size="sm" onClick={onMarkReady}>
                Marquer prête pour enlèvement
              </Button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
