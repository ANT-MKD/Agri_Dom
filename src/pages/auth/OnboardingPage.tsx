import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Package, Search, Settings, Wallet } from 'lucide-react';
import { useAuth } from '@/app/providers/useAuth';
import { getDashboardPath } from '@/features/auth/utils';
import {
  FARMER_ROUTES,
  PUBLIC_ROUTES,
  RESTAURANT_ROUTES,
  DRIVER_ROUTES,
} from '@/app/routes/paths';
import type { UserRole } from '@/types';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { Link } from 'react-router-dom';
import { APP_NAME } from '@/lib/constants';

interface OnboardingData {
  role: UserRole;
  displayName: string;
  firstName: string;
}

const ONBOARDING_BY_ROLE: Record<
  UserRole,
  {
    title: (name: string) => string;
    subtitle: string;
    steps: { icon: typeof Check; label: string }[];
    cta: string;
    path: string;
  }
> = {
  farmer: {
    title: (name) => `Bienvenue ${name} ! Votre compte est créé ✓`,
    subtitle: 'Complétez ces étapes pour commencer à vendre',
    steps: [
      { icon: Settings, label: 'Complétez votre profil (photo, bio, certifications)' },
      { icon: Package, label: 'Ajoutez votre premier produit' },
      { icon: Wallet, label: 'Configurez Wave ou Orange Money' },
    ],
    cta: 'Commencer →',
    path: FARMER_ROUTES.dashboard,
  },
  restaurant: {
    title: () => 'Bienvenue ! Votre compte restaurant est créé ✓',
    subtitle: 'Découvrez le catalogue des producteurs locaux',
    steps: [
      { icon: Settings, label: 'Complétez le profil restaurant (horaires, photos)' },
      { icon: Search, label: 'Explorez le catalogue de produits' },
      { icon: Package, label: 'Passez votre première commande' },
    ],
    cta: 'Explorer le catalogue →',
    path: RESTAURANT_ROUTES.catalogue,
  },
  driver: {
    title: (name) => `Bienvenue ${name} ! Votre dossier est en cours de vérification ✓`,
    subtitle: 'Notre équipe vérifiera vos documents sous 24-48h',
    steps: [
      { icon: Wallet, label: 'Configurez votre wallet Wave' },
      { icon: Settings, label: 'Définissez vos disponibilités' },
      { icon: Package, label: 'Passez en ligne pour recevoir des missions' },
    ],
    cta: 'Configurer mon wallet →',
    path: DRIVER_ROUTES.home,
  },
  admin: {
    title: () => 'Bienvenue Admin ! Accès accordé ✓',
    subtitle: 'Vous avez le contrôle total de la plateforme',
    steps: [
      { icon: Settings, label: 'Configurez les paramètres plateforme' },
      { icon: Package, label: 'Validez les comptes en attente' },
      { icon: Search, label: 'Consultez le tableau de bord' },
    ],
    cta: 'Accéder au panneau admin →',
    path: getDashboardPath('admin'),
  },
};

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [data, setData] = useState<OnboardingData | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('diambar-onboarding');
    if (raw) {
      setData(JSON.parse(raw) as OnboardingData);
      sessionStorage.removeItem('diambar-onboarding');
      return;
    }
    if (user) {
      setData({
        role: user.role,
        displayName: user.displayName,
        firstName: user.firstName,
      });
    } else {
      navigate(PUBLIC_ROUTES.login);
    }
  }, [user, navigate]);

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
      </div>
    );
  }

  const config = ONBOARDING_BY_ROLE[data.role];
  const displayTitle =
    data.role === 'restaurant'
      ? `Bienvenue ${data.displayName} ! ✓`
      : config.title(data.firstName);

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-void p-6">
      <div className="absolute top-4 right-4 flex items-center gap-3">
        <Link to={PUBLIC_ROUTES.home} className="text-sm font-medium text-muted hover:text-primary">
          {APP_NAME}
        </Link>
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="card-surface w-full max-w-lg p-8 md:p-10"
      >
        <motion.div
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600/15"
        >
          <motion.svg
            viewBox="0 0 24 24"
            className="h-8 w-8 text-emerald-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.path
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            />
          </motion.svg>
        </motion.div>

        <h1 className="text-center font-display text-2xl font-bold text-primary">{displayTitle}</h1>
        <p className="mt-2 text-center text-secondary">{config.subtitle}</p>

        <ul className="mt-8 space-y-4">
          {config.steps.map((step, i) => (
            <motion.li
              key={step.label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="flex items-start gap-4 rounded-xl border border-subtle bg-surface p-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600/15 text-emerald-600">
                <step.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted">
                  Étape {i + 1}
                </p>
                <p className="mt-1 text-sm text-primary">{step.label}</p>
              </div>
            </motion.li>
          ))}
        </ul>

        <Button className="mt-8 w-full" onClick={() => navigate(config.path)}>
          {config.cta}
        </Button>
        <p className="mt-4 text-center text-sm text-muted">
          <Link to={PUBLIC_ROUTES.help} className="text-accent hover:underline">
            Consulter le guide de prise en main
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
