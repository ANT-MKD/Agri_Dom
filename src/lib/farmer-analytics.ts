import type { FarmerOrder, FarmerTransaction } from '@/types/farmer';

const COMMISSION_RATE = 0.1;

const DAY_LABELS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

function localDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function ordersToTransactions(orders: FarmerOrder[]): FarmerTransaction[] {
  return orders
    .filter((o) => o.status !== 'cancelled')
    .map((o) => {
      const gross = o.totalAmount;
      const commission = Math.round(gross * COMMISSION_RATE);
      const net = gross - commission;
      return {
        id: `tx-${o.id}`,
        date: o.createdAt,
        orderId: o.id,
        restaurantName: o.restaurantName,
        grossAmount: gross,
        commission,
        netAmount: net,
        paymentStatus: (o.status === 'delivered' ? 'paid' : 'pending') as 'paid' | 'pending',
        paymentMethod: 'Wave',
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function computeRevenueChart(
  orders: FarmerOrder[],
  dayCount: number,
): { day: string; revenue: number; orders: number }[] {
  const now = new Date();
  const buckets: { day: string; revenue: number; orders: number; dateKey: string }[] = [];

  for (let i = dayCount - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    buckets.push({
      dateKey: localDateKey(d),
      day:
        dayCount <= 7
          ? DAY_LABELS[d.getDay()]
          : d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }),
      revenue: 0,
      orders: 0,
    });
  }

  orders
    .filter((o) => o.status !== 'cancelled')
    .forEach((o) => {
      const key = localDateKey(new Date(o.createdAt));
      const bucket = buckets.find((b) => b.dateKey === key);
      if (bucket) {
        bucket.revenue += o.totalAmount;
        bucket.orders += 1;
      }
    });

  return buckets.map(({ day, revenue, orders: count }) => ({ day, revenue, orders: count }));
}

export function computeTopRestaurants(
  orders: FarmerOrder[],
): { name: string; orders: number; revenue: number }[] {
  const map = new Map<string, { orders: number; revenue: number }>();
  orders
    .filter((o) => o.status !== 'cancelled')
    .forEach((o) => {
      const cur = map.get(o.restaurantName) ?? { orders: 0, revenue: 0 };
      map.set(o.restaurantName, {
        orders: cur.orders + 1,
        revenue: cur.revenue + o.totalAmount,
      });
    });
  return [...map.entries()]
    .map(([name, v]) => ({ name, ...v }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 8);
}

export function computeCategoryRevenue(
  orders: FarmerOrder[],
): { name: string; value: number }[] {
  const map = new Map<string, number>();
  orders
    .filter((o) => o.status !== 'cancelled')
    .forEach((o) => {
      o.lines.forEach((line) => {
        const key = line.productName.split(' ')[0];
        map.set(key, (map.get(key) ?? 0) + line.quantity * line.unitPrice);
      });
    });
  return [...map.entries()].map(([name, value]) => ({ name, value }));
}

export function computeOrderHeatmap(orders: FarmerOrder[]): number[][] {
  const grid = Array.from({ length: 7 }, () => Array(24).fill(0));
  orders.forEach((o) => {
    const d = new Date(o.createdAt);
    grid[d.getDay()][d.getHours()] += 1;
  });
  return grid;
}

export function sumDeliveredRevenue(orders: FarmerOrder[]): number {
  return orders
    .filter((o) => o.status === 'delivered')
    .reduce((a, o) => a + o.totalAmount, 0);
}
