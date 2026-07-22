import { PRICING_PLANS } from '@/data/mock/demo';

export { PRICING_PLANS };

export const HOW_IT_WORKS_STEPS = [
  {
    role: 'Agriculteur',
    steps: [
      { title: 'Inscription & validation', desc: 'Créez votre compte, envoyez CNI et preuves d\'exploitation. Validation sous 48 h.' },
      { title: 'Publiez votre catalogue', desc: 'Prix au kg, stocks, photos et disponibilité en temps réel.' },
      { title: 'Recevez les commandes', desc: 'Acceptez ou refusez, préparez les colis, suivez vos revenus et reversements.' },
    ],
  },
  {
    role: 'Restaurant',
    steps: [
      { title: 'Parcourez le catalogue', desc: 'Filtrez par filière, producteur vérifié ou zone de livraison.' },
      { title: 'Commandez en ligne', desc: 'Panier multi-producteurs, créneaux de livraison et paiement mobile money.' },
      { title: 'Suivez la livraison', desc: 'Timeline, carte GPS et factures PDF pour votre comptabilité.' },
    ],
  },
  {
    role: 'Livreur',
    steps: [
      { title: 'Rejoignez le réseau', desc: 'Permis, véhicule et pièce d\'identité vérifiés par l\'équipe.' },
      { title: 'Acceptez des missions', desc: 'Itinéraire optimisé, preuve de livraison et frais calculés automatiquement.' },
      { title: 'Encaissez vos courses', desc: 'Reversement Wave ou Orange Money après validation de la livraison.' },
    ],
  },
] as const;

export const PARTNER_BENEFITS = {
  farmer: [
    'Accès à des restaurants professionnels à Dakar et Thiès',
    'Paiement sous 24–48 h après livraison confirmée',
    'Gestion stock et analytics intégrés',
    'Visibilité badge « producteur vérifié »',
  ],
  restaurant: [
    'Produits frais traçables, direct producteur',
    'Commandes récurrentes et favoris',
    'Suivi GPS et support dédié',
    'Facturation centralisée',
  ],
} as const;

export const DRIVER_REQUIREMENTS = [
  'Permis de conduire valide (catégorie adaptée au véhicule)',
  'Carte d\'identité nationale',
  'Véhicule en bon état (moto, triporteur ou utilitaire)',
  'Compte Wave ou Orange Money actif',
  'Smartphone avec connexion internet',
] as const;

export const PLATFORM_STATUS = [
  { name: 'Application web', status: 'operational' as const },
  { name: 'Catalogue & commandes', status: 'operational' as const },
  { name: 'Suivi livraisons', status: 'operational' as const },
  { name: 'Paiements Wave', status: 'operational' as const },
  { name: 'Paiements Orange Money', status: 'operational' as const },
  { name: 'Notifications SMS', status: 'degraded' as const },
];

export const LEGAL_MENTIONS = {
  company: 'DIAMBAR AGRO SARL (en cours d\'immatriculation)',
  headquarters: 'Dakar, Sénégal',
  ninea: 'À compléter',
  rcs: 'À compléter',
  director: 'Direction générale — DIAMBAR AGRO',
  host: 'Hébergement à préciser lors du déploiement production',
  contact: 'contact@diambar-agro.sn',
};
