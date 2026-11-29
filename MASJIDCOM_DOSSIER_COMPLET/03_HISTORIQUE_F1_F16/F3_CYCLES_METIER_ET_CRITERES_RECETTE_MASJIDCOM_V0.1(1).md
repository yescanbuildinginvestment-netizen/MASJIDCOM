# F3 — Cycles métier et critères de recette MASJIDCOM

**Version :** 0.1 — cadrage pour validation  
**Statut :** exigences à implémenter et tester.

## Parcours 1 — Projet économique

1. Le porteur vérifie son compte et son organisation.
2. Il crée un projet : secteur, thème, objectifs, bénéficiaires, équipe, budget, étapes, risques, besoins experts et mode de financement envisagé.
3. Il soumet ; le dossier passe à `SUBMITTED`.
4. Contrôle de complétude ; si pièces manquantes : `INCOMPLETE` et retour motivé.
5. Vérification locale éventuelle, limitée au territoire ; `LOCAL_VERIFICATION`.
6. Affectation d’experts vérifiés, déclaration des conflits, étude de faisabilité et rapport ; `EXPERT_REVIEW`.
7. Vérification conformité et règles produit ; `COMPLIANCE_REVIEW`.
8. Commission centrale : `APPROVED`, `RETURNED_FOR_CHANGES`, `ON_HOLD` ou `REJECTED`.
9. Publication après contrôle du contenu public, des documents et de l’intégration du circuit correspondant ; `PUBLISHED`.
10. Collecte, clôture, remboursement ou déblocage selon produit et conditions autorisées.
11. Suivi des jalons, dépenses justifiées, rapports et audit ; `IN_EXECUTION`, `COMPLETED`, `CLOSED`.

## Parcours 2 — Dossier social confidentiel

1. La mosquée/cellule habilitée crée un dossier interne avec identifiant MASJIDCOM.
2. Les justificatifs sont déposés en espace privé ; un contrôle de complétude est exécuté.
3. La cellule effectue uniquement les vérifications de proximité qui lui sont permises.
4. Le dossier est transmis à la commission sociale centrale.
5. La commission vérifie éligibilité, besoin, doublons, urgence, justificatifs, risques et conflits d’intérêts.
6. Décision motivée : aide approuvée, complément demandé, liste d’attente ou refus.
7. Le dossier est rattaché à un programme de financement anonymisé ; aucun donateur ne reçoit de coordonnées.
8. Le partenaire financier autorisé exécute le règlement selon le circuit approuvé.
9. La cellule/commission suit les preuves de réalisation et clôture le dossier.

États proposés : `DRAFT`, `SUBMITTED`, `LOCAL_CHECK`, `CENTRAL_REVIEW`, `MORE_INFORMATION`, `APPROVED`, `WAITLISTED`, `REJECTED`, `SUPPORT_IN_PROGRESS`, `FOLLOW_UP`, `CLOSED`, `ARCHIVED`.

## Parcours 3 — Don

1. Le donateur consulte un programme approuvé et ses conditions.
2. Il saisit un montant et choisit, le cas échéant, la qualification du don proposée et validée (Zakat/Sadaqa/autre).
3. Le système crée une session de paiement auprès du partenaire configuré.
4. Le partenaire retourne une confirmation serveur authentifiée.
5. Le système traite le webhook de façon idempotente, inscrit le mouvement et rapproche la référence.
6. Le reçu n’est émis qu’après confirmation réelle.
7. Le donateur consulte uniquement ses opérations et les rapports agrégés autorisés.

États : `INITIATED`, `PENDING_PROVIDER`, `CONFIRMED`, `FAILED`, `CANCELLED`, `REFUND_PENDING`, `REFUNDED`, `DISPUTED`, `RECONCILED`.

## Parcours 4 — Investisseur

