import { INITIAL_FARMER_ORDERS } from '@/data/mock/farmer';
import type { FarmerOrder, FarmerOrderStatus } from '@/types/farmer';

export const PLATFORM_ORDERS_KEY = 'diambar-farmer-orders';

export function loadPlatformOrders(): FarmerOrder[] {
  try {
    const raw = localStorage.getItem(PLATFORM_ORDERS_KEY);
    if (raw) return JSON.parse(raw) as FarmerOrder[];
  } catch {
    /* ignore */
  }
  return INITIAL_FARMER_ORDERS.map((o) => ({ ...o, lines: [...o.lines], timeline: [...o.timeline] }));
}

const ORDERS_CHANNEL = 'diambar-orders-update';

export function savePlatformOrders(orders: FarmerOrder[], silent = false): void {
  try {
    localStorage.setItem(PLATFORM_ORDERS_KEY, JSON.stringify(orders));
    if (!silent) {
      window.dispatchEvent(new CustomEvent(ORDERS_CHANNEL));
    }
  } catch {
    /* ignore */
  }
}

export function updatePlatformOrder(
  orderId: string,
  patch: Partial<FarmerOrder> & { status?: FarmerOrderStatus },
): FarmerOrder[] {
  const orders = loadPlatformOrders().map((o) =>
    o.id === orderId
      ? {
          ...o,
          ...patch,
          lines: o.lines,
          timeline: patch.timeline ?? o.timeline,
        }
      : o,
  );
  savePlatformOrders(orders);
  return orders;
}

export const DRIVER_DISPLAY_NAME = 'Oumar Ba';
