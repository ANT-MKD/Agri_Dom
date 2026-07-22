import { RESTAURANT_PROFILE } from '@/data/mock/restaurant';
import {
  loadPlatformOrders,
  savePlatformOrders,
  updatePlatformOrder,
} from '@/lib/platform-orders';
import { pushNotification } from '@/lib/notifications/store';
import type { OrderStatus } from '@/types';
import type { FarmerOrder, FarmerOrderStatus } from '@/types/farmer';
import type { RestaurantOrder } from '@/types/restaurant';

export const RESTAURANT_ORDERS_KEY = 'diambar-restaurant-orders';
export const ORDERS_CHANNEL = 'diambar-orders-update';

const STATUS_LABELS_FARMER: Record<FarmerOrderStatus, string> = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  ready: 'Prête pour enlèvement',
  in_delivery: 'En livraison',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

export function farmerToRestaurantStatus(s: FarmerOrderStatus): OrderStatus {
  const map: Record<FarmerOrderStatus, OrderStatus> = {
    pending: 'pending',
    confirmed: 'confirmed',
    ready: 'preparing',
    in_delivery: 'in_delivery',
    delivered: 'delivered',
    cancelled: 'cancelled',
  };
  return map[s];
}

export function restaurantToFarmerStatus(s: OrderStatus): FarmerOrderStatus {
  const map: Record<OrderStatus, FarmerOrderStatus> = {
    pending: 'pending',
    confirmed: 'confirmed',
    preparing: 'ready',
    in_delivery: 'in_delivery',
    delivered: 'delivered',
    cancelled: 'cancelled',
  };
  return map[s];
}

export function loadRestaurantOrders(): RestaurantOrder[] {
  try {
    const raw = localStorage.getItem(RESTAURANT_ORDERS_KEY);
    if (raw) return JSON.parse(raw) as RestaurantOrder[];
  } catch {
    /* ignore */
  }
  return [];
}

export function saveRestaurantOrders(orders: RestaurantOrder[], silent = false): void {
  try {
    localStorage.setItem(RESTAURANT_ORDERS_KEY, JSON.stringify(orders));
    if (!silent) {
      window.dispatchEvent(new CustomEvent(ORDERS_CHANNEL));
    }
  } catch {
    /* ignore */
  }
}

export function subscribeOrders(listener: () => void): () => void {
  const handler = () => listener();
  window.addEventListener(ORDERS_CHANNEL, handler);
  return () => window.removeEventListener(ORDERS_CHANNEL, handler);
}

function buildRestaurantTimeline(
  farmer: FarmerOrder,
  restaurant?: RestaurantOrder,
): RestaurantOrder['timeline'] {
  if (farmer.status === 'cancelled') {
    return [{ label: 'Commande annulée', done: true }];
  }

  const steps: { label: string; status: OrderStatus }[] = [
    { label: 'Commande envoyée', status: 'pending' },
    { label: 'Confirmée par l\'agriculteur', status: 'confirmed' },
    { label: 'En préparation', status: 'preparing' },
    { label: 'En livraison', status: 'in_delivery' },
    { label: 'Livrée', status: 'delivered' },
  ];
  const current = farmerToRestaurantStatus(farmer.status);
  const idx = steps.findIndex((s) => s.status === current);

  return steps.map((step, i) => ({
    label: step.label,
    done: i <= idx,
    current: i === idx,
    time: restaurant?.timeline[i]?.time,
  }));
}

/** Fusionne le statut plateforme (agriculteur) dans les commandes restaurant */
export function syncRestaurantOrdersFromPlatform(
  local: RestaurantOrder[],
): RestaurantOrder[] {
  const platform = loadPlatformOrders();
  const byRef = new Map(platform.map((o) => [o.id, o]));

  return local.map((ro) => {
    const farmer = byRef.get(ro.reference);
    if (!farmer) return ro;

    return {
      ...ro,
      status: farmerToRestaurantStatus(farmer.status),
      driverName: farmer.driverName ?? ro.driverName,
      timeline: buildRestaurantTimeline(farmer, ro),
    };
  });
}

export function createPlatformOrderFromRestaurant(order: RestaurantOrder): FarmerOrder {
  const farmerOrder: FarmerOrder = {
    id: order.reference,
    restaurantName: RESTAURANT_PROFILE.name,
    totalAmount: order.total,
    status: 'pending',
    createdAt: order.createdAt,
    deliveryAddress: order.deliveryAddress,
    note: order.note,
    driverName: order.driverName,
    lines: order.items.map((i) => ({
      productName: i.name,
      quantity: i.quantityKg,
      unit: 'kg',
      unitPrice: i.unitPrice,
    })),
    timeline: [{ status: 'Commande reçue', at: order.createdAt }],
  };

  const existing = loadPlatformOrders();
  if (!existing.some((o) => o.id === farmerOrder.id)) {
    savePlatformOrders([farmerOrder, ...existing]);
    pushNotification('farmer', {
      type: 'order',
      title: 'Nouvelle commande',
      body: `${order.reference} — ${RESTAURANT_PROFILE.name} — ${order.total.toLocaleString('fr-FR')} FCFA`,
      at: new Date().toISOString(),
      href: '/farmer/orders',
    });
  }

  return farmerOrder;
}

export function updateOrderStatusOnPlatform(
  reference: string,
  status: FarmerOrderStatus,
  extra?: Partial<FarmerOrder>,
): void {
  const order = loadPlatformOrders().find((o) => o.id === reference);
  if (!order) return;

  updatePlatformOrder(reference, {
    status,
    ...extra,
    timeline: [
      ...order.timeline,
      { status: STATUS_LABELS_FARMER[status], at: new Date().toISOString() },
    ],
  });

  window.dispatchEvent(new CustomEvent(ORDERS_CHANNEL));

  const restaurantStatus = farmerToRestaurantStatus(status);
  if (restaurantStatus === 'in_delivery') {
    pushNotification('restaurant', {
      type: 'order',
      title: 'Livraison en cours',
      body: `${reference} — votre livreur est en route`,
      at: new Date().toISOString(),
      href: '/restaurant/tracking',
    });
  }
  if (restaurantStatus === 'delivered') {
    pushNotification('restaurant', {
      type: 'order',
      title: 'Commande livrée',
      body: `${reference} a été livrée`,
      at: new Date().toISOString(),
      href: `/restaurant/orders/${reference}`,
    });
  }
}

export function cancelOrder(reference: string, by: 'restaurant' | 'farmer'): void {
  updateOrderStatusOnPlatform(reference, 'cancelled');
  pushNotification(by === 'restaurant' ? 'farmer' : 'restaurant', {
    type: 'order',
    title: 'Commande annulée',
    body: `${reference} a été annulée`,
    at: new Date().toISOString(),
    href: by === 'restaurant' ? '/farmer/orders' : '/restaurant/orders',
  });
}

export function isMaintenanceMode(): boolean {
  try {
    const raw = localStorage.getItem('diambar-admin-data');
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { settings?: { maintenance?: boolean } };
    return parsed.settings?.maintenance === true;
  } catch {
    return false;
  }
}
