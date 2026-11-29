# MASJIDCOM — API et modèle de données du MVP

L'API est servie sur la même origine que l'interface sous `/api`. Toute requête de modification exige une session et l'en-tête `X-CSRF-Token`, obtenu via `/api/session`.

## Routes disponibles

| Domaine | Routes principales | Permissions / remarques |
|---|---|---|
| Santé | `GET /api/healthz` | État du serveur |
| Session | `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/session` | Session sécurisée par cookie |
| Tableau de bord | `GET /api/dashboard` | Résumé selon le rôle |
| Projets | `GET/POST /api/projects`, `PATCH /api/projects/:id`, `POST /api/projects/:id/review` | Le statut ne peut pas être forcé par le porteur ; décisions finales à double approbation |
| Jalons | `GET/POST /api/projects/:id/milestones` | Accès au périmètre de projet |
| Documents | `POST /api/documents`, `GET /api/projects/:id/documents`, `GET /api/documents/:id/download` | Stockage privé ; PDF, PNG, JPG, TXT ; 5 Mo maximum |
| Clusters | `GET/POST /api/clusters`, `POST /api/clusters/:id/projects` | Groupes thématiques et projets rattachés |
| Social | `GET/POST /api/social-cases`, `POST /api/social-cases/:id/recommendation`, `POST /api/social-cases/:id/decision` | Accès restreint, décision centrale à double approbation |
| Experts | `GET /api/experts`, `POST /api/experts/assignments`, `PATCH /api/expert-assignments/:id` | Mission attribuée centralement ; l'expert met à jour sa mission |
| Campagnes | `GET/POST /api/campaigns`, `POST /api/campaigns/:id/publish` | Publication via double approbation centrale |
| Dons | `POST /api/campaigns/:id/pledges` | Intention non transactionnelle seulement |
| Investissement | `POST /api/campaigns/:id/investment-interest` | Fonction verrouillée par défaut |
| Décisions | `GET /api/decisions`, `POST /api/decisions/:id/second-approval` | Deux membres centraux distincts |
| Organisations | `GET/POST /api/organizations` | Répertoire et partenaires |
| Utilisateurs | `GET/POST /api/users` | Création par l'administrateur technique |
| Notifications | `GET /api/notifications`, `POST /api/notifications/:id/read` | Espace personnel |
| Rapports | `GET /api/reports` | Synthèses, sans identité des bénéficiaires |
| Audit | `GET /api/audit` | Événements récents, lecture seule par l'interface |

## Tables principales

`users`, `organizations`, `sessions`, `projects`, `clusters`, `cluster_projects`, `social_cases`, `expert_profiles`, `expert_assignments`, `milestones`, `campaigns`, `contributions`, `investment_interests`, `committee_decisions`, `documents`, `notifications`, `audit_events`.

## Règles de flux

- Le statut final d'un projet soumis à décision centrale ne change qu'après une deuxième approbation effectuée par un autre membre central.
- La publication d'une campagne suit la même double approbation.
- Le demandeur initial de l'approbation ne peut pas confirmer sa propre décision.
- Une campagne ne peut être créée/publiée que pour un projet déjà approuvé ou publié.
- Les cellules locales sont limitées au territoire de leur organisation pour la création et la consultation des projets ; les dossiers sociaux créés par elles sont visibles dans leur propre périmètre.
- Une intention de don est enregistrée avec le statut `pledge_only` ; aucun paiement ou transfert ne se produit.
- Le circuit investissement répond avec `423 FEATURE_DISABLED` tant que le paramètre `ENABLE_INVESTMENT_WORKFLOW` reste à `false`.
- Les pièces de projet sont stockées hors de `public/`, avec un nom aléatoire et un téléchargement qui contrôle le droit d'accès au projet.
