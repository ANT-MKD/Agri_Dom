import { PageHeader } from '@/components/shared/PageHeader';
import { ChatInbox } from '@/features/chat/components/ChatInbox';
import { useChatInbox } from '@/features/chat/hooks/useChatInbox';
import { useAuth } from '@/app/providers/useAuth';

export default function AdminMessagesPage() {
  const { user } = useAuth();
  const { threads, active, selectThread, send } = useChatInbox({
    role: 'admin',
    displayName: user?.displayName ?? 'Admin Diambar',
    simulateReplies: false,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Messages"
        subtitle="Centre de messagerie unifié — tous les fils (temps réel)"
      />
      <ChatInbox
        threads={threads}
        active={active}
        viewerRole="admin"
        accent="violet"
        onSelect={selectThread}
        onSend={send}
        emptyTitle="Aucune conversation"
      />
    </div>
  );
}
