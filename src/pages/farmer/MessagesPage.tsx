import { PageHeader } from '@/components/shared/PageHeader';
import { ChatInbox } from '@/features/chat/components/ChatInbox';
import { useChatInbox } from '@/features/chat/hooks/useChatInbox';
import { useAuth } from '@/app/providers/useAuth';

export default function MessagesPage() {
  const { user } = useAuth();
  const { threads, active, selectThread, send } = useChatInbox({
    role: 'farmer',
    ownerId: 'f1',
    displayName: user?.displayName ?? 'Mamadou Diallo',
  });

  return (
    <div className="space-y-6">
      <PageHeader
        label="Communication"
        title="Messages"
        subtitle="Discutez avec vos restaurants clients — temps réel"
      />
      <ChatInbox
        threads={threads}
        active={active}
        viewerRole="farmer"
        accent="emerald"
        onSelect={selectThread}
        onSend={send}
      />
    </div>
  );
}
