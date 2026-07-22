import { DIAMBAR_COMPANY, RESTAURANT_BILLING, TVA_RATE_SN } from '@/data/mock/company';
import type { InvoiceDocumentData, InvoiceLineItem } from '@/types/invoice';
import type { RestaurantInvoice, RestaurantOrder } from '@/types/restaurant';

function addDays(isoDate: string, days: number): string {
  const d = new Date(isoDate);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function linesFromOrder(order: RestaurantOrder): InvoiceLineItem[] {
  const productLines: InvoiceLineItem[] = order.items.map((item) => ({
    description: item.name,
    subDescription: `Commande ${order.reference} · ${item.farmerName}`,
    qty: item.quantityKg,
    unit: 'kg',
    unitPriceHt: item.unitPrice,
    amountHt: item.unitPrice * item.quantityKg,
  }));

  const extra: InvoiceLineItem[] = [];
  if (order.deliveryFee > 0) {
    extra.push({
      description: 'Frais de livraison',
      subDescription: order.deliverySlot,
      qty: 1,
      unit: 'forfait',
      unitPriceHt: order.deliveryFee,
      amountHt: order.deliveryFee,
    });
  }
  if (order.commission > 0) {
    extra.push({
      description: 'Commission plateforme DIAMBAR',
      subDescription: '10 % sur sous-total produits',
      qty: 1,
      unit: 'forfait',
      unitPriceHt: order.commission,
      amountHt: order.commission,
    });
  }

  return [...productLines, ...extra];
}

function fallbackLines(invoice: RestaurantInvoice): InvoiceLineItem[] {
  return [
    {
      description: `Prestation logistique alimentaire`,
      subDescription: `Réf. commande ${invoice.orderReference}`,
      qty: 1,
      unit: 'forfait',
      unitPriceHt: Math.round(invoice.amount / (1 + TVA_RATE_SN)),
      amountHt: Math.round(invoice.amount / (1 + TVA_RATE_SN)),
    },
  ];
}

export function buildInvoiceDocumentData(
  invoice: RestaurantInvoice,
  order?: RestaurantOrder,
): InvoiceDocumentData {
  const lines = order ? linesFromOrder(order) : fallbackLines(invoice);
  const subtotalHt = lines.reduce((s, l) => s + l.amountHt, 0);
  const taxAmount = Math.round(subtotalHt * TVA_RATE_SN);
  const totalTtc = subtotalHt + taxAmount;
  const dueDate = invoice.dueDate ?? addDays(invoice.date, 14);

  return {
    number: invoice.number,
    issueDate: invoice.date,
    dueDate,
    orderReference: invoice.orderReference,
    status: invoice.status,
    amountDue: invoice.status === 'paid' ? 0 : totalTtc,
    issuer: {
      name: DIAMBAR_COMPANY.legalName,
      address: `${DIAMBAR_COMPANY.address}, ${DIAMBAR_COMPANY.city}`,
      email: DIAMBAR_COMPANY.email,
      taxId: `NINEA ${DIAMBAR_COMPANY.ninea} · RC ${DIAMBAR_COMPANY.rc}`,
    },
    recipient: {
      name: RESTAURANT_BILLING.name,
      address: `${RESTAURANT_BILLING.address}, ${RESTAURANT_BILLING.city}`,
      email: RESTAURANT_BILLING.email,
      country: RESTAURANT_BILLING.country,
    },
    lines,
    subtotalHt,
    taxRate: TVA_RATE_SN,
    taxAmount,
    totalTtc,
  };
}
