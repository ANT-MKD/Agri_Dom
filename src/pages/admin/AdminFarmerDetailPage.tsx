import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { ADMIN_ROUTES } from '@/app/routes/paths';
import { UserStatusBadge } from '@/features/admin/components/UserStatusBadge';
import { VerificationDossierPanel } from '@/features/admin/components/VerificationDossierPanel';
import { UserDetailOrders } from '@/features/admin/components/UserDetailOrders';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import { allDocumentsApproved } from '@/lib/admin-verification';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';

export default function AdminFarmerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const {
    getFarmerById,
    orders,
    verifyFarmer,
    setFarmerDocumentStatus,
    setFarmerAdminNotes,
    approveAllFarmerDocuments,
    rejectFarmerDossier,
    setFarmerStatus,
  } = useAdminData();

  const farmer = id ? getFarmerById(id) : undefined;

  if (!farmer) {
    return (
      <div className="card-surface py-12 text-center">
        <p>Agriculteur introuvable</p>
        <Button className="mt-4" asChild>
          <Link to={ADMIN_ROUTES.usersFarmers}>Retour</Link>
        </Button>
      </div>
    );
  }

  const userOrders = orders.filter(
    (o) => o.farmerId === farmer.id || o.farmerName === farmer.name,
  );

  const canApprove =
    allDocumentsApproved(farmer.documents) && farmer.status !== 'suspended';

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <Link
        to={ADMIN_ROUTES.usersFarmers}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Agriculteurs
      </Link>

      <div className="card-surface flex flex-wrap gap-6 p-6">
        <img src={farmer.avatarUrl} alt="" className="h-24 w-24 rounded-2xl object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-primary">{farmer.name}</h1>
            <UserStatusBadge status={farmer.status} />
            {farmer.verified && (
              <span className="inline-flex items-center gap-1 text-sm text-emerald-600">
                <ShieldCheck className="h-4 w-4" />
                Vérifié
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-muted">
            {farmer.email} · {farmer.phone}
          </p>
          <p className="mt-2 text-sm text-secondary">{farmer.location}</p>
          {farmer.bio && <p className="mt-2 text-sm text-secondary">{farmer.bio}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Produits', value: String(farmer.productsCount) },
          { label: 'Commandes', value: String(farmer.ordersCount) },
          { label: 'Revenus / mois', value: formatFCFA(farmer.revenueMonth) },
          { label: 'Inscription', value: new Date(farmer.joinedAt).toLocaleDateString('fr-FR') },
        ].map((s) => (
          <div key={s.label} className="card-surface p-4 text-center">
            <p className="text-xs text-muted">{s.label}</p>
            <p className="mt-1 font-mono text-lg font-semibold text-primary">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card-surface p-5">
        <h3 className="font-semibold text-primary">Informations exploitation</h3>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted">Filières</dt>
            <dd className="font-medium text-primary">
              {(farmer.productTypes ?? []).join(', ')}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Wave</dt>
            <dd className="font-medium text-primary">{farmer.waveNumber}</dd>
          </div>
          <div>
            <dt className="text-muted">Orange Money</dt>
            <dd className="font-medium text-primary">{farmer.orangeNumber}</dd>
          </div>
          <div>
            <dt className="text-muted">Identifiant</dt>
            <dd className="font-mono text-xs">{farmer.id}</dd>
          </div>
        </dl>
      </div>

      <VerificationDossierPanel
        documents={farmer.documents ?? []}
        adminNotes={farmer.adminNotes ?? ''}
        onDocumentStatus={(docId, status) => setFarmerDocumentStatus(farmer.id, docId, status)}
        onNotesChange={(notes) => setFarmerAdminNotes(farmer.id, notes)}
        onApproveAll={() => approveAllFarmerDocuments(farmer.id)}
        onRejectDossier={() => rejectFarmerDossier(farmer.id)}
        canApproveAccount={canApprove}
        onApproveAccount={() => verifyFarmer(farmer.id)}
        accountApproved={farmer.verified && farmer.status === 'active'}
      />

      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={() =>
            setFarmerStatus(farmer.id, farmer.status === 'active' ? 'suspended' : 'active')
          }
        >
          {farmer.status === 'active' ? 'Suspendre le compte' : 'Réactiver le compte'}
        </Button>
        <Button variant="outline" asChild>
          <Link to={`${ADMIN_ROUTES.messages}?thread=support-admin`}>Contacter</Link>
        </Button>
      </div>

      <UserDetailOrders orders={userOrders} />
    </div>
  );
}
