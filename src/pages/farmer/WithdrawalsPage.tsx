import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { PageHeader } from '@/components/shared/PageHeader';
import {
  loadWithdrawals,
  requestWithdrawal,
  subscribeWithdrawals,
  WITHDRAWAL_STATUS_LABELS,
  type WithdrawalRequest,
} from '@/lib/withdrawals';
import { formatFCFA } from '@/lib/format';
import { useToast } from '@/app/providers/useToast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';

export default function WithdrawalsPage() {
  const { success } = useToast();
  const [list, setList] = useState<WithdrawalRequest[]>(() => loadWithdrawals());
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<WithdrawalRequest['method']>('wave');

  useEffect(() => subscribeWithdrawals(() => setList(loadWithdrawals())), []);

  const submit = () => {
    const n = Number(amount.replace(/\D/g, ''));
    if (n < 5_000) return;
    const labels = {
      wave: 'Wave · 77 123 45 67',
      orange_money: 'Orange Money · 78 200 33 44',
      free_money: 'Free Money',
    };
    requestWithdrawal(n, method, labels[method]);
    success('Demande de retrait enregistrée');
    setAmount('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Historique des retraits"
        subtitle="Reversements vers vos comptes mobile money"
        actions={
          <Button variant="outline" asChild>
            <Link to={FARMER_ROUTES.revenue}>Retour aux revenus</Link>
          </Button>
        }
      />

      <div className="card-surface max-w-md space-y-4 p-5">
        <h2 className="font-semibold text-primary">Demander un retrait</h2>
        <div>
          <Label>Montant (FCFA)</Label>
          <Input
            type="number"
            min={5000}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label>Compte destinataire</Label>
          <Select
            value={method}
            onChange={(e) => setMethod(e.target.value as WithdrawalRequest['method'])}
            className="mt-1.5"
          >
            <option value="wave">Wave</option>
            <option value="orange_money">Orange Money</option>
            <option value="free_money">Free Money</option>
          </Select>
        </div>
        <Button onClick={submit}>Valider la demande</Button>
      </div>

      <div className="card-surface overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-subtle text-left text-muted">
              <th className="p-3">Référence</th>
              <th className="p-3">Date</th>
              <th className="p-3">Compte</th>
              <th className="p-3 text-right">Montant</th>
              <th className="p-3">Statut</th>
            </tr>
          </thead>
          <tbody>
            {list.map((w) => (
              <tr key={w.id} className="border-b border-subtle">
                <td className="p-3 font-mono text-xs">{w.reference}</td>
                <td className="p-3">{new Date(w.requestedAt).toLocaleDateString('fr-FR')}</td>
                <td className="p-3">{w.accountLabel}</td>
                <td className="p-3 text-right font-mono">{formatFCFA(w.amount)}</td>
                <td className="p-3">{WITHDRAWAL_STATUS_LABELS[w.status]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
