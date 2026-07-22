import { Download, Hourglass, TrendingUp, Wallet } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { ModernChartLazy as ModernChart } from '@/components/charts/ModernChartLazy';
import { KpiCard } from '@/features/farmer/components/KpiCard';
import { useDriverData } from '@/features/driver/context/DriverDataProvider';
import { DRIVER_WEEKLY_EARNINGS } from '@/data/mock/driver';
import { downloadCsv } from '@/lib/export-csv';
import { formatFCFA } from '@/lib/format';
import { useToast } from '@/app/providers/useToast';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function DriverRevenuePage() {
  const { payouts, missions, profile, requestPayout } = useDriverData();
  const { success } = useToast();

  const weekTotal = DRIVER_WEEKLY_EARNINGS.reduce((a, d) => a + d.amount, 0);
  const paid = payouts.filter((p) => p.status === 'paid').reduce((a, p) => a + p.amount, 0);
  const pending = payouts.filter((p) => p.status === 'pending').reduce((a, p) => a + p.amount, 0);
  const completedFees = missions
    .filter((m) => m.status === 'completed')
    .reduce((a, m) => a + m.fee, 0);

  const exportCsv = () => {
    const rows: (string | number)[][] = [
      ['Date', 'Mission', 'Montant', 'Méthode', 'Statut'],
      ...payouts.map((p) => [
        p.date,
        p.missionRef,
        p.amount,
        p.method,
        p.status === 'paid' ? 'Payé' : 'En attente',
      ]),
    ];
    downloadCsv('revenus-livreur-diambar.csv', rows);
    success('Export CSV téléchargé');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Mes revenus"
        subtitle="Frais de livraison et paiements mobile money"
        actions={
          <Button variant="outline" className="gap-2" onClick={exportCsv}>
            <Download className="h-4 w-4" />
            Exporter
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Semaine en cours" value={formatFCFA(weekTotal)} icon={TrendingUp} iconClassName="text-sky-500" />
        <KpiCard label="Total missions terminées" value={formatFCFA(completedFees)} icon={Wallet} iconClassName="text-emerald-500" />
        <KpiCard label="Déjà payé" value={formatFCFA(paid)} icon={Wallet} />
        <KpiCard label="En attente" value={formatFCFA(pending)} icon={Hourglass} iconClassName="text-amber-500" />
      </div>

      {pending > 0 && (
        <div className="card-surface flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <p className="font-semibold text-primary">
              {formatFCFA(pending)} à retirer
            </p>
            <p className="text-sm text-muted">
              Versement sur {profile.wavePhone ? `Wave · ${profile.wavePhone}` : `Orange Money · ${profile.orangePhone}`}
            </p>
          </div>
          <Button className="bg-sky-600 hover:bg-sky-700" onClick={requestPayout}>
            Demander le retrait
          </Button>
        </div>
      )}

      <div className="card-surface p-6">
        <h3 className="font-semibold text-primary">Gains des 7 derniers jours</h3>
        <div className="mt-4">
          <ModernChart
            data={DRIVER_WEEKLY_EARNINGS as unknown as Record<string, string | number>[]}
            xKey="day"
            series={[{ dataKey: 'amount', name: 'Gains (FCFA)', color: '#0284c7' }]}
            defaultType="bar"
            allowedTypes={['bar', 'area', 'line']}
            formatValue={(v) => formatFCFA(Number(v))}
          />
        </div>
      </div>

      <div className="card-surface overflow-x-auto">
        <div className="border-b border-subtle p-5">
          <h3 className="font-semibold text-primary">Historique des paiements</h3>
        </div>
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-subtle text-left text-xs uppercase text-muted">
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Mission</th>
              <th className="px-4 py-3 text-right">Montant</th>
              <th className="px-4 py-3">Méthode</th>
              <th className="px-4 py-3">Statut</th>
            </tr>
          </thead>
          <tbody>
            {payouts.map((p) => (
              <tr key={p.id} className="border-b border-subtle">
                <td className="px-4 py-3">{new Date(p.date).toLocaleDateString('fr-FR')}</td>
                <td className="px-4 py-3 font-mono text-xs">{p.missionRef}</td>
                <td className="px-4 py-3 text-right font-semibold text-sky-600">
                  {formatFCFA(p.amount)}
                </td>
                <td className="px-4 py-3">{p.method}</td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      'inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold',
                      p.status === 'paid'
                        ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-600'
                        : 'border-amber-500/30 bg-amber-500/15 text-amber-600',
                    )}
                  >
                    {p.status === 'paid' ? 'Payé' : 'En attente'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
