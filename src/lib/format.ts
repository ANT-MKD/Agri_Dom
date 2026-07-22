/** Formate un montant en FCFA (XOF) avec séparateur d'espaces */
export function formatFCFA(amount: number): string {
  return `${amount.toLocaleString('fr-FR').replace(/\s/g, ' ')} FCFA`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString('fr-FR');
}

export function relativeTime(iso: string | Date): string {
  const date = typeof iso === 'string' ? new Date(iso) : iso;
  const diffMs = Date.now() - date.getTime();
  if (diffMs < 0) return "à l'instant";

  const diffMin = Math.floor(diffMs / 60_000);
  if (diffMin < 1) return "à l'instant";
  if (diffMin < 60) return `il y a ${diffMin} min`;

  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `il y a ${diffH} h`;

  const diffD = Math.floor(diffH / 24);
  if (diffD === 1) return 'hier';
  if (diffD < 7) return `il y a ${diffD} j`;

  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
}
