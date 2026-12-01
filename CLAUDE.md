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

## Charte de ce dépôt

- Police : Figtree pour le texte. Caprasimo seulement pour les grands titres du portfolio.
- Graisses : 400 et 700.
- Tailles : 4 par support, pas plus.
- Couleurs : bleu nuit `#111522` et cuivre `#c27a5b`. Nuances : surface `#192236`, texte clair `#f3eee5`, texte doux `#a8adbb`. Sur fond blanc, le cuivre devient `#a85f3f` pour rester lisible.
- Bordures : seulement sur les champs de formulaire.
- Les tirets des dates (« 2017 – 2019 ») sont permis : ce ne sont pas des cadratins.

## Sources de vérité

- `job-bot/cv.yaml` et `cv_en.yaml` : contenu des CV.
- `projects-data.js` : projets du portfolio.
- Années d'expérience : écrire « plusieurs années », jamais un total chiffré. Les années par compétence sont calculées (`job-bot/jobbot/experience.py`).
- CV visuel : les PDF `CV_visuel_*.pdf` n'ont pas de source dans le dépôt. Ne pas les refaire sans demande.
- CV Markdown et classiques : `python job-bot/outils/maj_experience.py --pdf`.
