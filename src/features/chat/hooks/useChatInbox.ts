import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  getThreadsForRole,
  markThreadRead,
  pushSimulatedReply,
  sendChatMessage,
  subscribeChat,
} from '@/lib/chat/store';
import type { ChatThread } from '@/lib/chat/types';
import type { UserRole } from '@/types';

const AUTO_REPLIES: Partial<Record<UserRole, string[]>> = {
  farmer: ['Bien reçu, je prépare la commande.', 'Merci pour votre message.'],
  restaurant: ['Parfait, nous attendons la livraison.', 'Commande notée.'],
  driver: ['Je suis en route.', 'OK, compris.'],
};

interface UseChatInboxOptions {
  role: UserRole;
  ownerId?: string;
  displayName: string;
  simulateReplies?: boolean;
}

export function useChatInbox({
  role,
  ownerId,
  displayName,
  simulateReplies = true,
}: UseChatInboxOptions) {
  const [searchParams, setSearchParams] = useSearchParams();
  const threadParam = searchParams.get('thread');
  const [threads, setThreads] = useState<ChatThread[]>(() =>
    getThreadsForRole(role, ownerId),
  );
  const [activeId, setActiveId] = useState(
    () => threadParam ?? getThreadsForRole(role, ownerId)[0]?.id ?? '',
  );

  const refresh = useCallback(() => {
    setThreads(getThreadsForRole(role, ownerId));
  }, [role, ownerId]);

  useEffect(() => {
    refresh();
    return subscribeChat(refresh);
  }, [refresh]);

  useEffect(() => {
    if (!threadParam) return;
    setActiveId(threadParam);
    markThreadRead(threadParam, role);
    refresh();
  }, [threadParam, role, refresh]);

  const active = useMemo(
    () => threads.find((t) => t.id === activeId) ?? null,
    [threads, activeId],
  );

  const selectThread = useCallback(
    (id: string) => {
      setActiveId(id);
      markThreadRead(id, role);
      refresh();
      setSearchParams({ thread: id }, { replace: true });
    },
    [role, refresh, setSearchParams],
  );

  const send = useCallback(
    (text: string) => {
      if (!activeId) return;
      sendChatMessage(activeId, text, role, displayName);
      refresh();

      if (!simulateReplies || role === 'admin') return;

      const replies = AUTO_REPLIES[role];
      const replyRole: UserRole =
        role === 'farmer' ? 'restaurant' : role === 'restaurant' ? 'farmer' : 'farmer';

      if (replies?.length) {
        window.setTimeout(() => {
          const pick = replies[Math.floor(Math.random() * replies.length)];
          pushSimulatedReply(activeId, pick, replyRole);
          refresh();
        }, 2500);
      }
    },
    [activeId, role, displayName, simulateReplies, refresh],
  );

  const unreadTotal = useMemo(
    () => threads.reduce((a, t) => a + (t.unread[role] ?? 0), 0),
    [threads, role],
  );

  return {
    threads,
    active,
    activeId,
    selectThread,
    send,
    unreadTotal,
    refresh,
  };
}
