# Règles pour ce dépôt

Réponds en français facile, de façon brève et précise.

## Design : règles anti-slop

Ne pas :
- utiliser Inter
- utiliser Instrument Serif
- utiliser Geist
- utiliser une police monospace
- utiliser de tirets cadratins
- ajouter des pastilles
- ajouter des bordures partout
- animer des éléments
- créer des illustrations au trait complexes
- ajouter de microtexte sous les composants d'interface
- utiliser d'autres graisses que Regular et Bold
- utiliser plus de 4 tailles de texte
- utiliser plus de 2 couleurs et 3 nuances
- utiliser des séparateurs

## Exception : le nouveau portfolio (`portfolio/`)

Les règles anti-slop ci-dessus ne s'appliquent pas au dossier `portfolio/` (site Nuxt 3, GSAP, Lenis, Three.js). Deux règles restent valables partout : écrire « plusieurs années » et ne pas utiliser de tirets cadratins.

Le portfolio suit les skills anti-slop installés dans `.claude/skills/anti-slop-*` (mode « pendant »). Les choix gardés et leurs raisons sont dans `portfolio/AUDIT-ANTISLOP.md` : thème sombre seul, forme 3D, Lenis, aperçu au survol. Pas d'animation d'entrée du texte, pas d'écran de chargement, pas de police monospace, cibles tactiles de 44 px au moins.

Exception voulue : l'ouverture du logo JL (`Ouverture.vue`). Le logo se dessine puis s'ouvre sur l'accueil en 2,6 s environ. Elle se joue une fois par visite, seulement à l'arrivée sur l'accueil, jamais avec « moins de mouvement », avec un bouton « Passer ». Le carrousel « Projets choisis » (`ListeProjets.vue`) bouge seulement quand le visiteur fait défiler ou clique.

Effets ajoutés à la demande du propriétaire (références : mag28.com et copingwithcapitalism.com) :
- `Volet.vue` : dans l'accroche, les captures des projets se remplacent par un volet qui monte, toutes les 3,5 s. C'est le seul effet qui bouge sans action du visiteur : bouton Pause, arrêt au survol, au focus et hors de l'écran, coupé en mode « moins de mouvement ».
- `Bande.vue`, spirale de `Services.vue`, arcs de `Carte.vue` : ils suivent seulement le défilement.
- Sept familles d'effets, toutes liées à une action du visiteur et coupées en mode « moins de mouvement » (détail dans `portfolio/AUDIT-ANTISLOP.md`) :
  - `Relais.vue` : une section reste en place pendant que la suivante monte par-dessus (ordinateur). Les sections fixées qui ajoutent de la hauteur gardent `refreshPriority: 1`.
  - Transitions entre pages : API View Transitions (`experimental.viewTransition`), image partagée avec `partir` (`composables/useVoyage.ts`) et la classe `voyage`.
  - `composables/useDefilement.ts` : parallaxe (`data-parallaxe`, 8 % au plus) et trait sous le mot en italique des titres `h2`.
  - `Curseur.vue` lit `data-curseur` : `voir`, `glisser`, `lien`, `aimant`.
  - Micro-interactions partagées dans `assets/css/base.css`, moins de 300 ms.
