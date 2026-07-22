import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  MapPin,
  MessageSquare,
  Navigation,
  Package,
  Phone,
  XCircle,
} from 'lucide-react';
import { DRIVER_ROUTES } from '@/app/routes/paths';
import { callContact } from '@/lib/contact';
import { mapsSearchUrl, openExternal, wazeSearchUrl } from '@/lib/map-navigation';
import { MissionDeliveryMap } from '@/features/driver/components/MissionDeliveryMap';
import { MissionStatusBadge } from '@/features/driver/components/MissionStatusBadge';
import { useDriverData } from '@/features/driver/context/DriverDataProvider';
import { useAuth } from '@/app/providers/useAuth';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';

const STEP_LABELS = {
  pickup: 'Rendez-vous à la collecte',
  transit: 'En route vers le restaurant',
  dropoff: 'Livraison au restaurant',
  done: 'Mission terminée',
};

const NEXT_ACTION: Record<string, { label: string; action: 'advance' | 'complete' } | null> = {
  pickup: { label: 'Confirmer la collecte', action: 'advance' },
  transit: { label: 'Confirmer le départ', action: 'advance' },
  dropoff: { label: 'Confirmer la livraison', action: 'complete' },
  done: null,
};

export default function DriverMissionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const {
    missions,
    acceptMission,
    advanceStep,
    completeMission,
    cancelMission,
    activeMission,
  } = useDriverData();
  const mission = missions.find((m) => m.id === id);
  const [proof, setProof] = useState('');
  const [cancelOpen, setCancelOpen] = useState(false);

  if (!mission) {
    return (
      <div className="card-surface py-12 text-center">
        <p className="text-secondary">Mission introuvable</p>
        <Button className="mt-4" asChild>
          <Link to={DRIVER_ROUTES.missions}>Retour</Link>
        </Button>
      </div>
    );
  }

  const next = mission.status === 'active' ? NEXT_ACTION[mission.step] : null;
  const navTarget =
    mission.step === 'pickup' || mission.step === 'transit'
      ? mission.pickupAddress
      : mission.dropoffAddress;

  const handleComplete = () => {
    if (!completeMission(mission.id, proof)) return;
    setProof('');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to={DRIVER_ROUTES.missions}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux missions
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-primary">
              {mission.dropoffRestaurant}
            </h1>
            <MissionStatusBadge status={mission.status} />
          </div>
          <p className="mt-1 font-mono text-sm text-muted">{mission.reference}</p>
          {mission.status === 'active' && (
            <p className="mt-1 text-sm text-sky-600">{STEP_LABELS[mission.step]}</p>
          )}
        </div>
        <p className="font-display text-2xl font-bold text-sky-600">
          {formatFCFA(mission.fee)}
        </p>
      </div>

      {mission.status === 'active' && (
        <MissionDeliveryMap
          mission={mission}
          driverName={user?.displayName ?? 'Oumar Ba'}
        />
      )}

      {mission.status === 'active' && (
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            className="gap-2"
            onClick={() => openExternal(mapsSearchUrl(navTarget))}
          >
            <MapPin className="h-4 w-4" />
            Google Maps
          </Button>
          <Button
            type="button"
            variant="outline"
            className="gap-2"
            onClick={() => openExternal(wazeSearchUrl(navTarget))}
          >
            <Navigation className="h-4 w-4" />
            Waze
          </Button>
          {mission.chatThreadId && (
            <Button type="button" variant="outline" className="gap-2" asChild>
              <Link to={DRIVER_ROUTES.messages}>
                <MessageSquare className="h-4 w-4" />
                Messages
              </Link>
            </Button>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card-surface p-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-primary">
            <MapPin className="h-4 w-4 text-sky-500" />
            Collecte
          </p>
          <p className="mt-2 text-sm text-secondary">{mission.pickupAddress}</p>
          <p className="mt-1 text-sm font-medium">{mission.pickupContact}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="gap-2"
              onClick={() => callContact(mission.pickupPhone)}
            >
              <Phone className="h-4 w-4" />
              Appeler
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="gap-1"
              onClick={() => openExternal(mapsSearchUrl(mission.pickupAddress))}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Itinéraire
            </Button>
          </div>
        </div>
        <div className="card-surface p-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Package className="h-4 w-4 text-violet-500" />
            Livraison
          </p>
          <p className="mt-2 text-sm text-secondary">{mission.dropoffAddress}</p>
          <p className="mt-1 text-sm font-medium">{mission.dropoffRestaurant}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="gap-2"
              onClick={() => callContact(mission.dropoffPhone)}
            >
              <Phone className="h-4 w-4" />
              Appeler
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="gap-1"
              onClick={() => openExternal(mapsSearchUrl(mission.dropoffAddress))}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Itinéraire
            </Button>
          </div>
        </div>
      </div>

      <div className="card-surface p-5">
        <p className="text-sm font-semibold text-primary">Marchandise</p>
        <p className="mt-2 text-secondary">{mission.itemsSummary}</p>
        <p className="mt-2 text-sm text-muted">Distance estimée · {mission.distanceKm} km</p>
      </div>

      {mission.status === 'active' && mission.step === 'dropoff' && mission.proofCode && (
        <div className="card-surface space-y-3 p-5">
          <Label htmlFor="proof">Code de confirmation livraison</Label>
          <Input
            id="proof"
            placeholder={mission.proofCode}
            value={proof}
            onChange={(e) => setProof(e.target.value.toUpperCase())}
            className="font-mono uppercase"
          />
          <p className="text-xs text-muted">
            Demandez le code au restaurant ou utilisez le code affiché sur la commande.
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {mission.status === 'available' && (
          <Button
            className="bg-sky-600 hover:bg-sky-700"
            disabled={!!activeMission}
            onClick={() => acceptMission(mission.id)}
          >
            {activeMission ? 'Terminez la mission en cours' : 'Accepter cette mission'}
          </Button>
        )}
        {next?.action === 'advance' && (
          <Button className="bg-sky-600 hover:bg-sky-700" onClick={() => advanceStep(mission.id)}>
            {next.label}
          </Button>
        )}
        {next?.action === 'complete' && (
          <Button
            className="bg-emerald-600 hover:bg-emerald-700"
            onClick={handleComplete}
          >
            {next.label}
          </Button>
        )}
        {mission.status === 'active' && (
          <Button
            type="button"
            variant="outline"
            className="gap-2 text-red-600"
            onClick={() => setCancelOpen(true)}
          >
            <XCircle className="h-4 w-4" />
            Annuler la mission
          </Button>
        )}
        {mission.status === 'completed' && (
          <p className="text-sm text-emerald-600">
            Livraison confirmée — paiement en cours sur mobile money
          </p>
        )}
      </div>

      <ConfirmDialog
        open={cancelOpen}
        title="Annuler cette mission ?"
        description={`La commande ${mission.reference} sera remise en file d'attente pour un autre livreur.`}
        confirmLabel="Confirmer l'annulation"
        destructive
        onCancel={() => setCancelOpen(false)}
        onConfirm={() => {
          cancelMission(mission.id);
          setCancelOpen(false);
        }}
      />
    </div>
  );
}
