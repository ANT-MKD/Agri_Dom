import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function StockInventoryPage() {
  const { products } = useFarmerData();

  return (
    <div className="space-y-6">
      <Link
        to={FARMER_ROUTES.stock}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour au stock
      </Link>

      <h1 className="font-display text-2xl font-bold text-primary">Inventaire complet</h1>
      <p className="text-secondary">
        Saisissez les quantités réelles observées. Les écarts seront calculés automatiquement.
      </p>

      <div className="card-surface overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-subtle text-xs uppercase text-muted">
              <th className="px-4 py-3 text-left">Produit</th>
              <th className="px-4 py-3 text-right">Stock théorique</th>
              <th className="px-4 py-3 text-right">Quantité réelle</th>
              <th className="px-4 py-3 text-right">Écart</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-subtle">
                <td className="px-4 py-3 font-medium text-primary">{p.name}</td>
                <td className="px-4 py-3 text-right font-mono text-muted">
                  {p.stockKg} {p.unit}
                </td>
                <td className="px-4 py-3 text-right">
                  <Input
                    type="number"
                    defaultValue={p.stockKg}
                    className="ml-auto w-24 text-right"
                  />
                </td>
                <td className="px-4 py-3 text-right font-mono text-muted">—</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex gap-3">
        <Button variant="ghost">Exporter Excel</Button>
        <Button>Valider l&apos;inventaire</Button>
      </div>
    </div>
  );
}
