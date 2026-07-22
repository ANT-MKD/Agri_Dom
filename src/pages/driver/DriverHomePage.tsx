import { Link } from 'react-router-dom';
import { MapPin, Package, Star, TrendingUp, Truck } from 'lucide-react';
import { DRIVER_ROUTES, driverMissionDetail } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { MissionDeliveryMap } from '@/features/driver/components/MissionDeliveryMap';
import { KpiCard } from '@/features/farmer/components/KpiCard';
import { useDriverData } from '@/features/driver/context/DriverDataProvider';
import { MissionCard } from '@/features/driver/components/MissionCard';
import { DRIVER_PROFILE } from '@/data/mock/driver';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/app/providers/useAuth';

export default function DriverHomePage() {
  const { user } = useAuth();
  const { missions, activeMission, acceptMission, availableCount, profile } = useDriverData();
  const available = missions.filter((m) => m.status === 'available');
  const completedToday = missions.filter((m) => m.status === 'completed').length;
  const todayEarnings = missions
    .filter((m) => m.status === 'completed')
    .reduce((a, m) => a + m.fee, 0);

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-2xl border border-sky-500/20 bg-gradient-to-br from-sky-950/90 via-sky-900/80 to-slate-900/70 p-6 md:p-8">
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-sky-200/80">Espace livreur</p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white md:text-3xl">
              Bonjour, {user?.firstName ?? 'Oumar'} 👋
            </h1>
            <p className="mt-2 text-sm capitalize text-sky-100/80">{today}</p>
            {!profile.available && (
              <p className="mt-2 text-sm text-amber-300">
                Vous êtes hors ligne — activez la disponibilité dans les paramètres
              </p>
            )}
          </div>
          <Button asChild className="bg-white text-sky-900 hover:bg-sky-50">
            <Link to={DRIVER_ROUTES.missions}>
              {availableCount > 0 ? `${availableCount} mission(s)` : 'Voir les missions'}
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Missions disponibles"
          value={String(availableCount)}
          icon={MapPin}
          iconClassName="text-sky-500"
        />
        <KpiCard
          label="Livraisons aujourd'hui"
          value={String(completedToday)}
          icon={Truck}
          iconClassName="text-violet-500"
        />
        <KpiCard
          label="Gains du jour"
          value={formatFCFA(todayEarnings)}
          icon={TrendingUp}
          iconClassName="text-emerald-500"
        />
        <KpiCard
          label="Note moyenne"
          value={String(DRIVER_PROFILE.rating)}
          subValue={`${DRIVER_PROFILE.missionsTotal} missions`}
          icon={Star}
          iconClassName="text-amber-400"
        />
      </div>

      {activeMission ? (
        <div className="card-surface overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-subtle p-5">
            <div>
              <p className="section-label">Mission en cours</p>
              <h2 className="font-display text-lg font-semibold text-primary">
                {activeMission.dropoffRestaurant} · {activeMission.reference}
              </h2>
              <p className="mt-1 text-sm text-muted">{activeMission.itemsSummary}</p>
            </div>
            <Button asChild className="bg-sky-600 hover:bg-sky-700">
              <Link to={driverMissionDetail(activeMission.id)}>Continuer</Link>
            </Button>
          </div>
          <MissionDeliveryMap
            mission={activeMission}
            driverName={user?.displayName ?? 'Oumar Ba'}
          />
        </div>
      ) : (
        <div className="card-surface p-8 text-center">
          <Package className="mx-auto h-10 w-10 text-muted" />
          <p className="mt-3 font-medium text-primary">Aucune mission active</p>
          <p className="mt-1 text-sm text-muted">
            {available.length > 0
              ? `${available.length} mission(s) vous attendent`
              : 'Revenez plus tard pour de nouvelles courses'}
          </p>
          <Button asChild className="mt-4 bg-sky-600 hover:bg-sky-700">
            <Link to={DRIVER_ROUTES.missions}>Parcourir les missions</Link>
          </Button>
        </div>
      )}

      {available.length > 0 && (
        <div>
          <PageHeader
            title="Nouvelles missions"
            subtitle="Acceptez une course pour commencer"
          />
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {available.slice(0, 2).map((m) => (
              <MissionCard
                key={m.id}
                mission={m}
                showActions
                onAccept={() => acceptMission(m.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
