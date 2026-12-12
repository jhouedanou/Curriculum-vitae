---
name: site-vivant
description: Rend un site vivant avec sept familles d'effets (relais de sections, transitions entre pages, parallaxe, animations au défilement, curseur réactif, mise en valeur des médias, micro-interactions). À utiliser quand le propriétaire conçoit ou refait un site, un portfolio ou une page d'accueil, ou demande un site « plus wow », « plus vivant », des transitions, de la parallaxe, un curseur personnalisé ou des micro-interactions.
---

# Site vivant : sept familles d'effets

Ce skill dit quels effets poser sur un site, dans quel ordre, et avec quelles limites. Les fichiers de `modeles/` viennent du portfolio de ce dépôt (Nuxt 3, GSAP ScrollTrigger, Lenis) : ils ont été testés. Les adapter au site en cours, ne pas les copier sans lire.

## Règles communes (elles passent avant tout effet)

- Chaque effet répond à une action du visiteur : défilement, survol, clic. Rien ne bouge seul, sauf demande claire du propriétaire, et alors avec un bouton Pause.
- Aucun texte n'est caché au chargement. Le h1 est visible tout de suite. On anime des traits, des cadres et des images, jamais l'opacité du texte.
- Tout est coupé en mode « moins de mouvement » (`prefers-reduced-motion`). L'état sans mouvement doit être l'état fini : trait déjà tracé, sections à la suite.
- Sur téléphone : pas de relais, pas de curseur personnalisé. Cibles tactiles de 44 px au moins, pas de débordement horizontal.
- Animer seulement `transform`, `opacity`, `clip-path`, `scale`, `translate`. Utiliser `scale` et `translate` (propriétés séparées) pour ne pas casser un `transform` déjà posé par un script.
- Garder la palette, les polices et les règles du site (lire son `CLAUDE.md`). Pas de tiret cadratin.
- Ne rien inventer pour remplir : pas de vidéo, de prix ou d'avis qui n'existent pas.

## Les sept familles

1. **Relais de sections** (`modeles/Relais.vue`). Une section reste en place pendant que la suivante monte par-dessus. Elle rétrécit à 0,94 et s'assombrit à 45 %. La section qui arrive a un fond opaque, `position: relative; z-index: 1`, des coins arrondis en haut et une ombre vers le haut (classes `releve`, `releve-fond`, `arrondi`). Ordinateur seulement. Deux ou trois relais par page suffisent.
2. **Transitions entre pages** (`modeles/useVoyage.ts`, règles `::view-transition-*` de `effets.css`). API View Transitions : fondu croisé de 250 ms, et l'image cliquée devient la grande image de la page suivante. Sans prise en charge, la page s'affiche d'un coup. Dans Nuxt : `experimental.viewTransition: true`.
3. **Parallaxe** (`modeles/useDefilement.ts`, attribut `data-parallaxe`). 8 % au plus. Sur les fonds, les halos, les grands titres et les images dans un cadre. Jamais sur le texte courant.
4. **Animations au défilement**. Un mouvement propre à chaque section, lié à la progression (`scrub`), pas le même fondu partout. Exemples testés : trait qui se trace sous un mot du titre, barre de lecture, image qui s'ouvre par `clip-path`, ligne qui relie des étapes.
5. **Curseur réactif** (`modeles/Curseur.vue`). La cible dit ce qu'elle attend avec `data-curseur` : `voir`, `glisser`, `lien`, `aimant` (6 px au plus). Le point se cache sur les champs et les paragraphes. Le curseur natif reste toujours visible.
6. **Mise en valeur des médias**. L'image principale en pleine largeur, sous le titre. Dans une grille, le premier élément en grand. Zoom léger au survol (1,04).
7. **Micro-interactions** (`modeles/effets.css`). Moins de 300 ms : soulignement qui se trace, bouton qui s'enfonce (`scale: .97`), flèche qui glisse de 3 px, trait sous l'option active, libellé du champ actif en couleur d'accent, coche après un envoi, « Copié » pendant 2 s, signe + qui tourne.

## Ordre de travail

1. Micro-interactions et curseur : faible risque, visible partout.
2. Transitions entre pages.
3. Relais de sections et parallaxe.
4. Animations au défilement et médias.
5. Noter les effets dans la documentation du site, construire, tester.

## Pièges déjà rencontrés

- **Ordre de calcul de ScrollTrigger.** Une section fixée qui ajoute de la hauteur (carrousel, spirale) doit être calculée avant les relais placés après elle : lui donner `refreshPriority: 1`. Sinon le relais se déclenche au mauvais endroit.
- **Contenu chargé plus tard.** Si une section change de hauteur après le montage, relancer `ScrollTrigger.refresh()` (un `ResizeObserver` le fait dans `Relais.vue`).
- **Fixer un élément interne**, pas la racine du composant : GSAP l'enveloppe dans un `pin-spacer`.
- **Un seul élément par `view-transition-name`.** Deux éléments avec le même nom annulent la transition. `partir` retire le nom du précédent avant de le donner au suivant.
- **Élément fixé et empilement.** Les sections qui suivent doivent être positionnées et opaques, sinon la section fixée passe par-dessus ou se voit à travers.
- **Assombrissement.** Au-delà de 50 % sur un thème sombre, le relais ne se lit plus. L'ombre et le filet en haut de la section qui arrive font le contraste.

## Vérification (Playwright, sur le site construit)

- Le h1 est visible à 300 ms. Pas de débordement sur ordinateur et sur téléphone. Aucune erreur dans la console.
- Transition de page : après un clic, le h1 de la nouvelle page est là. Refaire le test avec `document.startViewTransition` supprimé.
- Relais : lire les repères avec `ScrollTrigger.getAll()`, puis faire une capture au milieu de chaque relais et la regarder.
- Curseur : son état vaut `voir` sur une image et `glisser` sur une galerie.
- Mode « moins de mouvement » : pas d'élément fixé, pas de curseur personnalisé, traits déjà tracés.
- Lighthouse mobile avant et après : dire les chiffres tels quels, même s'ils baissent.

## Hors Nuxt

Les idées valent pour tout site. Sans Vue : garder `effets.css`, et réécrire `Relais`, `useDefilement` et `Curseur` en JavaScript simple avec GSAP ScrollTrigger. Sans GSAP : `position: sticky` pour un relais simple et `animation-timeline: view()` pour le défilement, avec un repli sans mouvement.
