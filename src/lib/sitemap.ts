import {
  ADMIN_ROUTES,
  DRIVER_ROUTES,
  FARMER_ROUTES,
  PUBLIC_ROUTES,
  RESTAURANT_ROUTES,
} from '@/app/routes/paths';

export type SitemapEntry = { label: string; path: string; group: string };

export const SITEMAP_ENTRIES: SitemapEntry[] = [
  { group: 'Public', label: 'Accueil', path: PUBLIC_ROUTES.home },
  { group: 'Public', label: 'Tarifs', path: PUBLIC_ROUTES.pricing },
  { group: 'Public', label: 'Comment ça marche', path: PUBLIC_ROUTES.howItWorks },
  { group: 'Public', label: 'Devenir partenaire', path: PUBLIC_ROUTES.partners },
  { group: 'Public', label: 'Devenir livreur', path: PUBLIC_ROUTES.driversJoin },
  { group: 'Public', label: 'À propos', path: PUBLIC_ROUTES.about },
  { group: 'Public', label: "Centre d'aide", path: PUBLIC_ROUTES.help },
  { group: 'Public', label: 'Contact', path: PUBLIC_ROUTES.contact },
  { group: 'Public', label: 'Statut plateforme', path: PUBLIC_ROUTES.status },
  { group: 'Légal', label: "Conditions d'utilisation", path: PUBLIC_ROUTES.terms },
  { group: 'Légal', label: 'Confidentialité', path: PUBLIC_ROUTES.privacy },
  { group: 'Légal', label: 'Mentions légales', path: PUBLIC_ROUTES.legalMentions },
  { group: 'Légal', label: 'Cookies', path: PUBLIC_ROUTES.cookies },
  { group: 'Compte', label: 'Connexion', path: PUBLIC_ROUTES.login },
  { group: 'Compte', label: 'Inscription', path: PUBLIC_ROUTES.register },
  { group: 'Agriculteur', label: 'Tableau de bord', path: FARMER_ROUTES.dashboard },
  { group: 'Agriculteur', label: 'Produits', path: FARMER_ROUTES.products },
  { group: 'Agriculteur', label: 'Revenus & retraits', path: FARMER_ROUTES.revenue },
  { group: 'Agriculteur', label: 'Abonnement', path: FARMER_ROUTES.subscription },
  { group: 'Restaurant', label: 'Catalogue', path: RESTAURANT_ROUTES.catalogue },
  { group: 'Restaurant', label: 'Commandes récurrentes', path: RESTAURANT_ROUTES.recurring },
  { group: 'Restaurant', label: 'Fournisseurs', path: RESTAURANT_ROUTES.suppliers },
  { group: 'Livreur', label: 'Accueil missions', path: DRIVER_ROUTES.home },
  { group: 'Admin', label: 'Tableau de bord', path: ADMIN_ROUTES.dashboard },
  { group: 'Admin', label: "Journal d'audit", path: ADMIN_ROUTES.audit },
];
