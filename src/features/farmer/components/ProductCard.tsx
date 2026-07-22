import { Link } from 'react-router-dom';
import { Edit, Pause, Trash2 } from 'lucide-react';
import { farmerProductEdit } from '@/app/routes/paths';
import { Button } from '@/components/ui/button';
import { ProductStatusBadge } from './StatusBadge';
import { CATEGORY_LABELS, stockPercent } from '../utils/product';
import type { FarmerProduct } from '@/types/farmer';

interface ProductCardProps {
  product: FarmerProduct;
  onToggle: () => void;
  onDelete: () => void;
}

export function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
  const pct = stockPercent(product.stockKg, product.minStockKg);
  const barColor =
    product.status === 'out_of_stock'
      ? 'bg-red-500'
      : product.status === 'low_stock'
        ? 'bg-amber-500'
        : 'bg-emerald-500';

  return (
    <article className="card-product group overflow-hidden">
      <Link
        to={farmerProductEdit(product.id)}
        className="relative block aspect-[16/10] max-h-32 overflow-hidden bg-surface"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute top-2 left-2">
          <ProductStatusBadge status={product.status} />
        </div>
        <span className="absolute bottom-2 left-2 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[9px] text-white">
          {product.sku}
        </span>
      </Link>

      <div className="p-3">
        <p className="section-label">{CATEGORY_LABELS[product.category]}</p>
        <h3 className="mt-0.5 line-clamp-1 text-sm font-semibold text-primary">{product.name}</h3>
        <p className="mt-1 font-mono text-sm font-bold text-accent">
          {product.pricePerKg.toLocaleString('fr-FR')} FCFA
          <span className="text-xs font-normal text-muted">/{product.unit}</span>
        </p>

        <div className="mt-2">
          <div className="flex justify-between text-[10px] text-muted">
            <span>
              {product.stockKg} {product.unit}
            </span>
            <span>{pct}%</span>
          </div>
          <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-elevated">
            <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
          </div>
        </div>

        <p className="mt-1.5 text-[10px] text-muted">{product.ordersThisMonth} cmd. ce mois</p>

        <div className="mt-2 flex gap-1 border-t border-subtle pt-2">
          <Button variant="ghost" size="sm" className="h-8 flex-1 gap-1 px-2 text-xs" asChild>
            <Link to={farmerProductEdit(product.id)}>
              <Edit className="h-3 w-3" />
              Modifier
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onToggle} title="Activer/Désactiver">
            <Pause className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onDelete} title="Supprimer">
            <Trash2 className="h-3.5 w-3.5 text-red-500" />
          </Button>
        </div>
      </div>
    </article>
  );
}
