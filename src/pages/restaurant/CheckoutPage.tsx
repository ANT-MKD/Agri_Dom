import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Check,
  ChevronLeft,
  MapPin,
  Package,
  ShieldCheck,
  Truck,
  Wallet,
} from 'lucide-react';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import { saveCheckoutConfirmation } from '@/lib/checkout-session';
import { isMaintenanceMode } from '@/lib/order-bridge';
import { PromoCodeField } from '@/features/restaurant/components/PromoCodeField';
import { DELIVERY_SLOTS, RESTAURANT_PROFILE } from '@/data/mock/restaurant';
import { useToast } from '@/app/providers/useToast';
import { useRestaurantData } from '@/features/restaurant/context/useRestaurantData';
import type { CatalogProduct, DeliveryMode, PaymentMethod } from '@/types/restaurant';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { cn } from '@/lib/utils';

type Step = 1 | 2;

const STEPS = [
  { n: 1 as Step, label: 'Livraison', icon: Truck },
  { n: 2 as Step, label: 'Paiement', icon: Wallet },
];

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; icon: string; desc: string }[] = [
  { id: 'wave', label: 'Wave', icon: '🌊', desc: 'Paiement instantané' },
  { id: 'orange_money', label: 'Orange Money', icon: '🟠', desc: 'Mobile money' },
  { id: 'free_money', label: 'Free Money', icon: '🟣', desc: 'Mobile money' },
  { id: 'cash_on_delivery', label: 'À la livraison', icon: '💵', desc: 'Espèces ou mobile' },
];

type SummaryLine = { product: CatalogProduct; quantityKg: number; lineTotal: number };

