import type {
  FarmerActivity,
  FarmerOrder,
  FarmerProduct,
  FarmerTransaction,
  StockMovement,
} from '@/types/farmer';

export const INITIAL_FARMER_PRODUCTS: FarmerProduct[] = [
  {
    id: 'fp1',
    name: 'Tomates rondes',
    category: 'legumes',
    description: 'Tomates fraîches de saison, récoltées à maturité.',
    sku: 'SKU-TOM-001',
    barcode: '3760123456789',
    unit: 'kg',
    pricePerKg: 850,
    minPrice: 750,
    stockKg: 47,
    minStockKg: 20,
    minOrderKg: 5,
    availableFrom: '2025-05-20',
    pickupLocation: 'Ferme Diallo — Thiès',
    imageUrl: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=300&fit=crop',
    status: 'active',
    visibleInCatalog: true,
    allowRecurring: true,
    organicCertified: false,
    internalNotes: '',
    ordersThisMonth: 12,
    updatedAt: '2025-05-22T10:00:00',
  },
  {
    id: 'fp2',
    name: 'Oignons violets',
    category: 'legumes',
    description: 'Oignons locaux, conservation optimale.',
    sku: 'SKU-OIG-002',
    barcode: '',
    unit: 'kg',
    pricePerKg: 450,
    minPrice: 400,
    stockKg: 18,
    minStockKg: 25,
    minOrderKg: 10,
    availableFrom: '2025-05-18',
    pickupLocation: 'Ferme Diallo — Thiès',
    imageUrl: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaef31?w=400&h=300&fit=crop',
    status: 'low_stock',
    visibleInCatalog: true,
    allowRecurring: false,
    organicCertified: false,
    internalNotes: '',
    ordersThisMonth: 8,
    updatedAt: '2025-05-21T14:30:00',
  },
  {
    id: 'fp3',
    name: 'Manioc',
    category: 'tubercules',
    description: 'Manioc frais, idéal restauration.',
    sku: 'SKU-MAN-003',
    barcode: '',
    unit: 'kg',
    pricePerKg: 350,
    minPrice: 300,
    stockKg: 120,
    minStockKg: 30,
    minOrderKg: 15,
    availableFrom: '2025-05-15',
    pickupLocation: 'Ferme Diallo — Thiès',
    imageUrl: 'https://images.unsplash.com/photo-1594282486552-05b4e808f13e?w=400&h=300&fit=crop',
    status: 'active',
    visibleInCatalog: true,
    allowRecurring: true,
    organicCertified: true,
    internalNotes: '',
    ordersThisMonth: 5,
    updatedAt: '2025-05-20T09:00:00',
  },
  {
    id: 'fp4',
    name: 'Bissap séché',
    category: 'epices',
    description: 'Fleurs de bissap séchées pour infusion.',
    sku: 'SKU-BIS-004',
    barcode: '',
    unit: 'kg',
    pricePerKg: 1200,
    minPrice: 1000,
    stockKg: 0,
    minStockKg: 5,
    minOrderKg: 2,
    availableFrom: '2025-06-01',
    pickupLocation: 'Ferme Diallo — Thiès',
    imageUrl: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=400&h=300&fit=crop',
    status: 'out_of_stock',
    visibleInCatalog: false,
    allowRecurring: false,
    organicCertified: false,
    internalNotes: 'Rupture saisonnière',
    ordersThisMonth: 3,
    updatedAt: '2025-05-19T16:00:00',
  },
];

