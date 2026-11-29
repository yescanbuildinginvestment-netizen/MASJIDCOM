# F2 — Matrice des exigences, modules et rôles MASJIDCOM

**Version :** 0.1 — cadrage pour validation  
**Date :** 26 novembre 2026  
**Statut :** spécification, aucun développement livré.

## Rôles et périmètres

| Rôle | Portée | Actions permises | Actions interdites |
|---|---|---|---|
| Visiteur | Public | Voir projets, programmes et informations approuvées | Voir dossiers privés |
| Donateur | Ses propres contributions | Contribuer via un partenaire connecté, recevoir reçu et rapports agrégés | Contacter les familles, voir leur identité |
| Investisseur | Ses propres souscriptions | Lire documents de risques, souscrire si le circuit est activé | Souscrire si CIP/partenaire/produit non configuré |
| Porteur | Ses projets et équipes | Créer, corriger, fournir pièces, jalons, rapports | S’auto-approuver, confirmer paiement |
| Contributeur de cluster | Sous-projets affectés | Livrer compétence, matériel, temps ou prestation | Voir données hors mission |
| Mosquée / cellule locale | Son organisation et territoire | Signaler, vérifier localement, orienter, recommander, suivre | Décider financement final, collecter ou distribuer fonds, divulguer identité des bénéficiaires |
| Expert / consultant | Missions affectées | Consulter les pièces nécessaires, déposer rapport | Consulter tous les dossiers ou autoriser paiements |
| Commission sociale | Dossiers sociaux affectés | Vérifier, décider et motiver les aides | Effectuer la transaction bancaire seule |
| Commission technique/économique | Projets affectés | Étudier viabilité, budget, risques et impact | Décider et exécuter seule le paiement |
| Conformité | Alertes / dossiers autorisés | KYC/KYB selon règles, analyse d’alertes et escalade | Effacer historique |
| Comité charaïque | Produits/mécanismes | Émettre validation/avis écrit relevant de son mandat | Remplacer l’autorité réglementaire |
| Banque / PSP | Contrat/API | Traiter paiements autorisés et retours | Accéder aux dossiers sociaux sans nécessité |
| Auditeur | Lecture seule | Contrôler et exporter éléments autorisés | Modifier ou approuver |
| Administrateur technique | Configuration technique | Gérer comptes techniques, disponibilité et paramètres | Approuver allocation ou paiement |
| Délégué données | Registres et droits | Conseiller, contrôler traitement et incidents | Administration financière |

## Matrice modules × rôles

Légende : **C** créer/soumettre ; **L** lecture ; **V** vérifier/évaluer ; **A** approuver dans son mandat ; **X** exécuter par partenaire autorisé ; **—** aucun accès. Les droits restent toujours limités à l’organisation, au territoire, au projet et à la mission attribués.

| Module | Visiteur | Donateur | Investisseur | Porteur | Mosquée/cellule | Expert | Commission centrale | Banque/PSP | Audit | Admin technique |
|---|---|---|---|---|---|---|---|---|---|---|
| M01 Comptes | C | C/L | C/L | C/L | C/L | C/L | V/A | L limité | L | Admin technique |
| M02 Projets | L public | L public | L public | C/L | V local | V affecté | V/A | — | L | — |
| M03 Clusters | L public | L public | L public | C/L | L local | C/L affecté | V/A | — | L | — |
| M04 Cellules locales | — | — | — | L limité | C/L/V | — | V/A habilitation | — | L | Admin technique |
| M05 Aide sociale | — | — | — | — | C/V local | L mission si nécessaire | V/A allocation | X si mandat | L auditeur autorisé | — |
| M06 Experts | L public limité | — | — | L recherche | Recommander | C/L mission | V/A affectation | — | L | Admin technique profil |
| M07 Commissions | — | — | — | L décision | L statut minimal | L mission | V/A | — | L | — |
| M08 Site public | L | L | L | L | L | L | A publication | — | L | Admin technique |
| M09 Dons | — | C | — | L suivi | L agrégé | — | A règles | X | L contrôle | — |
| M10 Investissement | — | — | C si autorisé | L | — | V technique | A selon mandat | X | L contrôle | — |
| M11 Paiements | — | L ses reçus | L ses opérations | L ses projets | — | A demande | X traitement | L contrôle | — | — |
| M12 Jalons/impact | L public approuvé | L agrégé | L rapport | C/L | V local | V technique | A validation | X paiements | L | — |
| M13 Conformité/audit | — | L ses droits | L ses droits | L ses alertes | L limité | L mission | A contrôle | L/A audit | L | Admin technique technique |
| M14 Notifications | L | L | L | L | L | L | L | callbacks | L | — |
| M15 Dashboards/langues | L public | L personnel | L personnel | L personnel | L local | L mission | L central | L intégration | L | L technique |

## Principes d’autorisation

1. Toute autorisation est contrôlée au serveur ; cacher un bouton ne constitue pas un contrôle d’accès.
2. Aucune cellule locale ne peut approuver le financement final ou le décaissement.
3. Les donateurs n’obtiennent pas d’accès aux identités ou coordonnées des personnes aidées.
4. Un expert n’accède qu’aux données strictement nécessaires à la mission.
5. L’administrateur technique ne dispose pas de permissions financières par défaut.
6. Toute action sensible est journalisée avec acteur, motif, objet, date, résultat et référence.
7. Les rôles centralisés, délégations, récusations et suppléances sont administrables et historisés.
