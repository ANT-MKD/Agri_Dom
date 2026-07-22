import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Truck } from 'lucide-react';
import { adminOrderDetail } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { LiveTrackingMapLazy as LiveTrackingMap } from '@/features/tracking/components/LiveTrackingMapLazy';
import { OrderStatusBadge } from '@/features/admin/components/OrderStatusBadge';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import { formatFCFA } from '@/lib/format';
import { cn } from '@/lib/utils';

export default function AdminDeliveriesPage() {
  const { orders } = useAdminData();
  const deliveries = orders.filter((o) => o.status === 'in_delivery');
  const [selectedRef, setSelectedRef] = useState<string | null>(
    () => deliveries[0]?.reference ?? null,
  );
  const selected = deliveries.find((o) => o.reference === selectedRef) ?? deliveries[0];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Livraisons en cours"
        subtitle="Suivi temps réel de toutes les courses actives"
      />

      {deliveries.length === 0 ? (
        <EmptyState
          icon={Truck}
          title="Aucune livraison active"
          description="Les commandes en livraison apparaîtront ici avec carte GPS."
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-5">
          <div className="space-y-2 xl:col-span-2">
            {deliveries.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setSelectedRef(o.reference)}
                className={cn(
                  'card-surface w-full p-4 text-left transition-colors',
                  selected?.reference === o.reference && 'ring-2 ring-violet-500',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <Link
                    to={adminOrderDetail(o.id)}
                    onClick={(e) => e.stopPropagation()}
                    className="font-mono text-sm font-semibold text-violet-600 hover:underline"
                  >
                    {o.reference}
                  </Link>
                  <OrderStatusBadge status={o.status} />
                </div>
                <p className="mt-1 text-sm text-muted">
                  {o.farmerName} → {o.restaurantName}
                </p>
                <p className="mt-1 text-xs text-violet-600">
                  {o.driverName ?? 'Livreur'} · {o.city}
                </p>
                <p className="mt-1 font-mono text-sm">{formatFCFA(o.total)}</p>
              </button>
            ))}
          </div>

          <div className="xl:col-span-3">
            {selected && (
              <LiveTrackingMap
                trackingId={selected.reference}
                driverName={selected.driverName ?? 'Livreur'}
                accent="violet"
                minHeight={500}
                autoStart
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
