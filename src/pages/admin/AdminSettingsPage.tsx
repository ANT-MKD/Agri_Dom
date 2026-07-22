import { useState } from 'react';
import { useToast } from '@/app/providers/useToast';
import { SettingsPageHeader } from '@/components/settings/SettingsPageHeader';
import { FieldRow } from '@/components/settings/FieldRow';
import { SettingsCard } from '@/components/settings/SettingsCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAdminData } from '@/features/admin/context/AdminDataProvider';
import { relativeTime } from '@/lib/format';

export default function AdminSettingsPage() {
  const { success } = useToast();
  const { settings, updateSettings, auditLogs } = useAdminData();
  const [notifs, setNotifs] = useState({
    newUsers: true,
    disputes: true,
    payments: true,
  });

  const savePlatform = () => {
    success('Paramètres plateforme enregistrés');
  };

  const savePlatformField = (patch: Parameters<typeof updateSettings>[0]) => {
    updateSettings(patch);
    success('Paramètre mis à jour');
  };

  return (
    <div className="space-y-6">
      <SettingsPageHeader subtitle="Configuration globale de la plateforme" />

      <Tabs defaultValue="platform" accent="violet">
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="platform">Plateforme</TabsTrigger>
          <TabsTrigger value="notifications">Alertes admin</TabsTrigger>
          <TabsTrigger value="audit">Journal d&apos;audit</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
        </TabsList>

        <TabsContent value="platform">
          <SettingsCard
            title="Paramètres généraux"
            description="Visibles sur l'ensemble des espaces."
            onSave={savePlatform}
          >
            <FieldRow label="Nom de la plateforme">
              <Input
                value={settings.name}
                onChange={(e) => updateSettings({ name: e.target.value })}
              />
            </FieldRow>
            <FieldRow label="Commission plateforme (%)">
              <Input
                type="number"
                value={String(settings.commissionPercent)}
                onChange={(e) =>
                  updateSettings({ commissionPercent: Number(e.target.value) || 0 })
                }
              />
            </FieldRow>
            <FieldRow label="Frais livraison / km (FCFA)">
              <Input
                type="number"
                value={String(settings.deliveryFeePerKm)}
                onChange={(e) =>
                  updateSettings({ deliveryFeePerKm: Number(e.target.value) || 0 })
                }
              />
            </FieldRow>
            <FieldRow label="Email support">
              <Input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => updateSettings({ supportEmail: e.target.value })}
              />
            </FieldRow>
            <div className="flex items-center justify-between rounded-xl border border-subtle p-4">
              <div>
                <p className="font-medium text-primary">Mode maintenance</p>
                <p className="text-sm text-muted">Bloque les nouvelles commandes côté restaurant</p>
              </div>
              <Switch
                checked={settings.maintenance}
                onCheckedChange={(v) => savePlatformField({ maintenance: v })}
              />
            </div>
          </SettingsCard>
        </TabsContent>

        <TabsContent value="notifications">
          <SettingsCard title="Alertes administrateur" onSave={() => success('Préférences alertes enregistrées')}>
            {(
              [
                ['newUsers', 'Nouveaux comptes', 'Validation agriculteur / livreur'],
                ['disputes', 'Litiges', 'Signalements et tickets urgents'],
                ['payments', 'Paiements', 'Échecs Wave / Orange Money'],
              ] as const
            ).map(([key, title, desc]) => (
              <div
                key={key}
                className="flex items-center justify-between rounded-xl border border-subtle p-4"
              >
                <div>
                  <p className="font-medium text-primary">{title}</p>
                  <p className="text-sm text-muted">{desc}</p>
                </div>
                <Switch
                  checked={notifs[key]}
                  onCheckedChange={() =>
                    setNotifs((n) => ({ ...n, [key]: !n[key] }))
                  }
                />
              </div>
            ))}
          </SettingsCard>
        </TabsContent>

        <TabsContent value="audit">
          <div className="card-surface overflow-hidden">
            <div className="border-b border-subtle p-5">
              <h3 className="font-semibold text-primary">Journal d&apos;audit</h3>
              <p className="text-sm text-muted">
                Actions sensibles enregistrées localement (200 dernières entrées).
              </p>
            </div>
            {auditLogs.length === 0 ? (
              <p className="p-8 text-center text-sm text-muted">Aucune action enregistrée pour le moment.</p>
            ) : (
              <ul className="max-h-[480px] divide-y divide-subtle overflow-y-auto">
                {auditLogs.map((log) => (
                  <li key={log.id} className="px-5 py-3">
                    <p className="text-sm text-primary">{log.action}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {log.actor}
                      {log.target && ` · ${log.target}`}
                      {' · '}
                      {relativeTime(log.at)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </TabsContent>

        <TabsContent value="security">
          <SettingsCard title="Accès administrateur" description="Réservé à l'équipe DIAMBAR." onSave={savePlatform}>
            <FieldRow label="Code d'accès inscription admin">
              <Input value="DIAMBAR2025" readOnly className="bg-elevated font-mono" />
            </FieldRow>
            <p className="text-sm text-muted">
              Les comptes admin sont créés via inscription avec code secret ou invitation directe.
            </p>
            <Button type="button" variant="outline" className="mt-2">
              Régénérer le code (démo)
            </Button>
          </SettingsCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
