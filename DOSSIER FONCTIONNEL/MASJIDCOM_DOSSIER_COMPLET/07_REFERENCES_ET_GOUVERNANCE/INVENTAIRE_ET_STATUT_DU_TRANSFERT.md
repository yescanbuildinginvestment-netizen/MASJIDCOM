# INVENTAIRE ET STATUT DU TRANSFERT — MASJIDCOM

Date de référence : 27 novembre 2026

## 1. Ce que contient le paquet

| Dossier | Contenu | Utilité pour l'IA de développement |
|---|---|---|
| `01_DOSSIER_MAITRE/` | Spécification maître fonctionnelle, produit et technique ; PDF et DOCX de lecture | Source de vérité fonctionnelle et backlog final |
| `02_PROMPT_IA/` | Prompt d'exécution détaillé | Instruction à donner à l'IA codeuse |
| `03_HISTORIQUE_F1_F16/` | Documents et archives F1 à F16 disponibles | Historique du cadrage et des décisions |
| `04_CODE_EXISTANT_MVP/` | Source du code unifié 1.0.1 et archive d'origine | Base de référence à auditer, pas architecture à reproduire aveuglément |
| `05_IDENTITE_VISUELLE/` | Logo de référence et charte graphique | Design system visuel et UX |
| `06_SOURCES_ORIGINALES/` | Présentation, vidéo IBFTS et document Word original | Matériaux de référence d'origine |
| `07_REFERENCES_ET_GOUVERNANCE/` | Ce registre et rapport des vérifications | Traçabilité, prudence et état réel |

## 2. Documents F1 à F16

- F1 : cahier des charges fonctionnel.
- F2 : matrice rôles/modules.
- F3 : cycles métier et critères de recette.
- F4 : décisions et questions ouvertes.
- F5 : registre réglementaire, sécurité et confidentialité.
- F6 : état d'implémentation historique.
- F7 : architecture cible.
- F8 : décisions techniques.
- F9 : modèle de données conceptuel.
- F10 : contrôles de sécurité.
- F11 : contrat API préliminaire.
- F12 : structure du dépôt.
- F13 : amorce API.
- F14 : amorce interface web.
- F15 : configuration PostgreSQL locale.
- F16 : environnement et scripts.

Remarque : certaines livraisons F1 à F16 étaient des documents de conception ou des amorces techniques, et non des fonctionnalités applicatives complètes. Le dossier maître reprend et consolide leur intention.

## 3. Code unifié 1.0.1 : état de référence vérifié

Le code livré comme `04_CODE_EXISTANT_MVP/` est un MVP local en Node.js, module natif SQLite, HTML/CSS/JavaScript. Il comprend un premier ensemble de parcours métier et des tests. Il ne constitue pas une application finale de production.

### Contrôles réellement exécutés dans l'environnement de préparation

- Node.js : version 22.16.0 au moment du test.
- `npm run check` : contrôles syntaxiques des principaux fichiers serveur, base, configuration et interface, réussis.
- `npm test` : un test de parcours principal et de séparation de rôles exécuté avec succès, aucun échec.

Ces contrôles sont limités à l'environnement de préparation. Ils ne prouvent pas un démarrage sur chaque ordinateur, navigateur ou serveur de production.

### Éléments non démontrés / non livrés comme production

- Pas de build React/Vite ni de frontend TypeScript final.
- Pas de backend Fastify/TypeScript final.
- Pas de migrations PostgreSQL testées ; le docker-compose historique ne prouve pas une connexion à PostgreSQL.
- Pas d'intégration réelle banque, PSP, CIP, KYC/KYB, e-mail/SMS ou service tiers.
- Pas de paiements, remboursements ou décaissements réels.
- Pas de souscription d'investissement réelle ; le circuit doit rester désactivé.
- Pas de MFA production, audit indépendant, test d'intrusion, test de charge, restauration de sauvegarde ou PRA/PCA validés.
- Stockage et contrôle antivirus de production non démontrés.

## 4. Règle pour l'IA recevant le transfert

L'IA doit d'abord auditer le code fourni et produire un inventaire fichier par fichier. Elle doit ensuite implémenter la plateforme finale selon la spécification maître. Tout comportement non réalisé doit être marqué `not_implemented`, toute intégration non connectée `not_configured`, et toute fonction conditionnée à une autorisation `disabled`. Elle doit livrer un seul ZIP global avec code, documentation, scripts et rapports de tests.

## 5. Bloqueurs externes à ne pas inventer

- Entité juridique, responsables légaux, statut et contrats.
- Qualification réglementaire de l'activité d'investissement, statut CIP ou mandat/partenaire autorisé.
- Banque/PSP, comptes, API, environnement sandbox/production, règles de rapprochement et de remboursement.
- Avis/certificat charaïque compétent pour chaque mécanisme concerné.
- Règles officielles d'affectation de Zakat, Waqf, fonds sociaux et fonds affectés.
- Responsable de traitement, DPO si requis, localisation, durées et accords de sous-traitance.
- Wilaya pilote, cellules, mosquées, structures partenaires et procédures de terrain.
- Budget, domaine, hébergement, volume, support et calendrier.

Aucun de ces points ne doit être rempli par une valeur fictive. Le produit peut être développé avec adaptateurs et feature flags, mais le mouvement réel des fonds reste inactif avant validation documentée.

## 6. Formats de lecture ajoutés

- `01_DOSSIER_MAITRE/MASJIDCOM_SPECIFICATION_MAITRE_POUR_IA.md` : texte canonique, version de référence pour l'IA.
- `01_DOSSIER_MAITRE/MASJIDCOM_SPECIFICATION_MAITRE_POUR_IA.docx` : version éditable et mise en page.
- `01_DOSSIER_MAITRE/MASJIDCOM_SPECIFICATION_MAITRE_POUR_IA.pdf` : version de lecture, 46 pages.
- `06_SOURCES_ORIGINALES/CONVERSION_LECTURE/Presentation MASJIDcom.pdf` : conversion de lecture de la présentation initiale (12 diapositives), en complément du fichier PPS original.

Le PDF et le DOCX de la spécification sont des formats de consultation. En cas d'évolution, mettre à jour d'abord la source Markdown canonique et régénérer les deux formats.
