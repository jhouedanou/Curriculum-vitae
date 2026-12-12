---
titre: Le QR code de votre application a expiré, et maintenant ?
description: Un QR code imprimé qui renvoie vers une page morte, sur un compte que plus personne n'ouvre. Comment je l'ai remplacé par un lien unique qui détecte Android ou iOS.
date: 2026-12-12T14:00:00Z
maj: 2026-12-12T17:00:00Z
motscles: QR code expiré, application mobile Abidjan, développeur web freelance Abidjan, lien de téléchargement Android iOS, QR code dynamique
brouillon: non
---

Un QR code imprimé sur une affiche, un emballage ou un stand ne se corrige pas. Si le lien derrière cesse de fonctionner, tous les supports imprimés deviennent inutiles. C'est ce qui est arrivé à une marque pour qui je travaille : le QR code qui menait au téléchargement de son application mobile avait expiré.

La réponse courte : on remplace le code par un QR code statique qui pointe vers une adresse sur votre propre domaine, et cette adresse envoie chaque téléphone vers le bon magasin d'applications. Le code imprimé ne dépend plus d'aucun abonnement.

Je suis [développeur web freelance à Abidjan](/), et ce problème touche beaucoup d'entreprises qui lancent une application. Voici ce qui s'était passé et comment je l'ai réglé, code compris.

## Pourquoi le QR code a cessé de marcher

Le QR code avait été créé sur un service en ligne de génération de QR codes. Ces services proposent souvent des QR codes « dynamiques » : le code ne contient pas l'adresse finale, mais une adresse courte du service, qui redirige vers la vraie destination. C'est pratique, on peut changer la destination sans réimprimer.

Le problème, c'est que la redirection dépend de l'abonnement. Quand la période d'essai ou l'abonnement s'arrête, l'adresse courte ne redirige plus. Dans ce cas, personne dans l'équipe n'avait les accès au compte pour le réactiver.

## Avant de commencer

Il vous faut :

- l'accès à l'hébergement ou à la configuration du serveur du site de la marque ;
- les deux adresses de l'application, celle du Google Play Store et celle de l'App Store ;
- deux téléphones pour les tests, un Android et un iPhone.

## 1. Créer un lien qui vous appartient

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

- `navigator.userAgent` est le texte que le navigateur envoie pour se décrire, avec le nom du système.
- Les deux lignes suivantes cherchent « android » ou « iphone », « ipad », « ipod » dans ce texte, sans tenir compte des majuscules.
- `window.location.replace` envoie vers le magasin sans laisser la page dans l'historique, donc le bouton retour ne ramène pas sur une page qui redirige à nouveau.
- Sans correspondance, le visiteur reste sur la page de présentation, avec les deux liens visibles.

**Attention :** les iPad récents peuvent se présenter comme un Mac dans ce texte. Ils arrivent alors sur la page de présentation, et c'est pour ça qu'elle doit toujours afficher les deux boutons.

## 2. Faire la redirection côté serveur

On peut aussi faire la redirection sur le serveur, avant même que la page s'affiche. Le visiteur n'attend pas le chargement du JavaScript. Avec Nginx, ça donne par exemple :

```nginx
location = /app {
    if ($http_user_agent ~* "android") {
        return 302 https://play.google.com/store/apps/details?id=com.exemple.app;
    }
    if ($http_user_agent ~* "iphone|ipad|ipod") {
        return 302 https://apps.apple.com/app/id0000000000;
    }
    try_files /app.html =404;
}
```

- `location = /app` ne s'applique qu'à l'adresse exacte `/app`.
- `$http_user_agent` contient le même texte que `navigator.userAgent` côté navigateur, et `~*` le compare sans tenir compte des majuscules.
- `return 302` fait une redirection temporaire. Je garde une 302 ici parce que la destination peut changer, et une redirection permanente serait gardée en mémoire par certains navigateurs.
- `try_files /app.html` affiche la page de présentation pour tous les autres visiteurs.

