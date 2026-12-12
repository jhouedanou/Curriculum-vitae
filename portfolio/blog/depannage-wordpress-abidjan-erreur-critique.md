---
titre: Erreur critique WordPress, comment je trouve la cause
description: « Il y a eu une erreur critique sur ce site. » Le journal de débogage, la mémoire PHP, un wp-config.php mal modifié, un .htaccess cassé. Ma méthode de dépannage à Abidjan.
date: 2026-12-12T14:00:00Z
motscles: dépannage WordPress Abidjan, erreur critique WordPress, développeur web freelance Abidjan, erreur 500 WordPress, WP_DEBUG_LOG
brouillon: non
---

« Il y a eu une erreur critique sur ce site. » Ce message WordPress ne dit rien de la cause. Il peut venir d'une extension, du thème, de la mémoire du serveur ou d'un fichier de configuration modifié à la main. Quand on m'appelle pour un dépannage WordPress à Abidjan, je ne commence jamais par désactiver des extensions au hasard. Je commence par lire ce que PHP a écrit.

Voici ma méthode, avec des cas que j'ai rencontrés comme [développeur web freelance à Abidjan](/).

## Étape 1, activer le journal de débogage

Dans `wp-config.php`, juste avant la ligne `/* That's all, stop editing! */` :

```php
define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );
define( 'WP_DEBUG_DISPLAY', false );
```

`WP_DEBUG_DISPLAY` à `false` évite d'afficher les erreurs aux visiteurs. Elles sont écrites dans `wp-content/debug.log`. Je recharge la page qui plante, puis je lis la fin du fichier :

```bash
tail -n 50 wp-content/debug.log
```

La ligne qui commence par `PHP Fatal error` donne presque toujours le fichier et la ligne en cause. Une fois le problème réglé, je remets `WP_DEBUG` à `false` et je supprime le fichier `debug.log`, qui peut contenir des chemins et des informations sur le serveur.

## Cas 1, la mémoire PHP épuisée

Sur un site construit avec Elementor, l'éditeur plantait avec ce message :

```text
Allowed memory size of 134217728 bytes exhausted
```

134217728 octets, c'est 128 Mo. Elementor en demandait plus. J'ai augmenté la limite dans `wp-config.php` :

```php
define( 'WP_MEMORY_LIMIT', '256M' );
```

Cette valeur ne peut pas dépasser la limite fixée par l'hébergeur (`memory_limit` dans la configuration PHP). Si elle est plus basse, il faut la monter dans le panneau d'hébergement ou demander à l'hébergeur.

## Cas 2, un wp-config.php qui fait planter tout le site

Sur un autre site, l'erreur critique était devenue une erreur 500 sur toutes les pages, même la page de connexion. Le journal montrait une fonction appelée trop tôt dans `wp-config.php`. Quelqu'un avait ajouté des `add_filter()` dans ce fichier, en suivant un tutoriel.

`wp-config.php` est chargé avant WordPress. Les fonctions de WordPress, comme `add_filter`, n'y existent pas encore. La solution : retirer ces lignes de `wp-config.php`. Si elles sont utiles, leur place est dans une petite extension dédiée (un fichier dans `wp-content/mu-plugins/`), où elles fonctionnent normalement.

Ma règle : `wp-config.php` ne contient que des `define()` et les réglages de connexion. Tout le reste va dans une extension ou dans le thème enfant.

## Cas 3, le .htaccess

Une erreur 500 sans aucune ligne dans `debug.log` vient souvent du serveur web, avant même que PHP démarre. Le premier suspect est le `.htaccess`. Je le renomme, je recharge la page :

```bash
mv .htaccess .htaccess.bak
```

Si le site revient, je recrée un `.htaccess` propre avec les règles de base de WordPress, puis je réajoute les règles supplémentaires une par une pour trouver celle qui casse.

## Cas 4, une extension ou le thème

Si le journal pointe vers `wp-content/plugins/nom-extension/`, je désactive cette extension seule. Sans accès à l'administration, je renomme son dossier :

```bash
mv wp-content/plugins/nom-extension wp-content/plugins/nom-extension.off
```

Avec WP-CLI, c'est plus propre :

```bash
wp plugin deactivate nom-extension
```

Même chose pour un thème : WordPress repasse sur un thème par défaut si le thème actif est introuvable.

## Le mode de récupération

Depuis la version 5.2, WordPress envoie un e-mail à l'adresse de l'administrateur avec un lien de récupération quand une erreur critique survient. Ce lien permet de se connecter et de désactiver l'extension fautive. Vérifiez les spams. Mais si l'adresse administrateur n'est plus utilisée, ce qui arrive souvent sur les sites livrés il y a longtemps, l'e-mail ne sert à rien.

## Ma position

Une erreur critique se règle presque toujours en lisant un fichier de log, pas en devinant. Je vois encore des sites où l'on a désactivé toutes les extensions, perdu des réglages, et le problème venait d'une ligne dans `wp-config.php`. Activer le journal prend deux minutes. C'est par là que je commence, à chaque fois.

Votre site WordPress affiche une erreur critique ? [Écrivez-moi](/#contact).

À lire aussi : [un VPS WordPress saturé par Redis](/blog/redis-plein-maintenance-wordpress-abidjan/) et [récupérer son référencement après un piratage](/blog/referencement-apres-piratage-site-ivoirien/).
