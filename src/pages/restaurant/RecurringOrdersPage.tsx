import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { useRestaurantData } from '@/features/restaurant/context/useRestaurantData';
import {
  addRecurringOrder,
  deleteRecurringOrder,
  FREQUENCY_LABELS,
  loadRecurringOrders,
  subscribeRecurringOrders,
  updateRecurringOrder,
  type RecurringFrequency,
  type RecurringOrder,
} from '@/lib/recurring-orders';
import { DELIVERY_SLOTS } from '@/data/mock/restaurant';
import { useToast } from '@/app/providers/useToast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';

export default function RecurringOrdersPage() {
  const { success } = useToast();
  const { cartLines, products } = useRestaurantData();
  const [orders, setOrders] = useState<RecurringOrder[]>(() => loadRecurringOrders());
  const [showForm, setShowForm] = useState(false);
  const [label, setLabel] = useState('');
  const [frequency, setFrequency] = useState<RecurringFrequency>('weekly');

  useEffect(() => subscribeRecurringOrders(() => setOrders(loadRecurringOrders())), []);

  const createFromCart = () => {
    if (!cartLines.length) return;
    addRecurringOrder({
      label: label || 'Commande hebdomadaire',
      frequency,
      deliverySlot: DELIVERY_SLOTS[1],
      deliveryAddress: '12 Avenue Léopold Sédar Senghor, Dakar Plateau',
      paymentMethod: 'wave',
      lines: cartLines.map((l) => ({
        productId: l.product.id,
        productName: l.product.name,
        farmerName: l.product.farmerName,
        quantityKg: l.quantityKg,
      })),
    });
    success('Commande récurrente programmée');
    setShowForm(false);
    setLabel('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Commandes récurrentes"
        subtitle="Programmez des livraisons automatiques"
        actions={
          <Button className="gap-2" onClick={() => setShowForm(!showForm)}>
            <Plus className="h-4 w-4" />
            Nouvelle récurrence
          </Button>
        }
      />

      {showForm && (
        <div className="card-surface max-w-lg space-y-4 p-5">
          <div>
            <Label>Libellé</Label>
            <Input value={label} onChange={(e) => setLabel(e.target.value)} className="mt-1.5" placeholder="Ex. Légumes du lundi" />
          </div>
          <div>
            <Label>Fréquence</Label>
            <Select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value as RecurringFrequency)}
              className="mt-1.5"
            >
              {Object.entries(FREQUENCY_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </Select>
          </div>
          <p className="text-xs text-muted">
            {cartLines.length > 0
              ? `${cartLines.length} article(s) du panier actuel seront repris.`
              : 'Ajoutez des produits au panier pour créer une récurrence.'}
          </p>
          <Button onClick={createFromCart} disabled={!cartLines.length}>
            Créer
          </Button>
        </div>
      )}

      {orders.length === 0 ? (
        <div className="card-surface py-12 text-center text-muted">
          Aucune commande récurrente.{' '}
          <Link to={RESTAURANT_ROUTES.catalogue} className="text-accent hover:underline">
            Parcourir le catalogue
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {orders.map((o) => (
            <li key={o.id} className="card-surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-primary">{o.label}</p>
                  <p className="text-sm text-muted">
                    {FREQUENCY_LABELS[o.frequency]} · prochaine :{' '}
                    {new Date(o.nextRunAt).toLocaleDateString('fr-FR')}
                  </p>
                  <ul className="mt-2 text-sm text-secondary">
                    {o.lines.map((l) => (
                      <li key={l.productId}>
                        {l.quantityKg} kg — {l.productName} ({l.farmerName})
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      updateRecurringOrder(o.id, { active: !o.active });
                      success(o.active ? 'Récurrence suspendue' : 'Récurrence réactivée');
                    }}
                  >
                    {o.active ? 'Suspendre' : 'Réactiver'}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      deleteRecurringOrder(o.id);
                      success('Récurrence supprimée');
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="text-xs text-muted">{products.length} produits disponibles au catalogue.</p>
    </div>
  );
}
