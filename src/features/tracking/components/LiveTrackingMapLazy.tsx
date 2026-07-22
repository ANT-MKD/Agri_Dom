import { lazy, Suspense } from 'react';
import type { LiveTrackingMapProps } from './LiveTrackingMap';

const LiveTrackingMap = lazy(() =>
  import('./LiveTrackingMap').then((m) => ({ default: m.LiveTrackingMap })),
);

function MapFallback() {
  return <div className="min-h-[320px] w-full animate-pulse rounded-xl bg-elevated" aria-hidden />;
}

export function LiveTrackingMapLazy(props: LiveTrackingMapProps) {
  return (
    <Suspense fallback={<MapFallback />}>
      <LiveTrackingMap {...props} />
    </Suspense>
  );
}
