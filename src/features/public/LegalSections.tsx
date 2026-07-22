import type { LegalSection } from '@/data/content/public-pages';
import { cn } from '@/lib/utils';

interface LegalSectionsProps {
  sections: LegalSection[];
  className?: string;
}

export function LegalSections({ sections, className }: LegalSectionsProps) {
  return (
    <div className={cn('space-y-10', className)}>
      <p className="text-sm text-muted">Dernière mise à jour : mai 2025</p>

      <nav className="card-surface flex flex-wrap gap-2 p-4" aria-label="Sommaire">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-lg border border-subtle bg-base px-3 py-1.5 text-xs font-medium text-secondary transition-colors hover:border-emerald-500/40 hover:text-primary"
          >
            {s.title}
          </a>
        ))}
      </nav>

      {sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-28">
          <h2 className="font-display text-xl font-semibold text-primary">{section.title}</h2>
          <div className="mt-4 space-y-3 text-secondary leading-relaxed">
            {section.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-2 pl-5">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
