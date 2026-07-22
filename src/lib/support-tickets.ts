import { INITIAL_ADMIN_TICKETS } from '@/data/mock/admin';
import type { AdminSupportTicket, AdminTicketStatus } from '@/types/admin';
import type { UserRole } from '@/types';

const STORAGE_KEY = 'diambar-admin-data';

function loadAdminTickets(): AdminSupportTicket[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { tickets?: AdminSupportTicket[] };
      if (parsed.tickets?.length) return parsed.tickets;
    }
  } catch {
    /* ignore */
  }
  return INITIAL_ADMIN_TICKETS.map((t) => ({ ...t }));
}

function saveAdminTickets(tickets: AdminSupportTicket[]): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const base = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...base, tickets }));
    window.dispatchEvent(new CustomEvent('diambar-admin-data'));
  } catch {
    /* ignore */
  }
}

export function createSupportTicket(input: {
  subject: string;
  message: string;
  fromName: string;
  fromRole: UserRole;
  orderRef?: string;
}): AdminSupportTicket {
  const ticket: AdminSupportTicket = {
    id: `t-${Date.now()}`,
    subject: input.subject,
    fromName: input.fromName,
    fromRole: input.fromRole,
    status: 'open',
    priority: 'medium',
    createdAt: new Date().toISOString(),
    lastMessage: input.message,
    threadId: 'support-admin',
    orderRef: input.orderRef,
  };
  saveAdminTickets([ticket, ...loadAdminTickets()]);
  return ticket;
}

export function loadUserTickets(fromName: string): AdminSupportTicket[] {
  return loadAdminTickets().filter((t) => t.fromName === fromName);
}

export function getTicketById(id: string): AdminSupportTicket | undefined {
  return loadAdminTickets().find((t) => t.id === id);
}

export function updateTicketStatus(id: string, status: AdminTicketStatus): void {
  saveAdminTickets(
    loadAdminTickets().map((t) => (t.id === id ? { ...t, status } : t)),
  );
}
