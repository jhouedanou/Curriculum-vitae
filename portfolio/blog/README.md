# Blog du portfolio

Les billets du blog vivent ici, un fichier `.md` par billet. Ils sont publiés sous `https://portfolio.houedanou.com/blog/<slug>/`.
Le blog n'a pas de lien dans le menu : il est trouvé par Google grâce au sitemap.

## Ajouter un billet

1. Créer `blog/mon-billet.md` (le nom du fichier donne l'adresse, sauf si `slug:` est rempli).
2. Mettre cet en-tête en haut du fichier :

```
---
titre: Développeur web freelance à Abidjan : combien coûte un site vitrine ?
description: 150 caractères environ, avec le mot clé principal. C'est le texte affiché par Google.
date: 2026-12-15T18:00:00Z
image: /blog/images/mon-billet.jpg
motscles: développeur web freelance Abidjan, création site web Abidjan
brouillon: non
---
```

3. Écrire le texte en Markdown : `##` et `###` pour les intertitres, listes `-`, liens `[texte](adresse)`, **gras**, *italique*, tableaux `| a | b |`. Chaque intertitre `##` entre dans le sommaire du billet.
4. Dans `portfolio/`, lancer `npm run racine`, puis commiter. Ou lancer l'action GitHub « Reconstruire le portfolio ».

Un billet avec `brouillon: oui`, ou daté dans le futur, n'est pas publié.
Les images vont dans `portfolio/public/blog/images/`.
Un fichier dont le nom commence par `_` est ignoré (modèle, notes).

Le flux RSS (`/blog/rss.xml`) et le sitemap se mettent à jour tout seuls au build.
Pour un billet sans sommaire, mettre un seul intertitre `##` ou aucun.
Le pied de page de toutes les pages contient aussi un court paragraphe de présentation pour le référencement (`components/Contact.vue`).
