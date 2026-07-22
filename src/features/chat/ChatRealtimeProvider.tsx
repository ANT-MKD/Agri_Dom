import { useEffect, type ReactNode } from 'react';
import { loadChatThreads, subscribeChat } from '@/lib/chat/store';

/** Rafraîchit le store chat périodiquement (simulation temps réel multi-onglets) */
export function ChatRealtimeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    loadChatThreads();
    const unsub = subscribeChat(() => undefined);
    const interval = window.setInterval(() => {
      loadChatThreads();
    }, 4000);
    return () => {
      unsub();
      window.clearInterval(interval);
    };
  }, []);

  return children;
}
