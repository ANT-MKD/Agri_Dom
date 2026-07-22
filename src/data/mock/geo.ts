/** Coordonnées Sénégal — prêtes pour API géoloc plus tard */

export interface GeoPoint {
  lat: number;
  lng: number;
  label: string;
}

export const SENEGAL_CENTER: [number, number] = [14.5, -16.45];

export const GEO = {
  dakar: { lat: 14.7167, lng: -17.4677, label: 'Dakar' },
  dakarPlateau: { lat: 14.6708, lng: -17.4381, label: 'Dakar Plateau' },
  thies: { lat: 14.7886, lng: -16.926, label: 'Thiès' },
  mbour: { lat: 14.4167, lng: -16.9667, label: 'Mbour' },
  saintLouis: { lat: 16.0179, lng: -16.4896, label: 'Saint-Louis' },
  pikine: { lat: 14.7549, lng: -17.3985, label: 'Pikine' },
} as const satisfies Record<string, GeoPoint>;

/** Clients restaurants sur la carte analytics */
export const CLIENT_MAP_MARKERS: (GeoPoint & { orders: number })[] = [
  { ...GEO.dakarPlateau, orders: 18 },
  { ...GEO.thies, orders: 12 },
  { ...GEO.mbour, orders: 8 },
  { ...GEO.saintLouis, orders: 5 },
  { ...GEO.pikine, orders: 6 },
];

/** Itinéraire livraison mock (ferme → livreur → restaurant) */
export const DEFAULT_DELIVERY_ROUTE = {
  pickup: { ...GEO.thies, label: 'Ferme Diallo — Thiès' },
  driver: { lat: 14.735, lng: -17.12, label: 'Oumar Ba (livreur)' },
  dropoff: { ...GEO.dakarPlateau, label: 'Le Baobab' },
};

export function toLatLng(p: GeoPoint): [number, number] {
  return [p.lat, p.lng];
}
