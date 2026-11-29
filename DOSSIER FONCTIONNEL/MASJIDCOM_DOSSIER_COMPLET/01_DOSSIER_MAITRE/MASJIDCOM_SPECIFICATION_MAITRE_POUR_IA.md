# MASJIDCOM — DOSSIER MAÎTRE FONCTIONNEL, TECHNIQUE ET PRODUIT

**Document de référence unique pour la conception et la réalisation de la plateforme complète**  
**Version du dossier :** 1.0  
**Date de référence :** 27 novembre 2026  
**Marché de lancement :** Algérie  
**Langues cibles :** français, arabe (RTL), anglais  
**Destinataire :** équipe de développement ou agent IA chargé de réaliser le produit complet  
**Statut :** spécification consolidée et transfert de réalisation — ne constitue ni un agrément, ni un avis juridique, ni une autorisation d'exécuter des transactions financières.

---

## 0. INSTRUCTIONS DE LECTURE — SOURCE DE VÉRITÉ

Ce document est la **spécification maître** de MASJIDCOM. Il regroupe les décisions exprimées par le propriétaire, les exigences issues des documents originaux, les livrables F1 à F16, le premier code unifié 1.0.1, la recherche de modèles internationaux, la direction graphique du logo et les travaux restant à réaliser.

### 0.1 Règle de priorité en cas de contradiction

Appliquer l'ordre suivant :

1. Les décisions explicites confirmées par le propriétaire et consignées au chapitre 3.
2. La présente spécification maître et ses exigences identifiées.
3. Les documents F1 à F16 joints dans `03_HISTORIQUE_F1_F16/`.
4. Le code unifié 1.0.1 joint dans `04_CODE_EXISTANT_MVP/` — il constitue un prototype de référence et non l'architecture finale.
5. Les sources historiques utilisateur dans `06_SOURCES_ORIGINALES/`.

En cas de contradiction, ne pas choisir silencieusement : appliquer la décision la plus récente du propriétaire, signaler la contradiction dans le journal de décisions et maintenir toute fonction financière à l'état bloqué tant que la règle n'est pas validée.

### 0.2 Vocabulaire normatif

- **MUST / OBLIGATOIRE :** exigence à respecter pour accepter la livraison.
- **MUST NOT / INTERDIT :** comportement qui ne doit jamais être rendu possible.
- **SHOULD / RECOMMANDÉ :** choix attendu sauf justification documentée.
- **TBC / À CONFIRMER :** dépend d'une décision métier, d'un conseil juridique, d'un partenaire ou d'une instance compétente.
- **DISABLED / NOT_CONFIGURED :** fonction présente dans l'architecture, mais non disponible en exploitation tant que les conditions d'activation ne sont pas prouvées.

### 0.3 Principe de vérité

Aucune intégration, transaction, validation, certification, identité, vérification, statistique, signature ou décision ne doit être simulée en production. L'interface et l'API doivent signaler explicitement `not_configured`, `disabled`, `pending` ou `failed` selon la situation réelle. Un bouton cliqué n'est jamais une preuve de paiement. Un prototype visuel n'est jamais une preuve de fonctionnalité.

---

# PARTIE I — VISION, PÉRIMÈTRE ET DÉCISIONS

## 1. Résumé exécutif

MASJIDCOM est une plateforme numérique de coordination territoriale, sociale et économique, de financement participatif islamique et d'accompagnement des projets en Algérie.

Elle ne doit pas être conçue comme un simple site de collecte de dons. Son avantage central est la combinaison de six éléments :

1. Un réseau de mosquées et de cellules territoriales habilitées, agissant comme relais de proximité, d'identification, de vérification locale, d'orientation et de suivi.
2. Une commission professionnelle centrale qui garde les décisions finales d'acceptation, d'allocation et de financement.
3. Un parcours social confidentiel qui protège l'identité et la dignité des familles et personnes vulnérables.
4. Un réseau d'experts et consultants qualifiés qui accompagne les porteurs de projets et les initiatives sociales.
5. Des projets individuels et des clusters collaboratifs réunissant plusieurs porteurs, métiers, organisations et contributeurs autour d'objectifs communs.
6. Deux circuits financiers séparés : solidarité/dons d'un côté et financement/investissement réglementé de l'autre.

La plateforme finale doit couvrir tout le cycle : inscription, vérification, dépôt, instruction, décision, publication, financement via partenaires autorisés, accompagnement, suivi des étapes, preuves d'utilisation, rapports d'impact, réclamations, contrôle et audit.

MASJIDCOM ne doit jamais exposer un dossier social nominatif à un donateur, investisseur, entreprise, institution, expert non habilité ou autre cellule territoriale. Une personne vulnérable ne doit pas être mise en relation directe avec un donateur ou une entreprise via la plateforme.

## 2. Vision, mission et objectifs

### 2.1 Vision

Construire un écosystème de confiance où les besoins sociaux sont pris en charge avec dignité et où les compétences, les ressources, les projets et les financements se rencontrent de manière structurée, transparente et responsable.

### 2.2 Mission

Permettre aux acteurs sociaux, économiques, professionnels, associatifs, institutionnels et financiers de collaborer autour de projets viables et d'initiatives solidaires, en s'appuyant sur un réseau de proximité et une gouvernance centrale professionnelle.

### 2.3 Objectifs

- Faciliter l'identification et l'accompagnement des projets et besoins territoriaux.
- Accepter des projets de tous secteurs lorsque leur valeur économique, sociale, financière, technique ou collaborative est démontrée.
- Distinguer strictement l'aide sociale, les dons, la Zakat, la Sadaqa, le Waqf, le financement sans profit et les investissements.
- Mettre en place un parcours complet de sélection, d'évaluation, d'accompagnement et de suivi.
- Permettre la collaboration par clusters et sous-projets.
- Vérifier les porteurs, organisations, experts et partenaires selon des procédures adaptées.
- Sécuriser les fonds, les données, les décisions et les preuves.
- Publier des informations compréhensibles et vérifiables sans révéler des informations sensibles.
- Mesurer les résultats sociaux et économiques sur la durée.

## 3. Décisions confirmées par le propriétaire — à préserver

| Référence | Décision | Conséquence obligatoire |
|---|---|---|
| D13 | Modèle hybride : dons/solidarité et investissements/financements, avec circuits distincts. | Séparation des campagnes, contrats, comptes de référence, écritures, permissions, règles et rapports. |
| D14 | Tous les secteurs et catégories peuvent participer selon la valeur ajoutée. | Ne pas limiter la plateforme aux startups ou à un secteur unique. Évaluation selon valeur économique, sociale, technique, financière et collaborative. |
| D14.1 | Plusieurs porteurs peuvent travailler ensemble dans des clusters thématiques. | Prévoir projet principal, sous-projets, lots, budgets, responsables, compétences, apports en nature, livrables et suivi propres. |
| D15 | La mosquée constitue un relais territorial, un intermédiaire institutionnel, un espace d'orientation, de conseil, de soutien et de suivi. | Les cellules locales recueillent les besoins, vérifient localement, orientent et recommandent ; elles ne prennent pas la décision financière finale et ne manipulent pas librement les fonds. |
| D16 | La crédibilité et la sécurité reposent sur une commission professionnelle, des vérifications et des contrôles. | Contrôles de complétude, identité, projets, budgets, conflits d'intérêts, double validation, audit et traçabilité. |
| D17 | Gouvernance à deux niveaux : commission centrale professionnelle + cellules locales habilitées. | Les cellules locales ne peuvent ni autoriser définitivement le financement ni exécuter les paiements. La commission centrale décide selon mandat. |
| D18 | Réseau collaboratif de consultants et experts. | Annuaire vérifié, missions attribuées, équipes multidisciplinaires, accompagnement continu et évaluation des livrables. |

### 3.1 Règles non négociables sur les bénéficiaires sociaux

- Aucune mise en relation directe entre familles/personnes aidées et donateurs, entreprises, investisseurs, institutions ou prestataires.
- Les campagnes peuvent présenter un besoin agrégé ou anonymisé, jamais le dossier personnel nominatif.
- Les noms, coordonnées, adresses, pièces d'identité, informations médicales et détails permettant une ré-identification restent dans un espace strictement restreint.
- La cellule locale est un relais de terrain : elle signale, vérifie les faits autorisés, accompagne et recommande. Elle ne décide pas seule du financement, ne collecte pas et ne distribue pas les fonds.
- La commission centrale compétente prend la décision finale. Le paiement éventuel est exécuté par un partenaire habilité et selon un mandat/contrat valide.
- Les experts ne reçoivent que les informations minimales strictement nécessaires à leur mission. L'identité du bénéficiaire est masquée lorsque la mission peut être accomplie sans elle.

### 3.2 Règles de gouvernance non négociables

- Une cellule locale ne peut jamais approuver le financement final ni déclencher le versement.
- L'auteur d'une demande ne peut pas approuver sa propre demande.
- L'approbateur initial et le second approbateur doivent être deux personnes distinctes.
- Les conflits d'intérêts doivent être déclarés et conduire à une récusation effective.
- L'administrateur technique ne dispose d'aucun droit financier par défaut.
- L'auditeur dispose d'un accès en lecture selon mandat, sans modifier les décisions ou les écritures.
- La commission décide ; elle ne se substitue pas à la banque, au PSP ou au partenaire financier pour exécuter les opérations relevant de leur statut.

## 4. Ce que la plateforme doit être — et ne doit pas être

### 4.1 Ce qu'elle doit être

- Un portail public crédible et multilingue.
- Un environnement sécurisé par rôle et par périmètre.
- Un outil de gouvernance des mosquées/cellules locales et de leur territoire.
- Un outil d'instruction de dossiers sociaux confidentiels.
- Un système de gestion des projets, clusters et compétences.
- Un système d'affectation et de suivi des experts.
- Une plateforme de campagnes de solidarité et de financement, avec intégrations autorisées.
- Un outil de reporting, de transparence et d'audit.

### 4.2 Ce qu'elle ne doit pas devenir sans autorisation appropriée

- Un portefeuille électronique ou un établissement de paiement exploité par MASJIDCOM.
- Un dépositaire autonome des fonds des utilisateurs.
- Un mécanisme de collecte ou de redistribution informelle par des mosquées.
- Une place de marché de titres ou d'investissements non encadrés.
- Une plateforme permettant à un donateur de contacter directement un bénéficiaire social.
- Un système de scoring automatisé prenant seul des décisions sur l'accès à l'aide.
- Un système d'intelligence artificielle ou blockchain ajouté sans nécessité métier, validation de risque et gouvernance.

---

# PARTIE II — UTILISATEURS, ORGANISATIONS ET GOUVERNANCE

## 5. Profils utilisateurs et rôles

Le système doit combiner RBAC (rôle) et ABAC (portée contextuelle). Le contrôle est réalisé côté serveur sur chaque action, chaque ressource et chaque téléchargement. Les limites doivent inclure organisation, territoire, projet, cluster, dossier social, mission, circuit financier et sensibilité.

### 5.1 Rôles à prendre en charge

1. **Visiteur public** : consulte uniquement contenus, projets et campagnes approuvés.
2. **Donateur** : consulte programmes de dons approuvés, ses propres contributions, reçus et rapports agrégés ; ne voit jamais l'identité d'une famille.
3. **Investisseur** : consulte uniquement les dossiers d'investissement publics et ses propres opérations si le circuit est activé et l'investisseur admissible.
4. **Porteur de projet** : crée et gère ses projets, son équipe, ses documents, budgets, jalons et rapports ; ne s'auto-approuve jamais.
5. **Contributeur de cluster** : participe aux lots qui lui sont attribués, par compétence, temps, matériel, prestation ou financement autorisé.
6. **Responsable d'organisation** : gère les membres, documents légaux et périmètres de son organisation.
7. **Responsable de mosquée / cellule locale** : gère son périmètre local, les signalements, vérifications de proximité, orientations et recommandations.
8. **Agent social local** : instruit les éléments de proximité qui lui sont assignés, sans accès excessif.
9. **Commission sociale centrale** : vérifie l'éligibilité des demandes sociales et décide dans son mandat, sous double contrôle.
10. **Commission économique/technique centrale** : évalue les projets, budgets, capacité, risques et impact.
11. **Commission financière / conformité** : traite les contrôles financiers, réglementaires et anti-fraude selon le cadre applicable.
12. **Référent charaïque / comité de conformité islamique** : examine les produits, qualifications et contrats dans le cadre de son mandat ; son avis ne remplace pas l'autorisation du régulateur.
13. **Expert / consultant** : reçoit uniquement une mission, un lot et des pièces autorisés ; dépose ses livrables.
14. **Coordinateur des experts** : vérifie le vivier, attribue les missions et suit la charge et la qualité.
15. **Responsable de programme / partenaire institutionnel** : suit ses programmes et rapports autorisés.
16. **Agent de conformité / LBC-FT** : traite alertes, vérifications, dossiers admissibles et escalades.
17. **Partenaire banque/PSP/CIP** : accède uniquement aux interfaces et références nécessaires à son service contractuel.
18. **Auditeur interne/externe** : lecture contrôlée, journaux et rapports exportables selon mandat.
19. **Administrateur fonctionnel** : paramètres métier, habilitations administratives et contenus, sans pouvoir de paiement.
20. **Administrateur technique / DevOps** : maintenance, infrastructure et disponibilité ; accès au contenu social en clair interdit par défaut.
21. **Délégué à la protection des données / référent privacy** : supervise les traitements, demandes de personnes, registres et incidents.
22. **Support utilisateur** : traite demandes techniques avec accès minimal, masquage et traçabilité.

