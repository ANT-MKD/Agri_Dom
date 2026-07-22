import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import { LEGAL_MENTIONS } from '@/data/content/marketing';

export default function LegalMentionsPage() {
  const rows = [
    ['Raison sociale', LEGAL_MENTIONS.company],
    ['Siège social', LEGAL_MENTIONS.headquarters],
    ['NINEA', LEGAL_MENTIONS.ninea],
    ['Registre du commerce', LEGAL_MENTIONS.rcs],
    ['Direction', LEGAL_MENTIONS.director],
    ['Hébergement', LEGAL_MENTIONS.host],
    ['Contact', LEGAL_MENTIONS.contact],
  ];

  return (
    <PublicPageLayout
      title="Mentions légales"
      subtitle="Informations légales relatives à l'édition du site DIAMBAR AGRO."
    >
      <div className="card-surface overflow-hidden">
        <table className="w-full text-sm">
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} className="border-b border-subtle last:border-0">
                <th className="w-1/3 bg-surface px-4 py-3 text-left font-medium text-primary">
                  {label}
                </th>
                <td className="px-4 py-3 text-secondary">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-sm text-muted leading-relaxed">
        Directeur de la publication : direction générale DIAMBAR AGRO. Pour toute réclamation,
        utilisez le formulaire de contact ou l&apos;adresse email ci-dessus.
      </p>
    </PublicPageLayout>
  );
}
