# CHARTE GRAPHIQUE — MASJIDCOM

**Version de travail :** 1.0  
**Référence :** logo PNG joint `LOGO_MASJIDCOM_REFERENCE.png`  
**Usage :** site public, espaces utilisateurs, back-office, documents, rapports et supports numériques.

## 1. Intention de marque

MASJIDCOM doit inspirer confiance, proximité, responsabilité, solidarité et progrès. La marque associe une référence architecturale à la mosquée, une communauté protégée et un symbole de soutien, avec un signe de croissance dans le lettrage. L'identité doit rester simple et reconnaissable à petite taille.

## 2. Logo

- Utiliser le fichier PNG joint comme référence visuelle de travail.
- Ne pas redessiner, déformer, étirer, incliner ou recolorer le logo dans les interfaces.
- Prévoir une déclinaison horizontale et une icône seule en SVG/PNG pour les besoins d'interface ; ces déclinaisons doivent respecter le symbole et le wordmark de référence et être fournies dans les exports de marque.
- Le logo complet convient aux pages de connexion, à l'accueil public, aux documents et aux supports de présentation.
- Pour favicon, app mobile et menus étroits, utiliser uniquement le symbole simplifié, sans réduire le slogan au point de le rendre illisible.
- Toujours conserver une zone de protection au moins égale à la hauteur du croissant autour du symbole ou du wordmark.
- Taille minimale indicative : 160 px de large pour le logo complet sur écran ; en dessous, utiliser l'icône seule.
- Sur fond clair, utiliser le logo couleur. Sur fond vert foncé, créer une variante inversée contrôlée ; ne pas appliquer d'effet lumineux ou de contour inventé.

## 3. Palette de couleurs numérique

| Jeton | HEX | Rôle |
|---|---|---|
| `brand.green.900` | `#003B20` | Vert profond, navigation et surfaces premium |
| `brand.green.800` | `#00542A` | États forts, titres et pied de page |
| `brand.green.700` | `#006B35` | Couleur principale d'action |
| `brand.green.600` | `#078447` | Accent vert et états de progression |
| `brand.gold.600` | `#D99A0B` | Accent or, mise en évidence non critique |
| `brand.gold.400` | `#F3BE35` | Accent secondaire et détails de marque |
| `surface.cream` | `#F7F8F4` | Fond général doux |
| `surface.white` | `#FFFFFF` | Cartes, formulaires et panneaux |
| `text.primary` | `#14231A` | Texte principal |
| `text.secondary` | `#526158` | Texte secondaire |
| `border.default` | `#DCE4DD` | Bordures et séparateurs |
| `state.success` | `#16794A` | Succès, avec libellé et icône |
| `state.warning` | `#9A6500` | Avertissement, avec libellé et icône |
| `state.danger` | `#B42318` | Erreur ou risque, avec libellé et icône |

Les couleurs ne doivent jamais être le seul moyen d'identifier un statut. Vérifier les contrastes WCAG 2.2 AA, notamment pour le texte blanc sur vert/or et les petits éléments. L'or doit rester un accent et ne pas être utilisé comme couleur de texte courant sur fond blanc si le contraste est insuffisant.

## 4. Typographie

- Latin : `Inter` ou `Manrope` ; prévoir une pile de secours système.
- Arabe : `Noto Sans Arabic` ou `IBM Plex Sans Arabic`, avec prise en charge RTL réelle.
- Titres : graisse 600–700, peu de variations de tailles.
- Texte : 15–17 px sur web desktop, 16 px conseillé pour le corps mobile.
- Montants, dates et identifiants : chiffres alignés et format localisé ; ne pas imposer une forme de chiffres unique à toutes les langues.
- Éviter les polices décoratives dans les interfaces opérationnelles.

## 5. Style d'interface

- Design moderne, sobre, institutionnel et humain ; pas d'ornements islamiques répétitifs ni de dégradés brillants dans les écrans métier.
- Fond blanc/crème, textes vert très foncé, actions principales vert, or réservé aux repères de marque et aux éléments importants.
- Cartes simples, bordures légères, rayons modérés (8–14 px), ombres discrètes.
- Navigation latérale sur desktop pour les back-offices ; navigation mobile compacte et accessible.
- Formulaires découpés en étapes claires avec brouillon, sauvegarde, erreurs explicites et progression.
- Tables de gestion avec filtres, pagination, tri accessible, états vides et exports soumis aux permissions.
- Les données sensibles doivent être visuellement distinguées sans révéler leur contenu à un rôle non autorisé.
- Les tableaux de bord montrent des données réelles et datées ; jamais de chiffres d'exemple présentés comme statistiques réelles.

## 6. Composants et états

- Bouton principal : fond vert 700, texte blanc ; état focus visible, loading et disabled explicitement rendus.
- Bouton secondaire : fond blanc, bordure verte discrète, texte vert profond.
- Action dangereuse : rouge sobre, confirmation et journalisation.
- Badges : neutres par défaut ; couleurs sémantiques seulement avec libellé.
- Champs : label permanent, aide contextuelle, validation près du champ et résumé d'erreurs.
- Modales : destinées aux confirmations courtes ; les parcours complexes utilisent une page ou un panneau dédié.
- Notifications : aucune donnée personnelle ou sociale sensible dans le sujet ou l'aperçu d'un e-mail/SMS/push.

## 7. Iconographie et illustration

Privilégier une iconographie linéaire cohérente, d'épaisseur uniforme. Les pictogrammes représentent les fonctions (solidarité, projet, expertise, conformité, partenariat) sans exposer de portraits réels de bénéficiaires. Éviter les symboles financiers pouvant suggérer un rendement garanti.

## 8. Responsive et accessibilité

- Conception mobile-first pour les porteurs et cellules locales.
- Grands écrans pour la commission centrale, le contrôle, la finance et l'administration.
- Cible de conformité : WCAG 2.2 AA, navigation clavier, lecteurs d'écran, zoom 200 %, focus visible, contraste et alternatives textuelles.
- Prévoir l'arabe RTL de bout en bout : direction, alignement, ordre des icônes, tableaux, dates, numéros, champs et graphiques.
- Ne pas simuler le RTL par alignement à droite uniquement.

## 9. Ton rédactionnel

Français simple et professionnel, ton respectueux, transparent et non commercial excessif. Éviter les promesses de rendement, les promesses d'éligibilité automatique, la culpabilisation des donateurs et la mise en scène de la vulnérabilité. Pour les aides sociales, utiliser des formulations dignes et anonymisées.

## 10. Livrables de marque attendus de l'équipe IA

- Logo couleur sur fond transparent (PNG) et vecteur éditable (SVG/PDF vectoriel si disponible).
- Icône seule, logo horizontal et variante claire/sombre, après contrôle humain.
- Favicon et icônes d'application.
- Variables CSS/TypeScript centralisées à partir de la palette.
- Bibliothèque de composants documentée et page d'exemples.
- Contrôles de contraste automatisés et manuels.

**Limite :** le logo joint est une référence visuelle générée pour le projet. Ce dossier ne vaut pas vérification de disponibilité du nom, dépôt de marque, étude juridique de propriété intellectuelle ou validation finale par un graphiste mandaté.
