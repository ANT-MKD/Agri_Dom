import { Link, useParams } from 'react-router-dom';
import { Star, ShieldCheck, Users } from 'lucide-react';
import { RESTAURANT_ROUTES, restaurantSupplierDetail } from '@/app/routes/paths';
import { CATALOG_FARMERS } from '@/data/mock/restaurant';
import { ContactActions } from '@/components/shared/ContactActions';
import { RESTAURANT_MESSAGES } from '@/data/mock/restaurant';
import { useRestaurantData } from '@/features/restaurant/context/useRestaurantData';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/shared/EmptyState';

function threadId(farmerId: string): string {
  return RESTAURANT_MESSAGES.find((m) => m.contactId === farmerId)?.id ?? 'm1';
}

export default function SupplierDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { products, addToCart, orders } = useRestaurantData();
  const farmer = CATALOG_FARMERS.find((f) => f.id === id);
  const farmerProducts = products.filter((p) => p.farmerId === id);

  if (!farmer) {
    return (
      <EmptyState
        icon={Users}
        title="Producteur introuvable"
        action={{ label: 'Retour aux fournisseurs', to: RESTAURANT_ROUTES.suppliers }}
      />
    );
  }

  const orderCount = orders.filter((o) => o.farmerId === farmer.id).length;

  return (
    <div className="space-y-8">
      <Button variant="ghost" size="sm" asChild className="-ml-2">
        <Link to={RESTAURANT_ROUTES.suppliers}>← Fournisseurs</Link>
      </Button>

      <div className="card-surface p-6 md:flex md:gap-6">
        <img src={farmer.avatarUrl} alt="" className="h-28 w-28 rounded-full object-cover" />
        <div className="mt-4 flex-1 md:mt-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-primary">{farmer.name}</h1>
            {farmer.verified && (
              <span className="inline-flex items-center gap-1 text-sm text-emerald-600">
                <ShieldCheck className="h-4 w-4" />
                Vérifié
              </span>
            )}
          </div>
          <p className="text-muted">{farmer.location}</p>
          <p className="mt-1 flex items-center gap-1">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {farmer.rating} · {orderCount} commande(s) passée(s)
          </p>
          {farmer.bio && <p className="mt-3 max-w-xl text-secondary leading-relaxed">{farmer.bio}</p>}
          <div className="mt-4">
            <ContactActions
              phone={farmer.phone}
              messagesPath={RESTAURANT_ROUTES.messages}
              threadId={threadId(farmer.id)}
            />
          </div>
        </div>
      </div>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-primary">Catalogue</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {farmerProducts.map((p) => (
            <article key={p.id} className="card-surface overflow-hidden">
              <Link to={`/restaurant/products/${p.id}`}>
                <img src={p.imageUrl} alt="" className="h-36 w-full object-cover" />
              </Link>
              <div className="p-4">
                <Link to={`/restaurant/products/${p.id}`} className="font-medium hover:text-accent">
                  {p.name}
                </Link>
                <p className="font-mono text-sm text-emerald-600">
                  {formatFCFA(p.pricePerKg)} / {p.unit}
                </p>
                <Button
                  size="sm"
                  className="mt-3 w-full"
                  onClick={() => addToCart(p.id, p.minOrderKg)}
                >
                  Ajouter au panier
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <p className="text-xs text-muted">
        <Link to={restaurantSupplierDetail(farmer.id)} className="sr-only">
          {farmer.name}
        </Link>
      </p>
    </div>
  );
}
