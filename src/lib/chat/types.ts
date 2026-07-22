import type { UserRole } from '@/types';

export interface ChatMessage {
  id: string;
  from: 'me' | 'them';
  text: string;
  at: string;
  senderRole?: UserRole;
  senderName?: string;
}

export interface ChatThread {
  id: string;
  /** Rôles autorisés à voir ce fil */
  visibleTo: UserRole[];
  /** Identifiant métier du propriétaire principal (f1, r1, d1…) */
  ownerId?: string;
  contactName: string;
  contactSubtitle: string;
  contactAvatar?: string;
  contactPhone?: string;
  subject?: string;
  orderRef?: string;
  lastMessage: string;
  lastAt: string;
  unread: Partial<Record<UserRole, number>>;
  messages: ChatMessage[];
}
