import type { DriverMissionStatus } from '@/types/driver';
import { cn } from '@/lib/utils';

const LABELS: Record<DriverMissionStatus, string> = {
  available: 'Disponible',
  active: 'En cours',
  completed: 'Terminée',
};

const STYLES: Record<DriverMissionStatus, string> = {
  available: 'bg-sky-500/15 text-sky-600 border-sky-500/30',
  active: 'bg-violet-500/15 text-violet-600 border-violet-500/30',
  completed: 'bg-slate-500/15 text-slate-600 border-slate-500/30',
};

export function MissionStatusBadge({ status }: { status: DriverMissionStatus }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold',
        STYLES[status],
      )}
    >
      {LABELS[status]}
    </span>
  );
}
