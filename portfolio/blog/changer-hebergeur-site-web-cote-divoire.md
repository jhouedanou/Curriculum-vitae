---
titre: Changer d'hébergeur en Côte d'Ivoire sans casser son site
description: Migrer un site WordPress vers un nouvel hébergeur depuis Abidjan. Les DNS, les sous-domaines oubliés, la redirection 301 cachée dans WordPress, et ma liste de contrôle.
date: 2026-12-12T14:00:00Z
motscles: changer d'hébergeur Côte d'Ivoire, migration site web Abidjan, développeur web freelance Abidjan, migration WordPress, DNS
brouillon: non
---

Changer d'hébergeur en Côte d'Ivoire inquiète souvent, parce qu'un déménagement mal préparé peut couper le site et les e-mails. En tant que [développeur web freelance à Abidjan](/), je m'occupe de ce genre de migration. Le transfert des fichiers est rarement le problème. Ce qui casse, ce sont les détails autour : un enregistrement DNS en trop, un sous-domaine que personne n'a noté, une adresse écrite en dur dans la base de données.

Voici comment je m'y prends, avec ce que j'ai rencontré sur une migration récente pour une entreprise cliente.

## Avant de toucher à quoi que ce soit, faire l'inventaire

La première étape d'une migration de site web à Abidjan ou ailleurs, c'est la liste de tout ce qui vit sur l'ancien hébergement. Je relève :

- le site principal et sa version (WordPress, PHP, base de données) ;
- tous les sous-domaines, y compris ceux qui ne servent plus qu'à une équipe interne ;
- les adresses e-mail hébergées au même endroit ;
- la zone DNS complète, ligne par ligne ;
- les tâches planifiées (cron) et les certificats SSL.

Sur la migration dont je parle, un sous-domaine « legacy » faisait tourner une ancienne application que l'équipe utilisait encore. Il ne devait pas bouger. Si je l'avais pointé vers le nouveau serveur avec le reste, l'application se serait arrêtée. Je l'ai laissé sur l'ancienne adresse IP, volontairement, et je l'ai noté dans le compte rendu au client.

## Copier le site

Pour un WordPress, j'utilise une extension de migration comme Duplicator, ou une copie manuelle des fichiers et un export de la base avec `mysqldump`. Les deux marchent. Ce qui compte, c'est de tester la copie sur le nouveau serveur avant de changer les DNS.

Pour tester sans toucher au DNS public, je modifie le fichier `hosts` de mon ordinateur :

```text
203.0.113.10   exemple.com www.exemple.com
```

Mon navigateur affiche alors le site sur le nouveau serveur, alors que tout le monde voit encore l'ancien. Je vérifie les pages, les formulaires, l'espace d'administration et les images.

Une fois le site validé, je supprime les fichiers d'installation laissés par l'outil de migration (`installer.php`, archives `.zip`). Les laisser à la racine, c'est offrir une copie complète du site à qui tombe dessus.

## Basculer les DNS, ligne par ligne

Je baisse la durée de vie (TTL) des enregistrements DNS la veille, à 300 secondes par exemple. Le jour J, le changement se propage plus vite.

Sur cette migration, en relisant la zone, j'ai trouvé deux enregistrements A pour le même nom : l'ancienne IP et une autre, que personne ne savait expliquer. Avec deux enregistrements A, une partie des visiteurs arrive sur un serveur, l'autre partie sur l'autre. Le site semble marcher « parfois ». J'ai supprimé l'adresse en trop et gardé uniquement celle du nouveau serveur.

Pour vérifier ce que le monde voit :

```bash
dig +short exemple.com A
dig +short www.exemple.com A
```

Chaque nom doit renvoyer une seule adresse, la bonne.

## La redirection 301 qui ne venait pas du serveur

Après la bascule, le site redirigeait encore vers l'ancien nom de domaine. J'ai d'abord cherché dans la configuration du serveur et dans le `.htaccess`. Rien. La redirection venait de WordPress lui-même : les options `siteurl` et `home` dans la base de données contenaient toujours l'ancienne adresse.

```bash
wp option get siteurl
wp option get home
wp option update siteurl 'https://www.exemple.com'
wp option update home 'https://www.exemple.com'
```

Si l'adresse change aussi dans les contenus (liens internes, images), un `wp search-replace` sur toute la base règle le reste. Je le lance d'abord avec `--dry-run` pour voir combien de lignes seront touchées.

## Ma liste de contrôle après migration

- Le site s'ouvre en HTTPS, avec un certificat valide, sur toutes les variantes (avec et sans `www`).
- Chaque nom de domaine et sous-domaine renvoie une seule adresse IP.
- Les formulaires envoient bien leurs e-mails.
- Les sous-domaines qui devaient rester en place répondent toujours.
- Les fichiers d'installation et les archives de sauvegarde ne traînent plus dans le dossier public.
- La Search Console ne remonte pas d'erreurs dans les jours qui suivent.

## Ce que j'en retiens

Une migration réussie, c'est surtout un bon inventaire. Je préfère passer une heure à lire une zone DNS ligne par ligne que de découvrir une semaine plus tard qu'un outil interne a cessé de fonctionner. Et je garde toujours l'ancien hébergement actif quelques jours après la bascule, le temps d'être sûr que rien ne manque.

Si vous devez changer d'hébergeur et que vous ne savez pas par où commencer, [parlons-en](/#contact).

À lire aussi : [un VPS WordPress saturé par Redis](/blog/redis-plein-maintenance-wordpress-abidjan/) et [que faire face à une erreur critique WordPress](/blog/depannage-wordpress-abidjan-erreur-critique/).
