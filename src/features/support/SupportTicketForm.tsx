import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/useAuth';
import { useToast } from '@/app/providers/useToast';
import { createSupportTicket } from '@/lib/support-tickets';
import { RESTAURANT_PROFILE } from '@/data/mock/restaurant';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { UserRole } from '@/types';

interface SupportTicketFormProps {
  role: Extract<UserRole, 'farmer' | 'restaurant'>;
  listPath: string;
}

export function SupportTicketForm({ role, listPath }: SupportTicketFormProps) {
  const { user } = useAuth();
  const { success } = useToast();
  const navigate = useNavigate();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [orderRef, setOrderRef] = useState('');

  const fromName =
    role === 'restaurant'
      ? RESTAURANT_PROFILE.name
      : user?.displayName ?? 'Agriculteur';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || message.trim().length < 10) return;
    const ticket = createSupportTicket({
      subject: subject.trim(),
      message: message.trim(),
      fromName,
      fromRole: role,
      orderRef: orderRef.trim() || undefined,
    });
    success(`Ticket ${ticket.id.toUpperCase()} créé — notre équipe vous répond sous 4 h.`);
    navigate(listPath);
  };

  return (
    <form onSubmit={handleSubmit} className="card-surface max-w-xl space-y-4 p-6">
      <div>
        <Label htmlFor="subject">Sujet</Label>
        <Input
          id="subject"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="mt-1.5"
          placeholder="Paiement, livraison, compte…"
        />
      </div>
      <div>
        <Label htmlFor="orderRef">Référence commande (optionnel)</Label>
        <Input
          id="orderRef"
          value={orderRef}
          onChange={(e) => setOrderRef(e.target.value)}
          className="mt-1.5"
          placeholder="CMD-2851"
        />
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          required
          minLength={10}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5"
        />
      </div>
      <Button type="submit">Envoyer au support</Button>
    </form>
  );
}
