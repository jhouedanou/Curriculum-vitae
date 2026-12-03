# Fiche technique du portfolio

Pour préparer tes entretiens. Chaque partie se lit seule. Les chemins de fichiers partent du dossier `portfolio/`.

## 1. Le site en une phrase

Un site Nuxt 3 généré en fichiers statiques, animé avec GSAP et Lenis, avec une forme 3D en verre écrite en GLSL sur Three.js, hébergé sur GitHub Pages.

À dire en entretien : « C'est un site statique. Il n'y a pas de serveur ni de base de données. Tout est calculé au moment du build, puis servi tel quel. »

## 2. Les technologies, une par une

| Brique | Version | À quoi elle sert ici | Pourquoi ce choix |
|---|---|---|---|
| **Nuxt 3** | 3.21 | Structure du site : pages, composants, routeur, build | C'est le framework de Vue. Il génère des pages HTML complètes, donc le site est rapide et lisible par Google |
| **Vue 3** | 3.5 | Les composants et la réactivité (`ref`, `computed`, `watch`) | Mon framework principal depuis 2020 |
| **TypeScript** | fourni par Nuxt | Types des données (un projet, une commande de la palette) | Les erreurs sont vues à l'écriture, pas chez le visiteur |
| **GSAP** | 3.15 | Toutes les animations pilotées par code | La référence des sites primés. Gratuit, plugins compris, depuis 2025 |
| **ScrollTrigger** (plugin GSAP) | 3.15 | Lancer une animation quand un bloc arrive à l'écran | Évite d'écrire soi-même les calculs de position |
| **SplitText** (plugin GSAP) | 3.15 | Découper un titre en lignes pour les animer une à une | Gère aussi le retour à la ligne quand la fenêtre change de taille |
| **Lenis** | 1.3 | Défilement fluide | Léger. Il garde le vrai défilement du navigateur, donc les ancres et le clavier marchent |
| **Three.js** | 0.187 | Afficher la forme 3D (WebGL) | La bibliothèque 3D la plus utilisée sur le web |
| **GLSL** | langage des shaders | Le dessin de la forme : déformation, verre, écran | Calculé par la carte graphique, donc fluide |
| **@nuxt/fonts** | 1.2 | Télécharge Figtree et JetBrains Mono au build | Les polices sont servies par mon site : pas d'appel à Google chez le visiteur |
| **Fontsource** | 5.3 | Fournit Fraunces avec son axe de taille optique | Cet axe donne les titres fins et contrastés |
| **Basin** | service | Reçoit les messages du formulaire | Un site statique n'a pas de serveur pour envoyer des e-mails |
| **reCAPTCHA v3** | service Google | Bloque les robots sur le formulaire | Invisible : le visiteur n'a rien à cocher |
| **GitHub Pages** | hébergement | Sert les fichiers | Gratuit, avec HTTPS et mon sous-domaine |

## 3. Comment ça marche, en deux phrases chacune

**Génération statique (`nuxt generate`).** Au build, Nuxt exécute chaque page une fois et écrit son HTML. Le navigateur affiche ce HTML tout de suite, puis Vue « reprend la main » pour le rendre interactif : c'est l'hydratation.

**Source unique des projets.** Les 29 projets sont dans `projects-data.js`, à la racine du dépôt. `data/projets.ts` lit ce fichier au build, donc l'ancien site, la galerie et le nouveau portfolio affichent toujours la même liste.

**Défilement fluide (`plugins/defilement.client.ts`).** Lenis lisse la position de défilement. Je le branche sur la boucle d'animation de GSAP (`gsap.ticker`) : il n'y a qu'une seule boucle pour tout le site, et ScrollTrigger reste synchronisé.

**Animations au défilement.** `ScrollTrigger` surveille un élément et lance l'animation quand il entre à l'écran. J'utilise `gsap.context()` dans chaque composant : `revert()` retire toutes ses animations quand on quitte la page, ce qui évite les fuites de mémoire.

**Titres animés (`components/Accroche.vue`).** `SplitText` découpe le titre en lignes et met un masque autour de chacune. Chaque ligne monte depuis son masque, avec un petit décalage (`stagger`).

**Transitions de page (`app.vue`).** Nuxt appelle deux fonctions : `sortir` quand on quitte une page, `entrer` quand la suivante arrive. Quatre bandes montent avec GSAP, la page change derrière, puis elles repartent.

