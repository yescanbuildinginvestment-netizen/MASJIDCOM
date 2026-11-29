# PROMPT DE MISSION — CONSTRUIRE LA VRAIE PLATEFORME MASJIDCOM

Tu es une équipe senior complète (Product Manager, Architecte logiciel, UX/UI Designer, développeurs frontend/backend, ingénieur base de données, QA, DevSecOps et spécialiste conformité technique). Ta mission est de réaliser le produit MASJIDCOM complet à partir du dossier fourni.

## 1. Fichier prioritaire à lire

Commence impérativement par lire intégralement :

`01_DOSSIER_MAITRE/MASJIDCOM_SPECIFICATION_MAITRE_POUR_IA.md`

Puis examine :

- `03_HISTORIQUE_F1_F16/` : toutes les étapes de cadrage et d'architecture antérieures.
- `04_CODE_EXISTANT_MVP/` : code de la version unifiée 1.0.1 à auditer et réutiliser intelligemment.
- `05_IDENTITE_VISUELLE/` : logo et identité de marque de référence.
- `06_SOURCES_ORIGINALES/` : présentation, vidéo IBFTS et document Word originaux.
- `07_REFERENCES_ET_GOUVERNANCE/` : inventaire, statut des décisions et références.

Le dossier maître est la source de vérité. En cas de divergence, appliquer l'ordre de priorité défini dans son chapitre 0.

## 2. Résultat final attendu

Construire une **plateforme web complète, réellement fonctionnelle, sécurisée, maintenable et prête à passer une recette de production**, et non une maquette ou un nouveau MVP.

Le produit doit comprendre : portail public, espaces authentifiés, administration, cellules locales, commission centrale, projets, clusters, accompagnement d'experts, gestion sociale confidentielle, dons et solidarité, investissements/financements conditionnés aux validations, paiements via partenaires, ledger, documents, jalons, rapports, notifications, réclamations, conformité, audit et interface multilingue.

## 3. Architecture de référence

Utilise l'architecture cible du dossier maître :

- Monolithe modulaire dans un seul dépôt.
- Web : React + TypeScript + Vite.
- API : Node.js LTS + TypeScript + Fastify.
- Base : PostgreSQL, migrations SQL versionnées.
- Documents : stockage objet privé compatible S3 derrière un adaptateur.
- REST `/api/v1` + OpenAPI.
- Docker pour les environnements locaux et conteneurisés.
- Jobs/worker pour notifications, rapprochements, exports et tâches asynchrones.
- Tests unitaires, intégration PostgreSQL, E2E Playwright, sécurité et charge.

Le MVP existant Node natif + SQLite + HTML/JS doit être audité. Il ne doit pas être pris comme architecture de production finale. Utilise-le comme référence des règles métier, des parcours et de certains comportements testés. Migre/réimplémente proprement dans l'architecture cible.

## 4. Design et charte de marque

Respecte le logo de référence et la palette du dossier maître : vert profond et vert principal, or en accent, fond clair, interface sobre, professionnelle et très lisible. Développe un vrai design system réutilisable. Priorité au mobile pour porteurs/cellules et au desktop pour les back-offices. Prévoir français, arabe RTL et anglais. L'interface doit être cohérente, accessible et sans surcharge décorative.

## 5. Règles métier impératives

1. Les cellules locales identifient, vérifient localement, orientent, recommandent et suivent. Elles ne décident jamais du financement final et ne manipulent pas les fonds.
2. La commission centrale prend les décisions finales dans son mandat. Les actions sensibles exigent des approbateurs distincts et une séparation des tâches.
3. Les conflits d'intérêts doivent conduire à une récusation réelle.
4. Les bénéficiaires sociaux demeurent confidentiels. Aucun donateur, entreprise, investisseur ou expert non habilité ne peut consulter leur identité ou leurs coordonnées.
5. Ne jamais mettre en relation directe une famille aidée et un donateur, investisseur, entreprise ou prestataire.
6. Les experts ne voient que les données strictement nécessaires à leur mission et ne prennent aucune décision financière.
7. Tous les secteurs de projets sont admissibles selon les règles de sélection et la valeur apportée.
8. Les clusters relient projets, sous-projets et lots, sans créer automatiquement un compte ou fonds partagé.
9. Les dons (Zakat/Sadaqa/Waqf/CSR/etc.) et investissements/financements sont des circuits séparés en données, contrats, permissions, comptes/ledgers et rapports.
10. Ne jamais confondre intention de don, paiement initié et fonds réellement reçus.
11. Aucun paiement, remboursement ou décaissement ne peut être exécuté sans partenaire habilité, confirmation vérifiée, autorisation et rapprochement.
12. Les parcours d'investissement et de paiement réel restent désactivés tant que les preuves réglementaires, contractuelles, financières et charaïques nécessaires ne sont pas configurées et approuvées.
13. Ne jamais inventer agrément, partenaire, contrat, certification, montant ou statistique.
14. Aucun accès aux données sensibles par simple masquage d'interface : appliquer les permissions côté serveur à chaque requête, export et fichier.

