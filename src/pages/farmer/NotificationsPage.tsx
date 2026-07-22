import { NotificationsInbox } from '@/components/notifications/NotificationsInbox';
import { useRoleNotifications } from '@/features/notifications/hooks/useRoleNotifications';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function NotificationsPage() {
  useDocumentTitle('Notifications');
  const { notifications, unreadCount, prefs, setPrefs, markRead, markAllRead } =
    useRoleNotifications('farmer');

  return (
    <NotificationsInbox
      notifications={notifications}
      unreadCount={unreadCount}
      accent="emerald"
      showPrefs
      prefs={prefs}
      onPrefsChange={setPrefs}
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
    />
  );
}
