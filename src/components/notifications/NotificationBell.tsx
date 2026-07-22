import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useRoleNotifications } from '@/features/notifications/hooks/useRoleNotifications';
import { relativeTime } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types';
import type { NotificationAccent } from './NotificationsInbox';

const DOT: Record<NotificationAccent, string> = {
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  sky: 'bg-sky-500',
  violet: 'bg-violet-500',
};

interface NotificationBellProps {
  role: UserRole;
  href: string;
  accent?: NotificationAccent;
  className?: string;
}

export function NotificationBell({
  role,
  href,
  accent = 'emerald',
  className,
}: NotificationBellProps) {
  const { recent, unreadCount, markRead } = useRoleNotifications(role);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, [open]);

  const preview = recent.slice(0, 5);

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-default bg-surface"
        aria-label="Notifications"
        aria-expanded={open}
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span
            className={cn(
              'absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold text-white',
              DOT[accent],
            )}
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-[min(100vw-2rem,22rem)] overflow-hidden rounded-2xl border border-subtle bg-base shadow-xl">
          <div className="flex items-center justify-between border-b border-subtle px-4 py-3">
            <p className="text-sm font-semibold text-primary">Notifications</p>
            <Link
              to={href}
              className="text-xs font-medium text-muted hover:text-primary"
              onClick={() => setOpen(false)}
            >
              Tout voir
            </Link>
          </div>
          <ul className="max-h-72 overflow-y-auto">
            {preview.length === 0 ? (
              <li className="px-4 py-6 text-center text-sm text-muted">Aucune notification</li>
            ) : (
              preview.map((n) => (
                <li key={n.id} className="border-b border-subtle last:border-0">
                  {n.href ? (
                    <Link
                      to={n.href}
                      className={cn(
                        'block px-4 py-3 transition-colors hover:bg-elevated/50',
                        !n.read && 'bg-elevated/30',
                      )}
                      onClick={() => {
                        markRead(n.id);
                        setOpen(false);
                      }}
                    >
                      <p className="text-sm font-medium text-primary">{n.title}</p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-secondary">{n.body}</p>
                      <p className="mt-1 text-[10px] text-muted">{relativeTime(n.at)}</p>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="w-full px-4 py-3 text-left hover:bg-elevated/50"
                      onClick={() => {
                        markRead(n.id);
                        setOpen(false);
                      }}
                    >
                      <p className="text-sm font-medium text-primary">{n.title}</p>
                      <p className="mt-0.5 text-xs text-secondary">{n.body}</p>
                    </button>
                  )}
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