function OrderSummary({
  cartLines,
  cartSubtotal,
  deliveryFee,
  commission,
  promoDiscount,
  cartTotal,
  compact,
}: {
  cartLines: SummaryLine[];
  cartSubtotal: number;
  deliveryFee: number;
  commission: number;
  promoDiscount: number;
  cartTotal: number;
  compact?: boolean;
}) {
  return (
    <div className={cn('card-surface', compact ? 'p-4' : 'p-5')}>
      <div className="flex items-center gap-2">
        <Package className="h-4 w-4 text-emerald-600" />
        <h2 className="font-display font-semibold text-primary">Récapitulatif</h2>
      </div>
      <ul className={cn('space-y-2', compact ? 'mt-3' : 'mt-4')}>
        {cartLines.map(({ product, quantityKg, lineTotal }) => (
          <li key={product.id} className="flex justify-between gap-3 text-sm">
            <span className="text-secondary">
              {product.name}{' '}
              <span className="text-muted">
                × {quantityKg} {product.unit}
              </span>
            </span>
            <span className="shrink-0 font-mono text-primary">{formatFCFA(lineTotal)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 space-y-2 border-t border-subtle pt-4 text-sm">
        <div className="flex justify-between text-secondary">
          <span>Sous-total</span>
          <span className="font-mono">{formatFCFA(cartSubtotal)}</span>
        </div>
        <div className="flex justify-between text-secondary">
          <span>Livraison</span>
          <span className="font-mono">
            {deliveryFee === 0 ? 'Gratuit' : formatFCFA(deliveryFee)}
          </span>
        </div>
        <div className="flex justify-between text-secondary">
          <span>Commission plateforme</span>
          <span className="font-mono">{formatFCFA(commission)}</span>
        </div>
        {promoDiscount > 0 && (
          <div className="flex justify-between text-emerald-600">
            <span>Remise promo</span>
            <span className="font-mono">−{formatFCFA(promoDiscount)}</span>
          </div>
        )}
        <div className="flex justify-between border-t border-subtle pt-2 text-base font-semibold text-primary">
          <span>Total</span>
          <span className="font-mono text-emerald-600">{formatFCFA(cartTotal)}</span>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { error: toastError } = useToast();
  const {
    cartLines,
    cartSubtotal,
    deliveryFee,
    commission,
    promoCode,
    promoDiscount,
    cartTotal,
    setPromo,
    placeOrder,
  } = useRestaurantData();
  const [step, setStep] = useState<Step>(1);
  const [address, setAddress] = useState('12 Avenue Léopold Sédar Senghor, Dakar Plateau');
  const [slot, setSlot] = useState(DELIVERY_SLOTS[1]);
  const [note, setNote] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('home');
  const [payment, setPayment] = useState<PaymentMethod>('wave');
  const [phone, setPhone] = useState('+221771234567');

  if (isMaintenanceMode()) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <p className="text-lg font-semibold text-primary">Commandes temporairement suspendues</p>
        <p className="mt-2 text-sm text-muted">
          La plateforme est en maintenance. Réessayez plus tard.
        </p>
        <Button className="mt-6" asChild>
          <Link to={RESTAURANT_ROUTES.catalogue}>Retour au catalogue</Link>
        </Button>
      </div>
    );
  }

  if (cartLines.length === 0) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-surface">
          <Package className="h-8 w-8 text-muted" />
        </div>
        <p className="mt-4 text-muted">Votre panier est vide.</p>
        <Button className="mt-6" asChild>
          <Link to={RESTAURANT_ROUTES.catalogue}>Retour au catalogue</Link>
        </Button>
      </div>
    );
  }

  const handleConfirm = () => {
    if (isMaintenanceMode()) {
      return;
    }
    try {
      const order = placeOrder({
        deliveryAddress: address,
        deliverySlot: slot,
        note,
        paymentMethod: payment,
        deliveryMode,
        promoCode: promoCode ?? undefined,
      });
      saveCheckoutConfirmation({
        reference: order.reference,
        total: cartTotal,
        paymentMethod: payment,
        deliverySlot: slot,
        deliveryAddress: address,
        phone: payment !== 'cash_on_delivery' ? phone : undefined,
        createdAt: new Date().toISOString(),
      });
      navigate(RESTAURANT_ROUTES.checkoutConfirmation);
    } catch (e) {
      toastError(e instanceof Error ? e.message : 'Impossible de valider la commande');
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-8">
      <div className="flex items-center gap-3">
        {
          <Button variant="ghost" size="sm" className="-ml-2" asChild>
            <Link to={RESTAURANT_ROUTES.catalogue}>
              <ChevronLeft className="mr-1 h-4 w-4" />
              Catalogue
            </Link>
          </Button>
        }
      </div>

      <div>
        <p className="section-label">Commande</p>
        <h1 className="font-display text-2xl font-bold text-primary md:text-3xl">
          Finaliser la commande
        </h1>
        <p className="mt-1 text-sm text-muted">{RESTAURANT_PROFILE.name} · Dakar</p>
      </div>

      {/* Stepper */}
      <nav aria-label="Étapes de commande" className="card-surface p-4">
        <ol className="flex items-center justify-between gap-2">
          {STEPS.map(({ n, label, icon: Icon }, i) => (
            <li key={n} className="flex flex-1 items-center gap-2">
              <div
                className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors',
                  step >= n
                    ? 'bg-emerald-600 text-white'
                    : 'bg-elevated text-muted',
                )}
              >
                {step > n ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
              </div>
              <span
                className={cn(
                  'hidden text-sm font-medium sm:block',
                  step >= n ? 'text-primary' : 'text-muted',
                )}
              >
                {label}
              </span>
              {i < STEPS.length - 1 && (
                <div
                  className={cn(
                    'mx-1 hidden h-0.5 flex-1 sm:block',
                    step > n ? 'bg-emerald-600' : 'bg-surface',
                  )}
                />
              )}
            </li>
          ))}
        </ol>
      </nav>

      <div className="grid gap-6 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-3">
            {step === 1 && (
              <>
                <div className="card-surface space-y-4 p-5">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-emerald-600" />
                    <h2 className="font-display font-semibold text-primary">Livraison</h2>
                  </div>
                  <div>
                    <Label>Adresse de livraison</Label>
                    <Input
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label>Créneau de livraison</Label>
                    <Select value={slot} onChange={(e) => setSlot(e.target.value)} className="mt-1.5">
                      {DELIVERY_SLOTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <Label>Note pour l&apos;agriculteur</Label>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-subtle bg-surface px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                      rows={3}
                      placeholder="Instructions spéciales, accès cour, etc."
                    />
                  </div>
                  <div>
                    <Label>Mode de livraison</Label>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {(['home', 'pickup'] as DeliveryMode[]).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setDeliveryMode(m)}
                          className={cn(
                            'flex items-center gap-3 rounded-xl border p-3 text-left text-sm transition-colors',
                            deliveryMode === m
                              ? 'border-emerald-500 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400'
                              : 'border-subtle hover:border-emerald-500/40',
                          )}
                        >
                          {m === 'home' ? (
                            <Truck className="h-5 w-5 shrink-0" />
                          ) : (
                            <MapPin className="h-5 w-5 shrink-0" />
                          )}
                          <span className="font-medium">
                            {m === 'home' ? 'Livraison à domicile' : 'Retrait sur place'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <Button className="w-full sm:w-auto" size="lg" onClick={() => setStep(2)}>
                  Continuer vers le paiement
                </Button>
              </>
            )}

            {step === 2 && (
              <>
                <div className="card-surface p-5">
                  <div className="flex items-center gap-2">
                    <Wallet className="h-4 w-4 text-emerald-600" />
                    <h2 className="font-display font-semibold text-primary">Mode de paiement</h2>
                  </div>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {PAYMENT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPayment(opt.id)}
                        className={cn(
                          'flex items-start gap-3 rounded-xl border p-4 text-left transition-all',
                          payment === opt.id
                            ? 'border-emerald-500 bg-emerald-600/10 ring-1 ring-emerald-500'
                            : 'border-subtle hover:border-emerald-500/40',
                        )}
                      >
                        <span className="text-2xl">{opt.icon}</span>
                        <div>
                          <span className="font-medium text-primary">{opt.label}</span>
                          <p className="text-xs text-muted">{opt.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>

                  {payment !== 'cash_on_delivery' && (
                    <div className="mt-4">
                      <Label>
                        Numéro{' '}
                        {payment === 'wave'
                          ? 'Wave'
                          : payment === 'orange_money'
                            ? 'Orange Money'
                            : 'Free Money'}
                      </Label>
                      <Input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5"
                      />
                      <p className="mt-2 flex items-center gap-1 text-xs text-muted">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Paiement sécurisé — QR code affiché à l&apos;étape suivante
                      </p>
                    </div>
                  )}
                  <PromoCodeField
                    className="mt-4"
                    subtotal={cartSubtotal}
                    deliveryFee={deliveryFee}
                    appliedCode={promoCode}
                    discount={promoDiscount}
                    onApply={setPromo}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Retour
                  </Button>
                  <Button className="flex-1 sm:flex-none" size="lg" onClick={handleConfirm}>
                    Confirmer et payer {formatFCFA(cartTotal)}
                  </Button>
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-6">
              <OrderSummary
                cartLines={cartLines}
                cartSubtotal={cartSubtotal}
                deliveryFee={deliveryFee}
                commission={commission}
                promoDiscount={promoDiscount}
                cartTotal={cartTotal}
              />
            </div>
          </div>
        </div>
    </div>
  );
}
