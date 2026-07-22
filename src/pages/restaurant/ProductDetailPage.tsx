import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronRight,
  Heart,
  Leaf,
  MapPin,
  Package,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import * as Accordion from '@radix-ui/react-accordion';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import { RESTAURANT_MESSAGES } from '@/data/mock/restaurant';
import { ContactActions } from '@/components/shared/ContactActions';
import { useToast } from '@/app/providers/useToast';
import { CATALOG_FARMERS, PRODUCT_REVIEWS } from '@/data/mock/restaurant';
import { CatalogProductCard } from '@/features/restaurant/components/CatalogProductCard';
import { QuantitySelector } from '@/features/restaurant/components/QuantitySelector';
import { useRestaurantData } from '@/features/restaurant/context/useRestaurantData';
import { PageSection } from '@/components/shared/PageSection';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const CATEGORY_LABELS: Record<string, string> = {
  legumes: 'Légumes',
  fruits: 'Fruits',
  volaille: 'Volaille',
  viande: 'Viandes',
  cereales: 'Céréales',
  tubercules: 'Tubercules',
  epices: 'Épices',
};

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { success } = useToast();
  const { getProduct, isFavorite, toggleFavorite, addToCart, products } = useRestaurantData();
  const product = id ? getProduct(id) : undefined;
  const [qty, setQty] = useState(product?.minOrderKg ?? 5);
  const [thumb, setThumb] = useState(0);

  useEffect(() => {
    if (product) setQty(product.minOrderKg);
  }, [product?.id, product?.minOrderKg]);

  if (!product) {
    return (
      <div className="py-20 text-center">
        <p className="text-muted">Produit introuvable.</p>
        <Button className="mt-4" asChild>
          <Link to={RESTAURANT_ROUTES.catalogue}>Retour au catalogue</Link>
        </Button>
      </div>
    );
  }

  const farmer = CATALOG_FARMERS.find((f) => f.id === product.farmerId);
  const reviews = PRODUCT_REVIEWS.filter((r) => r.productId === product.id);
  const sameFarmer = products.filter((p) => p.farmerId === product.farmerId && p.id !== product.id).slice(0, 4);
  const recommended = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const gallery = product.galleryUrls.length ? product.galleryUrls : [product.imageUrl];
  const lineTotal = qty * product.pricePerKg;

  const handleAddToCart = () => {
    addToCart(product.id, qty);
    success(`${product.name} ajouté au panier`);
  };

  const handleBuyNow = () => {
    addToCart(product.id, qty);
    navigate(RESTAURANT_ROUTES.checkout);
  };

  return (
    <div className="space-y-10 pb-24 lg:pb-8">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted">
        <Link to={RESTAURANT_ROUTES.catalogue} className="hover:text-primary">
          Catalogue
        </Link>
        <ChevronRight className="h-4 w-4 shrink-0" />
        <span>{CATEGORY_LABELS[product.category]}</span>
        <ChevronRight className="h-4 w-4 shrink-0" />
        <span className="text-primary">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Galerie */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface">
            <img src={gallery[thumb]} alt={product.name} className="h-full w-full object-cover" />
            <div className="absolute left-3 top-3 flex flex-wrap gap-2">
              {product.organicCertified && (
                <span className="flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white">
                  <Leaf className="h-3 w-3" />
                  Bio
                </span>
              )}
              {product.certifiedReasonable && (
                <span className="rounded-lg bg-white/90 px-2.5 py-1 text-xs font-medium text-emerald-800 backdrop-blur-sm">
                  Agriculture raisonnée
                </span>
              )}
            </div>
          </div>
          {gallery.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {gallery.map((url, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setThumb(i)}
                  className={cn(
                    'h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors',
                    thumb === i ? 'border-emerald-500' : 'border-transparent opacity-70 hover:opacity-100',
                  )}
                >
                  <img src={url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Infos */}
        <div>
          <p className="section-label">{CATEGORY_LABELS[product.category]}</p>
          <div className="mt-1 flex items-start justify-between gap-4">
            <h1 className="font-display text-3xl font-bold text-primary md:text-4xl">
              {product.name}
            </h1>
            <button
              type="button"
              onClick={() => toggleFavorite(product.id)}
              className="rounded-xl border border-subtle p-2.5 transition-colors hover:bg-surface"
              aria-label={isFavorite(product.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            >
              <Heart
                className={cn(
                  'h-5 w-5',
                  isFavorite(product.id) ? 'fill-red-500 text-red-500' : 'text-muted',
                )}
              />
            </button>
          </div>

          <p className="mt-2 flex items-center gap-1 text-sm">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                className={cn(
                  'h-4 w-4',
                  i <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-muted',
                )}
              />
            ))}
            <span className="ml-1 text-secondary">
              {product.rating} · {product.reviewCount} avis
            </span>
          </p>

          <p className="mt-5 font-mono text-3xl font-bold text-emerald-600 md:text-4xl">
            {formatFCFA(product.pricePerKg)}
            <span className="text-lg font-normal text-muted"> / {product.unit}</span>
          </p>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <div className="card-surface flex items-start gap-2 p-3 text-sm">
              <Package className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <p className="font-medium text-primary">Disponibilité</p>
                <p className="text-secondary">
                  {product.availableNow
                    ? `${product.stockKg} ${product.unit} en stock`
                    : `Dès le ${product.availableFrom}`}
                </p>
              </div>
            </div>
            <div className="card-surface flex items-start gap-2 p-3 text-sm">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <p className="font-medium text-primary">Livraison</p>
                <p className="text-secondary">Demain, 8h – 12h</p>
              </div>
            </div>
            <div className="card-surface flex items-start gap-2 p-3 text-sm sm:col-span-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <p className="font-medium text-primary">{product.farmerName}</p>
                <p className="text-secondary">
                  {product.pickupLocation} · {product.distanceKm} km de Dakar
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 hidden flex-wrap items-center gap-4 lg:flex">
            <QuantitySelector
              value={qty}
              min={product.minOrderKg}
              step={1}
              onChange={setQty}
            />
            <Button size="lg" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-4 w-4" />
              Ajouter au panier
            </Button>
            <Button size="lg" variant="outline" onClick={handleBuyNow}>
              Acheter maintenant
            </Button>
          </div>
          <p className="mt-3 hidden text-sm text-muted lg:block">
            Minimum {product.minOrderKg} {product.unit} · Total sélection :{' '}
            <span className="font-mono font-medium text-emerald-600">{formatFCFA(lineTotal)}</span>
          </p>

          <Accordion.Root type="multiple" className="mt-8 space-y-2" defaultValue={['desc', 'farmer']}>
            <Accordion.Item value="desc" className="card-surface overflow-hidden">
              <Accordion.Header>
                <Accordion.Trigger className="flex w-full items-center justify-between p-4 text-left font-medium hover:bg-surface/50">
                  Description
                  <ChevronRight className="h-4 w-4 transition-transform [[data-state=open]_&]:rotate-90" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="border-t border-subtle px-4 pb-4 text-sm leading-relaxed text-secondary">
                {product.description}
              </Accordion.Content>
            </Accordion.Item>
            {farmer && (
              <Accordion.Item value="farmer" className="card-surface overflow-hidden">
                <Accordion.Header>
                  <Accordion.Trigger className="flex w-full items-center justify-between p-4 text-left font-medium hover:bg-surface/50">
                    L&apos;agriculteur
                    <ChevronRight className="h-4 w-4 transition-transform [[data-state=open]_&]:rotate-90" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="border-t border-subtle p-4">
                  <div className="flex gap-4">
                    <img
                      src={farmer.avatarUrl}
                      alt=""
                      className="h-16 w-16 rounded-full object-cover ring-2 ring-emerald-500/20"
                    />
                    <div>
                      <p className="font-semibold text-primary">{farmer.name}</p>
                      <p className="mt-1 text-sm text-secondary">{farmer.bio}</p>
                      <p className="mt-2 text-sm text-muted">
                        ★ {farmer.rating} · {farmer.productCount} produits
                      </p>
                      <div className="mt-4">
                        <ContactActions
                          phone={farmer.phone}
                          messagesPath={RESTAURANT_ROUTES.messages}
                          threadId={
                            RESTAURANT_MESSAGES.find((m) => m.contactId === farmer.id)?.id ?? 'm1'
                          }
                          size="sm"
                        />
                      </div>
                    </div>
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            )}
            <Accordion.Item value="conditions" className="card-surface overflow-hidden">
              <Accordion.Header>
                <Accordion.Trigger className="flex w-full items-center justify-between p-4 text-left font-medium hover:bg-surface/50">
                  Conditions de vente
                  <ChevronRight className="h-4 w-4 transition-transform [[data-state=open]_&]:rotate-90" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="border-t border-subtle px-4 pb-4 text-sm text-secondary">
                Quantité minimum : {product.minOrderKg} {product.unit}. Annulation possible jusqu&apos;à
                2h avant la collecte.
              </Accordion.Content>
            </Accordion.Item>
            {reviews.length > 0 && (
              <Accordion.Item value="reviews" className="card-surface overflow-hidden">
                <Accordion.Header>
                  <Accordion.Trigger className="flex w-full items-center justify-between p-4 text-left font-medium hover:bg-surface/50">
                    Avis clients ({reviews.length})
                    <ChevronRight className="h-4 w-4 transition-transform [[data-state=open]_&]:rotate-90" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="border-t border-subtle space-y-4 p-4">
                  {reviews.map((r) => (
                    <div key={r.id} className="text-sm">
                      <p className="font-medium text-primary">
                        {r.author} · ★ {r.rating}
                      </p>
                      <p className="text-xs text-muted">{r.date}</p>
                      <p className="mt-1 text-secondary">{r.text}</p>
                    </div>
                  ))}
                </Accordion.Content>
              </Accordion.Item>
            )}
          </Accordion.Root>
        </div>
      </div>

      {sameFarmer.length > 0 && (
        <PageSection label="Producteur" title={`D'autres produits de ${product.farmerName}`}>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {sameFarmer.map((p) => (
              <CatalogProductCard key={p.id} product={p} />
            ))}
          </div>
        </PageSection>
      )}

      {recommended.length > 0 && (
        <PageSection label="Suggestions" title="Vous aimerez aussi">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {recommended.map((p) => (
              <CatalogProductCard key={p.id} product={p} />
            ))}
          </div>
        </PageSection>
      )}

      {/* Barre CTA mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-subtle bg-background/95 p-4 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <QuantitySelector
            value={qty}
            min={product.minOrderKg}
            step={1}
            onChange={setQty}
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs text-muted">Total</p>
            <p className="font-mono text-sm font-bold text-emerald-600">{formatFCFA(lineTotal)}</p>
          </div>
          <Button className="shrink-0" onClick={handleAddToCart}>
            <ShoppingCart className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="shrink-0" onClick={handleBuyNow}>
            Acheter
          </Button>
        </div>
      </div>
    </div>
  );
}
