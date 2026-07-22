import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { formatFCFA } from '@/lib/format';
import { LANDING_STATS } from '@/data/mock/demo';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-10 lg:py-28">
        <div>
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-600/10 px-4 py-1.5 text-sm text-emerald-700 dark:text-emerald-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" style={{ animation: 'pulse-glow 2s infinite' }} />
            Plateforme N°1 d&apos;approvisionnement agricole au Sénégal 🇸🇳
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.05] tracking-tight text-primary"
          >
            Du Champ
            <br />
            à Votre{' '}
            <span className="gradient-text">Cuisine.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 max-w-xl text-lg text-secondary leading-relaxed"
          >
            Une plateforme intelligente qui connecte agriculteurs, restaurants et livreurs
            dans un écosystème moderne de logistique alimentaire au Sénégal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Button size="lg" asChild>
              <Link to={PUBLIC_ROUTES.register}>
                Commencer maintenant
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button variant="ghost" size="lg" className="gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-default bg-surface">
                <Play className="h-3 w-3 fill-current" />
              </span>
              Voir la démo
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 flex flex-wrap gap-8 border-t border-subtle pt-8"
          >
            {LANDING_STATS.map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-8">
                {i > 0 && <div className="hidden h-10 w-px bg-[var(--border-subtle)] sm:block" />}
                <div>
                  <p className="font-mono text-2xl font-semibold text-primary md:text-3xl">
                    {stat.value}
                    {stat.suffix}
                  </p>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="relative hidden lg:block"
          style={{ animation: 'float 4s ease-in-out infinite' }}
        >
          <div
            className="card-surface relative p-6"
            style={{
              transform: 'perspective(1000px) rotateY(-8deg) rotateX(3deg)',
              boxShadow: '0 0 80px rgba(5, 150, 105, 0.2)',
            }}
          >
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              Commande en cours
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-primary">
              Mamadou Diallo — Tomates 50kg
            </p>
            <p className="mt-1 font-mono text-2xl text-accent">{formatFCFA(42500)}</p>
            <span className="mt-4 inline-flex rounded-full bg-emerald-600/15 px-3 py-1 text-sm text-emerald-600 dark:text-emerald-400">
              En livraison...
            </span>
            <div className="mt-6 h-24 rounded-xl bg-elevated" />
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="card-surface absolute -top-4 -left-8 p-4 text-sm shadow-lg"
          >
            <p className="font-mono text-accent">★ 4.9</p>
            <p className="text-muted">Satisfaction</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 4, delay: 0.5 }}
            className="card-surface absolute -right-4 -bottom-4 max-w-[220px] p-4 text-sm shadow-lg"
          >
            <p className="font-medium text-primary">Livraison en cours</p>
            <p className="text-muted">Oumar Ba — 23 min</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
