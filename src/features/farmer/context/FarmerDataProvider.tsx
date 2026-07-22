import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  INITIAL_FARMER_ORDERS,
  INITIAL_FARMER_PRODUCTS,
  INITIAL_STOCK_MOVEMENTS,
} from '@/data/mock/farmer';
import { CATALOG_CHANNEL } from '@/lib/platform-catalog';
import { updateOrderStatusOnPlatform } from '@/lib/order-bridge';
import { pushNotification } from '@/lib/notifications/store';
import { loadPlatformOrders, savePlatformOrders } from '@/lib/platform-orders';
import { subscribeOrders } from '@/lib/order-bridge';
import type {
  FarmerOrder,
  FarmerOrderStatus,
  FarmerProduct,
  ProductFormValues,
  StockMovement,
} from '@/types/farmer';
import { computeProductStatus, generateSku } from '../utils/product';

const PRODUCTS_KEY = 'diambar-farmer-products';
const MOVEMENTS_KEY = 'diambar-farmer-movements';

interface FarmerDataContextValue {
  products: FarmerProduct[];
  orders: FarmerOrder[];
  movements: StockMovement[];
  pendingOrdersCount: number;
  getProduct: (id: string) => FarmerProduct | undefined;
  addProduct: (data: ProductFormValues, asDraft?: boolean) => FarmerProduct;
  updateProduct: (id: string, data: Partial<ProductFormValues>) => void;
  deleteProduct: (id: string) => void;
  toggleProductActive: (id: string) => void;
  addStockEntry: (productId: string, qty: number, reference?: string, note?: string) => void;
  addStockExit: (productId: string, qty: number, reason: string) => void;
  updateOrderStatus: (orderId: string, status: FarmerOrderStatus) => void;
}

