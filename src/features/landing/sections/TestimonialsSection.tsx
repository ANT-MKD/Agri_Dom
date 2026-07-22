import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { DEMO_TESTIMONIALS } from '@/data/mock/demo';
import { cn } from '@/lib/utils';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % DEMO_TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const current = DEMO_TESTIMONIALS[index];

  return (
    <section className="section-padding bg-base">
      <SectionHeading title="Ils ont transformé leur business" />

      <div
        className="relative mx-auto max-w-2xl"
        onMouseEnter={() => {}}
      >
        <AnimatePresence mode="wait">
          <motion.article
            key={current.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="card-surface p-8 md:p-10"
          >
            <span className="font-display text-6xl leading-none text-primary/10">"</span>
            <p className="mt-2 text-lg text-secondary leading-relaxed">{current.text}</p>
            <div className="mt-8 flex items-center gap-4">
              <img
                src={current.avatarUrl}
                alt={current.name}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-primary">{current.name}</p>
                <p className="text-sm text-muted">
                  {current.role} — {current.location}
                </p>
                <p className="text-amber-500 text-sm">{'★'.repeat(current.rating)}</p>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>

        <div className="mt-6 flex justify-center gap-2">
          {DEMO_TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Témoignage ${i + 1}`}
              className={cn(
                'h-2 rounded-full transition-all',
                i === index ? 'w-8 bg-emerald-600' : 'w-2 bg-elevated',
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
