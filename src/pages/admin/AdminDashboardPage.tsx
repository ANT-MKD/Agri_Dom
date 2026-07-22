import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  ShoppingBag,
  TrendingUp,
  Truck,
  Users,
  Wallet,
} from 'lucide-react';
import { ADMIN_ROUTES, adminOrderDetail } from '@/app/routes/paths';
import { ModernChartLazy as ModernChart } from '@/components/charts/ModernChartLazy';
import { PageHeader } from '@/components/shared/PageHeader';
import { KpiCard } from '@/features/farmer/components/KpiCard';
import { OrderStatusBadge } from '@/features/admin/components/OrderStatusBadge';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import {
  ADMIN_ACTIVITY_FEED,
  ADMIN_GMV_CHART,
  ADMIN_PLATFORM_STATS,
} from '@/data/mock/admin';
import { formatFCFA, relativeTime } from '@/lib/format';
import { Button } from '@/components/ui/button';

export default function AdminDashboardPage() {
  const { orders, pendingUsersCount, openTicketsCount, activeDeliveriesCount } = useAdminData();
  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-950/90 via-violet-900/80 to-slate-900/70 p-6 md:p-8">
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-violet-200/80">Panneau d&apos;administration</p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white md:text-3xl">
              Vue plateforme DIAMBAR
            </h1>
            <p className="mt-2 text-sm capitalize text-violet-100/80">{today}</p>
          </div>
          <Button asChild className="bg-white text-violet-900 hover:bg-violet-50">
            <Link to={ADMIN_ROUTES.orders}>Voir les commandes</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="GMV du mois"
          value={formatFCFA(ADMIN_PLATFORM_STATS.gmvMonth)}
          subValue={`+${ADMIN_PLATFORM_STATS.gmvTrend}%`}
          icon={TrendingUp}
          iconClassName="text-violet-500"
        />
        <KpiCard
          label="Commandes aujourd'hui"
          value={String(ADMIN_PLATFORM_STATS.ordersToday)}
          subValue={`${ADMIN_PLATFORM_STATS.ordersMonth} ce mois`}
          icon={ShoppingBag}
          iconClassName="text-emerald-500"
        />
        <KpiCard
          label="Utilisateurs actifs"
          value={String(
            ADMIN_PLATFORM_STATS.activeFarmers +
              ADMIN_PLATFORM_STATS.activeRestaurants +
              ADMIN_PLATFORM_STATS.activeDrivers,
          )}
          subValue="Agriculteurs · Restaurants · Livreurs"
          icon={Users}
          iconClassName="text-sky-500"
        />
        <KpiCard
          label="Commissions"
          value={formatFCFA(ADMIN_PLATFORM_STATS.commissionMonth)}
          icon={Wallet}
          iconClassName="text-amber-500"
        />
      </div>

      {(pendingUsersCount > 0 || openTicketsCount > 0) && (
        <div className="grid gap-3 sm:grid-cols-2">
          {pendingUsersCount > 0 && (
            <Link
              to={ADMIN_ROUTES.usersFarmers}
              className="card-surface flex items-center gap-3 border-amber-500/30 p-4 transition-colors hover:bg-elevated/50"
            >
              <AlertCircle className="h-8 w-8 text-amber-500" />
              <div className="flex-1">
                <p className="font-medium text-primary">{pendingUsersCount} validations en attente</p>
                <p className="text-sm text-muted">Comptes à approuver</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted" />
            </Link>
          )}
          {openTicketsCount > 0 && (
            <Link
              to={ADMIN_ROUTES.support}
              className="card-surface flex items-center gap-3 border-red-500/30 p-4 transition-colors hover:bg-elevated/50"
            >
              <AlertCircle className="h-8 w-8 text-red-500" />
              <div className="flex-1">
                <p className="font-medium text-primary">{openTicketsCount} tickets support ouverts</p>
                <p className="text-sm text-muted">Répondre aux demandes</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted" />
            </Link>
          )}
          {activeDeliveriesCount > 0 && (
            <Link
              to={ADMIN_ROUTES.deliveries}
              className="card-surface flex items-center gap-3 border-sky-500/30 p-4 transition-colors hover:bg-elevated/50"
            >
              <Truck className="h-8 w-8 text-sky-500" />
              <div className="flex-1">
                <p className="font-medium text-primary">{activeDeliveriesCount} livraisons actives</p>
                <p className="text-sm text-muted">Suivi temps réel</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted" />
            </Link>
          )}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card-surface p-6 lg:col-span-2">
          <PageHeader title="Volume GMV — 7 jours" />
          <div className="mt-4">
            <ModernChart
              data={ADMIN_GMV_CHART as unknown as Record<string, string | number>[]}
              xKey="day"
              series={[{ dataKey: 'gmv', name: 'GMV (FCFA)', color: '#7c3aed' }]}
              defaultType="area"
              allowedTypes={['area', 'bar', 'line']}
              formatValue={(v) => formatFCFA(Number(v))}
            />
          </div>
        </div>

        <div className="card-surface p-5">
          <h3 className="font-semibold text-primary">Activité récente</h3>
          <ul className="mt-4 space-y-3">
            {ADMIN_ACTIVITY_FEED.map((a) => (
              <li key={a.id} className="border-b border-subtle pb-3 last:border-0 last:pb-0">
                <p className="text-sm text-primary">{a.text}</p>
                <p className="mt-0.5 text-xs text-muted">{relativeTime(a.at)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card-surface overflow-x-auto">
        <div className="flex items-center justify-between border-b border-subtle p-5">
          <h3 className="font-semibold text-primary">Dernières commandes</h3>
          <Button variant="outline" size="sm" asChild>
            <Link to={ADMIN_ROUTES.orders}>Tout voir</Link>
          </Button>
        </div>
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-subtle text-left text-xs uppercase text-muted">
              <th className="px-4 py-3">Réf.</th>
              <th className="px-4 py-3">Restaurant</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((o) => (
              <tr key={o.id} className="border-b border-subtle">
                <td className="px-4 py-3">
                  <Link
                    to={adminOrderDetail(o.id)}
                    className="font-mono text-xs text-violet-600 hover:underline"
                  >
                    {o.reference}
                  </Link>
                </td>
                <td className="px-4 py-3">{o.restaurantName}</td>
                <td className="px-4 py-3">
                  <OrderStatusBadge status={o.status} />
                </td>
                <td className="px-4 py-3 text-right font-semibold">{formatFCFA(o.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
