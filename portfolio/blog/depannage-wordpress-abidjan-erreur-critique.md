---
titre: Erreur critique WordPress, comment je trouve la cause
description: « Il y a eu une erreur critique sur ce site. » Le journal de débogage, la mémoire PHP, un wp-config.php mal modifié, un .htaccess cassé. Ma méthode de dépannage à Abidjan.
date: 2026-12-12T14:00:00Z
maj: 2026-12-12T17:00:00Z
motscles: dépannage WordPress Abidjan, erreur critique WordPress, développeur web freelance Abidjan, erreur 500 WordPress, WP_DEBUG_LOG
brouillon: non
---

« Il y a eu une erreur critique sur ce site. » Ce message de WordPress ne dit rien de la cause, mais PHP l'a écrite quelque part. On active le journal de débogage dans `wp-config.php`, on recharge la page, et la ligne `PHP Fatal error` du fichier `wp-content/debug.log` donne le fichier et la ligne en cause. Quand on m'appelle pour un dépannage WordPress à Abidjan, je ne commence jamais par désactiver des extensions au hasard. Je commence par lire ce journal.

Voici ma méthode, avec des cas que j'ai rencontrés comme [développeur web freelance à Abidjan](/).

## Avant de commencer

Il faut un accès aux fichiers du site, en FTP, en SSH ou par le gestionnaire de fichiers de l'hébergeur. Sans cet accès, on ne peut ni lire le journal ni modifier `wp-config.php`, et l'administration de WordPress est souvent inaccessible elle aussi. Je fais une copie de `wp-config.php` avant toute modification.

## 1. Activer le journal de débogage

Dans `wp-config.php`, juste avant la ligne `/* That's all, stop editing! */` :

```php
define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );
define( 'WP_DEBUG_DISPLAY', false );
```

- `WP_DEBUG` active le mode débogage de WordPress.
- `WP_DEBUG_LOG` écrit les erreurs dans le fichier `wp-content/debug.log`.
- `WP_DEBUG_DISPLAY` à `false` évite d'afficher les erreurs aux visiteurs. D'après la [documentation de WordPress sur le débogage](https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/), ces deux réglages ne fonctionnent que si `WP_DEBUG` est activé.

Je recharge la page qui plante, puis je lis la fin du fichier :

```bash
tail -n 50 wp-content/debug.log
```

La ligne qui commence par `PHP Fatal error` donne presque toujours le fichier et la ligne en cause. Une fois le problème réglé, je remets `WP_DEBUG` à `false` et je supprime le fichier `debug.log`, qui peut contenir des chemins et des informations sur le serveur que n'importe qui pourrait lire à l'adresse `/wp-content/debug.log`.

## 2. Cas de la mémoire PHP épuisée

Sur un site construit avec Elementor, l'éditeur plantait avec ce message :

```text
Allowed memory size of 134217728 bytes exhausted
```

134217728 octets, c'est 128 Mo. Elementor en demandait plus. J'ai augmenté la limite dans `wp-config.php` :

```php
define( 'WP_MEMORY_LIMIT', '256M' );
```

D'après la [documentation de `wp-config.php`](https://developer.wordpress.org/advanced-administration/wordpress/wp-config/), WordPress essaie par défaut de monter la mémoire de PHP à 40 Mo pour un site simple et 64 Mo pour un multisite. Il existe aussi `WP_MAX_MEMORY_LIMIT`, qui fixe la mémoire disponible pour les tâches de l'administration, plus gourmandes.

Cette valeur ne peut pas dépasser la limite fixée par l'hébergeur (`memory_limit` dans la configuration PHP). Si elle est plus basse, il faut la monter dans le panneau d'hébergement ou demander à l'hébergeur. Pour connaître la limite réelle :

```bash
php -r 'echo ini_get("memory_limit"), PHP_EOL;'
```

**Attention :** la version de PHP en ligne de commande n'est pas toujours celle qui sert le site. En cas de doute, la page **Outils** > **Santé du site** > **Informations** de WordPress affiche la limite vue par le site.

