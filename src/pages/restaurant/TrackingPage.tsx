import { AlertTriangle } from 'lucide-react';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import { ContactActions } from '@/components/shared/ContactActions';
import { useRestaurantData } from '@/features/restaurant/context/useRestaurantData';
import { DeliveryTrackingMap } from '@/features/restaurant/components/DeliveryTrackingMap';
import { OrderTimeline } from '@/features/restaurant/components/OrderTimeline';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const STATUS_LABELS: Record<string, string> = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  preparing: 'En préparation',
  in_delivery: 'En livraison',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

export default function TrackingPage() {
  const { orders, activeOrderId, setActiveOrderId } = useRestaurantData();
  const activeOrders = orders.filter(
    (o) => o.status === 'in_delivery' || o.status === 'confirmed' || o.status === 'preparing',
  );
  const selected = orders.find((o) => o.id === activeOrderId) ?? activeOrders[0];
  const showLiveMap = selected?.status === 'in_delivery' && selected.driverName;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">Suivi des livraisons</h1>
        <p className="mt-1 text-sm text-muted">
          Position en direct, ETA et itinéraire — comme une app de course
        </p>
      </div>

      {showLiveMap && selected ? (
        <DeliveryTrackingMap
          trackingId={selected.reference}
          driverName={selected.driverName ?? 'Livreur'}
        />
      ) : null}

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-3 lg:col-span-2">
          <h2 className="text-sm font-medium text-muted">Commandes en cours</h2>
          {activeOrders.length === 0 ? (
            <p className="card-surface p-4 text-sm text-muted">Aucune livraison en cours.</p>
          ) : (
            activeOrders.map((order) => (
              <button
                key={order.id}
                type="button"
                onClick={() => setActiveOrderId(order.id)}
                className={cn(
                  'card-surface w-full p-4 text-left transition-colors',
                  selected?.id === order.id && 'ring-2 ring-emerald-500',
                )}
              >
                <div className="flex justify-between">
                  <span className="font-mono text-sm font-semibold">{order.reference}</span>
                  <span className="rounded-full bg-emerald-600/15 px-2 py-0.5 text-xs text-emerald-600">
                    {STATUS_LABELS[order.status]}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  {order.items.length} produit(s) · {order.farmerName}
                </p>
                {order.status === 'in_delivery' && (
                  <p className="mt-1 text-xs text-emerald-600">Suivi en direct disponible</p>
                )}
              </button>
            ))
          )}
        </div>

        <div className="space-y-4 lg:col-span-3">
          {selected ? (
            <>
              {selected.driverName && selected.status === 'in_delivery' && (
                <div className="card-surface flex flex-wrap items-center gap-4 p-4">
                  <img
                    src={selected.driverAvatarUrl}
                    alt=""
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{selected.driverName}</p>
                    <p className="text-sm text-muted">
                      ★ {selected.driverRating} · {selected.driverPhone}
                    </p>
                  </div>
                  <ContactActions
                    phone={selected.driverPhone ?? '+221771112233'}
                    messagesPath={RESTAURANT_ROUTES.messages}
                    threadId="m2"
                  />
                </div>
              )}

              <div className="card-surface p-4">
                <h3 className="font-medium">Timeline</h3>
                <div className="mt-4">
                  <OrderTimeline timeline={selected.timeline} />
                </div>
              </div>

              <div className="card-surface p-4">
                <h3 className="font-medium">Produits</h3>
                <ul className="mt-2 space-y-2 text-sm">
                  {selected.items.map((item, i) => (
                    <li key={i} className="flex justify-between">
                      <span>
                        {item.name} × {item.quantityKg}
                      </span>
                      <span className="font-mono">{formatFCFA(item.unitPrice * item.quantityKg)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-subtle pt-3 font-mono font-semibold">
                  Total : {formatFCFA(selected.total)}
                </p>
              </div>

              <Button variant="outline" className="text-amber-600">
                <AlertTriangle className="mr-2 h-4 w-4" />
                Signaler un problème
              </Button>
            </>
          ) : (
            <div className="card-surface flex min-h-[200px] items-center justify-center p-8 text-muted">
              Sélectionnez une commande pour voir les détails
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
