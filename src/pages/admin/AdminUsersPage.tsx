import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Check, Search, ShieldOff, ShieldCheck, Users } from 'lucide-react';
import {
  adminDriverDetail,
  adminFarmerDetail,
  adminRestaurantDetail,
} from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { UserStatusBadge } from '@/features/admin/components/UserStatusBadge';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import { ADMIN_USER_TABS } from '@/features/admin/config/navigation';
import { formatFCFA } from '@/lib/format';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { AdminUserStatus } from '@/types/admin';

type UserTab = 'farmers' | 'restaurants' | 'drivers';

function getTab(pathname: string): UserTab {
  if (pathname.includes('restaurants')) return 'restaurants';
  if (pathname.includes('drivers')) return 'drivers';
  return 'farmers';
}

export default function AdminUsersPage() {
  const location = useLocation();
  const tab = getTab(location.pathname);
  const [query, setQuery] = useState('');
  const {
    farmers,
    restaurants,
    drivers,
    setFarmerStatus,
    setRestaurantStatus,
    setDriverStatus,
    verifyFarmer,
    verifyRestaurant,
  } = useAdminData();

  const filteredFarmers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return farmers;
    return farmers.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.email.toLowerCase().includes(q) ||
        f.location.toLowerCase().includes(q),
    );
  }, [farmers, query]);

  const filteredRestaurants = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return restaurants;
    return restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q),
    );
  }, [restaurants, query]);

  const filteredDrivers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return drivers;
    return drivers.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.email.toLowerCase().includes(q) ||
        d.zones.some((z) => z.toLowerCase().includes(q)),
    );
  }, [drivers, query]);

  const toggleStatus = (status: AdminUserStatus): AdminUserStatus =>
    status === 'active' ? 'suspended' : 'active';

  return (
    <div className="space-y-6">
      <PageHeader
        title="Utilisateurs"
        subtitle="Gérez agriculteurs, restaurants et livreurs"
      />

      <div className="flex flex-wrap gap-1 rounded-xl border border-subtle bg-surface p-1">
        {ADMIN_USER_TABS.map((t) => {
          const value = getTab(t.href);
          return (
            <Link
              key={t.href}
              to={t.href}
              className={cn(
                'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                tab === value
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'text-secondary hover:text-primary',
              )}
            >
              {t.label}
            </Link>
          );
        })}
      </div>

      <div className="relative max-w-md">
        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
        <Input
          className="pl-9"
          placeholder="Rechercher par nom, email, ville…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {tab === 'farmers' && (
        <div className="card-surface overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-subtle text-left text-xs uppercase text-muted">
                <th className="px-4 py-3">Agriculteur</th>
                <th className="px-4 py-3">Localisation</th>
                <th className="px-4 py-3">Statut</th>
                <th className="px-4 py-3 text-right">Revenus / mois</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFarmers.map((f) => (
                <tr key={f.id} className="border-b border-subtle">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={f.avatarUrl} alt="" className="h-9 w-9 rounded-full object-cover" />
                      <div>
                        <Link to={adminFarmerDetail(f.id)} className="font-medium hover:text-violet-600">
                          {f.name}
                        </Link>
                        <p className="text-xs text-muted">{f.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted">{f.location}</td>
                  <td className="px-4 py-3">
                    <UserStatusBadge status={f.status} />
                    {!f.verified && (
                      <span className="ml-1 text-[10px] text-amber-600">Non vérifié</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right font-mono">{formatFCFA(f.revenueMonth)}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      <Button type="button" size="sm" variant="outline" asChild>
                        <Link to={adminFarmerDetail(f.id)}>Dossier</Link>
                      </Button>
                      {!f.verified && f.status === 'pending' && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="gap-1 text-emerald-600"
                          onClick={() => verifyFarmer(f.id)}
                        >
                          <Check className="h-3.5 w-3.5" />
                          Valider
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className={cn(
                          f.status === 'active' ? 'text-red-500' : 'text-emerald-600',
                        )}
                        onClick={() => setFarmerStatus(f.id, toggleStatus(f.status))}
                      >
                        {f.status === 'active' ? (
                          <>
                            <ShieldOff className="h-3.5 w-3.5" />
                            Suspendre
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="h-3.5 w-3.5" />
                            Activer
                          </>
                        )}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredFarmers.length === 0 && (
            <EmptyState icon={Users} title="Aucun agriculteur" description="Modifiez votre recherche." />
          )}
        </div>
      )}

      {tab === 'restaurants' && (
        <div className="card-surface overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-subtle text-left text-xs uppercase text-muted">
                <th className="px-4 py-3">Restaurant</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Statut</th>
                <th className="px-4 py-3 text-right">Dépenses / mois</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRestaurants.map((r) => (
                <tr key={r.id} className="border-b border-subtle">
                  <td className="px-4 py-3">
                    <Link
                      to={adminRestaurantDetail(r.id)}
                      className="font-medium hover:text-violet-600"
                    >
                      {r.name}
                    </Link>
                    <p className="text-xs text-muted">{r.email}</p>
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {r.type}
                    {r.isPremium && (
                      <span className="ml-1 rounded bg-violet-500/15 px-1 text-[10px] text-violet-600">
                        Premium
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <UserStatusBadge status={r.status} />
                  </td>
                  <td className="px-4 py-3 text-right font-mono">{formatFCFA(r.spendMonth)}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      <Button type="button" size="sm" variant="outline" asChild>
                        <Link to={adminRestaurantDetail(r.id)}>Dossier</Link>
                      </Button>
                      {r.status === 'pending' && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="text-emerald-600"
                          onClick={() => verifyRestaurant(r.id)}
                        >
                          <Check className="h-3.5 w-3.5" />
                          Valider
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className={r.status === 'active' ? 'text-red-500' : 'text-emerald-600'}
                        onClick={() => setRestaurantStatus(r.id, toggleStatus(r.status))}
                      >
                        {r.status === 'active' ? 'Suspendre' : 'Activer'}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'drivers' && (
        <div className="card-surface overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-subtle text-left text-xs uppercase text-muted">
                <th className="px-4 py-3">Livreur</th>
                <th className="px-4 py-3">Véhicule</th>
                <th className="px-4 py-3">Statut</th>
                <th className="px-4 py-3 text-right">Missions / mois</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDrivers.map((d) => (
                <tr key={d.id} className="border-b border-subtle">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={d.avatarUrl} alt="" className="h-9 w-9 rounded-full object-cover" />
                      <div>
                        <Link
                          to={adminDriverDetail(d.id)}
                          className="font-medium hover:text-violet-600"
                        >
                          {d.name}
                        </Link>
                        <p className="text-xs text-muted">
                          ★ {d.rating || '—'} · {d.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted">{d.vehicle}</td>
                  <td className="px-4 py-3">
                    <UserStatusBadge status={d.status} />
                  </td>
                  <td className="px-4 py-3 text-right">{d.missionsMonth}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      <Button type="button" size="sm" variant="outline" asChild>
                        <Link to={adminDriverDetail(d.id)}>Dossier</Link>
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className={d.status === 'active' ? 'text-red-500' : 'text-emerald-600'}
                        onClick={() =>
                          setDriverStatus(
                            d.id,
                            d.status === 'pending' ? 'active' : toggleStatus(d.status),
                          )
                        }
                      >
                        {d.status === 'pending'
                          ? 'Approuver'
                          : d.status === 'active'
                            ? 'Suspendre'
                            : 'Activer'}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
