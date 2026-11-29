# F8 — Registre des décisions techniques MASJIDCOM
Version 0.2 — 27 novembre 2026

| ID | Décision proposée | Alternative écartée | Motif | Statut |
|---|---|---|---|
| T01 | Monolithe modulaire | Microservices | Complexité d'exploitation injustifiée en V1 |
| T02 | PostgreSQL | NoSQL principal | Transactions, relations, audit, contraintes |
| T03 | TypeScript frontend/backend | Langages séparés | Typage partagé et maintenance |
| T04 | REST + OpenAPI | GraphQL | Parcours simples, audit et documentation |
| T05 | Fastify | Framework backend non fixé | API légère, validation et plugins |
| T06 | React + Vite | SSR complexe | App authentifiée et responsive; SEO public évalué séparément |
| T07 | Docker | Déploiement dépendant fournisseur | Portabilité |
| T08 | RBAC + portée contextuelle | RBAC seul | Contrôles par organisation, territoire, projet et mission |
| T09 | Audit append-only | Logs applicatifs modifiables | Traçabilité des actions sensibles |
| T10 | Stockage objet privé abstrait | Fichiers sur disque public | Confidentialité, liens signés et portabilité |
| T11 | Adaptateur PSP/CIP | Encaissement interne | Pas de détention ou traitement non autorisé de fonds |
| T12 | Données de test synthétiques | Données réelles | Protection des personnes |
| T13 | FR + AR RTL V1 | FR seul | Utilisateurs algériens; besoin multilingue |
| T14 | MFA staff/sensible | MFA facultatif | Réduction du risque de compromission |
| T15 | Feature flags pour circuits financiers | Activation globale | Éviter flux réglementés non configurés |

## Paramètres à décider avant développement du socle
- Fournisseur d'identité : Firebase Auth/OIDC ou auth backend dédiée.
- Hébergement backend, PostgreSQL, stockage et régions de données.
- Prestataire d'email/SMS.
- Prestataire de paiement/banque et éventuel CIP partenaire.
- Politique de conservation des données et processus de droits des personnes.
- Nom de domaine et stratégie de déploiement.

Ces décisions peuvent être différées sans bloquer le prototype de socle local, à condition d'utiliser des interfaces/adaptateurs.
