import { useState } from 'react';
import { Check, FileText, X } from 'lucide-react';
import type { VerificationDocument, VerificationDocStatus } from '@/types/admin';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

const STATUS_LABEL: Record<VerificationDocStatus, string> = {
  pending: 'En attente',
  approved: 'Validé',
  rejected: 'Refusé',
};

const STATUS_CLASS: Record<VerificationDocStatus, string> = {
  pending: 'bg-amber-500/15 text-amber-800 dark:text-amber-300',
  approved: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
  rejected: 'bg-red-500/15 text-red-700',
};

interface VerificationDossierPanelProps {
  documents: VerificationDocument[];
  adminNotes: string;
  onDocumentStatus: (docId: string, status: VerificationDocStatus) => void;
  onNotesChange: (notes: string) => void;
  onApproveAll: () => void;
  onRejectDossier: () => void;
  canApproveAccount: boolean;
  onApproveAccount: () => void;
  accountApproved: boolean;
}

export function VerificationDossierPanel({
  documents,
  adminNotes,
  onDocumentStatus,
  onNotesChange,
  onApproveAll,
  onRejectDossier,
  canApproveAccount,
  onApproveAccount,
  accountApproved,
}: VerificationDossierPanelProps) {
  const [selectedDoc, setSelectedDoc] = useState(documents[0]?.id ?? '');

  if (documents.length === 0) {
    return (
      <div className="card-surface p-8 text-center text-muted">
        Aucun document dans ce dossier.
      </div>
    );
  }

  const current = documents.find((d) => d.id === selectedDoc) ?? documents[0];

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="space-y-3 lg:col-span-2">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-primary">Dossier de vérification</h3>
          <Button type="button" size="sm" variant="outline" onClick={onApproveAll}>
            Tout valider
          </Button>
        </div>
        <ul className="space-y-2">
          {documents.map((doc) => (
            <li key={doc.id}>
              <button
                type="button"
                onClick={() => setSelectedDoc(doc.id)}
                className={cn(
                  'flex w-full items-center justify-between rounded-xl border p-3 text-left text-sm transition-colors',
                  selectedDoc === doc.id
                    ? 'border-violet-500 bg-violet-500/10'
                    : 'border-subtle hover:border-violet-500/40',
                )}
              >
                <span className="flex items-center gap-2 font-medium text-primary">
                  <FileText className="h-4 w-4 text-muted" />
                  {doc.label}
                </span>
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-[10px] font-medium',
                    STATUS_CLASS[doc.status],
                  )}
                >
                  {STATUS_LABEL[doc.status]}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="card-surface p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            Notes internes admin
          </p>
          <Textarea
            className="mt-2"
            rows={4}
            value={adminNotes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Observations, éléments à revoir, historique d'appel…"
          />
        </div>
      </div>

      <div className="space-y-4 lg:col-span-3">
        {current && (
          <div className="card-surface overflow-hidden">
            {current.previewUrl ? (
              <img
                src={current.previewUrl}
                alt=""
                className="h-48 w-full object-cover md:h-56"
              />
            ) : (
              <div className="flex h-48 items-center justify-center bg-surface text-muted">
                <FileText className="h-12 w-12 opacity-40" />
              </div>
            )}
            <div className="space-y-3 p-5">
              <div>
                <h4 className="font-semibold text-primary">{current.label}</h4>
                <p className="text-xs text-muted">
                  {current.fileName ?? 'Fichier joint'} ·{' '}
                  {new Date(current.uploadedAt).toLocaleString('fr-FR')}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  className="gap-1 bg-emerald-600 hover:bg-emerald-700"
                  onClick={() => onDocumentStatus(current.id, 'approved')}
                >
                  <Check className="h-3.5 w-3.5" />
                  Valider ce document
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="gap-1 text-red-600"
                  onClick={() => onDocumentStatus(current.id, 'rejected')}
                >
                  <X className="h-3.5 w-3.5" />
                  Refuser
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="card-surface flex flex-wrap gap-2 p-4">
          {!accountApproved && canApproveAccount && (
            <Button
              type="button"
              className="bg-violet-600 hover:bg-violet-700"
              onClick={onApproveAccount}
            >
              Valider le compte et activer
            </Button>
          )}
          {accountApproved && (
            <p className="text-sm text-emerald-600">Compte validé et actif sur la plateforme.</p>
          )}
          <Button type="button" variant="outline" className="text-red-600" onClick={onRejectDossier}>
            Rejeter le dossier
          </Button>
        </div>
      </div>
    </div>
  );
}
