import { PageHeader } from '@/components/shared/PageHeader';
import { ChatInbox } from '@/features/chat/components/ChatInbox';
import { useChatInbox } from '@/features/chat/hooks/useChatInbox';
import { useAuth } from '@/app/providers/useAuth';

export default function DriverMessagesPage() {
  const { user } = useAuth();
  const { threads, active, selectThread, send } = useChatInbox({
    role: 'driver',
    ownerId: 'd1',
    displayName: user?.displayName ?? 'Oumar Ba',
  });

  return (
    <div className="space-y-6">
      <PageHeader
        label="Communication"
        title="Messages"
        subtitle="Agriculteurs, restaurants et support — temps réel"
      />
      <ChatInbox
        threads={threads}
        active={active}
        viewerRole="driver"
        accent="sky"
        onSelect={selectThread}
        onSend={send}
      />
    </div>
  );
}
