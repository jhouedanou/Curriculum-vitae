---
titre: Site web lent à Abidjan, comment je vérifie le cache LiteSpeed
description: Optimisation d'un site WordPress lent à Abidjan. L'en-tête x-litespeed-cache, le piège des requêtes HEAD avec curl -I, et ce que je regarde quand le cache marche déjà.
date: 2026-12-21T17:30:00Z
image: /blog/images/site-web-lent-abidjan-cache-litespeed.png
motscles: optimisation site web Abidjan, site web lent, cache LiteSpeed, x-litespeed-cache, développeur web freelance Abidjan
brouillon: non
---

Pour savoir si le cache LiteSpeed sert vraiment vos pages, on regarde l'en-tête `x-litespeed-cache` de la réponse, et on le regarde avec une requête GET. Si vous testez avec `curl -I`, curl envoie une requête HEAD, et sur le serveur dont je parle ici LiteSpeed ne mettait pas les HEAD en cache. L'en-tête `hit` n'apparaissait donc jamais, alors que le cache marchait très bien. C'est l'erreur que j'ai failli faire en cherchant pourquoi le site d'un client était lent, et c'est le genre de diagnostic que je fais pour l'[optimisation d'un site web à Abidjan](/#services).

Voici la méthode, commandes comprises.

## Le site et le serveur

Le site est un site d'actualité sous WordPress, avec beaucoup de visites et beaucoup d'articles. Il tourne sur un VPS que je maintiens, sous AlmaLinux 9, avec CyberPanel, OpenLiteSpeed, MariaDB et Redis. L'extension LiteSpeed Cache est installée dans WordPress. Elle garde une copie HTML de chaque page, et le serveur envoie cette copie aux visiteurs suivants sans faire tourner PHP ni interroger la base de données.

Le client trouvait le site lent. Sur le serveur, MariaDB prenait environ la moitié du processeur en continu, et la charge moyenne était à 8,62. Quand la base de données travaille autant sur un site censé être en cache, la première question est simple. Est-ce que le cache sert vraiment les pages ?

## 1. Lire les en-têtes de la page

Le réflexe, c'est de demander les en-têtes de la page d'accueil avec curl.

```bash
curl -sI https://exemple.ci/ | grep -i "x-litespeed"
```

- `-s` coupe la barre de progression.
- `-I` demande seulement les en-têtes de la réponse, sans le contenu de la page.
- `grep -i "x-litespeed"` garde les lignes qui commencent par `x-litespeed`, sans tenir compte des majuscules.

J'ai lancé la commande deux fois de suite. Les deux fois, la réponse contenait ces lignes (j'ai raccourci la liste des étiquettes).

```bash
x-litespeed-cache-control: public,max-age=604800
x-litespeed-tag: front,URL.6666cd76f96956469e7be39d750cc7d9,F,...
```

- `x-litespeed-cache-control` est l'instruction de l'extension au serveur. Ici, la page peut être gardée en cache pendant 604 800 secondes, soit 7 jours.
- `x-litespeed-tag` liste les étiquettes de la page. L'extension s'en sert pour vider le cache des bonnes pages quand un article change.

Il manquait la ligne importante, `x-litespeed-cache`. D'après la [documentation de LiteSpeed](https://docs.litespeedtech.com/lscache/start/), cette ligne vaut `miss` au premier passage (la page n'était pas encore en cache) puis `hit` au suivant (la page vient du cache). Et si aucune des deux n'apparaît, la documentation parle d'un problème de configuration.

## 2. Le piège des requêtes HEAD

Avant de toucher à la configuration, j'ai repris le test autrement. `curl -I` n'envoie pas une requête GET comme un navigateur, il envoie une requête HEAD, qui demande les en-têtes sans la page. Sur ce serveur, LiteSpeed ne servait pas les requêtes HEAD depuis son cache. Le test ne disait donc rien sur ce que reçoivent les visiteurs.

Le même test en GET :

```bash
curl -s -o /dev/null -D - https://exemple.ci/ | grep -i "x-litespeed-cache:"
sleep 2
curl -s -o /dev/null -D - https://exemple.ci/ | grep -i "x-litespeed-cache:"
```

- Sans `-I`, curl envoie une requête GET, comme un navigateur.
- `-o /dev/null` jette le contenu de la page, on n'en a pas besoin.
- `-D -` affiche les en-têtes de la réponse à l'écran.
- `sleep 2` laisse deux secondes au serveur entre les deux appels.

Cette fois, la deuxième réponse affichait `x-litespeed-cache: hit`. Le cache marchait, et une page en cache répondait en 0,06 seconde. Si j'avais cru le premier test, j'aurais passé la soirée à régler un cache qui n'avait rien.

Si vous n'avez pas accès à un terminal, l'onglet **Réseau** des outils de développement de votre navigateur donne la même information. Ouvrez le site dans une fenêtre privée, pour ne pas être connecté à WordPress, rechargez la page et cliquez sur la première ligne, le document HTML. LiteSpeed propose aussi un outil en ligne, cité dans la même documentation.

## 3. Vérifier le module cache du serveur

