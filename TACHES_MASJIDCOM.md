# MASJIDCOM — TACHES DE DÉVELOPPEMENT MULTI-IA

**Fichier à placer à la racine du dépôt GitHub :** `TACHES.md`  
**Produit :** MASJIDCOM — plateforme web professionnelle de coordination territoriale, sociale, économique et de financement participatif islamique  
**Marché initial :** Algérie  
**Langues cibles :** français, arabe avec affichage RTL, anglais  
**Version du plan :** 1.0 — 29 novembre 2026  
**Référence fonctionnelle prioritaire :** `01_DOSSIER_MAITRE/MASJIDCOM_SPECIFICATION_MAITRE_POUR_IA.md` du dossier de transfert MASJIDCOM.

> **But de ce fichier :** organiser le travail de plusieurs IA en parallèle avec GitHub Branches et Pull Requests, sans écrasement de code, sans duplication et sans décisions contradictoires. Chaque IA reçoit une mission, une branche et des chemins de fichiers clairement réservés.

---

## 0. RÈGLES DE PRIORITÉ — À LIRE AVANT DE CODER

1. La spécification maître MASJIDCOM est le cahier des charges fonctionnel et métier de référence. Ce fichier organise les travaux ; il ne remplace pas la spécification.
2. Les décisions explicitement confirmées par le propriétaire priment sur toute proposition technique d'une IA.
3. Les anciens livrables F1 à F16 et l'application unifiée 1.0.1 sont des références historiques. **Le code 1.0.1 est un MVP/prototype local, pas la base de production à simplement rebaptiser.** L'IA Architecture doit l'auditer avant de décider ce qui peut être réutilisé.
4. Aucune IA ne travaille directement sur `main` ou `develop`. Elle travaille uniquement sur sa branche dédiée et livre une Pull Request.
5. Aucun agent ne doit réécrire ou recréer le projet complet. Il doit respecter le dépôt, le socle, les conventions, les contrats API et les dossiers qui lui sont affectés.
6. Aucun agent ne doit modifier les fichiers réservés à une autre IA. En cas de besoin, il ouvre une demande de changement à l'IA Architecte/Intégratrice.
7. Aucun paiement, investissement, agrément, certificat charaïque, contrôle d'identité, signature, rapport ou résultat ne doit être simulé comme réel. Les fonctions externes non configurées affichent un état explicite : `NOT_CONFIGURED`, `DISABLED`, `PENDING` ou `FAILED`.
8. Les IA ne doivent jamais inventer les seuils financiers, frais, commissions, règles d'éligibilité, durées de conservation, règles de Zakat, rendements, plafonds ou conditions réglementaires. Ces paramètres doivent être documentés et validés par les responsables compétents.
9. Toute modification de base de données doit être migrable, réversible lorsque c'est possible, testée et limitée au domaine de l'IA responsable.
10. Toute fonctionnalité livrée doit avoir tests, documentation, états d'erreur, contrôle des permissions et critères de recette. « Le code compile » ne signifie pas « la fonction est terminée ».

## 1. DÉCISIONS MÉTIER NON NÉGOCIABLES

### 1.1 Modèle MASJIDCOM

- MASJIDCOM n'est pas un simple site de collecte de dons. C'est un écosystème de gestion, d'accompagnement, de coopération et de financement de projets et d'initiatives solidaires.
- Tous les secteurs peuvent être pris en compte selon la valeur économique, sociale, technique, financière et collaborative de l'initiative.
- Les clusters peuvent réunir plusieurs porteurs, entreprises, artisans, startups, professionnels, associations, consultants, institutions ou contributeurs autour d'un projet commun.
- Les projets sont suivis sur tout leur cycle : idée, dépôt, instruction, évaluation, décision, financement, exécution, jalons, dépenses, justificatifs, résultats, impact et clôture.

### 1.2 Deux circuits financiers séparés

**Circuit A — Solidarité et dons :** aide sociale confidentielle, dons, Zakat, Sadaqa, programmes solidaires et Waqf selon leurs qualifications, affectations et règles validées.

