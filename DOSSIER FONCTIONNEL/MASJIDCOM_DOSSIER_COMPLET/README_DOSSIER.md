# DOSSIER COMPLET MASJIDCOM — TRANSFERT À UNE IA DE DÉVELOPPEMENT

Ce paquet rassemble la spécification finale cible, le prompt d'exécution, l'historique F1–F16, le code MVP réellement disponible, la référence du logo, les sources originales, les décisions métier et les écarts à traiter.

## Démarrage pour l'IA qui va coder

1. Lire `01_DOSSIER_MAITRE/MASJIDCOM_SPECIFICATION_MAITRE_POUR_IA.md` intégralement.
2. Lire `02_PROMPT_IA/PROMPT_EXECUTION_IA_MASJIDCOM.md` et l'utiliser comme consigne principale.
3. Auditer les pièces annexes : historique F1–F16, code MVP, logo, sources originales et registre de transfert.
4. Construire la plateforme finale selon le dossier maître et rendre compte des tests réels.

## Contenu

- `01_DOSSIER_MAITRE/` : spécification maîtresse complète, éditable DOCX, PDF de lecture et source Markdown.
- `02_PROMPT_IA/` : prompt de mission prêt à transmettre.
- `03_HISTORIQUE_F1_F16/` : documents et archives historiques F1 à F16.
- `04_CODE_EXISTANT_MVP/` : code complet de la version unifiée 1.0.1 et archive originale.
- `05_IDENTITE_VISUELLE/` : logo de référence et charte graphique détaillée.
- `06_SOURCES_ORIGINALES/` : présentation MASJIDCOM, vidéo IBFTS et document Word initial.
- `07_REFERENCES_ET_GOUVERNANCE/` : état des tests, inventaire et bloqueurs externes.

## Distinction capitale : cible finale vs existant

Le code 1.0.1 est un **MVP local** en Node.js/SQLite/HTML/CSS/JavaScript. Il est inclus pour l'audit et la reprise des parcours testés. Il n'est pas la plateforme finale.

L'architecture cible finale est décrite dans le dossier maître : React + TypeScript + Vite, API Node.js + TypeScript + Fastify, PostgreSQL, migrations, stockage objet privé, services asynchrones, adaptateurs partenaires et tests approfondis.

Les paiements, remboursements, décaissements et investissements réels ne sont pas connectés. Le dossier prévoit leur implémentation technique, mais maintient leur activation bloquée tant que les autorisations, contrats, partenaires, documents et validations requis ne sont pas démontrés.

## Une seule source de vérité

Le fichier `01_DOSSIER_MAITRE/MASJIDCOM_SPECIFICATION_MAITRE_POUR_IA.md` prévaut sur les anciennes pièces. Les décisions explicites du propriétaire prévalent sur toute formulation antérieure. En cas de contradiction, l'IA doit la consigner, préserver la sécurité et ne pas inventer une réponse.

**Le paquet est un dossier de transfert pour réaliser la plateforme finale. Il ne prétend pas que l'application est déjà complète, agréée ou prête à traiter de vrais fonds.**

## Formats de lecture

Dans `01_DOSSIER_MAITRE/`, le fichier Markdown est la version canonique à lire par l'IA. Le DOCX est modifiable et le PDF est destiné à la lecture humaine (46 pages). Dans `06_SOURCES_ORIGINALES/CONVERSION_LECTURE/`, la présentation initiale au format PPS est aussi disponible en PDF (12 diapositives) pour faciliter son ingestion.

## Consigne courte de transmission

Transmettre le ZIP entier à l'IA. Coller ensuite le contenu du fichier `02_PROMPT_IA/PROMPT_EXECUTION_IA_MASJIDCOM.md` comme instruction principale. Demander à l'IA de commencer par son audit de l'existant, de ne pas effacer les règles métier confirmées et de rendre un seul ZIP final avec preuves de tests.
