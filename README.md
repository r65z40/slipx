# Slipx

**Never lose your place at night.**

Slipx est un assistant de lecture intelligent qui sauvegarde votre progression vidéo et vous propose une reprise intelligente après vous être endormi.

## Architecture

Monorepo avec 4 applications :

```
slipx/
├── apps/
│   ├── web/          → Landing page + Web app (Next.js)
│   ├── extension/    → Extension Chrome (Manifest V3 + React)
│   └── mobile/       → App mobile compagnon (Expo React Native)
├── packages/
│   ├── ui/           → Composants UI partagés
│   ├── types/        → Types TypeScript partagés
│   ├── config/       → Configuration et utilitaires
│   └── database/     → Prisma schema + client
```

## Stack technique

| Composant | Technologie |
|-----------|-------------|
| Web app | Next.js 14, React 18, Tailwind CSS |
| Auth | NextAuth.js + credentials |
| Base de données | PostgreSQL + Prisma ORM |
| Extension | Manifest V3, Vite, React |
| Mobile | Expo Router, React Native |
| UI | Composants partagés, Lucide icons |
| Monorepo | npm workspaces + Turborepo |

## Installation

### Prérequis

- Node.js >= 18
- PostgreSQL (ou Docker)
- npm >= 10

### Étapes

```bash
# 1. Cloner le repo
git clone <repo-url> slipx
cd slipx

# 2. Installer les dépendances
npm install

# 3. Configurer l'environnement
cp .env.example .env
# Modifier DATABASE_URL et NEXTAUTH_SECRET dans .env

# 4. Initialiser la base de données
npm run db:generate
npm run db:push

# 5. Seeder les données de démo
npm run db:seed
```

### Lancement

```bash
# Lancer toutes les apps en dev
npm run dev

# Ou individuellement :
cd apps/web && npm run dev        # Web → http://localhost:3000
cd apps/extension && npm run dev  # Extension → dist/
cd apps/mobile && npm run dev     # Mobile → Expo
```

### Extension Chrome

1. Build : `cd apps/extension && npm run build`
2. Chrome → `chrome://extensions`
3. Activer le mode développeur
4. "Charger l'extension non empaquetée" → sélectionner `apps/extension/dist`

### Compte démo

```
Email: demo@slipx.app
Mot de passe: slipx2026
```

## Concept MVP

Le MVP utilise un bouton **"Simuler endormissement"** comme mécanisme central.

Quand l'utilisateur clique :
1. Le timestamp actuel est enregistré
2. Un **safe resume point** est calculé (timestamp - rewind préféré)
3. La session est sauvegardée
4. La vidéo est mise en pause
5. Le lendemain, trois options de reprise sont proposées

### Safe Resume Point

```
safeResumePoint = max(0, currentTimestamp - rewindPreference)
```

Rewind configurable : 15s, 30s (défaut), 60s, 120s.

## Plateformes supportées

| Plateforme | Extension | Détection | Pause auto |
|------------|-----------|-----------|------------|
| YouTube | ✅ | ✅ | ✅ |
| Netflix | ✅ | ✅ | ✅ |
| Prime Video | ✅ | ✅ | ✅ |
| Disney+ | ✅ | ✅ | ✅ |
| HTML5 générique | ✅ | ✅ | ✅ |

## API Endpoints

| Méthode | Route | Description |
|---------|-------|-------------|
| POST | `/api/auth/signup` | Inscription |
| POST/GET | `/api/auth/[...nextauth]` | Auth NextAuth |
| GET/POST | `/api/sessions` | Lister / créer sessions |
| GET/PATCH/DELETE | `/api/sessions/[id]` | Détail / modifier / supprimer |
| POST | `/api/sessions/[id]/simulate-sleep` | Simuler endormissement |
| POST | `/api/sessions/[id]/resume` | Reprendre une session |
| GET/POST | `/api/devices` | Lister / ajouter appareils |
| GET/PATCH | `/api/preferences` | Préférences utilisateur |

## Roadmap V2

- [ ] Détection automatique de sommeil (accéléromètre mobile, inactivité navigateur)
- [ ] Intégration directe APIs Netflix/YouTube (deep linking)
- [ ] Mode nuit automatique avec timer configurable
- [ ] Partage de sessions entre comptes
- [ ] Statistiques avancées de visionnage nocturne
- [ ] Thèmes personnalisables
- [ ] Widget mobile (iOS/Android)
- [ ] Notifications push réelles (FCM/APNs)
- [ ] OAuth (Google, Apple, GitHub)
- [ ] Plan premium avec fonctionnalités avancées
- [ ] Safari extension
- [ ] Firefox extension
- [ ] Smart TV companion
- [ ] Podcast / audio support

## Vie privée

- Données minimales collectées
- Aucune donnée médicale
- Aucun tracking tiers
- Suppression de compte à tout moment
- Pas de promesse de détection scientifique du sommeil
