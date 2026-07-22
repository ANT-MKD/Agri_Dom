import { Link } from 'react-router-dom';
import { Tractor, UtensilsCrossed } from 'lucide-react';
import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { PARTNER_BENEFITS } from '@/data/content/marketing';
import { Button } from '@/components/ui/button';

export default function PartnersPage() {
  return (
    <PublicPageLayout
      title="Devenir partenaire"
      subtitle="Rejoignez le réseau DIAMBAR AGRO en tant qu'agriculteur ou restaurant professionnel."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <article className="card-surface p-6">
          <Tractor className="h-8 w-8 text-emerald-600" />
          <h2 className="mt-4 font-display text-lg font-semibold text-primary">Agriculteur</h2>
          <ul className="mt-4 space-y-2 text-sm text-secondary">
            {PARTNER_BENEFITS.farmer.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="text-emerald-500">✓</span> {b}
              </li>
            ))}
          </ul>
          <Button className="mt-6" asChild>
            <Link to={`${PUBLIC_ROUTES.register}?role=farmer`}>Inscription agriculteur</Link>
          </Button>
        </article>

        <article className="card-surface p-6">
          <UtensilsCrossed className="h-8 w-8 text-emerald-600" />
          <h2 className="mt-4 font-display text-lg font-semibold text-primary">Restaurant</h2>
          <ul className="mt-4 space-y-2 text-sm text-secondary">
            {PARTNER_BENEFITS.restaurant.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="text-emerald-500">✓</span> {b}
              </li>
            ))}
          </ul>
          <Button className="mt-6" asChild>
            <Link to={`${PUBLIC_ROUTES.register}?role=restaurant`}>Inscription restaurant</Link>
          </Button>
        </article>
      </div>

      <p className="mt-8 text-sm text-muted">
        Questions commerciales ?{' '}
        <Link to={PUBLIC_ROUTES.contact} className="text-accent hover:underline">
          Contactez notre équipe
        </Link>
      </p>
    </PublicPageLayout>
  );
}
