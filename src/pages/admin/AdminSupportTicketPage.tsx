import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ADMIN_ROUTES } from '@/app/routes/paths';
import { ChatInbox } from '@/features/chat/components/ChatInbox';
import { useChatInbox } from '@/features/chat/hooks/useChatInbox';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import { useAuth } from '@/app/providers/useAuth';
import { Select } from '@/components/ui/select';
import type { AdminTicketStatus } from '@/types/admin';

export default function AdminSupportTicketPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { tickets, updateTicketStatus } = useAdminData();
  const ticket = tickets.find((t) => t.id === id);

  const { threads, active, selectThread, send } = useChatInbox({
    role: 'admin',
    displayName: user?.displayName ?? 'Admin',
    simulateReplies: false,
  });

  useEffect(() => {
    if (ticket?.threadId) selectThread(ticket.threadId);
  }, [ticket?.threadId, selectThread]);

  if (!ticket) {
    return (
      <div className="card-surface py-12 text-center">
        <p>Ticket introuvable</p>
        <Link to={ADMIN_ROUTES.support} className="mt-4 text-violet-600">
          Retour
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to={ADMIN_ROUTES.support}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour au support
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-xl font-bold text-primary">{ticket.subject}</h1>
          <p className="text-sm text-muted">
            {ticket.fromName} · {ticket.fromRole}
            {ticket.orderRef && ` · ${ticket.orderRef}`}
          </p>
        </div>
        <Select
          className="h-10 min-w-[140px]"
          value={ticket.status}
          onChange={(e) => updateTicketStatus(ticket.id, e.target.value as AdminTicketStatus)}
        >
          <option value="open">Ouvert</option>
          <option value="in_progress">En cours</option>
          <option value="resolved">Résolu</option>
        </Select>
      </div>

      <ChatInbox
        threads={threads}
        active={threads.find((t) => t.id === ticket.threadId) ?? active}
        viewerRole="admin"
        accent="violet"
        onSelect={selectThread}
        onSend={send}
      />
    </div>
  );
}