Si le GET ne donne jamais `hit`, alors là il y a un vrai problème. L'extension WordPress envoie ses instructions, mais le serveur doit avoir son module de cache allumé pour les appliquer. Sur OpenLiteSpeed, on le vérifie dans la configuration du serveur.

```bash
grep -n -A5 "module cache" /usr/local/lsws/conf/httpd_config.conf
```

- `-n` affiche les numéros de ligne.
- `-A5` affiche les cinq lignes qui suivent le bloc `module cache`.

On doit y trouver `enableCache 1` et un `cacheStoragePath`, le dossier où LiteSpeed range ses copies. Avec `enableCache 0`, l'extension parle dans le vide.

**Attention :** si vous modifiez ce fichier, gardez une copie avant, et redémarrez LiteSpeed ensuite. Une faute de frappe dans `httpd_config.conf` peut couper tous les sites du serveur.

## 4. Chercher ce qui passe à côté du cache

Sur ce site, le cache marchait et le serveur souffrait quand même. Ça veut dire qu'une partie des requêtes n'arrivait jamais au cache. Un cache de page ne sert que les pages déjà visitées, sans visiteur connecté. Tout le reste fait tourner PHP et MariaDB.

- Les robots qui parcourent des adresses que personne ne visite, chaque étiquette, chaque page de pagination, chaque recherche. Chacune est un `miss`.
- Les requêtes AJAX et l'administration.
- WP-Cron, le planificateur de WordPress, qui se lance pendant les visites.
- Les extensions qui écrivent dans la base à chaque vue, comme un compteur de lectures.

Pour voir qui frappe le serveur, je compte les adresses IP dans le journal d'accès.

```bash
awk '{print $1}' /home/exemple.ci/logs/exemple.ci.access_log | sort | uniq -c | sort -rn | head -20
```

- `awk '{print $1}'` garde la première colonne de chaque ligne, l'adresse IP du visiteur.
- `sort | uniq -c` compte chaque adresse.
- `sort -rn | head -20` affiche les 20 adresses les plus actives.

Le chemin du journal dépend de votre installation. Sur ce serveur, plusieurs plages d'adresses envoyaient beaucoup de requêtes, à côté des robots de Google qu'on veut garder. Puis je regarde ce que fait la base.

```bash
mysql -e "SHOW PROCESSLIST;"
```

Cette commande liste les requêtes en cours, avec leur durée. Sur ce site, des requêtes du compteur de vues restaient bloquées pendant plus de 1 700 secondes.

## 5. Ce que je règle ensuite

Chaque cause a sa réponse, et je les traite dans cet ordre.

- **Les robots inutiles :** je bloque les plages d'adresses qui ne servent à rien au site, et je garde Google et Bing.
- **WP-Cron :** je le coupe dans `wp-config.php` avec `define('DISABLE_WP_CRON', true);` et je le remplace par une tâche cron du système, toutes les 5 minutes. WordPress ne lance plus ses tâches pendant les visites.
- **Le cache objet :** Redis doit avoir une limite de mémoire. Sur ce même serveur, il était monté à 10 Go, je l'ai raconté dans le billet sur [Redis plein en maintenance WordPress](/blog/redis-plein-maintenance-wordpress-abidjan/).
- **Les tables MariaDB :** les vieilles tables en MyISAM bloquent toute la table à chaque écriture. Je les passe en InnoDB, qui ne bloque que la ligne modifiée.

Reste le cas où tout ça est propre et où le serveur rame encore. La commande `top` affiche une valeur `st` (*steal*, le temps volé), la part du processeur que l'hébergeur donne à d'autres machines virtuelles. Sur ce VPS, elle montait à 26,9 %. Ça, aucun réglage dans WordPress ne le corrige, c'est à l'hébergeur de répondre, ou il faut changer d'offre.

## À retenir

- `curl -I` envoie une requête HEAD, qui ne passe pas forcément par le cache. Testez en GET.
- `x-litespeed-cache: hit` veut dire que la page vient du cache, `miss` qu'elle n'y était pas encore.
- Sans `hit` en GET, vérifiez `enableCache` dans la configuration du serveur.
- Un cache qui marche n'empêche pas les robots, WP-Cron et les compteurs de faire travailler la base.

## Mon avis sur les sites lents

Bon, quand un site est lent, on me demande souvent d'installer une extension de cache. Sur ce site, il y en avait déjà une, et elle faisait son travail. Le temps est parti dans ce qui passe à côté du cache et dans le serveur lui-même. Donc voilà, avant de toucher à quoi que ce soit, je mesure, en GET, et je lis ce que le serveur répond.

Si votre site WordPress est lent à Abidjan ou ailleurs en Côte d'Ivoire, je peux faire ce diagnostic pour vous. [Parlons de votre projet](/#contact), ou voyez ce que je fais comme [développeur web freelance à Abidjan](/).

À lire aussi : [changer d'hébergeur sans casser son site](/blog/changer-hebergeur-site-web-cote-divoire/) et [trouver la cause d'une erreur critique WordPress](/blog/depannage-wordpress-abidjan-erreur-critique/).

**Sources :**

- [Getting Started, LiteSpeed Cache](https://docs.litespeedtech.com/lscache/start/), documentation LiteSpeed
- [X-LiteSpeed-Cache](https://http.dev/x-litespeed-cache), http.dev
