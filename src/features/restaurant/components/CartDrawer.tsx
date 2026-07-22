import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import { useRestaurantData } from '../context/useRestaurantData';
import { formatFCFA } from '@/lib/format';
import { PromoCodeField } from '@/features/restaurant/components/PromoCodeField';
import { Button } from '@/components/ui/button';

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cartLines,
    cartSubtotal,
    deliveryFee,
    commission,
    promoCode,
    promoDiscount,
    cartTotal,
    setPromo,
    updateCartQuantity,
    removeFromCart,
  } = useRestaurantData();

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50"
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-base shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-subtle p-4">
              <h2 className="font-display text-lg font-bold text-primary">
                Mon panier ({cartLines.length} article{cartLines.length > 1 ? 's' : ''})
              </h2>
              <button type="button" onClick={() => setCartOpen(false)} aria-label="Fermer">
                <X className="h-5 w-5 text-muted" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {cartLines.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <ShoppingBag className="mb-4 h-12 w-12 text-muted" />
                  <p className="text-secondary">Votre panier est vide</p>
                  <Button className="mt-4" variant="outline" onClick={() => setCartOpen(false)}>
                    Parcourir le catalogue
                  </Button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cartLines.map(({ product, quantityKg, lineTotal }) => (
                    <li key={product.id} className="flex gap-3 border-b border-subtle pb-4">
                      <img
                        src={product.imageUrl}
                        alt=""
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-primary">{product.name}</p>
                        <p className="text-xs text-muted">{product.farmerName}</p>
                        <p className="mt-1 font-mono text-xs text-secondary">
                          {formatFCFA(product.pricePerKg)} / {product.unit}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-lg border border-subtle bg-surface px-1">
                            <button
                              type="button"
                              className="p-1"
                              onClick={() =>
                                updateCartQuantity(product.id, quantityKg - (product.minOrderKg || 1))
                              }
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[2rem] text-center font-mono text-sm">{quantityKg}</span>
                            <button
                              type="button"
                              className="p-1"
                              onClick={() =>
                                updateCartQuantity(product.id, quantityKg + (product.minOrderKg || 1))
                              }
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm font-semibold text-primary">
                              {formatFCFA(lineTotal)}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              className="text-muted hover:text-red-500"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartLines.length > 0 && (
              <div className="border-t border-subtle p-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-secondary">
                    <span>Sous-total</span>
                    <span className="font-mono">{formatFCFA(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-secondary">
                    <span>Frais de livraison</span>
                    <span className="font-mono">
                      {deliveryFee === 0 ? 'Gratuit' : formatFCFA(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-secondary">
                    <span>Commission service (10%)</span>
                    <span className="font-mono">{formatFCFA(commission)}</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span>Promo</span>
                      <span className="font-mono">−{formatFCFA(promoDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-subtle pt-2 font-semibold text-primary">
                    <span>Total</span>
                    <span className="font-mono text-emerald-600">{formatFCFA(cartTotal)}</span>
                  </div>
                </div>
                <PromoCodeField
                  className="mt-3"
                  subtotal={cartSubtotal}
                  deliveryFee={deliveryFee}
                  appliedCode={promoCode}
                  discount={promoDiscount}
                  onApply={setPromo}
                />
                <Button className="mt-3 w-full" asChild onClick={() => setCartOpen(false)}>
                  <Link to={RESTAURANT_ROUTES.checkout}>Passer la commande →</Link>
                </Button>
                <p className="mt-2 text-center text-xs text-muted">
                  Wave · Orange Money · Free Money · Espèces
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
