import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { INITIAL_RESTAURANT_ORDERS } from '@/data/mock/restaurant';
import { COMMISSION_RATE, DEFAULT_DELIVERY_FEE } from '@/data/mock/restaurant';
import {
  deductStockForOrder,
  loadPlatformCatalog,
  subscribeCatalog,
} from '@/lib/platform-catalog';
import {
  createPlatformOrderFromRestaurant,
  cancelOrder as cancelOrderBridge,
  loadRestaurantOrders,
  saveRestaurantOrders,
  subscribeOrders,
  syncRestaurantOrdersFromPlatform,
} from '@/lib/order-bridge';
import { pushNotification } from '@/lib/notifications/store';
import type { CartLine, CatalogProduct, RestaurantOrder } from '@/types/restaurant';
import {
  RestaurantDataContext,
  type PlaceOrderInput,
  type RestaurantDataContextValue,
} from './restaurant-context';

const CART_KEY = 'diambar-restaurant-cart';
const FAV_KEY = 'diambar-restaurant-favorites';

/** Anciens ids catalogue seed → ids produits agriculteur */
const LEGACY_PRODUCT_IDS: Record<string, string> = {
  p1: 'fp1',
  p2: 'fp2',
  p3: 'fp3',
  p4: 'fp4',
};

function resolveProductId(id: string): string {
  return LEGACY_PRODUCT_IDS[id] ?? id;
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function groupCartByFarmer(
  lines: { product: CatalogProduct; quantityKg: number; lineTotal: number }[],
): Map<string, typeof lines> {
  const groups = new Map<string, typeof lines>();
  for (const line of lines) {
    const fid = line.product.farmerId;
    const arr = groups.get(fid) ?? [];
    arr.push(line);
    groups.set(fid, arr);
  }
  return groups;
}

export function RestaurantDataProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => loadJson(CART_KEY, []));
  const [products, setProducts] = useState<CatalogProduct[]>(() => loadPlatformCatalog());
  const [favorites, setFavorites] = useState<string[]>(() =>
    loadJson(FAV_KEY, ['fp1', 'fp3']).map(resolveProductId),
  );
  const [orders, setOrders] = useState<RestaurantOrder[]>(() => {
    const stored = loadRestaurantOrders();
    const base = stored.length > 0 ? stored : INITIAL_RESTAURANT_ORDERS;
    return syncRestaurantOrdersFromPlatform(base);
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [activeOrderId, setActiveOrderId] = useState<string | null>('ro1');
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [promoDiscount, setPromoDiscount] = useState(0);

  const refreshOrders = useCallback(() => {
    setOrders((prev) => syncRestaurantOrdersFromPlatform(prev));
  }, []);

  const refreshCatalog = useCallback(() => {
    setProducts(loadPlatformCatalog());
  }, []);

  useEffect(() => {
    const stored = loadRestaurantOrders();
    if (stored.length === 0) {
      saveRestaurantOrders(INITIAL_RESTAURANT_ORDERS, true);
    }
    const unsubOrders = subscribeOrders(refreshOrders);
    const unsubCatalog = subscribeCatalog(refreshCatalog);
    return () => {
      unsubOrders();
      unsubCatalog();
    };
  }, [refreshOrders, refreshCatalog]);

  useEffect(() => {
    saveRestaurantOrders(orders, true);
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const getProduct = useCallback(
    (id: string) => products.find((p) => p.id === id || p.id === resolveProductId(id)),
    [products],
  );

  const cartLines = useMemo(() => {
    return cart
      .map((line) => {
        const product = getProduct(line.productId);
        if (!product) return null;
        return {
          product,
          quantityKg: line.quantityKg,
          lineTotal: product.pricePerKg * line.quantityKg,
        };
      })
      .filter(Boolean) as { product: CatalogProduct; quantityKg: number; lineTotal: number }[];
  }, [cart, getProduct]);

  const cartSubtotal = useMemo(() => cartLines.reduce((s, l) => s + l.lineTotal, 0), [cartLines]);
  const deliveryFee = cartSubtotal > 50_000 ? 0 : DEFAULT_DELIVERY_FEE;
  const commission = Math.round(cartSubtotal * COMMISSION_RATE);
  const cartTotal = Math.max(0, cartSubtotal + deliveryFee + commission - promoDiscount);

  const setPromo = useCallback((code: string | null, discount: number) => {
    setPromoCode(code);
    setPromoDiscount(discount);
  }, []);
  const cartItemCount = cart.length;

  const activeOrdersCount = orders.filter(
    (o) =>
      o.status === 'pending' ||
      o.status === 'confirmed' ||
      o.status === 'preparing' ||
      o.status === 'in_delivery',
  ).length;

  const isFavorite = useCallback((productId: string) => favorites.includes(productId), [favorites]);

  const toggleFavorite = useCallback((productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  }, []);

  const addToCart = useCallback(
    (productId: string, quantityKg?: number) => {
      const product = getProduct(productId);
      if (!product) return;
      const qty = quantityKg ?? product.minOrderKg;
      setCart((prev) => {
        const existing = prev.find((l) => l.productId === productId);
        if (existing) {
          return prev.map((l) =>
            l.productId === productId ? { ...l, quantityKg: l.quantityKg + qty } : l,
          );
        }
        return [...prev, { productId, quantityKg: qty }];
      });
      setCartOpen(true);
    },
    [getProduct],
  );

  const updateCartQuantity = useCallback(
    (productId: string, quantityKg: number) => {
      if (quantityKg <= 0) {
        setCart((prev) => prev.filter((l) => l.productId !== productId));
        return;
      }
      setCart((prev) => prev.map((l) => (l.productId === productId ? { ...l, quantityKg } : l)));
    },
    [],
  );

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((l) => l.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
    setPromoDiscount(0);
  }, []);

  const getOrderByReference = useCallback(
    (reference: string) => orders.find((o) => o.reference === reference || o.id === reference),
    [orders],
  );

  const cancelOrder = useCallback(
    (reference: string) => {
      cancelOrderBridge(reference, 'restaurant');
      setOrders((prev) =>
        prev.map((o) =>
          o.reference === reference || o.id === reference
            ? { ...o, status: 'cancelled' as const }
            : o,
        ),
      );
    },
    [],
  );

  const placeOrder = useCallback(
    (input: PlaceOrderInput): RestaurantOrder => {
      for (const line of cartLines) {
        if (!line.product.availableNow || line.quantityKg > line.product.stockKg) {
          throw new Error(
            `Stock insuffisant pour ${line.product.name} (${line.product.stockKg} kg disponibles)`,
          );
        }
      }

      const groups = groupCartByFarmer(cartLines);
      const created: RestaurantOrder[] = [];
      let refBase = 2850 + orders.length;

      groups.forEach((lines) => {
        refBase += 1;
        const reference = `CMD-${refBase}`;
        const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
        const fee = subtotal > 50_000 ? 0 : DEFAULT_DELIVERY_FEE;
        const comm = Math.round(subtotal * COMMISSION_RATE);
        const total = subtotal + fee + comm;
        const farmerId = lines[0].product.farmerId;
        const farmerName = lines[0].product.farmerName;

        const newOrder: RestaurantOrder = {
          id: `ro-${Date.now()}-${farmerId}`,
          reference,
          status: 'pending',
          createdAt: new Date().toISOString(),
          items: lines.map((l) => ({
            productId: l.product.id,
            name: l.product.name,
            farmerName: l.product.farmerName,
            quantityKg: l.quantityKg,
            unitPrice: l.product.pricePerKg,
            imageUrl: l.product.imageUrl,
          })),
          subtotal,
          deliveryFee: fee,
          commission: comm,
          total,
          farmerId,
          farmerName,
          deliveryAddress: input.deliveryAddress,
          deliverySlot: input.deliverySlot,
          note: input.note,
          paymentMethod: input.paymentMethod,
          deliveryMode: input.deliveryMode,
          timeline: [
            {
              label: 'Commande envoyée',
              time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
              done: true,
            },
            { label: 'Confirmation agriculteur', done: false, current: true },
            { label: 'Préparation', done: false },
            { label: 'Livraison', done: false },
            { label: 'Livrée', done: false },
          ],
        };

        createPlatformOrderFromRestaurant(newOrder);
        created.push(newOrder);
      });

      pushNotification('restaurant', {
        type: 'order',
        title: created.length > 1 ? `${created.length} commandes créées` : 'Commande confirmée',
        body: created.map((o) => o.reference).join(', '),
        at: new Date().toISOString(),
        href: '/restaurant/orders',
      });

      deductStockForOrder(
        cartLines.map((l) => ({ productId: l.product.id, quantityKg: l.quantityKg })),
      );
      refreshCatalog();

      setOrders((prev) => [...created, ...prev]);
      const first = created[0];
      setActiveOrderId(first.id);
      clearCart();
      return first;
    },
    [cartLines, orders.length, clearCart, refreshCatalog],
  );

  const value = useMemo<RestaurantDataContextValue>(
    () => ({
      products,
      orders,
      favorites,
      cart,
      cartOpen,
      setCartOpen,
      getProduct,
      isFavorite,
      toggleFavorite,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      cartLines,
      cartSubtotal,
      deliveryFee,
      commission,
      promoCode,
      promoDiscount,
      cartTotal,
      cartItemCount,
      setPromo,
      placeOrder,
      cancelOrder,
      getOrderByReference,
      activeOrderId,
      setActiveOrderId,
      activeOrdersCount,
    }),
    [
      products,
      orders,
      favorites,
      cart,
      cartOpen,
      getProduct,
      isFavorite,
      toggleFavorite,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      cartLines,
      cartSubtotal,
      deliveryFee,
      commission,
      promoCode,
      promoDiscount,
      cartTotal,
      cartItemCount,
      setPromo,
      placeOrder,
      cancelOrder,
      getOrderByReference,
      activeOrderId,
      activeOrdersCount,
    ],
  );

  return (
    <RestaurantDataContext.Provider value={value}>{children}</RestaurantDataContext.Provider>
  );
}
