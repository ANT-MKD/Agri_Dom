import { LiveTrackingMapLazy as LiveTrackingMap } from '@/features/tracking/components/LiveTrackingMapLazy';

interface DeliveryTrackingMapProps {
  trackingId: string;
  driverName: string;
  etaMinutes?: number;
  farmerName?: string;
}

/** Suivi livraison restaurant — style Yango */
export function DeliveryTrackingMap({
  trackingId,
  driverName,
}: DeliveryTrackingMapProps) {
  return (
    <LiveTrackingMap
      trackingId={trackingId}
      driverName={driverName}
      accent="emerald"
      minHeight={480}
      autoStart
    />
  );
}
