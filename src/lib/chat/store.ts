import { DRIVER_CONVERSATIONS, DRIVER_CONTACTS } from '@/data/mock/driver-messages';
import {
  FARMER_CONVERSATIONS,
  FARMER_RESTAURANTS,
} from '@/data/mock/farmer-messages';
import {
  RESTAURANT_CHAT_SEEDS,
  RESTAURANT_MESSAGES,
} from '@/data/mock/restaurant';
import type { UserRole } from '@/types';
import type { ChatMessage, ChatThread } from './types';

const STORAGE_KEY = 'diambar-unified-chat';
const CHANNEL = 'diambar-chat-update';

function seedThreads(): ChatThread[] {
  const farmer: ChatThread[] = FARMER_CONVERSATIONS.map((c) => {
    const r = FARMER_RESTAURANTS.find((x) => x.id === c.restaurantId);
    return {
      id: c.id,
      visibleTo: ['farmer', 'restaurant', 'admin'],
      ownerId: 'f1',
      contactName: r?.name ?? 'Contact',
      contactSubtitle: r?.city ?? '',
      contactAvatar: r?.avatar,
      contactPhone: r?.phone,
      lastMessage: c.lastMessage,
      lastAt: c.lastAt,
      unread: { farmer: c.unread, admin: c.unread > 0 ? 1 : 0 },
      messages: c.messages.map((m) => ({
        id: m.id,
        from: m.from,
        text: m.text,
        at: m.at,
        senderRole: m.from === 'me' ? 'farmer' : 'restaurant',
      })),
    };
  });

  const restaurant: ChatThread[] = RESTAURANT_MESSAGES.map((m) => ({
    id: m.id,
    visibleTo: ['restaurant', 'farmer', 'driver', 'admin'],
    ownerId: 'r1',
    contactName: m.contactName,
    contactSubtitle: m.contactRole,
    contactAvatar: m.avatarUrl,
    contactPhone: m.phone,
    lastMessage: m.lastMessage,
    lastAt: new Date().toISOString(),
    unread: { restaurant: m.unread, admin: 0 },
    messages: (RESTAURANT_CHAT_SEEDS[m.id] ?? []).map((msg, i) => ({
      id: `${m.id}-s${i}`,
      from: msg.from === 'me' ? 'me' : 'them',
      text: msg.text,
      at: msg.time,
      senderRole: msg.from === 'me' ? 'restaurant' : undefined,
    })),
  }));

  const driver: ChatThread[] = DRIVER_CONVERSATIONS.map((c) => {
    const contact = DRIVER_CONTACTS.find((x) => x.id === c.contactId);
    return {
      id: `d-${c.id}`,
      visibleTo: ['driver', 'admin', 'farmer'],
      ownerId: 'd1',
      contactName: contact?.name ?? 'Contact',
      contactSubtitle: contact?.subtitle ?? '',
      contactAvatar: contact?.avatar,
      contactPhone: contact?.phone,
      orderRef: c.missionRef,
      lastMessage: c.lastMessage,
      lastAt: c.lastAt,
      unread: { driver: c.unread },
      messages: c.messages.map((m) => ({
        id: m.id,
        from: m.from,
        text: m.text,
        at: m.at,
        senderRole: m.from === 'me' ? 'driver' : undefined,
      })),
    };
  });

  const support: ChatThread = {
    id: 'support-admin',
    visibleTo: ['admin', 'farmer', 'restaurant', 'driver'],
    contactName: 'Support DIAMBAR',
    contactSubtitle: 'Équipe plateforme',
    contactAvatar:
      'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
    lastMessage: 'Comment pouvons-nous vous aider ?',
    lastAt: new Date().toISOString(),
    unread: { admin: 2 },
    messages: [
      {
        id: 's1',
        from: 'them',
        text: 'Bienvenue sur le centre de messages unifié DIAMBAR.',
        at: new Date(Date.now() - 3600000).toISOString(),
        senderRole: 'admin',
        senderName: 'Support',
      },
    ],
  };

  const merged = [...farmer, ...restaurant, ...driver, support];
  const byId = new Map<string, ChatThread>();
  merged.forEach((t) => byId.set(t.id, t));
  return [...byId.values()];
}

