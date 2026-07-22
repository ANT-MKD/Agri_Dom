import { useEffect, useRef, type ReactNode } from 'react';
import { useAuth } from '@/app/providers/useAuth';
import { useToast } from '@/app/providers/useToast';
import { maybeSimulateNotification } from '@/lib/notifications/engine';
import { loadNotifications, subscribeNotifications } from '@/lib/notifications/store';

/** Simule des notifications entrantes + toast pour le rôle connecté */
export function NotificationProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { info } = useToast();
  const knownIds = useRef<Set<string>>(new Set());

  useEffect(() => {
    const role = user?.role;
    if (!role) return;

    const syncKnown = () => {
      knownIds.current = new Set(loadNotifications(role).map((n) => n.id));
    };
    syncKnown();

    const onUpdate = () => {
      const list = loadNotifications(role);
      for (const n of list) {
        if (!knownIds.current.has(n.id) && !n.read) {
          info(n.title);
        }
      }
      knownIds.current = new Set(list.map((n) => n.id));
    };

    const unsub = subscribeNotifications(onUpdate);
    const simInterval = window.setInterval(() => {
      maybeSimulateNotification(role);
    }, 22_000);

    return () => {
      unsub();
      window.clearInterval(simInterval);
    };
  }, [user?.role, info]);

  return children;
}
