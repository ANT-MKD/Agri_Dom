import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function StockEntryPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { getProduct, addStockEntry } = useFarmerData();
  const product = productId ? getProduct(productId) : undefined;

  const [quantity, setQuantity] = useState('');
  const [reference, setReference] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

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
    if (qty <= 0) return;
    addStockEntry(product.id, qty, reference, note);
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

      <h1 className="font-display text-2xl font-bold text-primary">Entrée de stock</h1>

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
          <Label htmlFor="qty">Quantité à ajouter ({product.unit}) *</Label>
          <Input
            id="qty"
            type="number"
            min={1}
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="date">Date</Label>
          <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <Label htmlFor="ref">Référence fournisseur</Label>
          <Input
            id="ref"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="REC-2025-XXX"
          />
        </div>
        <div>
          <Label htmlFor="note">Note</Label>
          <textarea
            id="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="flex min-h-[80px] w-full rounded-[10px] border border-[var(--border-default)] bg-surface px-4 py-3 text-sm"
          />
        </div>
        <Button type="submit" className="w-full">
          Enregistrer l&apos;entrée
        </Button>
      </form>
    </div>
  );
}