**Circuit B — Financement et investissement :** financements participatifs et mécanismes islamiques éventuels (par exemple Qard Hasan, Moudharaba, Moucharaka, Mourabaha, Ijara, Istisna'a ou Salam), uniquement après validation juridique, réglementaire, contractuelle, financière et charaïque du mécanisme précis.

Les deux circuits doivent disposer de campagnes, droits, écritures, comptes de référence, contrats, rapprochements, rapports et états indépendants. Aucune compensation ni réaffectation entre circuits ou projets n'est permise sans opération expressément autorisée et traçable.

### 1.3 Gouvernance centrale et locale

- Les mosquées et cellules locales repèrent, accueillent, vérifient les faits de proximité, orientent, recommandent et suivent leur territoire.
- Les cellules locales ne prennent jamais la décision finale de financement et ne collectent ni ne redistribuent librement les fonds.
- Une commission centrale professionnelle conserve les décisions finales dans son mandat.
- Les décisions sensibles exigent une séparation des tâches : demandeur ≠ évaluateur/approbateur ; deux approbateurs centraux distincts pour les décisions qui l'exigent ; exécutant financier distinct lorsque nécessaire.
- Conflits d'intérêts, récusations, suppléances, quorum, motifs et procès-verbaux doivent être historisés.

### 1.4 Protection des bénéficiaires sociaux

- Les donateurs, investisseurs, entreprises et visiteurs ne voient jamais les identités ou coordonnées des familles aidées.
- Aucun contact direct entre une famille bénéficiaire et un donateur, investisseur, entreprise ou prestataire par la plateforme.
- Les dossiers sociaux sont dans un espace strictement privé, séparé des campagnes publiques et soumis à des permissions contextuelles.
- Les experts ne voient que les données minimales de leur mission ; l'identité est masquée si elle n'est pas indispensable.
- Une campagne publique ne montre que des informations anonymisées/agrégées approuvées.

### 1.5 Position de MASJIDCOM dans les flux financiers

MASJIDCOM est une plateforme de gouvernance, de gestion et d'orchestration. Elle ne doit pas se présenter comme une banque, un PSP, un dépositaire ou un CIP sans statut/autorisation applicable. Le traitement effectif des fonds relève des partenaires autorisés et des contrats validés. Le grand livre MASJIDCOM est un registre de gestion et de rapprochement, il ne remplace pas les comptes bancaires ni la comptabilité légale de l'entité.

---

## 2. ARCHITECTURE TECHNIQUE CIBLE À RESPECTER

### 2.1 Principes

- Architecture cible : **monolithe modulaire** au démarrage, pas une multiplication de microservices.
- Frontend : React + TypeScript + Vite, responsive, accessible et multilingue.
- Backend : Node.js LTS + TypeScript + Fastify (ou évolution décidée et documentée par IA-00 avant le gel de l'architecture).
- API : REST versionnée `/api/v1`, contrats OpenAPI, validation stricte des entrées.
- Base métier : PostgreSQL, migrations versionnées, transactions et contraintes relationnelles.
- Fichiers : stockage privé objet compatible S3, abstraction permettant de changer de fournisseur ; aucun document sensible dans un dossier public.
- Environnement : Docker/Docker Compose en développement et conteneurs portables en production.
- Jobs : traitement asynchrone contrôlé pour notifications, génération de rapports, vérifications et synchronisations.
- Observabilité : logs structurés, métriques, traces, alertes et journal d'audit distinct.
- Sécurité : contrôle d'accès serveur RBAC + ABAC, MFA pour profils sensibles, sessions sécurisées, chiffrement et séparation des responsabilités.

### 2.2 Structure de dépôt indicative

IA-00 crée et fige l'arborescence exacte. Les autres IA respectent cette structure et n'en créent pas une seconde.

```text
MASJIDCOM/
├── apps/
│   ├── web/                         # Application React
│   │   └── src/
│   │       ├── app/                  # Routage, providers, configuration
│   │       ├── design-system/        # Tokens, thèmes et composants communs
│   │       ├── layouts/              # Shell public et espaces connectés
│   │       └── features/             # Interfaces par domaine métier
│   └── api/                          # API Fastify
│       └── src/
│           ├── core/                 # Config, sécurité, base, erreurs, audit
│           ├── plugins/              # Plugins Fastify
│           └── modules/              # Domaines métier isolés
├── packages/
│   ├── contracts/                   # Types et schémas partagés par domaine
│   ├── ui/                           # Composants réutilisables si séparés du web
│   └── config/                       # Configurations TypeScript/lint communes
├── database/
│   ├── migrations/<domaine>/         # Migrations propres à chaque domaine
│   └── seeds/<domaine>/              # Données de démonstration non sensibles
├── tests/
│   ├── integration/
│   ├── e2e/
│   ├── security/
│   ├── accessibility/
│   └── performance/
├── infra/                            # Docker, déploiement et infrastructure
├── docs/                             # Architecture, ADR, exploitation, sécurité
├── .github/workflows/                # CI/CD
├── TACHES.md                         # Ce fichier, propriété de IA-00 / chef de projet
└── README.md
```

### 2.3 Conventions communes obligatoires

- TypeScript strict ; pas de `any` injustifié ; pas de secrets dans le dépôt.
- Préfixe API `/api/v1`; noms de ressources cohérents ; erreurs JSON normalisées.
- Dates en ISO 8601 UTC dans l'API ; fuseau d'affichage géré dans l'interface.
- Montants financiers stockés en unités monétaires mineures entières ou `NUMERIC` exact ; jamais en flottants binaires.
- Devise explicite pour chaque montant ; DZD pour le marché initial, autres devises seulement si activées et validées.
- Toute opération financière possède un identifiant unique, une référence externe éventuelle, une date, un statut et un lien d'audit.
- Aucune modification destructive du grand livre : correction par écriture inverse/contrepassation et journalisation.
- Toute entité métier critique possède un identifiant stable, `created_at`, `updated_at`, un statut explicite et une traçabilité.
- Les permissions sont contrôlées côté serveur pour chaque lecture, écriture, export et téléchargement ; masquer un bouton ne protège rien.
- Les données de démonstration sont clairement fictives et ne sont jamais mélangées aux environnements réels.

---

## 3. CHARTE GRAPHIQUE MASJIDCOM — RÉFÉRENCE COMMUNE

Le logo de référence fourni dans le dossier maître est la référence visuelle. L'identité doit être simple, mémorisable, moderne, institutionnelle et rassurante.

### 3.1 Palette proposée à normaliser par IA-01

| Usage | Couleur | Code indicatif |
|---|---|---|
| Vert principal | Vert profond | `#075B3B` |
| Vert secondaire | Vert communautaire | `#12804B` |
| Or principal | Or chaleureux | `#E5A51B` |
| Or clair | Accent lumineux | `#F5C85B` |
| Texte principal | Anthracite | `#1E2933` |
| Fond | Blanc cassé | `#F7F9F7` |
| Surface | Blanc | `#FFFFFF` |
| Bordures | Gris doux | `#DDE5DF` |
| Succès | Vert accessible | `#1B7A4B` |
| Alerte | Ambre | `#A96608` |
| Erreur | Rouge accessible | `#B42318` |

Les codes sont des valeurs de départ à contrôler en contraste WCAG. IA-01 peut ajuster les tons mais conserve l'identité vert/or et publie les tokens officiels.

### 3.2 Règles design

- Interface professionnelle de niveau institutionnel/fintech, sans surcharge décorative.
- Hiérarchie claire, typographie lisible, tableaux financiers précis, formulaires compréhensibles, états et alertes visibles.
- Vert = identité, confiance, navigation et actions positives ; or = accent de marque, mise en évidence et actions secondaires. L'or ne doit pas être utilisé pour du texte fin peu contrasté.
- Composants cohérents : boutons, champs, tableaux, filtres, cartes KPI, badges, fenêtres de validation, menus, notifications, états vides et erreurs.
- Responsive mobile/tablette/desktop, navigation clavier, focus visible, libellés accessibles et alternatives textuelles.
- Le logo peut être adapté en version horizontale, icône seule, favicon et version monochrome. Ne pas déformer le logo ni générer une variante textuelle approximative.
- Mode clair requis ; mode sombre seulement si réalisé proprement et testé.
- Arabe : vrai layout RTL avec direction, alignements, icônes, tableaux, menus et formulaires vérifiés ; ne pas se contenter de traduire les textes.

---

## 4. ORGANISATION GITHUB ET BRANCHES

### 4.1 Modèle recommandé

Utiliser deux branches permanentes :

- `main` : version stable, validée et publiable uniquement.
- `develop` : branche d'intégration où les Pull Requests des IA sont fusionnées et testées.

Chaque IA travaille sur une branche dédiée créée depuis `develop`, pas sur `main`.

### 4.2 Création des branches

Après la mission IA-00 et la création du socle initial :

```bash
git checkout main
git pull origin main
git checkout -b develop
git push -u origin develop
```

Chaque branche IA est créée depuis la dernière version `develop` :

```bash
git checkout develop
git pull origin develop
git checkout -b ia-01-design-system
git push -u origin ia-01-design-system
```

Répéter avec le nom de branche propre à chaque mission du tableau des IA.

### 4.3 Règles de travail des IA

- Une IA = une branche dédiée = un domaine propriétaire.
- Les branches ne sont pas partagées entre plusieurs IA.
- Une IA ne fait jamais de commit directement sur `main` ou `develop`.
- Une IA ne modifie que ses chemins réservés et les tests/documentations de son domaine.
- Une IA ne modifie jamais `TACHES.md` ; seule IA-00 / le responsable du projet met à jour l'état des tâches après revue.
- Toute demande de changement dans un fichier partagé passe par une issue ou une demande écrite à IA-00.
- La branche est régulièrement synchronisée avec `develop` par merge/rebase selon les consignes du chef de projet. Ne pas forcer le push.
- Chaque IA pousse ses commits et ouvre une Pull Request vers `develop`.
- La Pull Request doit expliquer les changements, les migrations, les permissions, les tests, les risques et les tâches restant à faire.

### 4.4 Pull Request obligatoire

Une Pull Request n'est fusionnée que si :

- elle respecte les chemins attribués ;
- le code compile ;
- les tests du domaine passent ;
- les migrations ont été testées sur une base vierge et une base contenant la version précédente ;
- les permissions et les accès interdits ont des tests négatifs ;
- le rendu FR, AR/RTL et EN est vérifié pour les écrans concernés ;
- aucune donnée ou intégration fictive n'est présentée comme réelle ;
- aucune clé, mot de passe, secret ou donnée personnelle n'est committé ;
- l'IA-00 approuve les contrats communs et les éventuelles dépendances ;
- les conflits ont été résolus sans effacer le travail d'une autre branche.

### 4.5 Ordre de fusion

1. `ia-00-foundation` — à fusionner en premier.
2. `ia-01-design-system`, `ia-02-identity-access` et `ia-03-organisations-territoires`.
3. Modules métier : projets/clusters, social, experts, gouvernance, dons, investissement, finances/ERP.
4. Paiements et intégrations externes après définition des contrats des circuits financiers.
5. GED, SMQ, KPI/BI, CRM/communications.
6. Sécurité/QA, performance, accessibilité et DevOps final.
7. Tests E2E globaux, recette métier, audit externe et release candidate vers `main`.

L'ordre peut être affiné par IA-00, mais les dépendances et raisons doivent rester consignées dans `docs/decisions/`.

---

## 5. MATRICE DES MISSIONS — UNE BRANCHE PAR IA

> Les chemins ci-dessous sont des périmètres de propriété. IA-00 crée les dossiers manquants. Les agents ne doivent pas déplacer les dossiers ou renommer les racines communes sans accord préalable.

| ID | Branche GitHub | Mission principale | Dépend de | État |
|---|---|---|---|---|
| IA-00 | `ia-00-foundation` | Architecture, socle, conventions, CI, intégration et coordination | Aucune | [ ] À faire |
| IA-01 | `ia-01-design-system` | Logo, charte, design system et shell UI partagé | IA-00 | [ ] À faire |
| IA-02 | `ia-02-identity-access` | Comptes, connexion, MFA, rôles et permissions | IA-00 | [ ] À faire |
| IA-03 | `ia-03-organisations-territoires` | Organisations, mosquées, cellules, territoires et habilitations | IA-00, IA-02 | [ ] À faire |
| IA-04 | `ia-04-projets-clusters` | Portefeuille de projets, gestion de projet et clusters | IA-00, IA-02, IA-03 | [ ] À faire |
| IA-05 | `ia-05-solidarite-social` | Dossiers sociaux confidentiels et parcours d'aide | IA-00, IA-02, IA-03, IA-07 | [ ] À faire |
| IA-06 | `ia-06-experts-competences` | Experts, consultants, missions et accompagnement | IA-00, IA-02, IA-03, IA-04 | [ ] À faire |
| IA-07 | `ia-07-gouvernance-commissions` | Commissions, workflows, quorum, décisions et délégations | IA-00, IA-02, IA-03 | [ ] À faire |
| IA-08 | `ia-08-dons-zakat-waqf` | Dons, Zakat, Sadaqa, Waqf et programmes solidaires | IA-00, IA-02, IA-07, IA-10, IA-11 | [ ] À faire |
| IA-09 | `ia-09-investissement-islamique` | Financement participatif et produits d'investissement réglementés | IA-00, IA-02, IA-07, IA-10, IA-11 | [ ] À faire — activation bloquée |
| IA-10 | `ia-10-erp-finance-budget` | ERP de gestion, budgets, comptabilité de gestion et contrôle financier | IA-00, IA-02, IA-04, IA-07 | [ ] À faire |
| IA-11 | `ia-11-paiements-integrations` | Adaptateurs banque/PSP/CIP, transactions techniques et rapprochement externe | IA-00, IA-10, contrats partenaires | [ ] À faire — sans accès réel par défaut |
| IA-12 | `ia-12-smq-qualite` | Système de management de la qualité (SMQ) | IA-00, IA-02, IA-03 | [ ] À faire |
| IA-13 | `ia-13-ged-documents` | GED/eGED, archivage, versions et cycle documentaire | IA-00, IA-02, IA-03 | [ ] À faire |
| IA-14 | `ia-14-kpi-bi-rapports` | KPI, tableaux de bord, BI et reporting | IA-00, IA-02, IA-04, IA-05, IA-08, IA-09, IA-10 | [ ] À faire |
| IA-15 | `ia-15-crm-communications` | CRM partenaires/donateurs, notifications, réclamations et support | IA-00, IA-02, IA-03 | [ ] À faire |
| IA-16 | `ia-16-securite-qa-recette` | Tests transversaux, sécurité, recette et audit qualité | Premiers modules intégrés | [ ] À faire |
| IA-17 | `ia-17-devops-exploitation` | Déploiement, observabilité, sauvegardes et exploitation | IA-00, architecture stabilisée | [ ] À faire |

---

# 6. FICHES DE TÂCHES DÉTAILLÉES PAR IA

## IA-00 — ARCHITECTURE, SOCLE ET COORDINATION

**Branche :** `ia-00-foundation`  
**Priorité :** P0 — à terminer avant le travail parallèle des autres IA.  
**Responsabilité :** seule IA autorisée à modifier la configuration racine, les conventions communes et `TACHES.md`.

### Fichiers réservés

- Racine du dépôt : `package.json`, lockfile, configuration TypeScript, ESLint/Prettier, `.editorconfig`, `.gitignore`, `.env.example`, `README.md`.
- `apps/api/src/core/**`, `apps/api/src/plugins/**` (hors modules métiers).
- `apps/web/src/app/**` (routage, providers, bootstrap).
- `packages/config/**`, `packages/contracts/src/common/**`.
- `database/runner/**` ; `infra/dev/**` pour le socle local seulement.
- `docs/architecture/**`, `docs/decisions/**`, `TACHES.md`.

### Tâches

- [ ] Auditer le prototype 1.0.1 : composants réutilisables, faiblesses, données SQLite, dépendances et risques.
- [ ] Définir le monolithe modulaire et les frontières des domaines ; produire un diagramme d'architecture.
- [ ] Créer le monorepo et figer le gestionnaire de paquets, les scripts et versions supportées.
- [ ] Créer l'application React/TypeScript/Vite et l'API Fastify/TypeScript.
- [ ] Configurer PostgreSQL, connexions, pool, migrations et transactions.
- [ ] Définir le format standard des erreurs API et la validation d'entrée.
- [ ] Définir OpenAPI et la stratégie de versionnement.
- [ ] Définir les contrats communs : identifiants, pagination, devise, dates, upload, audit, statut, erreurs.
- [ ] Mettre en place les logs structurés, correlation ID, health/readiness et configuration par environnement.
- [ ] Mettre en place les tests unitaires/API de base et la CI GitHub Actions.
- [ ] Mettre en place le registre de décisions architecturales (ADR) et la convention de migrations.
- [ ] Geler les chemins de propriété des autres IA avant d'ouvrir les branches fonctionnelles.
- [ ] Importer les modules uniquement via des contrats documentés ; empêcher les dépendances circulaires.
- [ ] Définir la stratégie de données de démonstration, sans données réelles ni personnelles.

### Critères d'acceptation

- [ ] Un développeur peut cloner le dépôt, installer les dépendances et démarrer API + web + PostgreSQL avec un guide validé.
- [ ] Les commandes de lint, typecheck, test et build fonctionnent dans CI.
- [ ] Une migration de test est appliquée sur une base PostgreSQL vierge.
- [ ] `/api/v1/healthz` et `/api/v1/readiness` renvoient des états exacts.
- [ ] Le dépôt ne contient aucun secret.
- [ ] Tous les domaines et leurs dossiers propriétaires sont documentés.

---

## IA-01 — DESIGN SYSTEM ET IDENTITÉ VISUELLE

**Branche :** `ia-01-design-system`  
**Responsabilité :** expérience visuelle, composants partagés et navigation visuelle, pas les règles métier.

### Fichiers réservés

- `apps/web/src/design-system/**`
- `apps/web/src/layouts/**`
- `apps/web/src/assets/brand/**`
- `apps/web/src/pages/public-shell/**`
- `docs/design-system/**`

### Tâches

- [ ] Intégrer le logo officiel fourni (ne pas le recréer à partir du texte).
- [ ] Définir les tokens couleurs, typographies, espacements, ombres, rayons, grilles et breakpoints.
- [ ] Créer les composants UI partagés : boutons, champs, sélecteurs, date picker, tableaux, cartes, badges, dialogues, toasts, menus, onglets, pagination, filtres, états vides, erreurs et chargement.
- [ ] Créer le shell public, la navigation connectée, les menus latéraux par rôle et l'en-tête.
- [ ] Définir la bibliothèque des graphiques et composants KPI sans inventer les chiffres.
- [ ] Créer les composants de formulaire long et de validation multi-étapes.
- [ ] Prévoir les composants sensibles : confirmation forte, double approbation, avertissement de risque, bannière `NOT_CONFIGURED`.
- [ ] Garantir l'accessibilité clavier, focus visible et contrastes WCAG 2.2 AA visés.
- [ ] Contrôler le rendu mobile, tablette et desktop.
- [ ] Produire une page showcase du design system pour validation.

### Critères d'acceptation

- [ ] Aucun module ne définit sa propre palette ou son propre bouton global.
- [ ] Le logo est visible sans être déformé ; favicon et version compacte existent.
- [ ] Les couleurs et composants sont cohérents sur toutes les pages intégrées.
- [ ] Les tableaux financiers restent lisibles sur petit écran.
- [ ] Les états loading/empty/error/forbidden/not-configured sont disponibles.

---

## IA-02 — IDENTITÉ, COMPTES ET CONTRÔLE D'ACCÈS

**Branche :** `ia-02-identity-access`

### Fichiers réservés

- `apps/api/src/modules/identity/**`
- `apps/web/src/features/identity/**`
- `packages/contracts/src/identity/**`
- `database/migrations/identity/**`
- `tests/integration/identity/**`

### Tâches

- [ ] Inscription, vérification e-mail/téléphone, connexion, déconnexion et gestion des sessions.
- [ ] Hachage de mot de passe robuste (Argon2id ou mécanisme recommandé à l'architecture) et récupération sécurisée.
- [ ] MFA pour commissions, finance, conformité, audit, gestion des cellules et administrateurs sensibles.
- [ ] RBAC + ABAC : rôle, organisation, territoire, projet, cluster, dossier, mission et sensibilité.
- [ ] Gestion des invitations, suspension, révocation, déconnexion de toutes sessions et historique des appareils.
- [ ] Matrice des rôles, incompatibilités et séparation des tâches.
- [ ] Permissions spécifiques aux exports, pièces, téléchargements et API.
- [ ] Journalisation des changements de rôle, MFA, mot de passe, session et privilèges.
- [ ] Protection contre brute force, énumération de comptes et abus de récupération.
- [ ] Écrans profil, sécurité, préférences de langue et gestion des sessions.

### Critères d'acceptation

- [ ] Tests positifs et négatifs pour chaque rôle sensible.
- [ ] Un utilisateur ne peut jamais accéder à une ressource d'une autre organisation/territoire sans délégation.
- [ ] Les actions sensibles nécessitent MFA et une nouvelle confirmation lorsque défini.
- [ ] Aucun administrateur technique n'a de droit financier par défaut.
- [ ] Les permissions sont appliquées par l'API et non seulement par l'interface.

---

## IA-03 — ORGANISATIONS, MOSQUÉES, CELLULES ET TERRITOIRES

**Branche :** `ia-03-organisations-territoires`

### Fichiers réservés

- `apps/api/src/modules/organizations/**`
- `apps/api/src/modules/territories/**`
- `apps/web/src/features/organizations/**`
- `apps/web/src/features/territories/**`
- `packages/contracts/src/organizations/**`
- `packages/contracts/src/territories/**`
- `database/migrations/organizations/**`
- `database/migrations/territories/**`

### Tâches

- [ ] Gérer mosquées, cellules locales, associations, entreprises, coopératives, institutions, cabinets et partenaires.
- [ ] Gérer les justificatifs légaux, représentants, responsables, membres et bénéficiaires effectifs lorsque requis.
- [ ] Gérer l'habilitation, la formation, la charte signée, les mandats et dates de validité.
- [ ] Gérer wilayas, communes et périmètres territoriaux à partir de nomenclatures validées.
- [ ] Affecter une cellule à un territoire et limiter strictement sa visibilité à son périmètre.
- [ ] Gérer les suspensions, audits, renouvellements, changements de responsable et révocations.
- [ ] Gérer les liens entre organisations et les conventions/partenariats institutionnels.
- [ ] Créer le tableau de bord de la cellule : dossiers en attente, vérifications, alertes et suivi local.
- [ ] Permettre une recommandation locale sans décision financière finale.

### Critères d'acceptation

- [ ] Une cellule ne voit pas les dossiers d'une autre cellule.
- [ ] Une organisation non habilitée ne peut pas initier de campagne réelle.
- [ ] Toute habilitation possède un historique, une échéance et un motif.
- [ ] Aucun référentiel territorial non vérifié n'est présenté comme officiel.

---

## IA-04 — GESTION DES PROJETS, PORTEURS, PORTEFEUILLE ET CLUSTERS

**Branche :** `ia-04-projets-clusters`

### Fichiers réservés

- `apps/api/src/modules/projects/**`
- `apps/api/src/modules/clusters/**`
- `apps/web/src/features/projects/**`
- `apps/web/src/features/clusters/**`
- `packages/contracts/src/projects/**`
- `packages/contracts/src/clusters/**`
- `database/migrations/projects/**`
- `database/migrations/clusters/**`

### Tâches

- [ ] Parcours de dépôt de projet par catégorie, secteur, région et type de porteur.
- [ ] Gestion des porteurs individuels et organisations, équipe, rôles et pièces de vérification.
- [ ] Fiche projet : proposition de valeur, besoin, marché, bénéficiaires, modèle économique, budget, risques, impact et plan d'exécution.
- [ ] Cycle de vie : brouillon, soumis, incomplet, en instruction, en évaluation, décision, approuvé, refusé, publié, financé, en cours, suspendu, terminé, clôturé.
- [ ] Revue de complétude et retour au porteur avec demandes de correction versionnées.
- [ ] Évaluation technique, économique, juridique, environnementale et sociale avec grilles configurables.
- [ ] Portefeuille projets/programmes : priorités, dépendances, calendrier, étapes, risques, livrables et responsable.
- [ ] Gestion des clusters : projet maître, projets enfants, lots, contributions, capacités, membres et livrables.
- [ ] Gestion des contributions non financières : temps, expertise, matériel, équipement, espace et services.
- [ ] Gestion des budgets de projet et des versions de budget en coordination avec IA-10.
- [ ] Jalons, planning, tâches, responsables, preuves de réalisation et rapports d'avancement.
- [ ] Gestion des changements de périmètre, suspension, abandon, reprise et clôture.
- [ ] Publication publique uniquement après approbations centralisées.

### Critères d'acceptation

- [ ] Le porteur ne peut pas approuver ni publier son propre projet.
- [ ] Un cluster possède budget, lots, responsables, dates et livrables reliés au projet maître.
- [ ] Les changements budgétaires sont versionnés et soumis à autorisation.
- [ ] Les rapports publics ne dévoilent aucune pièce privée ou donnée sociale.

---

## IA-05 — DOSSIERS SOCIAUX ET AIDE CONFIDENTIELLE

**Branche :** `ia-05-solidarite-social`

### Fichiers réservés

- `apps/api/src/modules/social-cases/**`
- `apps/web/src/features/social-cases/**`
- `packages/contracts/src/social-cases/**`
- `database/migrations/social-cases/**`
- `tests/security/social-cases/**`

### Tâches

- [ ] Créer un dossier social confidentiel depuis une cellule habilitée ou un canal approuvé.
- [ ] Séparer identité, coordonnées, situation, preuves et données d'évaluation dans des objets/espaces à permissions distinctes.
- [ ] Gérer catégories d'aide et membres du foyer avec minimisation des données.
- [ ] Définir workflow local : réception, vérification de proximité, recommandation, transmission centrale.
- [ ] Définir workflow central : complément, revue sociale, contrôle de doublon, comité, décision, allocation, suivi et clôture.
- [ ] Gérer urgence, réévaluation, renouvellement, recours et réclamation.
- [ ] Gérer les fonds/programmes pouvant répondre à un besoin sans publier l'identité du bénéficiaire.
- [ ] Générer automatiquement une vue anonymisée et contrôler le risque de ré-identification.
- [ ] Masquer les données identifiantes dans tous les exports et rapports non autorisés.
- [ ] Gérer les accès temporaires et minimaux des experts, avec expiration et audit.
- [ ] Journaliser les consultations, exports et téléchargements de données sensibles.
- [ ] Définir la conservation et l'effacement uniquement selon une politique validée.

### Critères d'acceptation — impératifs

- [ ] Donateur, investisseur et porteur ne peuvent lire aucun dossier individuel.
- [ ] Aucun écran ou API ne permet un contact direct bénéficiaire ↔ donateur/entreprise/prestataire.
- [ ] Une cellule locale ne voit que les dossiers de son périmètre.
- [ ] Un expert ne voit que les éléments nécessaires à sa mission.
- [ ] Les accès non autorisés sont testés et enregistrés.
- [ ] Toute campagne publique liée à un besoin social est anonymisée et approuvée.

---

## IA-06 — EXPERTS, CONSULTANTS ET GESTION DES COMPÉTENCES

**Branche :** `ia-06-experts-competences`

### Fichiers réservés

- `apps/api/src/modules/experts/**`
- `apps/api/src/modules/assignments/**`
- `apps/web/src/features/experts/**`
- `apps/web/src/features/assignments/**`
- `packages/contracts/src/experts/**`
- `packages/contracts/src/assignments/**`
- `database/migrations/experts/**`
- `database/migrations/assignments/**`

### Tâches

- [ ] Annuaire des experts : domaines, qualifications, expérience, références et zones d'intervention.
- [ ] Vérification des diplômes, agréments ou preuves professionnelles selon la profession concernée.
- [ ] Gestion des contrats, disponibilités, tarifs et modalités de mission configurables.
- [ ] Déclaration des conflits d'intérêts et incompatibilités.
- [ ] Système d'affectation par la coordination/commission, jamais par accès libre à tous les dossiers.
- [ ] Missions individuelles et équipes multidisciplinaires rattachées à un projet, lot ou programme.
- [ ] Cahier de mission, objectifs, livrables, échéances, temps passé, validation et facturation éventuelle.
- [ ] Accompagnement continu : diagnostic, plan d'amélioration, mentorat, suivi et évaluation.
- [ ] Évaluation de la qualité des livrables et gestion des contestations.
- [ ] Gestion de la charge, historique des missions et indicateurs de performance des experts.

### Critères d'acceptation

- [ ] Aucun expert ne parcourt librement les dossiers confidentiels.
- [ ] Tout accès est limité à une mission et expire selon sa règle.
- [ ] Conflit d'intérêts déclaré = blocage/recusation suivant politique.
- [ ] Les livrables et avis d'expert sont distincts de la décision finale de la commission.

---

## IA-07 — COMMISSIONS, WORKFLOWS ET GOUVERNANCE

**Branche :** `ia-07-gouvernance-commissions`

### Fichiers réservés

- `apps/api/src/modules/committees/**`
- `apps/api/src/modules/decisions/**`
- `apps/api/src/modules/workflows/**`
- `apps/web/src/features/committees/**`
- `apps/web/src/features/decisions/**`
- `packages/contracts/src/committees/**`
- `packages/contracts/src/decisions/**`
- `database/migrations/committees/**`
- `database/migrations/decisions/**`

### Tâches

- [ ] Configurer commissions et sous-commissions, mandats, membres, suppléants et mandats temporels.
- [ ] Définir quorums, seuils, délégations et règles d'approbation à partir de paramètres validés (ne pas inventer).
- [ ] Gérer ordre du jour, convocation, dossier de séance, commentaires et pièces.
- [ ] Gérer déclaration de conflits d'intérêts, récusation, remplacement et traçabilité.
- [ ] Gérer avis, votes, abstentions, décision motivée et procès-verbal.
- [ ] Imposer deux approbateurs centraux distincts pour les opérations définies comme sensibles.
- [ ] Interdire à l'auteur d'une demande de l'approuver.
- [ ] Gérer statuts : accepté, refusé, suspendu, à compléter, reporté, annulé.
- [ ] Gérer décisions et délégations avec date d'effet, expiration et révocation.
- [ ] Gérer workflow d'escalade, appel et réexamen par une autorité distincte.
- [ ] Exposer au porteur ou à la cellule uniquement le statut et motif publiables.

### Critères d'acceptation

- [ ] Une cellule locale ne peut pas émettre une approbation finale de financement.
- [ ] Une personne ne peut pas satisfaire seule une double approbation.
- [ ] Un membre récusé ne peut ni voter ni approuver.
- [ ] Chaque décision a auteur, date, motif, mandat, approbateurs et trace non modifiable.

---

## IA-08 — DONS, ZAKAT, SADAQA, WAQF ET PROGRAMMES SOLIDAIRES

**Branche :** `ia-08-dons-zakat-waqf`

### Fichiers réservés

- `apps/api/src/modules/donations/**`
- `apps/api/src/modules/solidarity-programs/**`
- `apps/web/src/features/donations/**`
- `apps/web/src/features/solidarity-programs/**`
- `packages/contracts/src/donations/**`
- `packages/contracts/src/solidarity-programs/**`
- `database/migrations/donations/**`
- `database/migrations/solidarity-programs/**`

### Tâches

- [ ] Gérer campagnes et programmes solidaires, objectifs, calendrier, bénéficiaires institutionnels autorisés et règles de clôture.
- [ ] Distinguer typologies et affectations : don libre, don affecté, Zakat, Sadaqa, Waqf et fonds institutionnels.
- [ ] Associer chaque fonds à sa qualification, restriction d'usage, validation et comptabilité dédiée.
- [ ] Gérer contributions, promesses non encaissées, reçus, annulations, remboursements et statuts retournés par le partenaire.
- [ ] Produire des pages publiques agrégées, anonymisées et approuvées.
- [ ] Assurer le rattachement des ressources à un programme ou projet sans confusion de fonds.
- [ ] Gérer sponsors, entreprises et dons institutionnels avec vérification KYB selon le cadre applicable.
- [ ] Prévoir règles de dons récurrents uniquement si le partenaire supporte la fonction.
- [ ] Générer rapports agrégés, reçus et justificatifs de l'utilisation.
- [ ] Bloquer toute collecte réelle tant que partenaire, mandat, qualification et conditions nécessaires sont `NOT_CONFIGURED`.

### Critères d'acceptation

- [ ] Zakat, Sadaqa, Waqf et dons libres restent distinguables dans les écritures et rapports.
- [ ] Aucun donateur ne voit de personne aidée ni ne peut la contacter.
- [ ] Les promesses ne sont pas affichées comme des fonds encaissés.
- [ ] Une campagne non approuvée ou liée à un partenaire non habilité ne peut pas collecter.

---

## IA-09 — INVESTISSEMENT ET FINANCEMENT PARTICIPATIF ISLAMIQUE

**Branche :** `ia-09-investissement-islamique`  
**Statut par défaut :** `DISABLED` jusqu'aux validations et intégrations prouvées.

### Fichiers réservés

- `apps/api/src/modules/investment/**`
- `apps/web/src/features/investment/**`
- `packages/contracts/src/investment/**`
- `database/migrations/investment/**`
- `docs/investment/**`

### Tâches

- [ ] Définir un catalogue de mécanismes potentiels avec règles par produit : Qard Hasan, Moudharaba, Moucharaka, Mourabaha, Ijara, Istisna'a, Salam ou autre mécanisme validé.
- [ ] Ne jamais présenter tous ces mécanismes comme simultanément disponibles.
- [ ] Gérer dossier d'information, profil de risque, documents contractuels, conditions, frais validés et avertissements.
- [ ] Gérer éligibilité et vérification de l'investisseur selon exigences du partenaire et régime applicable.
- [ ] Gérer souscription, consentement, signature, confirmation, annulation et preuves.
- [ ] Gérer minimum/maximum, période, seuil, clôture et événements prévus au contrat, selon paramètres validés.
- [ ] Gérer compte de référence dédié par projet lorsque le cadre applicable l'exige.
- [ ] Gérer suivi des projets financés, rapports, événements de défaut et réclamations.
- [ ] Gérer reporting spécifique du régime et génération des exports requis après validation juridique.
- [ ] Bloquer la souscription si l'agrément, le mandat, le partenaire, les contrats, le référent charaïque ou les documents applicables ne sont pas vérifiés.
- [ ] Ne jamais promettre rendement, garantie du capital, liquidité ou absence de risque.

### Critères d'acceptation

- [ ] Le module est désactivé par défaut.
- [ ] Aucune souscription ou opération fictive en production.
- [ ] Les données de l'investissement sont isolées du circuit des dons.
- [ ] Un projet ne peut pas être ouvert à la souscription sans checklist de conformité signée.

---

## IA-10 — ERP FINANCE, BUDGETS, COMPTABILITÉ DE GESTION ET CONTRÔLE

**Branche :** `ia-10-erp-finance-budget`

**Objectif :** livrer un véritable module de gestion financière et de pilotage organisationnel adapté à MASJIDCOM, sans le confondre avec un service bancaire ou la comptabilité officielle de chaque partenaire.

### Fichiers réservés

- `apps/api/src/modules/finance/**`
- `apps/api/src/modules/budgets/**`
- `apps/api/src/modules/cost-centers/**`
- `apps/api/src/modules/procurement/**`
- `apps/api/src/modules/contracts-management/**`
- `apps/web/src/features/finance/**`
- `apps/web/src/features/budgets/**`
- `apps/web/src/features/procurement/**`
- `packages/contracts/src/finance/**`
- `packages/contracts/src/budgets/**`
- `packages/contracts/src/procurement/**`
- `database/migrations/finance/**`
- `database/migrations/budgets/**`
- `database/migrations/procurement/**`

### A. Gestion budgétaire

- [ ] Budget annuel de fonctionnement MASJIDCOM.
- [ ] Budgets par programme, territoire, cellule, campagne, projet, cluster, service et centre de coûts.
- [ ] Budget initial, révision, transfert autorisé, budget engagé, réalisé, reste disponible et prévision à terminaison.
- [ ] Ventilation par nature de dépense, compte, période, source de financement et fonds affecté.
- [ ] Workflow de préparation, revue, approbation, publication interne et clôture budgétaire.
- [ ] Contrôle préalable des engagements pour éviter les dépassements.
- [ ] Analyse budget vs réalisé, écarts, prévisions et alertes de dépassement.
- [ ] Scénarios, versions, hypothèses et historique des révisions.

### B. Comptabilité de gestion et grand livre interne

- [ ] Plan de comptes configurable à valider avec un professionnel comptable algérien et les besoins de consolidation.
- [ ] Comptabilité analytique par programme, projet, territoire, centre de coût et type de fonds.
- [ ] Écritures en partie double pour les événements de gestion pertinents, avec validation et période comptable.
- [ ] Journal append-only : correction par contrepassation, jamais par suppression silencieuse.
- [ ] Balance, journaux, grands livres, états de gestion et exports comptables.
- [ ] Rapprochement des références de partenaires avec les écritures MASJIDCOM.
- [ ] Gestion des pièces justificatives, factures, avoirs, notes de frais et validations.
- [ ] Distinction claire entre fonds gérés par les partenaires, ressources propres et engagements budgétaires.
- [ ] Multi-devise en architecture, DZD activé initialement ; conversion et taux uniquement via source approuvée et règles validées.
- [ ] Pas de certification de conformité IFRS ou d'un référentiel national sans validation d'un professionnel habilité.

### C. Trésorerie de gestion et visibilité des flux

- [ ] Prévisions d'encaissements/décaissements et suivi des statuts remontés par la banque/PSP.
- [ ] Vue des comptes et soldes de référence seulement si le partenaire autorise l'API et le périmètre.
- [ ] Rapprochement par identifiant, montant, date, devise et statut.
- [ ] Prévision de liquidité et alertes sur engagements futurs.
- [ ] Aucune conservation de carte, PIN, OTP ou secret bancaire par MASJIDCOM.
- [ ] Aucun déclenchement de virement depuis une fonction d'administration générale.

### D. Achats, fournisseurs et contrats internes

- [ ] Répertoire de fournisseurs vérifiés et catégories d'achat.
- [ ] Demande d'achat, cahier des charges, consultations/devis, comparaison et justification du choix.
- [ ] Bon de commande, réception, facture et contrôle budgétaire.
- [ ] Contrats, échéances, renouvellements, responsables, pièces, avenants et alertes.
- [ ] Engagement, service fait, validation et transmission à l'outil ou partenaire de paiement autorisé.
- [ ] Séparation demandeur, approbateur, réceptionnaire et comptable.

### E. Ressources et gestion opérationnelle légère

- [ ] Centres de responsabilité, équipes, fonctions, habilitations et capacité opérationnelle.
- [ ] Suivi de charge et disponibilité des équipes internes et experts sans construire une paie non prévue.
- [ ] Gestion des actifs et équipements de MASJIDCOM si nécessaire : inventaire, affectation, maintenance et sortie.

### Critères d'acceptation

- [ ] Les montants sont exacts et ne sont pas calculés en flottants imprécis.
- [ ] Tout engagement est contrôlé par rapport au disponible ou soumis à dérogation approuvée.
- [ ] Toute écriture est équilibrée et traçable.
- [ ] Les fonds affectés ne sont pas mélangés aux ressources libres.
- [ ] Les données de gestion ne prétendent pas être les relevés bancaires ni la comptabilité légale du partenaire.
- [ ] Les exports peuvent être rapprochés avec les références du partenaire.

---

## IA-11 — PAIEMENTS, BANQUES, PSP ET INTÉGRATIONS EXTERNES

**Branche :** `ia-11-paiements-integrations`  
**Condition :** les adaptateurs se développent avec sandbox/mocks contractuels, mais les flux réels restent désactivés tant que le partenaire et les autorisations ne sont pas validés.

### Fichiers réservés

- `apps/api/src/modules/payment-adapters/**`
- `apps/api/src/modules/provider-webhooks/**`
- `apps/api/src/modules/reconciliation/**`
- `apps/web/src/features/payment-status/**`
- `packages/contracts/src/payment-integrations/**`
- `database/migrations/payment-integrations/**`
- `docs/integrations/**`

### Tâches

- [ ] Définir une abstraction fournisseur indépendante d'une banque ou d'un PSP spécifique.
- [ ] Créer adaptateurs sandbox avec identifiants fictifs marqués test-only.
- [ ] Gérer initialisation, retour utilisateur, callback serveur, statut, annulation et remboursement.
- [ ] Vérifier signature, timestamp, nonce/rejeu, idempotence et origine des webhooks.
- [ ] Implémenter les rapprochements à partir des fichiers/références réels autorisés.
- [ ] Gérer rejets, litiges, doubles paiements, paiements tardifs et remboursement partiel si le partenaire le permet.
- [ ] Gérer rotation des secrets et révocation d'un partenaire.
- [ ] Isoler les identifiants par environnement et partenaire.
- [ ] Documenter contrat API, responsabilité, logs, erreurs et procédure de panne.
- [ ] Connecter les événements aux domaines dons, investissement et ERP via événements internes.
- [ ] Afficher `NOT_CONFIGURED` tant que l'intégration réelle n'a pas été validée.

### Critères d'acceptation

- [ ] Un statut client ou une simple redirection navigateur ne confirme jamais un paiement.
- [ ] Un webhook non signé, rejoué ou incohérent est rejeté et journalisé.
- [ ] Les événements répétés ne créent pas deux opérations.
- [ ] Aucun secret carte ou authentification forte de paiement n'est stocké par MASJIDCOM.
- [ ] Les tests sandbox sont explicitement identifiés et jamais confondus avec des transactions réelles.

---

## IA-12 — SYSTÈME DE MANAGEMENT DE LA QUALITÉ (SMQ)

**Branche :** `ia-12-smq-qualite`

### Fichiers réservés

- `apps/api/src/modules/quality/**`
- `apps/web/src/features/quality/**`
- `packages/contracts/src/quality/**`
- `database/migrations/quality/**`
- `docs/quality-management/**`

### Tâches

- [ ] Cartographie des processus MASJIDCOM : gouvernance, projets, aide sociale, dons, investissement, partenaires, support, sécurité et finance.
- [ ] Fiches processus : objectif, propriétaire, entrées, sorties, risques, contrôles et KPI.
- [ ] Politique qualité, objectifs qualité, version, approbation et diffusion contrôlée.
- [ ] Procédures, modes opératoires, instructions, formulaires et preuves.
- [ ] Gestion des non-conformités, incidents qualité et réclamations.
- [ ] Actions correctives et préventives (CAPA), responsable, délai, cause racine et contrôle d'efficacité.
- [ ] Audits internes : programme, checklist, constats, preuves, rapport et suivi.
- [ ] Revues de direction, comptes rendus, décisions et actions.
- [ ] Gestion des risques et opportunités de processus.
- [ ] Compétences, formations, évaluations et habilitations liées aux processus.
- [ ] Enquêtes de satisfaction des porteurs, donateurs, experts, cellules et partenaires avec protection des données.
- [ ] Historique des versions et diffusion des documents contrôlés en liaison avec IA-13 GED.

### Critères d'acceptation

- [ ] Une non-conformité peut être suivie jusqu'à la vérification d'efficacité de la correction.
- [ ] Une procédure obsolète n'est plus utilisée comme version courante.
- [ ] Les indicateurs qualité ont une définition, un responsable, une fréquence et une source.
- [ ] Le produit ne prétend pas être certifié ISO ; il fournit un SMQ configurable et alignable sur des référentiels, la certification étant externe.

---

## IA-13 — GED / eGED : GESTION ÉLECTRONIQUE DES DOCUMENTS

**Branche :** `ia-13-ged-documents`

### Fichiers réservés

- `apps/api/src/modules/documents/**`
- `apps/api/src/modules/document-workflows/**`
- `apps/web/src/features/documents/**`
- `packages/contracts/src/documents/**`
- `database/migrations/documents/**`
- `docs/document-management/**`

### Tâches

- [ ] Classement documentaire par espace, organisation, projet, dossier, campagne, finance, qualité et conformité.
- [ ] Métadonnées : type, propriétaire, auteur, date, version, classification, durée de conservation et état.
- [ ] Gestion de versions, comparaison, historique, approbation et publication contrôlée.
- [ ] Accès privé par rôle, organisation, territoire, projet, mission et niveau de confidentialité.
- [ ] Stockage privé, chiffrement, antivirus/quarantaine, validation du MIME réel et limites.
- [ ] Liens temporaires, révocation et journalisation des téléchargements.
- [ ] Recherche par métadonnées ; OCR seulement comme service optionnel et vérifié.
- [ ] Circuits de validation documentaire, visa, approbation et signature externe si partenaire connecté.
- [ ] Archivage, gel légal (legal hold), destruction autorisée et preuve de destruction selon politique validée.
- [ ] Documents qualité contrôlés en coordination avec IA-12.
- [ ] Documents d'information et contrats des investissements en coordination avec IA-09.
- [ ] Export de dossier selon permissions et journal d'audit.

### Critères d'acceptation

- [ ] Aucun document confidentiel n'est accessible par URL publique permanente.
- [ ] Une ancienne version est conservée et identifiée selon la politique.
- [ ] Toute consultation/téléchargement d'un document sensible est traçable.
- [ ] Aucune règle de conservation légale n'est inventée par l'IA.

---

## IA-14 — KPI, BUSINESS INTELLIGENCE ET REPORTING

**Branche :** `ia-14-kpi-bi-rapports`

### Fichiers réservés

- `apps/api/src/modules/analytics/**`
- `apps/api/src/modules/reports/**`
- `apps/web/src/features/analytics/**`
- `apps/web/src/features/reports/**`
- `packages/contracts/src/analytics/**`
- `database/migrations/analytics/**`
- `docs/analytics/**`

### Tâches

- [ ] Catalogue central des KPI avec formule, unité, fréquence, propriétaire, source, périmètre et date de mise à jour.
- [ ] Tableaux de bord par profil : direction, commission, cellule, projet, finance, qualité, partenaires et audit.
- [ ] Indicateurs sociaux agrégés et anonymisés ; ne pas exposer les petits groupes permettant une ré-identification.
- [ ] Indicateurs projets : nombre par statut, durée des étapes, budget, avancement, retards, risques et taux de clôture.
- [ ] Indicateurs financiers : budget initial, engagé, réalisé, reste, écart, fonds affectés, rapprochement et frais autorisés.
- [ ] Indicateurs dons : promesses distinctes des montants encaissés, contributions, programmes et affectations.
- [ ] Indicateurs investissements uniquement lorsque circuit activé et données validées.
- [ ] Indicateurs qualité : non-conformités, CAPA, délais, audits et satisfaction.
- [ ] Indicateurs experts : missions, délais, livrables acceptés, charge et satisfaction.
- [ ] Filtres temporels, géographiques et par organisation selon droit d'accès.
- [ ] Exports PDF/XLSX/CSV autorisés, filtrés et journalisés.
- [ ] Historisation des valeurs et versionnement des formules KPI.
- [ ] Contrôler fraîcheur, complétude, qualité et provenance des données.

### Critères d'acceptation

- [ ] Chaque KPI peut être recalculé depuis une source traçable.
- [ ] Un chiffre simulé ou incomplet est marqué comme tel.
- [ ] Les permissions sont appliquées aux données sous-jacentes, pas uniquement au graphique.
- [ ] Les exports sensibles nécessitent le droit approprié et sont audités.

---

## IA-15 — CRM, COMMUNICATIONS, NOTIFICATIONS ET RÉCLAMATIONS

**Branche :** `ia-15-crm-communications`

### Fichiers réservés

- `apps/api/src/modules/crm/**`
- `apps/api/src/modules/notifications/**`
- `apps/api/src/modules/complaints/**`
- `apps/web/src/features/crm/**`
- `apps/web/src/features/notifications/**`
- `apps/web/src/features/complaints/**`
- `packages/contracts/src/crm/**`
- `packages/contracts/src/notifications/**`
- `database/migrations/crm/**`
- `database/migrations/notifications/**`
- `database/migrations/complaints/**`

### Tâches

- [ ] CRM institutionnel : donateurs, sponsors, entreprises, institutions, associations, partenaires et prospects.
- [ ] Historique des interactions et conventions, avec bases légales et préférences de contact.
- [ ] Segmentation et campagnes de communication non intrusive ; consentements et désinscription.
- [ ] Centre de notifications dans l'application, préférences, modèles et statut de livraison.
- [ ] Adaptateurs e-mail/SMS/notifications push à configurer avec fournisseur réel.
- [ ] Notifications métier : dossier à compléter, mission attribuée, décision, jalon, incident et échéance.
- [ ] Réclamations, recours, signalements et demandes de support avec niveaux de priorité et SLA configurables.
- [ ] Gestion des affectations, réponses, escalades, pièces et clôture.
- [ ] Base de connaissances et FAQ de premier niveau si validées.
- [ ] Ne jamais envoyer à un donateur une identité ou un détail sensible de bénéficiaire social.

### Critères d'acceptation

- [ ] Consentements, préférences et désinscriptions sont respectés.
- [ ] Les notifications ne contiennent pas de données sensibles inutiles.
- [ ] L'état d'envoi externe est exact et n'est pas simulé.
- [ ] Chaque réclamation possède responsable, statut, échéance et historique.

---

## IA-16 — SÉCURITÉ, QA TRANSVERSALE ET RECETTE

**Branche :** `ia-16-securite-qa-recette`

### Fichiers réservés

- `tests/security/**`
- `tests/e2e/**`
- `tests/accessibility/**`
- `tests/performance/**`
- `docs/security/**`
- `docs/quality-assurance/**`
- Rapports de recette dans `reports/qa/**`

### Tâches

- [ ] Construire la stratégie de test et la matrice exigences ↔ cas de test.
- [ ] Tests unitaires, intégration, API, end-to-end et tests négatifs inter-rôles.
- [ ] Tests multi-tenant/territorial : organisation A ne lit pas les données de B.
- [ ] Tests de confidentialité sociale : aucun accès donateur/investisseur/visiteur ; aucun export identifiant.
- [ ] Tests de séparation des tâches et double approbation.
- [ ] Tests de séparation des circuits dons/investissements et fonds affectés.
- [ ] Tests de transactions, idempotence, webhooks et rapprochement sandbox.
- [ ] Analyse OWASP adaptée, dépendances, secrets, injections, XSS, CSRF, SSRF, contrôle de fichiers et permissions.
- [ ] Tests de restauration de sauvegarde et intégrité de journaux.
- [ ] Tests d'accessibilité clavier et lecteur d'écran ; vérification des contrastes.
- [ ] Tests de charge ciblés et rapport des seuils mesurés.
- [ ] Vérification des traductions et du RTL arabe.
- [ ] Tests de non-régression avant chaque release candidate.
- [ ] Ouvrir des issues de correction aux IA propriétaires ; ne pas modifier leurs chemins métier sans accord.

### Critères d'acceptation

- [ ] Aucune vulnérabilité critique ou élevée non traitée sans acceptation écrite du risque.
- [ ] Tous les tests de confidentialité et de double contrôle passent.
- [ ] Les scénarios métier majeurs sont couverts et associés à des exigences.
- [ ] Les rapports précisent l'environnement, les versions, les commandes et les résultats réels.
- [ ] Aucun résultat de test non exécuté n'est présenté comme réussi.

---

## IA-17 — DEVOPS, DÉPLOIEMENT ET EXPLOITATION

**Branche :** `ia-17-devops-exploitation`

### Fichiers réservés

- `infra/production/**`
- `infra/staging/**`
- `infra/monitoring/**`
- `.github/workflows/release-*.yml`
- `docs/operations/**`
- `scripts/operations/**`

### Tâches

- [ ] Définir les environnements local, test, staging et production.
- [ ] Préparer Dockerfiles multi-stage, images minimales et exécution non-root.
- [ ] Définir pipeline CI/CD avec approbation manuelle avant production.
- [ ] Gérer secrets via coffre ou mécanisme adapté ; aucune clé dans GitHub, image ou frontend.
- [ ] Définir hébergement et localisation après validation juridique, budget, contrats et exigences de données.
- [ ] Configurer TLS, DNS, WAF/anti-DDoS et politiques réseau selon le fournisseur choisi.
- [ ] Configurer sauvegardes chiffrées, rétention et restauration testée.
- [ ] Définir RPO/RTO réalistes avec les responsables et vérifier par exercice.
- [ ] Mettre en place logs centralisés, métriques, traces, alertes et procédures d'escalade.
- [ ] Définir gestion des incidents, vulnérabilités, patchs et révocation de secrets.
- [ ] Documenter déploiement, rollback, maintenance, rotation et reprise après sinistre.
- [ ] Préparer checklist Go-Live et procédure de suspension d'une intégration financière.

### Critères d'acceptation

- [ ] Staging peut être déployé de manière reproductible.
- [ ] Les secrets sont absents des artefacts publiés et du navigateur.
- [ ] Une restauration de sauvegarde est démontrée et documentée.
- [ ] Production ne peut pas être déployée sans approbation et gates de sécurité/recette.

---

# 7. MODULES TRANSVERSAUX — EXIGENCES À NE PAS OUBLIER

## 7.1 Gestion d'entreprise et ERP adapté à MASJIDCOM

L'ERP ne doit pas devenir un outil générique disproportionné. Il doit couvrir la gestion interne de MASJIDCOM et le pilotage financier des programmes/projets, en respectant les mandats et la séparation des fonds.

- Gestion budgétaire et analytique multi-niveaux.
- Centres de coûts, programmes, projets, territoires et fonds affectés.
- Engagements, dépenses, justificatifs, fournisseurs, achats et contrats.
- Grand livre de gestion en partie double et exports contrôlés.
- Prévisions, écarts, clôtures, rapprochements et pistes d'audit.
- Pilotage de portefeuille et gestion des risques de projets.
- Suivi de capacité et ressources des équipes/experts.
- Gestion d'actifs internes lorsque le périmètre le justifie.

## 7.2 SMQ

Le SMQ doit couvrir les processus, procédures, documents maîtrisés, objectifs, risques, audits, non-conformités, CAPA, satisfaction et revue de direction. Il peut être aligné avec des pratiques reconnues telles qu'ISO 9001, mais ne doit jamais afficher « certifié ISO » sans certificat délivré par un organisme compétent.

## 7.3 GED/eGED

La GED doit assurer classement, contrôle de versions, indexation, métadonnées, règles d'accès, validation, preuve, archivage, conservation, gel légal et destruction contrôlée. La durée de conservation est un paramètre validé juridiquement, pas une valeur inventée par l'IA.

## 7.4 KPI et BI

Chaque indicateur possède une définition, une formule versionnée, une source, un responsable, une fréquence, un périmètre, un contrôle de qualité et une date de rafraîchissement. Les indicateurs sociaux sont agrégés et protégés contre la ré-identification.

## 7.5 Gestion de projet professionnelle

Prévoir portefeuille, programmes, projets, sous-projets, lots, responsables, calendrier, jalons, tâches, dépendances, risques, problèmes, changements, budget, livrables, résultats et clôture. Les projets collaboratifs doivent pouvoir être suivis par contribution sans rendre leurs budgets ou pièces visibles à des participants non habilités.

## 7.6 Sécurité et conformité

MFA des rôles sensibles, chiffrement en transit et au repos, sessions protégées, permissions serveur, stockage privé, scan des pièces, sauvegardes et restauration, audit append-only, gestion d'incident, analyse d'impact, registre des traitements et gestion des demandes des personnes concernées. Les obligations exactes doivent être validées par un conseil local à jour avant production.

---

# 8. INTÉGRATION ENTRE LES IA — CONTRATS ET PROPRIÉTÉ

## 8.1 Contrats à publier par chaque IA

Avant de coder les écrans ou de consommer le domaine d'une autre IA, chaque agent publie dans son dossier :

- `README.md` du domaine ;
- schéma des entités et relations ;
- endpoints API et exemples de requêtes/réponses ;
- permissions par rôle et portée ;
- événements métier émis/reçus ;
- migrations et stratégie de données ;
- erreurs possibles et états métier ;
- tests et critères de recette.

## 8.2 Contrats partagés

- Contrats généraux : IA-00.
- Identité et autorisations : IA-02.
- Organisations/territoires : IA-03.
- Projets/clusters : IA-04.
- Dossiers sociaux : IA-05.
- Commissions/décisions : IA-07.
- Fonds/dons : IA-08.
- Investissements : IA-09.
- Budgets/grand livre : IA-10.
- Transactions externes : IA-11.
- Documents : IA-13.

Un domaine ne modifie pas le schéma ou l'API propriétaire d'un autre domaine. Il déclare son besoin dans une issue et utilise un événement/API documenté.

## 8.3 Événements métier — exemples

Les noms définitifs sont fixés par IA-00, mais les événements doivent être idempotents, versionnés et documentés :

- `identity.user_verified`
- `organization.activated`
- `territory.cell_authorized`
- `project.submitted`, `project.approved`, `project.published`, `project.suspended`, `project.closed`
- `cluster.created`, `cluster.work_package_assigned`, `cluster.deliverable_accepted`
- `social_case.recommended`, `social_case.approved`, `social_case.closed` (sans donnée nominative dans les événements généraux)
- `committee.decision_recorded`
- `donation.payment_confirmed` (uniquement après confirmation serveur partenaire)
- `investment.subscription_confirmed` (uniquement circuit activé et confirmation vérifiée)
- `budget.commitment_created`, `budget.limit_exceeded`
- `document.version_approved`
- `quality.nonconformity_opened`, `quality.capa_verified`
- `complaint.received`, `complaint.resolved`

Ne jamais publier dans un bus général l'identité, les coordonnées ou les détails sensibles d'un dossier social. Utiliser des identifiants opaques et un service autorisé.

---

# 9. PLAN DE LIVRAISON ET JALONS

## Jalon J0 — Fondation

- [ ] IA-00 : dépôt, architecture, CI, PostgreSQL, conventions, contrats communs et guide de contribution.
- [ ] Revue du prototype 1.0.1 et décision documentée de réutilisation ou non.

## Jalon J1 — Identité et gouvernance territoriale

- [ ] IA-01 : design system.
- [ ] IA-02 : identité et permissions.
- [ ] IA-03 : organisations et territoires.

## Jalon J2 — Cœur opérationnel

- [ ] IA-04 : projets et clusters.
- [ ] IA-05 : dossiers sociaux.
- [ ] IA-06 : experts et missions.
- [ ] IA-07 : commissions et décisions.

## Jalon J3 — Circuits financiers et ERP

- [ ] IA-08 : dons et programmes solidaires.
- [ ] IA-09 : investissement en mode inactif tant que non autorisé.
- [ ] IA-10 : ERP, finance et budgets.
- [ ] IA-11 : adaptateurs et paiements via partenaires.

## Jalon J4 — Gouvernance d'entreprise et pilotage

- [ ] IA-12 : SMQ.
- [ ] IA-13 : GED/eGED.
- [ ] IA-14 : KPI/BI et reporting.
- [ ] IA-15 : CRM, notifications et réclamations.

## Jalon J5 — Sécurité et production

- [ ] IA-16 : recette, audits et tests transversaux.
- [ ] IA-17 : DevOps, exploitation, sauvegardes et reprise.
- [ ] Recette fonctionnelle du propriétaire et des représentants métier.
- [ ] Validation juridique, financière, partenaire et charaïque selon les fonctions activées.
- [ ] Release candidate, audit indépendant puis décision Go/No-Go.

---

# 10. DÉFINITION COMMUNE DE « TERMINÉ » (DEFINITION OF DONE)

Une tâche ne peut être cochée comme terminée que si toutes les conditions applicables sont remplies :

- [ ] Le scénario métier est implémenté de bout en bout, pas uniquement maquetté.
- [ ] Les écrans sont reliés à une API réelle et à une base réelle.
- [ ] Les validations côté serveur existent ; les contrôles frontend ne sont que complémentaires.
- [ ] Les permissions par rôle, organisation, territoire, ressource et sensibilité sont testées.
- [ ] Les cas d'erreur, états vides, chargement, absence de configuration et indisponibilité sont gérés.
- [ ] Les tests unitaires et d'intégration passent.
- [ ] Les tests E2E concernés passent dans CI.
- [ ] Les migrations passent sur une base vierge et une base de version précédente.
- [ ] Les actions sensibles sont auditées.
- [ ] La documentation, les contrats API et les scénarios de recette sont à jour.
- [ ] Les écrans sont utilisables en français, arabe RTL et anglais selon le périmètre activé.
- [ ] Les tests de responsive et d'accessibilité sont réalisés.
- [ ] Aucun secret, donnée personnelle réelle ou fixture sensible n'est committé.
- [ ] Aucun faux paiement, faux avis juridique, faux agrément ou faux état de vérification n'est affiché.
- [ ] La Pull Request a été revue et approuvée avant fusion.

---

# 11. CRITÈRES GLOBAUX DE RECETTE DU PRODUIT FINAL

Le produit ne peut pas être déclaré prêt à l'exploitation réelle avant de démontrer au minimum les scénarios suivants :

1. Un visiteur consulte uniquement des projets/programmes approuvés.
2. Un porteur dépose un projet, complète ses pièces, reçoit une demande de correction et suit la décision.
3. Un cluster regroupe plusieurs porteurs, lots, responsables, budgets et livrables.
4. Une cellule locale crée et vérifie un dossier dans son territoire mais ne peut pas prendre la décision financière finale.
5. Une cellule ne peut pas consulter les dossiers d'une autre cellule.
6. Une famille aidée reste invisible aux donateurs, investisseurs et entreprises ; aucun canal de contact direct n'existe.
7. Un expert reçoit une mission restreinte, remet un livrable et perd l'accès à l'expiration de la mission.
8. Une commission applique quorum, récusation et double validation ; une personne ne peut approuver sa propre décision.
9. Une campagne de dons distingue promesses, autorisations, paiements confirmés, remboursements et montants effectivement rapprochés.
10. Zakat, Sadaqa, Waqf et dons libres sont suivis selon leurs qualifications et restrictions validées.
11. L'investissement reste inaccessible si les conditions réglementaires, contractuelles et partenaires ne sont pas prouvées.
12. Un budget distingue initial, révisé, engagé, réalisé, disponible et prévisionnel.
13. Une dépense non autorisée ou supérieure au budget déclenche un contrôle approprié.
14. Le grand livre est équilibré, traçable et corrigé par contrepassation, jamais par suppression.
15. Un webhook erroné, rejoué ou non signé ne confirme pas un paiement.
16. Un rapprochement met en évidence les transactions manquantes, doublons et écarts.
17. Une GED permet recherche, versionnage, validation, contrôle d'accès et audit de téléchargement.
18. Le SMQ permet d'ouvrir et clôturer une non-conformité après vérification de l'efficacité de l'action.
19. Un KPI affiche formule, source, date de rafraîchissement, périmètre et définition.
20. Un administrateur technique ne peut pas réaliser une opération financière sensible.
21. Un auditeur peut consulter les preuves autorisées sans les modifier.
22. Une réclamation peut être enregistrée, affectée, traitée, escaladée et clôturée.
23. Le site fonctionne en français, arabe RTL et anglais sur mobile, tablette et desktop.
24. Une sauvegarde est restaurée avec preuve de cohérence et rapport d'exercice.
25. Une panne d'intégration affiche un état exact et ne marque pas faussement une opération comme réussie.

---

# 12. DÉPENDANCES EXTERNES — NE PAS INVENTER

Les éléments ci-dessous doivent être fournis ou validés par le propriétaire et les spécialistes compétents. Une IA de développement peut préparer des interfaces d'intégration, mais ne peut pas décider à leur place.

- [ ] Entité juridique porteuse de MASJIDCOM, statut, siège, représentants et responsabilités.
- [ ] Conseil juridique algérien compétent et avis sur les activités réellement exercées.
- [ ] Qualification et statut requis pour financement/investissement participatif ; éventuel partenaire autorisé/mandat.
- [ ] Banque/PSP autorisé, convention, sandbox, API, comptes de référence et procédures de rapprochement.
- [ ] Référent/instance charaïque et avis/certificats nécessaires par produit.
- [ ] Qualification des collectes Zakat, Sadaqa, Waqf, dons affectés et traitement des fonds.
- [ ] Responsable de traitement, DPO si requis, registre, analyse d'impact, sous-traitants et politique de conservation.
- [ ] Hébergeur, localisation des données, sauvegardes, support, budget et contrats.
- [ ] Politique sociale : critères, urgences, justificatifs, niveaux d'aide, recours et contrôle des doublons.
- [ ] Politique de commission : composition, quorum, délégations, seuils et double approbation.
- [ ] Politique tarifaire : frais, commissions, rémunération d'experts et frais partenaires.
- [ ] Territoire pilote, premières mosquées/cellules, organisation des formations et support.
- [ ] Langues et contenus finaux validés.
- [ ] Sources officielles actualisées et validation professionnelle du plan comptable, des rapports et obligations de gestion.

Tant que les dépendances d'un circuit ne sont pas validées, garder ce circuit bloqué. Le reste de la plateforme peut fonctionner sur des données de test et des fonctions non financières autorisées.

---

# 13. MODÈLE DE MESSAGE À DONNER À CHAQUE IA

Copier le bloc ci-dessous, puis remplacer les valeurs entre crochets par la fiche de mission de l'IA concernée.

```text
Tu es l'IA [ID] responsable du domaine [NOM DU DOMAINE] du projet MASJIDCOM.

SOURCE DE VÉRITÉ :
- Lis d'abord TACHES.md à la racine.
- Lis la spécification maître MASJIDCOM et les décisions confirmées.
- Respecte les règles non négociables : séparation des dons/investissements, confidentialité des bénéficiaires, cellule locale sans décision financière finale, double approbation centrale, absence de simulation financière.

BRANCHE : [NOM EXACT DE BRANCHE]
CHEMINS AUTORISÉS : [LISTE EXACTE DES DOSSIERS/FICHIERS]
CHEMINS INTERDITS : tous les autres chemins, notamment ceux des autres IA.

MISSION :
[Copier ici les tâches de la fiche IA attribuée.]

RÈGLES :
1. Ne travaille que dans ta branche et tes chemins réservés.
2. Ne crée pas un deuxième projet, une autre API, un autre système de styles ou une autre base de données.
3. N'écrase aucun fichier commun et ne modifie jamais TACHES.md.
4. Respecte les contrats API, les conventions, les composants et les migrations définis par IA-00.
5. Ne suppose pas qu'une intégration externe est disponible. Utilise NOT_CONFIGURED/DISABLED tant que les preuves ne sont pas fournies.
6. N'invente aucune règle juridique, financière, de Zakat ou de conformité.
7. Ajoute les tests, les permissions négatives, les erreurs et la documentation de ton domaine.
8. Ne supprime pas des fonctions existantes pour contourner une difficulté.
9. Si une modification d'un chemin partagé est indispensable, arrête-toi et ouvre une demande à IA-00 au lieu de modifier le fichier.
10. N'annonce comme réussi que les tests réellement exécutés et donne les commandes/résultats.

LIVRABLES DE TA PULL REQUEST :
- code fonctionnel de ton domaine ;
- migrations SQL versionnées ;
- contrats/types API ;
- interface connectée à l'API ;
- tests unitaires, intégration et accès interdits ;
- README du domaine et critères de recette ;
- liste des limites, dépendances et points nécessitant validation.

Avant de terminer : vérifie `git status`, assure-toi de ne modifier aucun chemin hors périmètre, exécute les tests disponibles, committe sur ta branche et ouvre une Pull Request vers develop. Ne fusionne pas toi-même.
```

---

# 14. FICHE DE SUIVI DES PULL REQUESTS

À compléter uniquement par IA-00 / le responsable du dépôt après vérification.

| IA | Branche | PR GitHub | Tests contrôlés | Revue | Fusion develop | Commentaires |
|---|---|---|---|---|---|---|
| IA-00 | `ia-00-foundation` | À créer | À faire | À faire | [ ] | |
| IA-01 | `ia-01-design-system` | À créer | À faire | À faire | [ ] | |
| IA-02 | `ia-02-identity-access` | À créer | À faire | À faire | [ ] | |
| IA-03 | `ia-03-organisations-territoires` | À créer | À faire | À faire | [ ] | |
| IA-04 | `ia-04-projets-clusters` | À créer | À faire | À faire | [ ] | |
| IA-05 | `ia-05-solidarite-social` | À créer | À faire | À faire | [ ] | |
| IA-06 | `ia-06-experts-competences` | À créer | À faire | À faire | [ ] | |
| IA-07 | `ia-07-gouvernance-commissions` | À créer | À faire | À faire | [ ] | |
| IA-08 | `ia-08-dons-zakat-waqf` | À créer | À faire | À faire | [ ] | |
| IA-09 | `ia-09-investissement-islamique` | À créer | À faire | À faire | [ ] | |
| IA-10 | `ia-10-erp-finance-budget` | À créer | À faire | À faire | [ ] | |
| IA-11 | `ia-11-paiements-integrations` | À créer | À faire | À faire | [ ] | |
| IA-12 | `ia-12-smq-qualite` | À créer | À faire | À faire | [ ] | |
| IA-13 | `ia-13-ged-documents` | À créer | À faire | À faire | [ ] | |
| IA-14 | `ia-14-kpi-bi-rapports` | À créer | À faire | À faire | [ ] | |
| IA-15 | `ia-15-crm-communications` | À créer | À faire | À faire | [ ] | |
| IA-16 | `ia-16-securite-qa-recette` | À créer | À faire | À faire | [ ] | |
| IA-17 | `ia-17-devops-exploitation` | À créer | À faire | À faire | [ ] | |

---

# 15. CONSIGNE FINALE AU CHEF DE PROJET / IA COORDINATRICE

- Démarrer par IA-00 et ne pas lancer 17 IA avant que les contrats, chemins et le socle soient figés.
- Ensuite, lancer en parallèle uniquement les missions dont les dépendances sont prêtes.
- Maintenir une seule branche `develop` comme zone d'intégration ; fusionner une PR après contrôle.
- À chaque fusion, exécuter la CI complète et résoudre les régressions avant la PR suivante si elles touchent le socle.
- Mettre à jour ce fichier après la revue des livrables, pas sur la seule déclaration de l'IA.
- Préparer des versions intégrées régulièrement ; ne pas attendre la fin de tous les modules pour détecter les incompatibilités.
- Organiser une démonstration métier et une recette par jalon avec des utilisateurs représentatifs.
- Garder les circuits financiers désactivés jusqu'à preuve des validations externes.
- Ne déclarer MASJIDCOM « prêt pour la production » qu'après recette complète, revue sécurité indépendante, restauration testée, procédures support/incidents, validation juridique et configuration effective des partenaires nécessaires.

**Livraison finale attendue :** un dépôt GitHub intégré, documenté et testable ; un seul ZIP de release avec code source et instructions d'installation ; un rapport de tests exécutés ; une liste transparente des fonctions actives, désactivées et dépendantes d'un partenaire ; une procédure de mise à jour et de sauvegarde.

---

**Fin de TACHES.md — MASJIDCOM**
