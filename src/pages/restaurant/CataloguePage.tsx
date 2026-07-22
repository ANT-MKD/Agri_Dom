import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PackageSearch, Search, Sparkles, Truck } from 'lucide-react';
import {
  CATALOG_FARMERS,
  CATEGORY_ICONS,
  QUICK_FILTERS,
  RESTAURANT_PROFILE,
} from '@/data/mock/restaurant';
import { CatalogProductCard } from '@/features/restaurant/components/CatalogProductCard';
import { FarmerSpotlightCard } from '@/features/restaurant/components/FarmerSpotlightCard';
import { useRestaurantData } from '@/features/restaurant/context/useRestaurantData';
import { PageSection } from '@/components/shared/PageSection';
import { EmptyState } from '@/components/shared/EmptyState';
import { ProductCardSkeleton } from '@/components/ui/skeleton';
import type { ProductCategory } from '@/types';
import { cn } from '@/lib/utils';

export default function CataloguePage() {
  const { products } = useRestaurantData();
  const [searchParams] = useSearchParams();
  const farmerFilter = searchParams.get('farmer');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ProductCategory | 'bio' | 'all'>('all');
  const [quickFilter, setQuickFilter] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (farmerFilter) list = list.filter((p) => p.farmerId === farmerFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.farmerName.toLowerCase().includes(q) ||
          p.category.includes(q),
      );
    }
    if (category === 'bio') list = list.filter((p) => p.organicCertified);
    else if (category !== 'all') list = list.filter((p) => p.category === category);
    if (quickFilter === 'Disponible maintenant') list = list.filter((p) => p.availableNow);
    else if (quickFilter === 'Bio') list = list.filter((p) => p.organicCertified);
    else if (quickFilter) {
      const map: Record<string, ProductCategory> = {
        Légumes: 'legumes',
        Fruits: 'fruits',
        Viandes: 'viande',
        Céréales: 'cereales',
      };
      const cat = map[quickFilter];
      if (cat) list = list.filter((p) => p.category === cat);
    }
    return list;
  }, [products, farmerFilter, search, category, quickFilter]);

  const popular = [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 8);
  const displayProducts =
    search || category !== 'all' || quickFilter || farmerFilter ? filtered : popular;
  const featuredFarmers = CATALOG_FARMERS.filter((f) => !f.isNew);
  const newFarmers = CATALOG_FARMERS.filter((f) => f.isNew);
  const hasActiveFilters =
    !!search || category !== 'all' || !!quickFilter || !!farmerFilter;

  return (
    <div className="-mx-4 md:-mx-6">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 px-4 py-8 md:px-6 md:py-12">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl">
          <p className="section-label text-emerald-300/80">Marketplace · Dakar</p>
          <h1 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
            Bonjour {RESTAURANT_PROFILE.name}
          </h1>
          <p className="mt-1 text-emerald-100/80">Que souhaitez-vous commander aujourd&apos;hui ?</p>

          <div className="relative mt-6">
            <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-emerald-300/60" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tomates, poulet, oignons..."
              className="w-full rounded-2xl border border-white/10 bg-white/10 py-4 pr-4 pl-12 text-base text-white shadow-inner placeholder:text-emerald-200/40 focus:border-amber-400/50 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {QUICK_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setQuickFilter(quickFilter === f ? null : f)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-medium transition-all',
                  quickFilter === f
                    ? 'bg-amber-400 text-emerald-950 shadow-md'
                    : 'bg-white/10 text-emerald-50 hover:bg-white/20',
                )}
              >
                {f}
              </button>
            ))}
          </div>

          <p className="mt-5 flex items-center gap-2 text-sm text-emerald-200/70">
            <Truck className="h-4 w-4 shrink-0" />
            Livraison · {RESTAURANT_PROFILE.deliveryZones.join(' & ')}
          </p>
        </div>
      </section>

      {/* Sticky catégories */}
      <div className="sticky top-[57px] z-20 border-b border-subtle bg-base/90 backdrop-blur-md">
        <div className="flex gap-3 overflow-x-auto px-4 py-3 scrollbar-hide md:px-6">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={cn(
              'flex shrink-0 flex-col items-center gap-1.5',
              category === 'all' ? 'opacity-100' : 'opacity-70 hover:opacity-100',
            )}
          >
            <span
              className={cn(
                'flex h-12 w-12 items-center justify-center rounded-2xl text-lg transition-all',
                category === 'all'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                  : 'bg-surface',
              )}
            >
              🛒
            </span>
            <span className="text-[11px] font-medium">Tout</span>
          </button>
          {CATEGORY_ICONS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className="flex shrink-0 flex-col items-center gap-1.5"
            >
              <span
                className={cn(
                  'flex h-12 w-12 items-center justify-center rounded-2xl text-lg transition-all',
                  category === c.id
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                    : 'bg-surface hover:bg-elevated',
                )}
              >
                {c.emoji}
              </span>
              <span className="text-[11px] font-medium text-secondary">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-10 px-4 py-8 md:px-6">
        {/* Promo */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 p-5 text-emerald-950 md:p-6">
          <Sparkles className="absolute top-4 right-4 h-8 w-8 opacity-30" />
          <p className="text-xs font-bold tracking-wider uppercase">Offre limitée</p>
          <p className="mt-1 font-display text-lg font-bold md:text-xl">
            Livraison gratuite ce week-end dès 50 000 FCFA
          </p>
        </div>

        {!hasActiveFilters && (
          <PageSection label="Réseau" title="Producteurs en vedette">
            <div className="flex gap-4 overflow-x-auto pb-1 scrollbar-hide">
              {featuredFarmers.map((f) => (
                <FarmerSpotlightCard key={f.id} farmer={f} />
              ))}
            </div>
          </PageSection>
        )}

        <PageSection
          label="Catalogue"
          title={hasActiveFilters ? `Résultats (${displayProducts.length})` : 'Produits populaires'}
          subtitle={
            hasActiveFilters
              ? 'Affinez avec les filtres ci-dessus'
              : 'Les plus commandés par les restaurants partenaires'
          }
        >
          {loading ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : displayProducts.length === 0 ? (
            <EmptyState
              icon={PackageSearch}
              title="Aucun produit trouvé"
              description="Essayez un autre mot-clé ou retirez les filtres actifs."
              action={{
                label: 'Réinitialiser les filtres',
                onClick: () => {
                  setSearch('');
                  setCategory('all');
                  setQuickFilter(null);
                },
              }}
            />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
              {displayProducts.map((p, i) => (
                <CatalogProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </PageSection>

        {!hasActiveFilters && newFarmers.length > 0 && (
          <PageSection label="Nouveautés" title="Nouveaux producteurs">
            <div className="flex gap-4 overflow-x-auto pb-1 scrollbar-hide">
              {newFarmers.map((f) => (
                <FarmerSpotlightCard key={f.id} farmer={f} />
              ))}
            </div>
          </PageSection>
        )}
      </div>
    </div>
  );
}