- Blog : `data/blog.json` est écrit au build par `portfolio/scripts-blog.mjs` (flux https://houedanou.com/feed.xml). L'action `blog-quotidien` reconstruit et commite sur `main` chaque soir, seulement s'il y a de nouveaux articles.
- Blog du portfolio : un fichier `.md` par billet dans `portfolio/blog/` (mode d'emploi : `portfolio/blog/README.md`). `portfolio/scripts-articles.mjs` écrit au build la liste `data/articles.json` (sans le texte), un fichier par billet dans `data/billets/` et le flux `public/blog/rss.xml`. Pages `/blog/` et `/blog/<slug>/`, volontairement absentes du menu et de la palette : elles sont dans le sitemap pour Google. L'action `reconstruire` publie dès qu'un billet est poussé sur `main` ; un billet daté dans le futur paraît le soir de sa date (action `blog-quotidien`).
- Langues : français, anglais, mandarin (`/zh/`, caractères simplifiés) et cantonais (`/yue/`, caractères traditionnels). `t(fr, en)` cherche le chinois dans `data/langues/zh.ts` et `yue.ts`, avec le texte français comme clé ; sans traduction, l'anglais s'affiche. `tp(projet, champ)` donne le texte d'un projet. Après un changement de texte français ou un nouveau projet, lancer `node scripts-langues.mjs` dans `portfolio/` : il liste les oublis. Les phrases avec un prix ont leur chinois dans la page (3e et 4e textes de `t`). Le blog reste en français. Langue de départ (`scripts-langue.ts`) : choix du visiteur (le chinois choisi à la main vaut pour la visite seulement ; ouvrir `/zh/` ne garde rien), sinon langue du navigateur, sinon fuseau horaire de Chine, de Hong Kong ou de Macao. En chinois : polices du système, pas d'italique.
- Carte : `data/carte.json` est écrit au build par `portfolio/scripts-carte.mjs` (d3 au build seulement). Les pays des clients y sont listés à la main, seulement quand la fiche du projet les cite.

## Charte de ce dépôt

- Police : Figtree pour le texte. Caprasimo seulement pour les grands titres du portfolio.
- Graisses : 400 et 700.
- Tailles : 4 par support, pas plus.
- Couleurs : le thème du portfolio est le design system. Bleu nuit `#111522`, surface `#192236`, papier `#202b43`, texte clair `#f3eee5`, texte doux `#a8adbb`, cuivre `#c27a5b` et `#e0a083`, lavande `#8994e4` et `#b8beff`. Ne pas ajouter d'autres couleurs. Cette palette remplace, pour ce dépôt, la limite « 2 couleurs et 3 nuances ».
- Bordures : seulement sur les champs de formulaire.
- Mouvement : la galerie tourne seulement quand le visiteur agit (molette, glisser, flèches). Les animations décoratives restent interdites.
- Les tirets des dates (« 2017 – 2019 ») sont permis : ce ne sont pas des cadratins.

## Sources de vérité

- `job-bot/cv.yaml` et `cv_en.yaml` : contenu des CV.
- `projects-data.js` : projets du portfolio. `portfolio/data/projets.ts` le lit sans rien recopier.
- Portfolio en ligne : les sources sont dans `portfolio/` (Nuxt 3). Les fichiers `index.html`, `200.html`, `404.html`, `actifs/`, `projets/`, `cas/` à la racine sont **construits** : ne pas les modifier à la main. Après un changement dans `portfolio/` ou `projects-data.js`, lancer `npm run racine` dans `portfolio/`, puis commiter.
- `developpeur-web-freelance-abidjan/` (source : `portfolio/pages/developpeur-web-freelance-abidjan.vue`) : page de service « engager un développeur freelance à Abidjan » (méthode, étapes, devis). Absente du menu, liée depuis Services, la page tarifs et le pied de page, présente dans le sitemap. Construite : ne pas la modifier à la main. Pas d'avis clients inventés.
- Référencement : un sujet par page. La recherche « développeur web freelance à Abidjan » va dans le titre de l'accueil seulement. `/creation-site-web/` vise « création de site web à Abidjan », le blog les conseils, chaque fiche projet son projet. Les textes `alt` décrivent l'image. Les liens internes finissent par `/`.
- `portfolio/data/tarifs.ts` : prix validés par le propriétaire, lus par la page tarifs et la page de service. Les bases du référencement sont comprises dans chaque site. La maquette (site simple), chaque langue en plus et la maintenance après la livraison (hébergement compris) sont payantes.
- `essai/` (source : `portfolio/pages/essai.vue`) : page d'essai d'un template Scrolltide, sans lien depuis le site, non indexée. Construite elle aussi : ne pas la modifier à la main.
- `.claude/skills/scrolltide-ai-studio/` : skill Scrolltide AI Studio (tiers, licence dans le dossier). Ses templates sont en React : les porter en Vue dans `portfolio/`, avec la palette du dépôt.
- `.claude/skills/site-vivant/` : skill maison. Il décrit les sept familles d'effets du portfolio (règles, modèles de code, pièges, tests) pour les reprendre sur d'autres sites.
- `classique.html` (ancien portfolio) et `galerie.html` (galerie circulaire) : retirés du portfolio, sans lien depuis le site. Ne pas remettre ces liens. `portfolio-vr.html` : le mode VR.
- Années d'expérience : écrire « plusieurs années », jamais un total chiffré. Les années par compétence sont calculées (`job-bot/jobbot/experience.py`).
- CV visuel et CV ATS (`CV_visuel_*.pdf`, `CV_ATS_*.pdf`) : `python job-bot/outils/cv_visuel.py`. Textes et ordre des projets dans `job-bot/cv_visuel.yaml`, mise en page dans `job-bot/templates/cv_visuel.html`. Liens de téléchargement : `portfolio/composables/useCv.ts` (rubrique Contact et palette). Le CV visuel suit le style du portfolio et du blog (Fraunces pour les titres, Figtree pour le texte), à la demande du propriétaire.
- CV Markdown et classiques : `python job-bot/outils/maj_experience.py --pdf`.
