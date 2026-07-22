import {
  DEFAULT_NOTIFICATION_PREFS,
  type NotificationChannelPrefs,
  type NotificationType,
} from '@/data/mock/farmer-notifications';
import type { UserRole } from '@/types';

const KEY = 'diambar-notification-prefs';

export function loadNotificationPrefs(role: UserRole): NotificationChannelPrefs {
  try {
    const raw = localStorage.getItem(`${KEY}-${role}`);
    if (raw) return JSON.parse(raw) as NotificationChannelPrefs;
  } catch {
    /* ignore */
  }
  return { ...DEFAULT_NOTIFICATION_PREFS };
}

export function saveNotificationPrefs(role: UserRole, prefs: NotificationChannelPrefs): void {
  try {
    localStorage.setItem(`${KEY}-${role}`, JSON.stringify(prefs));
  } catch {
    /* ignore */
  }
}

/** Vérifie si les push sont activés pour un type (utilisé par le moteur de simulation) */
export function isPushEnabled(role: UserRole, type: NotificationType): boolean {
  return loadNotificationPrefs(role)[type]?.push ?? true;
}
