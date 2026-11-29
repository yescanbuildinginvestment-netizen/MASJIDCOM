# F7 — Architecture cible MASJIDCOM V1
Version 0.2 — Phase 2 — 27 novembre 2026

## 1. Statut et hypothèses
Le propriétaire du projet demande de poursuivre en considérant le statut juridique et réglementaire comme validé. Cette mention est une hypothèse de cadrage fournie par le propriétaire, et non une confirmation indépendante, un avis juridique, un agrément ou une preuve de conformité. Les circuits réglementés restent désactivés tant que les autorisations et partenaires requis ne sont pas documentés.

## 2. Principes
- Application web responsive, français et arabe RTL en V1; anglais préparé mais non prioritaire.
- Architecture monolithique modulaire, pas de microservices en V1.
- PostgreSQL comme source de vérité métier.
- API backend pour toutes les opérations; aucun stockage navigateur comme source de vérité.
- Stockage de fichiers privé, liens temporaires, contrôle MIME/extension, antivirus à intégrer.
- Fournisseurs de paiement et identité via adaptateurs; statut `not_configured` tant que non branchés.
- Journal d'audit pour les actions sensibles et accès aux dossiers protégés.
- Cloisonnement par organisation, territoire, projet et mission.

## 3. Architecture logique
`Browser` → `Frontend React/Vite` → `API REST Fastify/TypeScript` → `PostgreSQL`

API → `Private Object Storage adapter` (documents et médias)
API → `Email/SMS/Push adapter` (notifications)
API → `Payment Provider adapter` (dons/investissements, désactivé par défaut)
API → `Audit events` (journal append-only dans DB + export vers stockage protégé à prévoir)
API → `Background worker` (notifications, vérification fichiers, rapports, tâches différées)

## 4. Stack proposée
- Frontend : React, TypeScript, Vite, Tailwind, React Router, i18next.
- Backend : Node.js LTS, TypeScript, Fastify, Zod, OpenAPI.
- DB : PostgreSQL, migrations SQL versionnées.
- Auth : fournisseur OIDC/Firebase Auth ou authentification backend; décision finale au F10. MFA obligatoire pour staff et comptes sensibles.
- Tests : Vitest, tests API avec PostgreSQL réel, Playwright.
- Déploiement : Docker Compose local; services conteneurisés et variables d'environnement en production.

## 5. Modules backend
`auth`, `accounts`, `organizations`, `territory`, `projects`, `clusters`, `social-cases`, `experts`, `committees`, `donations`, `investment`, `payments`, `milestones`, `documents`, `notifications`, `compliance`, `audit`, `admin`, `reporting`.

## 6. Frontend
Site public; authentification; espace donateur; espace porteur; espace mosquée/cellule; espace expert; commissions; conformité/audit; administration technique; tableau de bord adapté au rôle.

## 7. Environnements
- Local : Docker Compose, données fictives seulement.
- Test/staging : données synthétiques, clés séparées, tests d'intégration.
- Production : comptes, clés, données et stockage isolés; sauvegardes et monitoring configurés.

## 8. Hors périmètre de V1
Application mobile native, crypto, portefeuille MASJIDCOM, paiements directs entre utilisateurs, moteur de rendement, marketplace ouverte de prestations, automatisation décisionnelle IA pour l'éligibilité sociale ou financière.

## 9. Flux critiques
1. Projet: brouillon → soumis → contrôle → expertise → décision centrale → publication autorisée → collecte partenaire (si activée) → jalons → suivi → clôture.
2. Dossier social: signalement privé → contrôle local → examen social central → décision → aide autorisée → exécution par canal habilité → justificatifs → clôture.
3. Expert: candidature → vérification → habilitation → affectation mission → accès limité → rapport → revue → fermeture accès.
4. Don: campagne publiée → contribution via partenaire connecté → confirmation vérifiée par webhook → reçu → reporting agrégé.

## 10. Conditions d'activation
Les intégrations financières, KYC/KYB, stockage de production, SMS/email, SSO et signature électronique restent `not_configured` jusqu'à validation, configuration et tests réels.
