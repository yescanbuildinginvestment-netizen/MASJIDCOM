# F6 — IMPLEMENTATION_STATUS.md — MASJIDCOM

**Version :** 0.1 — état au 26 novembre 2026  
**Nature du projet :** création from scratch ; aucun dépôt applicatif ni code source MASJIDCOM n’a été fourni à ce stade.

## États autorisés

`À auditer` · `À faire` · `En cours` · `Implémenté` · `Testé` · `Bloqué`

**Règle :** `Implémenté` ne signifie pas `Testé`. L’état `Testé` n’est attribué qu’après exécution réelle d’un test et conservation de son résultat.

| Tâche | État | Fichiers | Test réalisé | Résultat observé | Blocage |
|---|---|---|---|---|---|
| Analyse des sources métier (vidéo IBFTS, présentation MASJIDCOM, document Word) | Testé | Sources utilisateur ; F1 | Lecture du texte extrait et examen visuel des diapositives/images ; métadonnées vidéo vérifiées | Sources examinées. Audio de la vidéo non transcrit. Le document Word est une grille d’évaluation, pas un cahier des charges applicatif. | Les informations historiques de la présentation ne sont pas des statistiques actuelles. |
| Cahier des charges fonctionnel v0.1 | Testé | `F1_CAHIER_DES_CHARGES_FONCTIONNEL_MASJIDCOM_V0.1.docx` | Rendu DOCX en PNG et contrôle visuel de chaque page | 17 pages rendues et examinées ; les sauts de page, tableaux et encadrés ont été corrigés. | Validation du propriétaire et avis juridique requis. |
| Matrice rôles × modules | Testé | `F2_MATRICE_ROLES_MODULES_MASJIDCOM_V0.1.md` | Vérification de présence et lecture du fichier généré | Fichier présent et lisible. Aucune permission applicative n’est encore implémentée. | À traduire en politiques d’accès serveur lors de la Phase 3. |
| Cycles métier et critères de recette | Testé | `F3_CYCLES_METIER_ET_CRITERES_RECETTE_MASJIDCOM_V0.1.md` | Vérification de présence et lecture du fichier généré | Parcours et critères mesurables définis ; tests applicatifs non exécutés. | À automatiser en Phase 4. |
| Registre des décisions et points à valider | Testé | `F4_REGISTRE_DECISIONS_ET_POINTS_A_VALIDER_MASJIDCOM_V0.1.md` | Vérification de présence et lecture du fichier généré | Décisions D13 à D18 consignées ; les choix techniques et juridiques restent à valider. | Informations du propriétaire et partenaires nécessaires. |
| Registre réglementaire, confidentialité et sécurité | Testé | `F5_REGISTRE_REGLEMENTAIRE_SECURITE_MASJIDCOM_V0.1.md` | Vérification de présence et lecture du fichier généré | Principaux textes et conditions de mise en service consignés. | Avis juridique algérien et validation par banque/PSP/CIP/instance charaïque requis. |
| Audit d’un dépôt applicatif existant | Bloqué | Aucun dépôt source fourni | Aucune commande d’audit applicatif exécutée | Projet traité comme neuf ; aucun état de code antérieur ne peut être attesté. | Fournir un dépôt si un code existant doit être audité. |
| Architecture technique détaillée et arborescence cible | À faire | À définir en Phase 2 | Aucun test | Recommandations de stack présentes dans F1/F4 ; architecture non figée. | Valider hébergement, budget, localisation des données et responsabilités. |
| Socle backend (authentification, rôles, audit, API) | À faire | À créer | Aucun build ni test | Aucun code backend livré. | Attendre validation du cahier des charges et de la Phase 2. |
| Socle frontend (site public, espace sécurisé, back-office, FR/AR RTL) | À faire | À créer | Aucun build ni test | Aucun code frontend livré. | Attendre validation du cahier des charges et de la Phase 2. |
| Base de données et migrations | À faire | À créer | Aucune migration exécutée | Aucun schéma/migration de production livré. | Modèle final à établir à la Phase 2. |
| Intégration paiement et rapprochement | Bloqué | À créer après choix du partenaire | Aucun test sandbox ni transaction réelle | Aucun fournisseur n’est connecté ; aucun paiement réel n’est possible. | Choisir banque/PSP autorisé, contrat, API, comptes et parcours de remboursement. |
| Financement participatif en investissement | Bloqué | À créer après validation du statut et du partenaire | Aucun test de souscription | Fonction non activée et non configurée. | Déterminer le statut CIP/mandat, les contrats, la banque et les documents de conformité requis. |
| Vérification sociale et anonymisation des bénéficiaires | À faire | À créer | Aucun test de permissions | Politique fonctionnelle décrite ; aucun dossier réel ne doit être importé. | Valider politique sociale, base légale, conservation et responsables. |
| Réseau experts et clusters | À faire | À créer | Aucun test de workflow | Modèle fonctionnel décrit ; annuaire et affectation non développés. | Définir justificatifs professionnels et processus de sélection. |
| Build backend | À faire | `backend/` non créé | `cd backend && npm run build` — non exécuté | Sans objet : aucun backend livré. | Phase 3. |
| Build frontend | À faire | `frontend/` non créé | `cd frontend && npm run build` — non exécuté | Sans objet : aucun frontend livré. | Phase 3. |
| Tests unitaires | À faire | Tests à créer | `npm test` — non exécuté | Aucun résultat disponible. | Code et suite de tests absents. |
| Tests d’intégration | À faire | Tests à créer | `npm run test:integration` — non exécuté | Aucun résultat disponible. | API, base et partenaires absents. |
| Tests E2E Playwright | À faire | Scénarios à créer | `npx playwright test` — non exécuté | Aucun résultat disponible. | Frontend/backend absents. |
| Tests sécurité OWASP | À faire | Plan dans F5 | Aucun scan ni test d’intrusion exécuté | Aucun résultat de sécurité applicative disponible. | Application et environnement de test absents. |
| Tests de charge et performance | À faire | Scénarios à définir | Aucun test de charge exécuté | Aucun p95/RPS mesuré. | Environnement et parcours réels absents. |
| Documentation finale d’exploitation et déploiement | À faire | `README.md`, `docs/`, guides à finaliser | Contrôle documentaire non exécuté | F1 à F5 constituent le cadrage, pas la documentation d’exploitation complète. | À produire après l’architecture et le code. |
| Déploiement et formation | Bloqué | À préparer | Aucun déploiement ni exercice de restauration | Aucun service hébergé, compte ou sauvegarde créé. | Validation du périmètre, fournisseurs, contrats, budget et accès du propriétaire. |

## Synthèse honnête

- **Cadrage :** rédigé en version 0.1 et soumis à validation.
- **Code applicatif :** non commencé.
- **Builds backend/frontend :** non exécutés.
- **Tests unitaires, intégration, E2E, sécurité et charge :** non exécutés.
- **Paiements, CIP et partenaires :** non connectés (`not_configured`).
- **Production :** non autorisée à ce stade.

## Prochaine mise à jour

Mettre à jour ce registre à chaque lot livré. Ne passer une ligne à `Testé` qu’avec la commande ou le scénario exact, le résultat observé, et la limite éventuelle.
