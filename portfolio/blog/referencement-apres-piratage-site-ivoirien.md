---
titre: Récupérer son référencement après un piratage WordPress
description: Après un piratage, une centaine de pages spam indexées et des fichiers de vérification Google ajoutés par les pirates. Comment j'ai nettoyé la Search Console d'un site d'actualité.
date: 2026-12-12T14:00:00Z
maj: 2026-12-12T17:00:00Z
motscles: référencement après piratage, site WordPress piraté Côte d'Ivoire, développeur web freelance Abidjan, Search Console, pages spam
brouillon: non
---

Pour récupérer son référencement après un piratage WordPress, il faut nettoyer deux endroits. Le serveur d'abord, pour que les pages de spam et les portes dérobées disparaissent et ne reviennent pas. La Search Console ensuite, pour retirer les propriétaires que les pirates y ont ajoutés, faire sortir leurs pages des résultats de Google et vérifier qu'aucun avertissement de sécurité ne reste sur le site. On nettoie souvent le premier et on oublie le second.

En août 2026, j'ai traité le piratage d'un site d'actualité africain sous WordPress. Je raconte ici la partie référencement, celle qui m'a pris le plus de temps après le nettoyage du serveur. C'est le genre d'intervention que je fais comme [développeur web freelance à Abidjan](/).

## Ce qui s'est passé sur ce site

Le nettoyage du serveur a montré l'entrée. Le 18 août 2026, un compte administrateur compromis a servi à envoyer une extension piégée. Les pirates ont ensuite déposé plusieurs portes dérobées, des petits fichiers PHP qui leur permettent de revenir même après un changement de mot de passe, dont une cachée dans le fichier `functions.php` du thème.

Le 20 août, environ cent pages de spam sont apparues, rangées dans des dossiers `tag/*/index.php`. Ces pages n'existaient pas dans WordPress. C'étaient des fichiers PHP posés directement sur le serveur, qui imitaient l'adresse des pages d'étiquettes du site pour profiter de sa réputation auprès de Google.

## Les fichiers de vérification ajoutés par les pirates

Le plus sournois était ailleurs. À la racine du site, il y avait des fichiers `google*.html`. Ce sont des fichiers de vérification de la Search Console, l'outil de Google qui permet au propriétaire d'un site de suivre son référencement. Pour prouver qu'on possède un site, Google demande de déposer un fichier avec un nom précis à la racine. Les pirates l'avaient fait pour se faire reconnaître comme propriétaires dans leur propre compte Google. Avec cet accès, ils pouvaient soumettre leurs pages de spam à l'indexation et suivre leurs résultats.

## 1. Fermer le serveur avant tout

Il ne sert à rien de nettoyer Google si les pages de spam reviennent le lendemain. Sur ce site, un programme de surveillance tournait depuis le dossier `/dev/shm`, un dossier en mémoire que peu de gens pensent à regarder. Il recréait une porte dérobée dès qu'elle était supprimée, et la protégeait avec `chattr +i`, une option qui rend un fichier impossible à modifier ou supprimer, même par l'administrateur, tant qu'on ne la retire pas.

```bash
lsattr -R /chemin/du/site 2>/dev/null | grep -- '-i-'
ls -la /dev/shm
```

- La première commande liste les fichiers protégés par cette option dans le dossier du site.
- La seconde montre ce qui se trouve dans `/dev/shm`, où un site WordPress n'a normalement rien à faire.

