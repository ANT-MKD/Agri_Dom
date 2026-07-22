import { useMemo, useState } from 'react';
import { useRestaurantData } from '@/features/restaurant/context/useRestaurantData';
import { CATALOG_FARMERS } from '@/data/mock/restaurant';
import { formatFCFA } from '@/lib/format';
import { Select } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export default function HistoryPage() {
  const { orders } = useRestaurantData();
  const [farmerFilter, setFarmerFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const history = useMemo(() => {
    let list = orders.filter((o) => o.status === 'delivered' || o.status === 'cancelled');
    if (farmerFilter !== 'all') list = list.filter((o) => o.farmerId === farmerFilter);
    if (statusFilter !== 'all') list = list.filter((o) => o.status === statusFilter);
    return list.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [orders, farmerFilter, statusFilter]);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-primary">Historique</h1>

      <div className="flex flex-wrap gap-4">
        <div>
          <Label className="text-xs">Agriculteur</Label>
          <Select
            value={farmerFilter}
            onChange={(e) => setFarmerFilter(e.target.value)}
            className="mt-1 min-w-[180px]"
          >
            <option value="all">Tous</option>
            {CATALOG_FARMERS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label className="text-xs">Statut</Label>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="mt-1 min-w-[140px]"
          >
            <option value="all">Tous</option>
            <option value="delivered">Livrées</option>
            <option value="cancelled">Annulées</option>
          </Select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-subtle">
        <table className="w-full text-sm">
          <thead className="bg-surface text-left text-muted">
            <tr>
              <th className="p-3">Réf.</th>
              <th className="p-3">Date</th>
              <th className="p-3">Fournisseur</th>
              <th className="p-3">Montant</th>
              <th className="p-3">Statut</th>
            </tr>
          </thead>
          <tbody>
            {history.map((o) => (
              <tr key={o.id} className="border-t border-subtle">
                <td className="p-3 font-mono">{o.reference}</td>
                <td className="p-3">{new Date(o.createdAt).toLocaleDateString('fr-FR')}</td>
                <td className="p-3">{o.farmerName}</td>
                <td className="p-3 font-mono">{formatFCFA(o.total)}</td>
                <td className="p-3 capitalize">{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {history.length === 0 && (
          <p className="p-8 text-center text-muted">Aucun historique pour ces filtres.</p>
        )}
      </div>
    </div>
  );
}
