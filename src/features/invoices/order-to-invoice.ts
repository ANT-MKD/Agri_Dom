import type { RestaurantInvoice, RestaurantOrder } from '@/types/restaurant';

export function orderToInvoice(order: RestaurantOrder): RestaurantInvoice {
  const year = new Date(order.createdAt).getFullYear();
  const seq = order.reference.replace('CMD-', '');
  return {
    id: `inv-${order.id}`,
    number: `FAC-${year}-${seq}`,
    date: order.createdAt.slice(0, 10),
    orderReference: order.reference,
    amount: order.total,
    status: order.status === 'delivered' ? 'paid' : 'pending',
  };
}

export function findInvoiceForOrder(
  orderReference: string,
  invoices: RestaurantInvoice[],
): RestaurantInvoice | undefined {
  return invoices.find((i) => i.orderReference === orderReference);
}
