import { BarChart3, MapPin, Users } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { ModernChartLazy as ModernChart } from '@/components/charts/ModernChartLazy';
import { DiambarMap } from '@/components/maps/DiambarMap';
import { KpiCard } from '@/features/farmer/components/KpiCard';
import { CLIENT_MAP_MARKERS } from '@/data/mock/geo';
import {
  ADMIN_GMV_CHART,
  ADMIN_PLATFORM_STATS,
} from '@/data/mock/admin';
import { formatFCFA } from '@/lib/format';

const ROLE_SPLIT = [
  { role: 'Agriculteurs', count: ADMIN_PLATFORM_STATS.activeFarmers },
  { role: 'Restaurants', count: ADMIN_PLATFORM_STATS.activeRestaurants },
  { role: 'Livreurs', count: ADMIN_PLATFORM_STATS.activeDrivers },
];

export default function AdminAnalyticsPage() {
  const mapMarkers = CLIENT_MAP_MARKERS.map((m, i) => ({
    id: `c${i}`,
    ...m,
    color: 'violet' as const,
    description: `${m.orders} commandes`,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics plateforme"
        subtitle="Vue agrégée de l'activité DIAMBAR Agro"
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard
          label="Taux de croissance GMV"
          value={`+${ADMIN_PLATFORM_STATS.gmvTrend}%`}
          icon={BarChart3}
          iconClassName="text-violet-500"
        />
        <KpiCard
          label="Commandes / mois"
          value={String(ADMIN_PLATFORM_STATS.ordersMonth)}
          icon={Users}
          iconClassName="text-emerald-500"
        />
        <KpiCard
          label="Villes actives"
          value="5"
          subValue="Dakar · Thiès · Mbour…"
          icon={MapPin}
          iconClassName="text-sky-500"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-6">
          <h3 className="font-semibold text-primary">GMV hebdomadaire</h3>
          <div className="mt-4">
            <ModernChart
              data={ADMIN_GMV_CHART as unknown as Record<string, string | number>[]}
              xKey="day"
              series={[{ dataKey: 'gmv', name: 'GMV', color: '#7c3aed' }]}
              defaultType="area"
              formatValue={(v) => formatFCFA(Number(v))}
            />
          </div>
        </div>

        <div className="card-surface p-6">
          <h3 className="font-semibold text-primary">Répartition utilisateurs</h3>
          <div className="mt-4">
            <ModernChart
              data={ROLE_SPLIT as unknown as Record<string, string | number>[]}
              xKey="role"
              series={[{ dataKey: 'count', name: 'Comptes actifs', color: '#8b5cf6' }]}
              defaultType="bar"
            />
          </div>
        </div>
      </div>

      <div className="card-surface p-6">
        <h3 className="font-semibold text-primary">Carte d&apos;activité — clients restaurants</h3>
        <p className="mt-1 text-sm text-muted">Heatmap des commandes par zone</p>
        <div className="mt-4">
          <DiambarMap markers={mapMarkers} minHeight={320} zoom={7} />
        </div>
      </div>
    </div>
  );
}
