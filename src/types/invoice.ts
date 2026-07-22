export interface InvoiceLineItem {
  description: string;
  subDescription?: string;
  qty: number;
  unit: string;
  unitPriceHt: number;
  amountHt: number;
}

export interface InvoiceDocumentData {
  number: string;
  issueDate: string;
  dueDate: string;
  orderReference: string;
  status: 'paid' | 'pending';
  amountDue: number;
  issuer: {
    name: string;
    address: string;
    email: string;
    taxId: string;
  };
  recipient: {
    name: string;
    address: string;
    email: string;
    country: string;
  };
  lines: InvoiceLineItem[];
  subtotalHt: number;
  taxRate: number;
  taxAmount: number;
  totalTtc: number;
}
