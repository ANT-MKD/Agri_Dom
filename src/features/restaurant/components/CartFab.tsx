import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useRestaurantData } from '../context/useRestaurantData';
import { formatFCFA } from '@/lib/format';

/** FAB panier — mobile uniquement */
export function CartFab() {
  const { cartItemCount, cartTotal, setCartOpen } = useRestaurantData();

  return (
    <AnimatePresence>
      {cartItemCount > 0 && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          onClick={() => setCartOpen(true)}
          className="fixed right-4 bottom-20 z-40 flex items-center gap-3 rounded-2xl bg-emerald-600 px-5 py-3.5 text-white shadow-[0_8px_32px_rgba(5,150,105,0.45)] lg:hidden"
          aria-label="Ouvrir le panier"
        >
          <span className="relative">
            <ShoppingBag className="h-5 w-5" />
            <motion.span
              key={cartItemCount}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-emerald-700"
            >
              {cartItemCount}
            </motion.span>
          </span>
          <span className="text-left">
            <span className="block text-[10px] font-medium text-emerald-100">Voir le panier</span>
            <span className="font-mono text-sm font-bold">{formatFCFA(cartTotal)}</span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
