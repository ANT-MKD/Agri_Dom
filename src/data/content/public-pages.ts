/** Contenu statique des pages publiques (présentation fournisseur, sans API) */

export type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'objet',
    title: '1. Objet',
    paragraphs: [
      'Les présentes Conditions Générales d\'Utilisation (CGU) régissent l\'accès et l\'utilisation de la plateforme DIAMBAR AGRO, éditée pour connecter agriculteurs, restaurants et livreurs au Sénégal.',
      'En créant un compte ou en utilisant le service, vous acceptez ces CGU dans leur intégralité.',
    ],
  },
  {
    id: 'roles',
    title: '2. Rôles et responsabilités',
    paragraphs: ['La plateforme met en relation plusieurs types d\'utilisateurs :'],
    bullets: [
      'Agriculteurs : publication de produits, gestion des stocks, préparation des commandes.',
      'Restaurants : commande de produits frais, suivi des livraisons, paiement des achats.',
      'Livreurs partenaires : prise en charge et livraison des commandes assignées.',
      'Administrateur : modération, validation des comptes, gestion des litiges.',
    ],
  },
  {
    id: 'commandes',
    title: '3. Commandes et annulations',
    paragraphs: [
      'Une commande est ferme après confirmation par l\'agriculteur. Le restaurant peut annuler tant que le statut reste « en attente ».',
      'En cas de refus ou de rupture de stock, l\'agriculteur doit notifier le restaurant dans les meilleurs délais. Les remboursements suivent la politique de litiges (section 7).',
    ],
  },
  {
    id: 'paiements',
    title: '4. Paiements et commissions',
    paragraphs: [
      'Les paiements s\'effectuent via Wave, Orange Money, Free Money ou espèces selon les options activées. Une commission de plateforme (5 % à 15 % selon l\'offre) est prélevée sur chaque transaction réussie.',
      'Les reversements aux agriculteurs et livreurs interviennent après confirmation de livraison, sous 24 à 48 h ouvrées, sur le compte mobile money renseigné.',
    ],
  },
  {
    id: 'qualite',
    title: '5. Qualité des produits',
    paragraphs: [
      'Les agriculteurs garantissent la conformité des produits (fraîcheur, poids, étiquetage). Les restaurants disposent d\'un délai de 2 heures après livraison pour signaler un écart.',
      'DIAMBAR AGRO peut suspendre un compte en cas de réclamations répétées ou de non-conformité avérée.',
    ],
  },
  {
    id: 'donnees',
    title: '6. Données personnelles',
    paragraphs: [
      'Le traitement des données est décrit dans notre Politique de confidentialité. Vous disposez d\'un droit d\'accès, de rectification et de suppression en contactant notre équipe.',
    ],
  },
  {
    id: 'litiges',
    title: '7. Litiges',
    paragraphs: [
      'Tout différend relatif à une commande doit être signalé via l\'espace litiges ou le centre d\'aide. L\'équipe DIAMBAR AGRO s\'engage à une première réponse sous 4 h ouvrées.',
      'À défaut d\'accord amiable, les tribunaux de Dakar sont seuls compétents.',
    ],
  },
  {
    id: 'modification',
    title: '8. Modification des CGU',
    paragraphs: [
      'Nous pouvons mettre à jour ces CGU. Les utilisateurs seront informés par email ou notification in-app. La poursuite de l\'utilisation vaut acceptation des nouvelles conditions.',
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'responsable',
    title: '1. Responsable du traitement',
    paragraphs: [
      'DIAMBAR AGRO, dont le siège est situé à Dakar (Sénégal), est responsable du traitement des données collectées via la plateforme.',
      'Contact DPO / confidentialité : privacy@diambar-agro.sn',
    ],
  },
  {
    id: 'collecte',
    title: '2. Données collectées',
    paragraphs: ['Nous collectons uniquement les données nécessaires au service :'],
    bullets: [
      'Identité : nom, email, téléphone, ville, rôle.',
      'Professionnelles : documents KYC (CNI, photos exploitation), numéros mobile money.',
      'Commandes : historique, adresses de livraison, montants, statuts.',
      'Techniques : logs de connexion, préférences thème, préférences notifications.',
      'Géolocalisation : position du livreur pendant une mission active (avec consentement).',
    ],
  },
  {
    id: 'finalites',
    title: '3. Finalités',
    paragraphs: [
      'Exécution des contrats (mise en relation, livraison, paiement), sécurité des comptes, support client, amélioration du service et statistiques agrégées anonymisées.',
      'Marketing : uniquement avec votre consentement explicite (désactivable dans les paramètres).',
    ],
  },
  {
    id: 'conservation',
    title: '4. Durée de conservation',
    paragraphs: [
      'Compte actif : durée de la relation contractuelle + 3 ans pour les obligations comptables.',
      'Documents KYC : 5 ans après clôture du compte, sauf obligation légale contraire.',
      'Messages et litiges : 2 ans après résolution.',
    ],
  },
  {
    id: 'partage',
    title: '5. Partage des données',
    paragraphs: [
      'Les données de commande sont partagées entre les parties concernées (restaurant, agriculteur, livreur assigné, support admin).',
      'Nous ne vendons pas vos données. Les sous-traitants (hébergement, SMS, paiement) sont soumis à des clauses de confidentialité strictes.',
    ],
  },
  {
    id: 'droits',
    title: '6. Vos droits',
    paragraphs: [
      'Conformément à la loi sénégalaise sur les données personnelles, vous pouvez demander l\'accès, la rectification, l\'effacement, la limitation ou vous opposer à certains traitements.',
      'Réclamation : autorité de protection des données personnelles du Sénégal (CDP).',
    ],
  },
  {
    id: 'cookies',
    title: '7. Cookies et stockage local',
    paragraphs: [
      'La version démo utilise le stockage local du navigateur (session, préférences). En production, un bandeau cookies précisera les traceurs analytics éventuels.',
    ],
  },
  {
    id: 'securite',
    title: '8. Sécurité',
    paragraphs: [
      'Chiffrement HTTPS, sessions signées, contrôle d\'accès par rôle. En cas de violation de données, notification dans les délais réglementaires.',
    ],
  },
];

