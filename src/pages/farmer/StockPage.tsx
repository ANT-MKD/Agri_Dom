import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ClipboardList,
  Coins,
  Download,
  History,
  Minus,
  Plus,
  Search,
  Warehouse,
  XCircle,
} from 'lucide-react';
import {
  FARMER_ROUTES,
  farmerStockEntry,
  farmerStockExit,
  farmerStockHistory,
} from '@/app/routes/paths';
import { useToast } from '@/app/providers/useToast';
import { PageHeader } from '@/components/shared/PageHeader';
import { SidePanel } from '@/components/shared/SidePanel';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { ProductStatusBadge } from '@/features/farmer/components/StatusBadge';
import { KpiCard } from '@/features/farmer/components/KpiCard';
import { CATEGORY_LABELS } from '@/features/farmer/utils/product';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import type { FarmerProduct } from '@/types/farmer';

type StockFilter = 'all' | 'low_stock' | 'out_of_stock';

export default function StockPage() {
  const { products } = useFarmerData();
  const { success } = useToast();
  const [filter, setFilter] = useState<StockFilter>('all');
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<FarmerProduct | null>(null);

  const lowCount = products.filter((p) => p.status === 'low_stock').length;
  const outCount = products.filter((p) => p.status === 'out_of_stock').length;
  const totalValue = products.reduce((s, p) => s + p.stockKg * p.pricePerKg, 0);

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const q = query.trim().toLowerCase();
        const matchFilter = filter === 'all' || p.status === filter;
        const matchCat = category === 'all' || p.category === category;
        const matchQ =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q);
        return matchFilter && matchCat && matchQ;
      }),
    [products, filter, category, query],
  );

  const exportCsv = () => {
    const rows = [['sku', 'nom', 'categorie', 'stock', 'min', 'prix', 'valeur', 'statut']];
    products.forEach((p) =>
      rows.push([
        p.sku,
        p.name,
        CATEGORY_LABELS[p.category] ?? p.category,
        String(p.stockKg),
        String(p.minStockKg),
        String(p.pricePerKg),
        String(p.stockKg * p.pricePerKg),
        p.status,
      ]),
    );
    const csv = rows.map((r) => r.join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'stock-diambar.csv';
    a.click();
    URL.revokeObjectURL(url);
    success(`${products.length} ligne(s) exportée(s)`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        label="Logistique"
        title="Gestion du stock"
        subtitle="Suivi et ajustement de vos références"
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild className="gap-2">
              <Link to={FARMER_ROUTES.stockInventory}>
                <ClipboardList className="h-4 w-4" />
                Inventaire
              </Link>
            </Button>
            <Button variant="outline" className="gap-2" onClick={exportCsv}>
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Références totales"
          value={String(products.length)}
          icon={Warehouse}
          iconClassName="text-blue-500"
        />
        <KpiCard
          label="Stock faible"
          value={String(lowCount)}
          icon={AlertTriangle}
          iconClassName="text-amber-500"
        />
        <KpiCard
          label="Rupture"
          value={String(outCount)}
          icon={XCircle}
          iconClassName="text-red-500"
        />
        <KpiCard
          label="Valeur du stock"
          value={formatFCFA(totalValue)}
          icon={Coins}
          iconClassName="text-emerald-500"
        />
      </div>

      <div className="card-surface flex flex-wrap items-center gap-3 p-3">
        <Tabs value={filter} onValueChange={(v) => setFilter(v as StockFilter)} className="space-y-0">
          <TabsList className="h-auto flex-wrap">
            <TabsTrigger value="all">Tous ({products.length})</TabsTrigger>
            <TabsTrigger value="low_stock">Faible ({lowCount})</TabsTrigger>
            <TabsTrigger value="out_of_stock">Rupture ({outCount})</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative min-w-[200px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Produit ou SKU…"
            className="pl-9"
          />
        </div>
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-[160px]"
        >
          <option value="all">Toutes catégories</option>
          {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </Select>
      </div>

      <div className="card-surface overflow-x-auto">
        <table className="w-full min-w-[880px] text-sm">
          <thead>
            <tr className="border-b border-subtle text-left text-xs uppercase tracking-wider text-muted">
              <th className="px-4 py-3">Produit</th>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3 text-right">Stock</th>
              <th className="px-4 py-3 text-right">Min.</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3 text-right">Valeur</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr
                key={p.id}
                className={cn(
                  'cursor-pointer border-b border-subtle transition-colors hover:bg-elevated/50',
                  p.status === 'out_of_stock' && 'bg-red-500/5',
                  p.status === 'low_stock' && 'bg-amber-500/5',
                )}
                onClick={() => setSelected(p)}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={p.imageUrl} alt="" className="h-10 w-10 rounded-lg object-cover" />
                    <div>
                      <p className="font-medium text-primary">{p.name}</p>
                      <p className="text-xs text-muted">{CATEGORY_LABELS[p.category]}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted">{p.sku}</td>
                <td className="px-4 py-3 text-right font-semibold">
                  {p.stockKg} {p.unit}
                </td>
                <td className="px-4 py-3 text-right text-muted">{p.minStockKg}</td>
                <td className="px-4 py-3">
                  <ProductStatusBadge status={p.status} />
                </td>
                <td className="px-4 py-3 text-right font-mono text-accent">
                  {formatFCFA(p.stockKg * p.pricePerKg)}
                </td>
                <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex justify-end gap-1">
                    <Button size="sm" variant="outline" className="h-8 w-8 p-0" asChild>
                      <Link to={farmerStockEntry(p.id)} aria-label="Entrée stock">
                        <Plus className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 w-8 p-0" asChild>
                      <Link to={farmerStockExit(p.id)} aria-label="Sortie stock">
                        <Minus className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 w-8 p-0" asChild>
                      <Link to={farmerStockHistory(p.id)} aria-label="Historique">
                        <History className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-muted">Aucun produit pour ce filtre.</p>
        )}
      </div>

      <SidePanel open={!!selected} onClose={() => setSelected(null)} title={selected?.name ?? ''}>
        {selected && (
          <div className="space-y-4">
            <img
              src={selected.imageUrl}
              alt=""
              className="aspect-video w-full rounded-xl object-cover"
            />
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-subtle p-3">
                <p className="text-xs text-muted">Stock</p>
                <p className="text-lg font-bold text-primary">
                  {selected.stockKg} {selected.unit}
                </p>
              </div>
              <div className="rounded-xl border border-subtle p-3">
                <p className="text-xs text-muted">Valeur</p>
                <p className="text-lg font-bold text-emerald-600">
                  {formatFCFA(selected.stockKg * selected.pricePerKg)}
                </p>
              </div>
            </div>
            <ProductStatusBadge status={selected.status} />
            <div className="space-y-2">
              <Button asChild className="w-full gap-2">
                <Link to={farmerStockEntry(selected.id)}>
                  <Plus className="h-4 w-4" />
                  Ajouter (récolte)
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full gap-2">
                <Link to={farmerStockExit(selected.id)}>
                  <Minus className="h-4 w-4" />
                  Retirer (perte)
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full gap-2">
                <Link to={farmerStockHistory(selected.id)}>
                  <History className="h-4 w-4" />
                  Historique des mouvements
                </Link>
              </Button>
            </div>
          </div>
        )}
      </SidePanel>
    </div>
  );
}
