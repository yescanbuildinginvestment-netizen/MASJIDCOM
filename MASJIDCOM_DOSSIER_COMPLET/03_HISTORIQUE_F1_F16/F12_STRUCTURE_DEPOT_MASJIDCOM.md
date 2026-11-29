# F12 — Structure du dépôt technique MASJIDCOM

**Version :** 0.1  
**Statut :** socle de démarrage — pas encore une application métier complète.

## 1. Objectif de ce lot

Créer un dépôt unique, simple à installer et à faire évoluer, pour construire MASJIDCOM par modules. Le choix retenu est un **monolithe modulaire** : un seul produit et un seul dépôt, avec un serveur API et une interface web séparés. Cette approche limite la complexité opérationnelle au démarrage tout en gardant des frontières fonctionnelles claires.

## 2. Arborescence

```text
masjidcom/
├── apps/
│   ├── api/                 # API TypeScript / Fastify
│   │   ├── src/server.ts    # démarrage et routes techniques de santé
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── web/                 # interface React / TypeScript
│       ├── src/             # pages et composants de l'interface
│       ├── index.html
│       ├── package.json
│       ├── tsconfig.json
│       └── vite.config.ts
├── docs/                    # spécifications, décisions et dossiers métier
├── scripts/                 # contrôles locaux simples
├── docker-compose.yml       # PostgreSQL de développement uniquement
├── .env.example             # variables locales d'exemple, sans secret réel
├── .gitignore
├── package.json             # commandes et espaces de travail npm
└── README.md
```

## 3. Principes métier intégrés à la conception

1. **Cellules locales habilitées :** elles recueillent les signalements, contrôlent les éléments locaux, orientent et recommandent. Elles ne valident pas définitivement un financement et ne manipulent pas les fonds.
2. **Commission centrale professionnelle :** elle garde la décision financière finale, avec séparation des tâches, justification et traçabilité des décisions.
3. **Dossiers sociaux confidentiels :** l'identité des familles et personnes aidées est conservée dans un espace restreint. Elle n'est jamais publiée dans une campagne et n'est pas exposée aux donateurs, entreprises, investisseurs ou prestataires.
4. **Experts affectés à une mission :** accès limité au dossier nécessaire à leur intervention. Ils ne peuvent ni décider d'un financement ni contacter librement les bénéficiaires.
5. **Circuits financiers séparés :** dons / Zakat / Sadaqa et investissements sont deux parcours distincts. Les fonctions financières réelles restent désactivées tant que le cadre, les partenaires et les autorisations nécessaires ne sont pas validés.
6. **Projets économiques accompagnés :** prévoir l'évaluation, les étapes, la formation, le mentorat, les livrables et le suivi de l'impact, en plus du financement.
7. **Projets collaboratifs :** les groupes et grappes thématiques pourront fédérer plusieurs porteurs, professionnels et partenaires autour d'un résultat partagé.

## 4. Enseignements du benchmark international

- **Singapour — MUIS :** réseau de mosquées de développement social, orientation locale, entretien d'évaluation et coordination entre mosquées. Source : https://www.zakat.sg/how.to-apply-zakat/ et https://www.muis.gov.sg/community/mosque/about/
- **Malaisie — iTEKAD :** articulation de fonds sociaux, microfinancement, formation et mentorat pour des microentrepreneurs. Source : https://www.bnm.gov.my/social-finance/itekad-entrepreneurship
- **Malaisie — Sadaqa House :** mobilisation institutionnelle de Zakat et Sadaqa dans une architecture de finance sociale gouvernée. Source : rapport annuel Bank Islam : https://www.insage.com.my/BursaNews/Attachment/202604/20260406/BIMB-AN20260406A3-4.pdf
- **Malaisie — myWakaf :** projets de Waqf publiés avec objectifs de collecte et état d'avancement. Source : https://www.mywakaf.com.my/our-projects/
- **International — LaunchGood :** campagnes de financement participatif contrôlées et accompagnement des porteurs. Source : https://www.launchgood.com/how-it-works
- **Malaisie — GlobalSadaqah :** partenaires caritatifs soumis à une vérification préalable et mobilisation de donateurs institutionnels. Source : https://globalsadaqah.com/partners
- **Indonésie — Salam Kitabisa :** campagnes musulmanes et partenaires sélectionnés / vérifiés. Source : https://salam.kitabisa.com/faq

Ces références sont des modèles partiels et non des copies de MASJIDCOM. Les informations publiques disponibles ne permettent pas d'affirmer qu'une seule de ces plateformes réunit l'ensemble du modèle MASJIDCOM.

## 5. Séquence technique proposée

- **F12 :** structure du dépôt et principes d'architecture.
- **F13 :** démarrage minimal de l'API et contrôles `/healthz` et `/readiness`.
- **F14 :** interface web de démarrage qui vérifie la disponibilité de l'API.
- **F15 :** base PostgreSQL locale via Docker Compose.
- **F16 :** configuration locale, scripts de contrôle et guide d'installation.

## 6. Limites explicites de ce lot

Ce socle ne gère pas encore les comptes utilisateurs, les rôles, les dossiers sociaux, les projets, les campagnes, les paiements, les investissements, les décisions de commission ni les pièces justificatives. Il ne doit pas être utilisé en production et ne contient aucune donnée réelle. Ces fonctions seront développées dans des lots ultérieurs, après traduction des règles métier en schéma de base de données, contrôles d'accès et tests.
