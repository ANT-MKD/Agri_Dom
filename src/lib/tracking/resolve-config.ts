import { INITIAL_DRIVER_MISSIONS } from '@/data/mock/driver';
import { GEO } from '@/data/mock/geo';
import type { TrackingSessionConfig } from './types';
import type { DriverMission, DriverMissionStep } from '@/types/driver';

const MISSIONS_KEY = 'diambar-driver-missions';

/** Références restaurant sans mission dédiée — coords démo */
const FALLBACK_ROUTES: Record<string, Omit<TrackingSessionConfig, 'trackingId' | 'driverName'>> = {
  'CMD-2851': {
    pickup: { ...GEO.thies, label: 'Ferme Diallo — Thiès' },
    dropoff: { ...GEO.dakarPlateau, label: 'Le Baobab · Dakar Plateau' },
    step: 'transit',
  },
  'CMD-2835': {
    pickup: { ...GEO.thies, label: 'Ferme Diallo — Thiès' },
    dropoff: { lat: 14.6928, lng: -17.4467, label: 'Hôtel Téranga' },
    step: 'pickup',
  },
};

function loadMissions(): DriverMission[] {
  try {
    const raw = localStorage.getItem(MISSIONS_KEY);
    if (raw) return JSON.parse(raw) as DriverMission[];
  } catch {
    /* ignore */
  }
  return INITIAL_DRIVER_MISSIONS;
}

function missionStepToTracking(step: DriverMissionStep): TrackingSessionConfig['step'] {
  if (step === 'pickup') return 'pickup';
  if (step === 'dropoff') return 'dropoff';
  return 'transit';
}

export function resolveTrackingConfig(
  trackingId: string,
  driverName = 'Oumar Ba',
): TrackingSessionConfig | null {
  const mission = loadMissions().find((m) => m.reference === trackingId);
  if (mission?.pickup && mission.dropoff) {
    return {
      trackingId,
      pickup: { ...mission.pickup, label: mission.pickup.label },
      dropoff: { ...mission.dropoff, label: mission.dropoff.label },
      step:
        mission.status === 'active'
          ? missionStepToTracking(mission.step)
          : 'pickup',
      driverName,
    };
  }

  const fallback = FALLBACK_ROUTES[trackingId];
  if (fallback) {
    return { trackingId, driverName, ...fallback };
  }

  return null;
}
