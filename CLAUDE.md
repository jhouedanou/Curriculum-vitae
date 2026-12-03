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
- `index.html` : le portfolio (version classique, page d'accueil). `galerie.html` : la galerie circulaire, avec seulement les projets et le formulaire de contact. Un interrupteur dans l'en-tête relie les deux ; leurs boutons d'en-tête ont le même style.
- Années d'expérience : écrire « plusieurs années », jamais un total chiffré. Les années par compétence sont calculées (`job-bot/jobbot/experience.py`).
- CV visuel : les PDF `CV_visuel_*.pdf` n'ont pas de source dans le dépôt. Ne pas les refaire sans demande.
- CV Markdown et classiques : `python job-bot/outils/maj_experience.py --pdf`.
