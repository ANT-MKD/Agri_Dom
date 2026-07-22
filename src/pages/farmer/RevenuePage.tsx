import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FARMER_ROUTES } from '@/app/routes/paths';
import {
  Download,
  History,
  Hourglass,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { useToast } from '@/app/providers/useToast';
import { PageHeader } from '@/components/shared/PageHeader';
import { ModernChartLazy as ModernChart } from '@/components/charts/ModernChartLazy';
import { KpiCard } from '@/features/farmer/components/KpiCard';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { FARMER_WALLETS } from '@/data/mock/farmer';
import {
  computeRevenueChart,
  ordersToTransactions,
  sumDeliveredRevenue,
} from '@/lib/farmer-analytics';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

type Period = '7' | '30' | '90';

export default function RevenuePage() {
  const { success } = useToast();
  const { orders } = useFarmerData();
  const [period, setPeriod] = useState<Period>('30');

  const transactions = useMemo(() => ordersToTransactions(orders), [orders]);

  const chartData = useMemo(() => {
    const days = period === '7' ? 7 : period === '30' ? 30 : 90;
    return computeRevenueChart(orders, days);
  }, [orders, period]);

  const total = chartData.reduce((a, x) => a + x.revenue, 0);
  const ordersCount = chartData.reduce((a, x) => a + x.orders, 0);
  const avg = ordersCount > 0 ? Math.round(total / ordersCount) : 0;
  const pending = transactions
    .filter((t) => t.paymentStatus === 'pending')
    .reduce((a, t) => a + t.netAmount, 0);
  const paid = transactions
    .filter((t) => t.paymentStatus === 'paid')
    .reduce((a, t) => a + t.netAmount, 0);
  const walletTotal = FARMER_WALLETS.reduce((a, w) => a + w.balance, 0);
  const yearTotal = sumDeliveredRevenue(orders);

  const exportCsv = () => {
    const rows = [
      ['date', 'commande', 'restaurant', 'brut', 'commission', 'net', 'méthode', 'statut'],
    ];
    transactions.forEach((t) =>
      rows.push([
        t.date,
        t.orderId,
        t.restaurantName,
        String(t.grossAmount),
        String(t.commission),
        String(t.netAmount),
        t.paymentMethod,
        t.paymentStatus === 'paid' ? 'Payé' : 'En attente',
      ]),
    );
    const csv = rows.map((r) => r.join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'revenus-diambar.csv';
    a.click();
    URL.revokeObjectURL(url);
    success('Export CSV téléchargé');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Mes revenus"
        subtitle="Calculé depuis vos commandes plateforme"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" asChild>
              <Link to={FARMER_ROUTES.revenueWithdrawals}>
                <History className="h-4 w-4" />
                Historique retraits
              </Link>
            </Button>
            <Button variant="outline" className="gap-2" onClick={exportCsv}>
              <Download className="h-4 w-4" />
              Exporter CSV
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card-surface p-5 lg:col-span-1">
          <p className="text-sm font-semibold text-primary">Portefeuille Diambar</p>
          <p className="mt-2 font-display text-3xl font-bold text-accent">{formatFCFA(walletTotal)}</p>
          <p className="mt-1 text-xs text-muted">Disponible sur vos comptes mobile money</p>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Encaissé</span>
              <span className="font-medium text-emerald-600">{formatFCFA(paid)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">En attente</span>
              <span className="font-medium text-amber-600">{formatFCFA(pending)}</span>
            </div>
          </div>
          <Button className="mt-4 w-full" size="sm" asChild>
            <Link to={FARMER_ROUTES.revenueWithdrawals}>Retirer vers mon compte</Link>
          </Button>
        </div>
        <div className="card-surface p-5 lg:col-span-2">
          <p className="text-sm font-semibold text-primary">Comptes mobile money</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {FARMER_WALLETS.map((w) => (
              <div key={w.id} className="relative overflow-hidden rounded-xl border border-subtle p-4">
                <div
                  className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-15"
                  style={{ background: w.color }}
                />
                <p className="text-xs text-muted">{w.method}</p>
                <p className="mt-1 font-display text-lg font-bold text-primary">
                  {formatFCFA(w.balance)}
                </p>
                <p className="mt-1 text-[11px] text-muted">{w.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <KpiCard label="CA période" value={formatFCFA(total)} trend="" icon={TrendingUp} />
        <KpiCard label="CA livré (total)" value={formatFCFA(yearTotal)} icon={Wallet} iconClassName="text-blue-500" />
        <KpiCard
          label="Commandes période"
          value={String(ordersCount)}
          icon={ShoppingCart}
          iconClassName="text-violet-500"
        />
        <KpiCard label="Panier moyen" value={formatFCFA(avg)} icon={ShoppingBag} iconClassName="text-amber-500" />
        <KpiCard label="En attente" value={formatFCFA(pending)} icon={Hourglass} iconClassName="text-red-500" />
      </div>

      <div className="card-surface p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold text-primary">Évolution du chiffre d&apos;affaires</h3>
          <Tabs value={period} onValueChange={(v) => setPeriod(v as Period)}>
            <TabsList>
              <TabsTrigger value="7">7 jours</TabsTrigger>
              <TabsTrigger value="30">30 jours</TabsTrigger>
              <TabsTrigger value="90">90 jours</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <ModernChart
          data={chartData}
          xKey="day"
          series={[{ dataKey: 'revenue', name: 'Revenus (FCFA)', color: '#059669' }]}
          defaultType="area"
          allowedTypes={['area', 'line', 'bar']}
          formatValue={(v) => formatFCFA(Number(v))}
        />
      </div>

      <div className="card-surface overflow-x-auto">
        <div className="border-b border-subtle p-5">
          <h3 className="font-semibold text-primary">Transactions</h3>
        </div>
        <table className="w-full min-w-[780px] text-sm">
          <thead>
            <tr className="border-b border-subtle text-left text-xs uppercase tracking-wider text-muted">
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Commande</th>
              <th className="px-4 py-3">Restaurant</th>
              <th className="px-4 py-3 text-right">Brut</th>
              <th className="px-4 py-3 text-right">Commission</th>
              <th className="px-4 py-3 text-right">Net</th>
              <th className="px-4 py-3">Méthode</th>
              <th className="px-4 py-3">Statut</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-muted">
                  Aucune transaction pour le moment.
                </td>
              </tr>
            ) : (
              transactions.map((t) => (
                <tr key={t.id} className="border-b border-subtle transition hover:bg-elevated/50">
                  <td className="px-4 py-3">
                    {new Date(t.date).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{t.orderId}</td>
                  <td className="px-4 py-3">{t.restaurantName}</td>
                  <td className="px-4 py-3 text-right">{formatFCFA(t.grossAmount)}</td>
                  <td className="px-4 py-3 text-right text-muted">-{formatFCFA(t.commission)}</td>
                  <td className="px-4 py-3 text-right font-semibold text-accent">
                    {formatFCFA(t.netAmount)}
                  </td>
                  <td className="px-4 py-3">{t.paymentMethod}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        'inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold',
                        t.paymentStatus === 'paid'
                          ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-600'
                          : 'border-amber-500/30 bg-amber-500/15 text-amber-600',
                      )}
                    >
                      {t.paymentStatus === 'paid' ? 'Payé' : 'En attente'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
