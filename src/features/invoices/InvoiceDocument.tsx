import { DIAMBAR_COMPANY } from '@/data/mock/company';
import { formatFCFA } from '@/lib/format';
import type { InvoiceDocumentData } from '@/types/invoice';

interface InvoiceDocumentProps {
  data: InvoiceDocumentData;
  className?: string;
}

function formatDateFr(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function InvoiceDocument({ data, className }: InvoiceDocumentProps) {
  const dueLabel = formatDateFr(data.dueDate);
  const issueLabel = formatDateFr(data.issueDate);

  return (
    <article
      className={className}
      style={{
        fontFamily: "'DM Sans', system-ui, sans-serif",
        color: '#111827',
        backgroundColor: '#ffffff',
        width: '794px',
        minHeight: '1123px',
        padding: '48px 56px',
        boxSizing: 'border-box',
      }}
    >
      {/* En-tête */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1
            style={{
              fontFamily: "'Clash Display', system-ui, sans-serif",
              fontSize: '36px',
              fontWeight: 700,
              margin: 0,
              letterSpacing: '-0.02em',
            }}
          >
            Facture
          </h1>
          <dl style={{ marginTop: '28px', fontSize: '13px', lineHeight: 1.7 }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <dt style={{ color: '#6b7280', minWidth: '140px' }}>Numéro de facture</dt>
              <dd style={{ margin: 0, fontWeight: 500 }}>{data.number}</dd>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <dt style={{ color: '#6b7280', minWidth: '140px' }}>Date d&apos;émission</dt>
              <dd style={{ margin: 0 }}>{issueLabel}</dd>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <dt style={{ color: '#6b7280', minWidth: '140px' }}>Date d&apos;échéance</dt>
              <dd style={{ margin: 0 }}>{dueLabel}</dd>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <dt style={{ color: '#6b7280', minWidth: '140px' }}>Commande</dt>
              <dd style={{ margin: 0 }}>{data.orderReference}</dd>
            </div>
          </dl>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p
            style={{
              fontFamily: "'Clash Display', system-ui, sans-serif",
              fontSize: '22px',
              fontWeight: 700,
              color: '#059669',
              margin: 0,
            }}
          >
            DIAMBAR AGRO
          </p>
          <p style={{ fontSize: '11px', color: '#6b7280', marginTop: '4px' }}>Logistique alimentaire</p>
        </div>
      </header>

      {/* Adresses */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '48px',
          marginTop: '40px',
          fontSize: '13px',
          lineHeight: 1.65,
        }}
      >
        <div>
          <p style={{ fontWeight: 600, margin: '0 0 8px' }}>{data.issuer.name}</p>
          <p style={{ margin: 0, color: '#374151' }}>{data.issuer.address}</p>
          <p style={{ margin: '4px 0 0' }}>{data.issuer.email}</p>
          <p style={{ margin: '4px 0 0', color: '#6b7280', fontSize: '12px' }}>{data.issuer.taxId}</p>
        </div>
        <div>
          <p style={{ color: '#6b7280', margin: '0 0 8px' }}>Destinataire</p>
          <p style={{ fontWeight: 600, margin: 0 }}>{data.recipient.name}</p>
          <p style={{ margin: '4px 0 0', color: '#374151' }}>{data.recipient.address}</p>
          <p style={{ margin: '4px 0 0' }}>{data.recipient.country}</p>
          <p style={{ margin: '4px 0 0' }}>{data.recipient.email}</p>
        </div>
      </section>

      {/* Montant dû */}
      <section style={{ marginTop: '40px' }}>
        <p
          style={{
            fontFamily: "'Clash Display', system-ui, sans-serif",
            fontSize: '20px',
            fontWeight: 700,
            margin: 0,
          }}
        >
          {data.status === 'paid'
            ? `${formatFCFA(data.totalTtc)} payés`
            : `${formatFCFA(data.amountDue)} dus le ${dueLabel}`}
        </p>
        {data.status === 'pending' && (
          <p style={{ marginTop: '8px', fontSize: '13px' }}>
            <span style={{ color: '#2563eb', textDecoration: 'underline', cursor: 'pointer' }}>
              Payer en ligne
            </span>
            <span style={{ color: '#6b7280' }}> · Wave, Orange Money ou virement</span>
          </p>
        )}
      </section>

      {/* Tableau */}
      <table
        style={{
          width: '100%',
          marginTop: '32px',
          borderCollapse: 'collapse',
          fontSize: '13px',
        }}
      >
        <thead>
          <tr style={{ borderTop: '1px solid #111827', borderBottom: '1px solid #111827' }}>
            <th style={{ textAlign: 'left', padding: '10px 0', fontWeight: 500 }}>Désignation</th>
            <th style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 500, width: '56px' }}>Qté</th>
            <th style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 500, width: '120px' }}>
              Prix unitaire HT
            </th>
            <th style={{ textAlign: 'right', padding: '10px 0', fontWeight: 500, width: '120px' }}>
              Montant HT
            </th>
          </tr>
        </thead>
        <tbody>
          {data.lines.map((line, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #e5e7eb' }}>
              <td style={{ padding: '14px 0', verticalAlign: 'top' }}>
                <p style={{ margin: 0, fontWeight: 500 }}>{line.description}</p>
                {line.subDescription && (
                  <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#6b7280' }}>
                    {line.subDescription}
                  </p>
                )}
              </td>
              <td style={{ textAlign: 'right', padding: '14px 8px', verticalAlign: 'top' }}>
                {line.qty} {line.unit}
              </td>
              <td style={{ textAlign: 'right', padding: '14px 8px', verticalAlign: 'top' }}>
                {formatFCFA(line.unitPriceHt)}
              </td>
              <td style={{ textAlign: 'right', padding: '14px 0', verticalAlign: 'top' }}>
                {formatFCFA(line.amountHt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totaux */}
      <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
        <dl style={{ width: '280px', fontSize: '13px', margin: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
            <dt style={{ color: '#6b7280' }}>Sous-total HT</dt>
            <dd style={{ margin: 0 }}>{formatFCFA(data.subtotalHt)}</dd>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
            <dt style={{ color: '#6b7280' }}>TVA ({Math.round(data.taxRate * 100)} %)</dt>
            <dd style={{ margin: 0 }}>{formatFCFA(data.taxAmount)}</dd>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '10px 0',
              borderTop: '1px solid #e5e7eb',
              fontWeight: 600,
            }}
          >
            <dt>Total TTC</dt>
            <dd style={{ margin: 0 }}>{formatFCFA(data.totalTtc)}</dd>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
            <dt style={{ fontWeight: 700 }}>Montant dû</dt>
            <dd style={{ margin: 0, fontWeight: 700 }}>
              {formatFCFA(data.status === 'paid' ? 0 : data.amountDue)} FCFA
            </dd>
          </div>
        </dl>
      </div>

      {/* Pied de page */}
      <footer
        style={{
          marginTop: 'auto',
          paddingTop: '80px',
          borderTop: '1px solid #e5e7eb',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '11px',
          color: '#9ca3af',
        }}
      >
        <span>
          NINEA {DIAMBAR_COMPANY.ninea} · RC {DIAMBAR_COMPANY.rc}
        </span>
        <span>Page 1 sur 1</span>
      </footer>
    </article>
  );
}
