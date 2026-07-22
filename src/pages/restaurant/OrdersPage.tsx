import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { restaurantOrderDetail } from '@/app/routes/paths';
import { RESTAURANT_INVOICES } from '@/data/mock/restaurant';
import { useRestaurantData } from '@/features/restaurant/context/useRestaurantData';
import { InvoicePdfButtonLazy as InvoicePdfButton } from '@/features/invoices/InvoicePdfButtonLazy';
import { findInvoiceForOrder, orderToInvoice } from '@/features/invoices/order-to-invoice';
import { OrderTimeline } from '@/features/restaurant/components/OrderTimeline';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Tab = 'active' | 'pending' | 'delivered' | 'cancelled';

const TABS: { id: Tab; label: string; statuses: string[] }[] = [
  { id: 'active', label: 'En cours', statuses: ['confirmed', 'preparing', 'in_delivery'] },
  { id: 'pending', label: 'En attente', statuses: ['pending'] },
  { id: 'delivered', label: 'Livrées', statuses: ['delivered'] },
  { id: 'cancelled', label: 'Annulées', statuses: ['cancelled'] },
];

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-amber-500/15 text-amber-600',
  confirmed: 'bg-blue-500/15 text-blue-600',
  preparing: 'bg-violet-500/15 text-violet-600',
  in_delivery: 'bg-emerald-600/15 text-emerald-600',
  delivered: 'bg-emerald-600/15 text-emerald-700',
  cancelled: 'bg-red-500/15 text-red-500',
};

export default function OrdersPage() {
  const { orders } = useRestaurantData();
  const [tab, setTab] = useState<Tab>('active');
  const [expanded, setExpanded] = useState<string | null>(null);

  const currentTab = TABS.find((t) => t.id === tab)!;
  const filtered = orders.filter((o) => currentTab.statuses.includes(o.status));

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-primary">Mes commandes</h1>

      <div className="flex flex-wrap gap-2 border-b border-subtle pb-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
              tab === t.id ? 'bg-emerald-600 text-white' : 'text-secondary hover:bg-surface',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <p className="py-12 text-center text-muted">Aucune commande dans cette catégorie.</p>
        ) : (
          filtered.map((order) => {
            const open = expanded === order.id;
            return (
              <article key={order.id} className="card-surface overflow-hidden">
                <button
                  type="button"
                  className="flex w-full items-center justify-between p-4 text-left"
                  onClick={() => setExpanded(open ? null : order.id)}
                >
                  <div>
                    <Link
                      to={restaurantOrderDetail(order.reference)}
                      className="font-mono font-semibold hover:text-amber-600"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {order.reference}
                    </Link>
                    <p className="text-xs text-muted">
                      {new Date(order.createdAt).toLocaleDateString('fr-FR')} · {order.farmerName}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm">{formatFCFA(order.total)}</span>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-xs font-medium capitalize',
                        STATUS_COLORS[order.status],
                      )}
                    >
                      {order.status.replace('_', ' ')}
                    </span>
                    <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
                  </div>
                </button>
                {open && (
                  <div className="border-t border-subtle p-4">
                    <ul className="mb-4 space-y-2 text-sm">
                      {order.items.map((item, i) => (
                        <li key={i} className="flex justify-between">
                          <span>
                            {item.name} × {item.quantityKg}
                          </span>
                          <span className="font-mono">
                            {formatFCFA(item.unitPrice * item.quantityKg)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {order.driverName && (
                      <p className="mb-3 text-sm text-muted">Livreur : {order.driverName}</p>
                    )}
                    <OrderTimeline timeline={order.timeline} />
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Button variant="outline" size="sm" asChild>
                        <Link to={restaurantOrderDetail(order.reference)}>
                          <ExternalLink className="mr-2 h-3.5 w-3.5" />
                          Voir le détail
                        </Link>
                      </Button>
                      <InvoicePdfButton
                        invoice={
                          findInvoiceForOrder(order.reference, RESTAURANT_INVOICES) ??
                          orderToInvoice(order)
                        }
                        order={order}
                        label="Télécharger la facture PDF"
                      />
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
