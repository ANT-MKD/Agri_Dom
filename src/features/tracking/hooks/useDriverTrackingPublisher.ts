import { useEffect } from 'react';
import {
  startLiveTracking,
  stopAndClearTracking,
  updateDriverGps,
  updateTrackingStep,
} from '@/lib/tracking/engine';
import type { DriverMission } from '@/types/driver';

function stepToTracking(step: DriverMission['step']): 'pickup' | 'transit' | 'dropoff' {
  if (step === 'pickup') return 'pickup';
  if (step === 'dropoff') return 'dropoff';
  return 'transit';
}

/** Publie la position du livreur (GPS réel + simulation de secours) */
export function useDriverTrackingPublisher(
  mission: DriverMission | undefined,
  driverName: string,
) {
  useEffect(() => {
    if (!mission || mission.status !== 'active') {
      if (mission?.reference) stopAndClearTracking(mission.reference);
      return;
    }

    const config = {
      trackingId: mission.reference,
      pickup: { ...mission.pickup, label: mission.pickup.label },
      dropoff: { ...mission.dropoff, label: mission.dropoff.label },
      step: stepToTracking(mission.step),
      driverName,
    };

    void startLiveTracking(config);

    let watchId: number | undefined;
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      watchId = navigator.geolocation.watchPosition(
        (pos) => {
          updateDriverGps(mission.reference, pos.coords.latitude, pos.coords.longitude);
        },
        () => {
          /* simulation seule si GPS refusé */
        },
        { enableHighAccuracy: true, maximumAge: 8000, timeout: 15000 },
      );
    }

    return () => {
      if (watchId !== undefined) navigator.geolocation.clearWatch(watchId);
      stopAndClearTracking(mission.reference);
    };
  }, [
    mission?.id,
    mission?.reference,
    mission?.status,
    mission?.step,
    mission?.pickup,
    mission?.dropoff,
    driverName,
  ]);

  useEffect(() => {
    if (!mission || mission.status !== 'active') return;
    updateTrackingStep(mission.reference, stepToTracking(mission.step));
  }, [mission?.reference, mission?.status, mission?.step, mission]);
}
