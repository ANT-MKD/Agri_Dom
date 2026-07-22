import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ModernChartLazy as ModernChart } from '@/components/charts/ModernChartLazy';
import { ArrowRight, LayoutGrid, Package, ShoppingBag, Star, TrendingUp } from 'lucide-react';
import { FARMER_ROUTES, farmerOrderDetail, farmerOrderReject, farmerProductEdit } from '@/app/routes/paths';
import {
  CHART_DATA_12M,
  CHART_DATA_30J,
  CHART_DATA_7J,
  KPI_SPARKLINES,
} from '@/data/mock/farmer';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { useLiveActivities } from '@/features/farmer/hooks/useLiveActivities';
import { KpiCard } from '@/features/farmer/components/KpiCard';
import { ProductProgressRing } from '@/features/farmer/components/ProductProgressRing';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { formatFCFA, relativeTime } from '@/lib/format';

type ChartPeriod = '7J' | '30J' | '12M';

const CHART_BY_PERIOD: Record<ChartPeriod, typeof CHART_DATA_7J> = {
  '7J': CHART_DATA_7J,
  '30J': CHART_DATA_30J,
  '12M': CHART_DATA_12M,
};

export default function DashboardPage() {
  const { products, orders, updateOrderStatus } = useFarmerData();
  const activities = useLiveActivities(30000);
  const [chartPeriod, setChartPeriod] = useState<ChartPeriod>('7J');

  const pendingOrders = orders.filter((o) => o.status === 'pending').slice(0, 3);
  const activeProducts = products.filter((p) => p.status === 'active' || p.status === 'low_stock');
  const published = products.filter((p) => p.status !== 'draft');
  const popular = [...products].sort((a, b) => b.ordersThisMonth - a.ordersThisMonth).slice(0, 3);
  const chartData = CHART_BY_PERIOD[chartPeriod];

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const inProgressCount = orders.filter((o) =>
    ['confirmed', 'ready', 'in_delivery'].includes(o.status),
  ).length;

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-950/90 via-emerald-900/80 to-emerald-800/70 p-6 md:p-8">
        <div
          className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl"
          aria-hidden
        />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-label text-emerald-300/80">Tableau de bord</p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white md:text-3xl">
              Bonjour, Mamadou 👋
            </h1>
            <p className="mt-2 text-sm capitalize text-emerald-100/80">{today}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full bg-white/10 px-3 py-1 text-white backdrop-blur-sm">
                {pendingCount} en attente
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-emerald-100 backdrop-blur-sm">
                {inProgressCount} en cours
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20" asChild>
              <Link to={FARMER_ROUTES.orders}>
                <LayoutGrid className="mr-2 h-4 w-4" />
                Kanban
              </Link>
            </Button>
            <Button className="bg-white text-emerald-900 hover:bg-emerald-50" asChild>
              <Link to={FARMER_ROUTES.productsNew}>+ Nouveau produit</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Bento grid KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
        <KpiCard
          className="lg:col-span-2 lg:row-span-2"
          label="Revenus ce mois"
          value="847 500"
          subValue="FCFA"
          trend="↑ +12% vs mois dernier"
          icon={TrendingUp}
          sparklineData={KPI_SPARKLINES.revenue}
        />
        <KpiCard
          label="Commandes reçues"
          value="23"
          trend="↑ +5 cette semaine"
          icon={ShoppingBag}
          iconClassName="text-amber-500"
          sparklineData={KPI_SPARKLINES.orders}
          sparklineColor="#f59e0b"
        />
        <KpiCard
          label="Produits actifs"
          value={String(activeProducts.length)}
          subValue={`/ ${published.length} publiés`}
          icon={Package}
          iconClassName="text-blue-500"
          footer={
            <div className="mt-auto flex justify-center pt-2">
              <ProductProgressRing active={activeProducts.length} total={published.length || 12} />
            </div>
          }
        />
        <KpiCard
          label="Note moyenne"
          value="4.8"
          subValue="156 avis"
          icon={Star}
          iconClassName="text-amber-400"
          footer={
            <p className="mt-2 text-amber-400" aria-label="5 étoiles">
              ★★★★★
            </p>
          }
        />
      </div>

      {/* Graphique + commandes urgentes */}
      <div className="grid gap-4 lg:grid-cols-4">
        <div className="card-surface p-6 lg:col-span-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-primary">
              Évolution de vos revenus
            </h2>
            <div className="flex gap-1 rounded-xl border border-subtle bg-surface p-1 text-xs">
              {(['7J', '30J', '12M'] as ChartPeriod[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setChartPeriod(t)}
                  className={cn(
                    'rounded-lg px-3 py-1.5 font-medium transition-colors',
                    chartPeriod === t ? 'bg-emerald-600 text-white' : 'text-muted hover:text-primary',
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <ModernChart
            data={chartData}
            xKey="day"
            series={[
              { dataKey: 'revenue', name: 'Revenus (FCFA)', color: '#059669', yAxisId: 'left' },
              { dataKey: 'orders', name: 'Commandes', color: '#f59e0b', yAxisId: 'right' },
            ]}
            defaultType="composed"
            allowedTypes={['area', 'line', 'bar', 'composed']}
            formatValue={(v, name) =>
              name?.includes('Commande') ? `${v} commandes` : `${v.toLocaleString('fr-FR')} FCFA`
            }
            showTypeSelector
          />
        </div>

        <div className="card-surface flex flex-col border-amber-500/20 p-6 lg:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="section-label">Priorité</p>
              <h2 className="font-display text-lg font-semibold text-primary">À traiter</h2>
            </div>
            <span className="rounded-full bg-red-500/20 px-2.5 py-1 font-mono text-xs font-semibold text-red-500">
              {pendingCount}
            </span>
          </div>
          <div className="mt-4 flex-1 space-y-3">
            {pendingOrders.length === 0 ? (
              <p className="text-sm text-muted">Aucune commande en attente</p>
            ) : (
              pendingOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3"
                >
                  <Link to={farmerOrderDetail(order.id)} className="block hover:opacity-90">
                    <p className="font-mono text-[10px] text-muted">{order.id}</p>
                    <p className="mt-1 text-sm font-medium text-primary">{order.restaurantName}</p>
                    <p className="text-xs text-muted">{formatFCFA(order.totalAmount)}</p>
                    <p className="text-[10px] text-muted">{relativeTime(order.createdAt)}</p>
                  </Link>
                  <div className="mt-2 flex gap-2">
                    <Button
                      size="sm"
                      className="h-8 flex-1 text-xs"
                      onClick={() => updateOrderStatus(order.id, 'confirmed')}
                    >
                      Confirmer
                    </Button>
                    <Button size="sm" variant="ghost" className="h-8 text-xs text-red-500" asChild>
                      <Link to={farmerOrderReject(order.id)}>Refuser</Link>
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
          <Link
            to={FARMER_ROUTES.orders}
            className="mt-4 flex items-center justify-center gap-1 text-sm font-medium text-accent hover:underline"
          >
            Voir toutes
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Produits populaires + activité live */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card-surface p-6 lg:col-span-2">
          <p className="section-label">Catalogue</p>
          <h2 className="font-display text-lg font-semibold text-primary">Produits populaires</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {popular.map((p) => (
              <Link
                key={p.id}
                to={farmerProductEdit(p.id)}
                className="group overflow-hidden rounded-xl border border-subtle transition hover:border-emerald-500/40"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="h-full w-full object-cover transition group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="truncate text-sm font-semibold text-primary">{p.name}</p>
                  <p className="mt-0.5 text-xs font-bold text-accent">
                    {formatFCFA(p.pricePerKg)}/{p.unit}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {p.stockKg} {p.unit} · {p.ordersThisMonth} cmd
                  </p>
                  {p.status === 'low_stock' && (
                    <p className="mt-2 text-[10px] font-medium text-amber-500">Rupture proche</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="card-surface p-6">
          <div className="flex items-center gap-2">
            <div>
              <p className="section-label">Temps réel</p>
              <h2 className="font-display text-lg font-semibold text-primary">Activité récente</h2>
            </div>
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-xs text-muted">Live</span>
          </div>
          <ul className="mt-4 max-h-[320px] space-y-3 overflow-y-auto">
            {activities.map((a) => (
              <li key={a.id} className="flex gap-3 border-b border-subtle pb-3 text-sm last:border-0">
                <span
                  className={cn(
                    'mt-1 h-2 w-2 shrink-0 rounded-full',
                    a.type === 'order' && 'bg-emerald-500',
                    a.type === 'payment' && 'bg-amber-500',
                    a.type === 'stock' && 'bg-blue-500',
                    a.type === 'review' && 'bg-violet-500',
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-secondary">{a.message}</p>
                  <p className="text-xs text-muted">
                    {new Date(a.createdAt).toLocaleString('fr-FR', {
                      hour: '2-digit',
                      minute: '2-digit',
                      day: 'numeric',
                      month: 'short',
                    })}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
