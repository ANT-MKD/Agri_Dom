export type WithdrawalStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface WithdrawalRequest {
  id: string;
  amount: number;
  method: 'wave' | 'orange_money' | 'free_money';
  accountLabel: string;
  status: WithdrawalStatus;
  requestedAt: string;
  completedAt?: string;
  reference?: string;
}

const KEY = 'diambar-farmer-withdrawals';

const SEED: WithdrawalRequest[] = [
  {
    id: 'w1',
    amount: 125_000,
    method: 'wave',
    accountLabel: 'Wave · 77 123 45 67',
    status: 'completed',
    requestedAt: '2025-05-20T10:00:00',
    completedAt: '2025-05-20T14:30:00',
    reference: 'RET-2025-0042',
  },
  {
    id: 'w2',
    amount: 89_500,
    method: 'orange_money',
    accountLabel: 'Orange Money · 78 200 33 44',
    status: 'completed',
    requestedAt: '2025-05-15T09:00:00',
    completedAt: '2025-05-15T16:00:00',
    reference: 'RET-2025-0038',
  },
  {
    id: 'w3',
    amount: 45_000,
    method: 'wave',
    accountLabel: 'Wave · 77 123 45 67',
    status: 'processing',
    requestedAt: '2025-05-23T08:00:00',
    reference: 'RET-2025-0045',
  },
];

export function loadWithdrawals(): WithdrawalRequest[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as WithdrawalRequest[];
    localStorage.setItem(KEY, JSON.stringify(SEED));
    return SEED;
  } catch {
    return SEED;
  }
}

export function requestWithdrawal(
  amount: number,
  method: WithdrawalRequest['method'],
  accountLabel: string,
): WithdrawalRequest {
  const entry: WithdrawalRequest = {
    id: `w-${Date.now()}`,
    amount,
    method,
    accountLabel,
    status: 'pending',
    requestedAt: new Date().toISOString(),
    reference: `RET-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
  };
  const next = [entry, ...loadWithdrawals()];
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent('diambar-withdrawals'));
  return entry;
}

export function subscribeWithdrawals(cb: () => void): () => void {
  const h = () => cb();
  window.addEventListener('diambar-withdrawals', h);
  return () => window.removeEventListener('diambar-withdrawals', h);
}

export const WITHDRAWAL_STATUS_LABELS: Record<WithdrawalStatus, string> = {
  pending: 'En attente',
  processing: 'En cours',
  completed: 'Versé',
  failed: 'Échoué',
};
