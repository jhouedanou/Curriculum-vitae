---
titre: Le QR code de votre application a expiré, et maintenant ?
description: Un QR code imprimé qui renvoie vers une page morte, sur un compte que plus personne n'ouvre. Comment je l'ai remplacé par un lien unique qui détecte Android ou iOS.
date: 2026-12-12T14:00:00Z
motscles: QR code expiré, application mobile Abidjan, développeur web freelance Abidjan, lien de téléchargement Android iOS, QR code dynamique
brouillon: non
---

Un QR code imprimé sur une affiche, un emballage ou un stand ne se corrige pas. Si le lien derrière cesse de fonctionner, tous les supports imprimés deviennent inutiles. C'est ce qui est arrivé à une marque pour qui je travaille : le QR code qui menait au téléchargement de son application mobile avait expiré.

Je suis [développeur web freelance à Abidjan](/), et ce problème touche beaucoup d'entreprises qui lancent une application. Voici ce qui s'était passé et comment je l'ai réglé.

## Pourquoi le QR code a cessé de marcher

Le QR code avait été créé sur un service en ligne de génération de QR codes. Ces services proposent souvent des QR codes « dynamiques » : le code ne contient pas l'adresse finale, mais une adresse courte du service, qui redirige vers la vraie destination. C'est pratique, on peut changer la destination sans réimprimer.

Le revers : la redirection dépend de l'abonnement. Quand la période d'essai ou l'abonnement s'arrête, l'adresse courte ne redirige plus. Dans ce cas, personne dans l'équipe n'avait les accès au compte pour le réactiver.

## La solution, un lien qui vous appartient

J'ai remplacé l'ancien code par un QR code unique qui pointe vers une adresse sur le domaine de la marque. Cette page détecte le téléphone du visiteur et l'envoie au bon magasin d'applications :

- Android vers le Google Play Store ;
- iPhone et iPad vers l'App Store ;
- un ordinateur vers une page qui présente l'application, avec les deux liens.

Le principe en JavaScript :

```js
const ua = navigator.userAgent || ''
const android = /android/i.test(ua)
const ios = /iphone|ipad|ipod/i.test(ua)

if (android) {
  window.location.replace('https://play.google.com/store/apps/details?id=com.exemple.app')
} else if (ios) {
  window.location.replace('https://apps.apple.com/app/id0000000000')
}
// sinon, on reste sur la page de présentation
```

On peut aussi faire la redirection côté serveur, ce qui évite d'attendre le chargement du JavaScript. Les deux marchent.

## Pourquoi c'est mieux

- Le QR code contient une adresse du domaine de la marque. Tant que le domaine est renouvelé, le code fonctionne.
- Si l'application change d'adresse dans un magasin, on modifie la page, pas les supports imprimés.
- Un seul QR code pour les deux systèmes. Plus besoin d'imprimer deux codes côte à côte avec « Android » et « iPhone » en dessous.
- On peut suivre le nombre de scans avec l'outil de statistiques du site, sans dépendre d'un service tiers.

## Générer le QR code lui-même

Un QR code « statique », qui contient directement l'adresse, n'expire jamais. On peut le générer avec n'importe quel outil, y compris en ligne de commande :

```bash
qrencode -o app.png -s 10 'https://www.exemple.com/app'
```

Je teste toujours le code imprimé sur plusieurs téléphones, Android et iPhone, avant de valider l'impression.

## Ma position

Un QR code qui part sur des milliers de supports imprimés doit pointer vers une adresse que l'entreprise contrôle. Je déconseille les QR codes dynamiques des services gratuits pour tout ce qui est imprimé en quantité. Le service peut changer ses conditions, et c'est vous qui payez la réimpression.

Vous lancez une application et vous préparez vos supports ? [Parlons-en](/#contact).

À lire aussi : [Supabase et l'erreur 403 sur une application terrain](/blog/application-web-sur-mesure-abidjan-supabase-rls/) et [nom de domaine perdu, ce qu'il faut faire](/blog/nom-de-domaine-perdu-cote-divoire/).
