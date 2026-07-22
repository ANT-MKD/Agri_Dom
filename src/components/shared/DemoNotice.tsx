import { Info } from 'lucide-react';

interface DemoNoticeProps {
  message?: string;
}

/** Bandeau visible sur les formulaires sans backend */
export function DemoNotice({
  message = 'Version démo — aucune donnée n’est envoyée au serveur. Utile pour la validation fournisseur avant intégration API.',
}: DemoNoticeProps) {
  return (
    <div
      className="flex gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-200"
      role="status"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0" />
      <p>{message}</p>
    </div>
  );
}
