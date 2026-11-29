# F4 — Registre des décisions et points à confirmer

**Version :** 0.1 — cadrage pour validation  
**Date :** 26 novembre 2026

## Décisions confirmées par le propriétaire

| Référence | Décision | Effet produit/technique |
|---|---|---|
| D13 | Modèle hybride : dons et investissements, circuits séparés. | Données, contrats, comptabilité, permissions, campagne et reporting séparés.
| D14 | Tous les secteurs/catégories peuvent participer selon la valeur ajoutée. | Pas de priorité sectorielle exclusive ; sélection par valeur économique, sociale, financière, technique et collaborative.
| D14.1 | Possibilité de clusters thématiques réunissant plusieurs catégories dans un même projet collectif. | Projet principal, sous-projets, lots, compétences, contributions en nature et budgets individualisés.
| D15 | Mosquée comme pivot d’intermédiation, conseil, orientation, soutien et suivi territorial. | Espace mosquée/cellule locale ; la mosquée met les acteurs en lien au niveau institutionnel mais pas les personnes vulnérables avec les donateurs.
| D16 | Sécurité, confidentialité et crédibilité pilotées par une commission professionnelle. | Vérification des personnes, projets, budgets, affectations, doubles contrôles et audit.
| D17 | Commission centrale professionnelle + cellules locales habilitées. | Cellules locales recueillent/vérifient/orientent ; décision financière finale au central.
| D18 | Organisation collaborative du réseau consultants/experts. | Annuaire vérifié, missions affectées, équipes multidisciplinaires, accompagnement continu et évaluation.

## Recommandations techniques à valider

| Référence | Recommandation | Justification |
|---|---|---|
| RT-01 | Monolithe modulaire au lancement. | Moins d’exploitation qu’une architecture microservices.
| RT-02 | React + TypeScript + Vite + Tailwind pour frontend. | Interface mobile-first, multilingue et maintenable.
| RT-03 | Backend Node.js/TypeScript, NestJS ou équivalent. | API serveur structurée, validations et permissions.
| RT-04 | PostgreSQL pour les données métier et financières. | Intégrité relationnelle et transactionnelle, portabilité.
| RT-05 | Documents dans stockage objet privé compatible S3. | Séparation des fichiers sensibles et liens temporaires.
| RT-06 | Docker pour développement et déploiement portable. | Réduction de dépendance fournisseur.
| RT-07 | Pas de Firebase/Cloudflare imposé par le prompt foncier. | Ce prompt concerne un autre domaine ; l’hébergement MASJIDCOM doit être choisi selon les contraintes financières et réglementaires.
| RT-08 | Le central décide, banque/PSP autorisé exécute. | Séparation gouvernance / détention / traitement financier.

## Questions bloquantes ou à confirmer avant les opérations financières

| Sujet | À fournir ou décider | Impact si absent |
|---|---|---|
| Entité juridique | Statut de MASJIDCOM, société/association/partenariat, responsables légaux et siège. | Contrats, agréments, responsabilités et traitement des fonds bloqués.
| Statut CIP | Agrément MASJIDCOM, convention/mandat avec CIP existant ou montage juridique alternatif validé. | Circuit investissement désactivé.
| Banque / PSP | Nom du partenaire, contrats, API, comptes dédiés, moyens de paiement et procédures. | Aucun paiement réel.
| Finance islamique | Référent charaïque compétent, certificat/avis requis, fiches produit et contrats. | Zakat et produits d’investissement non activés.
| Données personnelles | Responsable de traitement, DPO, registre, sous-traitants et localisation du traitement. | Données sociales très sensibles non chargées en production.
| Budget | Budget initial et mensuel, coût juridique, cloud, sauvegardes, audits et support. | Fournisseur d’hébergement non choisi.
| Zone pilote | Wilaya, communes, nombre de cellules et mosquées partenaires. | Déploiement territorial et permissions non finalisés.
| Moyens de paiement | CIB, EDAHABIA, virement, espèces via réseau autorisé ou autres, à confirmer avec les partenaires. | Parcours financier final non spécifiable.
| Politique sociale | Critères d’éligibilité, niveaux d’aide, urgences, preuves, recours et politique des doublons. | Dossiers sociaux non activés.
| Modèle économique | Frais de service, commissions, rémunération des experts et frais de paiement. | Conditions tarifaires non publiables.
| Langues et contenu | Validation que FR/AR RTL/EN sont les langues de lancement. | Interface et traduction finale bloquées.

## Correction de prudence réglementaire

Un précédent message mentionnait un plafond de 20 millions DA par projet. Je ne l’inscris pas comme règle de conception : la vérification du règlement COSOB n° 23-01 consulté et des instructions officielles disponibles ne m’a pas permis de confirmer ce montant dans les dispositions examinées. Tout plafond applicable devra être confirmé par avis juridique et source officielle à jour avant paramétrage.

## Statut

- Cadrage métier : complété sur les décisions confirmées ci-dessus.
- Cahier des charges : proposé pour validation.
- Architecture finale : non validée.
- Développement : non commencé.
- Tests applicatifs : non exécutés.
- Fournisseurs/agréments/partenaires : non configurés.
