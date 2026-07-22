import { useMemo, useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { MissionCard } from '@/features/driver/components/MissionCard';
import { useDriverData } from '@/features/driver/context/DriverDataProvider';
import { MapPin, Search } from 'lucide-react';
import type { DriverMissionStatus } from '@/types/driver';

type Tab = DriverMissionStatus;

export default function DriverMissionsPage() {
  const { missions, activeMission, acceptMission } = useDriverData();
  const [tab, setTab] = useState<Tab>('available');
  const [query, setQuery] = useState('');

  const count = (status: Tab) => missions.filter((m) => m.status === status).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return missions
      .filter((m) => m.status === tab)
      .filter(
        (m) =>
          !q ||
          m.reference.toLowerCase().includes(q) ||
          m.dropoffRestaurant.toLowerCase().includes(q) ||
          m.pickupContact.toLowerCase().includes(q) ||
          m.itemsSummary.toLowerCase().includes(q),
      );
  }, [missions, tab, query]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Missions"
        subtitle="Collectez chez l'agriculteur et livrez au restaurant"
      />

      <div className="relative max-w-md">
        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
        <Input
          className="pl-9"
          placeholder="Référence, restaurant, produit…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)} accent="sky">
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="available">Disponibles ({count('available')})</TabsTrigger>
          <TabsTrigger value="active">En cours ({count('active')})</TabsTrigger>
          <TabsTrigger value="completed">Terminées ({count('completed')})</TabsTrigger>
        </TabsList>
      </Tabs>

      {filtered.length === 0 ? (
        <EmptyState
          icon={MapPin}
          title="Aucune mission"
          description={
            query
              ? 'Aucun résultat pour cette recherche.'
              : tab === 'available'
                ? 'Aucune nouvelle course pour le moment.'
                : tab === 'active'
                  ? 'Acceptez une mission disponible pour démarrer.'
                  : 'Vos missions terminées apparaîtront ici.'
          }
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((m) => (
            <MissionCard
              key={m.id}
              mission={m}
              showActions
              onAccept={
                m.status === 'available' && !activeMission
                  ? () => acceptMission(m.id)
                  : undefined
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
