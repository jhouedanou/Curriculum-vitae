---
titre: Changer d'hébergeur en Côte d'Ivoire sans casser son site
description: Migrer un site WordPress vers un nouvel hébergeur depuis Abidjan. Les DNS, les e-mails, les sous-domaines oubliés, la redirection 301 cachée dans WordPress, et ma liste de contrôle.
date: 2026-12-12T14:00:00Z
maj: 2026-12-12T17:00:00Z
motscles: changer d'hébergeur Côte d'Ivoire, migration site web Abidjan, développeur web freelance Abidjan, migration WordPress, DNS
brouillon: non
---

Changer d'hébergeur en Côte d'Ivoire inquiète souvent, parce qu'un déménagement mal préparé peut couper le site et les e-mails en même temps. La réponse courte : on fait l'inventaire de tout ce qui tourne chez l'ancien hébergeur, on copie le site et on le teste sur le nouveau serveur avant de toucher aux DNS, puis on bascule les enregistrements un par un en gardant l'ancien hébergement actif quelques jours. En tant que [développeur web freelance à Abidjan](/), je m'occupe de ce genre de migration, et ce qui casse n'est presque jamais le transfert des fichiers. Ce sont les détails autour, un enregistrement DNS en trop, un sous-domaine que personne n'a noté, une adresse écrite en dur dans la base de données.

Voici ma méthode, commandes comprises, avec ce que j'ai rencontré sur une migration récente pour une entreprise cliente.

## Avant de commencer

Il faut réunir quatre accès avant le jour J, et c'est souvent l'étape la plus longue parce que personne ne sait qui a créé le compte chez le registraire.

- L'accès au compte du registraire, là où le nom de domaine est enregistré, ou à la zone DNS si elle est gérée ailleurs.
- L'accès à l'ancien hébergement, en FTP ou SSH, et au gestionnaire de base de données.
- L'accès au nouveau serveur.
- La liste des boîtes e-mail et de leurs utilisateurs, si les e-mails sont chez le même hébergeur que le site.

Je fais aussi une sauvegarde complète que je garde hors des deux serveurs avant de commencer.

## 1. Faire l'inventaire de l'ancien hébergement

Je relève tout ce qui vit sur l'ancien hébergement :

- le site principal et sa version (WordPress, PHP, base de données) ;
- tous les sous-domaines, y compris ceux qui ne servent plus qu'à une équipe interne ;
- les adresses e-mail hébergées au même endroit ;
- la zone DNS complète, ligne par ligne ;
- les tâches planifiées (cron) et les certificats SSL.

Sur la migration dont je parle, un sous-domaine « legacy » faisait tourner une ancienne application que l'équipe utilisait encore. Il ne devait pas bouger. Si je l'avais pointé vers le nouveau serveur avec le reste, l'application se serait arrêtée. Je l'ai laissé sur l'ancienne adresse IP, volontairement, et je l'ai noté dans le compte rendu au client.

Pour la zone DNS, une capture d'écran ne suffit pas. Je recopie chaque ligne dans un fichier texte, avec son type (A, CNAME, MX, TXT), sa valeur et son TTL, parce que c'est ce fichier qui me sert de référence pendant la bascule.

## 2. Copier le site

Pour un WordPress, j'utilise une extension de migration comme Duplicator, ou une copie manuelle des fichiers et un export de la base avec `mysqldump`. Les deux marchent.

```bash
mysqldump -u utilisateur -p nom_base > sauvegarde.sql
tar czf fichiers.tar.gz public_html/
```

- `mysqldump` exporte toute la base dans un fichier SQL qu'on réimporte sur le nouveau serveur.
- `tar czf` met tous les fichiers du site dans une seule archive compressée, plus rapide à transférer que des milliers de petits fichiers.

Une fois le site copié, je vérifie que la version de PHP du nouveau serveur est la même que l'ancienne, ou plus récente mais compatible avec le thème et les extensions. Un site qui tournait en PHP 7.4 peut afficher une erreur critique en PHP 8.2 à cause d'une vieille extension.

## 3. Tester sans toucher au DNS public

Pour voir le site sur le nouveau serveur alors que tout le monde voit encore l'ancien, je modifie le fichier `hosts` de mon ordinateur. Il se trouve dans `/etc/hosts` sur macOS et Linux, et dans `C:\Windows\System32\drivers\etc\hosts` sur Windows.

```text
203.0.113.10   exemple.com www.exemple.com
```

Mon navigateur affiche alors le site sur le nouveau serveur. Je vérifie les pages, les formulaires, l'espace d'administration et les images. Quand c'est bon, je retire la ligne du fichier `hosts`, sinon je resterai sur le nouveau serveur sans m'en rendre compte.

Une fois le site validé, je supprime les fichiers d'installation laissés par l'outil de migration (`installer.php`, archives `.zip`). Les laisser à la racine, c'est offrir une copie complète du site à qui tombe dessus.

