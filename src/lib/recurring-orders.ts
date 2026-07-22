import type { PaymentMethod } from '@/types/restaurant';

export type RecurringFrequency = 'weekly' | 'biweekly' | 'monthly';

export interface RecurringOrderLine {
  productId: string;
  productName: string;
  farmerName: string;
  quantityKg: number;
}

export interface RecurringOrder {
  id: string;
  label: string;
  frequency: RecurringFrequency;
  deliverySlot: string;
  deliveryAddress: string;
  paymentMethod: PaymentMethod;
  lines: RecurringOrderLine[];
  nextRunAt: string;
  active: boolean;
  createdAt: string;
}

const KEY = 'diambar-recurring-orders';

const FREQUENCY_DAYS: Record<RecurringFrequency, number> = {
  weekly: 7,
  biweekly: 14,
  monthly: 30,
};

export function loadRecurringOrders(): RecurringOrder[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as RecurringOrder[]) : [];
  } catch {
    return [];
  }
}

function save(orders: RecurringOrder[]) {
  localStorage.setItem(KEY, JSON.stringify(orders));
  window.dispatchEvent(new CustomEvent('diambar-recurring-orders'));
}

export function subscribeRecurringOrders(cb: () => void): () => void {
  const h = () => cb();
  window.addEventListener('diambar-recurring-orders', h);
  return () => window.removeEventListener('diambar-recurring-orders', h);
}

export function addRecurringOrder(
  input: Omit<RecurringOrder, 'id' | 'createdAt' | 'nextRunAt' | 'active'>,
): RecurringOrder {
  const days = FREQUENCY_DAYS[input.frequency];
  const next = new Date();
  next.setDate(next.getDate() + days);
  const order: RecurringOrder = {
    ...input,
    id: `rec-${Date.now()}`,
    active: true,
    createdAt: new Date().toISOString(),
    nextRunAt: next.toISOString(),
  };
  save([order, ...loadRecurringOrders()]);
  return order;
}

export function updateRecurringOrder(id: string, patch: Partial<RecurringOrder>): void {
  save(loadRecurringOrders().map((o) => (o.id === id ? { ...o, ...patch } : o)));
}

export function deleteRecurringOrder(id: string): void {
  save(loadRecurringOrders().filter((o) => o.id !== id));
}

export const FREQUENCY_LABELS: Record<RecurringFrequency, string> = {
  weekly: 'Chaque semaine',
  biweekly: 'Toutes les 2 semaines',
  monthly: 'Chaque mois',
};