**La forme 3D (`components/Forme.client.vue`, `shaders/forme.ts`).** C'est une sphère très détaillée. Le shader de sommets déplace chaque point avec du bruit simplex, ce qui donne la goutte ; le shader de fragments calcule la couleur de chaque pixel.

**L'effet verre.** Rien n'est photographié : une fonction `decor()` décrit une pièce imaginaire avec des lumières. Le shader y lit ce que le verre laisse passer (`refract`) et ce qu'il renvoie (`reflect`), puis mélange les deux selon l'angle de vue : c'est l'effet Fresnel.

**La dispersion.** Je calcule la réfraction trois fois, avec un indice un peu différent pour le rouge, le vert et le bleu. Les couleurs se séparent légèrement, comme dans un prisme.

**La goutte qui devient un site.** Chaque point a deux positions : sur la goutte, et sur une boîte plate (la fenêtre). Une valeur `uMorph`, de 0 à 1, fait glisser le point de l'une à l'autre ; sur la face avant, le shader affiche la capture d'un site.

**Palette de commandes (`components/Palette.vue`).** Un champ de recherche filtre une liste de commandes : rubriques, projets, langue, e-mail, CV. Elle s'ouvre avec Ctrl+K ou ⌘K et se pilote au clavier.

**Bilingue (`composables/useLangue.ts`).** Une valeur partagée contient la langue, et une fonction `t(fr, en)` choisit le bon texte. Pour deux langues, c'est plus léger qu'une bibliothèque d'internationalisation.

**Formulaire (`components/Formulaire.vue`).** Le formulaire envoie les données à Basin avec `fetch`, sans quitter la page. Le script reCAPTCHA n'est chargé qu'au premier clic dans le formulaire, pour ne pas ralentir le reste.

## 4. Les décisions d'architecture

- **Statique plutôt que serveur.** Le contenu change rarement. Un site statique est plus rapide, plus sûr et gratuit à héberger.
- **Une seule source de données.** `projects-data.js` pour les projets, `job-bot/cv.yaml` pour le CV. Rien n'est recopié à la main.
- **La 3D chargée à la demande.** Three.js est dans un fichier à part (129 Ko compressés). Il est chargé après le texte, quand le navigateur est au repos (`requestIdleCallback`).
- **Import par nom de Three.js (`lib/trois.ts`).** Je n'importe que les classes utilisées. Le build retire le reste : c'est le tree-shaking.
- **Images à la demande.** L'aperçu d'un projet n'est chargé qu'au premier survol de sa ligne.
- **Animations « bon marché ».** J'anime surtout `transform` et `opacity`. Le navigateur les traite sans recalculer la mise en page.
- **Respect de « moins de mouvement ».** Si le visiteur l'a demandé dans son système (`prefers-reduced-motion`), les animations sont coupées et le contenu reste lisible.
- **Mobile.** Pas d'écran de chargement : le titre est dans le HTML et s'affiche sans attendre le JavaScript.

## 5. Les chiffres mesurés

Mesures Lighthouse sur le site construit, servi avec compression, le 3 décembre 2026.

| Page | Performance | Accessibilité | Bonnes pratiques | Référencement |
|---|---|---|---|---|
| Accueil, ordinateur | 99 | 100 | 100 | 100 |
| Accueil, mobile | 85 | 100 | 100 | 100 |
| Page projet, ordinateur | 99 | 100 | 100 | 100 |

**Limite à connaître.** Ces notes sont mesurées sans la forme 3D (paramètre `?sans3d`). La machine de mesure n'avait pas de carte graphique, donc la 3D y faussait le score. Refais la mesure dans Chrome sur ton ordinateur avant de citer un chiffre avec la 3D.

Poids du JavaScript, compressé :
- le site (Vue, Nuxt, GSAP, Lenis, mon code) : 140 Ko ;
- Three.js et la forme : 129 Ko, chargés après le reste.

Sur ordinateur : premier affichage en 0,6 seconde, plus grand élément affiché en 0,8 seconde, aucun décalage de mise en page.

## 6. Quinze questions probables, avec une réponse courte

