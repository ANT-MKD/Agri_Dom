import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, Lock, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { AuthSplitLayout } from '@/features/auth/components/AuthSplitLayout';
import { useAuth } from '@/app/providers/useAuth';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { getDashboardPath } from '@/features/auth/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success && result.role) {
      navigate(getDashboardPath(result.role));
    } else {
      setError(result.error ?? 'Erreur de connexion');
    }
  };

  return (
    <AuthSplitLayout>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[400px]"
      >
        <h1 className="font-display text-3xl font-bold text-primary">Bon retour 👋</h1>
        <p className="mt-2 text-sm text-secondary">
          Connectez-vous à votre espace Diambar Agro
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input
                id="email"
                type="email"
                placeholder="vous@exemple.sn"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
                required
                error={!!error}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="password">Mot de passe</Label>
            <div className="relative">
              <Lock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10 pl-10"
                required
                error={!!error}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-primary"
                aria-label={showPassword ? 'Masquer' : 'Afficher'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500">{error}</p>
          )}

          <div className="flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center gap-2 text-secondary">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded border-default accent-emerald-600"
              />
              Se souvenir de moi
            </label>
            <Link
              to={PUBLIC_ROUTES.forgotPassword}
              className="text-accent hover:underline"
            >
              Mot de passe oublié ?
            </Link>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Connexion...
              </>
            ) : (
              'Se connecter'
            )}
          </Button>

          <div className="relative flex items-center gap-4 py-2">
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
            <span className="text-xs text-muted">ou continuer avec</span>
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
          </div>

          <Button type="button" variant="ghost" className="w-full gap-2">
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continuer avec Google
          </Button>

          <Button type="button" variant="ghost" className="w-full gap-2">
            <Phone className="h-4 w-4" />
            Continuer avec numéro de téléphone
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-secondary">
          Pas encore de compte ?{' '}
          <Link to={PUBLIC_ROUTES.register} className="font-medium text-accent hover:underline">
            Créer un compte →
          </Link>
        </p>

        <p className="mt-4 rounded-lg border border-subtle bg-surface p-3 text-xs text-muted">
          <strong className="text-secondary">Démo restaurant :</strong> baobab@diambar.sn / demo1234
          <br />
          <strong className="text-secondary">Agriculteur :</strong> mamadou@diambar.sn / demo1234 ·{' '}
          <strong className="text-secondary">Livreur :</strong> oumar@diambar.sn / demo1234
        </p>
      </motion.div>
    </AuthSplitLayout>
  );
}
