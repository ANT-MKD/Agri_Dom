import { useMemo, useState } from 'react';
import {
  Award,
  Heart,
  MapPin,
  Repeat,
  Sparkles,
  TrendingUp,
  XOctagon,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { ModernChartLazy as ModernChart, type ChartType } from '@/components/charts/ModernChartLazy';
import { ChartTypeSelector } from '@/components/charts/ChartTypeSelector';
import { ClientsMapLazy as ClientsMap } from '@/features/farmer/components/ClientsMapLazy';
import { KpiCard } from '@/features/farmer/components/KpiCard';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { CATEGORY_LABELS } from '@/features/farmer/utils/product';
import {
  computeOrderHeatmap,
  computeRevenueChart,
  computeTopRestaurants,
} from '@/lib/farmer-analytics';

const HEATMAP_HOUR_LABELS = ['6h', '9h', '12h', '15h', '18h', '21h'] as const;
const HEATMAP_HOURS = [6, 9, 12, 15, 18, 21];
const HEATMAP_DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const HEATMAP_DAY_IDX = [1, 2, 3, 4, 5, 6, 0];
import { formatFCFA } from '@/lib/format';

const RADAR_DATA = [
  { cat: 'Légumes', score: 90 },
  { cat: 'Fruits', score: 40 },
  { cat: 'Céréales', score: 55 },
  { cat: 'Tubercules', score: 70 },
  { cat: 'Épices', score: 30 },
];

const AI_TIPS = [
  {
    tone: 'emerald' as const,
    title: 'Augmentez le stock de Tomates rondes',
    body: '+12 commandes ce mois, ruptures probables d\'ici 4 jours.',
  },
  {
    tone: 'amber' as const,
    title: 'Relancez les Oignons violets',
    body: 'Stock sous le minimum — contactez vos clients récurrents.',
  },
  {
    tone: 'blue' as const,
    title: 'Saint-Louis est sous-exploité',
    body: 'Seulement 3 commandes — ouvrez le marché local.',
  },
];

export default function AnalyticsPage() {
  const { products, orders } = useFarmerData();
  const [topChartType, setTopChartType] = useState<ChartType>('bar');
  const [caChartType, setCaChartType] = useState<ChartType>('pie');

  const productOrderCounts = useMemo(() => {
    const map = new Map<string, number>();
    orders
      .filter((o) => o.status !== 'cancelled')
      .forEach((o) => {
        o.lines.forEach((line) => {
          map.set(line.productName, (map.get(line.productName) ?? 0) + line.quantity);
        });
      });
    return map;
  }, [orders]);

  const topProducts = useMemo(() => {
    return [...productOrderCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name: name.slice(0, 14), orders: count }));
  }, [productOrderCounts]);

  const topProduct = topProducts[0];
  const topClients = useMemo(() => computeTopRestaurants(orders), [orders]);
  const ordersChart = useMemo(() => computeRevenueChart(orders, 30).map((d) => ({
    day: d.day,
    orders: d.orders,
    revenue: d.revenue,
  })), [orders]);

  const cancelRate = useMemo(() => {
    if (orders.length === 0) return '0%';
    const c = orders.filter((o) => o.status === 'cancelled').length;
    return `${Math.round((c / orders.length) * 1000) / 10}%`;
  }, [orders]);

  const pieData = useMemo(() => {
    return topProducts.map((p) => {
      const prod = products.find((x) => p.name.startsWith(x.name.slice(0, 10)));
      return {
        name: p.name,
        value: p.orders * (prod?.pricePerKg ?? 500),
      };
    });
  }, [topProducts, products]);

  const orderHeatmap = useMemo(() => {
    const grid = computeOrderHeatmap(orders);
    return HEATMAP_DAY_IDX.map((dayIdx, i) => ({
      day: HEATMAP_DAYS[i],
      values: HEATMAP_HOURS.map((h) => grid[dayIdx][h]),
    }));
  }, [orders]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        subtitle="Performance et tendances de votre exploitation"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Top produit"
          value={topProduct?.name ?? '—'}
          trend={`${topProduct?.orders ?? 0} cmd`}
          icon={Award}
          iconClassName="text-emerald-500"
        />
        <KpiCard
          label="Meilleur client"
          value={topClients[0]?.name.slice(0, 16) ?? '—'}
          trend={`${topClients[0]?.orders ?? 0} cmd`}
          icon={Heart}
          iconClassName="text-rose-500"
        />
        <KpiCard
          label="Commandes actives"
          value={String(orders.filter((o) => !['delivered', 'cancelled'].includes(o.status)).length)}
          icon={Repeat}
          iconClassName="text-blue-500"
        />
        <KpiCard
          label="Taux d'annulation"
          value={cancelRate}
          trendUp={false}
          icon={XOctagon}
          iconClassName="text-amber-500"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card-surface p-6 lg:col-span-2">
          <div className="mb-1 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent" />
            <h3 className="font-semibold text-primary">Répartition géographique des ventes</h3>
          </div>
          <p className="mb-4 text-xs text-muted">Commandes par région · 30 derniers jours</p>
          <ClientsMap />
        </div>
        <div className="card-surface p-6">
          <h3 className="font-semibold text-primary">Performance par catégorie</h3>
          <p className="mb-4 text-xs text-muted">Score sur 100</p>
          <ModernChart
            data={RADAR_DATA}
            xKey="cat"
            series={[{ dataKey: 'score', name: 'Score', color: '#059669' }]}
            defaultType="radar"
            allowedTypes={['radar']}
            showTypeSelector={false}
            formatValue={(v) => `${v}%`}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card-surface p-6 lg:col-span-2">
          <div className="mb-1 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent" />
            <h3 className="font-semibold text-primary">Évolution des commandes (30j)</h3>
          </div>
          <ModernChart
            data={ordersChart}
            xKey="day"
            series={[{ dataKey: 'orders', name: 'Commandes', color: '#f59e0b' }]}
            defaultType="line"
            allowedTypes={['line', 'bar', 'area']}
            formatValue={(v) => `${v} cmd.`}
          />
        </div>
        <div className="card-surface p-6">
          <div className="mb-1 flex items-center gap-2">
            <Heart className="h-4 w-4 text-rose-500" />
            <h3 className="font-semibold text-primary">Top clients fidèles</h3>
          </div>
          <p className="mb-4 text-xs text-muted">Par volume de commandes</p>
          <div className="space-y-3">
            {topClients.map((c, i) => (
              <div
                key={c.name}
                className="flex items-center gap-3 rounded-xl border border-subtle p-3"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-500/15 text-xs font-bold text-accent">
                  {i + 1}
                </span>
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500/10 text-sm font-bold text-emerald-600">
                  {c.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-primary">{c.name}</p>
                  <p className="text-[11px] text-muted">{c.orders} commandes</p>
                </div>
                <p className="text-right text-xs font-bold text-accent">{formatFCFA(c.revenue)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card-surface p-6">
        <div className="mb-1 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-emerald-500" />
          <h3 className="font-semibold text-primary">Recommandations IA</h3>
        </div>
        <p className="mb-4 text-xs text-muted">Insights basés sur vos données des 30 derniers jours</p>
        <div className="grid gap-3 md:grid-cols-3">
          {AI_TIPS.map((tip) => (
            <div
              key={tip.title}
              className={`rounded-xl border p-4 ${
                tip.tone === 'emerald'
                  ? 'border-emerald-500/30 bg-emerald-500/5'
                  : tip.tone === 'amber'
                    ? 'border-amber-500/30 bg-amber-500/5'
                    : 'border-blue-500/30 bg-blue-500/5'
              }`}
            >
              <p className="text-sm font-semibold text-primary">{tip.title}</p>
              <p className="mt-1 text-xs text-muted">{tip.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-semibold text-primary">Produits les plus vendus</h3>
            <ChartTypeSelector
              value={topChartType}
              onChange={setTopChartType}
              allowed={['bar', 'area', 'line']}
            />
          </div>
          <ModernChart
            data={topProducts}
            xKey="name"
            series={[{ dataKey: 'orders', name: 'Commandes', color: '#059669' }]}
            defaultType={topChartType}
            allowedTypes={['bar', 'area', 'line']}
            showTypeSelector={false}
            formatValue={(v) => `${v} cmd.`}
          />
        </div>
        <div className="card-surface p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-semibold text-primary">Répartition par produit</h3>
            <ChartTypeSelector
              value={caChartType}
              onChange={setCaChartType}
              allowed={['pie', 'bar', 'area']}
            />
          </div>
          <ModernChart
            data={pieData}
            xKey="name"
            series={[{ dataKey: 'value', name: 'CA (FCFA)', color: '#059669' }]}
            defaultType={caChartType}
            allowedTypes={['pie', 'bar', 'area']}
            showTypeSelector={false}
          />
        </div>
      </div>

      <div className="card-surface p-6">
        <h3 className="mb-4 font-semibold text-primary">Heatmap des commandes (jour × heure)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr>
                <th />
                {HEATMAP_HOUR_LABELS.map((h) => (
                  <th key={h} className="pb-2 font-medium text-muted">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orderHeatmap.map((row) => (
                <tr key={row.day}>
                  <td className="pr-2 font-medium text-muted">{row.day}</td>
                  {row.values.map((v, i) => (
                    <td key={i} className="p-1">
                      <div
                        className="grid aspect-square place-items-center rounded-md font-semibold text-primary"
                        style={{
                          background: `color-mix(in oklab, #059669 ${v * 11}%, transparent)`,
                        }}
                      >
                        {v}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {products.filter((p) => p.status === 'low_stock').length > 0 && (
        <div className="card-surface p-6">
          <h3 className="font-semibold text-primary">Alertes stock</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {products
              .filter((p) => p.status === 'low_stock')
              .map((p) => (
                <li key={p.id} className="text-amber-600">
                  Rupture prévue pour {p.name} — {p.stockKg} {p.unit} restants (min. {p.minStockKg})
                </li>
              ))}
            <li className="text-secondary">
              {CATEGORY_LABELS['legumes']} : tendance haussière (+15% commandes)
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

