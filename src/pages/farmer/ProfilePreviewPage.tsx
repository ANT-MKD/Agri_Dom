import { Link } from 'react-router-dom';
import { Star, ShieldCheck } from 'lucide-react';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { CATALOG_FARMERS } from '@/data/mock/restaurant';
import { loadPlatformCatalog } from '@/lib/platform-catalog';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';

export default function ProfilePreviewPage() {
  const farmer = CATALOG_FARMERS.find((f) => f.id === 'f1') ?? CATALOG_FARMERS[0];
  const products = loadPlatformCatalog().filter((p) => p.farmerId === farmer.id);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Aperçu public"
        subtitle="Ce que les restaurants voient sur votre fiche producteur"
        actions={
          <Button variant="outline" asChild>
            <Link to={FARMER_ROUTES.settings}>Modifier mon profil</Link>
          </Button>
        }
      />

      <div className="card-surface p-6 md:flex md:gap-6">
        <img
          src={farmer.avatarUrl}
          alt=""
          className="mx-auto h-24 w-24 rounded-full object-cover md:mx-0"
        />
        <div className="mt-4 flex-1 text-center md:mt-0 md:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
            <h2 className="font-display text-2xl font-bold text-primary">{farmer.name}</h2>
            {farmer.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/15 px-2 py-0.5 text-xs text-emerald-600">
                <ShieldCheck className="h-3 w-3" />
                Vérifié
              </span>
            )}
          </div>
          <p className="mt-1 text-muted">{farmer.location}</p>
          <p className="mt-1 flex items-center justify-center gap-1 md:justify-start">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {farmer.rating} · {farmer.productCount} produits
          </p>
          {farmer.bio && <p className="mt-3 text-sm text-secondary leading-relaxed">{farmer.bio}</p>}
        </div>
      </div>

      <section>
        <h3 className="mb-4 font-semibold text-primary">Catalogue visible</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article key={p.id} className="card-surface overflow-hidden">
              <img src={p.imageUrl} alt="" className="h-32 w-full object-cover" />
              <div className="p-4">
                <p className="font-medium text-primary">{p.name}</p>
                <p className="font-mono text-sm text-emerald-600">
                  {formatFCFA(p.pricePerKg)} / {p.unit}
                </p>
                <p className="text-xs text-muted">{p.stockKg} kg en stock</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
