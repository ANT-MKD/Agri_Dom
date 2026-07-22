import { Link } from 'react-router-dom';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { SupportTicketForm } from '@/features/support/SupportTicketForm';
import { Button } from '@/components/ui/button';

export default function FarmerSupportNewPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Nouveau ticket"
        subtitle="Une question sur vos commandes, paiements ou compte ?"
        actions={
          <Button variant="outline" asChild>
            <Link to={FARMER_ROUTES.support}>Mes tickets</Link>
          </Button>
        }
      />
      <SupportTicketForm role="farmer" listPath={FARMER_ROUTES.support} />
    </div>
  );
}
