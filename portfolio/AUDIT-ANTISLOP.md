# Audit anti-slop du portfolio

Skills appliqués : `antislop`, `antislop-ui`, `antislop-layoutmobile`, `antislop-copywriting`, `antislop-code` (dossier `.claude/skills/`). Mode : pendant le travail.

Lecture : portfolio d'un développeur indépendant pour des clients pressés, souvent sur téléphone. Langage visuel : nuit, cuivre, grands titres Fraunces. Réglages : ÉNERGIE 3, RYTHME 2, MOUVEMENT 1 (le site bouge quand le visiteur agit, pas tout seul).

## Corrigé

| Constat | Règle | Correction |
|---|---|---|
| Le titre, les projets, les services et la page projet arrivaient en glissant (SplitText, fondus au défilement). | R-19 | Supprimé. Le texte est là dès l'ouverture. SplitText n'est plus chargé. |
| Écran de chargement d'environ 1,3 s sur ordinateur, et texte caché jusqu'à l'arrivée des polices. | R-19, R-40 | Supprimés. Le titre est visible à 300 ms sur téléphone, tablette et ordinateur. |
| Rideau de 4 bandes entre deux pages (environ 1,2 s). | R-19 | Supprimé. La page suivante s'affiche tout de suite. |
| Point vert `#7bd88f` qui pulsait sans fin, couleur hors palette. | R-19, R-29 | Point fixe cuivre clair. Il marque un état réel : disponible pour des missions. |
| Flèches → ↓ ↗ sur presque tous les liens. | R-08 | Gardées pour les liens qui sortent du site (site du projet, blog, e-mail, WhatsApp) et pour « ← Tous les projets » (retour). Retirées ailleurs. |
| Police monospace (JetBrains Mono) en majuscules espacées sur 38 étiquettes. | R-06 | Classe `.etiquette` : Figtree 14 px, chiffres à largeur fixe pour l'heure et les numéros. Une police de moins à télécharger. |
| Graisse 500 sur trois éléments. | Charte | Passés en 700. Figtree n'est plus chargée qu'en 400 et 700. |
| Cibles tactiles de moins de 44 px (FR / EN, Menu, liens du pied, e-mail, logo, lien du site du projet, page d'essai). | R-03 | Toutes à 44 px de haut au moins. Dans la barre d'état (34 px), une zone invisible élargit les boutons. |
| Images de l'aperçu au survol sans largeur ni hauteur. | R-40 | `width` et `height` ajoutés. |
| La page `/essai/` n'avait pas de `h1`. | R-39 | Le grand titre est devenu le `h1`. |
| Flou sur trois éléments à la fois (barre d'état, palette, barre de contact). | R-10 | La barre de contact a un fond plein. |
| Bouton d'envoi désactivé avec le curseur normal. | R-39 | `cursor: not-allowed`. |

## Ajouté

- Barre du bas sur téléphone et tablette : WhatsApp et Appeler, toujours visibles, 48 px de haut. Elle ne cache pas le pied de page.
- Lien WhatsApp dans l'en-tête sur ordinateur, numéro et WhatsApp dans le contact, deux commandes dans la palette.

## Gardé, avec la raison

- **Thème sombre seul** : c'est le design system du dépôt (`CLAUDE.md`).
- **Forme 3D et sa courte démonstration** : elle montre de vrais sites et réagit au visiteur. Coupée en mode « réduire les animations ».
- **Défilement Lenis** : il suit la molette. Coupé en mode « réduire les animations ».
- **Ouverture du logo JL** (exception voulue à R-19, demandée par le propriétaire) : le logo se dessine puis s'ouvre sur l'accueil, en 2,6 s environ. Une fois par visite, seulement à l'arrivée sur l'accueil, avec un bouton « Passer » de 48 px. Jamais en mode « réduire les animations ». La forme 3D attend la fin de l'ouverture pour démarrer.
- **Carrousel « Projets choisis »** : 8 projets, qui défilent de côté quand le visiteur fait défiler la page (ordinateur) ou glisse (téléphone). Flèches, clavier, compteur « 3 sur 8 ». Rien ne bouge seul. En mode « réduire les animations », pas d'effet d'échelle. La liste complète reste en dessous.
- **Barre WhatsApp flottante** (ordinateur) : « Votre projet » et « Pour quand » préparent le message WhatsApp. Elle se cache quand la section contact est à l'écran. Sur téléphone, la barre du bas (WhatsApp, Appeler) envoie le même message.
- **Volet d'images dans l'accroche** (exception voulue à R-19, demandée par le propriétaire, idée de mag28.com) : les captures se remplacent toutes les 3,5 s. Bouton Pause de 44 px, arrêt au survol, au focus et hors de l'écran ; coupé en mode « réduire les animations ».
- **Bande de texte, services en spirale 3D, carte Abidjan vers le monde** : ils suivent seulement le défilement. En mode « réduire les animations » : texte fixe, services à plat, carte déjà dessinée.
- **Derniers articles du blog en galerie à glisser** : de vrais articles (flux RSS de houedanou.com), mis à jour chaque soir par une action GitHub.
- **Sept familles d'effets demandées par le propriétaire.** Règle commune : chaque effet répond à une action du visiteur (défilement, survol, clic) ; aucun ne cache de texte au chargement ; tous sont coupés en mode « réduire les animations ».
  - **Relais de sections** (`Relais.vue`, ordinateur) : l'accroche, la carte et le blog restent en place, rétrécissent un peu et s'assombrissent pendant que la section suivante monte par-dessus.
  - **Transitions entre pages** (API View Transitions) : fondu croisé de 250 ms ; la capture cliquée devient la grande capture de la page projet. Sans prise en charge, la page s'affiche d'un coup.
  - **Parallaxe** (`useDefilement.ts`, `data-parallaxe`) : 8 % au plus, sur les halos de l'accroche, le titre du contact, la carte et la seconde capture d'un projet. Jamais sur le texte courant.
  - **Animations au défilement** : trait cuivre sous le mot en italique des titres, barre de lecture et captures qui s'ouvrent sur la page projet, ligne qui relie les 5 étapes de la page de service.
  - **Curseur** (`Curseur.vue`, `data-curseur`) : « Voir » sur une capture, « Glisser » sur la galerie du blog, flèche sur un lien externe, aimant de 6 px au plus sur le bouton WhatsApp, caché sur les champs et les paragraphes. Le curseur natif reste visible.
  - **Médias** : grande capture sous le titre de la page projet, zoom léger au survol dans le carrousel, première réalisation en grand sur la page de service. Pas de vidéo : le dépôt n'en a pas.
  - **Micro-interactions** (moins de 300 ms) : soulignement tracé des liens, bouton qui s'enfonce au clic, flèches qui glissent de 3 px, trait sous FR / EN, libellé du champ actif en cuivre, coche après l'envoi, bouton « Copier » l'e-mail, signe + de la FAQ qui tourne.
- **En-tête qui se cache quand on descend** : il laisse la place au contenu.
- **Trois points en haut des captures** : rappel d'une fenêtre de navigateur, le même motif que la forme 3D.
- **Bordures fines entre les sections** : le dossier `portfolio/` est hors des règles anti-slop générales du dépôt.

## Vérifié

- Construction `npm run generate` sans erreur.
- Téléphone (iPhone 13), tablette 820 px, ordinateur 1440 px, sur l'accueil, une page projet et `/essai/` : pas de débordement, aucune cible sous 44 px, aucune erreur JS.
- Mode « réduire les animations » : aucune animation active.
- Clic sur chaque élément : liens de l'en-tête, WhatsApp, « Parlons de ton projet », FR / EN, palette (Ctrl K, recherche, Échap, Menu sur téléphone), formulaire (réponse simulée), ligne de projet, projet suivant, retour, barre WhatsApp / Appeler. Tous passent.
- Lighthouse mobile sur `?sans3d`, trois mesures chacune, valeur médiane :

| | Performance | LCP | TBT | Speed Index |
|---|---|---|---|---|
| Avant | 61 | 8,3 s | 110 ms | 5,6 s |
| Après | 65 | 8,9 s | 60 ms | 4,2 s |

Ajout des effets (volet, bande, spirale, carte, blog), mesuré le même jour sur la même machine, sans la 3D (`?sans3d`) :

| | Performance | LCP | TBT | Speed Index |
|---|---|---|---|---|
| `main` avant les effets | 64 | 9,2 s | 20 à 30 ms | 4,2 à 4,4 s |
| Avec les effets | 63 | 10,0 s | 20 à 60 ms | 4,8 à 4,9 s |

Sur téléphone, le LCP devient l'image du volet. La carte est chargée à part (`LazyCarte`) et les images du blog en différé.

Le LCP reste haut. C'est le grand titre : il attend la police Fraunces (environ 70 Ko) et le JavaScript (Three.js, GSAP). Piste suivante : précharger Fraunces, ou charger la 3D plus tard.

Ajout des sept familles d'effets (relais, transitions de pages, parallaxe, curseur, micro-interactions), sans la 3D (`?sans3d`), trois mesures : performance 61 à 62, LCP 8,9 à 9,0 s, TBT 120 à 140 ms, Speed Index 5,0 s, CLS 0,004. Le TBT monte d'environ 80 ms par rapport à la mesure précédente et reste sous 200 ms.

## Versions chinoises

- Le choix de langue est une liste déroulante du navigateur : quatre langues, cible de 44 px de haut, utilisable au clavier.
- Titres sans italique ni lettres serrées, coupés entre deux groupes de mots. Polices du système : une police chinoise à télécharger pèse plusieurs Mo.
- Les fichiers de traduction se chargent seulement quand le visiteur choisit une de ces langues.
- La phrase de contact dit que je réponds en français ou en anglais. Le message WhatsApp chinois est suivi de sa version française.
