---
titre: Récupérer son référencement après un piratage WordPress
description: Après un piratage, une centaine de pages spam indexées et des fichiers de vérification Google ajoutés par les pirates. Comment j'ai nettoyé la Search Console d'un site d'actualité.
date: 2026-12-12T14:00:00Z
motscles: référencement après piratage, site WordPress piraté Côte d'Ivoire, développeur web freelance Abidjan, Search Console, pages spam
brouillon: non
---

Le référencement après un piratage, c'est la partie que les propriétaires de sites oublient. On nettoie les fichiers, le site s'affiche de nouveau, et on pense que c'est fini. Pendant ce temps, Google continue de montrer des pages que les pirates ont créées, et la Search Console peut avoir été modifiée à votre insu.

En août 2026, j'ai traité le piratage d'un site d'actualité africain sous WordPress. Je raconte ici la partie référencement, celle qui m'a pris le plus de temps après le nettoyage du serveur. C'est le genre d'intervention que je fais comme [développeur web freelance à Abidjan](/).

## Ce que les pirates avaient laissé côté Google

Le nettoyage du serveur a montré l'entrée : un compte administrateur compromis, puis l'envoi d'une extension piégée. Les pirates ont ensuite déposé des portes dérobées et créé environ cent pages de spam, rangées dans des dossiers `tag/*/index.php`. Ces pages n'existaient pas dans WordPress. C'étaient des fichiers PHP posés directement sur le serveur, imitant l'adresse des pages d'étiquettes.

Le plus sournois était ailleurs. À la racine du site, il y avait des fichiers `google*.html`. Ce sont des fichiers de vérification de la Search Console. Les pirates les avaient ajoutés pour faire reconnaître le site comme le leur dans leur propre compte Google. Avec cet accès, ils pouvaient soumettre leurs pages de spam à l'indexation et suivre leurs résultats.

## Étape 1, reprendre la main sur la Search Console

Dans la Search Console du propriétaire légitime, menu Paramètres, puis Utilisateurs et autorisations, j'ai regardé la liste des propriétaires validés. Tout propriétaire inconnu doit être retiré. Mais tant que son fichier de vérification reste sur le serveur, il peut revenir.

L'ordre est donc :

1. supprimer les fichiers `google*.html` que vous n'avez pas créés (comparez avec le nom du fichier de votre propre vérification) ;
2. retirer les propriétaires inconnus dans la Search Console ;
3. vérifier quelques jours plus tard qu'ils ne sont pas revenus.

```bash
find /chemin/du/site -maxdepth 1 -name 'google*.html' -ls
```

## Étape 2, faire disparaître les pages de spam

Une fois les fichiers supprimés, les adresses des pages de spam renvoient une erreur. Je préfère qu'elles renvoient un code 410, qui dit à Google que la page a été retirée volontairement. Sur LiteSpeed ou Apache, dans le `.htaccess` :

```apache
RewriteEngine On
RewriteRule ^tag/[^/]+/index\.php$ - [G,L]
```

Ensuite, dans la Search Console, l'outil Suppressions permet de masquer rapidement les adresses les plus visibles, le temps que Google repasse.

Je vérifie aussi le fichier `sitemap.xml` et le `robots.txt`. Un pirate peut y ajouter ses pages ou bloquer les vôtres.

## Étape 3, vérifier que Google voit le bon site

Dans la Search Console :

- l'outil Inspection d'URL, sur la page d'accueil et quelques articles, pour voir la version que Google récupère ;
- le rapport Pages, pour suivre la baisse du nombre de pages indexées inconnues ;
- le rapport Problèmes de sécurité, pour savoir si Google a signalé le site.

Si un avertissement de sécurité apparaît, on demande un examen une fois le site propre. Pas avant, sinon la demande est refusée et il faut recommencer.

## Étape 4, fermer les portes qui ont servi

Le référencement ne tiendra pas si le site se fait pirater une deuxième fois. Sur ce site, l'analyse a montré ce qu'il fallait corriger :

- `DISALLOW_FILE_EDIT` et `DISALLOW_FILE_MODS` forcés à `false` par les pirates dans `wp-config.php`, à remettre à `true` ;
- une page de connexion sans double authentification ;
- des archives de sauvegarde laissées à la racine ;
- une extension de sécurité que le malware avait retirée.

Le détail complet est dans [ma liste pour verrouiller wp-admin après un piratage](https://houedanou.com/fr/20261129-apres-piratage-checklist-verrouiller-wp-admin).

## Combien de temps pour retrouver ses positions

Je ne donne pas de délai précis à mes clients, parce qu'il dépend de la fréquence à laquelle Google repasse sur le site. Un site d'actualité qui publie tous les jours est revisité souvent, donc le nettoyage se voit plus vite. Ce que je suis, c'est la courbe des pages indexées inconnues dans le rapport Pages : tant qu'elle baisse, on est sur la bonne voie.

## Ma position

Un piratage se règle en deux temps, et le second est souvent négligé. Nettoyer le serveur protège vos visiteurs. Nettoyer la Search Console protège votre visibilité. Je ne considère pas une intervention terminée tant que les deux ne sont pas faits.

Votre site a été piraté et ses résultats Google ont changé ? [Contactez-moi](/#contact).

À lire aussi : [un VPS WordPress saturé par Redis](/blog/redis-plein-maintenance-wordpress-abidjan/) et [que faire face à une erreur critique WordPress](/blog/depannage-wordpress-abidjan-erreur-critique/).
