import { Link } from 'react-router-dom';
import { Home, SearchX } from 'lucide-react';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-base px-6 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600">
        <SearchX className="h-8 w-8" />
      </div>
      <h1 className="mt-6 font-display text-3xl font-bold text-primary">Page introuvable</h1>
      <p className="mt-2 max-w-md text-secondary">
        Cette adresse n&apos;existe pas ou a été déplacée. Retournez à l&apos;accueil pour continuer.
      </p>
      <Button asChild className="mt-8">
        <Link to={PUBLIC_ROUTES.home}>
          <Home className="mr-2 h-4 w-4" />
          Retour à l&apos;accueil
        </Link>
      </Button>
    </div>
  );
}
