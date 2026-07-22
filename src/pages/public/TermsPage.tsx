import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import { LegalSections } from '@/features/public/LegalSections';
import { TERMS_SECTIONS } from '@/data/content/public-pages';

export default function TermsPage() {
  return (
    <PublicPageLayout
      title="Conditions d'utilisation"
      subtitle="Cadre contractuel entre DIAMBAR AGRO et les utilisateurs de la plateforme (agriculteurs, restaurants, livreurs)."
    >
      <LegalSections sections={TERMS_SECTIONS} />
    </PublicPageLayout>
  );
}