Le nettoyage complet du serveur est dans [ma liste pour verrouiller wp-admin après un piratage](https://houedanou.com/fr/20261129-apres-piratage-checklist-verrouiller-wp-admin).

## 2. Reprendre la main sur la Search Console

Dans la Search Console du propriétaire légitime, menu **Paramètres** > **Utilisateurs et autorisations**, je regarde la liste des propriétaires validés. Tout propriétaire inconnu doit être retiré. Mais tant que son fichier de vérification reste sur le serveur, il peut revenir.

L'ordre est donc :

1. supprimer les fichiers `google*.html` que vous n'avez pas créés (comparez avec le nom du fichier de votre propre vérification) ;
2. retirer les propriétaires inconnus dans la Search Console ;
3. vérifier quelques jours plus tard qu'ils ne sont pas revenus.

```bash
find /chemin/du/site -maxdepth 1 -name 'google*.html' -ls
```

Cette commande liste les fichiers de vérification présents à la racine, avec leur date de création. Un fichier créé le jour du piratage est un bon indice.

## 3. Faire disparaître les pages de spam

Une fois les fichiers supprimés, les adresses des pages de spam renvoient une erreur. Je préfère qu'elles renvoient un code 410, qui dit à Google que la page a été retirée volontairement, alors qu'un code 404 dit seulement qu'elle est introuvable. Sur LiteSpeed ou Apache, dans le `.htaccess` :

```apache
RewriteEngine On
RewriteRule ^tag/[^/]+/index\.php$ - [G,L]
```

- `RewriteRule` repère les adresses qui ont la forme des pages de spam.
- `[G]` renvoie le code 410, `[L]` arrête le traitement des autres règles.

Ensuite, dans la Search Console, l'[outil Suppressions](https://support.google.com/webmasters/answer/9689846) permet de masquer rapidement les adresses les plus visibles. D'après l'aide de Google, une suppression temporaire dure environ six mois. Elle sert à gagner du temps pendant que Google repasse et constate que les pages n'existent plus.

Je vérifie aussi le fichier `sitemap.xml` et le `robots.txt`. Un pirate peut y ajouter ses pages ou bloquer les vôtres.

## 4. Vérifier que Google voit le bon site

Dans la Search Console :

- l'outil **Inspection de l'URL**, sur la page d'accueil et quelques articles, pour voir la version que Google récupère ;
- le rapport **Pages**, pour suivre la baisse du nombre de pages indexées inconnues ;
- le rapport **Problèmes de sécurité**, pour savoir si Google a signalé le site.

Si un avertissement de sécurité apparaît, on demande un examen une fois le site propre. Pas avant, sinon la demande est refusée et il faut recommencer.

## 5. Corriger ce qui a servi aux pirates

Le référencement ne tiendra pas si le site se fait pirater une deuxième fois. Sur ce site, l'analyse a montré ce qu'il fallait corriger :

- `DISALLOW_FILE_EDIT` et `DISALLOW_FILE_MODS` forcés à `false` par les pirates dans `wp-config.php`, à remettre à `true` ;
- une page de connexion sans double authentification ;
- des archives de sauvegarde laissées à la racine ;
- une extension de sécurité que le malware avait retirée.

`DISALLOW_FILE_EDIT` empêche de modifier le code des thèmes et extensions depuis l'administration, et `DISALLOW_FILE_MODS` empêche d'en installer. Les pirates les avaient désactivés pour pouvoir travailler depuis l'interface.

## Combien de temps pour retrouver ses positions

Je ne donne pas de délai précis à mes clients, parce qu'il dépend de la fréquence à laquelle Google repasse sur le site. Un site d'actualité qui publie tous les jours est revisité souvent, donc le nettoyage se voit plus vite. Ce que je suis, c'est la courbe des pages indexées inconnues dans le rapport **Pages**. Tant qu'elle baisse, on est sur la bonne voie.

## À retenir

- Fermer le serveur avant de nettoyer Google.
- Supprimer les fichiers `google*.html` inconnus, puis retirer les propriétaires inconnus.
- Renvoyer un code 410 sur les pages de spam.
- Une suppression temporaire dans la Search Console dure environ six mois.

## Ma position

Un piratage se règle en deux temps, et le second est souvent négligé. Nettoyer le serveur protège vos visiteurs, nettoyer la Search Console protège votre visibilité. Donc voilà, je ne considère pas une intervention terminée tant que les deux ne sont pas faits.

Votre site a été piraté et ses résultats Google ont changé ? [Contactez-moi](/#contact).

À lire aussi : [un VPS WordPress saturé par Redis](/blog/redis-plein-maintenance-wordpress-abidjan/) et [que faire face à une erreur critique WordPress](/blog/depannage-wordpress-abidjan-erreur-critique/).

**Sources :**

- [Outil Suppressions et rapports SafeSearch](https://support.google.com/webmasters/answer/9689846), aide Search Console, Google
- [Editing wp-config.php](https://developer.wordpress.org/advanced-administration/wordpress/wp-config/), WordPress Developer Resources
