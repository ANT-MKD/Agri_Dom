import { Link } from 'react-router-dom';
import { Leaf, Target, Users, Zap } from 'lucide-react';
import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { ABOUT_STATS } from '@/data/content/public-pages';
import { APP_SLOGAN, APP_TAGLINE } from '@/lib/constants';
import { Button } from '@/components/ui/button';

const VALUES = [
  {
    icon: Leaf,
    title: 'Fraîcheur & traçabilité',
    text: 'Du champ au restaurant, chaque étape est visible : stock, préparation, livraison GPS.',
  },
  {
    icon: Users,
    title: 'Équité pour les producteurs',
    text: 'Paiement rapide, commission transparente et validation des exploitations.',
  },
  {
    icon: Zap,
    title: 'Rapidité urbaine',
    text: 'Créneaux de livraison, affectation livreur et notifications en temps réel.',
  },
  {
    icon: Target,
    title: 'Impact local',
    text: 'Réduire le gaspillage et circuits informels en connectant l\'économie sénégalaise.',
  },
];

export default function AboutPage() {
  return (
    <PublicPageLayout
      title="À propos de DIAMBAR AGRO"
      subtitle={APP_TAGLINE}
    >
      <div className="card-surface border-emerald-500/20 bg-emerald-600/5 p-6 md:p-8">
        <p className="font-display text-2xl font-bold text-primary">{APP_SLOGAN}</p>
        <p className="mt-3 max-w-2xl text-secondary leading-relaxed">
          DIAMBAR AGRO est une plateforme de logistique alimentaire pensée pour le Sénégal :
          elle relie les producteurs aux professionnels de la restauration via un réseau de
          livreurs vérifiés, avec paiements mobile money et pilotage depuis un seul outil.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ABOUT_STATS.map((stat) => (
          <div key={stat.label} className="card-surface p-5 text-center">
            <p className="font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 font-display text-xl font-semibold text-primary">Nos engagements</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {VALUES.map((v) => (
          <div key={v.title} className="card-surface flex gap-4 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-600">
              <v.icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-primary">{v.title}</h3>
              <p className="mt-1 text-sm text-secondary">{v.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card-surface mt-10 p-6 md:p-8">
        <h2 className="font-display text-xl font-semibold text-primary">Rejoindre le réseau</h2>
        <p className="mt-3 text-secondary leading-relaxed">
          Agriculteurs, restaurants et livreurs bénéficient d&apos;un espace dédié : catalogue,
          commandes, livraisons, paiements mobile money et support intégré. Créez votre compte pour
          accéder à la plateforme.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <Link to={PUBLIC_ROUTES.register}>Créer un compte</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to={PUBLIC_ROUTES.partners}>Devenir partenaire</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to={PUBLIC_ROUTES.contact}>Nous contacter</Link>
          </Button>
        </div>
      </div>
    </PublicPageLayout>
  );
}
