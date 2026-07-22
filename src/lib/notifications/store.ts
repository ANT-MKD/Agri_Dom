import { ADMIN_NOTIFICATIONS } from '@/data/mock/admin-notifications';
import { DRIVER_NOTIFICATIONS } from '@/data/mock/driver-notifications';
import { FARMER_NOTIFICATIONS } from '@/data/mock/farmer-notifications';
import { RESTAURANT_NOTIFICATIONS } from '@/data/mock/restaurant-notifications';
import type { AppNotification } from '@/data/mock/farmer-notifications';
import type { UserRole } from '@/types';

const CHANNEL = 'diambar-notifications-update';
const LEGACY_DRIVER_KEY = 'diambar-driver-notifications';

function storageKey(role: UserRole) {
  return `diambar-notifications-${role}`;
}

function seedForRole(role: UserRole): AppNotification[] {
  const map: Record<UserRole, AppNotification[]> = {
    farmer: FARMER_NOTIFICATIONS,
    restaurant: RESTAURANT_NOTIFICATIONS,
    driver: DRIVER_NOTIFICATIONS,
    admin: ADMIN_NOTIFICATIONS,
  };
  return map[role].map((n) => ({ ...n }));
}

export function loadNotifications(role: UserRole): AppNotification[] {
  try {
    const raw = localStorage.getItem(storageKey(role));
    if (raw) return JSON.parse(raw) as AppNotification[];
  } catch {
    /* ignore */
  }

  if (role === 'driver') {
    try {
      const legacy = localStorage.getItem(LEGACY_DRIVER_KEY);
      if (legacy) {
        const parsed = JSON.parse(legacy) as AppNotification[];
        saveNotifications(role, parsed);
        return parsed;
      }
    } catch {
      /* ignore */
    }
  }

  const seeded = seedForRole(role);
  saveNotifications(role, seeded, true);
  return seeded;
}

export function saveNotifications(
  role: UserRole,
  list: AppNotification[],
  silent = false,
): void {
  const trimmed = list.slice(0, 80);
  try {
    localStorage.setItem(storageKey(role), JSON.stringify(trimmed));
    if (!silent) {
      window.dispatchEvent(new CustomEvent(CHANNEL, { detail: { role } }));
    }
  } catch {
    /* ignore */
  }
}

export function subscribeNotifications(listener: () => void): () => void {
  const handler = () => listener();
  window.addEventListener(CHANNEL, handler);
  return () => window.removeEventListener(CHANNEL, handler);
}

export function getUnreadNotificationCount(role: UserRole): number {
  return loadNotifications(role).filter((n) => !n.read).length;
}

export function pushNotification(
  role: UserRole,
  notification: Omit<AppNotification, 'id' | 'read'> & { read?: boolean },
): AppNotification {
  const entry: AppNotification = {
    ...notification,
    id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    read: notification.read ?? false,
  };
  const next = [entry, ...loadNotifications(role)];
  saveNotifications(role, next);
  return entry;
}

export function markNotificationRead(role: UserRole, id: string): void {
  const next = loadNotifications(role).map((n) =>
    n.id === id ? { ...n, read: true } : n,
  );
  saveNotifications(role, next);
}

export function markAllNotificationsRead(role: UserRole): void {
  saveNotifications(
    role,
    loadNotifications(role).map((n) => ({ ...n, read: true })),
  );
}
