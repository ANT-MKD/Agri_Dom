import { lazy, Suspense } from 'react';

const ClientsMap = lazy(() =>
  import('./ClientsMap').then((m) => ({ default: m.ClientsMap })),
);

export function ClientsMapLazy() {
  return (
    <Suspense fallback={<div className="h-80 w-full animate-pulse rounded-xl bg-elevated" />}>
      <ClientsMap />
    </Suspense>
  );
}
