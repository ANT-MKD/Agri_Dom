import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { ADMIN_ROUTES } from '@/app/routes/paths';
import { UserStatusBadge } from '@/features/admin/components/UserStatusBadge';
import { VerificationDossierPanel } from '@/features/admin/components/VerificationDossierPanel';
import { UserDetailOrders } from '@/features/admin/components/UserDetailOrders';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import { allDocumentsApproved } from '@/lib/admin-verification';
import { Button } from '@/components/ui/button';

export default function AdminDriverDetailPage() {
  const { id } = useParams<{ id: string }>();
  const {
    getDriverById,
    orders,
    verifyDriverDocuments,
    setDriverDocumentStatus,
    setDriverAdminNotes,
    approveAllDriverDocuments,
    rejectDriverDossier,
    setDriverStatus,
  } = useAdminData();

  const driver = id ? getDriverById(id) : undefined;

  if (!driver) {
    return (
      <div className="card-surface py-12 text-center">
        <p>Livreur introuvable</p>
        <Button className="mt-4" asChild>
          <Link to={ADMIN_ROUTES.usersDrivers}>Retour</Link>
        </Button>
      </div>
    );
  }

  const userOrders = orders.filter((o) => o.driverName === driver.name);
  const docsOk = allDocumentsApproved(driver.documents);
  const accountActive =
    driver.status === 'active' &&
    driver.documentsVerified.license &&
    driver.documentsVerified.idCard;

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <Link
        to={ADMIN_ROUTES.usersDrivers}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Livreurs
      </Link>

      <div className="card-surface flex flex-wrap gap-6 p-6">
        <img src={driver.avatarUrl} alt="" className="h-24 w-24 rounded-2xl object-cover" />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-primary">{driver.name}</h1>
            <UserStatusBadge status={driver.status} />
            {driver.rating > 0 && (
              <span className="inline-flex items-center gap-1 text-sm text-amber-600">
                <Star className="h-4 w-4 fill-amber-400" />
                {driver.rating}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-muted">
            {driver.email} · {driver.phone}
          </p>
          <p className="mt-2 text-sm text-secondary">
            {driver.vehicle} · {driver.licensePlate}
          </p>
          <p className="mt-1 text-sm text-muted">Zones : {driver.zones.join(', ')}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Missions totales', value: String(driver.missionsTotal) },
          { label: 'Missions / mois', value: String(driver.missionsMonth) },
          { label: 'Wave', value: driver.waveNumber ?? '—' },
          {
            label: 'Inscription',
            value: new Date(driver.joinedAt).toLocaleDateString('fr-FR'),
          },
        ].map((s) => (
          <div key={s.label} className="card-surface p-4 text-center">
            <p className="text-xs text-muted">{s.label}</p>
            <p className="mt-1 font-mono text-lg font-semibold text-primary">{s.value}</p>
          </div>
        ))}
      </div>

      <VerificationDossierPanel
        documents={driver.documents ?? []}
        adminNotes={driver.adminNotes ?? ''}
        onDocumentStatus={(docId, status) => setDriverDocumentStatus(driver.id, docId, status)}
        onNotesChange={(notes) => setDriverAdminNotes(driver.id, notes)}
        onApproveAll={() => approveAllDriverDocuments(driver.id)}
        onRejectDossier={() => rejectDriverDossier(driver.id)}
        canApproveAccount={docsOk}
        onApproveAccount={() => verifyDriverDocuments(driver.id)}
        accountApproved={accountActive}
      />

      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={() =>
            setDriverStatus(driver.id, driver.status === 'active' ? 'suspended' : 'active')
          }
        >
          {driver.status === 'active' ? 'Suspendre' : 'Réactiver'}
        </Button>
        <Button variant="outline" asChild>
          <Link to={`${ADMIN_ROUTES.messages}?thread=support-admin`}>Contacter</Link>
        </Button>
      </div>

      <UserDetailOrders orders={userOrders} />
    </div>
  );
}
