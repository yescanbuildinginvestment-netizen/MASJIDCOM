# F11 — Contrat API V1 (préliminaire)
Version 0.2 — 27 novembre 2026

## Principes
- Préfixe `/api/v1`.
- JSON; dates ISO-8601 UTC; montants entiers en DA; erreurs normalisées.
- Authentification requise sauf endpoints explicitement publics.
- Permissions vérifiées serveur et scope de ressource; pagination; filtrage; rate limits.
- OpenAPI généré et versionné; ce document n'est pas encore une implémentation.

## Erreur normalisée
```json
{
  "error": {
    "code": "forbidden",
    "message": "Action non autorisée",
    "requestId": "opaque-id"
  }
}
```

## Endpoints envisagés
### Auth et comptes
- `GET /healthz` — disponibilité API (ne garantit pas DB ni auth).
- `GET /readyz` — readiness incluant dépendances nécessaires.
- `GET /me` — compte et rôles effectifs.
- `POST /organizations` — créer organisation, soumis à validation.
- `GET /organizations/:id` — lecture selon permissions.

### Territoires
- `GET /territories/wilayas`
- `GET /territories/communes?wilayaId=...`

### Projets
- `POST /projects` — créer brouillon.
- `GET /projects` — liste selon rôle et portée.
- `GET /projects/:id` — détail filtré public/privé.
- `PATCH /projects/:id` — mise à jour autorisée.
- `POST /projects/:id/submit` — soumettre.
- `POST /projects/:id/reviews` — avis d'expert/commission assigné.
- `POST /projects/:id/decisions` — décision selon mandat et approbations.

### Clusters
- `POST /clusters`; `GET /clusters`; `GET /clusters/:id`.
- `POST /clusters/:id/projects` — association projet, contrôlée.
- `POST /clusters/:id/members` — contribution/adhésion.

### Dossiers sociaux
- `POST /social-cases` — signalement privé, cellule habilitée.
- `GET /social-cases` — liste strictement scoped.
- `GET /social-cases/:id` — accès mission autorisée.
- `POST /social-cases/:id/reviews` — revue et recommandation.
- `POST /social-cases/:id/decisions` — décision sociale centrale, double validation si politique le requiert.
- `POST /social-cases/:id/close` — clôture avec justificatifs.

### Experts
- `POST /experts/applications`; `GET /experts/directory` (profils approuvés seulement).
- `POST /expert-assignments`; `GET /expert-assignments/:id`.
- `POST /expert-assignments/:id/reports` — rapport mission.

### Dons
- `GET /campaigns/public` — campagnes publiées, anonymisation.
- `POST /donation-intents` — créer intention auprès du PSP (not_configured tant que partenaire absent).
- `GET /donations/me` — historique propre.
- `POST /webhooks/payment/:provider` — signature obligatoire, idempotence.

### Investissements
- `GET /investment-campaigns` — public uniquement si circuit autorisé.
- `POST /investment-subscriptions` — disabled/not_configured sans CIP/partenaire et validations.
- `GET /investment-subscriptions/me` — données propres.

### Documents, audit et admin
- `POST /documents/upload-intents`; `GET /documents/:id/download` (contrôle + URL courte).
- `GET /audit/events` — auditeur habilité, filtres contrôlés.
- `GET /admin/status` — état configuration, sans secrets.
- `POST /admin/feature-flags/:flag` — accès limité, audit, approbation si sensible.

## Codes HTTP
200 lecture/action; 201 création; 202 tâche différée; 400 validation; 401 non authentifié; 403 interdit; 404 ressource inexistante ou masquée; 409 conflit d'état/idempotence; 413 fichier trop grand; 422 règle métier; 429 rate limit; 503 intégration non configurée.

## Tests API exigés
- Réponse publique ne contient jamais champs de dossier social ou données personnelles.
- Un utilisateur ne peut lire/modifier un dossier hors portée.
- Une mosquée ne peut finaliser un financement ni déclencher paiement.
- Un admin technique ne peut approuver une allocation.
- Un webhook invalide ou dupliqué est rejeté/ignoré sans double comptabilisation.
- Les flux financiers non configurés retournent `503 not_configured`, pas une fausse réussite.