1. L’accès est masqué ou désactivé si le statut CIP/mandat, le partenaire, le produit ou la documentation ne sont pas configurés.
2. L’investisseur consulte le document d’information, les risques, les frais, les caractéristiques des titres/produits, les montants et les modalités.
3. Vérifications d’identité et d’éligibilité requises ; profilage/adéquation lorsque requis par le cadre retenu.
4. Acceptation des documents et souscription via un partenaire autorisé.
5. Rapprochement, clôture, remboursement ou suivi selon les règles applicables.
6. Rapports participants et projets exportables aux échéances requises.

## Parcours 5 — Expert et cluster

1. Profil expert soumis, pièces vérifiées et état activé.
2. Déclaration d’éventuels conflits et confirmation de disponibilité.
3. Commission affecte une mission, un lot et des permissions temporaires.
4. L’expert consulte uniquement les pièces nécessaires.
5. Rapport, livrable et preuve de réception sont déposés.
6. La commission valide le livrable et l’évaluation est consignée.

## Critères de recette obligatoires

| ID | Scénario | Résultat mesurable / preuve attendue |
|---|---|---|
| CR-01 | Projet non validé appelé depuis API publique | Aucun brouillon/incomplet/rejeté n’est renvoyé.
| CR-02 | Dossier social appelé par visiteur ou donateur | Aucune identité, coordonnée, pièce ou information privée ne sort.
| CR-03 | Cellule A consulte territoire/dossier de cellule B | HTTP 403 et événement d’accès refusé journalisé.
| CR-04 | Cellule locale tente d’autoriser un financement | HTTP 403 ; état financier inchangé.
| CR-05 | Paiement soumis à double approbation avec un seul visa | Ordre impossible à libérer.
| CR-06 | Banque/PSP non configuré | Interface « non connecté » ; API 503 `not_configured`, aucune fausse transaction.
| CR-07 | Webhook identique reçu deux fois | Une seule contribution et une seule écriture financière.
| CR-08 | Signature de webhook erronée | Rejet sans confirmation, alerte journalisée.
| CR-09 | Transfert projet A vers projet B ou don vers investissement | Refus serveur ; aucune écriture de transfert.
| CR-10 | Souscription investissement sans statut CIP/mandat et produit validés | Souscription bloquée et 503 `not_configured`.
| CR-11 | Document d’information incomplet | Publication et souscription bloquées.
| CR-12 | Expert non vérifié ou sans mission ouvre une pièce privée | HTTP 403.
| CR-13 | Expert/membre en conflit approuve son dossier | Récusation obligatoire et approbation impossible.
| CR-14 | Admin ordinaire tente supprimer un événement audit | Opération refusée ; historique intact.
| CR-15 | Fichier MIME incohérent ou trop volumineux | Rejet serveur en quarantaine, aucun accès public.
| CR-16 | Changement de coordonnées bancaires d’un bénéficiaire | Suspension des ordres en attente et revalidation à deux personnes.
| CR-17 | Export réglementaire CIP semestriel | Les champs projet/participant attendus sont présents et contrôlés.
| CR-18 | Page arabe | RTL correct, montants, dates, formulaires et identifiants lisibles.
| CR-19 | Demande de décaissement sans facture/preuve/autorisation | Impossible de créer l’ordre de paiement final.
| CR-20 | Restauration de sauvegarde | Données et contrôles d’intégrité des comptes, projets, fonds et journaux validés.

## Tests à exécuter pendant la Phase 4

- Backend : `cd backend && npm run build`
- Frontend : `cd frontend && npm run build`
- Unitaires : `npm test`
- Intégration : `npm run test:integration`
- E2E : `npx playwright test`
- Sécurité : `npm audit`, Semgrep/Snyk si configurés, tests négatifs OWASP et tests d’upload.
- Charge : scénario et nombre de RPS explicitement consignés, avec p95 mesuré.

**Aucun de ces tests n’a été exécuté : aucun code applicatif n’a encore été livré.** La Phase 4 consignera les résultats uniquement après exécution réelle.
