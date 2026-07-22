import { Link } from 'react-router-dom';
import { Scale } from 'lucide-react';
import { adminOrderDetail } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import { relativeTime } from '@/lib/format';
import { Select } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import type { AdminDisputeStatus } from '@/types/admin';

const STATUS_LABELS: Record<AdminDisputeStatus, string> = {
  open: 'Ouvert',
  investigating: 'Enquête',
  resolved: 'Résolu',
};

export default function AdminDisputesPage() {
  const { disputes, updateDisputeStatus } = useAdminData();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Litiges"
        subtitle="Signalements et gestion des conflits"
      />

      <div className="space-y-3">
        {disputes.map((d) => (
          <article
            key={d.id}
            className={cn(
              'card-surface p-5',
              d.status === 'open' && 'border-amber-500/30',
            )}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-primary">{d.reason}</p>
                <p className="mt-1 text-sm text-muted">
                  {d.reportedBy} ({d.reporterRole}) ·{' '}
                  <Link to={adminOrderDetail(d.orderRef)} className="font-mono text-violet-600">
                    {d.orderRef}
                  </Link>
                </p>
                <p className="mt-1 text-xs text-muted">{relativeTime(d.createdAt)}</p>
              </div>
              <Select
                className="h-9 min-w-[130px] text-xs"
                value={d.status}
                onChange={(e) =>
                  updateDisputeStatus(d.id, e.target.value as AdminDisputeStatus)
                }
              >
                {Object.entries(STATUS_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </Select>
            </div>
          </article>
        ))}
        {disputes.length === 0 && (
          <p className="card-surface flex items-center justify-center gap-2 p-8 text-muted">
            <Scale className="h-5 w-5" />
            Aucun litige
          </p>
        )}
      </div>
    </div>
  );
}
