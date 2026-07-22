import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { PRICING_PLANS } from '@/data/content/marketing';
import { COMMISSION_RANGE } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <PublicPageLayout
      title="Tarifs"
      subtitle={`Transparence totale : commission ${COMMISSION_RANGE} sur les commandes selon votre offre, sans frais cachés.`}
      narrow={false}
    >
      <div className="mb-10 flex justify-center">
        <div className="inline-flex rounded-xl border border-default bg-surface p-1">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={cn(
              'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
              !annual ? 'bg-emerald-600 text-white' : 'text-secondary',
            )}
          >
            Mensuel
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={cn(
              'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
              annual ? 'bg-emerald-600 text-white' : 'text-secondary',
            )}
          >
            Annuel (−20 %)
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {PRICING_PLANS.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={cn(
              'card-surface flex flex-col p-8',
              plan.recommended && 'border-2 border-emerald-600',
            )}
          >
            {plan.badge && (
              <span className="mb-3 w-fit rounded-full bg-emerald-600/15 px-3 py-1 text-xs font-medium text-emerald-600">
                {plan.badge}
              </span>
            )}
            <h2 className="font-display text-xl font-bold text-primary">{plan.name}</h2>
            <p className="mt-4 font-mono text-3xl font-semibold">
              {plan.price === 'Sur mesure'
                ? plan.price
                : `${plan.price === '0' ? '0' : annual && plan.id === 'pro' ? '12 000' : plan.price} FCFA`}
              {plan.period && <span className="text-base font-normal text-muted">{plan.period}</span>}
            </p>
            <p className="mt-2 text-sm text-muted">{plan.audience}</p>
            <ul className="mt-6 flex-1 space-y-2">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-secondary">
                  <span className="text-emerald-500">✓</span> {f}
                </li>
              ))}
            </ul>
            <Button className="mt-8 w-full" variant={plan.recommended ? 'primary' : 'outline'} asChild>
              <Link to={plan.id === 'enterprise' ? PUBLIC_ROUTES.contact : PUBLIC_ROUTES.register}>
                {plan.id === 'enterprise' ? 'Nous contacter' : 'Commencer'}
              </Link>
            </Button>
          </motion.div>
        ))}
      </div>

      <div className="card-surface mt-12 p-6 text-sm text-secondary">
        <p className="font-medium text-primary">Frais de livraison</p>
        <p className="mt-2">
          Calculés selon la distance et le volume (barème publié dans votre espace restaurant).
          Livraison offerte au-delà de 50 000 FCFA de sous-total sur une commande.
        </p>
      </div>
    </PublicPageLayout>
  );
}
