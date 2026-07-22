import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Button } from '@/components/ui/button';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { cn } from '@/lib/utils';

type TabId = 'farmer' | 'restaurant' | 'driver' | 'admin';

const TABS: { id: TabId; label: string; color: string; emoji: string }[] = [
  { id: 'farmer', label: 'Agriculteur', color: 'emerald', emoji: '🌾' },
  { id: 'restaurant', label: 'Restaurant', color: 'amber', emoji: '🍽️' },
  { id: 'driver', label: 'Livreur', color: 'blue', emoji: '🚚' },
  { id: 'admin', label: 'Admin', color: 'violet', emoji: '🧑‍💻' },
];

const CONTENT: Record<
  TabId,
  { subtitle: string; benefits: string[]; stat: string; cta: string }
> = {
  farmer: {
    subtitle: 'Vendez plus, sans intermédiaire',
    benefits: [
      'Publiez vos produits en 2 minutes',
      'Commandes régulières garanties',
      'Gestion de stock automatique',
      'Paiement via Wave ou Orange Money',
      'Analytics de vos ventes',
    ],
    stat: '+40% de revenus moyens',
    cta: 'Devenir agriculteur partenaire →',
  },
  restaurant: {
    subtitle: 'Approvisionnez-vous mieux, moins cher',
    benefits: [
      'Catalogue de 50+ producteurs locaux',
      'Prix directs sans intermédiaire (-25%)',
      'Livraison rapide et trackée',
      'Historique et factures automatiques',
      'Commandes récurrentes programmables',
    ],
    stat: 'Économisez 25% en moyenne',
    cta: 'Créer mon compte restaurant →',
  },
  driver: {
    subtitle: 'Des missions, des revenus, de la liberté',
    benefits: [
      'Missions flexibles, acceptez ou refusez',
      'Navigation GPS intégrée',
      'Paiement Wave le jour même',
      'Wallet et historique de revenus',
      'Support 7j/7',
    ],
    stat: "Jusqu'à 85 000 FCFA/mois",
    cta: 'Devenir livreur partenaire →',
  },
  admin: {
    subtitle: "Contrôlez tout l'écosystème",
    benefits: [
      'Vue complète de la plateforme',
      'Gestion des commissions',
      'Validation des comptes',
      'Rapports financiers exportables',
      'Support et gestion des litiges',
    ],
    stat: 'Vision 360° de la plateforme',
    cta: 'Accéder au panneau admin →',
  },
};

const glowMap: Record<string, string> = {
  emerald: 'hover:shadow-[0_0_40px_rgba(5,150,105,0.2)]',
  amber: 'hover:shadow-[0_0_40px_rgba(245,158,11,0.2)]',
  blue: 'hover:shadow-[0_0_40px_rgba(59,130,246,0.2)]',
  violet: 'hover:shadow-[0_0_40px_rgba(139,92,246,0.2)]',
};

export function EcosystemSection() {
  const [active, setActive] = useState<TabId>('farmer');
  const tab = TABS.find((t) => t.id === active)!;
  const content = CONTENT[active];

  return (
    <section id="ecosystem" className="section-padding bg-base">
      <SectionHeading title="Une plateforme, quatre acteurs" />

      <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActive(t.id)}
            className={cn(
              'rounded-xl border px-5 py-2.5 text-sm font-medium transition-all',
              active === t.id
                ? 'border-emerald-600/50 bg-emerald-600/10 text-emerald-700 dark:text-emerald-300'
                : 'border-default bg-surface text-secondary hover:bg-elevated',
            )}
          >
            {t.emoji} {t.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className={cn(
            'card-surface mx-auto mt-12 grid max-w-5xl gap-10 p-8 md:grid-cols-2 md:p-10',
            glowMap[tab.color],
          )}
        >
          <div className="flex min-h-[200px] items-center justify-center rounded-2xl bg-elevated p-8">
            <span className="text-8xl">{tab.emoji}</span>
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-primary">
              {tab.label}s
            </h3>
            <p className="mt-2 text-secondary">{content.subtitle}</p>
            <ul className="mt-6 space-y-3">
              {content.benefits.map((b) => (
                <li key={b} className="flex gap-2 text-sm text-primary">
                  <span className="text-emerald-500">✓</span> {b}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-lg font-semibold text-accent">{content.stat}</p>
            <Button className="mt-6" asChild>
              <Link to={PUBLIC_ROUTES.register}>{content.cta}</Link>
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