export function loadChatThreads(): ChatThread[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as ChatThread[];
  } catch {
    /* ignore */
  }
  const seeded = seedThreads();
  saveChatThreads(seeded);
  return seeded;
}

export function saveChatThreads(threads: ChatThread[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent(CHANNEL, { detail: { threads } }));
}

export function subscribeChat(listener: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  const onCustom = () => listener();
  window.addEventListener('storage', onStorage);
  window.addEventListener(CHANNEL, onCustom);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CHANNEL, onCustom);
  };
}

export function getThreadsForRole(role: UserRole, ownerId?: string): ChatThread[] {
  return loadChatThreads().filter((t) => {
    if (!t.visibleTo.includes(role)) return false;
    if (role === 'admin') return true;
    if (ownerId && t.ownerId && t.ownerId !== ownerId) {
      return t.visibleTo.includes(role);
    }
    return true;
  });
}

export function sendChatMessage(
  threadId: string,
  text: string,
  asRole: UserRole,
  senderName: string,
): ChatThread[] {
  const trimmed = text.trim();
  if (!trimmed) return loadChatThreads();

  const at = new Date().toISOString();
  const isMe = asRole !== 'admin';

  const threads = loadChatThreads().map((t) => {
    if (t.id !== threadId) return t;
    const msg: ChatMessage = {
      id: `msg-${Date.now()}`,
      from: isMe ? 'me' : 'them',
      text: trimmed,
      at,
      senderRole: asRole,
      senderName,
    };
    const unread = { ...t.unread };
    if (asRole === 'farmer') {
      unread.restaurant = (unread.restaurant ?? 0) + 1;
      unread.admin = (unread.admin ?? 0) + 1;
    } else if (asRole === 'restaurant') {
      unread.farmer = (unread.farmer ?? 0) + 1;
      unread.driver = (unread.driver ?? 0) + 1;
    } else if (asRole === 'driver') {
      unread.farmer = (unread.farmer ?? 0) + 1;
    } else if (asRole === 'admin') {
      unread.farmer = (unread.farmer ?? 0) + 1;
      unread.restaurant = (unread.restaurant ?? 0) + 1;
      unread.driver = (unread.driver ?? 0) + 1;
    }
    if (asRole === 'farmer') unread.farmer = 0;
    if (asRole === 'restaurant') unread.restaurant = 0;
    if (asRole === 'driver') unread.driver = 0;
    if (asRole === 'admin') unread.admin = 0;

    return {
      ...t,
      messages: [...t.messages, msg],
      lastMessage: trimmed,
      lastAt: at,
      unread,
    };
  });

  saveChatThreads(threads);
  return threads;
}

export function markThreadRead(threadId: string, role: UserRole): void {
  const threads = loadChatThreads().map((t) =>
    t.id === threadId ? { ...t, unread: { ...t.unread, [role]: 0 } } : t,
  );
  saveChatThreads(threads);
}

export function getUnreadCount(role: UserRole): number {
  return getThreadsForRole(role).reduce((a, t) => a + (t.unread[role] ?? 0), 0);
}

/** Réponse automatique démo (temps réel simulé) */
export function pushSimulatedReply(threadId: string, text: string, fromRole: UserRole): void {
  const threads = loadChatThreads().map((t) => {
    if (t.id !== threadId) return t;
    const at = new Date().toISOString();
    const msg: ChatMessage = {
      id: `msg-${Date.now()}-bot`,
      from: 'them',
      text,
      at,
      senderRole: fromRole,
    };
    const unread = { ...t.unread };
    unread.admin = (unread.admin ?? 0) + 1;
    if (fromRole === 'farmer') unread.farmer = (unread.farmer ?? 0) + 1;
    if (fromRole === 'restaurant') unread.restaurant = (unread.restaurant ?? 0) + 1;
    if (fromRole === 'driver') unread.driver = (unread.driver ?? 0) + 1;
    return {
      ...t,
      messages: [...t.messages, msg],
      lastMessage: text,
      lastAt: at,
      unread,
    };
  });
  saveChatThreads(threads);
}
