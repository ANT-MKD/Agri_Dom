import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, Tractor, UtensilsCrossed, Truck, Wallet, HelpCircle } from 'lucide-react';
import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { HELP_ARTICLES, type HelpCategory } from '@/data/content/public-pages';
import { DEMO_FAQ } from '@/data/mock/demo';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const CATEGORIES: { id: HelpCategory; label: string; icon: typeof HelpCircle }[] = [
  { id: 'all', label: 'Tout', icon: HelpCircle },
  { id: 'general', label: 'Général', icon: BookOpen },
  { id: 'farmer', label: 'Agriculteur', icon: Tractor },
  { id: 'restaurant', label: 'Restaurant', icon: UtensilsCrossed },
  { id: 'driver', label: 'Livreur', icon: Truck },
  { id: 'payment', label: 'Paiements', icon: Wallet },
];

export default function HelpPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<HelpCategory>('all');
  const [expanded, setExpanded] = useState<string | null>(null);

  const articles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HELP_ARTICLES.filter((a) => {
      if (category !== 'all' && a.category !== category) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.body.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const faqMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return DEMO_FAQ.filter(
      (f) =>
        f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q),
    ).slice(0, 5);
  }, [query]);

  return (
    <PublicPageLayout
      title="Centre d'aide"
      subtitle="Guides par rôle, recherche instantanée et lien vers le support — sans connexion requise."
      narrow={false}
    >
      <div className="relative mb-8">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un sujet (commande, paiement, livraison…)"
          className="pl-11"
          aria-label="Rechercher dans l'aide"
        />
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            className={cn(
              'inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-colors',
              category === c.id
                ? 'border-emerald-500 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400'
                : 'border-subtle text-secondary hover:border-emerald-500/40',
            )}
          >
            <c.icon className="h-4 w-4" />
            {c.label}
          </button>
        ))}
      </div>

      {faqMatches.length > 0 && (
        <div className="card-surface mb-8 p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted">FAQ associée</p>
          <ul className="mt-3 space-y-3">
            {faqMatches.map((f) => (
              <li key={f.id}>
                <p className="font-medium text-primary">{f.question}</p>
                <p className="mt-1 text-sm text-secondary">{f.answer}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-3">
        {articles.length === 0 ? (
          <div className="card-surface py-12 text-center">
            <p className="text-secondary">Aucun article ne correspond à votre recherche.</p>
            <Button className="mt-4" variant="outline" asChild>
              <Link to={PUBLIC_ROUTES.contact}>Contacter le support</Link>
            </Button>
          </div>
        ) : (
          articles.map((article) => {
            const open = expanded === article.id;
            return (
              <article key={article.id} className="card-surface overflow-hidden">
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-4 p-5 text-left"
                  onClick={() => setExpanded(open ? null : article.id)}
                  aria-expanded={open}
                >
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      {article.category}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-semibold text-primary">
                      {article.title}
                    </h2>
                    <p className="mt-1 text-sm text-muted">{article.summary}</p>
                  </div>
                  <span className="text-xl text-muted">{open ? '−' : '+'}</span>
                </button>
                {open && (
                  <div className="border-t border-subtle px-5 pb-5 pt-0">
                    <p className="text-sm leading-relaxed text-secondary">{article.body}</p>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      <div className="card-surface mt-10 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display font-semibold text-primary">Besoin d&apos;un humain ?</p>
          <p className="mt-1 text-sm text-secondary">
            Notre équipe répond du lundi au samedi, 8h–20h (GMT).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link to={PUBLIC_ROUTES.contact}>Nous contacter</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to={`${PUBLIC_ROUTES.home}#faq`}>FAQ sur l&apos;accueil</Link>
          </Button>
        </div>
      </div>
    </PublicPageLayout>
  );
}
