import { NotificationsInbox } from '@/components/notifications/NotificationsInbox';
import { useRoleNotifications } from '@/features/notifications/hooks/useRoleNotifications';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function AdminNotificationsPage() {
  useDocumentTitle('Notifications');
  const { notifications, unreadCount, markRead, markAllRead } = useRoleNotifications('admin');

  return (
    <NotificationsInbox
      notifications={notifications}
      unreadCount={unreadCount}
      accent="violet"
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
    />
  );
}