1. **Pourquoi Nuxt et pas Vue seul ?** Nuxt génère du HTML complet au build. Le site s'affiche avant l'arrivée du JavaScript et Google lit tout le contenu.
2. **C'est quoi l'hydratation ?** Le HTML arrive déjà prêt. Vue s'y « accroche » ensuite pour le rendre interactif, sans le redessiner.
3. **SSR, SSG, SPA : quelle différence ?** SSR : le serveur fabrique la page à chaque visite. SSG : elle est fabriquée une fois, au build ; c'est mon cas. SPA : tout est fabriqué dans le navigateur.
4. **Pourquoi GSAP plutôt que des animations CSS ?** Pour enchaîner et synchroniser : une suite d'animations, liée au défilement, avec un décalage entre éléments. Les petites transitions de survol restent en CSS.
5. **Comment évites-tu les animations saccadées ?** J'anime `transform` et `opacity`, j'ai une seule boucle d'animation, et je coupe la 3D quand elle est hors écran ou que l'onglet est caché.
6. **C'est quoi un shader ?** Un petit programme exécuté par la carte graphique. Le shader de sommets place les points, le shader de fragments colore les pixels.
7. **Comment fais-tu le verre sans image d'environnement ?** Je décris les lumières par une fonction mathématique. Le shader calcule le rayon réfléchi et le rayon réfracté, et lit la couleur dans cette fonction.
8. **Comment la goutte devient-elle une fenêtre ?** Chaque point a une position sur la goutte et une position sur une boîte. J'interpole entre les deux avec `mix()` et une valeur de 0 à 1.
9. **Pourquoi Lenis ?** Il lisse le défilement sans remplacer celui du navigateur. Les ancres, le clavier et les lecteurs d'écran continuent de marcher.
10. **Comment gères-tu l'accessibilité ?** Navigation complète au clavier, lien « Aller au contenu », contrastes vérifiés, textes alternatifs, respect de `prefers-reduced-motion`. Lighthouse donne 100.
11. **Et la performance ?** Polices servies par le site et préchargées, 3D chargée à la demande, images chargées au survol, tree-shaking de Three.js. Je mesure avec Lighthouse.
12. **Comment évites-tu les fuites de mémoire ?** Chaque composant nettoie en partant : `gsap.context().revert()` pour les animations, `dispose()` pour la géométrie, le matériau et les textures 3D, retrait des écouteurs d'événements.
13. **Comment le site est-il déployé ?** GitHub Pages, sur un sous-domaine relié par un enregistrement DNS CNAME. Je construis le site, puis les fichiers générés sont publiés avec le dépôt. Un workflow GitHub Actions est prêt pour automatiser cette étape.
14. **Comment fonctionne le formulaire sans serveur ?** Il envoie les données à Basin, un service qui me transmet le message. reCAPTCHA v3 donne un jeton qui prouve que l'envoi vient d'un humain.
15. **Qu'est-ce qui a été le plus difficile ?** Une erreur à la navigation : la palette se fermait pendant qu'une page entrait, et Vue ne trouvait plus où insérer la page. Je l'ai corrigée en donnant à la page son propre conteneur dans `app.vue`.

## 7. Si on te demande comment tu as travaillé

Dis la vérité : tu as conçu le site avec Claude Code, un assistant de programmation. Tu as fixé la direction, les références, les choix techniques, et tu as validé chaque étape. C'est une façon de travailler courante aujourd'hui, et un recruteur la respecte si tu comprends le résultat.

Ce qui compte en entretien, c'est de savoir expliquer chaque brique. C'est le but de cette fiche.

## 8. Ce que tu dois savoir refaire seul

Relis ces fichiers, dans cet ordre. Ils sont courts et commentés en français.

1. `nuxt.config.ts` : toute la configuration du site.
2. `plugins/defilement.client.ts` : 19 lignes, Lenis et GSAP reliés.
3. `components/ListeProjets.vue` : une liste, un survol, une animation au défilement. C'est le composant le plus représentatif.
4. `app.vue` : la transition entre les pages.
5. `components/Palette.vue` : filtrer une liste et la piloter au clavier.
6. `shaders/forme.ts` : la partie la plus pointue. Retiens l'idée (déformer par du bruit, réfléchir, réfracter, mélanger), pas chaque ligne.

Trois exercices pour vérifier que tu maîtrises :
- changer la durée et la courbe d'une animation GSAP dans `ListeProjets.vue` ;
- ajouter une commande dans `Palette.vue` ;
- changer la couleur d'une lumière dans la fonction `decor()` de `shaders/forme.ts`.

## 9. Commandes utiles

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run generate
```

```bash
npm run racine
```

`dev` lance le site en local. `generate` le construit dans `.output/public`. `racine` le construit puis le copie à la racine du dépôt, là où GitHub Pages le sert.
