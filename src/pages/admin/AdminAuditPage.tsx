import { useEffect, useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { subscribeAuditLogs, type AuditLogEntry } from '@/lib/audit-log';

export default function AdminAuditPage() {
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);

  useEffect(() => {
    const load = () =>
      setLogs(JSON.parse(localStorage.getItem('diambar-audit-log') ?? '[]') as AuditLogEntry[]);
    load();
    return subscribeAuditLogs(load);
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Journal d'audit"
        subtitle="Traçabilité des actions sensibles sur la plateforme"
      />

      <div className="card-surface overflow-x-auto">
        {logs.length === 0 ? (
          <p className="p-8 text-center text-muted">Aucune entrée pour le moment.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-subtle text-left text-muted">
                <th className="p-3">Date</th>
                <th className="p-3">Action</th>
                <th className="p-3">Auteur</th>
                <th className="p-3">Rôle</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b border-subtle">
                  <td className="p-3 whitespace-nowrap text-muted">
                    {new Date(log.at).toLocaleString('fr-FR')}
                  </td>
                  <td className="p-3 text-primary">{log.action}</td>
                  <td className="p-3">{log.actor}</td>
                  <td className="p-3 capitalize">{log.actorRole}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
