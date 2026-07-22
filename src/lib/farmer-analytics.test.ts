import { describe, expect, it } from 'vitest';
import {
  computeRevenueChart,
  computeTopRestaurants,
  ordersToTransactions,
  sumDeliveredRevenue,
} from './farmer-analytics';
import type { FarmerOrder } from '@/types/farmer';

const baseOrder = (overrides: Partial<FarmerOrder>): FarmerOrder => ({
  id: 'o1',
  restaurantName: 'Le Baobab',
  totalAmount: 10_000,
  status: 'delivered',
  createdAt: new Date().toISOString(),
  deliveryAddress: 'Dakar',
  lines: [{ productName: 'Tomates', quantity: 5, unit: 'kg', unitPrice: 2000 }],
  timeline: [],
  ...overrides,
});

describe('farmer-analytics', () => {
  it('calcule le CA des commandes livrées', () => {
    const orders = [
      baseOrder({ id: 'a', totalAmount: 5000, status: 'delivered' }),
      baseOrder({ id: 'b', totalAmount: 3000, status: 'pending' }),
      baseOrder({ id: 'c', totalAmount: 2000, status: 'cancelled' }),
    ];
    expect(sumDeliveredRevenue(orders)).toBe(5000);
  });

  it('agrège les meilleurs restaurants', () => {
    const orders = [
      baseOrder({ restaurantName: 'A', totalAmount: 1000 }),
      baseOrder({ id: 'o2', restaurantName: 'A', totalAmount: 2000 }),
      baseOrder({ id: 'o3', restaurantName: 'B', totalAmount: 500 }),
    ];
    const top = computeTopRestaurants(orders);
    expect(top[0]?.name).toBe('A');
    expect(top[0]?.revenue).toBe(3000);
    expect(top[0]?.orders).toBe(2);
  });

  it('ignore les commandes annulées dans les transactions', () => {
    const orders = [
      baseOrder({ status: 'delivered' }),
      baseOrder({ id: 'x', status: 'cancelled' }),
    ];
    expect(ordersToTransactions(orders)).toHaveLength(1);
  });

  it('remplit le graphique CA sur la période', () => {
    const today = new Date().toISOString();
    const orders = [baseOrder({ createdAt: today })];
    const chart = computeRevenueChart(orders, 7);
    expect(chart).toHaveLength(7);
    expect(chart.some((d) => d.orders >= 1)).toBe(true);
  });
});