export const INITIAL_FARMER_ORDERS: FarmerOrder[] = [
  {
    id: 'CMD-2847',
    restaurantName: 'Le Baobab',
    totalAmount: 42500,
    status: 'pending',
    createdAt: '2025-05-23T08:00:00',
    deliveryAddress: 'Dakar Plateau, Av. Léopold Sédar Senghor',
    note: 'Livraison avant 12h',
    lines: [
      { productName: 'Tomates rondes', quantity: 50, unit: 'kg', unitPrice: 850 },
    ],
    timeline: [{ status: 'Commande reçue', at: '2025-05-23T08:00:00' }],
  },
  {
    id: 'CMD-2842',
    restaurantName: 'Chez Aminata',
    totalAmount: 28700,
    status: 'pending',
    createdAt: '2025-05-23T07:30:00',
    deliveryAddress: 'Thiès Centre',
    lines: [
      { productName: 'Oignons violets', quantity: 30, unit: 'kg', unitPrice: 450 },
      { productName: 'Manioc', quantity: 40, unit: 'kg', unitPrice: 350 },
    ],
    timeline: [{ status: 'Commande reçue', at: '2025-05-23T07:30:00' }],
  },
  {
    id: 'CMD-2835',
    restaurantName: 'Hôtel Téranga',
    totalAmount: 61200,
    status: 'confirmed',
    createdAt: '2025-05-22T16:00:00',
    deliveryAddress: 'Dakar, Hôtel Téranga',
    lines: [
      { productName: 'Tomates rondes', quantity: 40, unit: 'kg', unitPrice: 850 },
      { productName: 'Manioc', quantity: 60, unit: 'kg', unitPrice: 350 },
    ],
    timeline: [
      { status: 'Commande reçue', at: '2025-05-22T16:00:00' },
      { status: 'Confirmée', at: '2025-05-22T16:15:00' },
    ],
  },
  {
    id: 'CMD-2820',
    restaurantName: 'Le Baobab',
    totalAmount: 38250,
    status: 'in_delivery',
    createdAt: '2025-05-22T10:00:00',
    deliveryAddress: 'Dakar Plateau',
    driverName: 'Oumar Ba',
    lines: [{ productName: 'Tomates rondes', quantity: 45, unit: 'kg', unitPrice: 850 }],
    timeline: [
      { status: 'Commande reçue', at: '2025-05-22T10:00:00' },
      { status: 'Confirmée', at: '2025-05-22T10:30:00' },
      { status: 'Prête pour enlèvement', at: '2025-05-22T11:00:00' },
      { status: 'En livraison', at: '2025-05-22T11:30:00' },
    ],
  },
];

export const INITIAL_STOCK_MOVEMENTS: StockMovement[] = [
  {
    id: 'sm1',
    productId: 'fp1',
    productName: 'Tomates rondes',
    type: 'entry',
    quantity: 100,
    reference: 'REC-2025-042',
    operator: 'Mamadou Diallo',
    createdAt: '2025-05-20T08:00:00',
  },
  {
    id: 'sm2',
    productId: 'fp1',
    productName: 'Tomates rondes',
    type: 'exit',
    quantity: 53,
    reason: 'Vendu — CMD-2810',
    operator: 'Mamadou Diallo',
    createdAt: '2025-05-21T14:00:00',
  },
];

export const INITIAL_ACTIVITIES: FarmerActivity[] = [
  { id: 'a1', type: 'order', message: 'Nouvelle commande #CMD-2847 — Le Baobab', createdAt: '2025-05-23T08:00:00' },
  { id: 'a2', type: 'order', message: 'Commande #CMD-2842 confirmée — Chez Aminata', createdAt: '2025-05-23T07:45:00' },
  { id: 'a3', type: 'stock', message: 'Stock tomates mis à jour : 47 kg', createdAt: '2025-05-22T18:00:00' },
  { id: 'a4', type: 'payment', message: 'Paiement reçu — 34 200 FCFA via Wave', createdAt: '2025-05-22T12:00:00' },
  { id: 'a5', type: 'review', message: 'Nouvelle note ★★★★★ de Le Baobab', createdAt: '2025-05-21T20:00:00' },
  { id: 'a6', type: 'stock', message: 'Alerte rupture : Bissap séché — 0 kg', createdAt: '2025-05-21T14:00:00' },
  { id: 'a7', type: 'order', message: 'Livraison #CMD-2820 en cours — Oumar Ba', createdAt: '2025-05-21T11:30:00' },
  { id: 'a8', type: 'payment', message: 'Commission plateforme déduite — 5 200 FCFA', createdAt: '2025-05-20T16:00:00' },
];

export const INITIAL_TRANSACTIONS: FarmerTransaction[] = [
  {
    id: 't1',
    date: '2025-05-22',
    orderId: 'CMD-2820',
    restaurantName: 'Le Baobab',
    grossAmount: 38250,
    commission: 3825,
    netAmount: 34425,
    paymentStatus: 'paid',
    paymentMethod: 'Wave',
  },
  {
    id: 't2',
    date: '2025-05-21',
    orderId: 'CMD-2810',
    restaurantName: 'Chez Aminata',
    grossAmount: 52000,
    commission: 5200,
    netAmount: 46800,
    paymentStatus: 'paid',
    paymentMethod: 'Orange Money',
  },
  {
    id: 't3',
    date: '2025-05-23',
    orderId: 'CMD-2847',
    restaurantName: 'Le Baobab',
    grossAmount: 42500,
    commission: 4250,
    netAmount: 38250,
    paymentStatus: 'pending',
    paymentMethod: 'Wave',
  },
];

