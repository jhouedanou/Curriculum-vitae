---
titre: Maintenance WordPress à Abidjan, Redis à 10 Go sur un VPS
description: Un VPS WordPress saturé par Redis, 10,74 Go et 39,6 millions de clés. Le diagnostic, les trois réglages appliqués et ce que je surveille depuis.
date: 2026-12-12T14:00:00Z
motscles: maintenance site wordpress Abidjan, développeur web freelance Abidjan, redis mémoire pleine, VPS WordPress
brouillon: non
---

Redis plein sur un serveur WordPress, la réponse courte : on limite sa mémoire avec `maxmemory`, on choisit `allkeys-lru` pour qu'il jette lui-même les clés les moins utilisées, et on coupe les sauvegardes sur disque s'il ne sert que de cache. C'est ce que j'ai fait le 20 août 2026 sur un VPS que je maintiens pour un client, et c'est le genre d'intervention que je fais en tant que [développeur web freelance à Abidjan](/) quand un site ralentit sans raison visible.

## Le serveur et ce qui se passait

Le serveur est un VPS sous AlmaLinux 9, avec CyberPanel, LiteSpeed, MariaDB et Redis. Il fait tourner des sites WordPress, dont un site d'actualité qui reçoit beaucoup de visites.

En pleine intervention sur ce serveur, je regarde l'état de Redis avec deux commandes.

```bash
redis-cli info memory | grep used_memory_human
redis-cli info keyspace
```

Résultat : 10,74 Go de mémoire utilisée et environ 39,6 millions de clés dans la base 0. Sur ces 39,6 millions, à peu près 58 avaient une durée de vie (TTL). Tout le reste était là pour toujours.

## Pourquoi Redis grossit sans s'arrêter

Redis garde tout ce qu'on lui confie tant qu'on ne lui dit pas quoi faire quand la mémoire manque. Par défaut, il n'a pas de plafond. Si l'extension de cache objet de WordPress écrit des clés sans date d'expiration, elles s'empilent. Un site d'actualité génère beaucoup de pages, de requêtes et de transients, donc beaucoup de clés.

Le serveur ne plante pas d'un coup. Il ralentit, la mémoire libre fond, et le jour où MariaDB ou PHP ont besoin de place, c'est la page blanche ou l'erreur 500.

## Les trois réglages appliqués

Dans le fichier de configuration de Redis (sur AlmaLinux, souvent `/etc/redis/redis.conf` ou `/etc/redis.conf`), j'ai mis :

```conf
maxmemory 1gb
maxmemory-policy allkeys-lru
save ""
```

- `maxmemory 1gb` fixe un plafond. Redis ne dépassera plus 1 Go.
- `allkeys-lru` lui dit quoi faire au plafond : supprimer les clés les moins récemment utilisées, qu'elles aient un TTL ou pas. Pour un cache, c'est le bon choix, parce que la politique par défaut (`noeviction`) refuse les écritures et casse le site.
- `save ""` coupe l'écriture de l'instantané RDB sur le disque. Redis sert ici de cache : si on le perd, WordPress le reconstruit. Inutile de faire travailler le disque pour sauvegarder 10 Go de cache.

On peut aussi appliquer les deux premiers à chaud, sans redémarrer :

```bash
redis-cli config set maxmemory 1gb
redis-cli config set maxmemory-policy allkeys-lru
```

Puis les écrire dans le fichier pour qu'ils survivent au prochain redémarrage.

## Vérifier que c'est réglé

```bash
redis-cli config get maxmemory
redis-cli config get maxmemory-policy
redis-cli info keyspace
```

Après le réglage, le nombre de clés est retombé à 22,5 millions, et la mémoire ne pouvait plus dépasser le plafond. Les sites ont continué à tourner, sans coupure.

## Éviter que ça revienne

- Toujours fixer `maxmemory` à l'installation de Redis. Je le fais maintenant sur chaque serveur que je prépare, y compris ceux sous Laravel Forge.
- Regarder `info keyspace` à chaque passage de maintenance. Un nombre de clés qui monte sans redescendre est un signal.
- Ne pas écraser le fichier de configuration complet avec un `cat > redis.conf`. Il contient des réglages par défaut utiles, comme `supervised systemd`. Modifier ligne par ligne avec `sed` ou à la main.

## Ce que ça dit de la maintenance WordPress

Un site WordPress lent n'a pas toujours un problème de thème ou d'extension. Ici, le site était bien construit. C'est le serveur qui s'étouffait. La maintenance d'un site, c'est aussi regarder ce qui tourne derrière : PHP, la base de données, le cache. Je préfère passer dix minutes par mois sur ces chiffres que deux jours à remettre un site en ligne après une panne.

Si votre site WordPress ralentit à Abidjan ou ailleurs en Côte d'Ivoire, et que personne ne regarde le serveur, [écrivez-moi](/#contact).

À lire aussi : [le nettoyage complet d'un site WordPress piraté](/blog/referencement-apres-piratage-site-ivoirien/).
