---
titre: Maintenance WordPress à Abidjan, Redis à 10 Go sur un VPS
description: Un VPS WordPress saturé par Redis, 10,74 Go et 39,6 millions de clés. Le diagnostic, les trois réglages appliqués et ce que je surveille depuis.
date: 2026-12-12T14:00:00Z
maj: 2026-12-12T17:00:00Z
motscles: maintenance site wordpress Abidjan, développeur web freelance Abidjan, redis mémoire pleine, VPS WordPress
brouillon: non
---

Redis plein sur un serveur WordPress, la réponse courte : on limite sa mémoire avec `maxmemory`, on choisit `allkeys-lru` pour qu'il supprime lui-même les clés les moins utilisées, et on coupe les sauvegardes sur disque s'il ne sert que de cache. C'est ce que j'ai fait le 20 août 2026 sur un VPS que je maintiens pour un client, et c'est le genre d'intervention que je fais en tant que [développeur web freelance à Abidjan](/) quand un site ralentit sans raison visible.

Voici le diagnostic et les réglages, commandes comprises.

## Le serveur et ce qui se passait

Le serveur est un VPS sous AlmaLinux 9, avec CyberPanel, LiteSpeed, MariaDB et Redis. Il fait tourner des sites WordPress, dont un site d'actualité qui reçoit beaucoup de visites. Redis y sert de cache objet, c'est-à-dire qu'il garde en mémoire le résultat des requêtes à la base de données pour que WordPress n'ait pas à les refaire à chaque page.

En pleine intervention sur ce serveur, je regarde l'état de Redis avec deux commandes.

```bash
redis-cli info memory | grep used_memory_human
redis-cli info keyspace
```

- La première affiche la mémoire utilisée par Redis, dans une unité lisible.
- La seconde affiche, pour chaque base, le nombre de clés (`keys`) et le nombre de clés qui ont une date d'expiration (`expires`).

Résultat : 10,74 Go de mémoire utilisée et environ 39,6 millions de clés dans la base 0. Sur ces 39,6 millions, à peu près 58 avaient une durée de vie (TTL). Tout le reste était là pour toujours.

## Pourquoi Redis grossit sans s'arrêter

Redis garde tout ce qu'on lui confie tant qu'on ne lui dit pas quoi faire quand la mémoire manque. D'après la [documentation de Redis sur l'éviction](https://redis.io/docs/latest/develop/reference/eviction/), la valeur par défaut de `maxmemory` est zéro sur les systèmes 64 bits, ce qui veut dire pas de limite. Si l'extension de cache objet de WordPress écrit des clés sans date d'expiration, elles s'empilent. Un site d'actualité génère beaucoup de pages, de requêtes et de transients (ces données temporaires que WordPress et les extensions stockent), donc beaucoup de clés.

Le serveur ne plante pas d'un coup. Il ralentit, la mémoire libre baisse, et le jour où MariaDB ou PHP ont besoin de place, c'est la page blanche ou l'erreur 500.

Pour voir la mémoire de tout le serveur, et pas seulement celle de Redis :

```bash
free -h
```

La colonne `available` dit combien de mémoire reste vraiment disponible pour les autres programmes.

## Choisir la bonne politique d'éviction

L'éviction, c'est ce que Redis fait quand il atteint son plafond. La documentation liste plusieurs politiques, et le choix compte.

- `noeviction` ne supprime rien et renvoie une erreur quand on essaie d'ajouter des données. Pour un cache WordPress, ça veut dire des erreurs côté site.
- `allkeys-lru` supprime les clés les moins récemment utilisées, qu'elles aient un TTL ou pas.
- `volatile-lru` supprime les clés les moins récemment utilisées, mais seulement parmi celles qui ont un TTL.

Sur ce serveur, `volatile-lru` n'aurait servi à rien, puisque seulement 58 clés sur 39,6 millions avaient un TTL. Redis n'aurait presque rien eu à supprimer. C'est pour ça que j'ai pris `allkeys-lru`, que la documentation recommande aussi comme bon choix par défaut.

## Les trois réglages appliqués

Dans le fichier de configuration de Redis (sur AlmaLinux, souvent `/etc/redis/redis.conf` ou `/etc/redis.conf`), j'ai mis :

```conf
maxmemory 1gb
maxmemory-policy allkeys-lru
save ""
```

- `maxmemory 1gb` fixe un plafond. Redis ne dépassera plus 1 Go.
- `maxmemory-policy allkeys-lru` lui dit quoi faire au plafond, supprimer les clés les moins récemment utilisées.
- `save ""` coupe l'écriture de l'instantané RDB sur le disque. Redis sert ici de cache. Si on le perd, WordPress le reconstruit. Inutile de faire travailler le disque pour sauvegarder 10 Go de cache.

On peut aussi appliquer les deux premiers à chaud, sans redémarrer :

```bash
redis-cli config set maxmemory 1gb
redis-cli config set maxmemory-policy allkeys-lru
```

Puis les écrire dans le fichier pour qu'ils survivent au prochain redémarrage.

**Attention :** si Redis sert aussi à autre chose qu'au cache sur ce serveur, par exemple des files d'attente ou des sessions d'une application Laravel, `allkeys-lru` peut supprimer des données dont l'application a besoin. Dans ce cas, il vaut mieux une instance Redis séparée pour le cache.

## Vérifier que c'est réglé

```bash
redis-cli config get maxmemory
redis-cli config get maxmemory-policy
redis-cli info keyspace
redis-cli info stats | grep evicted_keys
```

- Les deux premières confirment que les réglages sont actifs.
- La troisième montre le nombre de clés.
- La dernière compte les clés que Redis a supprimées depuis son démarrage. Si ce nombre monte, l'éviction fonctionne.

Après le réglage, le nombre de clés est retombé à 22,5 millions, et la mémoire ne pouvait plus dépasser le plafond. Les sites ont continué à tourner, sans coupure.

## Éviter que ça revienne

- Toujours fixer `maxmemory` à l'installation de Redis. Je le fais maintenant sur chaque serveur que je prépare.
- Regarder `info keyspace` à chaque passage de maintenance. Un nombre de clés qui monte sans redescendre est un signal.
- Ne pas écraser le fichier de configuration complet avec un `cat > redis.conf`. Il contient des réglages par défaut utiles, comme `supervised systemd`. Modifier ligne par ligne avec `sed` ou à la main.

## À retenir

- Sans `maxmemory`, Redis n'a pas de limite sur un serveur 64 bits.
- `allkeys-lru` convient à un cache dont les clés n'ont pas de TTL, `volatile-lru` non.
- `save ""` évite d'écrire sur le disque un cache qu'on peut reconstruire.
- `info stats` et `evicted_keys` montrent que l'éviction travaille.

## Ce que ça dit de la maintenance WordPress

Un site WordPress lent n'a pas toujours un problème de thème ou d'extension. Ici, le site était bien construit, et c'est le serveur qui manquait de mémoire. La maintenance d'un site, c'est aussi regarder ce qui tourne derrière, PHP, la base de données, le cache. Donc voilà, je préfère passer dix minutes par mois sur ces chiffres que deux jours à remettre un site en ligne après une panne.

Si votre site WordPress ralentit à Abidjan ou ailleurs en Côte d'Ivoire, et que personne ne regarde le serveur, [écrivez-moi](/#contact).

À lire aussi : [le nettoyage complet d'un site WordPress piraté](/blog/referencement-apres-piratage-site-ivoirien/) et [changer d'hébergeur sans casser son site](/blog/changer-hebergeur-site-web-cote-divoire/).

**Sources :**

- [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/), documentation Redis
