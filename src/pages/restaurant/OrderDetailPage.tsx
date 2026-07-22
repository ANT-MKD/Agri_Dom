import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Star, Truck, XCircle } from 'lucide-react';
import { RESTAURANT_INVOICES } from '@/data/mock/restaurant';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import { ContactActions } from '@/components/shared/ContactActions';
import { LiveTrackingMapLazy as LiveTrackingMap } from '@/features/tracking/components/LiveTrackingMapLazy';
import { InvoicePdfButtonLazy as InvoicePdfButton } from '@/features/invoices/InvoicePdfButtonLazy';
import { findInvoiceForOrder, orderToInvoice } from '@/features/invoices/order-to-invoice';
import { OrderTimeline } from '@/features/restaurant/components/OrderTimeline';
import { useRestaurantData } from '@/features/restaurant/context/useRestaurantData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useToast } from '@/app/providers/useToast';

const STATUS_LABELS: Record<string, string> = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  preparing: 'En préparation',
  in_delivery: 'En livraison',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

export default function RestaurantOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { success } = useToast();
  const { getOrderByReference, cancelOrder } = useRestaurantData();
  const order = id ? getOrderByReference(id) : undefined;

  useDocumentTitle(order ? `Commande ${order.reference}` : 'Commande');

  if (!order) {
    return (
      <div className="card-surface py-12 text-center">
        <p className="text-secondary">Commande introuvable</p>
        <Button className="mt-4" asChild>
          <Link to={RESTAURANT_ROUTES.orders}>Retour</Link>
        </Button>
      </div>
    );
  }

  const canCancel = order.status === 'pending' || order.status === 'confirmed';
  const showMap = order.status === 'in_delivery' && order.driverName;
  const invoice = findInvoiceForOrder(order.reference, RESTAURANT_INVOICES) ?? orderToInvoice(order);

  const handleCancel = () => {
    cancelOrder(order.reference);
    success('Commande annulée');
    navigate(RESTAURANT_ROUTES.orders);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to={RESTAURANT_ROUTES.orders}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux commandes
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-primary">{order.reference}</h1>
            <span
              className={cn(
                'rounded-full px-2.5 py-0.5 text-xs font-medium',
                order.status === 'cancelled' && 'bg-red-500/15 text-red-500',
                order.status === 'delivered' && 'bg-emerald-500/15 text-emerald-600',
                order.status === 'in_delivery' && 'bg-sky-500/15 text-sky-600',
                !['cancelled', 'delivered', 'in_delivery'].includes(order.status) &&
                  'bg-amber-500/15 text-amber-600',
              )}
            >
              {STATUS_LABELS[order.status] ?? order.status}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted">
            {order.farmerName} · {new Date(order.createdAt).toLocaleString('fr-FR')}
          </p>
        </div>
        <p className="font-display text-2xl font-bold text-amber-600">{formatFCFA(order.total)}</p>
      </div>

      {showMap && (
        <LiveTrackingMap
          trackingId={order.reference}
          driverName={order.driverName ?? 'Livreur'}
          accent="amber"
          minHeight={360}
          autoStart
        />
      )}

      <div className="card-surface p-5">
        <h2 className="font-semibold text-primary">Articles</h2>
        <ul className="mt-3 divide-y divide-subtle">
          {order.items.map((item) => (
            <li key={item.productId} className="flex justify-between py-3 text-sm">
              <span>
                {item.name} · {item.quantityKg} kg
              </span>
              <span className="font-mono">{formatFCFA(item.unitPrice * item.quantityKg)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 border-t border-subtle pt-3 text-sm text-muted">
          <p>Sous-total : {formatFCFA(order.subtotal)}</p>
          <p>Livraison : {formatFCFA(order.deliveryFee)}</p>
          <p>Commission : {formatFCFA(order.commission)}</p>
        </div>
      </div>

      <div className="card-surface p-5">
        <h2 className="font-semibold text-primary">Suivi</h2>
        <div className="mt-4">
          <OrderTimeline timeline={order.timeline} />
        </div>
      </div>

      {order.driverName && (
        <div className="card-surface flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-sky-500/15">
              <Truck className="h-6 w-6 text-sky-600" />
            </div>
            <div>
              <p className="font-medium">{order.driverName}</p>
              <p className="flex items-center gap-1 text-xs text-muted">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {order.driverRating ?? 4.8}
              </p>
            </div>
          </div>
          {order.driverPhone && (
            <ContactActions
              phone={order.driverPhone}
              messagesPath={RESTAURANT_ROUTES.messages}
              threadId="m2"
            />
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <InvoicePdfButton invoice={invoice} />
        {canCancel && (
          <Button type="button" variant="outline" className="gap-2 text-red-600" onClick={handleCancel}>
            <XCircle className="h-4 w-4" />
            Annuler la commande
          </Button>
        )}
        {order.status === 'delivered' && (
          <Button type="button" variant="outline" className="gap-2" asChild>
            <Link to={RESTAURANT_ROUTES.catalogue}>
              <Star className="h-4 w-4" />
              Commander à nouveau
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
