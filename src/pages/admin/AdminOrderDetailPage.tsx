import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  ADMIN_ROUTES,
  adminFarmerDetail,
  adminRestaurantDetail,
} from '@/app/routes/paths';
import { LiveTrackingMapLazy as LiveTrackingMap } from '@/features/tracking/components/LiveTrackingMapLazy';
import { OrderStatusBadge } from '@/features/admin/components/OrderStatusBadge';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import { formatFCFA, relativeTime } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import type { AdminOrderStatus } from '@/types/admin';

export default function AdminOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getOrderById, updateOrderStatus, assignDriver, drivers } = useAdminData();
  const order = id ? getOrderById(id) : undefined;

  if (!order) {
    return (
      <div className="card-surface py-12 text-center">
        <p className="text-secondary">Commande introuvable</p>
        <Button className="mt-4" asChild>
          <Link to={ADMIN_ROUTES.orders}>Retour</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        to={ADMIN_ROUTES.orders}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux commandes
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-primary">{order.reference}</h1>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="mt-1 text-sm text-muted">{relativeTime(order.createdAt)} · {order.city}</p>
        </div>
        <p className="font-display text-2xl font-bold text-violet-600">
          {formatFCFA(order.total)}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card-surface p-4">
          <p className="text-xs text-muted">Restaurant</p>
          <p className="font-medium">{order.restaurantName}</p>
          {order.restaurantId && (
            <Link
              to={adminRestaurantDetail(order.restaurantId)}
              className="text-xs text-violet-600"
            >
              Voir fiche
            </Link>
          )}
        </div>
        <div className="card-surface p-4">
          <p className="text-xs text-muted">Agriculteur</p>
          <p className="font-medium">{order.farmerName}</p>
          {order.farmerId && (
            <Link to={adminFarmerDetail(order.farmerId)} className="text-xs text-violet-600">
              Voir fiche
            </Link>
          )}
        </div>
        <div className="card-surface p-4">
          <p className="text-xs text-muted">Livreur</p>
          <p className="font-medium">{order.driverName ?? 'Non assigné'}</p>
        </div>
      </div>

      {order.status === 'in_delivery' && (
        <LiveTrackingMap
          trackingId={order.reference}
          driverName={order.driverName ?? 'Livreur'}
          accent="violet"
          minHeight={420}
        />
      )}

      <div className="card-surface p-5">
        <h3 className="font-semibold text-primary">Actions</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          <Select
            className="h-10 min-w-[160px]"
            value={order.status}
            onChange={(e) => updateOrderStatus(order.id, e.target.value as AdminOrderStatus)}
          >
            <option value="pending">En attente</option>
            <option value="confirmed">Confirmée</option>
            <option value="ready">Prête</option>
            <option value="in_delivery">En livraison</option>
            <option value="delivered">Livrée</option>
            <option value="cancelled">Annulée</option>
          </Select>
          <Select
            className="h-10 min-w-[180px]"
            defaultValue=""
            onChange={(e) => {
              if (e.target.value) assignDriver(order.id, e.target.value);
            }}
          >
            <option value="">Assigner un livreur…</option>
            {drivers
              .filter((d) => d.status === 'active')
              .map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
          </Select>
        </div>
      </div>

      {order.lines && order.lines.length > 0 && (
        <div className="card-surface overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-subtle text-left text-xs uppercase text-muted">
                <th className="px-4 py-3">Produit</th>
                <th className="px-4 py-3 text-right">Qté</th>
                <th className="px-4 py-3 text-right">Prix</th>
                <th className="px-4 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {order.lines.map((l, i) => (
                <tr key={i} className="border-b border-subtle">
                  <td className="px-4 py-3">{l.productName}</td>
                  <td className="px-4 py-3 text-right">
                    {l.quantity} {l.unit}
                  </td>
                  <td className="px-4 py-3 text-right">{formatFCFA(l.unitPrice)}</td>
                  <td className="px-4 py-3 text-right font-medium">
                    {formatFCFA(l.quantity * l.unitPrice)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {order.timeline && (
        <div className="card-surface p-5">
          <h3 className="font-semibold text-primary">Timeline</h3>
          <ul className="mt-4 space-y-2 border-l-2 border-violet-500/30 pl-4">
            {order.timeline.map((step, i) => (
              <li key={i} className="text-sm">
                <p className="font-medium">{step.status}</p>
                <p className="text-xs text-muted">{relativeTime(step.at)}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="text-sm text-muted">
        Commission plateforme : {formatFCFA(order.commission)}
        {order.deliveryAddress && ` · Livraison : ${order.deliveryAddress}`}
      </p>
    </div>
  );
}
