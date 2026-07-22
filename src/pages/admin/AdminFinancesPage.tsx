import { Link } from 'react-router-dom';
import { Download, TrendingUp, Wallet } from 'lucide-react';
import { adminDriverDetail, adminOrderDetail } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { ModernChartLazy as ModernChart } from '@/components/charts/ModernChartLazy';
import { KpiCard } from '@/features/farmer/components/KpiCard';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import { ADMIN_GMV_CHART, ADMIN_PLATFORM_STATS } from '@/data/mock/admin';
import { downloadCsv } from '@/lib/export-csv';
import { formatFCFA } from '@/lib/format';
import { useToast } from '@/app/providers/useToast';
import { Button } from '@/components/ui/button';

export default function AdminFinancesPage() {
  const { orders, drivers } = useAdminData();
  const { success } = useToast();

  const totalGmv = orders.reduce((a, o) => a + o.total, 0);
  const totalCommission = orders.reduce((a, o) => a + o.commission, 0);
  const delivered = orders.filter((o) => o.status === 'delivered');

  const exportCsv = () => {
    downloadCsv('finances-diambar.csv', [
      ['Référence', 'Restaurant', 'Total', 'Commission', 'Statut'],
      ...orders.map((o) => [
        o.reference,
        o.restaurantName,
        o.total,
        o.commission,
        o.status,
      ]),
    ]);
    success('Export CSV téléchargé');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Finances"
        subtitle="GMV, commissions et flux de paiement"
        actions={
          <Button variant="outline" className="gap-2" onClick={exportCsv}>
            <Download className="h-4 w-4" />
            Exporter
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="GMV plateforme (mock)"
          value={formatFCFA(ADMIN_PLATFORM_STATS.gmvMonth)}
          subValue={`+${ADMIN_PLATFORM_STATS.gmvTrend}%`}
          icon={TrendingUp}
          iconClassName="text-violet-500"
        />
        <KpiCard
          label="Commissions du mois"
          value={formatFCFA(ADMIN_PLATFORM_STATS.commissionMonth)}
          icon={Wallet}
          iconClassName="text-emerald-500"
        />
        <KpiCard
          label="Commandes livrées"
          value={String(delivered.length)}
          subValue={`sur ${orders.length} total`}
          icon={Wallet}
        />
        <KpiCard
          label="Panier moyen"
          value={formatFCFA(orders.length ? Math.round(totalGmv / orders.length) : 0)}
          icon={TrendingUp}
          iconClassName="text-amber-500"
        />
      </div>

      <div className="card-surface p-6">
        <h3 className="font-semibold text-primary">Évolution GMV — 7 jours</h3>
        <div className="mt-4">
          <ModernChart
            data={ADMIN_GMV_CHART as unknown as Record<string, string | number>[]}
            xKey="day"
            series={[
              { dataKey: 'gmv', name: 'GMV', color: '#7c3aed' },
              { dataKey: 'orders', name: 'Commandes', color: '#10b981' },
            ]}
            defaultType="bar"
            allowedTypes={['bar', 'area', 'line']}
            formatValue={(v, key) =>
              key === 'orders' ? String(v) : formatFCFA(Number(v))
            }
          />
        </div>
      </div>

      <div className="card-surface overflow-x-auto">
        <div className="border-b border-subtle p-5">
          <h3 className="font-semibold text-primary">Détail commissions</h3>
          <p className="text-sm text-muted">
            Total commissions enregistrées : {formatFCFA(totalCommission)}
          </p>
        </div>
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-subtle text-left text-xs uppercase text-muted">
              <th className="px-4 py-3">Commande</th>
              <th className="px-4 py-3 text-right">GMV</th>
              <th className="px-4 py-3 text-right">Commission (10%)</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-subtle">
                <td className="px-4 py-3">
                  <Link
                    to={adminOrderDetail(o.id)}
                    className="font-mono text-xs text-violet-600 hover:underline"
                  >
                    {o.reference}
                  </Link>
                </td>
                <td className="px-4 py-3 text-right">{formatFCFA(o.total)}</td>
                <td className="px-4 py-3 text-right font-semibold text-violet-600">
                  {formatFCFA(o.commission)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card-surface overflow-x-auto">
        <div className="border-b border-subtle p-5">
          <h3 className="font-semibold text-primary">Versements livreurs (estimation)</h3>
          <p className="text-sm text-muted">
            Basé sur les missions du mois — à valider avant virement Wave / OM.
          </p>
        </div>
        <table className="w-full min-w-[480px] text-sm">
          <thead>
            <tr className="border-b border-subtle text-left text-xs uppercase text-muted">
              <th className="px-4 py-3">Livreur</th>
              <th className="px-4 py-3 text-right">Missions (mois)</th>
              <th className="px-4 py-3 text-right">Estimation</th>
            </tr>
          </thead>
          <tbody>
            {drivers
              .filter((d) => d.status === 'active')
              .map((d) => (
                <tr key={d.id} className="border-b border-subtle">
                  <td className="px-4 py-3">
                    <Link
                      to={adminDriverDetail(d.id)}
                      className="font-medium hover:text-violet-600"
                    >
                      {d.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-right">{d.missionsMonth}</td>
                  <td className="px-4 py-3 text-right font-semibold text-emerald-600">
                    {formatFCFA(d.missionsMonth * 3500)}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
