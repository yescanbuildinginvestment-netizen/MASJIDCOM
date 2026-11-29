# MASJIDCOM — Synthèse unifiée des travaux F1 à F16

Ce document rassemble les décisions fonctionnelles, techniques et de gouvernance qui ont été établies progressivement avant la création de ce dépôt unique. Il sert de référence intégrée au code. Il s'agit d'une **synthèse consolidée**, et non de la reproduction mot à mot de chaque ancienne pièce F1, F2, etc.

## Phase 1 — Cadrage fonctionnel et gouvernance

### F1 — Cahier des charges fonctionnel

Le produit doit soutenir plusieurs familles d'initiatives : projets économiques, sociaux, éducatifs, agricoles, artisanaux, environnementaux, culturels, technologiques et collaboratifs. Les services comprennent dépôt et évaluation des projets, suivi des jalons, clusters, accompagnement par experts, solidarité, campagnes et gouvernance des décisions.

### F2 — Rôles et droits

Les rôles majeurs sont : visiteur, donateur, investisseur, porteur de projet, cellule locale, comité social, expert, commission centrale, administration technique et auditeur. Les autorisations sont limitées au besoin fonctionnel. Les rôles donateur/investisseur n'accèdent jamais aux dossiers familiaux. L'expert ne peut voir que les projets et missions qui lui sont attribués. L'administration technique ne doit pas se substituer aux décisions financières.

### F3 — Parcours métier et critères d'acceptation

- Projet : dépôt → vérification locale/technique → recommandation → décision centrale → seconde approbation → publication ou accompagnement → jalons et suivi.
- Dossier social : repérage local → dossier confidentiel → vérification → recommandation → décision centrale → seconde approbation → orientation vers le canal institutionnel autorisé → suivi.
- Campagne de dons : création liée à un projet approuvé → contrôle central → double approbation de publication → déclaration d'intention de don → rapprochement futur via partenaire.
- Investissement : analyse, structure, contrats et partenaire requis ; circuit inactif dans le prototype.
- Expert : profil qualifié → attribution centrale d'une mission → accompagnement et livrables → suivi.
- Cluster : définition d'un thème → association de projets/participants → contribution collective et suivi.

### F4 — Registre des décisions

Décisions validées : modèle hybride dons/solidarité et investissement séparés ; tous les types de projets admissibles ; clusters collaboratifs ; mosquées comme relais territoriaux et sociaux ; cellule locale habilitée ; commission centrale professionnelle avec décision finale ; consultants affectés par mission ; confidentialité stricte des familles ; double contrôle des décisions financières.

À confirmer avant production : opérateur juridique exact ; structure des partenaires financiers ; cadre réglementaire de collecte et d'investissement ; banque/PSP ; localisation et hébergement des données ; politique de conservation ; contrats ; seuils et délégations ; procédures de plaintes et recours.

### F5 — Registre réglementaire et sécurité

La validation réglementaire n'est pas certifiée dans le présent projet. Le propriétaire du projet a indiqué que le statut de la plateforme pouvait être pris comme hypothèse de conception pour avancer, mais cette hypothèse n'est pas une autorisation de collecte ou d'investissement. Les activités financières et les intégrations restent conditionnées à un examen juridique et à des partenaires habilités.

### F6 — État de réalisation

Les documents de cadrage initiaux ont donné les règles fonctionnelles et la conception technique. Le présent ZIP unifie une première mise en œuvre logicielle exécutable. Il ne remplace pas une validation métier sur données réelles ni une recette indépendante.

## Phase 2 — Architecture et démarrage technique

### F7 — Architecture cible

Le choix conceptuel initial est un monolithe modulaire afin de limiter la complexité initiale et de garder des frontières fonctionnelles. L'architecture de production envisagée reste compatible avec une migration vers PostgreSQL, une API contractuelle, une interface plus structurée, une gestion d'identité renforcée et des adaptateurs vers les services externes.

### F8 — Décisions techniques

Les décisions d'architecture comprennent séparation interface/API, typage et validation côté serveur, stockage privé, contrôle d'accès contextuel, audit, MFA futur, fonctionnalités sensibles désactivées par défaut, localisation française et arabe/RTL à compléter. Les choix d'identité, d'hébergement, de service e-mail/SMS, de partenaire financier et de conservation restent à confirmer.

### F9 — Modèle de données

Les entités identifiées comprennent utilisateurs, organisations et membres, rôles, territoires, projets, clusters, jalons, dossiers sociaux avec identité séparée, évaluations, experts et missions, commissions et décisions, campagnes par type de financement, contributions, intérêts d'investissement, documents, notifications, conformité, alertes, audit et événements externes.

### F10 — Contrôles de sécurité

Les contrôles de principe incluent refus par défaut, périmètre de territoire, authentification renforcée, séparation des tâches, journalisation, stockage privé, contrôle des fichiers, secrets protégés, validations côté serveur, sauvegardes, webhooks idempotents et absence de contact direct avec les bénéficiaires. Plusieurs contrôles de production (MFA, antivirus, KYC/AML si applicable, surveillance, tests d'intrusion, sauvegardes externes) ne sont pas encore réalisés.

### F11 — Contrat API

Les domaines API prévus sont santé/état, comptes, organisations, territoires, projets, clusters, dossiers sociaux, experts, dons, investissement, documents, audit et administration. Les routes actuellement implémentées sont listées dans `API_ET_MODELE_DONNEES.md`.

### F12 à F16 — Dépôt et socle

Les lots initiaux ont défini une structure de dépôt, un démarrage API, un démarrage interface, une configuration PostgreSQL de développement et des scripts/configurations. Le présent projet réunit l'ensemble dans une seule arborescence et fournit un seul ZIP.

## Évolution retenue pour le MVP unifié

Pour rendre la première version facile à lancer sur un poste Windows ou Linux sans installer de dépendances externes, le prototype utilise actuellement :

- Node.js 22.5+ avec modules intégrés (activer `--experimental-sqlite` jusqu’à Node.js 22.12) ;
- serveur HTTP et API REST dans un seul processus ;
- SQLite locale via `node:sqlite` ;
- interface web HTML/CSS/JavaScript sans dépendances à construire ;
- fichiers de projet privés dans `data/private_documents/` ;
- PostgreSQL seulement comme configuration préparatoire, non connecté au serveur courant.

Cette adaptation pratique ne signifie pas que SQLite ou ce serveur minimal sont suffisants pour une production nationale. Avant la mise en service, il faudra effectuer la migration vers la base, l'hébergement, l'identité et les services professionnels retenus, puis audit de sécurité, de charge et conformité.
