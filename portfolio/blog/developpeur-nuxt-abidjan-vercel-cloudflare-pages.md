---
titre: Passer un site Nuxt de Vercel à Cloudflare Pages
description: Bande passante gratuite, fichiers _redirects et _headers, variables d'environnement, builds qui échouent sans bruit. Ce que je vérifie avant de déplacer un site Vue ou Nuxt.
date: 2026-12-12T14:00:00Z
motscles: développeur Nuxt Abidjan, développeur Vue.js Abidjan, développeur web freelance Abidjan, Vercel vers Cloudflare Pages, hébergement site statique
brouillon: non
---

Vercel est souvent le premier choix pour héberger un site Vue ou Nuxt : on connecte le dépôt GitHub et le site est en ligne. Mais quand le trafic monte, l'offre gratuite atteint ses limites. Cloudflare Pages devient alors une option sérieuse. En tant que développeur Nuxt à Abidjan, voici ce que je regarde avant de déplacer un site de l'un à l'autre.

## Pourquoi changer

La raison principale est la bande passante. L'offre gratuite de Vercel (Hobby) inclut un volume de transfert limité chaque mois, de l'ordre de 100 Go, et elle est réservée aux projets non commerciaux. Cloudflare Pages ne compte pas la bande passante pour les fichiers statiques. Pour un site vitrine ou un blog généré en statique, la différence compte.

Vérifiez toujours les conditions du moment sur les sites des deux services. Elles changent.

## Avant la migration, savoir quel type de site on a

Un site Nuxt peut être :

- entièrement statique, généré avec `nuxt generate` ;
- rendu côté serveur, avec des routes API.

Le premier se déplace facilement : Cloudflare Pages sert le dossier `.output/public`. Le second demande le preset Cloudflare de Nitro (le moteur serveur de Nuxt) et des tests plus poussés, parce que l'environnement d'exécution de Cloudflare n'est pas Node.js et certaines bibliothèques ne fonctionnent pas.

```bash
# site statique
npx nuxt generate

# site avec rendu serveur
NITRO_PRESET=cloudflare-pages npx nuxt build
```

## Les quatre points qui cassent le plus souvent

### Les variables d'environnement

Elles ne suivent pas le site. Il faut les recréer une par une dans le tableau de bord Cloudflare, pour la production et pour les aperçus. J'en fais la liste depuis Vercel avant de commencer.

### Les redirections et les en-têtes

Le fichier `vercel.json` n'est pas lu par Cloudflare. Les redirections vont dans un fichier `_redirects`, les en-têtes HTTP dans un fichier `_headers`, tous les deux à la racine du dossier publié.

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

Je relis chaque règle de `vercel.json` et je la traduis. Une redirection oubliée, c'est une page qui perd son référencement.

### Les builds qui échouent sans bruit

La version de Node.js utilisée pour le build n'est pas forcément la même. Je la fixe avec une variable `NODE_VERSION` ou un fichier `.nvmrc`. Ensuite, je lis le journal du premier build jusqu'au bout, même s'il se termine en vert. Un build peut réussir et publier un site incomplet si une étape a échoué en silence.

### Les autorisations GitHub

Cloudflare demande l'accès au dépôt via son application GitHub. Si le dépôt appartient à une organisation, il faut que l'organisation autorise l'application. Sans ça, le dépôt n'apparaît pas dans la liste.

## Basculer le domaine

Je laisse le site tourner sur Vercel pendant que je teste la version Cloudflare sur son adresse `*.pages.dev`. Quand tout est bon, j'ajoute le domaine dans Cloudflare Pages et je change les enregistrements DNS. Je garde le projet Vercel quelques jours, au cas où.

## Ma position

Je ne déplace pas un site pour le plaisir de changer d'outil. Si un site tient dans l'offre gratuite de Vercel et que tout marche, je le laisse. Mais pour un projet commercial ou un site dont le trafic grimpe, je préfère anticiper que recevoir une facture ou une coupure. Le choix de l'hébergement fait partie du travail d'un [développeur web freelance à Abidjan](/), au même titre que le code.

Vous avez un site Vue ou Nuxt à héberger ou à déplacer ? [Écrivez-moi](/#contact).

À lire aussi : [changer d'hébergeur en Côte d'Ivoire sans casser son site](/blog/changer-hebergeur-site-web-cote-divoire/) et [Supabase et l'erreur 403 sur une application terrain](/blog/application-web-sur-mesure-abidjan-supabase-rls/).
