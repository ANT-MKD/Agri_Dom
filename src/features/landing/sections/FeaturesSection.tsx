import { motion } from 'framer-motion';
import {
  BarChart3,
  Bell,
  Map,
  MessageSquare,
  Package,
  ShieldCheck,
  Smartphone,
  Truck,
  Warehouse,
} from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';

const FEATURES = [
  {
    title: 'Suivi GPS en temps réel',
    description: 'Suivez chaque commande de l\'exploitation à votre cuisine. ETA précis.',
    icon: Map,
    span: 'col-span-2 row-span-2',
    large: true,
  },
  {
    title: 'Wave & Orange Money',
    description: 'Encaissez et payez instantanément',
    icon: Smartphone,
    span: 'col-span-1',
  },
  {
    title: 'Analytics avancés',
    description: 'Revenus, commandes, stocks en temps réel',
    icon: BarChart3,
    span: 'col-span-1',
  },
  {
    title: 'Chat intégré',
    description: 'Agriculteur, restaurant, livreur — tous connectés',
    icon: MessageSquare,
    span: 'col-span-2',
  },
  {
    title: 'Gestion de stock',
    description: 'Alertes automatiques de rupture',
    icon: Warehouse,
    span: 'col-span-1',
  },
  {
    title: 'Producteurs vérifiés',
    description: 'CNI + photo ferme + validation',
    icon: ShieldCheck,
    span: 'col-span-1',
  },
  {
    title: 'Livraison temps réel',
    description: 'Tracking livreurs sur la carte',
    icon: Truck,
    span: 'col-span-1',
  },
  {
    title: 'Notifications live',
    description: 'Alertes push pour chaque événement',
    icon: Bell,
    span: 'col-span-1',
  },
  {
    title: 'Commandes intelligentes',
    description: 'Panier, historique, récurrence',
    icon: Package,
    span: 'col-span-2',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="section-padding bg-void">
      <SectionHeading
        title="Tout ce dont vous avez besoin"
        subtitle="Une plateforme complète pour chaque acteur de la chaîne alimentaire"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(140px,auto)]">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            whileHover={{ scale: 1.02 }}
            className={`card-surface group p-7 transition-shadow hover:shadow-[0_0_40px_var(--emerald-glow)] ${feature.span} ${feature.large ? 'flex flex-col justify-between min-h-[280px]' : ''}`}
          >
            <feature.icon className="mb-4 h-8 w-8 text-emerald-600 transition-transform group-hover:scale-110" />
            <div>
              <h3 className="font-display text-lg font-semibold text-primary">{feature.title}</h3>
              <p className="mt-2 text-sm text-secondary">{feature.description}</p>
            </div>
            {feature.large && (
              <div className="mt-6 h-24 rounded-xl bg-elevated border border-subtle" />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
