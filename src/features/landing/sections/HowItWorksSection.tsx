import { motion } from 'framer-motion';
import { Leaf, UtensilsCrossed, Truck } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { formatFCFA } from '@/lib/format';
import { DEMO_PRODUCTS } from '@/data/mock/demo';

const STEPS = [
  {
    num: '01',
    icon: Leaf,
    title: "L'agriculteur publie son stock",
    description:
      'Mamadou Diallo ajoute ses 200kg de tomates fraîches à 850 FCFA/kg. Photos, quantité, délai de récolte — tout est visible en temps réel.',
    visual: 'product' as const,
  },
  {
    num: '02',
    icon: UtensilsCrossed,
    title: 'Le restaurant commande directement',
    description:
      'Le Baobab Restaurant parcourt le catalogue, compare les prix et valide sa commande sans intermédiaire.',
    visual: 'cart' as const,
  },
  {
    num: '03',
    icon: Truck,
    title: 'Le livreur livre avec tracking',
    description:
      'Oumar Ba récupère chez Mamadou et livre au restaurant. Suivi GPS en temps réel.',
    visual: 'map' as const,
  },
];

function ProductPreview() {
  const product = DEMO_PRODUCTS[0];
  return (
    <div className="card-surface p-5">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="mb-4 h-32 w-full rounded-xl object-cover"
        loading="lazy"
      />
      <p className="font-semibold text-primary">{product.name}</p>
      <p className="font-mono text-accent">{product.pricePerKg} FCFA/kg</p>
      <span className="mt-2 inline-block rounded-full bg-emerald-600/15 px-2 py-0.5 text-xs text-emerald-600 dark:text-emerald-400">
        Disponible — {product.stockKg} kg
      </span>
    </div>
  );
}

function CartPreview() {
  return (
    <div className="card-surface space-y-3 p-5">
      {DEMO_PRODUCTS.slice(0, 3).map((p) => (
        <div key={p.id} className="flex justify-between text-sm">
          <span className="text-primary">{p.name}</span>
          <span className="font-mono text-muted">{p.pricePerKg} F/kg</span>
        </div>
      ))}
      <div className="border-t border-subtle pt-3">
        <p className="font-mono text-lg font-semibold text-accent">
          {formatFCFA(134200)}
        </p>
        <button type="button" className="btn-primary mt-3 w-full rounded-lg py-2 text-sm text-white">
          Commander
        </button>
      </div>
    </div>
  );
}

function MapPreview() {
  return (
    <div className="card-surface relative h-48 overflow-hidden rounded-2xl bg-elevated p-4">
      <div className="absolute inset-4 rounded-xl border border-emerald-600/20 bg-emerald-950/30 dark:bg-emerald-950/50" />
      <div className="absolute left-8 top-12 h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_12px_#10b981]" />
      <div className="absolute right-12 bottom-12 h-3 w-3 rounded-full bg-amber-500" />
      <svg className="absolute inset-0 h-full w-full" aria-hidden>
        <line
          x1="15%"
          y1="35%"
          x2="75%"
          y2="70%"
          stroke="#10b981"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
      </svg>
      <p className="absolute bottom-4 left-4 text-xs text-muted">Thiès → Dakar</p>
    </div>
  );
}

const visuals = {
  product: ProductPreview,
  cart: CartPreview,
  map: MapPreview,
};

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section-padding bg-base">
      <SectionHeading
        title="Simple. Rapide. Direct."
        subtitle="De la récolte à l'assiette en moins de 24 heures"
      />

      <div className="mx-auto max-w-5xl space-y-24">
        {STEPS.map((step, index) => {
          const Visual = visuals[step.visual];
          const isReversed = index % 2 === 1;

          return (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className={`grid items-center gap-10 md:grid-cols-2 ${isReversed ? 'md:[direction:rtl] md:*:[direction:ltr]' : ''}`}
            >
              <div className="relative">
                <span className="font-display text-[8rem] font-bold leading-none text-primary/5 absolute -top-8 -left-4">
                  {step.num}
                </span>
                <div className="relative">
                  <step.icon className="mb-4 h-10 w-10 text-emerald-600" />
                  <h3 className="font-display text-2xl font-semibold text-primary">{step.title}</h3>
                  <p className="mt-3 text-secondary leading-relaxed">{step.description}</p>
                </div>
              </div>
              <Visual />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
