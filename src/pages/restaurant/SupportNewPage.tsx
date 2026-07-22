import { Link } from 'react-router-dom';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { SupportTicketForm } from '@/features/support/SupportTicketForm';
import { Button } from '@/components/ui/button';

export default function RestaurantSupportNewPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Nouveau ticket"
        subtitle="Décrivez votre demande — réponse sous 4 h ouvrées"
        actions={
          <Button variant="outline" asChild>
            <Link to={RESTAURANT_ROUTES.support}>Mes tickets</Link>
          </Button>
        }
      />
      <SupportTicketForm role="restaurant" listPath={RESTAURANT_ROUTES.support} />
    </div>
  );
}
