# MASJIDCOM — Synthèse fonctionnelle et décisions intégrées

## Vision

MASJIDCOM est un écosystème numérique de coordination porté par un réseau de mosquées, cellules locales habilitées, porteurs de projets, groupes collaboratifs, experts, associations, entreprises, institutions, donateurs et investisseurs. La mosquée est un relais territorial et social : elle identifie les besoins, aide à les documenter, oriente, facilite l'accompagnement et suit les actions locales. Elle n'est pas un canal de paiement et ne prend pas seule les décisions financières finales.

## Gouvernance

- **Cellules locales habilitées :** identification, collecte des informations nécessaires, vérification territoriale, orientation, recommandations et suivi local.
- **Commission centrale professionnelle :** instruction, arbitrage et décisions financières finales ; justification obligatoire ; traçabilité ; seconde approbation par un membre différent avant prise d'effet.
- **Comité social :** évaluation et traitement des dossiers sociaux confidentiels.
- **Experts :** missions ciblées, périmètre d'accès limité, accompagnement, formation, mentorat et suivi des livrables.
- **Documents :** pièces rattachées au dossier projet, stockées hors de l'espace public et accessibles selon les droits du projet.
- **Administration :** gestion technique des comptes et organisations ; elle n'a pas vocation à contourner les décisions financières.
- **Auditeur :** consultation des traces et rapports, sans modification des dossiers métier.

## Principes de sécurité sociale

La plateforme ne met pas directement en relation les familles aidées avec les donateurs particuliers, entreprises, institutions, professionnels ou investisseurs. Les dossiers sont confidentiels. Leur identité, leur téléphone, leur adresse et les informations personnelles de vulnérabilité ne sont pas publiés dans des campagnes. Les professionnels ne peuvent pas contacter directement les familles via la plateforme. Les dons sont affectés à un circuit institutionnel contrôlé.

## Deux circuits financiers séparés

1. **Solidarité :** dons, Zakat, Sadaqa et soutien social. Les dossiers familiaux restent confidentiels et ne sont pas liés à des campagnes nominatives.
2. **Investissement :** projets économiques distincts avec étude, contrat, structure conforme, partenaire habilité et suivi. Aucun flux d'investissement ne doit être activé sur la seule base d'une manifestation d'intérêt.

Les deux circuits nécessitent comptabilité, gouvernance, autorisations et partenaires adéquats. Le prototype ne traite aucun mouvement de fonds.

## Projets et collaboration

Tous les types de projets peuvent être étudiés : économiques, sociaux, éducatifs, artisanaux, agricoles, environnementaux, culturels, technologiques et autres. Les clusters peuvent rassembler plusieurs porteurs, professionnels, associations et partenaires. Une initiative commune peut générer plusieurs projets dérivés. L'accompagnement inclut l'évaluation, les jalons, les compétences nécessaires, la formation, le mentorat et les indicateurs d'impact.

## Rôles et frontières

| Rôle | Responsabilité essentielle | Limite principale |
|---|---|---|
| Visiteur | Consultation publique | Aucun accès aux espaces privés |
| Donateur | Déclarer un intérêt de don sur une campagne publiée | Aucun dossier social, aucun transfert dans le prototype |
| Investisseur | Consulter un parcours d'investissement futur | Aucun dossier social ; circuit verrouillé par défaut |
| Porteur | Déposer et suivre ses projets | Ne décide pas des financements |
| Cellule locale | Vérifier, orienter et recommander | Pas d'approbation financière finale, pas de collecte ni de décaissement |
| Comité social | Accéder aux données sociales nécessaires | Pas de décision financière finale ni de contact non encadré |
| Expert | Exécuter une mission attribuée | Pas de décision financière ; accès limité à la mission |
| Commission centrale | Décisions finales et supervision des flux | Séparation des tâches et justification requises |
| Auditeur | Examiner traces et rapports | Lecture seule |
| Administrateur | Gérer comptes et paramétrage | Ne doit pas prendre seul les décisions métier financières |

## Étapes métier

### Projet économique / collaboratif

Brouillon → dépôt → contrôle local et/ou technique → recommandation → commission centrale → décision motivée → publication éventuelle → mission d'experts → jalons et livrables → suivi des résultats et impact.

### Aide sociale

Signalement local → dossier confidentiel → vérification locale → comité social → recommandation → décision financière centrale → attribution via le partenaire institutionnel autorisé → suivi et clôture. La version actuelle ne réalise pas le transfert financier.

### Campagne de don

Projet/campagne → vérification et décision → publication centrale → déclaration d'intention → rapprochement et traitement futur hors plateforme par un partenaire habilité. La version actuelle ne reçoit pas l'argent.

### Investissement

Étude du projet → validation conformité et structure islamique applicable → partenaire habilité → documentation et information du risque → décision centrale → souscription et paiement via partenaire. La version actuelle bloque ce workflow.

## État technique

Le dépôt contient un monolithe modulaire local Node.js, interface web légère, API REST et SQLite. Ce choix fournit un MVP utilisable sans service tiers au démarrage. La configuration PostgreSQL livrée est préparatoire, pas utilisée par le serveur actuel. La migration vers PostgreSQL et une architecture plus robuste sera nécessaire avant la production.
