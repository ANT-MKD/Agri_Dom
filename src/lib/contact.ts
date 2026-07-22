/** Ouvre l'application téléphone (mobile) ou le client par défaut */
export function callContact(phone: string): void {
  const normalized = phone.replace(/[^\d+]/g, '');
  if (!normalized) return;
  window.location.href = `tel:${normalized}`;
}

export function contactThreadSearchParam(threadId: string): string {
  return `thread=${encodeURIComponent(threadId)}`;
}

export function messagesPathWithThread(basePath: string, threadId: string): string {
  return `${basePath}?${contactThreadSearchParam(threadId)}`;
}