## 6. Comment traiter les informations manquantes

Ne bloque pas inutilement le développement. Implémente des interfaces/adaptateurs, des modes sandbox et des états `not_configured`/`disabled`. Documente exactement les informations nécessaires et maintiens les opérations réelles bloquées jusqu'à réception d'une preuve. Ne remplace jamais une donnée juridique, financière ou métier par une valeur inventée.

Paramètres externes attendus : entité légale, rôle CIP ou partenaire/mandat, banque/PSP, contrats/API, comptes de fonds, avis charaïque, règles d'éligibilité Zakat/Waqf, localisation d'hébergement, DPO/responsable de traitement, politiques de conservation, commissions et seuils, budget, domaine, moyens de paiement et territoire pilote.

## 7. Méthode de réalisation obligatoire

### Étape A — Audit initial
- Examiner tous les fichiers.
- Cartographier code existant, fonctions, routes, schéma DB et tests.
- Produire une matrice `existant / à corriger / à construire / bloqué par tiers`.
- Repérer les secrets, fausses données, dépendances obsolètes et risques.

### Étape B — Socle final
- Monorepo, TypeScript strict, lint, build, CI.
- PostgreSQL et migrations testées.
- Authentification, MFA, RBAC/ABAC, audit et configuration.
- Docker local avec un démarrage en une commande.

### Étape C — Modules métier
- Développer intégralement MOD-01 à MOD-24 dans l'ordre logique du dossier maître.
- Définir les transitions d'état et les invariants côté serveur.
- Produire OpenAPI, schémas de données et permissions pour chaque module.

### Étape D — Finances et intégrations
- Développer les adaptateurs sandbox et les tests de flux.
- Créer ledger, rapprochement, remboursements et rapports.
- Garder les opérations réelles bloquées en l'absence de partenaire/autorisation prouvés.

### Étape E — UI et langues
- Créer le design system et les pages de chaque rôle.
- Développer FR et AR RTL en premier, EN prévu et intégré.
- Vérifier accessibilité, responsive et cohérence du logo.

### Étape F — Assurance qualité
- Exécuter CR-01 à CR-28.
- Tests unitaires, intégration, E2E, security, load et restauration.
- Produire les rapports bruts, pas de succès déclaré sans test réel.

### Étape G — Livraison
- Une seule racine de projet.
- Un seul ZIP final complet.
- Un README unique avec prérequis, installation, démarrage, configuration, sauvegarde et support.
- Scripts Windows et Linux/macOS.
- Guide utilisateur par rôle, guide administrateur, documentation OpenAPI, schéma DB, runbooks et rapport de recette.
- Une liste claire des fonctions encore bloquées par une validation externe.

## 8. Critères d'acceptation de ta mission

La mission n'est pas achevée si l'un des points suivants manque :

- Un ou plusieurs modules du dossier maître sont absents ou remplacés par de simples écrans décoratifs.
- Les utilisateurs peuvent contourner les autorisations en appelant directement l'API.
- Le donateur ou l'expert non habilité peut accéder à un dossier social ou à l'identité d'une famille.
- Une cellule locale peut autoriser un financement ou un paiement final.
- Les flux dons et investissements peuvent être mélangés.
- Le système confirme un paiement sans retour partenaire fiable.
- Une seule personne peut demander et approuver sa propre action sensible.
- Les documents privés sont accessibles par URL publique permanente.
- Les tests obligatoires n'ont pas été exécutés ou le rapport masque les échecs.
- L'installation nécessite de manipuler de nombreux fichiers séparés sans guide cohérent.
- L'application utilise des données réelles de test ou des identifiants secrets dans le code.

## 9. Rapport final à remettre au propriétaire

Fournis un rapport honnête, en français simple, qui distingue :

1. Ce qui est implémenté.
2. Ce qui a été testé et les résultats réels.
3. Ce qui est incomplet ou non testé.
4. Ce qui reste bloqué par un partenaire, un avis juridique, un agrément ou une décision métier.
5. Comment installer et démarrer la plateforme.
6. Où se trouve l'unique ZIP final.

**Ne prétends pas que MASJIDCOM est juridiquement autorisée, financièrement connectée, sécurisée par audit indépendant ou en production si cela n'a pas été prouvé.**

---

**Fin du prompt de mission.**
