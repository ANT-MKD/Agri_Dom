import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { APP_NAME, APP_SLOGAN, CONTACT } from '@/lib/constants';
import { PUBLIC_ROUTES } from '@/app/routes/paths';

type FooterLink =
  | { label: string; to: string }
  | { label: string; href: string };

const PLATFORM_LINKS: FooterLink[] = [
  { label: 'À propos', to: PUBLIC_ROUTES.about },
  { label: 'Comment ça marche', to: PUBLIC_ROUTES.howItWorks },
  { label: 'Tarifs', to: PUBLIC_ROUTES.pricing },
  { label: 'Devenir partenaire', to: PUBLIC_ROUTES.partners },
  { label: 'Devenir livreur', to: PUBLIC_ROUTES.driversJoin },
  { label: 'Statut plateforme', to: PUBLIC_ROUTES.status },
];

const SUPPORT_LINKS = [
  { label: "Conditions d'utilisation", to: PUBLIC_ROUTES.terms },
  { label: 'Politique de confidentialité', to: PUBLIC_ROUTES.privacy },
  { label: 'Mentions légales', to: PUBLIC_ROUTES.legalMentions },
  { label: 'Cookies', to: PUBLIC_ROUTES.cookies },
  { label: "Centre d'aide", to: PUBLIC_ROUTES.help },
  { label: 'Plan du site', to: PUBLIC_ROUTES.sitemap },
  { label: 'Nous contacter', to: PUBLIC_ROUTES.contact },
];

export function LandingFooter() {
  return (
    <footer className="border-t border-subtle bg-void px-6 py-16 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-lg font-bold text-primary">{APP_NAME}</p>
          <p className="mt-1 text-sm text-accent">{APP_SLOGAN}</p>
          <p className="mt-4 text-sm text-secondary leading-relaxed">
            Plateforme de logistique alimentaire connectant le champ à la cuisine au Sénégal.
          </p>
          <div className="mt-6 flex gap-3">
            {[Facebook, Instagram, MessageCircle, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-default bg-surface text-muted transition-colors hover:bg-elevated hover:text-primary"
                aria-label="Réseau social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted">Plateforme</p>
          <ul className="mt-4 space-y-2">
            {PLATFORM_LINKS.map((link) => (
              <li key={link.label}>
                {'to' in link ? (
                  <Link to={link.to} className="text-sm text-secondary hover:text-primary">
                    {link.label}
                  </Link>
                ) : (
                  <a href={link.href} className="text-sm text-secondary hover:text-primary">
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted">Support</p>
          <ul className="mt-4 space-y-2">
            {SUPPORT_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="text-sm text-secondary hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-secondary">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="hover:text-primary">
                {CONTACT.email}
              </a>
            </li>
            <li>{CONTACT.phone}</li>
            <li>{CONTACT.address}</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-subtle pt-8 text-sm text-muted md:flex-row">
        <p>Copyright 2025 © Diambar Agro · Fait avec ❤️ au Sénégal</p>
        <Link to={PUBLIC_ROUTES.login} className="hover:text-primary">
          Se connecter
        </Link>
      </div>
    </footer>
  );
}
