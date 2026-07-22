import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export interface AuthSlide {
  url: string;
  caption: string;
  subtitle: string;
}

/** Images Unsplash — thème agriculture & logistique alimentaire au Sénégal */
export const AUTH_SLIDES: AuthSlide[] = [
  {
    url: 'https://images.unsplash.com/photo-1625246333195-78d9c38ae8a0?w=1200&h=900&fit=crop&q=80',
    caption: 'Des récoltes fraîches',
    subtitle: 'Tomates, légumes et fruits directement des producteurs',
  },
  {
    url: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&h=900&fit=crop&q=80',
    caption: 'Le travail des agriculteurs',
    subtitle: 'Mamadou Diallo et des centaines de producteurs partenaires',
  },
  {
    url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b0b?w=1200&h=900&fit=crop&q=80',
    caption: 'Qualité et fraîcheur',
    subtitle: 'Du champ au restaurant, sans intermédiaire',
  },
  {
    url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=900&fit=crop&q=80',
    caption: 'Marchés et restaurants',
    subtitle: 'Le Baobab, Chez Aminata et plus de 38 restaurants',
  },
  {
    url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=900&fit=crop&q=80',
    caption: 'Terres fertiles du Sénégal',
    subtitle: 'Dakar, Thiès et toute la chaîne alimentaire locale',
  },
];

const INTERVAL_MS = 5000;

interface AuthImageSlideshowProps {
  slides?: AuthSlide[];
}

export function AuthImageSlideshow({ slides = AUTH_SLIDES }: AuthImageSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  const current = slides[index];

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current.url}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={current.url}
            alt={current.caption}
            className="h-full w-full object-cover"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dégradés pour lisibilité */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/50" />
      <div className="absolute inset-0 bg-emerald-950/20 mix-blend-multiply" />

      {/* Légende slide */}
      <div className="absolute right-8 bottom-28 left-8 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.caption}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
          >
            <p className="font-display text-2xl font-bold text-white">{current.caption}</p>
            <p className="mt-2 max-w-md text-sm text-white/75">{current.subtitle}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Indicateurs */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Image ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? 'w-8 bg-emerald-400' : 'w-1.5 bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
