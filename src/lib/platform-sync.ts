import { INITIAL_ADMIN_ORDERS } from '@/data/mock/admin';
import { loadPlatformOrders, updatePlatformOrder } from '@/lib/platform-orders';
import type { AdminOrderStatus, AdminPlatformOrder } from '@/types/admin';
import type { FarmerOrderStatus } from '@/types/farmer';

const ADMIN_ORDER_META_KEY = 'diambar-admin-order-meta';

interface OrderMeta {
  city?: string;
  commission?: number;
  restaurantName?: string;
}

function loadMeta(): Record<string, OrderMeta> {
  try {
    const raw = localStorage.getItem(ADMIN_ORDER_META_KEY);
    if (raw) return JSON.parse(raw) as Record<string, OrderMeta>;
  } catch {
    /* ignore */
  }
  const meta: Record<string, OrderMeta> = {};
  for (const o of INITIAL_ADMIN_ORDERS) {
    meta[o.reference] = {
      city: o.city,
      commission: o.commission,
      restaurantName: o.restaurantName,
    };
  }
  return meta;
}

function farmerToAdminStatus(s: FarmerOrderStatus): AdminOrderStatus {
  if (s === 'cancelled') return 'cancelled';
  return s;
}

export function syncAdminOrdersFromPlatform(): AdminPlatformOrder[] {
  const meta = loadMeta();
  const platform = loadPlatformOrders();

  const fromPlatform: AdminPlatformOrder[] = platform.map((o) => {
    const m = meta[o.id] ?? meta[o.id] ?? {};
    const total = o.totalAmount;
    const commission = m.commission ?? Math.round(total * 0.1);
    return {
      id: `ao-${o.id}`,
      reference: o.id,
      restaurantName: m.restaurantName ?? o.restaurantName,
      farmerName: 'Mamadou Diallo',
      farmerId: 'f1',
      driverName: o.driverName,
      driverId: o.driverName ? 'd1' : undefined,
      status: farmerToAdminStatus(o.status),
      total,
      commission,
      createdAt: o.createdAt,
      city: m.city ?? 'Dakar',
      deliveryAddress: o.deliveryAddress,
      note: o.note,
      lines: o.lines.map((l) => ({
        productName: l.productName,
        quantity: l.quantity,
        unit: l.unit,
        unitPrice: l.unitPrice,
      })),
      timeline: o.timeline.map((t) => ({ status: t.status, at: t.at })),
    };
  });

  const refs = new Set(fromPlatform.map((o) => o.reference));
  const extras = INITIAL_ADMIN_ORDERS.filter((o) => !refs.has(o.reference));
  return [...fromPlatform, ...extras];
}

export function patchAdminOrderOnPlatform(
  reference: string,
  status: AdminOrderStatus,
  driverName?: string,
): void {
  const farmerStatus = status as FarmerOrderStatus;
  const order = loadPlatformOrders().find((o) => o.id === reference);
  if (!order) return;

  const timeline = [...order.timeline];
  if (status === 'in_delivery' && !timeline.some((t) => t.status.includes('livraison'))) {
    timeline.push({ status: 'En livraison', at: new Date().toISOString() });
  }
  if (status === 'delivered') {
    timeline.push({ status: 'Livrée', at: new Date().toISOString() });
  }

  updatePlatformOrder(reference, {
    status: farmerStatus,
    driverName: driverName ?? order.driverName,
    timeline,
  });
}

export function assignDriverToOrder(reference: string, driverName: string): void {
  patchAdminOrderOnPlatform(reference, 'in_delivery', driverName);
}
