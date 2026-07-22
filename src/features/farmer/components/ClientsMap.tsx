import { useMemo } from 'react';
import { DiambarMap, type MapMarkerConfig } from '@/components/maps/DiambarMap';
import { CLIENT_MAP_MARKERS, SENEGAL_CENTER } from '@/data/mock/geo';

/** Carte Leaflet — répartition des clients restaurants */
export function ClientsMap() {
  const markers: MapMarkerConfig[] = useMemo(
    () =>
      CLIENT_MAP_MARKERS.map((c, i) => ({
        id: `client-${i}`,
        lat: c.lat,
        lng: c.lng,
        label: c.label,
        description: `${c.orders} commandes ce mois`,
        color: c.orders >= 15 ? 'emerald' : c.orders >= 8 ? 'amber' : 'blue',
      })),
    [],
  );

  return (
    <div>
      <DiambarMap center={SENEGAL_CENTER} zoom={7} markers={markers} minHeight={280} />
      <p className="mt-2 text-[10px] text-muted">
        Taille des zones = volume de commandes · Données mock
      </p>
    </div>
  );
}
