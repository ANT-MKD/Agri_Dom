import { createContext } from 'react';
import type {
  CartLine,
  CatalogProduct,
  DeliveryMode,
  PaymentMethod,
  RestaurantOrder,
} from '@/types/restaurant';

export interface PlaceOrderInput {
  deliveryAddress: string;
  deliverySlot: string;
  note: string;
  paymentMethod: PaymentMethod;
  deliveryMode: DeliveryMode;
  promoCode?: string;
}

export interface RestaurantDataContextValue {
  products: CatalogProduct[];
  orders: RestaurantOrder[];
  favorites: string[];
  cart: CartLine[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  getProduct: (id: string) => CatalogProduct | undefined;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => void;
  addToCart: (productId: string, quantityKg?: number) => void;
  updateCartQuantity: (productId: string, quantityKg: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartLines: { product: CatalogProduct; quantityKg: number; lineTotal: number }[];
  cartSubtotal: number;
  deliveryFee: number;
  commission: number;
  promoCode: string | null;
  promoDiscount: number;
  cartTotal: number;
  cartItemCount: number;
  setPromo: (code: string | null, discount: number) => void;
  placeOrder: (input: PlaceOrderInput) => RestaurantOrder;
  cancelOrder: (reference: string) => void;
  getOrderByReference: (reference: string) => RestaurantOrder | undefined;
  activeOrderId: string | null;
  setActiveOrderId: (id: string | null) => void;
  activeOrdersCount: number;
}

export const RestaurantDataContext = createContext<RestaurantDataContextValue | null>(null);