Un compte peut avoir plusieurs rôles uniquement si la politique de séparation des tâches le permet. Les rôles incompatibles doivent être techniquement bloqués, pas seulement interdits dans un manuel.

## 6. Gouvernance territoriale et centrale

### 6.1 Cellule locale / mosquée habilitée

Fonctions :
- Enregistrer un besoin ou une proposition de projet.
- Vérifier localement les faits et pièces autorisées.
- Contrôler la présence, la cohérence et la complétude des informations.
- Orienter vers experts, associations, institutions et programmes appropriés via des contacts institutionnels.
- Recommander un statut et transmettre le dossier au niveau central.
- Suivre l'avancement local et remonter les alertes.

Interdictions :
- Aucun pouvoir d'approbation finale du financement.
- Aucun accès aux territoires ou dossiers d'autres cellules sauf délégation explicite, temporaire et auditée.
- Aucune conservation ou redistribution de fonds hors mécanisme autorisé et contracté.
- Aucune communication directe des coordonnées d'une famille aux financeurs ou prestataires.

### 6.2 Commission centrale professionnelle

Responsabilités :
- Définir et administrer les règles d'éligibilité et d'instruction.
- Affecter les dossiers à des sous-commissions et experts.
- Décider : accepter, refuser, demander complément, mettre en attente, suspendre ou autoriser une publication.
- Motiver les décisions et conserver les pièces justificatives.
- Autoriser une allocation ou un ordre de versement selon le cadre contractuel, avec séparation des approbateurs et de l'exécutant partenaire.
- Contrôler les risques, conflits et résultats.

La composition, les seuils monétaires, les quorums, les délégations et la durée des mandats doivent être paramétrables après adoption d'une politique signée. Aucun seuil financier ne doit être inventé par l'IA développeuse.

### 6.3 Sous-commissions recommandées

- Sociale et solidarité.
- Économique et technique.
- Finance, conformité et contrôle des flux.
- Produits et finance islamique.
- Gouvernance et habilitation des cellules.
- Audit et contrôle interne indépendant.

## 7. Habilitation, organisation et territoire

Le système doit gérer :
- Wilayas, communes et subdivisions utilisées par l'exploitation.
- Mosquées, associations, entreprises, institutions, coopératives, cabinets d'experts et partenaires.
- Dossiers légaux et statut de vérification de l'organisation.
- Membres, fonctions, mandats, dates de début/fin et révocation.
- Cellules locales, responsables, périmètre géographique et dossiers affectés.
- Historique des habilitations, formations, chartes signées, contrôles et suspensions.

Une organisation non vérifiée ne peut pas publier de campagne ni recevoir de mandat financier. L'import des nomenclatures territoriales doit être versionné et effectué à partir d'une source officielle validée.

---

# PARTIE III — MODULES FONCTIONNELS COMPLETS

## 8. Vue d'ensemble des modules cibles

| Code | Module | Résultat attendu |
|---|---|---|
| MOD-01 | Identité, inscription et authentification | Comptes sûrs, MFA, récupération et sessions. |
| MOD-02 | Organisations et habilitations | Mosquées, associations, sociétés, partenaires et membres vérifiés. |
| MOD-03 | Territoires et cellules locales | Réseau territorial avec droits géographiques. |
| MOD-04 | Portail public et CMS | Présentation, programmes, projets publiés, transparence et contenus légaux. |
| MOD-05 | Projets et porteurs | Dépôt, instruction, évaluation, publication et suivi. |
| MOD-06 | Clusters et collaboration | Projets fédérés, sous-projets, lots, ressources et livrables. |
| MOD-07 | Dossiers sociaux confidentiels | Aide sociale, preuves privées, évaluation, allocation et suivi. |
| MOD-08 | Experts et consultants | Annuaire vérifié, affectations, livrables et évaluation. |
| MOD-09 | Commissions et décisions | Quorum, conflits, double approbation et procès-verbaux. |
| MOD-10 | Dons, Zakat, Sadaqa, Waqf et programmes | Collecte sociale via partenaire, fonds affectés et reporting. |
| MOD-11 | Financement et investissement participatif | Produits séparés avec contrôle CIP/réglementaire/contractuel. |
| MOD-12 | Paiements, comptes partenaires et rapprochement | Statuts de transaction, webhooks, remboursements et relevés. |
| MOD-13 | Comptabilité auxiliaire / ledger | Écritures équilibrées, fonds affectés et rapprochement. |
| MOD-14 | Documents et signature | Stockage privé, scan, version, signature selon partenaire. |
| MOD-15 | Jalons, dépenses et impact | Suivi des projets, preuves et indicateurs. |
| MOD-16 | Notifications et communications | Centre interne, e-mail, SMS et préférences. |
| MOD-17 | Réclamations, recours et signalements | Traitement, délais, réponse et escalade. |
| MOD-18 | Conformité, risques et anti-fraude | KYC/KYB selon cadre, alertes, incidents et contrôles. |
| MOD-19 | Rapports et transparence | Indicateurs agrégés et exports réglementaires/gestion. |
| MOD-20 | Administration, configuration et feature flags | Paramétrage contrôlé, traçable et non destructif. |
| MOD-21 | Centre d'aide et formation | Guides, onboarding, formation des cellules et supports. |
| MOD-22 | API et intégrations partenaires | Interfaces sécurisées et adaptateurs indépendants des fournisseurs. |
| MOD-23 | Audit, sécurité et observabilité | Journaux append-only, métriques, alertes et preuves. |
| MOD-24 | Internationalisation et accessibilité | FR, AR RTL, EN, responsive et accessible. |

## 9. MOD-01 — Identité et authentification

Exigences :
- Inscription par e-mail et/ou téléphone, avec vérification indépendante des coordonnées.
- Authentification sécurisée, gestion des sessions, déconnexion, révocation des appareils, récupération de compte et historique des connexions.
- MFA obligatoire pour commissions, conformité, finances, administrateurs, responsables de cellule, audit et tout rôle ayant accès aux dossiers sensibles.
- Politique de mots de passe résistante ou fournisseur d'identité OIDC éprouvé ; ne pas stocker de secrets en clair.
- Protection anti-bruteforce, limitation de débit, détection de connexion anormale et procédure de verrouillage.
- Invitations pour rejoindre une organisation, contrôle d'acceptation, date d'expiration et révocation.
- Consentements et version des conditions applicables horodatés.
- Fermeture/désactivation contrôlée de compte et traitement des demandes de données selon obligations de conservation.
- Connexion possible par SSO ultérieurement, sans faire de SSO une dépendance au démarrage.

Critères de réception : un rôle sensible ne peut pas accéder à son espace sans MFA ; réinitialisation invalide les sessions précédentes selon politique ; les API refusent toutes les opérations non authentifiées.

## 10. MOD-02 — Organisations, onboarding et vérification

- Types : mosquée, association, entreprise, startup, coopérative, institution, cabinet, réseau professionnel, partenaire financier, organisme d'intérêt général.
- Profil, identité légale, adresse, représentants, propriétaires/bénéficiaires effectifs si applicable, coordonnées officielles et comptes partenaires (références seulement).
- Dépôt de statuts, registre, autorisation, pièces de représentants et justificatifs pertinents.
- États : brouillon, soumis, vérification, complément requis, vérifié, suspendu, refusé, expiré.
- Contrôle de validité et renouvellement des pièces.
- Journal des modifications des coordonnées sensibles et double contrôle pour les changements critiques.
- Une organisation non habilitée n'accède pas aux programmes internes et ne peut publier une campagne.

## 11. MOD-03 — Territoires, mosquées et cellules locales

- Gestion des territoires hiérarchiques et du rattachement d'une cellule.
- Carte de périmètre et liste de mosquées/organisations rattachées.
- Habilitation formelle et durée de mandat des responsables.
- Gestion des membres, formations, engagements de confidentialité, suspensions et remplacements.
- Boîte de réception des signalements et dossiers affectés.
- Vérification de proximité avec formulaire structuré, preuves, notes séparées des données publiques.
- Recommandation locale motivée ; la recommandation n'est pas une décision financière.
- Suivi des demandes, alertes et relances.
- Interdiction technique de consulter un dossier hors territoire ou hors affectation.

## 12. MOD-04 — Site public, CMS et transparence

Pages obligatoires :
- Accueil, mission, gouvernance et fonctionnement.
- Comment proposer un projet, comment participer, comment contribuer.
- Explorer projets, clusters et programmes solidaires.
- Fiche projet publique avec porteur/organisation autorisés, objectifs, budget public, étapes, risques et rapports validés.
- Programmes solidaires anonymisés.
- Page dons/Zakat/Sadaqa/Waqf avec explication de l'affectation et des règles applicables.
- Page investissement uniquement si le circuit est activé ; documents de risque, frais, avertissements et documents requis.
- Réseau de mosquées/cellules et partenaires habilités, sans dossier confidentiel.
- Répertoire public d'experts uniquement avec consentement et profil vérifié.
- Actualités et rapports d'impact validés.
- FAQ, contact, support, réclamations, politique de confidentialité, cookies le cas échéant, conditions d'utilisation, politique des dons, politique d'investissement et conflits d'intérêts.

Le CMS doit gérer le brouillon, la validation, la publication programmée, la révision, l'archivage et l'historique. Aucun contenu ou montant n'est publié automatiquement sans validation.

## 13. MOD-05 — Projets et porteurs de projets

### 13.1 Catégories admises

Startups et porteurs d'idées, artisans, professions libérales, microprojets et commerces, entreprises, associations, coopératives, éco-entrepreneurs, initiatives territoriales, projets d'innovation, projets sociaux, projets agricoles ou productifs, et toutes autres catégories jugées admissibles par la politique de sélection.

### 13.2 Fiche projet

- Titre, résumé, descriptif, secteur, sous-secteur, thème et territoire.
- Porteur individuel ou organisation ; identité vérifiée dans le dossier privé.
- Problème, besoin, objectifs, solution, bénéficiaires/clients, marché et proposition de valeur.
- Équipe, expériences, compétences manquantes et consultants nécessaires.
- Budget détaillé, emplois des fonds, devis, hypothèses, cofinancements et apports non financiers.
- Plan de financement avec choix de circuit envisagé ; le choix n'active pas à lui seul un financement.
- Risques, dépendances, permis, environnement, continuité et plan d'exploitation.
- Jalons, livrables, résultats et indicateurs d'impact.
- Documents privés, documents publics approuvés et consentements.

### 13.3 Cycle projet

`DRAFT → SUBMITTED → COMPLETENESS_CHECK → LOCAL_VERIFICATION (si requise) → EXPERT_REVIEW → COMPLIANCE_REVIEW → CENTRAL_COMMITTEE → APPROVED / RETURNED / ON_HOLD / REJECTED → PUBLICATION_REVIEW → PUBLISHED → FUNDING_OPEN → FUNDING_CLOSED → IN_EXECUTION → COMPLETED → CLOSED / ARCHIVED`.

Les transitions sont réalisées via commandes métier côté serveur, avec contrôles d'autorisation, de complétude, de conflits, de pièces et de préconditions. Aucun utilisateur ne peut modifier directement un statut en écrivant dans la base ou en appelant une route générique.

### 13.4 Suivi de projet

- Jalons avec dates, livrables et état.
- Dépenses par poste, factures, preuves et validation.
- Demandes de réallocation soumises à autorisation ; aucun transfert inter-projet automatique.
- Retards, alertes, suspension et plan correctif.
- Rapports périodiques et rapport de clôture.
- Évaluation ex-post des résultats et impacts.

## 14. MOD-06 — Clusters collaboratifs

