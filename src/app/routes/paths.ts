/** Routes publiques */
export const PUBLIC_ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  onboarding: '/onboarding',
  about: '/about',
  help: '/help',
  contact: '/contact',
  terms: '/legal/terms',
  privacy: '/legal/privacy',
  legalMentions: '/legal/mentions',
  cookies: '/legal/cookies',
  pricing: '/pricing',
  howItWorks: '/how-it-works',
  partners: '/partners',
  driversJoin: '/drivers',
  sitemap: '/sitemap',
  status: '/status',
} as const;

/** Routes agriculteur — backend à brancher */
export const FARMER_ROUTES = {
  dashboard: '/farmer/dashboard',
  products: '/farmer/products',
  productsNew: '/farmer/products/new',
  productEdit: '/farmer/products/:id/edit',
  stock: '/farmer/stock',
  stockEntry: '/farmer/stock/:productId/entry',
  stockExit: '/farmer/stock/:productId/exit',
  stockInventory: '/farmer/stock/inventory',
  stockHistory: '/farmer/stock/:productId/history',
  orders: '/farmer/orders',
  orderDetail: '/farmer/orders/:id',
  orderReject: '/farmer/orders/:id/reject',
  revenue: '/farmer/revenue',
  revenueWithdrawals: '/farmer/revenue/withdrawals',
  productsImport: '/farmer/products/import',
  subscription: '/farmer/subscription',
  profilePreview: '/farmer/profile',
  support: '/farmer/support',
  supportNew: '/farmer/support/new',
  analytics: '/farmer/analytics',
  messages: '/farmer/messages',
  notifications: '/farmer/notifications',
  settings: '/farmer/settings',
} as const;

/** Helpers pour navigation CRUD (pages dédiées, pas de modales) */
export const farmerProductEdit = (id: string) => `/farmer/products/${id}/edit`;
export const farmerStockEntry = (productId: string) => `/farmer/stock/${productId}/entry`;
export const farmerStockExit = (productId: string) => `/farmer/stock/${productId}/exit`;
export const farmerStockHistory = (productId: string) => `/farmer/stock/${productId}/history`;
export const farmerOrderDetail = (orderId: string) => `/farmer/orders/${orderId}`;
export const farmerOrderReject = (orderId: string) => `/farmer/orders/${orderId}/reject`;

export const RESTAURANT_ROUTES = {
  catalogue: '/restaurant/catalogue',
  product: '/restaurant/products/:id',
  checkout: '/restaurant/checkout',
  checkoutConfirmation: '/restaurant/checkout/confirmation',
  recurring: '/restaurant/recurring',
  supplierDetail: '/restaurant/suppliers/:id',
  support: '/restaurant/support',
  supportNew: '/restaurant/support/new',
  tracking: '/restaurant/tracking',
  orders: '/restaurant/orders',
  orderDetail: '/restaurant/orders/:id',
  favorites: '/restaurant/favorites',
  history: '/restaurant/history',
  suppliers: '/restaurant/suppliers',
  invoices: '/restaurant/invoices',
  messages: '/restaurant/messages',
  notifications: '/restaurant/notifications',
  settings: '/restaurant/settings',
} as const;

export const restaurantProduct = (id: string) => `/restaurant/products/${id}`;
export const restaurantOrderDetail = (reference: string) => `/restaurant/orders/${reference}`;
export const restaurantSupplierDetail = (farmerId: string) => `/restaurant/suppliers/${farmerId}`;
export const restaurantSupportTicket = (id: string) => `/restaurant/support/${id}`;
export const farmerSupportTicket = (id: string) => `/farmer/support/${id}`;

export const driverMissionDetail = (id: string) => `/driver/missions/${id}`;

export const DRIVER_ROUTES = {
  home: '/driver/home',
  missions: '/driver/missions',
  missionDetail: '/driver/missions/:id',
  revenue: '/driver/revenue',
  profile: '/driver/profile',
  messages: '/driver/messages',
  notifications: '/driver/notifications',
  settings: '/driver/settings',
} as const;

export const ADMIN_ROUTES = {
  dashboard: '/admin/dashboard',
  users: '/admin/users',
  usersFarmers: '/admin/users/farmers',
  usersRestaurants: '/admin/users/restaurants',
  usersDrivers: '/admin/users/drivers',
  userFarmerDetail: '/admin/users/farmers/:id',
  userRestaurantDetail: '/admin/users/restaurants/:id',
  userDriverDetail: '/admin/users/drivers/:id',
  orders: '/admin/orders',
  orderDetail: '/admin/orders/:id',
  deliveries: '/admin/deliveries',
  finances: '/admin/finances',
  analytics: '/admin/analytics',
  messages: '/admin/messages',
  notifications: '/admin/notifications',
  support: '/admin/support',
  supportTicket: '/admin/support/:id',
  disputes: '/admin/disputes',
  audit: '/admin/audit',
  settings: '/admin/settings',
} as const;

export const adminOrderDetail = (id: string) => `/admin/orders/${id}`;
export const adminFarmerDetail = (id: string) => `/admin/users/farmers/${id}`;
export const adminRestaurantDetail = (id: string) => `/admin/users/restaurants/${id}`;
export const adminDriverDetail = (id: string) => `/admin/users/drivers/${id}`;
export const adminSupportTicket = (id: string) => `/admin/support/${id}`;
