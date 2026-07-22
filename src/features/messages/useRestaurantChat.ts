import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RESTAURANT_CHAT_SEEDS, RESTAURANT_MESSAGES } from '@/data/mock/restaurant';
import type { ChatMessage, RestaurantMessage } from '@/types/restaurant';

const STORAGE_KEY = 'diambar-restaurant-chat';

type ChatStore = Record<string, ChatMessage[]>;

function loadStore(): ChatStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as ChatStore;
  } catch {
    /* ignore */
  }
  const seeded: ChatStore = {};
  for (const [threadId, messages] of Object.entries(RESTAURANT_CHAT_SEEDS)) {
    seeded[threadId] = messages.map((m, i) => ({
      id: `${threadId}-seed-${i}`,
      from: m.from,
      text: m.text,
      time: m.time,
    }));
  }
  return seeded;
}

function saveStore(store: ChatStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function nowTime() {
  return new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

export function useRestaurantChat() {
  const [searchParams, setSearchParams] = useSearchParams();
  const threadParam = searchParams.get('thread');

  const [threads, setThreads] = useState<RestaurantMessage[]>(() => [...RESTAURANT_MESSAGES]);
  const [store, setStore] = useState<ChatStore>(loadStore);
  const [activeId, setActiveId] = useState(
    () => threadParam ?? RESTAURANT_MESSAGES[0]?.id ?? '',
  );

  useEffect(() => {
    if (!threadParam) return;
    setActiveId(threadParam);
    setThreads((prev) =>
      prev.map((t) => (t.id === threadParam ? { ...t, unread: 0 } : t)),
    );
  }, [threadParam]);

  const active = threads.find((t) => t.id === activeId);
  const messages = useMemo(() => store[activeId] ?? [], [store, activeId]);

  const selectThread = useCallback(
    (id: string) => {
      setActiveId(id);
      setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, unread: 0 } : t)));
      setSearchParams({ thread: id }, { replace: true });
    },
    [setSearchParams],
  );

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || !activeId) return;

      const msg: ChatMessage = {
        id: `msg-${Date.now()}`,
        from: 'me',
        text: trimmed,
        time: nowTime(),
      };

      setStore((prev) => {
        const next = {
          ...prev,
          [activeId]: [...(prev[activeId] ?? []), msg],
        };
        saveStore(next);
        return next;
      });

      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeId ? { ...t, lastMessage: trimmed, time: 'À l\'instant' } : t,
        ),
      );
    },
    [activeId],
  );

  const openThread = useCallback(
    (threadId: string) => {
      if (threads.some((t) => t.id === threadId)) {
        selectThread(threadId);
        return;
      }
      const farmerThread = RESTAURANT_MESSAGES.find((m) => m.contactId === threadId);
      if (farmerThread) selectThread(farmerThread.id);
    },
    [threads, selectThread],
  );

  return {
    threads,
    active,
    activeId,
    messages,
    selectThread,
    sendMessage,
    openThread,
  };
}
