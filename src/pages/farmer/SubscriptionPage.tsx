import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { PRICING_PLANS } from '@/data/content/marketing';
import { useToast } from '@/app/providers/useToast';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function SubscriptionPage() {
  const { success } = useToast();
  const pro = PRICING_PLANS.find((p) => p.id === 'pro')!;

  const upgrade = () => {
    success('Demande d\'abonnement Premium enregistrée — vous serez contacté pour le paiement.');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Abonnement"
        subtitle="Choisissez l'offre adaptée à votre exploitation"
        actions={
          <Button variant="outline" asChild>
            <Link to={FARMER_ROUTES.settings}>Paramètres</Link>
          </Button>
        }
      />

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card-surface p-6">
          <p className="text-sm text-muted">Plan actuel</p>
          <p className="mt-1 font-display text-2xl font-bold text-primary">Starter</p>
          <ul className="mt-4 space-y-2 text-sm text-secondary">
            <li>· Jusqu&apos;à 12 produits</li>
            <li>· Commission 10 %</li>
            <li>· Support email</li>
          </ul>
        </div>

        <div className="card-surface border-2 border-emerald-600 p-6">
          <p className="text-sm font-medium text-emerald-600">{pro.badge}</p>
          <p className="mt-1 font-display text-2xl font-bold text-primary">{pro.name}</p>
          <p className="font-mono text-xl">{pro.price} FCFA{pro.period}</p>
          <ul className="mt-4 space-y-2">
            {pro.features.map((f) => (
              <li key={f} className="flex gap-2 text-sm text-secondary">
                <Check className={cn('h-4 w-4 shrink-0 text-emerald-600')} />
                {f}
              </li>
            ))}
          </ul>
          <Button className="mt-6 w-full" onClick={upgrade}>
            Passer au Premium
          </Button>
        </div>
      </div>
    </div>
  );
}