export const REVENUE_CHART_DATA = [
  { day: 'Lun', revenue: 120000, orders: 4 },
  { day: 'Mar', revenue: 95000, orders: 3 },
  { day: 'Mer', revenue: 145000, orders: 5 },
  { day: 'Jeu', revenue: 88000, orders: 2 },
  { day: 'Ven', revenue: 167000, orders: 6 },
  { day: 'Sam', revenue: 134000, orders: 4 },
  { day: 'Dim', revenue: 72000, orders: 2 },
];

export const CHART_DATA_7J = REVENUE_CHART_DATA;

export const CHART_DATA_30J = [
  { day: '1', revenue: 98000, orders: 3 },
  { day: '5', revenue: 112000, orders: 4 },
  { day: '10', revenue: 87000, orders: 2 },
  { day: '15', revenue: 134000, orders: 5 },
  { day: '20', revenue: 156000, orders: 6 },
  { day: '25', revenue: 121000, orders: 4 },
  { day: '30', revenue: 145000, orders: 5 },
];

export const CHART_DATA_12M = [
  { day: 'Jan', revenue: 520000, orders: 18 },
  { day: 'Fév', revenue: 610000, orders: 22 },
  { day: 'Mar', revenue: 580000, orders: 20 },
  { day: 'Avr', revenue: 720000, orders: 25 },
  { day: 'Mai', revenue: 847500, orders: 23 },
  { day: 'Juin', revenue: 0, orders: 0 },
  { day: 'Juil', revenue: 0, orders: 0 },
  { day: 'Aoû', revenue: 0, orders: 0 },
  { day: 'Sep', revenue: 0, orders: 0 },
  { day: 'Oct', revenue: 0, orders: 0 },
  { day: 'Nov', revenue: 0, orders: 0 },
  { day: 'Déc', revenue: 0, orders: 0 },
];

export const KPI_SPARKLINES = {
  revenue: [620000, 680000, 710000, 750000, 800000, 820000, 847500],
  orders: [18, 19, 20, 21, 22, 22, 23],
  products: [6, 7, 7, 8, 8, 8, 8],
};

export const MONTHLY_REVENUE = [
  { month: 'Jan', net: 520000, gross: 580000 },
  { month: 'Fév', net: 610000, gross: 678000 },
  { month: 'Mar', net: 580000, gross: 644000 },
  { month: 'Avr', net: 720000, gross: 800000 },
  { month: 'Mai', net: 847500, gross: 941667 },
];

export const FARMER_WALLETS = [
  { id: 'w1', method: 'Wave', balance: 45000, phone: '+221 77 123 45 67', color: '#00d4aa' },
  { id: 'w2', method: 'Orange Money', balance: 12500, phone: '+221 78 987 65 43', color: '#ff6600' },
  { id: 'w3', method: 'Free Money', balance: 8200, phone: '+221 76 555 12 34', color: '#c8102e' },
];

export const TOP_RESTAURANT_CLIENTS = [
  { restaurantName: 'Le Baobab', orders: 18, total: 245000, recurringPct: 72 },
  { restaurantName: 'Chez Aminata', orders: 12, total: 178000, recurringPct: 58 },
  { restaurantName: 'Hôtel Téranga', orders: 9, total: 156000, recurringPct: 44 },
];

export const ORDER_HEATMAP = [
  { day: 'Lun', values: [1, 3, 6, 4, 7, 5, 2] },
  { day: 'Mar', values: [2, 4, 5, 6, 8, 4, 1] },
  { day: 'Mer', values: [0, 5, 7, 8, 6, 3, 2] },
  { day: 'Jeu', values: [1, 3, 4, 5, 7, 6, 3] },
  { day: 'Ven', values: [2, 6, 8, 7, 5, 4, 2] },
  { day: 'Sam', values: [3, 4, 5, 3, 2, 1, 0] },
  { day: 'Dim', values: [0, 1, 2, 2, 1, 0, 0] },
];

export const ORDER_HEATMAP_HOURS = ['6h', '9h', '12h', '15h', '18h', '21h'];
