---
titre: Nom de domaine perdu, ce qu'il faut faire tout de suite
description: Un nom de domaine annulé chez le registraire, un transfert supprimé deux mois plus tard. Les 30 jours de rédemption, les vérifications WHOIS et comment éviter de perdre le vôtre.
date: 2026-12-12T14:00:00Z
maj: 2026-12-12T17:00:00Z
motscles: nom de domaine perdu, nom de domaine expiré Côte d'Ivoire, développeur web freelance Abidjan, transfert nom de domaine, registraire
brouillon: non
---

Un nom de domaine perdu peut souvent encore être récupéré, à condition d'agir vite et de passer par le bon interlocuteur. On vérifie son état avec une recherche WHOIS, on identifie le titulaire officiel, et c'est lui qui demande au registraire de restaurer le domaine. Pour un `.com` ou un `.org`, une fois le domaine supprimé, il reste en principe 30 jours de rédemption pendant lesquels la restauration est possible. Après, il redevient libre et n'importe qui peut l'enregistrer.

Perdre son nom de domaine, c'est perdre en même temps son site, ses adresses e-mail et des années de référencement. En Côte d'Ivoire, je vois surtout ce problème chez des associations et des petites structures, quand le domaine a été acheté par une personne qui est partie, sur une carte bancaire qui n'existe plus, chez un registraire dont personne n'a les accès.

Je suis [développeur web freelance à Abidjan](/), et j'ai suivi un dossier de ce type pour une organisation. Je ne connais pas encore la fin de l'histoire, donc je ne vais pas vous promettre qu'on récupère toujours un domaine. Je vais vous dire ce que ce dossier m'a appris sur les délais et sur ce qu'il faut faire.

## Ce qui s'est passé

Le domaine était enregistré chez GoDaddy. Le 16 janvier 2024, il a été annulé. Une demande de transfert vers un autre registraire a ensuite été lancée, puis supprimée le 27 mars 2024. Entre les deux, le site et les e-mails ne fonctionnaient plus.

Ce genre de chronologie arrive souvent. On réagit tard, on tente un transfert sans avoir les bons accès, et le transfert échoue, alors que le temps continue de passer.

## Les délais à connaître

Pour les extensions génériques comme `.com`, `.net` ou `.org`, l'ICANN, l'organisme qui fixe les règles de ces extensions, impose une [politique de récupération des domaines expirés](https://www.icann.org/resources/pages/errp-2013-02-28-en). Les points qui comptent pour vous :

- le registraire doit vous prévenir au moins deux fois avant l'expiration, environ un mois avant puis environ une semaine avant ;
- si le domaine n'est ni renouvelé ni supprimé cinq jours après l'expiration, il doit vous envoyer au moins un autre avis ;
- après l'expiration, le site et les e-mails cessent de fonctionner pendant au moins huit jours consécutifs pendant lesquels vous pouvez encore renouveler ;
- une fois le domaine supprimé, le registre doit offrir 30 jours de rédemption, pendant lesquels le registraire peut restaurer le domaine à votre demande, et pendant lesquels tout transfert est bloqué.

Le dernier point explique beaucoup de transferts qui échouent. Un domaine en rédemption ne peut pas changer de registraire. Il faut d'abord le restaurer chez le registraire actuel, souvent avec des frais de restauration plus élevés qu'un renouvellement normal.

Le premier point explique aussi beaucoup de pertes. Les avis arrivent bien, mais sur l'adresse e-mail de la personne qui a acheté le domaine il y a des années, et qui ne la lit plus.

Pour un `.ci`, les règles sont celles du registre ivoirien et de votre bureau d'enregistrement, et elles peuvent être différentes. Le premier réflexe est de lire les conditions de votre registraire, ou de lui écrire, pour savoir à quelle étape se trouve votre domaine.

## 1. Vérifier l'état du domaine

```bash
whois exemple.com | grep -iE 'expir|status|registrar:'
```

- `Registry Expiry Date` donne la date d'expiration.
- `Registrar` dit chez quel registraire le domaine se trouve en ce moment.
- `Domain Status` donne l'étape, par exemple `redemptionPeriod` pour la période de rédemption ou `pendingDelete` quand la suppression définitive approche.

Sans ligne de commande, les sites de recherche WHOIS affichent les mêmes informations.

## 2. Identifier le titulaire et retrouver les accès

Le titulaire officiel est la seule personne ou organisation qui peut demander la restauration. Je cherche donc qui figure comme titulaire, puis les traces du compte chez le registraire, l'e-mail de création, le numéro de client, les factures. Une facture au nom de l'organisation est souvent le meilleur argument face au support.

## 3. Contacter le registraire par écrit

Je contacte le support du registraire par écrit, avec les preuves que l'organisation est bien propriétaire du domaine. Par écrit, parce qu'on garde une trace des dates et des réponses, et parce qu'un dossier de restauration peut passer par plusieurs personnes au support.

## 4. Ne pas lancer de transfert trop tôt

Je ne lance pas de transfert tant que le domaine n'est pas restauré et déverrouillé. Pendant la rédemption, le transfert est bloqué et échoue. Chaque tentative ratée fait perdre des jours.

## Ce qui empêche de le perdre

- Enregistrer le domaine au nom de l'organisation, avec une adresse e-mail générique de l'organisation, pas celle d'un employé ou d'un prestataire.
- Activer le renouvellement automatique et vérifier une fois par an le moyen de paiement.
- Garder les accès du registraire dans un gestionnaire de mots de passe partagé par au moins deux personnes.
- Noter la date d'expiration dans l'agenda de l'organisation, un mois avant.

Quand je livre un site, je donne ces informations par écrit au client. Le domaine lui appartient, pas à moi.

## À retenir

- Le registraire envoie des avis environ un mois et une semaine avant l'expiration, à l'adresse du titulaire.
- Après suppression, 30 jours de rédemption pour un `.com`, `.net` ou `.org`, sans transfert possible.
- Restaurer chez le registraire actuel d'abord, transférer ensuite.

## Ma position

Un nom de domaine coûte peu chaque année et porte toute votre présence en ligne. Je préfère qu'un client sache où sont ses accès et à quelle date son domaine expire plutôt qu'il dépende de moi pour le renouvellement. Donc voilà, si votre domaine a déjà expiré, chaque semaine compte.

Votre nom de domaine ne répond plus ? [Contactez-moi](/#contact), on regarde ensemble à quelle étape il se trouve.

À lire aussi : [changer d'hébergeur sans casser son site](/blog/changer-hebergeur-site-web-cote-divoire/) et [récupérer son référencement après un piratage](/blog/referencement-apres-piratage-site-ivoirien/).

**Sources :**

- [Expired Registration Recovery Policy](https://www.icann.org/resources/pages/errp-2013-02-28-en), ICANN
