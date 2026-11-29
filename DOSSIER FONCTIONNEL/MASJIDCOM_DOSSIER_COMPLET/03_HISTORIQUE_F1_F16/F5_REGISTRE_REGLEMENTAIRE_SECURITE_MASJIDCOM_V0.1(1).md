# F5 — Registre réglementaire, confidentialité et sécurité MASJIDCOM

**Version :** 0.1 — cadrage pour validation  
**Juridiction cible :** Algérie  
**État :** analyse de conception ; avis juridique local requis.

## 1. Références consultées

| Texte / source officielle | Éléments pertinents pour MASJIDCOM |
|---|---|
| Règlement COSOB n° 23-01 du 12 avril 2023 relatif aux CIP | Agrément, conditions d’exercice, traçabilité, conflits d’intérêts, prévention LBC-FT, contrôle interne, assurance professionnelle, certificat charaïque pour plateforme exclusivement islamique, compte dédié par projet d’investissement et rôle de la banque désignée.
| Instruction COSOB n° 23-02 du 7 novembre 2023 | Diligences de sélection : viabilité du projet, compétences/probité du porteur et cohérence des informations.
| Instruction COSOB n° 23-03 du 7 novembre 2023 | Document d’information d’un projet d’investissement : identité du CIP, caractéristiques des titres, profil du porteur, étude technico-économique, montant/étapes, participants, minimum/maximum, frais, secteur, indicateurs, risques, litiges et signatures.
| Instruction COSOB n° 26-01 du 25 février 2026 | États financiers annuels dans les six mois après clôture ; liste des projets et états participants semestriels dans les trois mois après semestre ; détail des projets et participants.
| Règlement Banque d’Algérie n° 25-02 du 14 avril 2025 relatif aux PSP | Agrément PSP, interdiction d’exercer comme PSP sans autorisation, hébergement en Algérie de la plateforme de paiement et de ses redondances, ségrégation/protection des fonds, continuité, sécurité, réclamations et gouvernance.
| Loi n° 18-07 modifiée par loi n° 25-11 du 24 juillet 2025 | Délégué à la protection des données, registre des traitements, carnet automatisé des opérations sur les données et dispositions relatives aux transferts vers l’étranger.

## 2. Implications de conception

### 2.1 Investissement participatif

- Ne pas activer la souscription avant de confirmer si le modèle relève de l’activité CIP et si MASJIDCOM doit être agréé ou opérer dans le cadre d’un mandat/partenariat autorisé.
- Prévoir les pièces de diligence et le dossier d’information par projet.
 - Prévoir compte dédié par projet d’investissement lorsque le régime CIP s’applique.
- Implémenter la règle de clôture/remboursement prévue par l’article 27 du règlement 23-01 : si le seuil de collecte requis n’est pas atteint, prévoir le remboursement dans le délai réglementaire ; toute règle de seuil minimal alternatif ne peut être utilisée que si elle est valablement prévue dans le document d’information et respecte le plancher réglementaire. Paramétrage final à faire valider par le conseil juridique et le CIP/partenaire compétent.
- Verrouiller les mouvements inter-projets et tout usage des fonds non conforme à leur affectation.
- Générer les exports de reporting COSOB prévus par l’instruction 26-01.
- Si le régime de plateforme exclusivement islamique s’applique, traiter le certificat de conformité charaïque préalable comme condition d’activation.
- Ne pas promettre rendement, liquidité ou protection du capital.

### 2.2 Paiements

- MASJIDCOM ne se présente pas comme PSP sans agrément approprié.
- Les paiements sont exécutés par une banque ou un PSP autorisé sous contrat.
- Le partenaire doit fournir le statut serveur, les références de transaction, les remboursements, les rejets et les fichiers de rapprochement.
- Le prestataire de paiement reste responsable des services qu’il fournit dans le cadre de son agrément ; le contrat répartit les responsabilités de support et d’incident.
- Aucune carte bancaire ni donnée d’authentification de paiement ne doit être stockée par MASJIDCOM si le partenaire peut la gérer.

### 2.3 Dons et aide sociale

- La qualification juridique et charaïque des dons, de la Zakat, des fonds affectés et de leur conservation doit être confirmée avec les autorités, conseils et partenaires compétents.
- Les personnes aidées sont traitées dans un dossier confidentiel ; les donateurs ne reçoivent pas leur nom, adresse, téléphone, pièces ni informations sensibles.
- Les dons sont proposés via des programmes/campagnes anonymisés ; l’allocation à un dossier individuel est décidée dans le processus central et exécutée par un partenaire selon la convention applicable.
- Les mosquées et cellules ne collectent ni ne redistribuent l’argent en dehors d’un dispositif autorisé et documenté.

### 2.4 Données personnelles

- Identifier le responsable du traitement, sous-traitants, finalités, bases juridiques, destinataires, durées et mesures de sécurité.
- Désigner le délégué à la protection des données lorsqu’il est requis et renseigner ses coordonnées auprès de l’autorité compétente conformément au texte applicable.
- Tenir le registre des traitements et le carnet automatisé des opérations.
- Évaluer la localisation des bases, pièces, sauvegardes, journaux, support et services cloud.
- Toute circulation internationale de données doit être examinée au regard des dispositions applicables et des autorisations/garanties requises ; l’usage d’un fournisseur international n’est pas validé automatiquement.