## 4. Ne pas perdre les e-mails

Les e-mails sont la partie que les entreprises remarquent en premier. Le site peut être lent une heure sans que personne ne s'en aperçoive, mais une boîte qui ne reçoit plus rien, quelqu'un appelle dans la matinée.

Les enregistrements MX de la zone DNS disent où arrivent les e-mails. Si les boîtes restent chez l'ancien hébergeur, on ne touche pas aux MX. Si elles déménagent aussi, il faut créer les mêmes boîtes sur le nouveau serveur, copier leur contenu, et ne changer les MX qu'après. Pour copier le contenu d'une boîte à l'autre, un outil comme `imapsync` lit l'ancienne boîte et recopie tous les dossiers dans la nouvelle.

Je vérifie aussi l'enregistrement TXT de type SPF, qui dit quels serveurs ont le droit d'envoyer des e-mails pour le domaine. Si le formulaire de contact du site envoie depuis le nouveau serveur et que son adresse IP n'est pas dans le SPF, les messages risquent de finir en spam.

## 5. Basculer les DNS, ligne par ligne

Je baisse la durée de vie (TTL) des enregistrements DNS la veille, à 300 secondes par exemple. Le TTL dit aux serveurs du monde entier combien de temps ils peuvent garder l'ancienne réponse en mémoire. Avec 300 secondes, le changement se propage en quelques minutes au lieu de plusieurs heures.

Sur cette migration, en relisant la zone, j'ai trouvé deux enregistrements A pour le même nom, l'ancienne IP et une autre que personne ne savait expliquer. Avec deux enregistrements A, une partie des visiteurs arrive sur un serveur, l'autre partie sur l'autre, et le site semble marcher « parfois ». J'ai supprimé l'adresse en trop et gardé uniquement celle du nouveau serveur.

```bash
dig +short exemple.com A
dig +short www.exemple.com A
dig +short exemple.com MX
```

- Les deux premières lignes doivent renvoyer une seule adresse, la bonne.
- La troisième montre où arrivent les e-mails, pour vérifier qu'ils n'ont pas bougé par erreur.

Une fois le DNS basculé, je génère le certificat SSL sur le nouveau serveur. Avec Let's Encrypt, la génération échoue tant que le domaine pointe encore vers l'ancienne adresse, donc c'est toujours après la bascule.

## 6. La redirection 301 qui ne venait pas du serveur

Après la bascule, le site redirigeait encore vers l'ancien nom de domaine. J'ai d'abord cherché dans la configuration du serveur et dans le `.htaccess`. Rien. La redirection venait de WordPress lui-même, parce que les options `siteurl` et `home` dans la base de données contenaient toujours l'ancienne adresse.

```bash
wp option get siteurl
wp option get home
wp option update siteurl 'https://www.exemple.com'
wp option update home 'https://www.exemple.com'
```

Si l'adresse change aussi dans les contenus (liens internes, images), la commande [`wp search-replace`](https://developer.wordpress.org/cli/commands/search-replace/) remplace l'ancienne adresse dans toute la base. Elle gère les données « sérialisées » de PHP, ces réglages enregistrés sous forme de texte codé qu'un simple remplacement SQL casserait. Je la lance d'abord avec `--dry-run`, qui affiche le nombre de lignes touchées sans rien enregistrer.

```bash
wp search-replace 'https://ancien.exemple.com' 'https://www.exemple.com' --dry-run
```

## À retenir

- Le site s'ouvre en HTTPS, avec un certificat valide, avec et sans `www`.
- Chaque nom de domaine et sous-domaine renvoie une seule adresse IP.
- Les MX pointent toujours vers le bon serveur d'e-mails, et les formulaires envoient bien.
- Les sous-domaines qui devaient rester en place répondent toujours.
- Aucun fichier d'installation ni archive ne traîne dans le dossier public.
- L'ancien hébergement reste actif quelques jours.

## Ce que j'en retiens

Une migration réussie, c'est surtout un bon inventaire. Je préfère passer une heure à lire une zone DNS ligne par ligne que de découvrir une semaine plus tard qu'un outil interne a cessé de fonctionner. Donc voilà, je ne résilie jamais l'ancien hébergement le jour de la bascule, même quand le client voudrait arrêter de payer deux abonnements.

Si vous devez changer d'hébergeur et que vous ne savez pas par où commencer, [parlons-en](/#contact).

À lire aussi : [un VPS WordPress saturé par Redis](/blog/redis-plein-maintenance-wordpress-abidjan/) et [que faire face à une erreur critique WordPress](/blog/depannage-wordpress-abidjan-erreur-critique/).

**Sources :**

- [wp search-replace](https://developer.wordpress.org/cli/commands/search-replace/), WordPress Developer Resources
