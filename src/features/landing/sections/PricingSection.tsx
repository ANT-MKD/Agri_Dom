import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Button } from '@/components/ui/button';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { PRICING_PLANS } from '@/data/mock/demo';
import { cn } from '@/lib/utils';

export function PricingSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="section-padding bg-void">
      <SectionHeading title="Des tarifs transparents" />

      <div className="mb-12 flex justify-center">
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
            Annuel (-20%)
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
        {PRICING_PLANS.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              'card-surface flex flex-col p-8',
              plan.recommended && 'relative border-2 border-emerald-600 md:-mt-4 md:mb-4',
            )}
          >
            {plan.badge && (
              <span className="mb-4 inline-flex w-fit rounded-full bg-emerald-600/15 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {plan.badge}
              </span>
            )}
            <h3 className="font-display text-xl font-bold text-primary">{plan.name}</h3>
            <p className="mt-4 font-mono text-3xl font-semibold text-primary">
              {plan.price === 'Sur mesure' ? (
                plan.price
              ) : (
                <>
                  {plan.price === '0' ? '0' : annual && plan.id === 'pro' ? '12 000' : plan.price}
                  {plan.period && (
                    <span className="text-base font-normal text-muted"> {plan.period}</span>
                  )}
                </>
              )}
            </p>
            <p className="mt-2 text-sm text-muted">{plan.audience}</p>
            <ul className="mt-6 flex-1 space-y-2">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-secondary">
                  <span className="text-emerald-500">✓</span> {f}
                </li>
              ))}
            </ul>
            <Button
              variant={plan.recommended ? 'primary' : 'ghost'}
              className="mt-8 w-full"
              asChild
            >
              <Link
                to={
                  plan.id === 'enterprise'
                    ? PUBLIC_ROUTES.contact
                    : PUBLIC_ROUTES.register
                }
              >
                {plan.id === 'enterprise' ? 'Nous contacter' : 'Commencer'}
              </Link>
            </Button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
