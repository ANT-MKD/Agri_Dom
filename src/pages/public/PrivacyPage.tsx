import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import { LegalSections } from '@/features/public/LegalSections';
import { PRIVACY_SECTIONS } from '@/data/content/public-pages';

export default function PrivacyPage() {
  return (
    <PublicPageLayout
      title="Politique de confidentialité"
      subtitle="Comment nous collectons, utilisons et protégeons vos données personnelles sur DIAMBAR AGRO."
    >
      <LegalSections sections={PRIVACY_SECTIONS} />
    </PublicPageLayout>
  );
}
