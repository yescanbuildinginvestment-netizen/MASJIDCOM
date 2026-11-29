# MASJIDCOM — Plateforme unifiée

**Version : 1.0.1 — Correctif de démarrage SQLite pour Node.js 22.12**

MASJIDCOM est une plateforme web de coordination territoriale, sociale et économique. Ce dépôt réunit le socle technique et les modules métier dans une seule application : portail web, API, base de données locale, gestion des rôles, projets, clusters, accompagnement, dossiers sociaux confidentiels, campagnes, décisions centrales, rapports et audit.

> **Attention :** cette version est un MVP exécutable et testable, pas encore un service de production certifié. Les paiements, virements, décaissements et souscriptions d’investissement réels ne sont pas intégrés. Les intentions de dons et manifestations d’intérêt sont des enregistrements non transactionnels.

## 1. Démarrage simple

Prérequis : **Node.js 22.5 ou supérieur**. Aucun `npm install` n'est nécessaire : la version locale utilise uniquement les modules intégrés à Node.js et SQLite.

1. Décompresser le ZIP dans un dossier sur l'ordinateur.
2. Ouvrir un terminal dans le dossier `MASJIDCOM_UNIFIE`.
3. Copier `.env.example` vers `.env` (facultatif pour démarrer).
4. Lancer `npm start`. La commande active automatiquement le module SQLite expérimental nécessaire sous Node.js 22.12 et versions antérieures à 22.13.
5. Ouvrir `http://127.0.0.1:4170` dans le navigateur.

Le runtime utilise `node:sqlite`. Sous Node.js 22.5 à 22.12, il faut activer ce module avec `--experimental-sqlite` : les commandes `npm start`, `npm run dev` et `npm test` ainsi que le lanceur Windows le font automatiquement. À partir de Node.js 22.13, SQLite est activé par défaut. Un avertissement expérimental peut s’afficher dans le terminal sans empêcher le démarrage. Le correctif a été vérifié avec Node.js 22.16.0 ; la cause du message reçu est confirmée par la documentation officielle de Node.js 22.12.0.

La première ouverture crée automatiquement `data/masjidcom.sqlite` et des données fictives de démonstration. Le serveur lit automatiquement le fichier `.env` s'il existe. **Ne pas supprimer ou partager cette base si elle contient ensuite des données réelles.**

Sous Windows, vous pouvez aussi lancer `DEMARRER_MASJIDCOM.bat` par double-clic.

Commandes disponibles :

```bash
npm start       # démarrer la plateforme
npm run dev     # redémarrage automatique lors d'une modification du serveur
npm test        # tests fonctionnels et contrôles des droits
npm run check   # vérification syntaxique des principaux fichiers
```

## 2. Comptes de démonstration

Les mots de passe initiaux sont volontairement distincts selon le rôle :

| Rôle | E-mail | Mot de passe initial |
|---|---|---|
| Administration | admin@masjidcom.local | AdminDemo!2026 |
| Cellule locale | cellule@masjidcom.local | CelluleDemo!2026 |
| Commission centrale — membre 1 | commission@masjidcom.local | CommissionDemo!2026 |
| Commission centrale — membre 2 | commission2@masjidcom.local | Commission2Demo!2026 |
| Comité social | social@masjidcom.local | SocialDemo!2026 |
| Expert | expert@masjidcom.local | ExpertDemo!2026 |
| Porteur de projet | porteur@masjidcom.local | PorteurDemo!2026 |
| Donateur | donateur@masjidcom.local | DonateurDemo!2026 |
| Investisseur | investisseur@masjidcom.local | InvestisseurDemo!2026 |
| Auditeur | auditeur@masjidcom.local | AuditeurDemo!2026 |

Ces comptes ne sont que des comptes de test. Changez ou supprimez-les avant tout déploiement partagé. Une fois la première base initialisée, les comptes ne sont pas recréés automatiquement.

## 3. Modules disponibles

