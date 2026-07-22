import { NotificationsInbox } from '@/components/notifications/NotificationsInbox';
import { useRoleNotifications } from '@/features/notifications/hooks/useRoleNotifications';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function DriverNotificationsPage() {
  useDocumentTitle('Notifications');
  const { notifications, unreadCount, markRead, markAllRead } = useRoleNotifications('driver');

  return (
    <NotificationsInbox
      notifications={notifications}
      unreadCount={unreadCount}
      accent="sky"
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
    />
  );
}
