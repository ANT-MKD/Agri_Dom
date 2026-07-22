import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import type { CatalogFarmer } from '@/types/restaurant';
import { Button } from '@/components/ui/button';

interface FarmerSpotlightCardProps {
  farmer: CatalogFarmer;
}

export function FarmerSpotlightCard({ farmer }: FarmerSpotlightCardProps) {
  return (
    <article className="card-product w-52 shrink-0 overflow-hidden sm:w-56">
      <div className="relative h-24 overflow-hidden">
        <img src={farmer.avatarUrl} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        {farmer.verified && (
          <span className="absolute top-2 right-2 rounded-md bg-emerald-600 px-1.5 py-0.5 text-[9px] font-bold text-white">
            Certifié
          </span>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-primary">{farmer.name}</h3>
        <p className="text-xs text-muted">{farmer.location}</p>
        <p className="mt-1.5 flex items-center gap-1 text-xs text-secondary">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {farmer.rating} · {farmer.productCount} produits
        </p>
        {farmer.isNew && (
          <span className="mt-1 inline-block rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-600">
            Nouveau
          </span>
        )}
        <Button size="sm" className="mt-3 h-8 w-full text-xs" variant="outline" asChild>
          <Link to={`${RESTAURANT_ROUTES.catalogue}?farmer=${farmer.id}`}>Voir les produits</Link>
        </Button>
      </div>
    </article>
  );
}
