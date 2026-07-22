import { useEffect, useState } from 'react';
import { INITIAL_ACTIVITIES } from '@/data/mock/farmer';
import type { FarmerActivity } from '@/types/farmer';

const EXTRA_EVENTS: Omit<FarmerActivity, 'id'>[] = [
  { type: 'order', message: 'Commande confirmée #CMD-2835', createdAt: new Date().toISOString() },
  { type: 'stock', message: 'Alerte : oignons sous le seuil minimum', createdAt: new Date().toISOString() },
  { type: 'payment', message: 'Virement Wave en cours — 12 500 FCFA', createdAt: new Date().toISOString() },
  { type: 'review', message: 'Nouveau commentaire sur les tomates', createdAt: new Date().toISOString() },
];

export function useLiveActivities(intervalMs = 30000) {
  const [activities, setActivities] = useState<FarmerActivity[]>(INITIAL_ACTIVITIES);

  useEffect(() => {
    const id = setInterval(() => {
      const extra = EXTRA_EVENTS[Math.floor(Math.random() * EXTRA_EVENTS.length)];
      const newEvent: FarmerActivity = {
        ...extra,
        id: `live-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setActivities((prev) => [newEvent, ...prev].slice(0, 8));
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return activities;
}
