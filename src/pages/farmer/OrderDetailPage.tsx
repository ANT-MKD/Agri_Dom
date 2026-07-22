import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Truck } from 'lucide-react';
import {
  FARMER_ROUTES,
  farmerOrderReject,
} from '@/app/routes/paths';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { OrderStatusBadge } from '@/features/farmer/components/StatusBadge';
import { formatFCFA, relativeTime } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { LiveTrackingMapLazy as LiveTrackingMap } from '@/features/tracking/components/LiveTrackingMapLazy';
import type { FarmerOrderStatus } from '@/types/farmer';

const NEXT_STATUS: Partial<Record<FarmerOrderStatus, { label: string; status: FarmerOrderStatus }>> = {
  ready: { label: 'Marquer en livraison', status: 'in_delivery' },
  in_delivery: { label: 'Marquer comme livrée', status: 'delivered' },
};

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { orders, updateOrderStatus } = useFarmerData();
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="card-surface py-12 text-center">
        <p className="text-secondary">Commande introuvable</p>
        <Button className="mt-4" asChild>
          <Link to={FARMER_ROUTES.orders}>Retour aux commandes</Link>
        </Button>
      </div>
    );
  }

  const next = NEXT_STATUS[order.status];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to={FARMER_ROUTES.orders}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux commandes
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-primary">{order.restaurantName}</h1>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="mt-1 font-mono text-sm text-muted">{order.id}</p>
          <p className="mt-1 text-sm text-muted">{relativeTime(order.createdAt)}</p>
        </div>
        <p className="font-display text-2xl font-bold text-accent">
          {formatFCFA(order.totalAmount)}
        </p>
      </div>

      {order.status === 'in_delivery' && order.driverName && (
        <LiveTrackingMap
          trackingId={order.id}
          driverName={order.driverName}
          accent="emerald"
          minHeight={400}
          autoStart
        />
      )}

      <div className="card-surface overflow-hidden">
        <div className="border-b border-subtle px-5 py-3">
          <h2 className="text-sm font-semibold text-primary">Articles commandés</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-subtle text-left text-xs uppercase text-muted">
              <th className="px-5 py-3">Produit</th>
              <th className="px-5 py-3 text-right">Qté</th>
              <th className="px-5 py-3 text-right">Prix unit.</th>
              <th className="px-5 py-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.lines.map((line, i) => (
              <tr key={i} className="border-b border-subtle last:border-0">
                <td className="px-5 py-3 font-medium text-primary">{line.productName}</td>
                <td className="px-5 py-3 text-right text-muted">
                  {line.quantity} {line.unit}
                </td>
                <td className="px-5 py-3 text-right text-muted">
                  {formatFCFA(line.unitPrice)}
                </td>
                <td className="px-5 py-3 text-right font-medium text-accent">
                  {formatFCFA(line.quantity * line.unitPrice)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card-surface p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <MapPin className="h-4 w-4 text-accent" />
            Livraison
          </div>
          <p className="mt-2 text-sm text-secondary">{order.deliveryAddress}</p>
          {order.note && (
            <p className="mt-2 text-sm text-muted">
              <span className="font-medium text-secondary">Note :</span> {order.note}
            </p>
          )}
        </div>
        {order.driverName && (
          <div className="card-surface p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <Truck className="h-4 w-4 text-accent" />
              Livreur assigné
            </div>
            <p className="mt-2 text-sm text-secondary">{order.driverName}</p>
          </div>
        )}
      </div>

      <div className="card-surface p-5">
        <h2 className="text-sm font-semibold text-primary">Historique</h2>
        <ul className="mt-4 space-y-3 border-l-2 border-emerald-500/30 pl-4">
          {order.timeline.map((step, i) => (
            <li key={i} className="relative text-sm">
              <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <p className="font-medium text-primary">{step.status}</p>
              <p className="text-xs text-muted">
                {new Date(step.at).toLocaleString('fr-FR', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-2">
        {order.status === 'pending' && (
          <>
            <Button
              className="flex-1 sm:flex-none"
              onClick={() => updateOrderStatus(order.id, 'confirmed')}
            >
              Confirmer la commande
            </Button>
            <Button variant="ghost" className="text-red-500" asChild>
              <Link to={farmerOrderReject(order.id)}>Refuser</Link>
            </Button>
          </>
        )}
        {order.status === 'confirmed' && (
          <Button onClick={() => updateOrderStatus(order.id, 'ready')}>
            Marquer prête pour enlèvement
          </Button>
        )}
        {next && (
          <Button onClick={() => updateOrderStatus(order.id, next.status)}>
            {next.label}
          </Button>
        )}
      </div>
    </div>
  );
}
