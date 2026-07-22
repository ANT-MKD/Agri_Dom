import { AlertTriangle } from 'lucide-react';
import { useAuth } from '@/app/providers/useAuth';
import { DEFAULT_ADMIN_SETTINGS } from '@/data/mock/admin';

function isMaintenanceOn(): boolean {
  try {
    const raw = localStorage.getItem('diambar-admin-data');
    if (!raw) return DEFAULT_ADMIN_SETTINGS.maintenance;
    const parsed = JSON.parse(raw) as { settings?: { maintenance?: boolean } };
    return parsed.settings?.maintenance ?? false;
  } catch {
    return false;
  }
}

/** Bandeau affiché aux espaces métier quand l'admin active le mode maintenance */
export function MaintenanceBanner() {
  const { user } = useAuth();
  if (!user || user.role === 'admin') return null;
  if (!isMaintenanceOn()) return null;

  return (
    <div className="flex items-center gap-2 border-b border-amber-500/40 bg-amber-500/10 px-4 py-2 text-sm text-amber-800 dark:text-amber-200">
      <AlertTriangle className="h-4 w-4 shrink-0" />
      <p>
        <strong>Mode maintenance</strong> — les nouvelles commandes sont temporairement suspendues.
      </p>
    </div>
  );
}
