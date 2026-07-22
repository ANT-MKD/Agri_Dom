import { LiveTrackingMapLazy as LiveTrackingMap } from '@/features/tracking/components/LiveTrackingMapLazy';
import type { DriverMission } from '@/types/driver';

interface MissionDeliveryMapProps {
  mission: DriverMission;
  driverName: string;
}

/** Suivi mission livreur — style Yango */
export function MissionDeliveryMap({ mission, driverName }: MissionDeliveryMapProps) {
  if (mission.status !== 'active') return null;

  return (
    <LiveTrackingMap
      trackingId={mission.reference}
      driverName={driverName}
      accent="sky"
      minHeight={440}
      autoStart
    />
  );
}
