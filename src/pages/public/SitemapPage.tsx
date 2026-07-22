import { Link } from 'react-router-dom';
import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import { SITEMAP_ENTRIES } from '@/lib/sitemap';

export default function SitemapPage() {
  const groups = [...new Set(SITEMAP_ENTRIES.map((e) => e.group))];

  return (
    <PublicPageLayout
      title="Plan du site"
      subtitle="Index des pages principales de la plateforme DIAMBAR AGRO."
    >
      <div className="grid gap-8 sm:grid-cols-2">
        {groups.map((group) => (
          <section key={group}>
            <h2 className="font-display text-lg font-semibold text-primary">{group}</h2>
            <ul className="mt-3 space-y-2">
              {SITEMAP_ENTRIES.filter((e) => e.group === group).map((e) => (
                <li key={e.path}>
                  <Link to={e.path} className="text-sm text-secondary hover:text-accent">
                    {e.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PublicPageLayout>
  );
}