Les deux méthodes marchent. Je garde souvent le JavaScript en plus de la règle serveur, pour le cas où la page est servie par un hébergement où je ne peux pas toucher à la configuration.

## 3. Suivre les scans

Pour savoir combien de personnes scannent le code imprimé, j'ajoute des paramètres de campagne à l'adresse du QR code, par exemple `https://www.exemple.com/app?utm_source=affiche&utm_medium=qr`. L'outil de statistiques du site compte alors les visites qui viennent de l'affiche. Si vous imprimez plusieurs supports, chaque support peut avoir sa propre valeur de `utm_source`, et vous voyez lequel est le plus scanné.

## Pourquoi c'est mieux

- Le QR code contient une adresse du domaine de la marque. Tant que le domaine est renouvelé, le code fonctionne.
- Si l'application change d'adresse dans un magasin, on modifie la page, pas les supports imprimés.
- Un seul QR code pour les deux systèmes. Plus besoin d'imprimer deux codes côte à côte avec « Android » et « iPhone » en dessous.
- On peut suivre le nombre de scans avec l'outil de statistiques du site, sans dépendre d'un service tiers.

## 4. Générer le QR code lui-même

Un QR code « statique », qui contient directement l'adresse, n'expire jamais. On peut le générer avec n'importe quel outil, y compris en ligne de commande :

```bash
qrencode -o app.png -s 10 -l M 'https://www.exemple.com/app'
qrencode -t SVG -o app.svg -l M 'https://www.exemple.com/app'
```

- `-o` donne le nom du fichier créé.
- `-s 10` fixe la taille de chaque petit carré du code, en pixels, pour une image PNG assez grande.
- `-l M` choisit le niveau de correction d'erreur, c'est-à-dire la part du code qui peut être abîmée ou cachée sans empêcher la lecture. Les niveaux vont de `L` (le plus faible) à `H` (le plus fort). Un niveau plus fort rend le code plus dense.
- `-t SVG` produit un fichier vectoriel, que l'imprimeur peut agrandir sans perte de netteté.

Plus l'adresse est courte, moins le code est dense, et plus il se lit facilement de loin ou sur un petit support. C'est une autre raison de choisir une adresse comme `exemple.com/app` plutôt qu'un long lien de magasin.

Je laisse aussi une marge blanche autour du code, sans texte ni décor collé aux bords, parce que les téléphones ont besoin de ce vide pour repérer le code.

## 5. Tester avant d'imprimer

Je teste toujours le code imprimé sur plusieurs téléphones, Android et iPhone, avant de valider l'impression. Je teste sur une épreuve papier à la taille réelle, pas sur l'écran de l'ordinateur, et à la distance où les gens seront, par exemple à deux ou trois pas pour une affiche. Je vérifie aussi que le lien ouvre bien la fiche de l'application dans chaque magasin, et pas une autre version de l'application.

## À retenir

- Un QR code statique qui contient votre propre adresse n'expire pas tant que votre domaine est renouvelé.
- La redirection Android ou iPhone se fait sur votre page, dans le navigateur ou sur le serveur.
- Une page de présentation avec les deux liens reste nécessaire pour les ordinateurs et les cas que la détection rate.
- On teste sur papier, à la vraie taille, avant d'imprimer en quantité.

## Ma position

Donc voilà, un QR code qui part sur des milliers de supports imprimés doit pointer vers une adresse que l'entreprise contrôle. Je déconseille les QR codes dynamiques des services gratuits pour tout ce qui est imprimé en quantité. Le service peut changer ses conditions, et c'est vous qui payez la réimpression.

Vous lancez une application et vous préparez vos supports ? [Parlons-en](/#contact).

À lire aussi : [Supabase et l'erreur 403 sur une application terrain](/blog/application-web-sur-mesure-abidjan-supabase-rls/) et [nom de domaine perdu, ce qu'il faut faire](/blog/nom-de-domaine-perdu-cote-divoire/).
