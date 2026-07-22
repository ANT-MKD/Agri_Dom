import { cn } from '@/lib/utils';
import type { AdminUserStatus } from '@/types/admin';

const LABELS: Record<AdminUserStatus, string> = {
  active: 'Actif',
  suspended: 'Suspendu',
  pending: 'En attente',
};

const STYLES: Record<AdminUserStatus, string> = {
  active: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-600',
  suspended: 'border-red-500/30 bg-red-500/15 text-red-600',
  pending: 'border-amber-500/30 bg-amber-500/15 text-amber-600',
};

export function UserStatusBadge({ status }: { status: AdminUserStatus }) {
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
