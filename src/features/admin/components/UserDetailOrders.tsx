import { Link } from 'react-router-dom';
import { adminOrderDetail } from '@/app/routes/paths';
import { OrderStatusBadge } from '@/features/admin/components/OrderStatusBadge';
import type { AdminPlatformOrder } from '@/types/admin';
import { formatFCFA, relativeTime } from '@/lib/format';

interface UserDetailOrdersProps {
  orders: AdminPlatformOrder[];
}

export function UserDetailOrders({ orders }: UserDetailOrdersProps) {
  return (
    <div className="card-surface overflow-x-auto">
      <div className="border-b border-subtle p-4">
        <h3 className="font-semibold text-primary">Commandes liées ({orders.length})</h3>
      </div>
      {orders.length === 0 ? (
        <p className="p-4 text-sm text-muted">Aucune commande enregistrée</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-subtle text-left text-xs text-muted">
              <th className="px-4 py-2">Référence</th>
              <th className="px-4 py-2">Statut</th>
              <th className="px-4 py-2 text-right">Montant</th>
              <th className="px-4 py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-subtle">
                <td className="px-4 py-3">
                  <Link
                    to={adminOrderDetail(o.id)}
                    className="font-mono text-violet-600 hover:underline"
                  >
                    {o.reference}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <OrderStatusBadge status={o.status} />
                </td>
                <td className="px-4 py-3 text-right font-mono">{formatFCFA(o.total)}</td>
                <td className="px-4 py-3 text-xs text-muted">{relativeTime(o.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