const FarmerDataContext = createContext<FarmerDataContextValue | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function FarmerDataProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<FarmerProduct[]>(() =>
    load(PRODUCTS_KEY, INITIAL_FARMER_PRODUCTS),
  );
  const [orders, setOrders] = useState<FarmerOrder[]>(() => loadPlatformOrders());
  const [movements, setMovements] = useState<StockMovement[]>(() =>
    load(MOVEMENTS_KEY, INITIAL_STOCK_MOVEMENTS),
  );

  const refreshOrders = useCallback(() => {
    setOrders(loadPlatformOrders());
  }, []);

  useEffect(() => {
    const platform = loadPlatformOrders();
    if (platform.length === 0) {
      savePlatformOrders(INITIAL_FARMER_ORDERS, true);
      setOrders(INITIAL_FARMER_ORDERS);
    }
    return subscribeOrders(refreshOrders);
  }, [refreshOrders]);

  useEffect(() => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    window.dispatchEvent(new CustomEvent(CATALOG_CHANNEL));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(MOVEMENTS_KEY, JSON.stringify(movements));
  }, [movements]);

  const pendingOrdersCount = useMemo(
    () => orders.filter((o) => o.status === 'pending').length,
    [orders],
  );

  const getProduct = useCallback((id: string) => products.find((p) => p.id === id), [products]);

  const recordMovement = useCallback((m: Omit<StockMovement, 'id' | 'createdAt'>) => {
    setMovements((prev) => [
      { ...m, id: `sm-${Date.now()}`, createdAt: new Date().toISOString() },
      ...prev,
    ]);
  }, []);

  const addProduct = useCallback((data: ProductFormValues, asDraft = false) => {
    const status = asDraft
      ? 'draft'
      : computeProductStatus(data.stockKg, data.minStockKg, 'active');
    const product: FarmerProduct = {
      id: `fp-${Date.now()}`,
      name: data.name,
      category: data.category,
      description: data.description,
      sku: data.sku || generateSku(data.name),
      barcode: data.barcode,
      unit: data.unit,
      pricePerKg: data.pricePerKg,
      minPrice: data.minPrice,
      stockKg: data.stockKg,
      minStockKg: data.minStockKg,
      minOrderKg: data.minOrderKg,
      availableFrom: data.availableFrom,
      pickupLocation: data.pickupLocation,
      imageUrl: data.imageUrl,
      status,
      visibleInCatalog: data.visibleInCatalog,
      allowRecurring: data.allowRecurring,
      organicCertified: data.organicCertified,
      internalNotes: data.internalNotes,
      ordersThisMonth: 0,
      updatedAt: new Date().toISOString(),
    };
    setProducts((prev) => [product, ...prev]);
    return product;
  }, []);

  const updateProduct = useCallback((id: string, data: Partial<ProductFormValues>) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const stockKg = data.stockKg ?? p.stockKg;
        const minStockKg = data.minStockKg ?? p.minStockKg;
        return {
          ...p,
          ...data,
          stockKg,
          minStockKg,
          status: data.status ?? computeProductStatus(stockKg, minStockKg, p.status),
          updatedAt: new Date().toISOString(),
        };
      }),
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const toggleProductActive = useCallback((id: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextStatus = p.status === 'inactive' ? 'active' : 'inactive';
        return {
          ...p,
          status: computeProductStatus(p.stockKg, p.minStockKg, nextStatus),
          updatedAt: new Date().toISOString(),
        };
      }),
    );
  }, []);

  const addStockEntry = useCallback(
    (productId: string, qty: number, reference?: string, note?: string) => {
      const product = products.find((p) => p.id === productId);
      if (!product || qty <= 0) return;
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id !== productId) return p;
          const stockKg = p.stockKg + qty;
          return {
            ...p,
            stockKg,
            status: computeProductStatus(stockKg, p.minStockKg, p.status),
            updatedAt: new Date().toISOString(),
          };
        }),
      );
      recordMovement({
        productId,
        productName: product.name,
        type: 'entry',
        quantity: qty,
        reference: reference || note,
        operator: 'Mamadou Diallo',
      });
    },
    [products, recordMovement],
  );

  const addStockExit = useCallback(
    (productId: string, qty: number, reason: string) => {
      const product = products.find((p) => p.id === productId);
      if (!product || qty <= 0) return;
      let newStock = 0;
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id !== productId) return p;
          const stockKg = Math.max(0, p.stockKg - qty);
          newStock = stockKg;
          const status = computeProductStatus(stockKg, p.minStockKg, p.status);
          return { ...p, stockKg, status, updatedAt: new Date().toISOString() };
        }),
      );
      recordMovement({
        productId,
        productName: product.name,
        type: 'exit',
        quantity: qty,
        reason,
        operator: 'Mamadou Diallo',
      });
      if (newStock <= product.minStockKg) {
        pushNotification('farmer', {
          type: 'stock',
          title: 'Alerte stock faible',
          body: `${product.name} — ${newStock} kg restants (seuil : ${product.minStockKg} kg)`,
          at: new Date().toISOString(),
          href: '/farmer/stock',
        });
      }
    },
    [products, recordMovement],
  );

  const updateOrderStatus = useCallback((orderId: string, status: FarmerOrderStatus) => {
    updateOrderStatusOnPlatform(orderId, status);
    refreshOrders();
  }, [refreshOrders]);

  const value = useMemo(
    () => ({
      products,
      orders,
      movements,
      pendingOrdersCount,
      getProduct,
      addProduct,
      updateProduct,
      deleteProduct,
      toggleProductActive,
      addStockEntry,
      addStockExit,
      updateOrderStatus,
    }),
    [
      products,
      orders,
      movements,
      pendingOrdersCount,
      getProduct,
      addProduct,
      updateProduct,
      deleteProduct,
      toggleProductActive,
      addStockEntry,
      addStockExit,
      updateOrderStatus,
    ],
  );

  return <FarmerDataContext.Provider value={value}>{children}</FarmerDataContext.Provider>;
}

export function useFarmerData() {
  const ctx = useContext(FarmerDataContext);
  if (!ctx) throw new Error('useFarmerData must be used within FarmerDataProvider');
  return ctx;
}
