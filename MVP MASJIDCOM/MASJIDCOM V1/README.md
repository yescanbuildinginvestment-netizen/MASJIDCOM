# MASJIDCOM — socle de développement 0.1

Ce dépôt contient le premier socle technique local de MASJIDCOM : interface React, API Fastify et base PostgreSQL de développement. Il ne constitue pas encore une version utilisable en production.

## Prérequis

- Node.js 22 LTS recommandé
- npm fourni avec Node.js
- Docker Desktop ou Docker Engine avec Docker Compose

## Installation locale

1. Ouvrir un terminal dans le dossier `masjidcom`.
2. Copier `.env.example` vers `.env` (dans Windows, utiliser l'Explorateur de fichiers ou la commande `copy .env.example .env`).
3. Pour un environnement local uniquement, conserver les identifiants d'exemple ou les remplacer par des valeurs locales.
4. Installer les dépendances :

   ```bash
   npm install
   ```

5. Démarrer PostgreSQL :

   ```bash
   npm run db:up
   ```

6. Démarrer l'API et l'interface dans un terminal :

   ```bash
   npm run dev
   ```

7. Ouvrir l'interface à l'adresse `http://127.0.0.1:5173`.

L'API répond à `http://127.0.0.1:4000/api/v1/healthz`. Le contrôle de disponibilité de PostgreSQL est `http://127.0.0.1:4000/api/v1/readiness`.

## Vérifications

```bash
npm run check
node scripts/check.mjs
```

La commande `check` vérifie les types et construit les deux applications. Le script `scripts/check.mjs` contrôle la présence du squelette et la validité des fichiers JSON.

## Arrêt de PostgreSQL

```bash
npm run db:down
```

Cette commande arrête les conteneurs mais conserve le volume de données local. Pour supprimer aussi le volume de développement, utiliser `docker compose down -v` depuis ce dossier. Cette dernière commande efface les données locales de la base.

## Limites et sécurité

- Ne pas charger de vrais dossiers sociaux, pièces d'identité, données bancaires ou données personnelles.
- Ne pas utiliser les identifiants d'exemple sur un serveur accessible au public.
- Aucun paiement, don, Zakat, Sadaqa ou investissement réel n'est traité par ce socle.
- Les routes présentes sont des contrôles techniques, pas les API métier prévues.
- Les fonctions sensibles devront être protégées par authentification forte, droits contextuels, journalisation, approbations séparées et tests dédiés avant toute mise en service.
