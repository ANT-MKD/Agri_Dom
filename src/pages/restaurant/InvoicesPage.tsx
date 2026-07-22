import { FileSpreadsheet } from 'lucide-react';
import { RESTAURANT_INVOICES, MONTHLY_SPENDING } from '@/data/mock/restaurant';
import { useRestaurantData } from '@/features/restaurant/context/useRestaurantData';
import { InvoicePdfButtonLazy as InvoicePdfButton } from '@/features/invoices/InvoicePdfButtonLazy';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { ModernChartLazy as ModernChart } from '@/components/charts/ModernChartLazy';
import { cn } from '@/lib/utils';

export default function InvoicesPage() {
  const { orders } = useRestaurantData();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="section-label">Comptabilité</p>
          <h1 className="font-display text-2xl font-bold text-primary">Factures</h1>
        </div>
        <Button variant="outline">
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          Exporter toutes (Excel)
        </Button>
      </div>

      <div className="card-surface p-6">
        <ModernChart
          title="Dépenses mensuelles"
          data={MONTHLY_SPENDING}
          xKey="month"
          series={[{ dataKey: 'amount', name: 'Montant (FCFA)', color: '#059669' }]}
          defaultType="bar"
          allowedTypes={['bar', 'area', 'line']}
          height={220}
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-subtle">
        <table className="w-full text-sm">
          <thead className="bg-surface text-left text-muted">
            <tr>
              <th className="p-3">N° facture</th>
              <th className="p-3">Date</th>
              <th className="p-3">Échéance</th>
              <th className="p-3">Commande</th>
              <th className="p-3">Montant TTC</th>
              <th className="p-3">Statut</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {RESTAURANT_INVOICES.map((inv) => {
              const order = orders.find((o) => o.reference === inv.orderReference);
              return (
                <tr key={inv.id} className="border-t border-subtle">
                  <td className="p-3 font-mono">{inv.number}</td>
                  <td className="p-3">{new Date(inv.date).toLocaleDateString('fr-FR')}</td>
                  <td className="p-3 text-muted">
                    {inv.dueDate
                      ? new Date(inv.dueDate).toLocaleDateString('fr-FR')
                      : '—'}
                  </td>
                  <td className="p-3">{inv.orderReference}</td>
                  <td className="p-3 font-mono">{formatFCFA(inv.amount)}</td>
                  <td className="p-3">
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-xs font-medium',
                        inv.status === 'paid'
                          ? 'bg-emerald-600/15 text-emerald-600'
                          : 'bg-amber-500/15 text-amber-600',
                      )}
                    >
                      {inv.status === 'paid' ? 'Payé' : 'En attente'}
                    </span>
                  </td>
                  <td className="p-3">
                    <InvoicePdfButton invoice={inv} order={order} label="Télécharger PDF" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
