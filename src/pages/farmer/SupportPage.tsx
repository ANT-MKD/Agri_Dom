import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { loadUserTickets } from '@/lib/support-tickets';
import { useAuth } from '@/app/providers/useAuth';
import { Button } from '@/components/ui/button';

const STATUS: Record<string, string> = {
  open: 'Ouvert',
  in_progress: 'En cours',
  resolved: 'Résolu',
};

export default function FarmerSupportPage() {
  const { user } = useAuth();
  const name = user?.displayName ?? 'Mamadou Diallo';
  const [tickets, setTickets] = useState(() => loadUserTickets(name));

  useEffect(() => {
    const refresh = () => setTickets(loadUserTickets(name));
    refresh();
    window.addEventListener('diambar-admin-data', refresh);
    return () => window.removeEventListener('diambar-admin-data', refresh);
  }, [name]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support"
        subtitle="Assistance technique et commerciale"
        actions={
          <Button asChild>
            <Link to={FARMER_ROUTES.supportNew}>Nouveau ticket</Link>
          </Button>
        }
      />

      {tickets.length === 0 ? (
        <div className="card-surface py-12 text-center text-muted">
          Aucun ticket.{' '}
          <Link to={FARMER_ROUTES.supportNew} className="text-accent hover:underline">
            Ouvrir une demande
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {tickets.map((t) => (
            <li key={t.id} className="card-surface p-5">
              <div className="flex flex-wrap justify-between gap-2">
                <p className="font-semibold text-primary">{t.subject}</p>
                <span className="text-xs text-muted">{STATUS[t.status]}</span>
              </div>
              <p className="mt-2 text-sm text-secondary">{t.lastMessage}</p>
              <p className="mt-2 text-xs text-muted">{new Date(t.createdAt).toLocaleString('fr-FR')}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
