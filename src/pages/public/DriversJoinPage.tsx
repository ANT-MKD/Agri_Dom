import { Link } from 'react-router-dom';
import { Truck } from 'lucide-react';
import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { DRIVER_REQUIREMENTS } from '@/data/content/marketing';
import { Button } from '@/components/ui/button';

export default function DriversJoinPage() {
  return (
    <PublicPageLayout
      title="Devenir livreur"
      subtitle="Intégrez le réseau de livraison alimentaire DIAMBAR AGRO à Dakar et Thiès."
    >
      <div className="card-surface p-6 md:p-8">
        <Truck className="h-10 w-10 text-emerald-600" />
        <h2 className="mt-4 font-display text-lg font-semibold text-primary">Profil recherché</h2>
        <ul className="mt-4 space-y-3 text-secondary">
          {DRIVER_REQUIREMENTS.map((r) => (
            <li key={r} className="flex gap-2 text-sm leading-relaxed">
              <span className="text-emerald-500">•</span> {r}
            </li>
          ))}
        </ul>
      </div>

      <div className="card-surface mt-6 grid gap-4 p-6 sm:grid-cols-3">
        {[
          { label: 'Validation dossier', value: '24–48 h' },
          { label: 'Rémunération', value: 'Par mission + bonus' },
          { label: 'Paiement', value: 'Wave / Orange Money' },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-mono text-lg font-bold text-emerald-600">{s.value}</p>
            <p className="mt-1 text-xs text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <Button className="mt-8" size="lg" asChild>
        <Link to={`${PUBLIC_ROUTES.register}?role=driver`}>Postuler comme livreur</Link>
      </Button>
    </PublicPageLayout>
  );
}
