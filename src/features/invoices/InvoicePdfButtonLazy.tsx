import { lazy, Suspense } from 'react';
import type { InvoicePdfButtonProps } from './InvoicePdfButton';

const InvoicePdfButton = lazy(() =>
  import('./InvoicePdfButton').then((m) => ({ default: m.InvoicePdfButton })),
);

export function InvoicePdfButtonLazy(props: InvoicePdfButtonProps) {
  return (
    <Suspense fallback={<span className="text-xs text-muted">PDF…</span>}>
      <InvoicePdfButton {...props} />
    </Suspense>
  );
}
