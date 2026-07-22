import { Link } from 'react-router-dom';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { FileUploadZone } from '@/features/auth/components/FileUploadZone';
import { ProductStatusBadge } from './StatusBadge';
import { CATEGORY_LABELS } from '../utils/product';
import type { FarmerProduct, ProductFormValues } from '@/types/farmer';
import type { ProductCategory } from '@/types';

const CATEGORIES = Object.keys(CATEGORY_LABELS) as ProductCategory[];
const UNITS = ['kg', 'litre', 'unité', 'botte', 'sac'];

interface ProductFormProps {
  mode: 'create' | 'edit';
  values: ProductFormValues;
  previewStatus?: FarmerProduct['status'];
  onChange: (patch: Partial<ProductFormValues>) => void;
  onSubmit: () => void;
  onDraft?: () => void;
  submitting?: boolean;
}

export function ProductForm({
  mode,
  values,
  previewStatus = 'active',
  onChange,
  onSubmit,
  onDraft,
  submitting,
}: ProductFormProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-5">
        <h2 className="font-display text-lg font-semibold text-primary">Informations produit</h2>

        <div>
          <Label htmlFor="name">Nom du produit *</Label>
          <Input
            id="name"
            value={values.name}
            onChange={(e) => onChange({ name: e.target.value })}
            required
          />
        </div>

        <div>
          <Label htmlFor="category">Catégorie *</Label>
          <Select
            id="category"
            value={values.category}
            onChange={(e) => onChange({ category: e.target.value as ProductCategory })}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABELS[c]}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <textarea
            id="description"
            maxLength={500}
            value={values.description}
            onChange={(e) => onChange({ description: e.target.value })}
            className="flex min-h-[100px] w-full rounded-[10px] border border-[var(--border-default)] bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-primary focus:border-emerald-600/60 focus:outline-none focus:ring-[3px] focus:ring-emerald-600/15"
          />
          <p className="mt-1 text-xs text-muted">{values.description.length}/500</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="sku">Code SKU</Label>
            <Input
              id="sku"
              value={values.sku}
              onChange={(e) => onChange({ sku: e.target.value })}
              placeholder="Auto-généré si vide"
            />
          </div>
          <div>
            <Label htmlFor="barcode">Code-barres</Label>
            <Input
              id="barcode"
              value={values.barcode}
              onChange={(e) => onChange({ barcode: e.target.value })}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="unit">Unité</Label>
            <Select
              id="unit"
              value={values.unit}
              onChange={(e) => onChange({ unit: e.target.value })}
            >
              {UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="price">Prix de vente (FCFA) *</Label>
            <Input
              id="price"
              type="number"
              min={0}
              value={values.pricePerKg || ''}
              onChange={(e) => onChange({ pricePerKg: Number(e.target.value) })}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="minPrice">Prix minimum acceptable</Label>
            <Input
              id="minPrice"
              type="number"
              value={values.minPrice || ''}
              onChange={(e) => onChange({ minPrice: Number(e.target.value) })}
            />
          </div>
          <div>
            <Label htmlFor="stock">Quantité disponible *</Label>
            <Input
              id="stock"
              type="number"
              min={0}
              value={values.stockKg || ''}
              onChange={(e) => onChange({ stockKg: Number(e.target.value) })}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="minOrder">Quantité min. commande</Label>
            <Input
              id="minOrder"
              type="number"
              value={values.minOrderKg || ''}
              onChange={(e) => onChange({ minOrderKg: Number(e.target.value) })}
            />
          </div>
          <div>
            <Label htmlFor="minStock">Stock minimum alerte</Label>
            <Input
              id="minStock"
              type="number"
              value={values.minStockKg || ''}
              onChange={(e) => onChange({ minStockKg: Number(e.target.value) })}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="availableFrom">Disponible à partir du</Label>
          <Input
            id="availableFrom"
            type="date"
            value={values.availableFrom}
            onChange={(e) => onChange({ availableFrom: e.target.value })}
          />
        </div>

        <div>
          <Label htmlFor="pickup">Lieu de collecte</Label>
          <Input
            id="pickup"
            value={values.pickupLocation}
            onChange={(e) => onChange({ pickupLocation: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-5">
        <h2 className="font-display text-lg font-semibold text-primary">Médias & paramètres</h2>

        <FileUploadZone label="Photos du produit (jusqu'à 5)" file={null} onFileChange={() => {}} />

        <div className="card-surface space-y-4 p-5">
          <ToggleRow
            label="Produit actif"
            checked={values.status !== 'inactive'}
            onChange={(v) => onChange({ status: v ? 'active' : 'inactive' })}
          />
          <ToggleRow
            label="Visible dans le catalogue"
            checked={values.visibleInCatalog}
            onChange={(v) => onChange({ visibleInCatalog: v })}
          />
          <ToggleRow
            label="Commandes récurrentes"
            checked={values.allowRecurring}
            onChange={(v) => onChange({ allowRecurring: v })}
          />
          <ToggleRow
            label="Certification bio"
            checked={values.organicCertified}
            onChange={(v) => onChange({ organicCertified: v })}
          />
        </div>

        <div>
          <Label htmlFor="notes">Notes internes</Label>
          <textarea
            id="notes"
            value={values.internalNotes}
            onChange={(e) => onChange({ internalNotes: e.target.value })}
            className="flex min-h-[80px] w-full rounded-[10px] border border-[var(--border-default)] bg-surface px-4 py-3 text-sm"
          />
        </div>

        <div className="card-surface p-5">
          <p className="text-xs font-medium uppercase text-muted">Aperçu catalogue</p>
          {values.imageUrl && (
            <img
              src={values.imageUrl}
              alt=""
              className="mt-3 h-32 w-full rounded-xl object-cover"
            />
          )}
          <p className="mt-3 font-semibold text-primary">{values.name || 'Nom du produit'}</p>
          <p className="font-mono text-lg text-accent">
            {values.pricePerKg ? `${values.pricePerKg} FCFA/${values.unit}` : '—'}
          </p>
          <div className="mt-2">
            <ProductStatusBadge status={previewStatus} />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-subtle pt-6">
          <Button variant="ghost" asChild>
            <Link to={FARMER_ROUTES.products}>Annuler</Link>
          </Button>
          {mode === 'create' && onDraft && (
            <Button variant="ghost" type="button" onClick={onDraft} disabled={submitting}>
              Enregistrer en brouillon
            </Button>
          )}
          <Button type="button" onClick={onSubmit} disabled={submitting}>
            {mode === 'create' ? 'Publier le produit' : 'Enregistrer les modifications'}
          </Button>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between">
      <span className="text-sm text-primary">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition-colors ${checked ? 'bg-emerald-600' : 'bg-elevated'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform ${checked ? 'translate-x-5' : ''}`}
        />
      </button>
    </label>
  );
}