- **Tableau de bord :** indicateurs adaptés au profil connecté et activité récente.
- **Projets et initiatives :** création, dépôt, soumission, revue locale, décision centrale, publication et étapes de suivi.
- **Clusters collaboratifs :** création de groupes thématiques et association de projets.
- **Solidarité confidentielle :** création de dossiers privés, recommandation locale et décision finale centrale ; les profils donateur/investisseur n'ont aucun accès à ces dossiers.
- **Experts et accompagnement :** annuaire des experts actifs, attribution centrale des missions et mise à jour de leur état par les experts affectés.
- **Campagnes et dons :** création de campagnes liées à un projet, publication centrale et enregistrement d'intentions de dons sans paiement.
- **Investissement :** modèle de données et interface séparés. Désactivé par défaut et refusant toute demande tant que l'option n'est pas activée par configuration.
- **Documents de projet :** dépôt privé limité aux PDF, PNG, JPG et TXT, avec contrôle d'accès au projet et téléchargement protégé. Limite actuelle de 5 Mo par fichier. L'antivirus reste à intégrer avant production.
- **Notifications :** centre de messages internes par utilisateur.
- **Organisations :** répertoire de mosquées, associations, entreprises, institutions et réseaux professionnels.
- **Utilisateurs :** création de comptes par l'administration avec un rôle défini.
- **Suivi financier :** séparation des flux et indication explicite des montants non encaissés.
- **Rapports et audit :** indicateurs et historique des opérations importantes.

## 4. Règles MASJIDCOM implémentées

1. Les cellules locales recueillent, vérifient, orientent et recommandent dans leur territoire ; elles ne prennent pas la décision financière finale.
2. La commission centrale conserve l'approbation financière finale et sa justification est enregistrée. Les décisions centrales et la publication des campagnes requièrent une seconde approbation par un membre central différent.
3. Les dossiers sociaux sont isolés du parcours public. Les donateurs, investisseurs et experts ne voient pas l'identité, les coordonnées ni l'adresse des familles.
4. Les experts interviennent uniquement sur des missions attribuées par le niveau central. Les profils investisseurs et donateurs n'accèdent pas à l'annuaire professionnel.
5. Les dons/Zakat/Sadaqa et les investissements sont des circuits séparés.
6. Les campagnes de dons ne dévoilent pas l'identité d'une famille aidée.
7. Les décisions, recommandations, connexions, attributions et opérations significatives alimentent un journal de traçabilité.
8. Les montants d'intention ne sont jamais présentés comme de l'argent effectivement reçu.

## 5. Données et stockage

Par défaut, la base SQLite est stockée dans `data/masjidcom.sqlite`. Le serveur la crée au premier démarrage. Les mots de passe sont hachés avec scrypt et un sel aléatoire. Les sessions sont stockées sous forme de condensat du jeton ; les actions de modification utilisent un jeton anti-CSRF.

Le fichier `docker-compose.yml` fournit un service PostgreSQL facultatif destiné à préparer une migration ou une intégration ultérieure. **Le serveur de cette version utilise SQLite et ne se connecte pas à PostgreSQL.**

## 6. Paramètres

Copier `.env.example` en `.env` pour personnaliser les variables :

- `PORT` et `HOST` : adresse d'écoute locale ;
- `MASJIDCOM_DB` : chemin de la base ;
- `ENABLE_INVESTMENT_WORKFLOW=false` : désactivé par défaut ;
- `COOKIE_SECURE=true` : uniquement derrière HTTPS ;
- `SESSION_TTL_SECONDS` : durée des sessions.

Ne jamais activer le parcours investissement simplement pour contourner une validation. La variable ne réalise aucun paiement ni contrôle réglementaire ; elle n'ouvre que le formulaire de manifestation d'intérêt indicatif.

## 7. Limites connues

Cette version ne comprend pas encore : intégration bancaire ou PSP, encaissement ou décaissement, signature électronique, vérification d'identité/KYC, contrôle anti-fraude externalisé, analyse antivirus des documents, notifications e-mail/SMS, MFA/SSO, workflow juridique des contrats d'investissement, gestion comptable certifiée, application mobile, hébergement de production, sauvegardes automatisées hors site, tests de pénétration ou audit indépendant.

La protection de base des rôles et la confidentialité applicative ne remplacent pas un audit de sécurité. Le serveur est conçu pour un environnement local de démonstration. Ne publiez pas le port sur Internet et ne stockez pas de données personnelles réelles dans cette version.

## 8. Contrôles réalisés

Exécuter `npm test` et `npm run check` localement. Les tests automatisés du paquet couvrent l'authentification, l'accès aux dossiers sociaux, le périmètre territorial des cellules, l'impossibilité pour une cellule ou un membre unique de prendre une décision finale, le dépôt privé de documents, le circuit de publication et le blocage de l'investissement par défaut.

Voir `docs/` pour la synthèse fonctionnelle, les enseignements internationaux et les contrôles nécessaires avant production.
