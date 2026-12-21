const e="application-mobile-qr-code-expire",i="Le QR code de votre application a expiré, et maintenant ?",n="Un QR code imprimé qui renvoie vers une page morte, sur un compte que plus personne n'ouvre. Comment je l'ai remplacé par un lien unique qui détecte Android ou iOS.",r="2026-12-12T14:00:00.000Z",a="2026-12-12T17:00:00.000Z",u="",t=["QR code expiré","application mobile Abidjan","développeur web freelance Abidjan","lien de téléchargement Android iOS","QR code dynamique"],l=1270,s=[{id:"pourquoi-le-qr-code-a-cesse-de-marcher",texte:"Pourquoi le QR code a cessé de marcher"},{id:"avant-de-commencer",texte:"Avant de commencer"},{id:"1-creer-un-lien-qui-vous-appartient",texte:"1. Créer un lien qui vous appartient"},{id:"2-faire-la-redirection-cote-serveur",texte:"2. Faire la redirection côté serveur"},{id:"3-suivre-les-scans",texte:"3. Suivre les scans"},{id:"pourquoi-c-est-mieux",texte:"Pourquoi c'est mieux"},{id:"4-generer-le-qr-code-lui-meme",texte:"4. Générer le QR code lui-même"},{id:"5-tester-avant-d-imprimer",texte:"5. Tester avant d'imprimer"},{id:"a-retenir",texte:"À retenir"},{id:"ma-position",texte:"Ma position"}],o=`<p>Un QR code imprimé sur une affiche, un emballage ou un stand ne se corrige pas. Si le lien derrière cesse de fonctionner, tous les supports imprimés deviennent inutiles. C'est ce qui est arrivé à une marque pour qui je travaille : le QR code qui menait au téléchargement de son application mobile avait expiré.</p>
<p>La réponse courte : on remplace le code par un QR code statique qui pointe vers une adresse sur votre propre domaine, et cette adresse envoie chaque téléphone vers le bon magasin d'applications. Le code imprimé ne dépend plus d'aucun abonnement.</p>
<p>Je suis <a href="/">développeur web freelance à Abidjan</a>, et ce problème touche beaucoup d'entreprises qui lancent une application. Voici ce qui s'était passé et comment je l'ai réglé, code compris.</p>
<h2 id="pourquoi-le-qr-code-a-cesse-de-marcher">Pourquoi le QR code a cessé de marcher</h2>
<p>Le QR code avait été créé sur un service en ligne de génération de QR codes. Ces services proposent souvent des QR codes « dynamiques » : le code ne contient pas l'adresse finale, mais une adresse courte du service, qui redirige vers la vraie destination. C'est pratique, on peut changer la destination sans réimprimer.</p>
<p>Le problème, c'est que la redirection dépend de l'abonnement. Quand la période d'essai ou l'abonnement s'arrête, l'adresse courte ne redirige plus. Dans ce cas, personne dans l'équipe n'avait les accès au compte pour le réactiver.</p>
<h2 id="avant-de-commencer">Avant de commencer</h2>
<p>Il vous faut :</p>
<ul><li>l'accès à l'hébergement ou à la configuration du serveur du site de la marque ;</li><li>les deux adresses de l'application, celle du Google Play Store et celle de l'App Store ;</li><li>deux téléphones pour les tests, un Android et un iPhone.</li></ul>
<h2 id="1-creer-un-lien-qui-vous-appartient">1. Créer un lien qui vous appartient</h2>
<p>J'ai remplacé l'ancien code par un QR code unique qui pointe vers une adresse sur le domaine de la marque. Cette page détecte le téléphone du visiteur et l'envoie au bon magasin d'applications :</p>
<ul><li>Android vers le Google Play Store ;</li><li>iPhone et iPad vers l'App Store ;</li><li>un ordinateur vers une page qui présente l'application, avec les deux liens.</li></ul>
<p>Le principe en JavaScript :</p>
<pre><code>const ua = navigator.userAgent || ''
const android = /android/i.test(ua)
const ios = /iphone|ipad|ipod/i.test(ua)

if (android) {
  window.location.replace('https://play.google.com/store/apps/details?id=com.exemple.app')
} else if (ios) {
  window.location.replace('https://apps.apple.com/app/id0000000000')
}
// sinon, on reste sur la page de présentation</code></pre>
<ul><li><code>navigator.userAgent</code> est le texte que le navigateur envoie pour se décrire, avec le nom du système.</li><li>Les deux lignes suivantes cherchent « android » ou « iphone », « ipad », « ipod » dans ce texte, sans tenir compte des majuscules.</li><li><code>window.location.replace</code> envoie vers le magasin sans laisser la page dans l'historique, donc le bouton retour ne ramène pas sur une page qui redirige à nouveau.</li><li>Sans correspondance, le visiteur reste sur la page de présentation, avec les deux liens visibles.</li></ul>
<p><strong>Attention :</strong> les iPad récents peuvent se présenter comme un Mac dans ce texte. Ils arrivent alors sur la page de présentation, et c'est pour ça qu'elle doit toujours afficher les deux boutons.</p>
<h2 id="2-faire-la-redirection-cote-serveur">2. Faire la redirection côté serveur</h2>
<p>On peut aussi faire la redirection sur le serveur, avant même que la page s'affiche. Le visiteur n'attend pas le chargement du JavaScript. Avec Nginx, ça donne par exemple :</p>
<pre><code>location = /app {
    if ($http_user_agent ~* &quot;android&quot;) {
        return 302 https://play.google.com/store/apps/details?id=com.exemple.app;
    }
    if ($http_user_agent ~* &quot;iphone|ipad|ipod&quot;) {
        return 302 https://apps.apple.com/app/id0000000000;
    }
    try_files /app.html =404;
}</code></pre>
<ul><li><code>location = /app</code> ne s'applique qu'à l'adresse exacte <code>/app</code>.</li><li><code>$http_user_agent</code> contient le même texte que <code>navigator.userAgent</code> côté navigateur, et <code>~*</code> le compare sans tenir compte des majuscules.</li><li><code>return 302</code> fait une redirection temporaire. Je garde une 302 ici parce que la destination peut changer, et une redirection permanente serait gardée en mémoire par certains navigateurs.</li><li><code>try_files /app.html</code> affiche la page de présentation pour tous les autres visiteurs.</li></ul>
<p>Les deux méthodes marchent. Je garde souvent le JavaScript en plus de la règle serveur, pour le cas où la page est servie par un hébergement où je ne peux pas toucher à la configuration.</p>
<h2 id="3-suivre-les-scans">3. Suivre les scans</h2>
<p>Pour savoir combien de personnes scannent le code imprimé, j'ajoute des paramètres de campagne à l'adresse du QR code, par exemple <code>https://www.exemple.com/app?utm_source=affiche&amp;utm_medium=qr</code>. L'outil de statistiques du site compte alors les visites qui viennent de l'affiche. Si vous imprimez plusieurs supports, chaque support peut avoir sa propre valeur de <code>utm_source</code>, et vous voyez lequel est le plus scanné.</p>
<h2 id="pourquoi-c-est-mieux">Pourquoi c'est mieux</h2>
<ul><li>Le QR code contient une adresse du domaine de la marque. Tant que le domaine est renouvelé, le code fonctionne.</li><li>Si l'application change d'adresse dans un magasin, on modifie la page, pas les supports imprimés.</li><li>Un seul QR code pour les deux systèmes. Plus besoin d'imprimer deux codes côte à côte avec « Android » et « iPhone » en dessous.</li><li>On peut suivre le nombre de scans avec l'outil de statistiques du site, sans dépendre d'un service tiers.</li></ul>
<h2 id="4-generer-le-qr-code-lui-meme">4. Générer le QR code lui-même</h2>
<p>Un QR code « statique », qui contient directement l'adresse, n'expire jamais. On peut le générer avec n'importe quel outil, y compris en ligne de commande :</p>
<pre><code>qrencode -o app.png -s 10 -l M 'https://www.exemple.com/app'
qrencode -t SVG -o app.svg -l M 'https://www.exemple.com/app'</code></pre>
<ul><li><code>-o</code> donne le nom du fichier créé.</li><li><code>-s 10</code> fixe la taille de chaque petit carré du code, en pixels, pour une image PNG assez grande.</li><li><code>-l M</code> choisit le niveau de correction d'erreur, c'est-à-dire la part du code qui peut être abîmée ou cachée sans empêcher la lecture. Les niveaux vont de <code>L</code> (le plus faible) à <code>H</code> (le plus fort). Un niveau plus fort rend le code plus dense.</li><li><code>-t SVG</code> produit un fichier vectoriel, que l'imprimeur peut agrandir sans perte de netteté.</li></ul>
<p>Plus l'adresse est courte, moins le code est dense, et plus il se lit facilement de loin ou sur un petit support. C'est une autre raison de choisir une adresse comme <code>exemple.com/app</code> plutôt qu'un long lien de magasin.</p>
<p>Je laisse aussi une marge blanche autour du code, sans texte ni décor collé aux bords, parce que les téléphones ont besoin de ce vide pour repérer le code.</p>
<h2 id="5-tester-avant-d-imprimer">5. Tester avant d'imprimer</h2>
<p>Je teste toujours le code imprimé sur plusieurs téléphones, Android et iPhone, avant de valider l'impression. Je teste sur une épreuve papier à la taille réelle, pas sur l'écran de l'ordinateur, et à la distance où les gens seront, par exemple à deux ou trois pas pour une affiche. Je vérifie aussi que le lien ouvre bien la fiche de l'application dans chaque magasin, et pas une autre version de l'application.</p>
<h2 id="a-retenir">À retenir</h2>
<ul><li>Un QR code statique qui contient votre propre adresse n'expire pas tant que votre domaine est renouvelé.</li><li>La redirection Android ou iPhone se fait sur votre page, dans le navigateur ou sur le serveur.</li><li>Une page de présentation avec les deux liens reste nécessaire pour les ordinateurs et les cas que la détection rate.</li><li>On teste sur papier, à la vraie taille, avant d'imprimer en quantité.</li></ul>
<h2 id="ma-position">Ma position</h2>
<p>Donc voilà, un QR code qui part sur des milliers de supports imprimés doit pointer vers une adresse que l'entreprise contrôle. Je déconseille les QR codes dynamiques des services gratuits pour tout ce qui est imprimé en quantité. Le service peut changer ses conditions, et c'est vous qui payez la réimpression.</p>
<p>Vous lancez une application et vous préparez vos supports ? <a href="/#contact">Parlons-en</a>.</p>
<p>À lire aussi : <a href="/blog/application-web-sur-mesure-abidjan-supabase-rls/">Supabase et l'erreur 403 sur une application terrain</a> et <a href="/blog/nom-de-domaine-perdu-cote-divoire/">nom de domaine perdu, ce qu'il faut faire</a>.</p>`,p={slug:e,titre:i,description:n,date:r,maj:a,image:"",motscles:t,mots:1270,sommaire:s,html:o};export{r as date,p as default,n as description,o as html,u as image,a as maj,l as mots,t as motscles,e as slug,s as sommaire,i as titre};
