import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PageSectionProps {
  label?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** En-tête de section compact pour les dashboards */
export function PageSection({
  label,
  title,
  subtitle,
  action,
  children,
  className,
}: PageSectionProps) {
  return (
    <section className={cn('space-y-4', className)}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          {label && (
            <p className="section-label mb-1">{label}</p>
          )}
          <h2 className="font-display text-xl font-bold tracking-tight text-primary md:text-2xl">
            {title}
          </h2>
          {subtitle && <p className="mt-1 text-sm text-secondary">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