Un cluster regroupe un projet principal et plusieurs sous-projets ou lots de travail autour d'un objectif commun.

Exemples :
- Plusieurs artisans réunis pour développer un prototype, organiser la production et accéder à un marché.
- Un projet de startup accompagné par des ingénieurs, experts financiers, spécialistes marketing et fournisseurs.
- Des associations, entrepreneurs écologiques et établissements de formation qui construisent un programme commun.
- Des professionnels indépendants qui apportent une compétence, du matériel, du temps, une prestation ou un livrable.

Fonctions obligatoires :
- Création d'un cluster avec thème, territoire, objectif, gouvernance et règles d'entrée.
- Appel à compétences et candidature de contributeurs.
- Projet principal, sous-projets, lots, responsables, budgets et ressources associés.
- Gestion des membres et droits au niveau du lot.
- Contributions financières, en nature, en heures ou en compétences, clairement typées.
- Livrables, preuves, jalons, évaluations et retards.
- État global du cluster et état propre de chaque projet lié.
- Gestion de retrait, remplacement, conflit d'intérêt et résolution de différend.

Un cluster n'est pas automatiquement un compte financier commun. Les budgets et flux restent affectés à des projets distincts et ne peuvent être regroupés ou transférés qu'avec un cadre juridique et contractuel validé.

## 15. MOD-07 — Dossiers sociaux confidentiels

### 15.1 But

Gérer des demandes d'aide de familles ou personnes vulnérables sans rendre ces personnes visibles aux financeurs ou au public.

### 15.2 Données et séparation

- Identifiant interne opaque, sans nom dans les URL ou références publiques.
- Identité séparée des informations de décision lorsque techniquement possible.
- Données sensibles minimisées ; catégories de besoin et niveau d'urgence.
- Pièces justificatives dans un stockage privé distinct, chiffré et à durée d'accès limitée.
- Journalisation des consultations, exports, changements et téléchargements.
- Aucune donnée personnelle ou médicale dans notification push, e-mail standard ou journal technique.
- Aucune photo ou histoire identifiable publiée par défaut.

### 15.3 Cycle

`DRAFT → SUBMITTED_BY_LOCAL_CELL → LOCAL_CHECK → CENTRAL_SOCIAL_REVIEW → MORE_INFORMATION / WAITLISTED / REJECTED / APPROVED → FUNDING_PROGRAM_LINKED (anonymisé) → PARTNER_PAYMENT_PENDING → SUPPORT_IN_PROGRESS → FOLLOW_UP → CLOSED → ARCHIVED`.

### 15.4 Règles

- La cellule locale crée le dossier et effectue uniquement les vérifications de proximité qui lui sont permises.
- La commission sociale centrale examine les critères d'éligibilité, le besoin, les doublons, l'urgence, les pièces et les risques.
- Toute décision est motivée, historisée et soumise au contrôle requis par la politique de délégation.
- L'allocation financière est associée à un programme/catégorie autorisé et n'affiche qu'un agrégat anonymisé au public.
- Le partenaire habilité exécute le paiement selon instruction et contrat ; les cellules locales ne distribuent pas l'argent.
- Une personne autorisée peut suivre l'aide dans son espace, mais aucun donateur ne voit qui elle est.
- Les recours, refus, demandes de complément et changements d'état sont traités avec dignité et délais définis.

### 15.5 Protection renforcée

Les dossiers des mineurs et les données de santé ou de vulnérabilité doivent être soumis à des protections renforcées, à une analyse d'impact et à des règles de conservation validées par le référent juridique/privacy. Aucun algorithme ne doit prendre seul une décision d'attribution ou de refus.

## 16. MOD-08 — Experts et consultants

- Candidature et profil professionnel.
- Spécialités, qualifications, références, expérience, disponibilité, zone géographique, langue, tarifs si applicables.
- Vérification des diplômes/certificats et références par une personne habilitée.
- Statut actif, suspendu, à renouveler, refusé.
- Déclaration de conflits d'intérêts avant chaque mission.
- Affectation par commission/coordinateur à un projet, sous-projet ou dossier, avec mission, résultat attendu, délai et périmètre.
- Accès temporaire aux seules données nécessaires.
- Rapport, recommandation, livrables, pièces, temps et validation.
- Évaluation de la qualité et réclamation sur le livrable.
- Historique des missions, sanctions ou suspensions.

Un expert ne peut pas : parcourir l'ensemble des dossiers sociaux, contacter librement une famille, voir les coordonnées d'un bénéficiaire lorsqu'elles ne sont pas nécessaires, décider du financement ou valider le paiement.

## 17. MOD-09 — Commissions, décisions et conflits d'intérêts

- Composition, rôle, mandat, durée, territoire, spécialité, suppléance et quorum.
- Réunions, ordre du jour, dossier partagé restreint, avis et procès-verbal.
- Déclaration de conflit d'intérêts par dossier et par participant.
- Récusation obligatoire et exclusion du vote/accès lorsque la règle l'impose.
- Décisions : accepter, refuser, demander complément, mettre en attente, suspendre, réactiver, publier, allocation et clôture.
- Motif obligatoire, base d'évaluation, documents, approbateurs et date.
- Double approbation par deux membres centraux différents pour toute action sensible définie par la politique, en particulier financement, publication et allocation.
- Le système vérifie que l'auteur de la demande, le rapporteur, l'approbateur et l'exécutant ne cumulent pas des fonctions incompatibles.
- Une décision approuvée ne peut être modifiée que par une nouvelle décision, avec trace de la précédente ; pas de réécriture silencieuse.

## 18. MOD-10 — Dons, Zakat, Sadaqa, Waqf et solidarité

### 18.1 Catégories à modéliser

- Zakat (fonds affectés et éligibilité particulière).
- Sadaqa / don volontaire non affecté.
- Sadaqa affectée à un programme précis.
- Waqf ou revenus d'un Waqf, uniquement selon statut et gestion autorisés.
- Dons d'entreprise, mécénat, sponsoring et RSE.
- Subventions et fonds de partenaires institutionnels.
- Fonds d'urgence / programmes ciblés.

Ces catégories ne doivent pas être fusionnées dans un seul solde. Les règles de collecte, de conservation, de gestion, d'affectation, d'administration, de frais et de distribution sont à confirmer par le conseil juridique, le partenaire financier et l'instance charaïque compétente.

### 18.2 Fonctionnalités

- Création de campagne/programme approuvée par commission.
- Définition du type de don, affectation, programme, calendrier, cible, plafonds et information publique.
- Vérification de l'organisation bénéficiaire/gestionnaire du programme.
- Paiement via banque/PSP configuré et autorisé uniquement.
- Confirmation par retour serveur signé du prestataire.
- Reçu réel après confirmation et rapprochement.
- Espace donateur : historique propre, reçu, état, préférences et demandes.
- Rapports agrégés anonymisés : objectifs, sommes confirmées, allocations, dépenses et impact publiable.
- Campagnes récurrentes, dons d'entreprise et matching grants si les règles du partenaire le permettent.
- Remboursement, annulation, contestation et réconciliation.

### 18.3 Interdictions

- Ne jamais traiter une intention de don comme un paiement reçu.
- Ne jamais exposer le bénéficiaire individuel.
- Ne jamais mélanger Zakat, dons libres, Waqf, investissement et autres fonds.
- Ne jamais permettre une redistribution locale hors dispositif autorisé.
- Ne jamais publier une promesse d'affectation non validée.

## 19. MOD-11 — Financement et investissement participatif

Ce module est prévu dans l'architecture finale, mais son activation réelle dépend d'une analyse juridique du modèle exact, du régime CIP applicable, d'un statut agréé ou d'un partenariat/mandat autorisé, de la documentation, des partenaires financiers et de la conformité charaïque.

### 19.1 Structures historiques identifiées

Les documents originaux citent Zakat, Qard Hasan, Moudharaba, Moucharaka, Mourabaha, Ijara, Istisna'a et Salam. Ne pas traiter ces instruments comme s'ils étaient interchangeables :

- Zakat : catégorie d'aide religieuse affectée, pas un titre d'investissement.
- Sadaqa : don volontaire selon qualification applicable, pas automatiquement un investissement.
- Qard Hasan : prêt sans intérêt, avec créance/obligation de remboursement à structurer ; ce n'est pas un don ni une prise de participation.
- Moudharaba : structure de partenariat avec apport de capital et gestion, résultats/risques selon contrat validé.
- Moucharaka : partenariat de capital avec règles de participation et partage des résultats/risques selon contrat validé.
- Mourabaha : vente avec marge connue et étapes d'achat/vente ; ne pas l'implémenter comme un simple versement de cash.
- Ijara : location/lease avec propriété et obligations clairement définies.
- Istisna'a : contrat de fabrication/construction selon spécifications et paiements contractuels.
- Salam : achat anticipé avec obligations de livraison définies.

Chaque produit exige sa propre fiche de produit, son contrat, ses risques, ses parties, son compte/flux, ses états comptables, son modèle de sortie et son avis charaïque/juridique. La plateforme ne choisit pas seule la structure d'un projet.

### 19.2 Fonctionnalités finales

- Catalogue de produits approuvés et versionnés.
- Dossier d'information standardisé par projet/produit.
- Étude de viabilité, diligence du porteur, budget, risques, frais, calendrier et usage des fonds.
- Profil d'investisseur, vérifications et admissibilité selon cadre légal.
- Information sur perte possible, absence de liquidité, horizon et risques ; aucune promesse de rendement.
- Acceptation des documents/consentements et signature selon mécanisme légal.
- Souscription via partenaire réglementaire, référence externe, confirmation serveur et registre de statut.
- Clôture, seuils, remboursements, distributions, reporting participants et suivi.
- Exports pour obligations périodiques du CIP lorsqu'elles s'appliquent.

### 19.3 Feature flag et blocage

Par défaut : `ENABLE_INVESTMENT_WORKFLOW=false`. L'API renvoie `503 not_configured` ou `423 feature_disabled` tant que les preuves d'activation n'ont pas été enregistrées et approuvées. Une simple variable d'environnement ne doit pas suffire à lever tous les contrôles. Prévoir une fiche d'activation signée, deux approbations, identifiants partenaires, versions de contrats, dates de validité et avis de conformité.

## 20. MOD-12 et MOD-13 — Paiements, partenaires et ledger

### 20.1 Architecture

MASJIDCOM ne doit pas stocker les données de carte, identifiants bancaires sensibles ou secrets d'authentification de paiement. Les parcours sont confiés à un établissement partenaire habilité. Le système conserve les références, statuts, montants, devises, horodatages et preuves de rapprochement nécessaires.

### 20.2 Fonctions

- Adaptateur de PSP et adaptateur bancaire indépendants du fournisseur.
- Demande de paiement/session externe.
- Webhook signé, authentification, horodatage, protection contre rejeu et idempotence.
- Journal des événements reçus et état du traitement.
- Rapprochement automatique et manuel.
- Gestion de remboursements, rejets, annulations, chargebacks et différends.
- Demande de décaissement documentée et double autorisation ; exécution par partenaire.
- Comptes/refs dédiés par projet ou fonds quand le régime le requiert.
- Grand livre auxiliaire à écritures équilibrées, immuables, segmenté par circuit, programme, projet, fonds et devise.
- Clôture de période, correction par contre-écriture et rapprochement bancaire.

### 20.3 États de transaction

`CREATED → PENDING_PROVIDER → CONFIRMED / FAILED / CANCELLED → REFUND_PENDING → REFUNDED / REFUND_FAILED → RECONCILED / DISPUTED`.

Le statut `CONFIRMED` ne peut être écrit que sur preuve serveur vérifiée ou rapprochement contrôlé. Toute duplication de webhook doit rester idempotente et ne pas créer une deuxième écriture.

### 20.4 Invariants financiers

- Les montants sont stockés en unités entières de la devise (pas de nombres flottants).
- Une écriture ne peut pas être supprimée ; correction par écriture inverse et motif.
- Un projet A ne peut pas financer un projet B sans processus autorisé explicite.
- Le compte du don ne peut pas alimenter l'investissement.
- Le fonds Zakat ne peut pas alimenter un projet sans vérification d'éligibilité et avis requis.
- Une opération non rapprochée ne doit pas apparaître comme règlement final.

## 21. MOD-14 — Documents, stockage et signature

