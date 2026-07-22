import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { loadUserTickets } from '@/lib/support-tickets';
import { RESTAURANT_PROFILE } from '@/data/mock/restaurant';
import { Button } from '@/components/ui/button';

const STATUS: Record<string, string> = {
  open: 'Ouvert',
  in_progress: 'En cours',
  resolved: 'Résolu',
};

export default function RestaurantSupportPage() {
  const [tickets, setTickets] = useState(() => loadUserTickets(RESTAURANT_PROFILE.name));

  useEffect(() => {
    const refresh = () => setTickets(loadUserTickets(RESTAURANT_PROFILE.name));
    refresh();
    window.addEventListener('diambar-admin-data', refresh);
    return () => window.removeEventListener('diambar-admin-data', refresh);
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support"
        subtitle="Vos demandes auprès de l'équipe DIAMBAR AGRO"
        actions={
          <Button asChild>
            <Link to={RESTAURANT_ROUTES.supportNew}>Nouveau ticket</Link>
          </Button>
        }
      />

      {tickets.length === 0 ? (
        <div className="card-surface py-12 text-center text-muted">
          Aucun ticket.{' '}
          <Link to={RESTAURANT_ROUTES.supportNew} className="text-accent hover:underline">
            Contacter le support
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
              <p className="mt-2 text-xs text-muted">
                {new Date(t.createdAt).toLocaleString('fr-FR')}
                {t.orderRef ? ` · ${t.orderRef}` : ''}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