## 3. Cas d'un wp-config.php qui fait planter tout le site

Sur un autre site, l'erreur critique était devenue une erreur 500 sur toutes les pages, même la page de connexion. Le journal montrait une fonction appelée trop tôt dans `wp-config.php`. Quelqu'un avait ajouté des `add_filter()` dans ce fichier, en suivant un tutoriel.

`wp-config.php` est chargé avant WordPress, donc les fonctions de WordPress, comme `add_filter`, n'y existent pas encore. La solution est de retirer ces lignes de `wp-config.php`. Si elles sont utiles, leur place est dans une petite extension dédiée (un fichier dans `wp-content/mu-plugins/`), où elles fonctionnent normalement.

Ma règle : `wp-config.php` ne contient que des `define()` et les réglages de connexion à la base. Tout le reste va dans une extension ou dans le thème enfant.

## 4. Cas du .htaccess

Une erreur 500 sans aucune ligne dans `debug.log` vient souvent du serveur web, avant même que PHP démarre. Le premier suspect est le `.htaccess`. Je le renomme, je recharge la page :

```bash
mv .htaccess .htaccess.bak
```

Si le site revient, je recrée un `.htaccess` propre avec les règles de base de WordPress, puis je réajoute les règles supplémentaires une par une pour trouver celle qui casse. Le journal d'erreurs du serveur web, souvent accessible dans le panneau de l'hébergeur, dit aussi quelle ligne pose problème.

## 5. Cas d'une extension ou du thème

Si le journal pointe vers `wp-content/plugins/nom-extension/`, je désactive cette extension seule. Sans accès à l'administration, je renomme son dossier :

```bash
mv wp-content/plugins/nom-extension wp-content/plugins/nom-extension.off
```

WordPress ne trouve plus l'extension et la désactive au prochain chargement. Avec WP-CLI, c'est plus propre :

```bash
wp plugin deactivate nom-extension
```

Même chose pour un thème. WordPress repasse sur un thème par défaut si le thème actif est introuvable, à condition qu'un thème par défaut soit encore installé.

Une cause fréquente de ce cas est une mise à jour de PHP faite par l'hébergeur. Une extension qui n'a pas été mise à jour depuis des années peut utiliser une fonction qui n'existe plus dans la nouvelle version. Le journal le dit avec un message du type `Call to undefined function`.

## Le mode de récupération

Depuis la version 5.2, WordPress envoie un e-mail à l'adresse de l'administrateur avec un lien de récupération quand une erreur critique survient. Ce lien permet de se connecter et de désactiver l'extension fautive. Vérifiez les spams. Mais si l'adresse administrateur n'est plus utilisée, ce qui arrive souvent sur les sites livrés il y a longtemps, l'e-mail ne sert à rien. C'est une bonne raison de vérifier cette adresse dans **Réglages** > **Général** dès aujourd'hui.

## À retenir

- Activer `WP_DEBUG_LOG` et lire `debug.log` avant de toucher aux extensions.
- Supprimer `debug.log` et désactiver le débogage une fois le problème réglé.
- `wp-config.php` ne contient que des `define()`.
- Une erreur 500 sans ligne dans le journal oriente vers le `.htaccess`.

## Ma position

Une erreur critique se règle presque toujours en lisant un fichier de log, pas en devinant. Je vois encore des sites où l'on a désactivé toutes les extensions, perdu des réglages, et le problème venait d'une ligne dans `wp-config.php`. Donc voilà, activer le journal prend deux minutes, et c'est par là que je commence, à chaque fois.

Votre site WordPress affiche une erreur critique ? [Écrivez-moi](/#contact).

À lire aussi : [un VPS WordPress saturé par Redis](/blog/redis-plein-maintenance-wordpress-abidjan/) et [récupérer son référencement après un piratage](/blog/referencement-apres-piratage-site-ivoirien/).

**Sources :**

- [Debugging in WordPress](https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/), WordPress Developer Resources
- [Editing wp-config.php](https://developer.wordpress.org/advanced-administration/wordpress/wp-config/), WordPress Developer Resources