- Stockage objet privé compatible S3 ; pas de fichier sensible dans un répertoire servi publiquement.
- Métadonnées : propriétaire, catégorie, classification, projet/dossier, checksum, MIME détecté, taille, version, statut scan, rétention, auteur, timestamps.
- Antivirus / sandbox / quarantaine avant téléchargement ou partage interne.
- Validation du type réel du fichier, pas seulement extension déclarée.
- Taille et formats paramétrés par politique.
- Chiffrement au repos, URLs signées courtes et contrôle d'accès côté serveur avant émission.
- Versionnage et historique ; conservation des preuves et gel légal si nécessaire.
- Signature électronique via fournisseur accepté et selon cadre juridique, avec preuve d'identité, horodatage et intégrité.
- Filigrane pour certains exports sensibles si utile.

## 22. MOD-15 — Jalons, dépenses et impact

Pour chaque projet et programme :
- calendrier et objectifs ;
- livrables attendus ;
- montant budgété par lot ;
- montant autorisé, engagé, payé et rapproché ;
- justificatifs ;
- contrôleur et approbateur ;
- indicateurs de réalisation et résultats ;
- bénéficiaires agrégés, emplois créés, revenus ou services, lorsque les données peuvent être légalement collectées ;
- mesures de l'impact environnemental/social si pertinentes ;
- rapports publics approuvés et rapports internes restreints.

Aucun indicateur ne doit être présenté sans source et méthode. Distinguer réalisation (activité), résultat (changement observé) et impact (effet plus large ou long terme).

## 23. MOD-16 à MOD-18 — Notifications, réclamations et conformité

### Notifications
- Centre de notifications dans l'application.
- E-mail et SMS via fournisseurs configurés.
- Modèles FR/AR/EN et règles de préférence.
- Ne jamais inclure identité ou contenu sensible d'un dossier social dans une notification externe.
- Historique d'envoi, échec, nouvelle tentative et désabonnement quand applicable.

### Réclamations et recours
- Formulaire public et formulaire authentifié.
- Numéro de suivi, catégorie, urgence, pièce, statut, responsable et délai.
- Séparation entre réclamation ordinaire, litige financier, demande RGPD/loi données, signalement fraude et recours social.
- Traitement par une personne non impliquée dans la décision initiale lorsque requis.
- Réponse documentée, escalade et clôture.

### Conformité, risque et fraude
- Vérifications KYC/KYB par procédure interne et/ou prestataire autorisé, en fonction du régime.
- Contrôle de cohérence des pièces, bénéficiaires effectifs si applicables, sanctions/listes de risque quand juridiquement requis, doublons et anomalies.
- Gestion d'alertes et dossiers d'investigation.
- Déclaration de soupçon/obligations légales uniquement par entité habilitée, selon le conseil conformité local.
- Surveillance des changements de coordonnées de paiement.
- Gel préventif et suspension documentée d'un dossier, projet ou intégration.
- Politique de conservation, accès, preuve et confidentialité.

## 24. MOD-19 à MOD-24 — Rapports, administration, API, support et langues

### Rapports
- Tableau de bord par rôle, territoire, programme et circuit.
- Portefeuille projets, états, retards, budgets, résultats, demandes sociales en nombres agrégés.
- Dons par nature, période, programme et statut confirmé ; ne jamais additionner intentions non reçues.
- Investissements et participants par projet si activés.
- Rapprochements, remboursements, allocations, dépenses et écarts.
- Rapports commissions, conflits, décisions et quorum.
- Exports CSV/XLSX/PDF contrôlés et signés si requis.
- Exports réglementaires CIP selon instruction en vigueur, avec vérification de complétude.

### Administration
- Gestion des utilisateurs, rôles, organisations, territoires, cellules, commissions, produits, campagnes, contenus et modèles de messages.
- Feature flags soumis à validation et audit.
- Paramètres sans secret en clair.
- Historique des changements et possibilité de revenir à une configuration précédente selon politique.
- Mode maintenance et suspension générale des opérations financières.

### Support et formation
- FAQ, guides contextuels, tutoriels et procédures pour cellule, expert, porteur, donateur et personnel central.
- Demande d'assistance avec numéro de ticket.
- Centre de formation interne, parcours d'habilitation et renouvellement périodique.

### API partenaires
- REST versionnée sous `/api/v1`.
- OpenAPI généré depuis le code et versionné.
- Authentification M2M, clés rotatives ou OAuth2 client credentials selon partenaire.
- IP allowlist lorsque contractuellement approprié, signatures, idempotence, retries, DLQ et rapprochement.
- Sandbox distincte de production.

### Langues et accessibilité
- Interface française et arabe RTL obligatoires pour la première mise en service ; anglais prévu dans l'architecture.
- RTL réel et testé : navigation, formulaires, tableaux, nombres, dates, pièces et graphiques.
- Traductions gérées par clés, aucun texte essentiel codé en dur dans les composants.
- Accessibilité cible WCAG 2.2 AA : contrastes, clavier, focus visible, labels, erreurs compréhensibles, structure sémantique.

---

# PARTIE IV — PARCOURS UTILISATEURS DÉTAILLÉS

## 25. Parcours A — Porteur de projet économique

1. Le porteur crée un compte et confirme e-mail/téléphone.
2. Il choisit un compte individuel ou une organisation et soumet les pièces nécessaires.
3. L'organisation est vérifiée si nécessaire.
4. Il crée un projet et sélectionne secteur, objectifs, territoire, budget et type de soutien envisagé.
5. Le système vérifie la complétude et affiche les informations manquantes.
6. Le porteur soumet le projet.
7. La cellule locale peut vérifier des éléments de proximité si la procédure l'exige et transmettre un avis, sans décider du financement.
8. Un ou plusieurs experts sont affectés ; conflits d'intérêts et périmètre de mission sont validés.
9. La conformité contrôle l'organisation, les risques, documents, produit financier et contenu public.
10. La commission centrale décide avec motif et double approbation lorsque la politique l'exige.
11. Le projet peut être publié uniquement après approbation des informations publiques et vérification du circuit.
12. La collecte/souscription ne démarre que si le partenaire financier et la configuration sont actifs.
13. Les fonds sont suivis par projet et poste budgétaire.
14. Le porteur fournit les justificatifs, rapports et livrables.
15. La commission ou le contrôleur valide les jalons et clôture.

## 26. Parcours B — Aide sociale confidentielle

1. Une personne est orientée vers la cellule locale, ou une cellule identifie un besoin par une voie conforme.
2. La cellule ouvre un dossier privé avec identifiant MASJIDCOM.
3. Les pièces sont reçues par canal sécurisé et contrôlées.
4. La cellule effectue une vérification locale dans son mandat et consigne les observations.
5. Le dossier est transmis à la commission sociale centrale.
6. La commission examine les pièces, l'éligibilité, la gravité, les doublons et les risques ; elle peut demander un complément.
7. La décision centrale est prise et approuvée selon la séparation de tâches.
8. Le système associe l'allocation à une catégorie/programme de solidarité anonymisé.
9. Le financement agrégé du programme est visible au public ; les identités restent privées.
10. Le partenaire habilité exécute le règlement selon mandat.
11. Une cellule suit le résultat localement, sans remettre des fonds hors dispositif autorisé.
12. Le dossier est clôturé, archivé ou réexaminé selon la politique.

## 27. Parcours C — Donateur

1. Le donateur consulte un programme public, ses règles d'affectation et ses objectifs.
2. Il sélectionne le type de don autorisé et le montant.
3. L'application affiche les frais et conditions applicables, ou l'absence de frais si elle est contractuellement vérifiée.
4. Le paiement est redirigé vers le partenaire habilité.
5. Le système attend le retour serveur du partenaire.
6. Un webhook signé et idempotent confirme ou rejette la transaction.
7. Une écriture est créée dans le ledger approprié et rapprochée.
8. Le reçu est délivré uniquement si le montant est confirmé.
9. Le donateur voit son historique et un rapport agrégé, sans détail nominatif des bénéficiaires.
10. La réclamation ou le remboursement est disponible selon conditions.

## 28. Parcours D — Investisseur

1. L'espace investissement est désactivé tant que les conditions légales et partenaires ne sont pas satisfaites.
2. Lorsqu'il est légalement possible, un utilisateur consulte les documents d'information et avertissements de risques.
3. Le système vérifie l'identité, l'éligibilité et toute obligation de connaissance/adéquation exigée.
4. Le produit et le contrat approuvés sont présentés avec version et date.
5. La souscription et le paiement sont réalisés via le CIP/partenaire compétent.
6. La plateforme conserve la preuve contractuelle et les statuts authentifiés.
7. Les fonds sont rapprochés par compte/projet selon le régime applicable.
8. Les rapports périodiques, distributions, échéances, remboursements ou événements de projet sont suivis.
9. Aucun rendement garanti, revente, liquidité ou protection du capital ne peut être affirmé sans fondement contractuel légal.

## 29. Parcours E — Expert et cluster

1. Le professionnel soumet un profil et des preuves de compétences.
2. La plateforme vérifie la qualification et active le profil.
3. Le porteur ou le responsable de cluster identifie un besoin.
4. Le coordinateur sélectionne un expert et vérifie conflit et disponibilité.
5. La commission confirme l'affectation.
6. L'expert reçoit un périmètre limité, un livrable attendu et un délai.
7. Il consulte uniquement les informations de mission.
8. Il dépose son travail et ses preuves.
9. Le responsable compétent accepte, demande correction ou conteste le livrable.
10. L'évaluation est conservée et le mandat est clôturé.

---

# PARTIE V — IDENTITÉ VISUELLE ET EXPÉRIENCE UTILISATEUR

## 30. Logo et direction graphique

Le fichier `05_IDENTITE_VISUELLE/LOGO_MASJIDCOM_REFERENCE.png` est la proposition de logo de référence jointe au dossier. Son principe visuel associe :

- arche/dôme et croissant : ancrage de la mosquée et de la communauté ;
- trois silhouettes : collectif, inclusion et coopération ;
- main/forme protectrice : soutien, solidarité et accompagnement ;
- touche de progression intégrée au monogramme : développement économique et projets ;
- mot-symbole MASJIDCOM : reconnaissance et mémorisation.

**Note de statut :** le logo est intégré comme référence graphique de travail ; le propriétaire doit confirmer la version finale, les fichiers vectoriels officiels et les règles d'usage de marque avant impression/publication définitive.

## 31. Palette de couleurs recommandée

Les couleurs ci-dessous sont des valeurs de design-system proposées à partir de la dernière image du logo. Le logo comporte des dégradés ; l'interface doit utiliser des couleurs pleines simples pour rester sobre et accessible.

| Jeton | Valeur | Usage |
|---|---|---|
| `brand-green-900` | `#003B20` | En-tête, navigation sombre, texte de marque. |
| `brand-green-700` | `#006B35` | Couleur principale, boutons majeurs, liens. |
| `brand-green-600` | `#078447` | Survol, éléments actifs. |
| `brand-gold-600` | `#D99A0B` | Accent, icônes, soulignements, repères. |
| `brand-gold-400` | `#F3BE35` | Accent lumineux, jamais comme texte petit sur blanc. |
| `surface-cream` | `#F7F8F4` | Fond général doux. |
| `surface-white` | `#FFFFFF` | Cartes, formulaires et zones de lecture. |
| `text-primary` | `#17251D` | Texte courant. |
| `text-muted` | `#5E6B63` | Métadonnées et aides. |
| `border-subtle` | `#DCE4DD` | Bordures et séparateurs. |
| `danger` | `#B42318` | Erreurs et blocages. |
| `warning` | `#A15C07` | Avertissements. |
| `success` | `#147D46` | Réussite confirmée. |
| `info` | `#175CD3` | Information neutre. |

Le contraste doit être vérifié pour chaque couple couleur/fond. Ne pas utiliser le doré clair comme texte sur blanc. Les états (succès/erreur/alerte) ne doivent pas être distingués uniquement par la couleur.

## 32. Typographie et composants

- Latin : **Inter** ou **Manrope**, avec fallback système.
- Arabe : **Noto Sans Arabic** ou **IBM Plex Sans Arabic**, avec fallback système.
- Titres : poids 600–750, espace généreux et hiérarchie constante.
- Texte : 16 px minimum recommandé en interface courante, interligne confortable.
- Icônes : pictogrammes linéaires simples et homogènes ; éviter les illustrations 3D et effets lumineux dans le produit.
- Boutons : vert principal pour action de premier niveau ; contour neutre pour secondaire ; rouge uniquement pour opération destructive.
- Cartes : fond blanc, bordure discrète, rayon modéré, ombres très légères.
- Tableaux : en-têtes visibles, filtres explicites, pagination, colonnes adaptées au mobile.
- Formulaires : labels permanents, exemples, validation accessible, erreurs explicites et sauvegarde brouillon.

## 33. Principes UX

