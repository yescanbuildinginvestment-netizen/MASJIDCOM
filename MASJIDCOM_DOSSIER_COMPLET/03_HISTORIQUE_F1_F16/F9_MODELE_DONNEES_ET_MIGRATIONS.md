# F9 — Modèle de données V1 et stratégie de migrations
Version 0.2 — 27 novembre 2026

## 1. Principes
PostgreSQL; UUID comme identifiants; timestamps UTC; montants en unités monétaires entières (DA) et code devise explicite; données personnelles séparées des données publiques; statut métier contrôlé par transitions backend; suppression logique seulement quand juridiquement permise; pièces stockées hors DB avec métadonnées et contrôle d'accès.

## 2. Entités de base
- `users`: identifiant, email/téléphone vérifié, état, dates, fournisseur d'identité externe.
- `organizations`: type (mosquée, association, entreprise, expert, institution), statut de vérification, informations légales protégées.
- `organization_members`: utilisateur, organisation, rôle, portée, date début/fin, état.
- `roles`, `permissions`, `role_permissions`: rôles et permissions configurables, avec permissions staff sensibles fixes et testées.
- `territories`: wilaya, commune, codes officiels; import CSV versionné.
- `projects`: porteur, titre, description publique, dossier privé, catégorie, territoire, statut, version.
- `project_members`: personnes/organisations, rôle projet et périmètre.
- `clusters`: thème, description, territoire, état; `cluster_members`; `cluster_projects`.
- `project_milestones`: objectifs, livrables, échéances, état; `milestone_evidence`.
- `social_cases`: données minimales et privées, catégorie de vulnérabilité, statut, territoire, consentement/autorité; identité dans table restreinte séparée.
- `social_case_reviews`: avis, décision, motif, reviewer, conflits/récusation.
- `experts`: profil professionnel, domaines, statut de vérification; documents privés associés.
- `expert_assignments`: mission, dossier/projet, scope des accès, dates, état.
- `committee_memberships`, `committee_reviews`, `decisions`: composition, mandats, avis et décision à plusieurs approbateurs.
- `campaigns`: type de circuit (don/investissement), cible, dates, publication, partenaire, conditions.
- `contributions`: utilisateur, campagne, montant, statut fournisseur, référence externe; ne jamais stocker données carte/secret de paiement.
- `financial_accounts`: références de comptes dédiés gérés par partenaire, aucune donnée d'accès bancaire.
- `transactions`: référence externe, type, statut, montant, devise, campagne/projet, idempotency key.
- `investment_subscriptions`: produit, documents de risque, consentement, souscription et statut; activé seulement si circuit autorisé.
- `documents`: propriétaire, classification, stockage, checksum, scan, rétention, autorisations.
- `notifications`, `notification_preferences`.
- `compliance_checks`, `risk_alerts`, `case_actions`.
- `audit_events`: acteur, action, cible, horodatage, résultat, motif, corrélation, métadonnées minimisées.
- `webhook_events`: fournisseur, event ID unique, signature vérifiée, statut traitement.

## 3. Relations structurantes
- Un compte peut appartenir à plusieurs organisations.
- Un projet appartient à un porteur et peut rejoindre plusieurs clusters.
- Un cluster réunit projets, organisations et experts.
- Un dossier social est accessible uniquement aux personnes mandatées, à la cellule assignée et aux commissions habilitées.
- Une campagne correspond à un seul projet et à un seul circuit financier; interdiction de mélange don/investissement.
- Une décision sensible nécessite plusieurs approbations distinctes, enregistrées séparément.
- Un expert ne voit que le dossier affecté et les documents autorisés.

## 4. Contraintes de données
- Email/téléphone vérifié unique selon normalisation.
- Référence fournisseur transactionnelle unique.
- Webhook event ID unique et idempotent.
- Montant > 0; devise explicitement autorisée.
- Une campagne d'investissement ne peut pas utiliser les tables/flux de dons pour comptabiliser ses fonds.
- Les bénéficiaires sociaux ne sont jamais exposés par endpoint public.
- Documents privés : accès vérifié côté API avant émission d'URL courte durée.
- Interdire les transitions de statut non prévues par le workflow.

## 5. Migrations
Migrations SQL ordonnées, immuables après application, nommage `NNN_description.sql`, transaction si compatible, tests sur base vide et base précédente, rollback documenté ou migration corrective. Seed de rôles/catégories seulement; seed démo séparé, données fictives.

## 6. Lot de migrations suggéré
001 core_users_organizations_roles_territory
002 projects_clusters_experts
003 social_cases_committees_decisions
004 documents_audit_notifications
005 donation_campaigns_transactions
006 investment_campaigns_subscriptions
007 compliance_webhooks_reporting

## 7. Non inclus dans ce fichier
Ce document décrit le modèle conceptuel. Il ne constitue pas encore un SQL complet ni une migration testée.
