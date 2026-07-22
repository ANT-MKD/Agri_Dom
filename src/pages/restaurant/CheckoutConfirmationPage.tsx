import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Copy, Smartphone } from 'lucide-react';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import {
  clearCheckoutConfirmation,
  loadCheckoutConfirmation,
} from '@/lib/checkout-session';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { useToast } from '@/app/providers/useToast';

const PAYMENT_LABELS: Record<string, string> = {
  wave: 'Wave',
  orange_money: 'Orange Money',
  free_money: 'Free Money',
  cash_on_delivery: 'Paiement à la livraison',
};

export default function CheckoutConfirmationPage() {
  const navigate = useNavigate();
  const { success } = useToast();
  const data = loadCheckoutConfirmation();

  useEffect(() => {
    if (!data) navigate(RESTAURANT_ROUTES.catalogue, { replace: true });
    return () => clearCheckoutConfirmation();
  }, [data, navigate]);

  if (!data) return null;

  const isMobileMoney =
    data.paymentMethod === 'wave' ||
    data.paymentMethod === 'orange_money' ||
    data.paymentMethod === 'free_money';

  const copyRef = () => {
    void navigator.clipboard.writeText(data.reference);
    success('Référence copiée');
  };

  return (
    <div className="mx-auto max-w-lg space-y-6 py-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-surface p-8 text-center"
      >
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-600 shadow-lg shadow-emerald-600/25">
          <Check className="h-10 w-10 text-white" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold text-primary">
          Commande {data.reference} confirmée
        </h1>
        <p className="mt-2 text-secondary">
          Livraison {data.deliverySlot} · {data.deliveryAddress}
        </p>
        <p className="mt-6 font-mono text-2xl font-bold text-emerald-600">
          {formatFCFA(data.total)}
        </p>
        <p className="mt-1 text-sm text-muted">
          {PAYMENT_LABELS[data.paymentMethod]}
        </p>
        <button
          type="button"
          onClick={copyRef}
          className="mt-4 inline-flex items-center gap-1 text-sm text-accent hover:underline"
        >
          <Copy className="h-3.5 w-3.5" />
          Copier la référence
        </button>
      </motion.div>

      {isMobileMoney && (
        <div className="card-surface p-6 text-center">
          <Smartphone className="mx-auto h-8 w-8 text-emerald-600" />
          <h2 className="mt-3 font-semibold text-primary">
            Finalisez le paiement {PAYMENT_LABELS[data.paymentMethod]}
          </h2>
          <p className="mt-2 text-sm text-secondary">
            Scannez le QR code ou validez la notification sur votre téléphone
            {data.phone ? ` (${data.phone})` : ''}.
          </p>
          <div
            className="mx-auto mt-6 grid h-48 w-48 place-items-center rounded-xl border-2 border-dashed border-subtle bg-surface font-mono text-xs text-muted"
            aria-hidden
          >
            QR {data.reference}
          </div>
          <p className="mt-4 text-xs text-muted">
            Le statut passera à « payé » dès confirmation de l&apos;opérateur.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
        <Button asChild>
          <Link to={RESTAURANT_ROUTES.tracking}>Suivre ma commande</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to={RESTAURANT_ROUTES.orders}>Mes commandes</Link>
        </Button>
      </div>
    </div>
  );
}
