import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Headphones } from 'lucide-react';
import { adminSupportTicket } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import { relativeTime } from '@/lib/format';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import type { AdminTicketStatus } from '@/types/admin';

type FilterTab = 'all' | AdminTicketStatus;

const PRIORITY_STYLES = {
  low: 'text-muted',
  medium: 'text-amber-600',
  high: 'text-red-600',
};

const ROLE_LABELS = {
  farmer: 'Agriculteur',
  restaurant: 'Restaurant',
  driver: 'Livreur',
  admin: 'Admin',
};

export default function AdminSupportPage() {
  const { tickets, updateTicketStatus } = useAdminData();
  const [tab, setTab] = useState<FilterTab>('all');

  const filtered = useMemo(
    () => tickets.filter((t) => tab === 'all' || t.status === tab),
    [tickets, tab],
  );

  const count = (s: FilterTab) =>
    s === 'all' ? tickets.length : tickets.filter((t) => t.status === s).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support client"
        subtitle="Tickets et demandes d'assistance"
      />

      <Tabs value={tab} onValueChange={(v) => setTab(v as FilterTab)} accent="violet">
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="all">Tous ({count('all')})</TabsTrigger>
          <TabsTrigger value="open">Ouverts ({count('open')})</TabsTrigger>
          <TabsTrigger value="in_progress">En cours ({count('in_progress')})</TabsTrigger>
          <TabsTrigger value="resolved">Résolus ({count('resolved')})</TabsTrigger>
        </TabsList>
      </Tabs>

      {filtered.length === 0 ? (
        <EmptyState icon={Headphones} title="Aucun ticket" description="File d'attente vide." />
      ) : (
        <div className="space-y-3">
          {filtered.map((t) => (
            <article
              key={t.id}
              className={cn(
                'card-surface p-5 transition-colors hover:bg-elevated/30',
                t.priority === 'high' && 'border-red-500/30',
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Link
                    to={adminSupportTicket(t.id)}
                    className="font-semibold text-primary hover:text-violet-600"
                  >
                    {t.subject}
                  </Link>
                  <p className="mt-1 text-sm text-muted">
                    {t.fromName} · {ROLE_LABELS[t.fromRole]} ·{' '}
                    {relativeTime(t.createdAt)}
                  </p>
                  <p className={cn('mt-1 text-xs font-medium', PRIORITY_STYLES[t.priority])}>
                    Priorité {t.priority === 'high' ? 'haute' : t.priority === 'medium' ? 'moyenne' : 'basse'}
                  </p>
                </div>
                <Select
                  className="h-9 min-w-[130px] text-xs"
                  value={t.status}
                  onChange={(e) =>
                    updateTicketStatus(t.id, e.target.value as AdminTicketStatus)
                  }
                >
                  <option value="open">Ouvert</option>
                  <option value="in_progress">En cours</option>
                  <option value="resolved">Résolu</option>
                </Select>
              </div>
              <p className="mt-3 rounded-lg bg-elevated/50 p-3 text-sm text-secondary">
                {t.lastMessage}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
