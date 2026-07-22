import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FARMER_ROUTES, farmerOrderDetail } from '@/app/routes/paths';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

const REASONS = [
  'Stock insuffisant',
  'Produit non disponible à la date demandée',
  'Zone de livraison non couverte',
  'Autre',
];

export default function OrderRejectPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { orders, updateOrderStatus } = useFarmerData();
  const order = orders.find((o) => o.id === id);
  const [reason, setReason] = useState(REASONS[0]);
  const [note, setNote] = useState('');

  if (!order) {
    return (
      <div className="card-surface py-12 text-center">
        <p>Commande introuvable</p>
        <Button className="mt-4" asChild>
          <Link to={FARMER_ROUTES.orders}>Retour</Link>
        </Button>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateOrderStatus(order.id, 'cancelled');
    navigate(FARMER_ROUTES.orders);
  };

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <Link
        to={farmerOrderDetail(order.id)}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour à la commande
      </Link>

      <h1 className="font-display text-2xl font-bold text-primary">Refuser la commande</h1>
      <p className="text-secondary">
        #{order.id} — {order.restaurantName} — {order.totalAmount.toLocaleString('fr-FR')} FCFA
      </p>

      <form onSubmit={handleSubmit} className="card-surface space-y-5 p-6">
        <div>
          <Label>Motif du refus</Label>
          <div className="mt-2 space-y-2">
            {REASONS.map((r) => (
              <label key={r} className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="reason"
                  value={r}
                  checked={reason === r}
                  onChange={() => setReason(r)}
                  className="accent-emerald-600"
                />
                {r}
              </label>
            ))}
          </div>
        </div>
        <div>
          <Label htmlFor="note">Message au restaurant (optionnel)</Label>
          <textarea
            id="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="mt-1 flex min-h-[100px] w-full rounded-[10px] border border-[var(--border-default)] bg-surface px-4 py-3 text-sm"
            placeholder="Expliquez la raison du refus..."
          />
        </div>
        <div className="flex gap-3">
          <Button type="button" variant="ghost" asChild className="flex-1">
            <Link to={FARMER_ROUTES.orders}>Annuler</Link>
          </Button>
          <Button type="submit" variant="ghost" className="flex-1 text-red-500">
            Confirmer le refus
          </Button>
        </div>
      </form>
    </div>
  );
}
