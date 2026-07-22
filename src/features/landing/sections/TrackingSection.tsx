import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Button } from '@/components/ui/button';
import { DEMO_DRIVERS } from '@/data/mock/demo';

const TIMELINE = [
  { label: 'Commande confirmée', time: '10h30', done: true },
  { label: 'Livreur assigné — Oumar Ba', time: '10h45', done: true },
  { label: 'Produits récupérés', time: '11h15', done: true },
  { label: 'En route', time: 'En cours', done: false, active: true },
  { label: 'Livré', time: '', done: false },
];

export function TrackingSection() {
  const driver = DEMO_DRIVERS[0];

  return (
    <section className="section-padding bg-void">
      <SectionHeading title="Votre commande, en direct" />

      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <div className="card-surface relative min-h-[360px] overflow-hidden p-4">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/40 to-base" />
          <svg className="relative h-full w-full min-h-[320px]" viewBox="0 0 400 300" aria-hidden>
            <path
              d="M 60 80 Q 200 120 340 220"
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="8 6"
            />
            <circle cx="60" cy="80" r="8" fill="#10b981" className="animate-pulse" />
            <circle cx="340" cy="220" r="8" fill="#f59e0b" />
            <text x="60" y="65" fill="currentColor" className="text-[10px] fill-muted">
              Ferme Diallo — Thiès
            </text>
            <text x="280" y="250" fill="currentColor" className="text-[10px] fill-muted">
              Le Baobab — Dakar
            </text>
          </svg>
          <motion.div
            className="absolute text-2xl"
            animate={{ offsetDistance: ['0%', '100%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            style={{ offsetPath: 'path("M 60 80 Q 200 120 340 220")' }}
          >
            🏍️
          </motion.div>
        </div>

        <div className="card-surface flex flex-col p-8">
          <p className="font-mono text-sm text-muted">Commande #CMD-2847 — En cours</p>
          <div className="mt-6 flex items-center gap-4">
            <img
              src={driver.avatarUrl}
              alt={driver.name}
              className="h-14 w-14 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-primary">{driver.name}</p>
              <p className="text-sm text-amber-500">★★★★★ {driver.rating}</p>
            </div>
          </div>
          <p className="mt-6 font-mono text-4xl font-semibold text-accent">23 min</p>
          <p className="text-sm text-muted">Arrivée estimée</p>

          <ul className="mt-8 flex-1 space-y-4">
            {TIMELINE.map((step) => (
              <li key={step.label} className="flex gap-3 text-sm">
                <span
                  className={
                    step.done
                      ? 'text-emerald-500'
                      : step.active
                        ? 'text-emerald-400 animate-pulse'
                        : 'text-muted'
                  }
                >
                  {step.done ? '✓' : step.active ? '→' : '○'}
                </span>
                <span className={step.active ? 'font-medium text-primary' : 'text-secondary'}>
                  {step.label}
                  {step.time && (
                    <span className="ml-2 text-muted">— {step.time}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-sm text-secondary">
            Tomates 50kg + Oignons 30kg + Poulet 8kg
          </p>

          <Button variant="ghost" className="mt-6 w-full gap-2">
            <MessageCircle className="h-4 w-4" />
            Contacter le livreur
          </Button>
        </div>
      </div>
    </section>
  );
}
