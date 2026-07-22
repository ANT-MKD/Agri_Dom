import { useNavigate } from 'react-router-dom';
import { MessageSquare, Phone } from 'lucide-react';
import { callContact, messagesPathWithThread } from '@/lib/contact';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ContactActionsProps {
  phone: string;
  messagesPath: string;
  threadId: string;
  size?: 'sm' | 'default';
  className?: string;
  showLabels?: boolean;
}

export function ContactActions({
  phone,
  messagesPath,
  threadId,
  size = 'sm',
  className,
  showLabels = true,
}: ContactActionsProps) {
  const navigate = useNavigate();

  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      <Button
        type="button"
        size={size}
        variant="outline"
        onClick={() => callContact(phone)}
      >
        <Phone className={cn('h-4 w-4', showLabels && 'mr-1')} />
        {showLabels && 'Appeler'}
      </Button>
      <Button
        type="button"
        size={size}
        variant="outline"
        onClick={() => navigate(messagesPathWithThread(messagesPath, threadId))}
      >
        <MessageSquare className={cn('h-4 w-4', showLabels && 'mr-1')} />
        {showLabels && 'Chat'}
      </Button>
    </div>
  );
}