- Interface institutionnelle, moderne, claire et rassurante ; pas de surcharge décorative.
- Priorité au mobile pour les porteurs et cellules locales ; ordinateur optimisé pour le back-office.
- Tableaux de bord adaptés au rôle : ne pas montrer toutes les métriques à tous les utilisateurs.
- Toujours distinguer brouillon, en instruction, approuvé, publié, paiement en attente, payé, remboursé et clôturé.
- Aucune fausse donnée de démonstration dans l'environnement de production.
- Les informations privées ne sont jamais exposées dans les aperçus, notifications ou exports publics.
- Chaque action sensible demande confirmation, motif et présentation claire de son impact.
- Un parcours bloqué indique la raison exacte et l'autorité/partenaire encore requis.

## 34. Structure de navigation recommandée

### Portail public
Accueil | Nos missions | Projets | Clusters | Programmes solidaires | Comment participer | Experts | Transparence | Actualités | Aide | Connexion.

### Espace porteur
Mon tableau de bord | Mes projets | Mon équipe | Mes clusters | Experts et missions | Documents | Jalons et rapports | Notifications | Profil.

### Espace cellule locale
Tableau de bord local | Signalements | Dossiers affectés | Vérifications | Recommandations | Suivi territorial | Organisations locales | Formations | Rapports agrégés.

### Espace commission centrale
Tableau de bord central | Files d'instruction | Commissions | Dossiers sociaux | Projets | Vérifications | Décisions | Seconde approbation | Allocation autorisée | Contrôle | Rapports.

### Espace expert
Mon profil | Mes missions | Dossiers attribués | Livrables | Conflits d'intérêts | Historique | Disponibilité.

### Espace donateur
Programmes | Mes contributions | Reçus | Rapports d'impact | Réclamations | Profil.

### Espace investisseur (activé seulement si le cadre le permet)
Offres | Documents et risques | Mes souscriptions | Mes opérations | Rapports | Réclamations.

### Espace administrateur
Utilisateurs | Organisations | Territoires | Cellules | Rôles | Commissions | Produits | Intégrations | Feature flags | CMS | Paramètres | Audit technique.

---

# PARTIE VI — ARCHITECTURE TECHNIQUE CIBLE

## 35. Architecture recommandée

Adopter un **monolithe modulaire** pour le produit initial de production : un dépôt unique, une API serveur et une application web, mais des frontières strictes entre domaines métier. Ne pas commencer par des microservices ; l'extraction d'un service ne sera envisagée qu'après nécessité mesurée.

### 35.1 Stack cible

- **Web :** React + TypeScript + Vite ; design system partagé ; routage et gestion d'état documentés ; formulaires typés.
- **API :** Node.js LTS + TypeScript + Fastify ; validation de schéma (Zod ou équivalent), REST versionnée et OpenAPI.
- **Base de données :** PostgreSQL ; migrations SQL versionnées ; contraintes relationnelles ; transactions.
- **Documents :** stockage objet privé compatible S3, abstrait derrière un service interne.
- **Jobs :** worker et tâches planifiées ; file dédiée/Redis uniquement si le volume ou les garanties le justifient.
- **Runtime :** Docker et Docker Compose pour le développement ; conteneurs pour préproduction/production.
- **Tests :** Vitest ou équivalent pour unitaires, tests d'intégration sur PostgreSQL réel, Playwright pour E2E.
- **Observabilité :** logs structurés, métriques, traces, corrélation de requête, alertes.

### 35.2 Ce qui ne doit pas être imposé prématurément

- Fournisseur cloud ou région de données.
- Prestataire d'identité si une alternative conforme est requise.
- Banque, PSP ou CIP.
- Fournisseur d'e-mail/SMS.
- Fournisseur de signature.
- Moteur de recherche spécialisé.

Construire des adaptateurs et variables de configuration. Le choix définitif doit tenir compte du budget, du droit algérien, des contrats, de la localisation de données et du support.

## 36. Structure logique du dépôt final

```text
masjidcom/
  apps/
    web/                  # React + TypeScript + Vite
    api/                  # Fastify + TypeScript
    worker/               # tâches asynchrones, rapports, notifications
  packages/
    ui/                   # design system
    contracts/            # schémas API partagés, OpenAPI/types
    config/               # configuration lint/test/build
    localization/         # FR, AR, EN
  database/
    migrations/           # migrations PostgreSQL immuables
    seeds/                # rôles, nomenclatures, données synthétiques
  infrastructure/
    docker/
    deployment/
    monitoring/
    backup/
  docs/
    MASTER_SPEC.md
    decisions/
    api/
    runbooks/
    security/
    operations/
  scripts/
  tests/
    unit/
    integration/
    e2e/
    security/
    load/
  .env.example
  docker-compose.yml
  package.json
  README.md
```

## 37. Domaines métier internes

Séparer au minimum les domaines :

- Identity & Access.
- Organizations & Territory.
- Projects & Portfolio.
- Clusters & Collaboration.
- Social Assistance.
- Expert Network.
- Governance & Decisions.
- Donation & Social Finance.
- Investment & Financing Products.
- Payment & Reconciliation.
- Ledger & Reporting.
- Documents.
- Notifications & Support.
- Compliance & Risk.
- CMS & Public Portal.
- Audit & Observability.

Chaque domaine expose des services explicites. Aucun module frontend ne doit écrire directement dans la base. Les règles d'état et d'autorisation résident au backend.

## 38. Modèle de données cible

Les noms ci-dessous sont conceptuels ; l'IA développeuse doit produire un modèle relationnel complet, normalisé, migré et documenté.

### 38.1 Identité et organisations

`users`, `user_contacts`, `user_credentials` ou références OIDC, `sessions`, `mfa_methods`, `roles`, `permissions`, `role_permissions`, `user_role_assignments`, `organizations`, `organization_members`, `organization_documents`, `verification_cases`, `territories`, `organization_territories`.

### 38.2 Projets, clusters et experts

`projects`, `project_owners`, `project_members`, `project_categories`, `project_budgets`, `project_budget_lines`, `project_milestones`, `milestone_evidence`, `project_reviews`, `clusters`, `cluster_members`, `cluster_projects`, `work_packages`, `work_package_members`, `in_kind_contributions`, `experts`, `expert_credentials`, `expert_assignments`, `expert_assignment_documents`, `expert_reports`, `expert_conflicts`.

### 38.3 Social

`social_cases` (métadonnées minimales), `social_case_identity_vault` (identité séparée), `social_case_household_members` si nécessaire, `social_case_documents`, `social_case_reviews`, `social_case_verifications`, `social_case_decisions`, `social_case_followups`, `social_programs`, `social_allocations`, `beneficiary_payment_references` (références chiffrées/partenaire uniquement).

### 38.4 Gouvernance et conformité

`committees`, `committee_memberships`, `committee_meetings`, `committee_agenda_items`, `committee_reviews`, `conflict_declarations`, `recusals`, `decisions`, `decision_approvals`, `policy_versions`, `compliance_checks`, `risk_alerts`, `investigations`, `complaints`, `appeals`, `incidents`, `data_subject_requests`, `processing_register`.

### 38.5 Finances et paiements

`fund_categories`, `fund_restrictions`, `campaigns`, `donation_records`, `investment_products`, `investment_campaigns`, `investment_subscriptions`, `financing_contracts`, `partner_accounts`, `payment_intents`, `provider_transactions`, `refunds`, `disbursement_requests`, `disbursement_approvals`, `ledger_accounts`, `ledger_journals`, `ledger_entries`, `reconciliations`, `webhook_events`, `provider_settlements`, `financial_reports`.

### 38.6 Documents, notifications et audit

`documents`, `document_versions`, `document_access_grants`, `document_scan_results`, `signature_envelopes`, `notifications`, `notification_preferences`, `notification_deliveries`, `support_tickets`, `audit_events`, `security_events`, `access_events`, `outbox_events`, `idempotency_keys`, `job_runs`.

### 38.7 Principes de données

- UUID ou identifiants opaques non séquentiels pour les ressources sensibles.
- Montants stockés en entiers avec devise (`DZD`, etc.) ; aucune arithmétique monétaire en flottant.
- Dates métier et événements stockés en UTC ; affichage dans le fuseau utilisateur configuré.
- Contraintes d'unicité sur références fournisseur, webhook et clés d'idempotence.
- Champs sensibles séparés et chiffrement applicatif si requis.
- Soft delete uniquement quand légalement permis ; journalisation et conservation financière selon politique.
- Relations de dossier social exclues par défaut des requêtes et DTO publics.
- Migrations versionnées testées sur base vide et sur versions précédentes.
- Seeds de démonstration uniquement synthétiques et séparés des seeds de production.

## 39. API cible — conventions

- Préfixe : `/api/v1`.
- JSON, dates ISO 8601 UTC, montants entiers et devise explicite.
- Erreurs normalisées avec `code`, `message`, `requestId`, détails de validation expurgés.
- Pagination par curseur ou pagination stable ; filtres whitelistés.
- Permissions côté serveur et masquage 404 possible pour ressources sensibles.
- Idempotency-Key pour créations/commandes sensibles.
- OpenAPI comme contrat de référence.

### 39.1 Familles d'endpoints minimales