export type HelpCategory = 'all' | 'general' | 'farmer' | 'restaurant' | 'driver' | 'payment';

export const HELP_ARTICLES: {
  id: string;
  category: Exclude<HelpCategory, 'all'>;
  title: string;
  summary: string;
  body: string;
}[] = [
  {
    id: 'h1',
    category: 'general',
    title: 'Créer un compte',
    summary: 'Inscription par rôle en 4 étapes avec vérification téléphone.',
    body: 'Choisissez votre rôle (agriculteur, restaurant, livreur), renseignez vos coordonnées, téléversez les documents requis puis validez le code OTP. Un parcours d\'onboarding vous guide ensuite vers votre tableau de bord.',
  },
  {
    id: 'h2',
    category: 'farmer',
    title: 'Publier un produit',
    summary: 'Catalogue, prix au kg, stock et disponibilité.',
    body: 'Depuis Produits > Nouveau, ajoutez nom, catégorie, prix FCFA/kg, stock et photo. Les restaurants voient votre catalogue en temps réel. Pensez à mettre à jour le stock après chaque récolte.',
  },
  {
    id: 'h3',
    category: 'farmer',
    title: 'Accepter ou refuser une commande',
    summary: 'Délai de réponse et impact sur la réputation.',
    body: 'Chaque nouvelle commande apparaît avec statut « en attente ». Acceptez pour lancer la préparation ou refusez en indiquant un motif (rupture, qualité, délai). Un refus répété peut déclencher une revue admin.',
  },
  {
    id: 'h4',
    category: 'restaurant',
    title: 'Passer une commande',
    summary: 'Catalogue, panier multi-agriculteurs, checkout.',
    body: 'Parcourez le catalogue par filière, ajoutez au panier (kg), puis validez livraison, créneau et paiement. Une commande distincte est créée par agriculteur.',
  },
  {
    id: 'h5',
    category: 'restaurant',
    title: 'Suivre une livraison',
    summary: 'Carte GPS et timeline de statut.',
    body: 'Une fois le livreur assigné, ouvrez Suivi livraison pour voir la position estimée et les étapes : préparation, en route, livrée.',
  },
  {
    id: 'h6',
    category: 'driver',
    title: 'Prendre une mission',
    summary: 'Missions disponibles, preuve de livraison.',
    body: 'Consultez Missions, acceptez une course, suivez l\'itinéraire OSRM et saisissez le code de preuve à la remise. Vos gains apparaissent dans Revenus après validation.',
  },
  {
    id: 'h7',
    category: 'payment',
    title: 'Modes de paiement acceptés',
    summary: 'Wave, Orange Money, Free Money, espèces.',
    body: 'Le restaurant choisit son mode au checkout. Les agriculteurs renseignent leurs numéros dans Paramètres > Paiement. Les reversements sont simulés en démo et seront automatisés en production.',
  },
  {
    id: 'h8',
    category: 'payment',
    title: 'Comprendre la commission',
    summary: '10 % par défaut sur le panier (hors offre Premium).',
    body: 'La commission plateforme est affichée avant validation. L\'offre Pro réduit le taux. Les factures PDF détaillent sous-total, livraison et commission.',
  },
  {
    id: 'h9',
    category: 'general',
    title: 'Signaler un litige',
    summary: 'Délai de 2 h après livraison.',
    body: 'Depuis le détail de commande ou via le support, décrivez le problème (quantité, qualité, retard). L\'administrateur traite le dossier dans l\'espace Litiges.',
  },
  {
    id: 'h10',
    category: 'restaurant',
    title: 'Télécharger une facture',
    summary: 'PDF depuis Commandes ou Factures.',
    body: 'Chaque commande livrée génère une facture téléchargeable au format PDF pour votre comptabilité.',
  },
];

export const ABOUT_STATS = [
  { label: 'Producteurs partenaires', value: '120+' },
  { label: 'Restaurants actifs', value: '85+' },
  { label: 'Livraisons / mois', value: '2 400+' },
  { label: 'Zones couvertes', value: 'Dakar & Thiès' },
] as const;
