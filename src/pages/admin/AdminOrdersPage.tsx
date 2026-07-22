import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { adminOrderDetail } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { Pagination, paginate, totalPages } from '@/components/shared/Pagination';
import { OrderStatusBadge } from '@/features/admin/components/OrderStatusBadge';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import { formatFCFA, relativeTime } from '@/lib/format';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { AdminOrderStatus } from '@/types/admin';

type FilterTab = 'all' | AdminOrderStatus;

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useAdminData();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<FilterTab>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders
      .filter((o) => tab === 'all' || o.status === tab)
      .filter(
        (o) =>
          !q ||
          o.reference.toLowerCase().includes(q) ||
          o.restaurantName.toLowerCase().includes(q) ||
          o.farmerName.toLowerCase().includes(q),
      );
  }, [orders, query, tab]);

  const count = (s: FilterTab) =>
    s === 'all' ? orders.length : orders.filter((o) => o.status === s).length;

  const pages = totalPages(filtered.length);
  const paged = paginate(filtered, page);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Commandes plateforme"
        subtitle="Supervision de toutes les transactions"
      />

      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-[200px] flex-1 max-w-md">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input
            className="pl-9"
            placeholder="Référence, restaurant, agriculteur…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as FilterTab)} accent="violet">
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="all">Toutes ({count('all')})</TabsTrigger>
          <TabsTrigger value="pending">En attente ({count('pending')})</TabsTrigger>
          <TabsTrigger value="in_delivery">En livraison ({count('in_delivery')})</TabsTrigger>
          <TabsTrigger value="delivered">Livrées ({count('delivered')})</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="card-surface overflow-x-auto">
        <table className="w-full min-w-[800px] text-sm">
          <thead>
            <tr className="border-b border-subtle text-left text-xs uppercase text-muted">
              <th className="px-4 py-3">Référence</th>
              <th className="px-4 py-3">Restaurant</th>
              <th className="px-4 py-3">Agriculteur</th>
              <th className="px-4 py-3">Livreur</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {paged.map((o) => (
              <tr key={o.id} className="border-b border-subtle">
                <td className="px-4 py-3">
                  <Link
                    to={adminOrderDetail(o.id)}
                    className="font-mono text-xs font-semibold text-violet-600 hover:underline"
                  >
                    {o.reference}
                  </Link>
                  <p className="text-[10px] text-muted">{relativeTime(o.createdAt)}</p>
                </td>
                <td className="px-4 py-3">{o.restaurantName}</td>
                <td className="px-4 py-3">{o.farmerName}</td>
                <td className="px-4 py-3 text-muted">{o.driverName ?? '—'}</td>
                <td className="px-4 py-3">
                  <OrderStatusBadge status={o.status} />
                </td>
                <td className="px-4 py-3 text-right font-semibold">{formatFCFA(o.total)}</td>
                <td className="px-4 py-3">
                  <Select
                    className="h-9 min-w-[140px] text-xs"
                    value={o.status}
                    onChange={(e) =>
                      updateOrderStatus(o.id, e.target.value as AdminOrderStatus)
                    }
                  >
                    <option value="pending">En attente</option>
                    <option value="confirmed">Confirmée</option>
                    <option value="ready">Prête</option>
                    <option value="in_delivery">En livraison</option>
                    <option value="delivered">Livrée</option>
                    <option value="cancelled">Annulée</option>
                  </Select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination page={page} totalPages={pages} onPageChange={setPage} />
      </div>
    </div>
  );
}
