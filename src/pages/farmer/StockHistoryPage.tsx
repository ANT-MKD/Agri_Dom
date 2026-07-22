import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, Minus } from 'lucide-react';
import { FARMER_ROUTES, farmerStockEntry, farmerStockExit } from '@/app/routes/paths';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function StockHistoryPage() {
  const { productId } = useParams<{ productId: string }>();
  const { getProduct, movements } = useFarmerData();
  const product = productId ? getProduct(productId) : undefined;

  if (!product) {
    return (
      <div className="card-surface py-12 text-center">
        <p>Produit introuvable</p>
        <Button className="mt-4" asChild>
          <Link to={FARMER_ROUTES.stock}>Retour</Link>
        </Button>
      </div>
    );
  }

  const productMovements = movements.filter((m) => m.productId === product.id);

  return (
    <div className="space-y-6">
      <Link
        to={FARMER_ROUTES.stock}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour au stock
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <img src={product.imageUrl} alt="" className="h-20 w-20 rounded-2xl object-cover" />
          <div>
            <h1 className="font-display text-2xl font-bold text-primary">{product.name}</h1>
            <p className="font-mono text-sm text-muted">{product.sku}</p>
            <p className="mt-1 text-lg font-mono text-accent">
              {product.stockKg} {product.unit} en stock
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" asChild>
            <Link to={farmerStockEntry(product.id)}>
              <Plus className="mr-2 h-4 w-4" />
              Entrée
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to={farmerStockExit(product.id)}>
              <Minus className="mr-2 h-4 w-4" />
              Sortie
            </Link>
          </Button>
        </div>
      </div>

      <div className="card-surface p-6">
        <h2 className="font-display text-lg font-semibold text-primary">
          Historique des mouvements ({productMovements.length})
        </h2>
        {productMovements.length === 0 ? (
          <p className="mt-4 text-sm text-muted">Aucun mouvement enregistré pour ce produit.</p>
        ) : (
          <ul className="mt-6 space-y-0">
            {productMovements.map((m) => (
              <li
                key={m.id}
                className="relative flex gap-4 border-l-2 border-emerald-600/30 pb-6 pl-6 last:pb-0"
              >
                <span
                  className={cn(
                    'absolute -left-[9px] top-1 flex h-4 w-4 items-center justify-center rounded-full text-[10px] text-white',
                    m.type === 'entry' ? 'bg-emerald-600' : 'bg-red-500',
                  )}
                >
                  {m.type === 'entry' ? '+' : '−'}
                </span>
                <div className="flex-1">
                  <p className="font-medium text-primary">
                    {m.type === 'entry' ? 'Entrée' : 'Sortie'} de {m.quantity} {product.unit}
                  </p>
                  {m.reason && <p className="text-sm text-secondary">{m.reason}</p>}
                  {m.reference && <p className="text-xs text-muted">Réf. {m.reference}</p>}
                  <p className="mt-1 text-xs text-muted">
                    {m.operator} · {new Date(m.createdAt).toLocaleString('fr-FR')}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
