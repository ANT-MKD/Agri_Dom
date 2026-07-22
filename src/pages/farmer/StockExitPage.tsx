import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';

const EXIT_REASONS = ['Vendu', 'Périmé', 'Perdu', 'Don', 'Autre'];

export default function StockExitPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { getProduct, addStockExit } = useFarmerData();
  const product = productId ? getProduct(productId) : undefined;

  const [quantity, setQuantity] = useState('');
  const [reason, setReason] = useState(EXIT_REASONS[0]);

  if (!product) {
    return (
      <div className="card-surface py-12 text-center">
        <p>Produit introuvable</p>
        <Button className="mt-4" asChild>
          <Link to={FARMER_ROUTES.stock}>Retour au stock</Link>
        </Button>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = Number(quantity);
    if (qty <= 0 || qty > product.stockKg) return;
    addStockExit(product.id, qty, reason);
    navigate(FARMER_ROUTES.stock);
  };

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <Link
        to={FARMER_ROUTES.stock}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour au stock
      </Link>

      <h1 className="font-display text-2xl font-bold text-primary">Sortie de stock</h1>

      <div className="card-surface flex items-center gap-4 p-4">
        <img src={product.imageUrl} alt="" className="h-16 w-16 rounded-xl object-cover" />
        <div>
          <p className="font-semibold text-primary">{product.name}</p>
          <p className="text-sm text-muted">
            Stock actuel : {product.stockKg} {product.unit}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card-surface space-y-5 p-6">
        <div>
          <Label htmlFor="qty">Quantité à retirer ({product.unit}) *</Label>
          <Input
            id="qty"
            type="number"
            min={1}
            max={product.stockKg}
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="reason">Raison *</Label>
          <Select id="reason" value={reason} onChange={(e) => setReason(e.target.value)}>
            {EXIT_REASONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </Select>
        </div>
        <Button type="submit" className="w-full">
          Enregistrer la sortie
        </Button>
      </form>
    </div>
  );
}
