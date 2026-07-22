import { Link } from 'react-router-dom';
import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { HOW_IT_WORKS_STEPS } from '@/data/content/marketing';
import { Button } from '@/components/ui/button';

export default function HowItWorksPage() {
  return (
    <PublicPageLayout
      title="Comment ça marche"
      subtitle="Une chaîne courte entre le producteur, votre établissement et le livreur — pilotée depuis une seule plateforme."
    >
      <div className="space-y-12">
        {HOW_IT_WORKS_STEPS.map((block) => (
          <section key={block.role}>
            <h2 className="font-display text-xl font-semibold text-primary">{block.role}</h2>
            <ol className="mt-6 space-y-4">
              {block.steps.map((step, i) => (
                <li key={step.title} className="card-surface flex gap-4 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600/15 font-mono text-sm font-bold text-emerald-600">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-primary">{step.title}</h3>
                    <p className="mt-1 text-sm text-secondary leading-relaxed">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Button asChild>
          <Link to={PUBLIC_ROUTES.register}>Créer un compte</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to={PUBLIC_ROUTES.help}>Centre d&apos;aide</Link>
        </Button>
      </div>
    </PublicPageLayout>
  );
}
