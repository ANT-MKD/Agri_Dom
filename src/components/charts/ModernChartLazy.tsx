import { lazy, Suspense } from 'react';
import type { ModernChartProps } from './ModernChart';

const ModernChart = lazy(() =>
  import('./ModernChart').then((m) => ({ default: m.ModernChart })),
);

function ChartFallback() {
  return <div className="h-64 w-full animate-pulse rounded-xl bg-elevated" aria-hidden />;
}

export type { ChartType } from './ModernChart';

export function ModernChartLazy(props: ModernChartProps) {
  return (
    <Suspense fallback={<ChartFallback />}>
      <ModernChart {...props} />
    </Suspense>
  );
}
