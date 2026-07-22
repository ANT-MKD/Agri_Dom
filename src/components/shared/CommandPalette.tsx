import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { cn } from '@/lib/utils';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const { products, orders } = useFarmerData();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { products: products.slice(0, 5), orders: orders.slice(0, 5) };
    return {
      products: products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 6),
      orders: orders
        .filter(
          (o) =>
            o.id.toLowerCase().includes(q) ||
            o.restaurantName.toLowerCase().includes(q),
        )
        .slice(0, 6),
    };
  }, [query, products, orders]);

  if (!open) return null;

  const go = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 p-4 pt-[15vh]">
      <button type="button" className="absolute inset-0" aria-label="Fermer" onClick={onClose} />
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-subtle bg-base shadow-2xl">
        <div className="flex items-center gap-2 border-b border-subtle px-4 py-3">
          <Search className="h-4 w-4 text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Produits, commandes, routes…"
            className="flex-1 bg-transparent text-sm outline-none"
          />
          <kbd className="rounded bg-elevated px-1.5 text-[10px] text-muted">Esc</kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          <p className="px-2 py-1 text-[10px] font-semibold uppercase text-muted">Raccourcis</p>
          {[
            { label: 'Tableau de bord', path: FARMER_ROUTES.dashboard },
            { label: 'Commandes', path: FARMER_ROUTES.orders },
            { label: 'Stock', path: FARMER_ROUTES.stock },
            { label: 'Messages', path: FARMER_ROUTES.messages },
          ].map((item) => (
            <button
              key={item.path}
              type="button"
              className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-elevated"
              onClick={() => go(item.path)}
            >
              {item.label}
            </button>
          ))}
          {results.products.length > 0 && (
            <>
              <p className="mt-2 px-2 py-1 text-[10px] font-semibold uppercase text-muted">Produits</p>
              {results.products.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={cn('w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-elevated')}
                  onClick={() => go(FARMER_ROUTES.products)}
                >
                  {p.name}
                </button>
              ))}
            </>
          )}
          {results.orders.length > 0 && (
            <>
              <p className="mt-2 px-2 py-1 text-[10px] font-semibold uppercase text-muted">Commandes</p>
              {results.orders.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-elevated"
                  onClick={() => go(`/farmer/orders/${o.id}`)}
                >
                  {o.id} — {o.restaurantName}
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
