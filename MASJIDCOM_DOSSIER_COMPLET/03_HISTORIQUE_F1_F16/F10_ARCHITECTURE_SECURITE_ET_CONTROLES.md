# F10 — Architecture de sécurité et contrôles MASJIDCOM
Version 0.2 — 27 novembre 2026

## 1. Menaces prioritaires
Fraude de bénéficiaire ou projet; faux documents; détournement de fonds; compromission d'un compte staff; abus d'accès local; fuite d'identité d'une personne vulnérable; conflit d'intérêts; webhook falsifié; téléchargement de fichier malveillant; export abusif; erreur de configuration; indisponibilité ou perte de données.

## 2. Contrôles obligatoires
- Authentification robuste; MFA pour personnel, commissions, conformité, administrateurs et comptes sensibles.
- RBAC et autorisations contextuelles (organisation/territoire/projet/mission), deny-by-default.
- Vérification d'accès côté backend sur chaque endpoint et ressource, tests négatifs automatisés.
- Limitation de débit et protection brute-force; CAPTCHA/anti-abus à appliquer selon risque.
- Sessions sécurisées, cookies Secure/HttpOnly/SameSite ou tokens avec rotation et expiration maîtrisées.
- Validation Zod des entrées; requêtes paramétrées; pas d'eval; CSP, HSTS, X-Content-Type-Options, frame protections.
- CORS allowlist; secrets via gestionnaire; jamais de secrets dans Git, logs ou frontend.
- Documents privés; whitelist de types, limite de taille, détection MIME, antivirus/quarantaine; URL signées de courte durée.
- Encryption en transit TLS; chiffrement au repos fourni par infrastructure; champs particulièrement sensibles chiffrés applicativement si requis.
- Journal audit append-only, accès restreint, export sécurisé, alertes sur anomalies.
- Sauvegardes chiffrées; tests de restauration périodiques; objectifs RPO/RTO définis avant production.
- Webhooks signés, vérification signature, idempotence, protection replay et traitement asynchrone.
- Séparation des tâches: demandeur ≠ approbateur ≠ exécutant; double approbation selon seuil et politique.
- Conflit d'intérêts déclaré, récusation obligatoire, historique.
- Aucun transfert de fonds sans partenaire habilité et campagne/dossier validé.

## 3. Confidentialité des dossiers sociaux
- Identité et preuves séparées des données de décision.
- Données minimales nécessaires; accès par mission; traces des consultations.
- Données publiques anonymisées et revues par un responsable habilité.
- Pas de publication de noms, photos, adresse précise, école, documents d'identité ou données de santé.
- Processus de consentement ou base légale, rétention et exercice des droits à établir.
- Protection renforcée des mineurs; aucun profilage automatisé qui décide seul de l'aide.

## 4. Séparation financière
- Circuit don et circuit investissement séparés par type, campagne, contrat, comptes partenaires, ledger et reporting.
- Chaque campagne/projet conserve ses propres références financières.
- Les fonds ne sont pas transférables d'un projet à un autre sans procédure légale, autorisation et nouvelle traçabilité.
- MASJIDCOM n'affiche un paiement `confirmed` que sur retour vérifié du partenaire; jamais sur simple clic.
- Fonction financière désactivée tant que partenaires, contrats et exigences réglementaires ne sont pas configurés.

## 5. Contrôle de la commission
Workflow de décision à plusieurs étapes: dossier complet → contrôle identité/éligibilité → revue technique/sociale → conformité → décision motivée → approbation indépendante → exécution par partenaire → rapprochement → justificatifs → contrôle post-opération.

Les seuils d'approbation et la composition des commissions restent à définir dans une politique signée. L'application doit empêcher le même utilisateur de cumuler les étapes incompatibles.

## 6. Checklist OWASP à tester
A01 contrôle d'accès; A02 cryptographie; A03 injection; A04 conception sécurisée; A05 configuration; A06 composants; A07 authentification; A08 intégrité; A09 logs/alertes; A10 SSRF. Tests spécifiques sur IDOR, escalade de privilèges, fichiers, exports, webhook, secrets et endpoints de paiement.

## 7. Statut
Spécification écrite; aucun contrôle de code ou test de pénétration exécuté. Toute certification ou conformité ne peut être revendiquée avant audit et preuves.