## 3. Modèle de menace initial

| Menace | Mesure de prévention/détection | Réponse attendue |
|---|---|---|
| Faux dossier social | Vérification locale, contrôles de doublons, pièces et revue centrale | Mise en attente, enquête, décision motivée |
| Détournement d’aide | Programme anonymisé, ordre au partenaire, preuve d’usage, audit | Suspension, rapprochement et investigation |
| Faux porteur/projet | Vérification entreprise, bénéficiaire effectif si applicable, due diligence | Refus ou suspension et alerte conformité |
| Expert complice | Vérification de qualifications, conflit déclaré, affectation et contre-expertise | Récusation, suspension et audit |
| Vol de compte | MFA, rate limit, détection connexion, récupération sécurisée | Verrouillage, révocation des sessions et enquête |
| Admin malveillant | Séparation des rôles, accès privilégié temporaire, journal append-only | Révocation, investigation et conservation des preuves |
| Faux paiement | Webhook signé, secret rotatif, idempotence et rapprochement partenaire | Refus, alerte et non-confirmation |
| Détournement inter-projet | Ledger par circuit/projet, contraintes DB et règles serveur | Refus transactionnel et alerte |
| Fuite de dossier social | Stockage privé, scopes, liens courts, chiffrement, audit accès | Coupure d’accès, réponse incident et notifications requises |
| Pièce malveillante | Quarantaine, MIME réel, antivirus, limites de taille | Suppression sécurisée et alerte |
| Partenaire compromis | Gestion clés, allowlist, signature, tests et clauses contractuelles | Désactivation intégration, suspension paiements |
| Ransomware/perte | Sauvegardes chiffrées séparées, restauration testée, plan continuité | Reprise contrôlée et audit intégrité |

## 4. Checklist OWASP adaptée

- [ ] A01 Contrôle d’accès défaillant : tests négatifs par rôle, territoire, projet, organisation et dossier social.
- [ ] A02 Défaillances cryptographiques : TLS, chiffrement au repos, Argon2id, secrets hors dépôt, rotation.
- [ ] A03 Injection : requêtes paramétrées, validation schémas, encodage sortie, absence de `eval`.
- [ ] A04 Conception non sécurisée : threat model, séparation des fonds, workflow à double approbation.
- [ ] A05 Mauvaise configuration : headers, CORS strict, cookies sécurisés, secrets, environnements séparés.
- [ ] A06 Composants vulnérables : dépendances suivies, `npm audit`, SCA et correctifs.
- [ ] A07 Authentification défaillante : MFA rôles sensibles, rate limit, sessions et récupération sécurisés.
- [ ] A08 Intégrité des données : webhook signé, idempotence, validation, journal append-only.
- [ ] A09 Journalisation/surveillance défaillantes : événement d’audit, horodatage, alerte et conservation.
- [ ] A10 SSRF : sortie réseau contrôlée, whitelist, blocage plages internes et métadonnées cloud.

## 5. Conditions de feu vert avant production financière

1. Avis écrit du conseil juridique sur l’entité, les circuits et les qualifications de produits.
2. Statut CIP/partenaire autorisé et documents contractuels confirmés.
3. Partenaire banque/PSP autorisé, API, compte dédié/structures de fonds et rapprochement testés.
4. Avis/certificat charaïque requis obtenu et catalogue produit validé.
5. DPO, registres de traitements, analyse d’impact, contrats sous-traitants et règles de transfert vérifiés.
6. Procédures de gouvernance, délégation, double validation, fraude, réclamation et incident approuvées.
7. Tests end-to-end paiement/refund/settlement, sécurité, charge et restauration réussis.
8. Audit indépendant des permissions, de la séparation des fonds et des journaux.

## 6. Liens officiels

- COSOB, page règlements et instructions : https://cosob.dz/reglementations/reglements-et-instructions/
- COSOB, règlement 23-01 : https://cosob.dz/wp-content/uploads/2024/05/Reglement-COSOB-n%C2%B023-01-du-12-avril-2023CIP.pdf
- COSOB, instruction 23-02 : https://cosob.dz/wp-content/uploads/2024/05/Instruction-23-02.pdf
- COSOB, instruction 23-03 : https://cosob.dz/wp-content/uploads/2024/05/Instruction-23-03.pdf
- COSOB, instruction 26-01 : https://cosob.dz/wp-content/uploads/2026/03/Instruction-COSOB-n%C2%B0-26-01-du-25-Fevrier-2026-fixant-la-periodicite-de-transsmission-des-documents-et-informations-par-les-CIP.pdf
- Banque d’Algérie / Journal officiel, règlement 25-02 : https://www.joradp.dz/FTP/jo-francais/2025/F2025028.pdf
- Loi 25-11 du 24 juillet 2025 : https://droit.mjustice.gov.dz/sites/default/files/loi_25-11-fr.pdf

**Limite :** ce registre est une base de conception et de questions à soumettre à un avocat algérien, à la banque/PSP partenaire et aux autorités/instances compétentes. Il ne constitue pas un avis juridique ou un agrément.
