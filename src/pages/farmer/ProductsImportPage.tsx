import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Upload, FileSpreadsheet, Check } from 'lucide-react';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import { useToast } from '@/app/providers/useToast';
import { Button } from '@/components/ui/button';

const PREVIEW_ROWS = [
  { sku: 'LEG-TOM', name: 'Tomates rondes', price: 850, stock: 120 },
  { sku: 'LEG-OIG', name: 'Oignons violets', price: 450, stock: 200 },
  { sku: 'CER-MIL', name: 'Mil local', price: 400, stock: 80 },
];

export default function ProductsImportPage() {
  const { success } = useToast();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fileName, setFileName] = useState<string | null>(null);

  const onFile = (name: string) => {
    setFileName(name);
    setStep(2);
  };

  const confirm = () => {
    success(`${PREVIEW_ROWS.length} produits importés dans votre catalogue`);
    setStep(3);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Importer des produits"
        subtitle="Fichier Excel ou CSV — colonnes : SKU, nom, prix/kg, stock"
        actions={
          <Button variant="outline" asChild>
            <Link to={FARMER_ROUTES.products}>Retour aux produits</Link>
          </Button>
        }
      />

      {step === 1 && (
        <label className="card-surface flex cursor-pointer flex-col items-center gap-4 border-dashed p-12 text-center">
          <Upload className="h-10 w-10 text-emerald-600" />
          <p className="font-medium text-primary">Glissez votre fichier ou cliquez pour parcourir</p>
          <p className="text-sm text-muted">.xlsx, .xls, .csv — max. 5 Mo</p>
          <input
            type="file"
            accept=".csv,.xlsx,.xls"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onFile(f.name);
            }}
          />
        </label>
      )}

      {step === 2 && fileName && (
        <div className="space-y-4">
          <p className="flex items-center gap-2 text-sm text-secondary">
            <FileSpreadsheet className="h-4 w-4" />
            {fileName} — aperçu des lignes valides
          </p>
          <div className="card-surface overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-subtle text-left text-muted">
                  <th className="p-3">SKU</th>
                  <th className="p-3">Produit</th>
                  <th className="p-3 text-right">Prix/kg</th>
                  <th className="p-3 text-right">Stock</th>
                </tr>
              </thead>
              <tbody>
                {PREVIEW_ROWS.map((r) => (
                  <tr key={r.sku} className="border-b border-subtle">
                    <td className="p-3 font-mono text-xs">{r.sku}</td>
                    <td className="p-3">{r.name}</td>
                    <td className="p-3 text-right">{r.price}</td>
                    <td className="p-3 text-right">{r.stock} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(1)}>
              Changer de fichier
            </Button>
            <Button onClick={confirm}>Confirmer l&apos;import</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="card-surface p-8 text-center">
          <Check className="mx-auto h-12 w-12 text-emerald-600" />
          <p className="mt-4 font-display text-lg font-semibold text-primary">Import terminé</p>
          <Button className="mt-6" asChild>
            <Link to={FARMER_ROUTES.products}>Voir mon catalogue</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
