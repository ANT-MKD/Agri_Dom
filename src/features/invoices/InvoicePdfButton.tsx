import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, Loader2 } from 'lucide-react';
import { buildInvoiceDocumentData } from './build-invoice-data';
import { downloadInvoicePdf } from './download-invoice-pdf';
import { InvoiceDocument } from './InvoiceDocument';
import type { RestaurantInvoice, RestaurantOrder } from '@/types/restaurant';
import { cn } from '@/lib/utils';

export interface InvoicePdfButtonProps {
  invoice: RestaurantInvoice;
  order?: RestaurantOrder;
  className?: string;
  label?: string;
  variant?: 'link' | 'button';
}

export function InvoicePdfButton({
  invoice,
  order,
  className,
  label = 'PDF',
  variant = 'link',
}: InvoicePdfButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const data = buildInvoiceDocumentData(invoice, order);

  const handleDownload = async () => {
    if (!ref.current || loading) return;
    setLoading(true);
    try {
      await downloadInvoicePdf(ref.current, `${invoice.number}.pdf`);
    } finally {
      setLoading(false);
    }
  };

  const hiddenPreview = createPortal(
    <div
      aria-hidden
      style={{
        position: 'fixed',
        left: '-9999px',
        top: 0,
        zIndex: -1,
        pointerEvents: 'none',
      }}
    >
      <div ref={ref}>
        <InvoiceDocument data={data} />
      </div>
    </div>,
    document.body,
  );

  if (variant === 'button') {
    return (
      <>
        {hiddenPreview}
        <button
          type="button"
          onClick={handleDownload}
          disabled={loading}
          className={cn(
            'inline-flex items-center gap-2 rounded-xl border border-subtle bg-surface px-3 py-2 text-sm font-medium hover:bg-elevated disabled:opacity-60',
            className,
          )}
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
          {label}
        </button>
      </>
    );
  }

  return (
    <>
      {hiddenPreview}
      <button
        type="button"
        onClick={handleDownload}
        disabled={loading}
        className={cn(
          'inline-flex items-center gap-1 text-emerald-600 hover:underline disabled:opacity-60',
          className,
        )}
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        {label}
      </button>
    </>
  );
}
