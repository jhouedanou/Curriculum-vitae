---
titre: Passer un site Nuxt de Vercel à Cloudflare Pages
description: Bande passante, 500 builds par mois, fichiers _redirects et _headers, variables d'environnement, builds qui échouent sans bruit. Ce que je vérifie avant de déplacer un site Vue ou Nuxt.
date: 2026-12-12T14:00:00Z
maj: 2026-12-12T17:00:00Z
motscles: développeur Nuxt Abidjan, développeur Vue.js Abidjan, développeur web freelance Abidjan, Vercel vers Cloudflare Pages, hébergement site statique
brouillon: non
---

Passer un site Nuxt de Vercel à Cloudflare Pages se fait en une journée si le site est généré en statique. On génère le site avec `nuxt generate`, on recrée les variables d'environnement dans Cloudflare, on traduit `vercel.json` en fichiers `_redirects` et `_headers`, on teste sur l'adresse `*.pages.dev`, puis on bascule le domaine. En tant que développeur Nuxt à Abidjan, voici ce que je regarde avant de déplacer un site de l'un à l'autre, et les points qui cassent le plus souvent.

## Pourquoi changer

Vercel est souvent le premier choix pour héberger un site Vue ou Nuxt, parce qu'on connecte le dépôt GitHub et le site est en ligne. La limite arrive avec le trafic. D'après la [page de l'offre Hobby de Vercel](https://vercel.com/docs/plans/hobby), l'offre gratuite inclut les 100 premiers Go de transfert de données par mois. Et quand une équipe Hobby dépasse ses limites, les [règles d'usage de Vercel](https://vercel.com/docs/limits/fair-use-guidelines) disent qu'elle peut être mise en pause, et qu'il faut en général attendre 30 jours avant de réutiliser la fonction concernée.

Cloudflare Pages annonce sur [sa page de présentation](https://pages.cloudflare.com/) une bande passante illimitée et des requêtes statiques illimitées dans l'offre gratuite. Pour un site vitrine ou un blog généré en statique, la différence compte, parce que le site ne risque pas d'être coupé un jour de pic de visites.

Vérifiez toujours les conditions du moment sur les sites des deux services. Elles changent.

## Les limites de Cloudflare Pages à connaître

Illimité pour la bande passante ne veut pas dire sans limite du tout. La [page des limites de Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/) donne, pour l'offre gratuite :

- 500 builds par mois ;
- 20 000 fichiers au maximum par site ;
- 25 Mio au maximum par fichier.

Les 500 builds par mois suffisent pour un site vitrine. Ils peuvent manquer si chaque commit sur chaque branche déclenche un build d'aperçu. Les 25 Mio par fichier posent problème si une vidéo est stockée dans le dossier `public`. Dans ce cas, la vidéo doit aller ailleurs, sur un service fait pour ça.

## Avant la migration, savoir quel type de site on a

Un site Nuxt peut être :

- entièrement statique, généré avec `nuxt generate` ;
- rendu côté serveur, avec des routes API.

Le premier se déplace facilement, parce que Cloudflare Pages sert simplement le dossier `.output/public`. Le second demande le preset Cloudflare de Nitro (le moteur serveur de Nuxt) et des tests plus poussés, parce que l'environnement d'exécution de Cloudflare n'est pas Node.js et certaines bibliothèques ne fonctionnent pas.

```bash
# site statique
npx nuxt generate

# site avec rendu serveur
NITRO_PRESET=cloudflare-pages npx nuxt build
```

- `nuxt generate` produit des fichiers HTML pour chaque page, prêts à être servis tels quels.
- `NITRO_PRESET=cloudflare-pages` dit à Nitro de préparer le serveur pour l'environnement de Cloudflare au lieu de Node.js.

## 1. Recréer les variables d'environnement

Elles ne suivent pas le site. Il faut les recréer une par une dans le tableau de bord Cloudflare, pour la production et pour les aperçus. J'en fais la liste depuis Vercel avant de commencer, avec pour chacune l'environnement où elle sert.

Dans Nuxt, une variable qui doit être lue dans le navigateur passe par `runtimeConfig.public`. Si elle manque au moment du build, le site se construit quand même et la valeur est vide dans le navigateur. C'est le cas typique d'un formulaire de contact qui ne marche plus après la migration.

## 2. Traduire les redirections et les en-têtes

Le fichier `vercel.json` n'est pas lu par Cloudflare. Les redirections vont dans un fichier `_redirects`, les en-têtes HTTP dans un fichier `_headers`, tous les deux à la racine du dossier publié. Dans un projet Nuxt, je les mets dans le dossier `public`, qui est copié tel quel dans le dossier publié.

```text
# _redirects
/ancien-article   /blog/nouvel-article   301
```

```text
# _headers
/*
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
```

Trois détails de la [documentation des redirections de Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/redirects/) évitent des surprises.

- Sans code indiqué, la redirection est une 302, donc temporaire. Pour le référencement, il faut écrire `301` explicitement.
- Si plusieurs lignes ont la même source, c'est la première qui s'applique.
- Le fichier accepte 2 000 redirections statiques et 100 redirections dynamiques au maximum.

Je relis chaque règle de `vercel.json` et je la traduis. Une redirection oubliée, c'est une page qui perd son référencement.

## 3. Surveiller les builds qui échouent sans bruit

La version de Node.js utilisée pour le build n'est pas forcément la même que sur Vercel. Je la fixe avec une variable `NODE_VERSION` ou un fichier `.nvmrc`. Ensuite, je lis le journal du premier build jusqu'au bout, même s'il se termine en vert. Un build peut réussir et publier un site incomplet si une étape a échoué en silence, par exemple un script qui récupère des données et qui n'a pas pu se connecter.

## 4. Donner les autorisations GitHub

Cloudflare demande l'accès au dépôt via son application GitHub. Si le dépôt appartient à une organisation, il faut que l'organisation autorise l'application. Sans ça, le dépôt n'apparaît pas dans la liste.

## 5. Basculer le domaine

Je laisse le site tourner sur Vercel pendant que je teste la version Cloudflare sur son adresse `*.pages.dev`. Quand tout est bon, j'ajoute le domaine dans Cloudflare Pages et je change les enregistrements DNS. Je garde le projet Vercel quelques jours, au cas où.

## À retenir

- Le site statique se déplace facilement, le rendu serveur demande des tests.
- Les variables d'environnement sont à recréer à la main.
- `vercel.json` devient `_redirects` et `_headers`, avec `301` écrit explicitement.
- 500 builds par mois et 25 Mio par fichier dans l'offre gratuite de Cloudflare Pages.

## Ma position

Je ne déplace pas un site pour le plaisir de changer d'outil. Si un site tient dans l'offre gratuite de Vercel et que tout marche, je le laisse. Mais pour un projet dont le trafic grimpe, je préfère anticiper que subir une pause du compte. Donc voilà, le choix de l'hébergement fait partie du travail d'un [développeur web freelance à Abidjan](/), au même titre que le code.

Vous avez un site Vue ou Nuxt à héberger ou à déplacer ? [Écrivez-moi](/#contact).

À lire aussi : [changer d'hébergeur en Côte d'Ivoire sans casser son site](/blog/changer-hebergeur-site-web-cote-divoire/) et [Supabase et l'erreur 403 sur une application terrain](/blog/application-web-sur-mesure-abidjan-supabase-rls/).

**Sources :**

- [Vercel Hobby Plan](https://vercel.com/docs/plans/hobby), documentation Vercel
- [Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines), documentation Vercel
- [Cloudflare Pages](https://pages.cloudflare.com/), Cloudflare
- [Limits](https://developers.cloudflare.com/pages/platform/limits/), documentation Cloudflare Pages
- [Redirects](https://developers.cloudflare.com/pages/configuration/redirects/), documentation Cloudflare Pages
