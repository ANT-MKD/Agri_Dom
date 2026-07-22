import type { PaymentMethod } from '@/types/restaurant';

export interface CheckoutConfirmation {
  reference: string;
  total: number;
  paymentMethod: PaymentMethod;
  deliverySlot: string;
  deliveryAddress: string;
  phone?: string;
  createdAt: string;
}

const KEY = 'diambar-checkout-confirmation';

export function saveCheckoutConfirmation(data: CheckoutConfirmation): void {
  sessionStorage.setItem(KEY, JSON.stringify(data));
}

export function loadCheckoutConfirmation(): CheckoutConfirmation | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CheckoutConfirmation) : null;
  } catch {
    return null;
  }
}

export function clearCheckoutConfirmation(): void {
  sessionStorage.removeItem(KEY);
}
