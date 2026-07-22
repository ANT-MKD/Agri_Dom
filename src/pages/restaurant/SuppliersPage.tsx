import { Link, useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';
import { RESTAURANT_ROUTES, restaurantSupplierDetail } from '@/app/routes/paths';
import { RESTAURANT_MESSAGES } from '@/data/mock/restaurant';
import { ContactActions } from '@/components/shared/ContactActions';
import { callContact, messagesPathWithThread } from '@/lib/contact';
import { CATALOG_FARMERS } from '@/data/mock/restaurant';
import { useRestaurantData } from '@/features/restaurant/context/useRestaurantData';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';

function threadIdForFarmer(farmerId: string): string {
  return RESTAURANT_MESSAGES.find((m) => m.contactId === farmerId)?.id ?? 'm1';
}

export default function SuppliersPage() {
  const navigate = useNavigate();
  const { orders, addToCart, products } = useRestaurantData();

  const partnered = CATALOG_FARMERS.filter((f) =>
    orders.some((o) => o.farmerId === f.id && o.status === 'delivered'),
  );
  const partneredIds = new Set(partnered.map((f) => f.id));
  const recommended = CATALOG_FARMERS.filter((f) => !partneredIds.has(f.id));

  const reorder = (farmerId: string) => {
    const lastOrder = orders.find((o) => o.farmerId === farmerId);
    if (!lastOrder) return;
    lastOrder.items.forEach((item) => addToCart(item.productId, item.quantityKg));
  };

  return (
    <div className="space-y-8">
      <h1 className="font-display text-2xl font-bold text-primary">Mes fournisseurs</h1>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-primary">Agriculteurs partenaires</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(partnered.length ? partnered : CATALOG_FARMERS.slice(0, 3)).map((farmer) => (
            <article key={farmer.id} className="card-surface p-4">
              <div className="flex gap-3">
                <img src={farmer.avatarUrl} alt="" className="h-16 w-16 rounded-full object-cover" />
                <div>
                  <h3 className="font-medium">{farmer.name}</h3>
                  <p className="text-xs text-muted">{farmer.location}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {farmer.rating}
                  </p>
                  {farmer.totalRevenueWithRestaurant && (
                    <p className="mt-1 font-mono text-xs text-secondary">
                      CA : {formatFCFA(farmer.totalRevenueWithRestaurant)}
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button size="sm" variant="outline" asChild>
                  <Link to={restaurantSupplierDetail(farmer.id)}>Voir la fiche</Link>
                </Button>
                <Button size="sm" variant="ghost" asChild>
                  <Link to={`${RESTAURANT_ROUTES.catalogue}?farmer=${farmer.id}`}>Catalogue</Link>
                </Button>
                <ContactActions
                  phone={farmer.phone}
                  messagesPath={RESTAURANT_ROUTES.messages}
                  threadId={threadIdForFarmer(farmer.id)}
                  size="sm"
                />
                <Button size="sm" onClick={() => reorder(farmer.id)}>
                  Commander à nouveau
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-primary">Agriculteurs recommandés</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recommended.map((farmer) => (
            <article key={farmer.id} className="card-surface p-4">
              <div className="flex gap-3">
                <img src={farmer.avatarUrl} alt="" className="h-14 w-14 rounded-full object-cover" />
                <div>
                  <h3 className="font-medium">{farmer.name}</h3>
                  <p className="text-xs text-muted">{farmer.location}</p>
                  <p className="text-xs">{farmer.productCount} produits · ★ {farmer.rating}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" className="flex-1" variant="outline" asChild>
                  <Link to={restaurantSupplierDetail(farmer.id)}>Découvrir</Link>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    navigate(messagesPathWithThread(RESTAURANT_ROUTES.messages, threadIdForFarmer(farmer.id)))
                  }
                >
                  Chat
                </Button>
                <Button size="sm" variant="ghost" onClick={() => callContact(farmer.phone)}>
                  Appeler
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <p className="text-xs text-muted">
        {products.length} produits disponibles sur la plateforme.
      </p>
    </div>
  );
}