| Domaine | Endpoints indicatifs |
|---|---|
| Health | `GET /healthz`, `GET /readyz`, `GET /version` |
| Auth | `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `POST /auth/mfa/*`, `POST /auth/recovery` |
| Profil | `GET /me`, `PATCH /me`, `GET /me/sessions` |
| Organisations | `POST/GET /organizations`, `GET/PATCH /organizations/:id`, `POST /organizations/:id/members` |
| Territoires | `GET /territories/wilayas`, `GET /territories/communes`, `GET /cells` |
| Projets | `POST/GET /projects`, `GET/PATCH /projects/:id`, `POST /projects/:id/submit`, `POST /projects/:id/reviews` |
| Clusters | `POST/GET /clusters`, `POST /clusters/:id/projects`, `POST /clusters/:id/members`, `POST /work-packages` |
| Social | `POST/GET /social-cases`, `GET /social-cases/:id`, `POST /social-cases/:id/reviews`, `POST /social-cases/:id/decisions`, `POST /social-cases/:id/followups` |
| Experts | `POST /experts/applications`, `GET /experts/directory`, `POST /expert-assignments`, `POST /expert-assignments/:id/reports` |
| Commissions | `GET /committees`, `POST /committee-meetings`, `POST /decisions`, `POST /decisions/:id/approvals` |
| Dons | `GET /campaigns/public`, `POST /donation-intents`, `GET /donations/me`, `POST /webhooks/payment/:provider` |
| Investissement | `GET /investment-campaigns`, `POST /investment-subscriptions`, `GET /investment-subscriptions/me` — désactivés si non configurés |
| Documents | `POST /documents/upload-intents`, `GET /documents/:id`, `POST /documents/:id/access`, téléchargement temporaire contrôlé |
| Finance | `GET /finance/transactions`, `POST /disbursement-requests`, `POST /reconciliations` — portée et partenaire obligatoires |
| Audit | `GET /audit/events`, `GET /audit/reports` |
| Admin | `GET /admin/config-status`, `POST /admin/feature-flags/:flag` — audit et double contrôle si sensible |

La liste est un socle. L'IA doit produire la spécification OpenAPI complète, les schémas request/response et les tests d'autorisation pour chaque endpoint.

---

# PARTIE VII — SÉCURITÉ, DONNÉES ET CONFORMITÉ

## 40. Architecture de sécurité

### 40.1 Contrôles minimum

- MFA obligatoire pour les rôles sensibles.
- RBAC + ABAC avec principe deny-by-default.
- Vérification serveur sur chaque lecture, écriture, export, téléchargement et action.
- Cookies HttpOnly, Secure, SameSite ; rotation/expiration des sessions ; protection CSRF si cookies.
- Argon2id ou mécanisme validé pour secrets locaux ; pas de hash faible ni stockage en clair.
- TLS en transit ; chiffrement au repos ; chiffrement ciblé des champs sociaux si requis.
- Rate limit, anti-bruteforce, headers CSP/HSTS/X-Content-Type-Options et CORS allowlist.
- Schémas de validation sur toutes les entrées et requêtes paramétrées.
- Gestion de secrets hors dépôt et rotation des clés.
- Scan antivirus, quarantaine, type MIME réel, noms aléatoires et URLs temporaires des fichiers.
- Webhooks signés, timestamp, protection anti-rejeu, idempotence et file de traitement.
- Journaux append-only, horodatés, corrélés et surveillés.
- Sauvegardes chiffrées, copie hors site, essais de restauration et plan de reprise.
- Revue de dépendances et correctifs réguliers.
- Accès privilégiés temporaires, approval et journalisation.

### 40.2 Modèle de menace minimum

Menaces : faux projet, faux bénéficiaire, usurpation, collusion, conflit d'intérêts, détournement de fonds, changement de compte bancaire frauduleux, fuite de dossier social, vol de session, escalade de privilèges, webhook falsifié, doublon de transaction, malware, ransomware, export abusif, partenaire compromis, erreur de configuration, indisponibilité et perte de données.

Pour chaque menace, documenter : actif, acteur, scénario, probabilité, impact, prévention, détection, réponse, preuve et responsable.

### 40.3 Séparation des données sociales

L'identité du bénéficiaire doit être séparée logiquement et, si nécessaire, techniquement des données générales. Les endpoints publics et les DTO par rôle ne doivent pas charger l'identité. Les exports sont anonymisés avant génération ; les journaux ne conservent pas le contenu sensible. Les accès au coffre d'identité sont exceptionnels, motivés et audités.

## 41. Cadre juridique et réglementaire — Algérie

**Ce chapitre est une cartographie de travail, pas un avis juridique.** L'entité qui exploitera MASJIDCOM, les contrats, les fonctions exactes de la plateforme et le rôle des partenaires doivent être analysés par un avocat algérien et les autorités/partenaires compétents avant toute activité réelle.

### 41.1 Investissement participatif / CIP

La COSOB publie le règlement n° 23-01 du 12 avril 2023 relatif aux conditions d'agrément, d'exercice et de contrôle des Conseillers en Investissement Participatif, les instructions 23-01, 23-02 et 23-03 ainsi que l'instruction 26-01 du 25 février 2026 relative à la périodicité de transmission des informations par les CIP.

Conséquences de conception :
- Faire qualifier par un conseil juridique le rôle exact de MASJIDCOM : CIP, fournisseur technique, prestataire mandaté ou autre modèle admissible.
- Ne jamais ouvrir les souscriptions sans statut/partenaire adéquat, produit, documents, contrat et contrôles validés.
- Prévoir la diligence de sélection, les documents d'information, les conflits d'intérêts, les rapports de projets et participants, et les exports périodiques applicables.
- Ne pas inventer de seuil monétaire ou de plafond. Paramétrer uniquement après vérification de la version officielle du texte applicable.
- Si un régime exige une banque désignée, des comptes dédiés par projet ou une procédure de remboursement, l'implémenter conformément à l'avis juridique et aux contrats.

Sources officielles à vérifier au moment de l'exploitation :
- COSOB — réglementation et instructions : https://cosob.dz/reglementations/reglements-et-instructions/
- Instruction COSOB n° 26-01 : https://cosob.dz/wp-content/uploads/2026/03/Instruction-COSOB-n%C2%B0-26-01-du-25-Fevrier-2026-fixant-la-periodicite-de-transsmission-des-documents-et-informations-par-les-CIP.pdf

### 41.2 Paiements et PSP

La Banque d'Algérie répertorie le règlement n° 25-02 du 14 avril 2025 relatif à l'autorisation, l'agrément et l'exercice des prestataires de services de paiement, ainsi que des instructions d'application listées sur son site.

Conséquences de conception :
- MASJIDCOM ne doit pas se présenter comme PSP ni traiter des services réglementés sans statut requis.
- Les fonctions de paiement passent par une banque ou un PSP autorisé et contractuellement mandaté.
- La localisation de l'infrastructure de paiement, la séparation des fonds, la continuité, les réclamations, les clés et la sécurité doivent être confirmées avec le partenaire et le conseil juridique.
- Aucun compte ou portefeuille de fonds d'utilisateur ne doit être activé par simple configuration technique.

Sources :
- Banque d'Algérie — cadre d'agrément et règlements PSP : https://www.bank-of-algeria.dz/importations-exportations-reglement/
- Banque d'Algérie — instructions relatives aux banques et PSP : https://www.bank-of-algeria.dz/agrement-instruction/
- Journal officiel, règlement n° 25-02 : https://www.joradp.dz/FTP/jo-francais/2025/F2025028.pdf

### 41.3 Données personnelles

La loi n° 18-07 du 10 juin 2018 est modifiée et complétée par la loi n° 25-11 du 24 juillet 2025. Le périmètre de responsabilité, les formalités, le rôle du délégué, les registres, les droits des personnes et les transferts de données doivent être analysés dans leur version consolidée par un conseil spécialisé.

Conséquences de conception :
- Définir responsable(s) de traitement, sous-traitants, finalités, bases juridiques, destinataires, durées et mesures de sécurité.
- Tenir un registre des traitements et un journal des opérations sur les données selon obligations applicables.
- Evaluer l'hébergement, les sauvegardes, outils d'analyse, support et transferts vers l'étranger.
- Concevoir les demandes d'accès, rectification, opposition, effacement, limitation et les exceptions de conservation.
- Réaliser une analyse d'impact lorsque nécessaire, particulièrement pour les dossiers sociaux et données de vulnérabilité.

Sources :
- Portail du Droit Algérien — Loi 18-07 et modification 25-11 : https://droit.mjustice.gov.dz/fr/content/protection-des-personnes-physiques-dans-le-traitement-des-donn%C3%A9es-%C3%A0-caract%C3%A8re-personnel
- Loi n° 25-11 du 24 juillet 2025 : https://droit.mjustice.gov.dz/sites/default/files/loi_25-11-fr.pdf

### 41.4 Finance islamique, Zakat, Waqf et dons

Les qualifications juridiques et charaïques doivent être validées par des personnes compétentes. La présence d'un instrument dans la présentation originale ne signifie pas qu'il peut être proposé sans avis, contrat, gouvernance et contrôle appropriés. Un avis charaïque ne remplace pas un agrément légal et un agrément ne remplace pas un avis charaïque lorsqu'il est requis.

### 41.5 Feu vert réglementaire avant activation

Documents et preuves à obtenir :
1. Structure juridique et responsabilités formellement établies.
2. Avis juridique écrit sur le modèle de collecte, le modèle de dons et le modèle d'investissement.
3. Statut CIP ou partenariat/mandat autorisé si le modèle le requiert.
4. Contrat banque/PSP et preuve d'habilitation.
5. Comptes/flux dédiés, procédure de rapprochement et remboursement validés.
6. Avis/certificat charaïque applicable aux produits concernés.
7. Politique de protection des données, registre et responsabilités privacy.
8. Politiques de KYC/KYB, LBC-FT, fraude, plainte et incident.
9. Contrats et politiques publiables validés.
10. Audit technique, sécurité et continuité passé avec preuves.

Tant que ces éléments ne sont pas confirmés, les modules doivent être construits mais demeurer non opérationnels pour l'argent réel.

---

# PARTIE VIII — EXIGENCES NON FONCTIONNELLES ET QUALITÉ

## 42. Performance, disponibilité et évolutivité

Objectifs de conception recommandés, à confirmer par budget et architecture d'exploitation :
- Cible initiale de disponibilité : 99,5 % mensuelle pour la plateforme publique hors maintenance planifiée.
- Cible ultérieure : 99,9 % si l'infrastructure et le support le permettent.
- API de lecture standard : p95 inférieur à 500 ms dans l'environnement de charge nominale ; opérations complexes et rapports avec objectifs distincts.
- Pages publiques principales : LCP inférieur à 2,5 s sur appareil/réseau de référence à définir.
- Conception paginée et indexée ; pas de chargement de tout le portefeuille en mémoire.
- Capacité initiale et scénario de pic doivent être explicitement testés : utilisateurs simultanés, campagnes, consultation, webhooks et imports.

Ne jamais inscrire un objectif comme atteint sans résultat de test mesuré et rapporté.

## 43. Continuité, sauvegardes et reprise

Définir avant production :
- RPO (perte de données maximale acceptable) et RTO (temps maximal de reprise) approuvés.
- Sauvegardes chiffrées quotidiennes + journaux/PITR selon criticité.
- Copies hors région ou hors compte quand autorisées.
- Tests de restauration réels et preuves d'intégrité.
- Plan de continuité, mode dégradé, suspension des transactions et communication aux utilisateurs.
- Procédure de révocation de clés et réponse à compromission partenaire.

## 44. Compatibilité, accessibilité et qualité d'interface

- Navigateurs récents desktop et mobile.
- Responsive à partir de 360 px de largeur.
- FR, AR RTL et EN avec tests visuels.
- WCAG 2.2 AA comme cible.
- Aucun composant critique inaccessible au clavier.
- Messages d'erreur et de succès contextualisés.
- Prévention des doubles soumissions, perte de formulaire et actions destructives involontaires.

## 45. Observabilité et support

- Logs structurés sans secrets ni PII excessive.
- Request ID / correlation ID sur chaque action.
- Indicateurs de disponibilité, latence, erreurs, jobs et webhooks.
- Alertes pour paiements non rapprochés, anomalies de rôle, changement d'IBAN/compte, échecs de sauvegarde, événements d'accès social et erreurs d'intégration.
- Tableau de bord d'administration technique distinct des tableaux de bord financiers.
- Journal d'incident, post-mortem et plan correctif.

---

# PARTIE IX — TESTS, RECETTE ET MISE EN PRODUCTION

## 46. Plan de tests obligatoire

### 46.1 Tests unitaires

Tests des règles d'éligibilité, transitions, calculs monétaires, permissions, anonymisation, idempotence et formats de rapports.

### 46.2 Tests d'intégration

PostgreSQL réel, migrations, transactions, rollback, stockage objet, e-mail/SMS sandbox, paiement sandbox, webhooks, rapprochement, exports et gestion des erreurs partenaires.

### 46.3 Tests End-to-End

Parcours visiteur, porteur, cellule, expert, commission, donateur, investisseur en mode de test autorisé, administrateur et auditeur ; FR et AR RTL ; mobile et desktop.

### 46.4 Tests de sécurité

OWASP Top 10, IDOR, escalade de privilèges, CSRF, XSS, injection, SSRF, vol de session, brute force, téléchargement de documents, URL signées, export, webhook, audit et secrets.

### 46.5 Tests financiers

Double comptabilisation, double webhook, montant négatif/overflow, devise inattendue, remboursement, annulation, rapprochement, transfert inter-projet, séparation des fonds, écritures équilibrées, fermeture de période et restauration.

### 46.6 Tests de charge et de résilience

Charge de consultation publique, campagnes, connexions simultanées, upload, jobs et webhooks. Tester indisponibilité PSP, reprise réseau, base indisponible, worker en échec, réplication et restauration.

## 47. Critères de recette obligatoires

Les critères suivants reprennent les exigences F3 et les complètent. Ils doivent devenir des tests automatisés avec preuve.

| ID | Test | Résultat attendu |
|---|---|---|
| CR-01 | Appel public d'un projet brouillon, rejeté ou incomplet | Aucune donnée de ce projet n'est exposée. |
| CR-02 | Visiteur/donateur appelle API dossier social | 403/404 ; aucune identité, pièce ou donnée sensible. |
| CR-03 | Cellule A consulte un dossier/territoire B | Refus côté API et trace de sécurité. |
| CR-04 | Cellule tente décision financière finale | Refus ; état et ledger inchangés. |
| CR-05 | Action sensible avec un seul approbateur | Impossible de libérer l'action. |
| CR-06 | Banque/PSP non configuré | `not_configured`, aucun paiement fictif. |
| CR-07 | Webhook valide reçu deux fois | Une seule transaction et une seule écriture. |
| CR-08 | Signature webhook incorrecte/rejeu | Rejet et alerte ; aucun statut payé. |
| CR-09 | Transfert entre projets ou dons/investissement | Refus, sauf mécanisme légal approuvé distinct. |
| CR-10 | Investissement sans CIP/mandat/produit requis | Souscription bloquée. |
| CR-11 | Dossier d'information investissement incomplet | Publication et souscription bloquées. |
| CR-12 | Expert sans mission consulte une pièce privée | Refus d'accès. |
| CR-13 | Membre en conflit tente d'approuver | Récusation et blocage du vote. |
| CR-14 | Administrateur tente de supprimer le journal d'audit | Refus ; preuve intacte. |
| CR-15 | Fichier faux MIME ou malware | Quarantaine/rejet ; aucun accès direct. |
| CR-16 | Changement de coordonnées de paiement | Suspension de l'ordre en attente et revalidation double. |
| CR-17 | Export réglementaire | Champs requis présents, périodes et totaux contrôlés. |
| CR-18 | Interface arabe | RTL correct sur formulaires, tableaux, montants et navigation. |
| CR-19 | Décaissement sans pièce/autorisation | Impossible de libérer l'instruction. |
| CR-20 | Restauration de sauvegarde | Intégrité utilisateurs, décisions, fonds, écritures et audit prouvée. |
| CR-21 | Donateur tente d'ouvrir contact bénéficiaire | Aucun mécanisme/coordonnée exposé ; signalement routé vers support/cellule. |
| CR-22 | Porteur tente d'auto-approuver son projet | Refus serveur. |
| CR-23 | Don et investissement affichés dans un rapport | Totaux et ledgers séparés ; pas de mélange. |
| CR-24 | Intention de don sans retour PSP | Jamais affichée comme somme encaissée. |
| CR-25 | Export CSV par rôle non habilité | Refus et trace. |
| CR-26 | Suppression/désactivation d'un compte membre de commission | Mandat clôturé, décisions historiques conservées. |
| CR-27 | Notification d'un dossier social | Aucun nom, document, adresse ou détail sensible dans le texte externe. |
| CR-28 | Intégration fournisseur indisponible | Erreur transparente, aucune réussite simulée et reprise contrôlée. |

## 48. Définition du produit fini — Definition of Done

La plateforme n'est considérée comme achevée que si :

1. Tous les modules du chapitre 8 sont implémentés et accessibles selon rôles.
2. Chaque flux métier a ses états, validations, erreurs et traces.
3. Les migrations PostgreSQL complètes sont testées sur base vide et migration de version.
4. L'interface React est complète, responsive, FR/AR RTL/EN, conforme à la charte.
5. Tous les endpoints disposent de contrats OpenAPI et tests d'autorisation.
6. Les parcours sociaux sont isolés et testés par des tests négatifs.
7. Les circuits financiers sont construits avec adaptateurs sandbox, mais production désactivée jusqu'aux autorisations et partenariats prouvés.
8. Le ledger est équilibré, append-only et rapproché ; les fonds sont séparés.
9. Les notifications, documents privés et intégrations disposent de tests.
10. Les tests unitaires, intégration, E2E, sécurité, charge et restauration sont exécutés avec rapports.
11. Les politiques légales, privacy, sécurité, finance et produits sont relues/validées par les intervenants humains compétents.
12. L'environnement de production, monitoring, sauvegarde, support, formation, runbooks et plan de continuité existent.
13. Aucun compte de démonstration, secret de test ou donnée synthétique ne reste actif en production.
14. Aucun message d'interface ne laisse croire qu'une fonction non configurée est disponible.
15. Un transfert documentaire et technique est réalisé : code, architecture, schéma, API, runbooks, comptes de service, procédure de déploiement et procédure de reprise.

---

# PARTIE X — ÉTAT ACTUEL, ÉCARTS ET PLAN DE RÉALISATION

## 49. État exact du travail déjà fourni

### 49.1 Cadrage et documents F1–F5

- F1 : cahier des charges fonctionnel initial, 20 pages dans la dernière copie retrouvée.
- F2 : matrice des rôles et modules.
- F3 : parcours métier et critères de recette CR-01 à CR-20.
- F4 : décisions confirmées D13 à D18 et registre des points à confirmer.
- F5 : registre réglementaire, sécurité et confidentialité.
- F6 : état d'implémentation et inventaire des tests/points manquants.

### 49.2 Architecture F7–F11

- F7 : architecture cible et monolithe modulaire.
- F8 : décisions techniques (PostgreSQL, TypeScript, Fastify, React/Vite, Docker, RBAC+scopes, audit, stockage privé, adapters, MFA et feature flags).
- F9 : modèle de données conceptuel et stratégie de migration.
- F10 : sécurité et contrôles.
- F11 : contrat API V1 préliminaire.

### 49.3 Socle F12–F16

- F12 : structure du dépôt et orientations.
- F13 : bootstrap d'API.
- F14 : bootstrap d'interface web.
- F15 : configuration Docker Compose PostgreSQL.
- F16 : configuration d'environnement et scripts.

Ces fichiers sont inclus comme références historiques ; leur présence dans le dossier ne signifie pas que le système de production a été construit à partir de ce socle.

### 49.4 Code unifié 1.0.1

Le dépôt `04_CODE_EXISTANT_MVP/` contient le premier code unifié :
- Node.js ESM, serveur web/API natif et `node:sqlite` ;
- base SQLite locale ;
- interface HTML/CSS/JavaScript ;
- comptes de démonstration et rôles ;
- projets, clusters, dossiers sociaux confidentiels, experts, campagnes, décisions à double approbation, documents privés, notifications, rapports et audit de base ;
- intention de don et intérêt d'investissement indicatifs uniquement.

**Important :** ce code n'est pas le produit final et ne respecte pas encore le stack cible F7–F11. Il est fourni pour audit et réutilisation des règles métier, pas pour être mis en production tel quel.

### 49.5 Vérifications exécutées pour le transfert

Dans l'environnement de préparation du dossier :
- `node --version` : v22.16.0.
- `npm test` : un sous-test de parcours principal exécuté et réussi, zéro échec.
- `npm run check` : vérification syntaxique des fichiers principaux réussie.

Ces contrôles ne constituent pas un build React/PostgreSQL de production, une recette exhaustive, un audit de sécurité ou un test de charge. Les fonctionnalités de paiement réel, d'investissement réel et de décaissement ne sont pas intégrées.

## 50. Écarts majeurs entre l'existant et la vraie plateforme finale

| Domaine | Existant | À réaliser pour la production |
|---|---|---|
| Architecture | Node natif + SQLite + HTML/JS | React/TS + Fastify/TS + PostgreSQL selon F7–F11. |
| Authentification | Sessions locales et comptes démo | Fournisseur/architecture auth sécurisée, MFA et procédures de récupération. |
| Rôles | Base de rôles dans MVP | RBAC+ABAC complet, tests par ressource/territoire/mission. |
| Social | Parcours de base | Coffre d'identité séparé, chiffrement, privacy, workflow avancé, contrôles d'accès et conservation. |
| Projets | CRUD/workflow initial | Workflow complet, diligence, contrats, portefeuille, budget, sous-projets et impacts. |
| Clusters | Association initiale | Lots, contribution de compétences, gouvernance, contrats, coûts et livrables. |
| Experts | Profil/attribution basiques | Vérification documentaire, conflits, contrat, scope temporel, évaluations et paiement honoraires si autorisé. |
| Commissions | Double approbation initiale | Quorum, récusation, décisions multi-comités, délégation, PV et seuils signés. |
| Dons | Intentions de don seulement | PSP/banque, transactions sandbox puis réelle, reçus, remboursements, rapprochement, ledger. |
| Investissement | Intérêt indicatif seulement, bloqué | CIP/partenaire, documentation réglementaire, contrats, KYC, souscription, ledger et reporting ; feature flag bloqué jusqu'au feu vert. |
| Comptabilité | Indicateurs simples | Ledger à double entrée, comptes/fonds dédiés, clôture et rapprochement. |
| Documents | Upload privé limité, antivirus absent | Objet privé, scan antivirus, chiffrement, version, rétention, URLs signées, signature électronique. |
| Notifications | Centre interne | E-mail/SMS, templates multilingues, délivrabilité et préférences. |
| CMS public | Pages publiques limitées | CMS éditorial, révisions, SEO, consentements et gouvernance de publication. |
| Rapports | Résumé MVP | BI/exports, audit, rapport impact, rapports réglementaires. |
| Sécurité | Contrôles de base | MFA, threat model, tests OWASP, pentest indépendant, CSP/HSTS, secrets, rotation. |
| Déploiement | Local uniquement | Infra choisie, CI/CD, staging/prod, monitoring, backup, DR et support. |
| Langues | Interface initiale | Traduction complète FR/AR RTL/EN et QA linguistique. |
| Qualité | Un sous-test + syntax check | Tests complets unitaires, intégration, E2E, sécurité, charge et restauration. |

## 51. Plan de réalisation recommandé — finir le produit, pas une démonstration

Les lots ci-dessous forment un backlog séquentiel. Ils peuvent être exécutés en parallèle uniquement si les contrats entre modules sont stabilisés.

### EPIC-00 — Audit et reprise
- Auditer le code 1.0.1, cartographier routes, schéma SQLite et comportements.
- Écrire tests de caractérisation pour conserver les règles déjà implémentées.
- Définir stratégie de migration des données de test uniquement.
- Écarter les données réelles non autorisées.

### EPIC-01 — Socle final et livraison développeur
- Monorepo final, TypeScript strict, lint, format, CI.
- Docker local, PostgreSQL, migrations, seed de test et `.env.example`.
- Health/readiness, logs, request IDs et erreurs normalisées.
- Build reproductible et document de démarrage unique.

### EPIC-02 — Auth et contrôle d'accès
- Inscription, vérification, sessions, MFA, RBAC+ABAC.
- Scopes, invitations, organisation, utilisateurs, rôle multiple, révocation.
- Tests négatifs exhaustive.

### EPIC-03 — Organisations, territoires et cellules
- Référentiels, habilitation, formation, mandat, membres et périmètres.
- Interfaces cellule et commission.

### EPIC-04 — Portail public et CMS
- Site complet, navigation, pages légales, campagnes approuvées, contenus multilingues.

### EPIC-05 — Projets et portefeuille
- Formulaires, validation, diligence, budget, comités, publication, étapes, rapport.

### EPIC-06 — Clusters et collaboration
- Projets reliés, work packages, membres, apports en nature, livrables, conflits et décisions.

### EPIC-07 — Aide sociale et privacy by design
- Séparation identité, coffre documentaire, cellule, commissions, décisions, programme anonymisé, versement via partenaire, suivi et recours.
- Tests anti-fuite automatisés et tests d'intrusion ciblés.

### EPIC-08 — Experts et consultants
- Candidature, vérification, annuaire, attribution, conflit, livrables, contrôle et évaluation.

### EPIC-09 — Gouvernance et audit
- Commissions, mandat, quorum, récusation, double approbation, procès-verbal et journal append-only.

### EPIC-10 — Dons et finance sociale
- Catalogue des fonds, affectation, campagnes, PSP sandbox, paiements, reçus, remboursements, ledger et rapprochement.
- Activation réelle uniquement après validation.

### EPIC-11 — Produits de financement et investissement
- Catalogue de produits, fiche d'information, risques, dossier CIP, contrats, KYC/admissibilité et souscription partenaire.
- Feature flags fermés par défaut et preuves de conformité requises.

### EPIC-12 — Documents, signatures et communications
- Stockage privé, scan antivirus, version, signature, e-mail/SMS, relances.

### EPIC-13 — Suivi, impact, rapports et réclamations
- Jalons, preuves, indicateurs, exports, réclamations, incidents et recours.

### EPIC-14 — Sécurité et conformité production
- Pentest, revue architecture, privacy impact, conformité, gestion clés, logs, sauvegardes, restauration, PRA/PCA.

### EPIC-15 — Design final et internationalisation
- UI React complète selon charte, tests FR/AR RTL/EN, responsive, accessibilité.

### EPIC-16 — Préproduction et lancement pilote
- Formation, pilote limité, support, observation, contrôle, décision go/no-go, lancement public contrôlé.

## 52. Blocages externes — à ne pas inventer par l'IA

L'IA de développement doit continuer à coder les interfaces, adaptateurs, tests sandbox et écrans en état `not_configured`, sans inventer les réponses. Les éléments suivants doivent être fournis/confirmés par le propriétaire ou les partenaires compétents :

1. Entité juridique qui exploitera MASJIDCOM, siège, responsables et assurances.
2. Conseil juridique algérien et avis écrit sur dons, Zakat, Waqf, financement et investissement.
3. Statut CIP ou partenariat/mandat autorisé, si le modèle relève de ce régime.
4. Banque et/ou PSP autorisé, contrat, sandbox, production, comptes de fonds et API.
5. Référent/comité charaïque, produits couverts et certificats/avis exigés.
6. Responsable de traitement, DPO/référent privacy, registre et politique de conservation.
7. Région/localisation de l'hébergement, stockage, sauvegardes et prestataires.
8. Politique d'aide sociale : critères, preuves acceptées, urgences, limites, recours, suivi et règles de fonds.
9. Politique de don, frais, Zakat/Sadaqa/Waqf, affectations et gestion des frais d'administration.
10. Produits d'investissement/financement, risque, contrats, seuils et documents d'information.
11. Composition des commissions, quorums, seuils, délégations et règles de double approbation.
12. Territoire pilote : wilaya, communes, mosquées, associations et partenaires.
13. Langues et contenus légaux officiels, coordonnées support, tarifs et délais.
14. Budget, domaine, hébergement, support, maintenance et assurance cyber.
15. Politique de conservation, archivage, destruction et demandes des personnes.

Aucun de ces paramètres ne peut être remplacé par une valeur plausible inventée. Utiliser des configurations et des états de blocage jusqu'à obtention d'une preuve.

---

# PARTIE XI — BENCHMARK INTERNATIONAL ET ENSEIGNEMENTS À INTÉGRER

## 53. Modèles proches étudiés

Aucun modèle consulté ne doit être présenté comme une copie de MASJIDCOM. Les références publiques montrent surtout des composants comparables.

### 53.1 Singapour — MUIS / Social Development Mosques

Les mosquées de développement social servent de points d'accès aux demandes d'aide, évaluations et programmes Zakat. MUIS décrit des mosquées partenaires, des entretiens d'évaluation et une approche par districts ; l'organisation décrit aussi des clusters de mosquées, programmes communs, gouvernance et contrôles financiers.

À reprendre : proximité territoriale, orientation, formation du personnel local, gouvernance de groupe et audit. À adapter : la confidentialité et l'interdiction de mise en relation directe voulues pour MASJIDCOM.

Sources :
- https://www.zakat.sg/how.to-apply-zakat/
- https://www.zakat.sg/zakat-assistance/
- https://www.muis.gov.sg/community/mosque/about/

### 53.2 Malaisie — iTEKAD (Bank Negara Malaysia)

iTEKAD associe finance sociale, capital de démarrage, microfinancement, formation en gestion et mentorat pour entrepreneurs à revenus modestes. Les programmes sont menés avec des institutions financières et des partenaires d'exécution.

À reprendre : ne pas s'arrêter à la collecte ; associer financement, formation, coaching, accompagnement et renforcement numérique ; suivre les résultats et la résilience financière.

Sources :
- https://www.bnm.gov.my/social-finance/itekad-entrepreneurship
- https://www.bnm.gov.my/social-finance

### 53.3 Malaisie — Sadaqa House / Bank Islam

Sadaqa House mobilise notamment Zakat et Sadaqa dans une architecture de finance sociale et d'inclusion, avec gouvernance de fonds et solutions de soutien. Les rapports publics distinguent des sources de financement et des instruments/projets.

À reprendre : gouvernance, séparation des catégories de financement, rapport d'impact et soutien pratique au bénéficiaire. À valider séparément pour les fonds MASJIDCOM et son contexte légal local.

Sources :
- https://www.bankislam.com/wp-content/uploads/SADAQA-IR2024__-1.pdf
- https://www.insage.com.my/BursaNews/Attachment/202604/20260406/BIMB-AN20260406A3-4.pdf

### 53.4 Malaisie — myWakaf

myWakaf présente des projets de Waqf avec objectifs de collecte, montants collectés, banques partenaires, localisation et progression des projets.

À reprendre : fiches de projets claires, objectifs mesurables et suivi public de l'avancement, sans afficher les données personnelles des personnes aidées.

Source : https://www.mywakaf.com.my/our-projects/

### 53.5 International — LaunchGood

LaunchGood présente un parcours de dépôt et revue de campagne, du soutien aux créateurs, et un processus de sécurité comportant contrôles d'identité/risque, documents justificatifs et vérification du chemin des fonds.

À reprendre : revue manuelle ou fondée sur le risque, vérification de la campagne, justificatifs, banque/compte de destination vérifié, canal de signalement de fraude et suivi post-publication.

Sources :
- https://www.launchgood.com/how-it-works
- https://www.launchgood.com/safety
- https://support.launchgood.com/support/solutions/articles/35000016132-how-does-launchgood-vet-campaigns-

### 53.6 Indonésie — Salam Kitabisa

Salam Kitabisa indique que ses partenaires et campagnes sont sélectionnés et vérifiés avant publication ; la plateforme décrit une procédure de sélection et des documents propres à chaque type d'organisateur.

À reprendre : onboarding sélectif, vérification documentaire et contrôle préalable de publication.

Sources :
- https://salam.kitabisa.com/faq
- https://salam.kitabisa.com/terms

## 54. Synthèse des nouvelles solutions à mettre dans MASJIDCOM

1. **Accompagnement post-financement structuré** : formations financières, coaching, mentorat et appui à la digitalisation.
2. **Clusters territoriaux inter-mosquées** : programmes conjoints entre plusieurs cellules locales et institutions, avec mesure de résultats partagés.
3. **Fonds à affectation claire** : catégories Zakat, Sadaqa, Waqf, RSE et subventions, avec comptes/ledgers et rapports distincts.
4. **Vérification graduée des porteurs** : profil, pièces, références, compte de destination et revue par risque.
5. **Publication contrôlée** : pas de campagne auto-publiée ; contrôle humain et suivi des modifications.
6. **Tableau de transparence publique** : objectifs, fonds confirmés, dépenses validées, progression et impacts agrégés.
7. **Missions d'experts** : experts attribués, livrables, évaluation et collaboration interdisciplinaire.
8. **Mécanisme de soutien non monétaire** : matériel, temps, formation, local, expertise, débouchés ou accès au marché, enregistrés distinctement des fonds.
9. **Programme de préparation à l'investissement** : accompagnement, comptabilité, plan d'affaires, conformité et préparation au financement, sans promettre une souscription.
10. **Pilotage anti-fraude** : contrôle documentaire, risque, canal de plainte, gel, investigation et audit.

---

# PARTIE XII — INSTRUCTIONS FINALES À L'IA DÉVELOPPEUSE

## 55. Objectif de réalisation

Tu dois transformer ce dossier en **une plateforme MASJIDCOM complète, cohérente, sécurisée, maintenable et prête à être soumise à une recette de production**. Ne livre pas une nouvelle maquette, un MVP superficiel, une simple page d'accueil ou un ensemble de fichiers isolés sans produit exécutable.

### 55.1 Obligations de réalisation

- Lire intégralement le présent document et les dossiers `03_HISTORIQUE_F1_F16/`, `04_CODE_EXISTANT_MVP/`, `05_IDENTITE_VISUELLE/` et `06_SOURCES_ORIGINALES/`.
- Auditer le code MVP avant toute réécriture ; réutiliser les règles métier utiles et supprimer les mécanismes non adaptés à la production.
- Implémenter le stack cible du chapitre 35, sauf impossibilité technique documentée.
- Développer les modules et parcours des chapitres 8 à 29.
- Utiliser PostgreSQL réel, migrations versionnées, stockage objet privé et adaptateurs pour fournisseurs.
- Construire l'interface complète selon les chapitres 30 à 34.
- Automatiser les critères CR-01 à CR-28.
- Maintenir les circuits financiers réels désactivés jusqu'au feu vert externe démontré.
- Fournir une seule arborescence finale, un seul ZIP global et un guide d'installation/déploiement unique.
- Inclure des scripts de démarrage pour Windows et Linux/macOS.
- Exécuter les builds et tests dans l'environnement disponible ; enregistrer les logs et rapports.
- Ne jamais déclarer un contrôle réussi sans l'avoir exécuté.

### 55.2 Interdictions

- Ne pas inventer de partenaire, d'agrément, d'avis juridique, de certificat charaïque, de montant encaissé, d'utilisateur réel ou de statistique.
- Ne pas activer une transaction réelle avec une fausse API.
- Ne pas mettre de secret, mot de passe réel, clé API ou donnée personnelle réelle dans le dépôt.
- Ne pas exposer les familles, leurs contacts ou leurs pièces aux donateurs ou experts non habilités.
- Ne pas permettre à une cellule locale de décider définitivement ou de distribuer des fonds.
- Ne pas utiliser SQLite comme base de production finale ; il reste un outil local/prototype seulement.
- Ne pas remplacer les vrais workflows par des boutons qui changent simplement un statut.
- Ne pas créer de microservices sans besoin mesuré.
- Ne pas ajouter blockchain, IA de scoring ou automatisation de décision sociale sans mandat séparé.

### 55.3 Si une donnée manque

Ne pas interrompre inutilement le développement. Construire la fonction avec configuration et états explicites `not_configured`, documenter la donnée attendue, prévoir le mode sandbox et conserver l'opération financière inactive. N'inventer aucune valeur métier, légale ou financière.

### 55.4 Livrables techniques à remettre

- Un dépôt source complet et exécutable.
- Un ZIP unique contenant le dépôt, la documentation, les scripts, la configuration d'exemple et les rapports de tests.
- Une interface web complète et cohérente.
- Un schéma PostgreSQL et toutes les migrations.
- Documentation OpenAPI complète.
- Matrice des rôles/droits et preuves des tests négatifs.
- Runbook installation, déploiement, sauvegarde, restauration, incident et suspension des paiements.
- Guide utilisateur par rôle et guide administrateur.
- Registre des configurations externes et preuves de sandbox.
- Rapport d'écarts : code fait, tests passés, tests non exécutés, fonctions bloquées par décision externe.

---

# ANNEXES

## A. Glossaire

- **Asnaf :** catégories de bénéficiaires de la Zakat, dont l'application doit être validée par l'autorité religieuse/charité compétente.
- **CIP :** Conseiller en Investissement Participatif au sens du cadre algérien applicable.
- **PSP :** Prestataire de Services de Paiement agréé.
- **RBAC :** contrôle d'accès par rôles.
- **ABAC :** contrôle d'accès selon attributs et contexte.
- **Zakat :** prélèvement/obligation religieuse avec conditions d'affectation propres.
- **Sadaqa :** don volontaire.
- **Waqf :** dotation de bien ou capital à vocation durable, selon statut et règles applicables.
- **Qard Hasan :** prêt sans intérêt, à distinguer d'un don et d'un investissement en capital.
- **Moudharaba / Mudaraba :** partenariat de gestion et de capital selon contrat.
- **Moucharaka / Musharaka :** partenariat de capital et partage de résultats selon contrat.
- **Ledger :** grand livre des écritures comptables auxiliaires.
- **Idempotence :** une même commande ou notification répétée ne crée pas plusieurs opérations.
- **PRA/PCA :** plan de reprise d'activité / plan de continuité d'activité.

## B. Historique documentaire joint

- F1 : cahier des charges fonctionnel v0.1.
- F2 : matrice rôles × modules.
- F3 : cycles métier et critères de recette.
- F4 : registre de décisions et points à confirmer.
- F5 : registre réglementaire, sécurité et confidentialité.
- F6 : implementation status.
- F7 : architecture cible.
- F8 : décisions techniques.
- F9 : modèle de données conceptuel et migrations.
- F10 : architecture sécurité et contrôles.
- F11 : contrat API V1 préliminaire.
- F12 : structure du dépôt.
- F13 : bootstrap API.
- F14 : bootstrap interface web.
- F15 : configuration PostgreSQL locale.
- F16 : configuration et scripts.
- Code unifié 1.0.1 : première application locale MVP.
- Sources originales : présentation MASJIDcom, vidéo IBFTS et document Word MASJIDCOM.

## C. Références publiques consultées pour la mise à jour du dossier (27 novembre 2026)

Les URL ci-dessous sont des sources de consultation et non une validation juridique du projet.

- COSOB — réglementation et instructions : https://cosob.dz/reglementations/reglements-et-instructions/
- COSOB — instruction 26-01 CIP : https://cosob.dz/wp-content/uploads/2026/03/Instruction-COSOB-n%C2%B0-26-01-du-25-Fevrier-2026-fixant-la-periodicite-de-transsmission-des-documents-et-informations-par-les-CIP.pdf
- Banque d'Algérie — règlements PSP : https://www.bank-of-algeria.dz/importations-exportations-reglement/
- Banque d'Algérie — instructions PSP : https://www.bank-of-algeria.dz/agrement-instruction/
- Loi algérienne données personnelles : https://droit.mjustice.gov.dz/fr/content/protection-des-personnes-physiques-dans-le-traitement-des-donn%C3%A9es-%C3%A0-caract%C3%A8re-personnel
- MUIS / Zakat Singapore : https://www.zakat.sg/how.to-apply-zakat/
- Bank Negara Malaysia / iTEKAD : https://www.bnm.gov.my/social-finance/itekad-entrepreneurship
- Bank Islam / Sadaqa House : https://www.bankislam.com/wp-content/uploads/SADAQA-IR2024__-1.pdf
- myWakaf : https://www.mywakaf.com.my/our-projects/
- LaunchGood : https://www.launchgood.com/safety
- Salam Kitabisa : https://salam.kitabisa.com/faq

---

**FIN DU DOSSIER MAÎTRE — Toute réalisation doit respecter ce document et conserver la traçabilité des décisions et des écarts.**
