import type { Driver, FaqItem, Farmer, PricingPlan, Product, Restaurant, Testimonial } from '@/types';

export const DEMO_FARMERS: Farmer[] = [
  {
    id: 'f1',
    name: 'Mamadou Diallo',
    location: 'Thiès',
    rating: 4.9,
    specialties: ['Légumes', 'Céréales'],
    verified: true,
    productCount: 8,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
  },
  {
    id: 'f2',
    name: 'Fatou Sow',
    location: 'Dakar Pikine',
    rating: 4.8,
    specialties: ['Volaille', 'Œufs'],
    verified: true,
    productCount: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
  },
  {
    id: 'f3',
    name: 'Ibrahima Ndoye',
    location: 'Mbour',
    rating: 4.7,
    specialties: ['Fruits de saison'],
    verified: true,
    productCount: 6,
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
  },
];

export const DEMO_RESTAURANTS: Restaurant[] = [
  { id: 'r1', name: 'Le Baobab', location: 'Dakar Plateau', type: 'Gastronomique', isPremium: true },
  { id: 'r2', name: 'Chez Aminata', location: 'Thiès Centre', type: 'Traditionnel' },
  { id: 'r3', name: 'Hôtel Téranga', location: 'Dakar', type: 'Hôtel 4 étoiles', isPremium: true },
];

export const DEMO_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Tomates rondes',
    category: 'legumes',
    pricePerKg: 850,
    farmerId: 'f1',
    farmerName: 'Mamadou Diallo',
    stockKg: 180,
    unit: 'kg',
    imageUrl: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=300&fit=crop',
    minOrderKg: 5,
  },
  {
    id: 'p2',
    name: 'Oignons violets',
    category: 'legumes',
    pricePerKg: 450,
    farmerId: 'f1',
    farmerName: 'Mamadou Diallo',
    stockKg: 250,
    unit: 'kg',
    imageUrl: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaef31?w=400&h=300&fit=crop',
  },
  {
    id: 'p3',
    name: 'Poulet fermier entier',
    category: 'volaille',
    pricePerKg: 3200,
    farmerId: 'f2',
    farmerName: 'Fatou Sow',
    stockKg: 45,
    unit: 'unité',
    imageUrl: 'https://images.unsplash.com/photo-1604503468501-0a1dd7228f2d?w=400&h=300&fit=crop',
  },
  {
    id: 'p4',
    name: 'Mangues Kent',
    category: 'fruits',
    pricePerKg: 600,
    farmerId: 'f3',
    farmerName: 'Ibrahima Ndoye',
    stockKg: 300,
    unit: 'kg',
    imageUrl: 'https://images.unsplash.com/photo-1553279768-865e37128f77?w=400&h=300&fit=crop',
  },
  {
    id: 'p5',
    name: 'Manioc',
    category: 'tubercules',
    pricePerKg: 350,
    farmerId: 'f1',
    farmerName: 'Mamadou Diallo',
    stockKg: 120,
    unit: 'kg',
    imageUrl: 'https://images.unsplash.com/photo-1594282486552-05b4e808f13e?w=400&h=300&fit=crop',
  },
  {
    id: 'p6',
    name: 'Bissap séché',
    category: 'epices',
    pricePerKg: 1200,
    farmerId: 'f3',
    farmerName: 'Ibrahima Ndoye',
    stockKg: 30,
    unit: 'kg',
    imageUrl: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=400&h=300&fit=crop',
  },
];

export const DEMO_DRIVERS: Driver[] = [
  {
    id: 'd1',
    name: 'Oumar Ba',
    vehicle: 'Moto Yamaha',
    zones: ['Dakar', 'Thiès'],
    rating: 4.9,
    missionsCount: 234,
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
  },
  {
    id: 'd2',
    name: 'Cheikh Fall',
    vehicle: 'Camionnette',
    zones: ['Grand Dakar'],
    rating: 4.7,
    missionsCount: 189,
  },
];

export const LANDING_STATS = [
  { value: 23, suffix: '+', label: 'Agriculteurs' },
  { value: 38, suffix: '+', label: 'Restaurants' },
  { value: 97, suffix: '%', label: 'Livraisons réussies' },
  { value: 4.9, suffix: '★', label: 'Satisfaction' },
] as const;

export const PARTNER_LOGOS = [
  'Le Baobab',
  'Hôtel Téranga',
  'Marché de Thiès',
  'Coopérative Sénégal',
  'Wave',
  'Orange Money',
  'Chez Aminata',
];

