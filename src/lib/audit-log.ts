import type { UserRole } from '@/types';

export interface AuditLogEntry {
  id: string;
  at: string;
  actor: string;
  actorRole: UserRole | 'system';
  action: string;
  target?: string;
}

const STORAGE_KEY = 'diambar-audit-log';
const CHANNEL = 'diambar-audit-update';

export function loadAuditLogs(): AuditLogEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AuditLogEntry[];
  } catch {
    /* ignore */
  }
  return [];
}

export function appendAuditLog(
  action: string,
  actor = 'Admin Diambar',
  actorRole: UserRole | 'system' = 'admin',
  target?: string,
): AuditLogEntry[] {
  const entry: AuditLogEntry = {
    id: `al${Date.now()}`,
    at: new Date().toISOString(),
    actor,
    actorRole,
    action,
    target,
  };
  const next = [entry, ...loadAuditLogs()].slice(0, 200);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent(CHANNEL));
  return next;
}

export function subscribeAuditLogs(listener: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  const onCustom = () => listener();
  window.addEventListener('storage', onStorage);
  window.addEventListener(CHANNEL, onCustom);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CHANNEL, onCustom);
  };
}
