import { useCallback, useEffect, useMemo, useState } from 'react';
import type { NotificationChannelPrefs } from '@/data/mock/farmer-notifications';
import { loadNotificationPrefs, saveNotificationPrefs } from '@/lib/notification-prefs';
import {
  loadNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  subscribeNotifications,
} from '@/lib/notifications/store';
import type { UserRole } from '@/types';

export function useRoleNotifications(role: UserRole) {
  const [notifications, setNotifications] = useState(() => loadNotifications(role));
  const [prefs, setPrefsState] = useState(() => loadNotificationPrefs(role));

  useEffect(() => {
    setNotifications(loadNotifications(role));
    return subscribeNotifications(() => setNotifications(loadNotifications(role)));
  }, [role]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const markRead = useCallback(
    (id: string) => markNotificationRead(role, id),
    [role],
  );

  const markAllRead = useCallback(() => markAllNotificationsRead(role), [role]);

  const setPrefs = useCallback(
    (next: NotificationChannelPrefs) => {
      setPrefsState(next);
      saveNotificationPrefs(role, next);
    },
    [role],
  );

  const recent = useMemo(() => notifications.slice(0, 8), [notifications]);

  return {
    notifications,
    recent,
    unreadCount,
    prefs,
    setPrefs,
    markRead,
    markAllRead,
  };
}