export const DEMO_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Mamadou Diallo',
    role: 'Agriculteur',
    location: 'Thiès',
    rating: 5,
    text: "Avant j'allais au marché et je perdais des produits chaque semaine. Maintenant j'ai des commandes régulières. Mon revenu a augmenté de 35% en 3 mois.",
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    id: 't2',
    name: 'Aminata Ndiaye',
    role: 'Restaurant Chez Aminata',
    location: 'Thiès',
    rating: 5,
    text: 'Je commandais via des intermédiaires qui prenaient une marge énorme. Avec Diambar Agro je paie directement le producteur. Mes coûts ont baissé de 20%.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
  },
  {
    id: 't3',
    name: 'Oumar Ba',
    role: 'Livreur partenaire',
    location: 'Dakar',
    rating: 5,
    text: "L'application est simple et efficace. Les missions arrivent rapidement et je suis payé le jour même via Wave.",
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
  },
  {
    id: 't4',
    name: 'Ibrahima Sarr',
    role: 'Directeur, Hôtel Téranga',
    location: 'Dakar',
    rating: 5,
    text: 'Nous approvisionnons maintenant notre restaurant directement chez les producteurs locaux. Produits plus frais, traçabilité totale.',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
  },
];

export const DEMO_FAQ: FaqItem[] = [
  {
    id: 'q1',
    question: "Comment m'inscrire sur Diambar Agro ?",
    answer:
      'Cliquez sur « Commencer maintenant », choisissez votre rôle (Agriculteur, Restaurant ou Livreur) et suivez l\'onboarding guidé en 5 étapes. L\'inscription est gratuite.',
  },
  {
    id: 'q2',
    question: 'Quels sont les frais de la plateforme ?',
    answer:
      'La plateforme prélève une commission de 5% à 15% sur chaque commande selon le volume. Les frais de livraison varient de 1 000 à 5 000 FCFA selon la distance.',
  },
  {
    id: 'q3',
    question: 'Comment fonctionnent les paiements ?',
    answer:
      'Nous acceptons Wave, Orange Money, Free Money et les espèces. Les agriculteurs reçoivent leur argent sous 24h après livraison confirmée.',
  },
  {
    id: 'q4',
    question: 'Comment les agriculteurs sont-ils vérifiés ?',
    answer:
      'Chaque agriculteur soumet une pièce d\'identité, une preuve d\'exploitation et passe par un appel de vérification. Le processus prend 24 à 48h.',
  },
  {
    id: 'q5',
    question: 'Puis-je suivre ma livraison en temps réel ?',
    answer:
      'Oui, dès qu\'un livreur prend en charge votre commande, vous pouvez suivre sa position GPS depuis votre dashboard restaurant.',
  },
  {
    id: 'q6',
    question: 'Que se passe-t-il si les produits ne correspondent pas ?',
    answer:
      'Vous pouvez signaler un problème dans les 2h après livraison. Notre équipe intervient sous 4h pour remboursement ou remplacement.',
  },
  {
    id: 'q7',
    question: 'Diambar Agro couvre-t-il toute la région ?',
    answer:
      'Actuellement nous couvrons Dakar et Thiès. Extension prévue vers Mbour, Saint-Louis et Ziguinchor.',
  },
  {
    id: 'q8',
    question: 'Peut-on passer des commandes récurrentes ?',
    answer:
      'Oui. La fonctionnalité « Commande récurrente » permet aux restaurants de programmer des livraisons hebdomadaires automatiques.',
  },
  {
    id: 'q9',
    question: 'Comment devenir livreur partenaire ?',
    answer:
      'Inscrivez-vous avec le rôle Livreur, soumettez permis et carte d\'identité. Vous pouvez recevoir des missions sous 48h.',
  },
  {
    id: 'q10',
    question: 'Y a-t-il un abonnement premium ?',
    answer:
      'L\'abonnement Premium Restaurant (15 000 FCFA/mois) offre mise en avant, commandes récurrentes et support prioritaire.',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '0',
    period: '/mois',
    badge: 'Gratuit',
    audience: 'Agriculteurs débutants',
    features: ['5 produits max', 'Commission 15%', 'Support email'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '15 000',
    period: '/mois',
    badge: 'Populaire',
    audience: 'Restaurants et agriculteurs actifs',
    features: [
      'Produits illimités',
      'Commission 10%',
      'Commandes récurrentes',
      'Analytics avancés',
      'Support prioritaire',
    ],
    recommended: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Sur mesure',
    badge: 'Sur mesure',
    audience: 'Grandes structures',
    features: [
      'Commission négociée',
      'Intégration API',
      'Account manager dédié',
      'SLA garanti',
    ],
  },
];
