import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section className="section-padding">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="card-surface relative mx-auto max-w-4xl overflow-hidden rounded-3xl border-emerald-600/20 bg-gradient-to-br from-emerald-900/30 to-surface p-12 text-center md:p-16"
      >
        <div className="pointer-events-none absolute inset-0 bg-emerald-600/10" aria-hidden />
        <div className="relative">
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.75rem)] font-bold text-primary">
            Prêt à transformer votre business ?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-secondary">
            Rejoignez 60+ acteurs qui révolutionnent la chaîne alimentaire au Sénégal
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button variant="white" size="lg" asChild>
              <Link to={PUBLIC_ROUTES.register}>Créer mon compte</Link>
            </Button>
            <Button variant="ghost" size="lg">
              Parler à l&apos;équipe
            </Button>
          </div>
          <p className="mt-6 text-xs text-muted">
            Inscription gratuite · Aucune carte requise · Support en Wolof et Français 🇸🇳
          </p>
        </div>
      </motion.div>
    </section>
  );
}
