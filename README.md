# DIAMBAR AGRO

**Du Champ à Votre Cuisine** — Plateforme de logistique alimentaire au Sénégal.

## Stack

- React 18 + TypeScript
- Vite 7
- Tailwind CSS v4
- React Router v7
- Framer Motion
- Radix UI (Accordion)
- Données mockées (Supabase à intégrer plus tard)

## Démarrage

```bash
npm install
npm run dev
```

### Accès depuis un autre appareil (téléphone, tablette)

Le serveur écoute sur **toutes les interfaces réseau** (`--host`).

1. Lancez `npm run dev`
2. Dans le terminal, repérez la ligne **Network** : `http://192.168.x.x:5173`
3. Sur le même Wi‑Fi, ouvrez cette URL sur l’autre appareil

Pour localhost uniquement : `npm run dev:local`

## Structure du projet

```
src/
├── app/
│   ├── providers/     # ThemeProvider, etc.
│   └── routes/        # Router + chemins API-ready
├── components/
│   ├── ui/            # Composants UI réutilisables
│   ├── layout/        # Navbar, Footer
│   └── shared/        # ThemeToggle, Aurora, etc.
├── features/
│   ├── landing/       # Sections landing
│   ├── auth/          # Authentification
│   ├── farmer/        # Dashboard agriculteur
│   ├── restaurant/    # Dashboard restaurant
│   ├── driver/        # Dashboard livreur
│   └── admin/         # Dashboard administrateur
├── pages/
│   ├── public/        # Landing
│   ├── auth/          # Login, register, etc.
│   ├── farmer/        # Pages agriculteur
│   ├── restaurant/    # Pages restaurant
│   ├── driver/        # Pages livreur
│   └── admin/         # Pages administrateur
├── data/mock/         # Données de démonstration
├── lib/               # Utils, format FCFA, constantes
└── types/             # Types TypeScript partagés
```

## Phases de développement

| Phase | Contenu | Statut |
|-------|---------|--------|
| 0 | Cadrage + structure | ✅ |
| 1 | Landing page marketing | ✅ |
| 2 | Authentification | ✅ |
| 3 | Dashboard Agriculteur | ✅ |
| 4 | Dashboard Restaurant | ✅ |
| 5 | Dashboard Livreur (missions, sync commandes, messages, notifications, paramètres Wave/OM) | ✅ |
| 6 | Dashboard Admin complet (sync plateforme, fiches détail, litiges, audit, support chat) | ✅ |
| 7 | Chat unifié temps réel (agriculteur, restaurant, livreur, admin) | ✅ |
| 8 | Notifications unifiées (toasts, cloche, restaurant) + polish UX | ✅ |

## Qualité & architecture (sans base de données)

- **Catalogue unifié** : le restaurant commande le stock réel de l’agriculteur (`platform-catalog.ts`, sync via `localStorage` + événement `diambar-catalog-update`).
- **Sync commandes** : pont restaurant ↔ agriculteur (`order-bridge.ts`, `platform-orders.ts`).
- **Analytics** : revenus et graphiques recalculés depuis les commandes (`farmer-analytics.ts`).
- **Auth démo renforcée** : session signée locale + `RoleGuard` (pas de contournement du rôle via `localStorage` seul).
- **Performance** : chunks séparés Recharts / Leaflet / jsPDF + imports lazy (`*Lazy.tsx`).
- **Tests** : `npm run test` (Vitest) — `auth-session`, `order-bridge`, `platform-catalog`, `farmer-analytics`.

Comptes démo : `mamadou@diambar.sn` / `demo1234` (agriculteur), `baobab@diambar.sn` / `demo1234` (restaurant).

## Design

- Thème clair / sombre (toggle)
- Surfaces solides (pas de glassmorphism)
- Palette émeraude + accents par rôle
- Typo : Clash Display + DM Sans + JetBrains Mono
