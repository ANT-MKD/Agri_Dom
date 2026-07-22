import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/useAuth';
import { loadSession, validateSession } from '@/lib/auth-session';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { getDashboardPath } from '@/features/auth/utils';
import type { UserRole } from '@/types';
import { Button } from '@/components/ui/button';

const ROLE_LABELS: Record<UserRole, string> = {
  farmer: 'agriculteur',
  restaurant: 'restaurant',
  driver: 'livreur',
  admin: 'administrateur',
};

interface RoleGuardProps {
  allowed: UserRole | UserRole[];
  children: React.ReactNode;
}

export function RoleGuard({ allowed, children }: RoleGuardProps) {
  const { user, isLoading, logout } = useAuth();
  const roles = Array.isArray(allowed) ? allowed : [allowed];

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
      </div>
    );
  }

  const session = loadSession();
  if (!user || !validateSession(session)) {
    return <Navigate to={PUBLIC_ROUTES.login} replace />;
  }

  if (!roles.includes(user.role) || session.user.role !== user.role) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base p-6">
        <div className="card-surface max-w-md p-8 text-center">
          <h1 className="font-display text-xl font-bold text-primary">Accès non autorisé</h1>
          <p className="mt-3 text-sm text-secondary">
            Vous êtes connecté en tant que{' '}
            <strong>{ROLE_LABELS[user.role]}</strong> ({user.email}). Cet espace est réservé aux{' '}
            {roles.map((r) => ROLE_LABELS[r]).join(' ou ')}.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Button variant="outline" onClick={logout}>
              Se déconnecter
            </Button>
            <Button asChild>
              <Link to={getDashboardPath(user.role)}>Mon tableau de bord</Link>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted">
            Compte restaurant démo : baobab@diambar.sn / demo1234
          </p>
        </div>
      </div>
    );
  }

  return children;
}
