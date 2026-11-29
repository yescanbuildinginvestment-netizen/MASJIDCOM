# MASJIDCOM — Sécurité et conditions préalables à la production

## Contrôles présents dans le MVP

- Hachage des mots de passe avec scrypt et sel aléatoire.
- Sessions aléatoires dont le condensat est stocké en base, cookie HttpOnly et SameSite Strict.
- Jeton anti-CSRF sur les opérations de modification.
- Contrôle d'accès par rôle côté serveur, avec refus par défaut sur les modules restreints.
- Limitation simple des tentatives de connexion par adresse IP.
- Validation de base des entrées et limite de taille JSON.
- En-têtes de sécurité pour les fichiers statiques.
- Dossiers sociaux non accessibles aux rôles donateur/investisseur/expert ; affichage central masqué pour les identifiants familiaux.
- Journalisation des connexions, recommandations, décisions et opérations importantes.
- Blocage du parcours investissement par défaut.
- Aucun connecteur de paiement, compte bancaire ou décaissement.

## À réaliser avant toute mise en production

1. Faire valider le statut de l'opérateur et les activités prévues selon le droit algérien applicable ; obtenir les avis juridiques et autorisations requis pour collecte, Zakat, finance participative, investissement et données personnelles.
2. Confirmer un partenaire financier habilité et le cadre de séparation, garde, rapprochement, remboursement et audit des fonds. Ne pas gérer des fonds de tiers directement sans fondement et autorisation confirmés.
3. Réaliser une analyse d'impact sur la vie privée et des données ; définir les finalités, bases juridiques, consentements, durées, droits d'accès, rectification, effacement, archivage et transferts hors du pays.
4. Définir un modèle de menace, réaliser une revue de code, tests d'intrusion, audit de dépendances et validation indépendante des rôles.
5. Mettre en place MFA, politique de mot de passe, récupération sécurisée, SSO éventuel, contrôle des sessions, journaux inviolables et alertes de sécurité.
6. Migrer vers une base de production supportée et gérée (PostgreSQL recommandé dans le schéma cible), chiffrement au repos et en transit, sauvegardes, restauration testée, PRA/PCA et supervision.
7. Mettre en place stockage privé des documents, antivirus, contrôle de téléchargement, liens à durée limitée, chiffrement, quotas et traces d'accès.
8. Mettre en place vérification des organisations, conflits d'intérêts, KYC/AML/CTF si applicables, contrôle des bénéficiaires, vérification des prestataires et revue humaine documentée.
9. Formaliser les délégations, double validation, seuils, séparation des tâches, traitement des plaintes, recours, incidents, signalements de fraude et mécanismes anti-doublon.
10. Encadrer la protection des personnes vulnérables et des mineurs, et proscrire toute exposition publique de leur identité ou adresse.
11. Prévoir accessibilité, localisation FR/AR et interface RTL complète, formation des équipes locales et support opérationnel.
12. Procéder à une recette métier par rôle, scénarios de bout en bout, charge, sécurité, sauvegarde et restauration avant ouverture.

## Réserves importantes

Ce document n'est pas une certification juridique ou de sécurité. Le prototype ne doit pas héberger des dossiers réels, ni être ouvert sur Internet, ni prendre en charge des paiements réels. La variable `ENABLE_INVESTMENT_WORKFLOW` est un interrupteur technique pour un formulaire indicatif de test, pas une autorisation réglementaire ou une validation financière.
