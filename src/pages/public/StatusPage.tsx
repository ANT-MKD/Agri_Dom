import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import { PLATFORM_STATUS } from '@/data/content/marketing';
import { cn } from '@/lib/utils';

const STATUS_STYLE = {
  operational: { label: 'Opérationnel', className: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400' },
  degraded: { label: 'Dégradé', className: 'bg-amber-500/15 text-amber-800 dark:text-amber-300' },
  outage: { label: 'Indisponible', className: 'bg-red-500/15 text-red-700' },
};

export default function StatusPage() {
  const allOk = PLATFORM_STATUS.every((s) => s.status === 'operational');

  return (
    <PublicPageLayout
      title="Statut de la plateforme"
      subtitle="État des services en temps quasi réel."
    >
      <div
        className={cn(
          'card-surface mb-8 p-5 text-center',
          allOk ? 'border-emerald-500/30' : 'border-amber-500/30',
        )}
      >
        <p className="font-display text-lg font-semibold text-primary">
          {allOk ? 'Tous les systèmes sont opérationnels' : 'Incident mineur en cours'}
        </p>
        <p className="mt-1 text-sm text-muted">
          Dernière vérification : {new Date().toLocaleString('fr-FR')}
        </p>
      </div>

      <ul className="space-y-2">
        {PLATFORM_STATUS.map((service) => {
          const st = STATUS_STYLE[service.status];
          return (
            <li
              key={service.name}
              className="card-surface flex items-center justify-between px-5 py-4"
            >
              <span className="font-medium text-primary">{service.name}</span>
              <span className={cn('rounded-full px-3 py-1 text-xs font-medium', st.className)}>
                {st.label}
              </span>
            </li>
          );
        })}
      </ul>
    </PublicPageLayout>
  );
}
