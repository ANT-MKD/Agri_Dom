import { Link } from 'react-router-dom';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import { CatalogProductCard } from '@/features/restaurant/components/CatalogProductCard';
import { useRestaurantData } from '@/features/restaurant/context/useRestaurantData';
import { Button } from '@/components/ui/button';

export default function FavoritesPage() {
  const { products, favorites } = useRestaurantData();
  const items = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-primary">Mes favoris</h1>
      {items.length === 0 ? (
        <div className="card-surface py-16 text-center">
          <p className="text-muted">Aucun produit en favori.</p>
          <Button className="mt-4" asChild>
            <Link to={RESTAURANT_ROUTES.catalogue}>Découvrir le catalogue</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {items.map((p) => (
            <CatalogProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
