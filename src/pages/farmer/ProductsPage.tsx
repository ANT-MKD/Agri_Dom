import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Package, Pencil, Plus, Search, Trash2, Upload } from 'lucide-react';
import { FARMER_ROUTES, farmerProductEdit } from '@/app/routes/paths';
import { useToast } from '@/app/providers/useToast';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { ProductStatusBadge } from '@/features/farmer/components/StatusBadge';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { CATEGORY_LABELS, stockPercent } from '@/features/farmer/utils/product';
import { formatFCFA } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import type { FarmerProduct, FarmerProductStatus } from '@/types/farmer';

type Tab = 'all' | FarmerProductStatus;

const TABS: { id: Tab; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'active', label: 'Actifs' },
  { id: 'low_stock', label: 'Stock faible' },
  { id: 'out_of_stock', label: 'Rupture' },
  { id: 'draft', label: 'Brouillons' },
];

export default function ProductsPage() {
  const { products, deleteProduct } = useFarmerData();
  const { success } = useToast();
  const [tab, setTab] = useState<Tab>('all');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [toDelete, setToDelete] = useState<FarmerProduct | null>(null);

  const count = (status: Tab) =>
    status === 'all' ? products.length : products.filter((p) => p.status === status).length;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchTab = tab === 'all' || p.status === tab;
      const matchCat = category === 'all' || p.category === category;
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
      return matchTab && matchCat && matchQ;
    });
  }, [products, tab, search, category]);

  const handleDelete = () => {
    if (!toDelete) return;
    deleteProduct(toDelete.id);
    success(`${toDelete.name} supprimé`);
    setToDelete(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Mes produits"
        subtitle={`${products.length} référence(s) · ${count('active')} active(s)`}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" asChild>
              <Link to={FARMER_ROUTES.productsImport}>
                <Upload className="h-4 w-4" />
                Importer Excel
              </Link>
            </Button>
            <Button asChild className="gap-2">
              <Link to={FARMER_ROUTES.productsNew}>
                <Plus className="h-4 w-4" />
                Ajouter
              </Link>
            </Button>
          </div>
        }
      />

      <div className="card-surface flex flex-wrap items-center gap-3 p-4">
        <div className="relative min-w-[200px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input
            placeholder="Rechercher un produit ou SKU…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-[180px]"
        >
          <option value="all">Toutes catégories</option>
          {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </Select>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)}>
        <TabsList className="h-auto flex-wrap">
          {TABS.map((t) => (
            <TabsTrigger key={t.id} value={t.id}>
              {t.label} ({count(t.id)})
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Package}
          title="Aucun produit trouvé"
          description="Ajustez vos filtres ou créez un nouveau produit."
          action={{ label: 'Ajouter un produit', to: FARMER_ROUTES.productsNew }}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductGridCard key={p.id} product={p} onDelete={() => setToDelete(p)} />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!toDelete}
        title="Supprimer ce produit ?"
        description={`${toDelete?.name ?? ''} sera retiré de votre catalogue.`}
        confirmLabel="Supprimer"
        destructive
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

function ProductGridCard({
  product,
  onDelete,
}: {
  product: FarmerProduct;
  onDelete: () => void;
}) {
  const pct = Math.min(100, stockPercent(product.stockKg, product.minStockKg));
  const barColor =
    product.status === 'out_of_stock'
      ? 'bg-red-500'
      : product.status === 'low_stock'
        ? 'bg-amber-500'
        : 'bg-emerald-500';

  return (
    <article className="card-surface group flex flex-col overflow-hidden">
      <Link
        to={farmerProductEdit(product.id)}
        className="relative block aspect-[4/3] overflow-hidden bg-muted"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
        <div className="absolute top-2 left-2">
          <ProductStatusBadge status={product.status} />
        </div>
        <span className="absolute bottom-2 left-2 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-white backdrop-blur">
          {product.sku}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold leading-tight text-primary">{product.name}</h3>
            <p className="mt-0.5 text-[11px] text-muted">{CATEGORY_LABELS[product.category]}</p>
          </div>
          <div className="text-right">
            <p className="font-display text-lg font-bold text-accent">
              {formatFCFA(product.pricePerKg)}
            </p>
            <p className="text-[10px] text-muted">/ {product.unit}</p>
          </div>
        </div>
        <div className="mt-3">
          <div className="mb-1 flex justify-between text-[11px] text-muted">
            <span>
              Stock · {product.stockKg} {product.unit}
            </span>
            <span>min {product.minStockKg}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-elevated">
            <div className={cn('h-full rounded-full', barColor)} style={{ width: `${pct}%` }} />
          </div>
        </div>
        <p className="mt-3 text-[11px] text-muted">{product.ordersThisMonth} commandes ce mois</p>
        <div className="mt-3 grid grid-cols-3 gap-1.5 border-t border-subtle pt-3">
          <Button asChild size="sm" variant="outline" className="h-8 gap-1 text-xs">
            <Link to={farmerProductEdit(product.id)}>
              <Eye className="h-3.5 w-3.5" />
              Voir
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="h-8 gap-1 text-xs">
            <Link to={farmerProductEdit(product.id)}>
              <Pencil className="h-3.5 w-3.5" />
              Éditer
            </Link>
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-8 gap-1 text-xs text-red-500 hover:text-red-600"
            onClick={onDelete}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Suppr.
          </Button>
        </div>
      </div>
    </article>
  );
}
