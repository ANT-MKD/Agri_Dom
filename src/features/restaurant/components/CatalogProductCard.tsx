import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart, Plus, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { restaurantProduct } from '@/app/routes/paths';
import { useToast } from '@/app/providers/useToast';
import { useRestaurantData } from '../context/useRestaurantData';
import { formatFCFA } from '@/lib/format';
import type { CatalogProduct } from '@/types/restaurant';
import { CATEGORY_LABELS } from '@/features/farmer/utils/product';
import { cn } from '@/lib/utils';

interface CatalogProductCardProps {
  product: CatalogProduct;
  index?: number;
}

export function CatalogProductCard({ product, index = 0 }: CatalogProductCardProps) {
  const { isFavorite, toggleFavorite, addToCart } = useRestaurantData();
  const { success } = useToast();
  const fav = isFavorite(product.id);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product.id);
    success(`${product.name} ajouté au panier`);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="card-product group overflow-hidden"
    >
      <Link
        to={restaurantProduct(product.id)}
        className="relative block aspect-[4/3] overflow-hidden bg-surface"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />

        <span className="absolute top-2.5 left-2.5 rounded-md bg-black/55 px-2 py-0.5 text-[10px] font-medium tracking-wide text-white uppercase">
          {product.farmerName.split(' ')[0]}
        </span>

        {product.organicCertified && (
          <span className="absolute bottom-2.5 left-2.5 rounded-md bg-emerald-600/90 px-2 py-0.5 text-[9px] font-semibold text-white">
            Bio
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(product.id);
          }}
          className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-base/95 shadow-sm transition-transform hover:scale-110"
          aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          <Heart
            className={cn(
              'h-4 w-4 transition-colors',
              fav ? 'fill-red-500 text-red-500' : 'text-muted',
            )}
          />
        </button>
      </Link>

      <div className="p-3.5">
        <Link to={restaurantProduct(product.id)} className="block">
          <p className="section-label">{CATEGORY_LABELS[product.category]}</p>
          <h3 className="mt-0.5 line-clamp-2 font-semibold leading-snug text-primary">{product.name}</h3>
        </Link>

        <div className="mt-2 flex items-baseline justify-between gap-2">
          <p className="font-mono text-base font-bold text-emerald-600">
            {formatFCFA(product.pricePerKg)}
            <span className="text-xs font-normal text-muted"> /{product.unit}</span>
          </p>
          <span className="flex shrink-0 items-center gap-0.5 text-xs text-secondary">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.rating}
          </span>
        </div>

        <p className="mt-1 text-[11px] text-muted">
          Min. {product.minOrderKg} {product.unit}
        </p>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span
            className={cn(
              'inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold',
              product.availableNow
                ? 'bg-emerald-600/12 text-emerald-700 dark:text-emerald-400'
                : 'bg-amber-500/12 text-amber-700 dark:text-amber-400',
            )}
          >
            <span
              className={cn(
                'mr-1.5 h-1.5 w-1.5 rounded-full',
                product.availableNow ? 'bg-emerald-500' : 'bg-amber-500',
              )}
            />
            {product.availableNow ? 'En stock' : 'Bientôt'}
          </span>
        </div>

        <motion.button
          type="button"
          onClick={handleAdd}
          whileTap={{ scale: 0.97 }}
          className={cn(
            'mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-colors',
            justAdded
              ? 'bg-emerald-700 text-white'
              : 'bg-emerald-600 text-white hover:bg-emerald-500',
          )}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" />
              Ajouté
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Ajouter
            </>
          )}
        </motion.button>
      </div>
    </motion.article>
  );
}
