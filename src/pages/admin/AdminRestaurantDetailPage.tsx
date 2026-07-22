import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Crown } from 'lucide-react';
import { ADMIN_ROUTES } from '@/app/routes/paths';
import { UserStatusBadge } from '@/features/admin/components/UserStatusBadge';
import { VerificationDossierPanel } from '@/features/admin/components/VerificationDossierPanel';
import { UserDetailOrders } from '@/features/admin/components/UserDetailOrders';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import { allDocumentsApproved } from '@/lib/admin-verification';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';

export default function AdminRestaurantDetailPage() {
  const { id } = useParams<{ id: string }>();
  const {
    getRestaurantById,
    orders,
    verifyRestaurant,
    setRestaurantDocumentStatus,
    setRestaurantAdminNotes,
    approveAllRestaurantDocuments,
    rejectRestaurantDossier,
    toggleRestaurantPremium,
    setRestaurantStatus,
  } = useAdminData();

  const restaurant = id ? getRestaurantById(id) : undefined;

  if (!restaurant) {
    return (
      <div className="card-surface py-12 text-center">
        <p>Restaurant introuvable</p>
        <Button className="mt-4" asChild>
          <Link to={ADMIN_ROUTES.usersRestaurants}>Retour</Link>
        </Button>
      </div>
    );
  }

  const userOrders = orders.filter((o) => o.restaurantName === restaurant.name);
  const accountOk =
    restaurant.status === 'active' &&
    allDocumentsApproved(restaurant.documents);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <Link
        to={ADMIN_ROUTES.usersRestaurants}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Restaurants
      </Link>

      <div className="card-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl font-bold text-primary">{restaurant.name}</h1>
              <UserStatusBadge status={restaurant.status} />
              {restaurant.isPremium && (
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/15 px-2 py-0.5 text-xs text-violet-600">
                  <Crown className="h-3 w-3" />
                  Premium
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-muted">
              {restaurant.email} · {restaurant.phone}
            </p>
            <p className="mt-2 text-sm text-secondary">
              {restaurant.type} · {restaurant.location}
            </p>
          </div>
          <Button variant="outline" onClick={() => toggleRestaurantPremium(restaurant.id)}>
            {restaurant.isPremium ? 'Retirer Premium' : 'Activer Premium'}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Commandes', value: String(restaurant.ordersCount) },
          { label: 'Dépenses / mois', value: formatFCFA(restaurant.spendMonth) },
          { label: 'Responsable', value: restaurant.contactName },
          {
            label: 'Inscription',
            value: new Date(restaurant.joinedAt).toLocaleDateString('fr-FR'),
          },
        ].map((s) => (
          <div key={s.label} className="card-surface p-4 text-center">
            <p className="text-xs text-muted">{s.label}</p>
            <p className="mt-1 font-mono text-lg font-semibold text-primary">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card-surface p-5">
        <h3 className="font-semibold text-primary">Informations établissement</h3>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted">Zones de livraison</dt>
            <dd className="font-medium text-primary">
              {(restaurant.deliveryZones ?? ['Dakar']).join(', ')}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Email facturation</dt>
            <dd className="font-medium text-primary">{restaurant.billingEmail}</dd>
          </div>
        </dl>
      </div>

      <VerificationDossierPanel
        documents={restaurant.documents ?? []}
        adminNotes={restaurant.adminNotes ?? ''}
        onDocumentStatus={(docId, status) =>
          setRestaurantDocumentStatus(restaurant.id, docId, status)
        }
        onNotesChange={(notes) => setRestaurantAdminNotes(restaurant.id, notes)}
        onApproveAll={() => approveAllRestaurantDocuments(restaurant.id)}
        onRejectDossier={() => rejectRestaurantDossier(restaurant.id)}
        canApproveAccount={allDocumentsApproved(restaurant.documents)}
        onApproveAccount={() => verifyRestaurant(restaurant.id)}
        accountApproved={accountOk}
      />

      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={() =>
            setRestaurantStatus(
              restaurant.id,
              restaurant.status === 'active' ? 'suspended' : 'active',
            )
          }
        >
          {restaurant.status === 'active' ? 'Suspendre' : 'Réactiver'}
        </Button>
        <Button variant="outline" asChild>
          <Link to={`${ADMIN_ROUTES.messages}?thread=support-admin`}>Contacter</Link>
        </Button>
      </div>

      <UserDetailOrders orders={userOrders} />
    </div>
  );
}
