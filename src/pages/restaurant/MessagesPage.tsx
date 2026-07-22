import { PageHeader } from '@/components/shared/PageHeader';
import { ChatInbox } from '@/features/chat/components/ChatInbox';
import { useChatInbox } from '@/features/chat/hooks/useChatInbox';
import { useAuth } from '@/app/providers/useAuth';

export default function MessagesPage() {
  const { user } = useAuth();
  const { threads, active, selectThread, send } = useChatInbox({
    role: 'restaurant',
    ownerId: 'r1',
    displayName: user?.displayName ?? 'Le Baobab',
  });

  return (
    <div className="space-y-6">
      <PageHeader
        label="Communication"
        title="Messages"
        subtitle="Échangez avec vos agriculteurs et livreurs — temps réel"
      />
      <ChatInbox
        threads={threads}
        active={active}
        viewerRole="restaurant"
        accent="emerald"
        onSelect={selectThread}
        onSend={send}
      />
    </div>
  );
}
