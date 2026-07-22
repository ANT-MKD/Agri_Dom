import { Link } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  CreditCard,
  Info,
  MessageSquare,
  Package,
  Warehouse,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import {
  NOTIFICATION_TYPE_LABELS,
  type AppNotification,
  type NotificationChannelPrefs,
  type NotificationType,
} from '@/data/mock/farmer-notifications';
import { relativeTime } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { useMemo, useState } from 'react';

export type NotificationAccent = 'emerald' | 'amber' | 'sky' | 'violet';

const ICONS: Record<NotificationType, LucideIcon> = {
  order: Package,
  payment: CreditCard,
  stock: Warehouse,
  system: Info,
  message: MessageSquare,
};

const TONE: Record<NotificationType, string> = {
  order: 'bg-blue-500/10 text-blue-500',
  payment: 'bg-emerald-500/10 text-emerald-500',
  stock: 'bg-amber-500/10 text-amber-500',
  system: 'bg-violet-500/10 text-violet-500',
  message: 'bg-rose-500/10 text-rose-500',
};

const UNREAD_RING: Record<NotificationAccent, string> = {
  emerald: 'border-emerald-500/30 bg-emerald-600/5',
  amber: 'border-amber-500/30 bg-amber-500/5',
  sky: 'border-sky-500/30 bg-sky-500/5',
  violet: 'border-violet-500/30 bg-violet-500/5',
};

const DOT: Record<NotificationAccent, string> = {
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  sky: 'bg-sky-500',
  violet: 'bg-violet-500',
};

function groupNotifications(list: AppNotification[]) {
  const today: AppNotification[] = [];
  const week: AppNotification[] = [];
  const older: AppNotification[] = [];
  const now = Date.now();

  list.forEach((n) => {
    const diff = (now - new Date(n.at).getTime()) / 86_400_000;
    if (diff < 1) today.push(n);
    else if (diff < 7) week.push(n);
    else older.push(n);
  });

  return { today, week, older };
}

function NotificationRow({
  notification,
  accent,
  onRead,
}: {
  notification: AppNotification;
  accent: NotificationAccent;
  onRead: (id: string) => void;
}) {
  const Icon = ICONS[notification.type];
  const inner = (
    <>
      <div className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-xl', TONE[notification.type])}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-primary">{notification.title}</span>
          <span className="shrink-0 text-[10px] text-muted">{relativeTime(notification.at)}</span>
        </div>
        <p className="mt-0.5 text-xs text-secondary">{notification.body}</p>
      </div>
      {!notification.read && (
        <span className={cn('mt-2 h-2 w-2 shrink-0 rounded-full', DOT[accent])} aria-hidden />
      )}
    </>
  );

  const rowClass = cn(
    'flex w-full items-start gap-3 p-4 text-left transition-colors',
    !notification.read && UNREAD_RING[accent],
  );

  if (notification.href) {
    return (
      <Link
        to={notification.href}
        className={cn(rowClass, 'hover:bg-elevated/80')}
        onClick={() => onRead(notification.id)}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" className={cn(rowClass, 'hover:bg-elevated/50')} onClick={() => onRead(notification.id)}>
      {inner}
    </button>
  );
}

function NotificationSection({
  title,
  list,
  accent,
  onRead,
}: {
  title: string;
  list: AppNotification[];
  accent: NotificationAccent;
  onRead: (id: string) => void;
}) {
  if (list.length === 0) return null;

  return (
    <section>
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{title}</h2>
      <div className="card-surface divide-y divide-subtle overflow-hidden">
        {list.map((n) => (
          <NotificationRow key={n.id} notification={n} accent={accent} onRead={onRead} />
        ))}
      </div>
    </section>
  );
}

interface NotificationsInboxProps {
  notifications: AppNotification[];
  unreadCount: number;
  accent?: NotificationAccent;
  showPrefs?: boolean;
  prefs?: NotificationChannelPrefs;
  onPrefsChange?: (prefs: NotificationChannelPrefs) => void;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
}

export function NotificationsInbox({
  notifications,
  unreadCount,
  accent = 'emerald',
  showPrefs = false,
  prefs,
  onPrefsChange,
  onMarkRead,
  onMarkAllRead,
}: NotificationsInboxProps) {
  const [filter, setFilter] = useState('all');

  const list = useMemo(
    () => notifications.filter((n) => filter === 'all' || n.type === filter),
    [notifications, filter],
  );
  const grouped = useMemo(() => groupNotifications(list), [list]);

  return (
    <div className="space-y-6">
      <PageHeader
        label="Activité"
        title="Notifications"
        subtitle={`${unreadCount} non lue${unreadCount > 1 ? 's' : ''}`}
        actions={
          <Button variant="outline" onClick={onMarkAllRead} className="gap-2">
            <CheckCheck className="h-4 w-4" />
            Tout marquer lu
          </Button>
        }
      />

      <Tabs value={filter} onValueChange={setFilter} accent={accent}>
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="all">Toutes</TabsTrigger>
          <TabsTrigger value="order">Commandes</TabsTrigger>
          <TabsTrigger value="payment">Paiements</TabsTrigger>
          <TabsTrigger value="stock">Stock</TabsTrigger>
          <TabsTrigger value="message">Messages</TabsTrigger>
          <TabsTrigger value="system">Système</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className={cn('grid gap-6', showPrefs && prefs && onPrefsChange && 'lg:grid-cols-3')}>
        <div className={cn('space-y-5', showPrefs && 'lg:col-span-2')}>
          <NotificationSection title="Aujourd'hui" list={grouped.today} accent={accent} onRead={onMarkRead} />
          <NotificationSection title="Cette semaine" list={grouped.week} accent={accent} onRead={onMarkRead} />
          <NotificationSection title="Plus ancien" list={grouped.older} accent={accent} onRead={onMarkRead} />

          {list.length === 0 && (
            <EmptyState
              icon={Bell}
              title="Aucune notification"
              description="Aucune notification pour ce filtre."
            />
          )}
        </div>

        {showPrefs && prefs && onPrefsChange && (
          <aside className="card-surface h-fit p-5 lg:sticky lg:top-6">
            <h3 className="font-display font-semibold text-primary">Préférences</h3>
            <p className="mt-1 text-xs text-muted">Canaux d&apos;envoi par catégorie</p>
            <div className="mt-4 space-y-4">
              {(Object.keys(prefs) as NotificationType[]).map((key) => (
                <div key={key} className="rounded-xl border border-subtle p-3">
                  <p className="mb-3 text-sm font-medium text-primary">
                    {NOTIFICATION_TYPE_LABELS[key]}
                  </p>
                  <div className="space-y-2">
                    {(['email', 'sms', 'push'] as const).map((ch) => (
                      <div key={ch} className="flex items-center justify-between text-xs">
                        <span className="uppercase tracking-wider text-muted">
                          {ch === 'email' ? 'Email' : ch === 'sms' ? 'SMS' : 'Push'}
                        </span>
                        <Switch
                          checked={prefs[key][ch]}
                          onCheckedChange={(v) =>
                            onPrefsChange({ ...prefs, [key]: { ...prefs[key], [ch]: v } })
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
