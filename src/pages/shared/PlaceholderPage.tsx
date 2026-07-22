import { Link } from 'react-router-dom';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { APP_NAME } from '@/lib/constants';

interface PlaceholderPageProps {
  title: string;
  phase: number;
}

export default function PlaceholderPage({ title, phase }: PlaceholderPageProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-base px-6 text-center">
      <p className="font-mono text-sm text-muted uppercase tracking-widest">Phase {phase}</p>
      <h1 className="font-display text-3xl font-bold text-primary">{title}</h1>
      <p className="max-w-md text-secondary">
        Cette section sera développée à l&apos;étape {phase}. Structure de routes déjà en place
        pour l&apos;intégration backend.
      </p>
      <Link
        to={PUBLIC_ROUTES.home}
        className="btn-primary rounded-xl px-6 py-3 font-medium text-white transition-transform active:scale-[0.98]"
      >
        Retour à l&apos;accueil — {APP_NAME}
      </Link>
    </div>
  );
}
