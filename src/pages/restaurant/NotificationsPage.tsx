import { NotificationsInbox } from '@/components/notifications/NotificationsInbox';
import { useRoleNotifications } from '@/features/notifications/hooks/useRoleNotifications';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function RestaurantNotificationsPage() {
  useDocumentTitle('Notifications');
  const { notifications, unreadCount, markRead, markAllRead } = useRoleNotifications('restaurant');

  return (
    <NotificationsInbox
      notifications={notifications}
      unreadCount={unreadCount}
      accent="amber"
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
    />
  );
}
