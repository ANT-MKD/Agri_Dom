import { useEffect, useMemo, useState } from 'react';
import { Pagination, paginate, totalPages } from '@/components/shared/Pagination';
import { Link } from 'react-router-dom';
import { Clock, LayoutGrid, List, Package2, Search, ShoppingBag } from 'lucide-react';
import { farmerOrderDetail } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { OrdersKanban } from '@/features/farmer/components/OrdersKanban';
import { OrderStatusBadge } from '@/features/farmer/components/StatusBadge';
import { formatFCFA, relativeTime } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { FarmerOrder, FarmerOrderStatus } from '@/types/farmer';

type Tab = 'all' | FarmerOrderStatus;
type ViewMode = 'kanban' | 'list';

const TABS: { id: Tab; label: string }[] = [
  { id: 'all', label: 'Toutes' },
  { id: 'pending', label: 'En attente' },
  { id: 'confirmed', label: 'Confirmées' },
  { id: 'ready', label: 'Prêtes' },
  { id: 'in_delivery', label: 'Livraison' },
  { id: 'delivered', label: 'Livrées' },
  { id: 'cancelled', label: 'Annulées' },
];

export default function OrdersPage() {
  const { orders, updateOrderStatus } = useFarmerData();
  const [tab, setTab] = useState<Tab>('all');
  const [query, setQuery] = useState('');
  const [view, setView] = useState<ViewMode>('kanban');
  const [page, setPage] = useState(1);

  const count = (status: Tab) =>
    status === 'all' ? orders.length : orders.filter((o) => o.status === status).length;

  useEffect(() => setPage(1), [tab, query]);

  const filtered = useMemo(
    () =>
      orders.filter((o) => {
        const q = query.trim().toLowerCase();
        const matchTab = tab === 'all' || o.status === tab;
        const matchQ =
          !q ||
          o.id.toLowerCase().includes(q) ||
          o.restaurantName.toLowerCase().includes(q);
        return matchTab && matchQ;
      }),
    [orders, tab, query],
  );

  const listPages = totalPages(filtered.length);
  const pagedList = paginate(filtered, page);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Commandes"
        subtitle={`${orders.length} commande(s) · glissez les cartes entre colonnes pour changer le statut`}
        actions={
          <div className="inline-flex rounded-xl border border-subtle bg-surface p-1">
            <button
              type="button"
              onClick={() => setView('kanban')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition',
                view === 'kanban' ? 'bg-background shadow-sm text-primary' : 'text-muted',
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Kanban
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition',
                view === 'list' ? 'bg-background shadow-sm text-primary' : 'text-muted',
              )}
            >
              <List className="h-3.5 w-3.5" />
              Liste
            </button>
          </div>
        }
      />

      <div className="card-surface flex flex-wrap items-center gap-3 p-3">
        <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)} className="space-y-0">
          <TabsList className="h-auto flex-wrap">
            {TABS.map((t) => (
              <TabsTrigger key={t.id} value={t.id}>
                {t.label} ({count(t.id)})
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="relative ml-auto min-w-[200px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Référence ou restaurant…"
            className="pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="Aucune commande"
          description="Aucune commande ne correspond à ce filtre."
        />
      ) : view === 'kanban' ? (
        <OrdersKanban orders={filtered} onStatusChange={updateOrderStatus} />
      ) : (
        <div className="card-surface divide-y divide-subtle overflow-hidden">
          {pagedList.map((order) => (
            <OrderListRow key={order.id} order={order} />
          ))}
          <Pagination page={page} totalPages={listPages} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
}

function OrderListRow({ order }: { order: FarmerOrder }) {
  return (
    <Link
      to={farmerOrderDetail(order.id)}
      className="flex items-center gap-4 p-4 transition hover:bg-elevated/50"
    >
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-sm font-bold text-emerald-600">
        {order.restaurantName.charAt(0)}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-primary">{order.restaurantName}</span>
          <span className="text-xs text-muted">· {order.id}</span>
        </div>
        <p className="mt-0.5 truncate text-xs text-muted">
          {order.lines.map((line, i) => (
            <span key={i}>
              {i > 0 ? ' · ' : ''}
              {line.productName} ×{line.quantity}
            </span>
          ))}
        </p>
      </div>
      <div className="hidden items-center gap-1 text-xs text-muted sm:flex">
        <Clock className="h-3 w-3" />
        {relativeTime(order.createdAt)}
      </div>
      <OrderStatusBadge status={order.status} />
      <span className="hidden font-bold text-sm text-accent md:block">
        {formatFCFA(order.totalAmount)}
      </span>
      <Package2 className="h-4 w-4 shrink-0 text-muted" />
    </Link>
  );
}
