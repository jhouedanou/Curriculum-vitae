const e="redis-plein-maintenance-wordpress-abidjan",i="Maintenance WordPress à Abidjan, Redis à 10 Go sur un VPS",s="Un VPS WordPress saturé par Redis, 10,74 Go et 39,6 millions de clés. Le diagnostic, les trois réglages appliqués et ce que je surveille depuis.",r="2026-12-12T14:00:00.000Z",n="2026-12-12T17:00:00.000Z",l="",o=["maintenance site wordpress Abidjan","développeur web freelance Abidjan","redis mémoire pleine","VPS WordPress"],u=1057,a=[{id:"le-serveur-et-ce-qui-se-passait",texte:"Le serveur et ce qui se passait"},{id:"pourquoi-redis-grossit-sans-s-arreter",texte:"Pourquoi Redis grossit sans s'arrêter"},{id:"choisir-la-bonne-politique-d-eviction",texte:"Choisir la bonne politique d'éviction"},{id:"les-trois-reglages-appliques",texte:"Les trois réglages appliqués"},{id:"verifier-que-c-est-regle",texte:"Vérifier que c'est réglé"},{id:"eviter-que-ca-revienne",texte:"Éviter que ça revienne"},{id:"a-retenir",texte:"À retenir"},{id:"ce-que-ca-dit-de-la-maintenance-wordpress",texte:"Ce que ça dit de la maintenance WordPress"}],t=`<p>Redis plein sur un serveur WordPress, la réponse courte : on limite sa mémoire avec <code>maxmemory</code>, on choisit <code>allkeys-lru</code> pour qu'il supprime lui-même les clés les moins utilisées, et on coupe les sauvegardes sur disque s'il ne sert que de cache. C'est ce que j'ai fait le 20 août 2026 sur un VPS que je maintiens pour un client, et c'est le genre d'intervention que je fais en tant que <a href="/">développeur web freelance à Abidjan</a> quand un site ralentit sans raison visible.</p>
<p>Voici le diagnostic et les réglages, commandes comprises.</p>
<h2 id="le-serveur-et-ce-qui-se-passait">Le serveur et ce qui se passait</h2>
<p>Le serveur est un VPS sous AlmaLinux 9, avec CyberPanel, LiteSpeed, MariaDB et Redis. Il fait tourner des sites WordPress, dont un site d'actualité qui reçoit beaucoup de visites. Redis y sert de cache objet, c'est-à-dire qu'il garde en mémoire le résultat des requêtes à la base de données pour que WordPress n'ait pas à les refaire à chaque page.</p>
<p>En pleine intervention sur ce serveur, je regarde l'état de Redis avec deux commandes.</p>
<pre><code>redis-cli info memory | grep used_memory_human
redis-cli info keyspace</code></pre>
<ul><li>La première affiche la mémoire utilisée par Redis, dans une unité lisible.</li><li>La seconde affiche, pour chaque base, le nombre de clés (<code>keys</code>) et le nombre de clés qui ont une date d'expiration (<code>expires</code>).</li></ul>
<p>Résultat : 10,74 Go de mémoire utilisée et environ 39,6 millions de clés dans la base 0. Sur ces 39,6 millions, à peu près 58 avaient une durée de vie (TTL). Tout le reste était là pour toujours.</p>
<h2 id="pourquoi-redis-grossit-sans-s-arreter">Pourquoi Redis grossit sans s'arrêter</h2>
<p>Redis garde tout ce qu'on lui confie tant qu'on ne lui dit pas quoi faire quand la mémoire manque. D'après la <a href="https://redis.io/docs/latest/develop/reference/eviction/" target="_blank" rel="noopener">documentation de Redis sur l'éviction</a>, la valeur par défaut de <code>maxmemory</code> est zéro sur les systèmes 64 bits, ce qui veut dire pas de limite. Si l'extension de cache objet de WordPress écrit des clés sans date d'expiration, elles s'empilent. Un site d'actualité génère beaucoup de pages, de requêtes et de transients (ces données temporaires que WordPress et les extensions stockent), donc beaucoup de clés.</p>
<p>Le serveur ne plante pas d'un coup. Il ralentit, la mémoire libre baisse, et le jour où MariaDB ou PHP ont besoin de place, c'est la page blanche ou l'erreur 500.</p>
<p>Pour voir la mémoire de tout le serveur, et pas seulement celle de Redis :</p>
<pre><code>free -h</code></pre>
<p>La colonne <code>available</code> dit combien de mémoire reste vraiment disponible pour les autres programmes.</p>
<h2 id="choisir-la-bonne-politique-d-eviction">Choisir la bonne politique d'éviction</h2>
<p>L'éviction, c'est ce que Redis fait quand il atteint son plafond. La documentation liste plusieurs politiques, et le choix compte.</p>
<ul><li><code>noeviction</code> ne supprime rien et renvoie une erreur quand on essaie d'ajouter des données. Pour un cache WordPress, ça veut dire des erreurs côté site.</li><li><code>allkeys-lru</code> supprime les clés les moins récemment utilisées, qu'elles aient un TTL ou pas.</li><li><code>volatile-lru</code> supprime les clés les moins récemment utilisées, mais seulement parmi celles qui ont un TTL.</li></ul>
<p>Sur ce serveur, <code>volatile-lru</code> n'aurait servi à rien, puisque seulement 58 clés sur 39,6 millions avaient un TTL. Redis n'aurait presque rien eu à supprimer. C'est pour ça que j'ai pris <code>allkeys-lru</code>, que la documentation recommande aussi comme bon choix par défaut.</p>
<h2 id="les-trois-reglages-appliques">Les trois réglages appliqués</h2>
<p>Dans le fichier de configuration de Redis (sur AlmaLinux, souvent <code>/etc/redis/redis.conf</code> ou <code>/etc/redis.conf</code>), j'ai mis :</p>
<pre><code>maxmemory 1gb
maxmemory-policy allkeys-lru
save &quot;&quot;</code></pre>
<ul><li><code>maxmemory 1gb</code> fixe un plafond. Redis ne dépassera plus 1 Go.</li><li><code>maxmemory-policy allkeys-lru</code> lui dit quoi faire au plafond, supprimer les clés les moins récemment utilisées.</li><li><code>save &quot;&quot;</code> coupe l'écriture de l'instantané RDB sur le disque. Redis sert ici de cache. Si on le perd, WordPress le reconstruit. Inutile de faire travailler le disque pour sauvegarder 10 Go de cache.</li></ul>
<p>On peut aussi appliquer les deux premiers à chaud, sans redémarrer :</p>
<pre><code>redis-cli config set maxmemory 1gb
redis-cli config set maxmemory-policy allkeys-lru</code></pre>
<p>Puis les écrire dans le fichier pour qu'ils survivent au prochain redémarrage.</p>
<p><strong>Attention :</strong> si Redis sert aussi à autre chose qu'au cache sur ce serveur, par exemple des files d'attente ou des sessions d'une application Laravel, <code>allkeys-lru</code> peut supprimer des données dont l'application a besoin. Dans ce cas, il vaut mieux une instance Redis séparée pour le cache.</p>
<h2 id="verifier-que-c-est-regle">Vérifier que c'est réglé</h2>
<pre><code>redis-cli config get maxmemory
redis-cli config get maxmemory-policy
redis-cli info keyspace
redis-cli info stats | grep evicted_keys</code></pre>
<ul><li>Les deux premières confirment que les réglages sont actifs.</li><li>La troisième montre le nombre de clés.</li><li>La dernière compte les clés que Redis a supprimées depuis son démarrage. Si ce nombre monte, l'éviction fonctionne.</li></ul>
<p>Après le réglage, le nombre de clés est retombé à 22,5 millions, et la mémoire ne pouvait plus dépasser le plafond. Les sites ont continué à tourner, sans coupure.</p>
<h2 id="eviter-que-ca-revienne">Éviter que ça revienne</h2>
<ul><li>Toujours fixer <code>maxmemory</code> à l'installation de Redis. Je le fais maintenant sur chaque serveur que je prépare.</li><li>Regarder <code>info keyspace</code> à chaque passage de maintenance. Un nombre de clés qui monte sans redescendre est un signal.</li><li>Ne pas écraser le fichier de configuration complet avec un <code>cat &gt; redis.conf</code>. Il contient des réglages par défaut utiles, comme <code>supervised systemd</code>. Modifier ligne par ligne avec <code>sed</code> ou à la main.</li></ul>
<h2 id="a-retenir">À retenir</h2>
<ul><li>Sans <code>maxmemory</code>, Redis n'a pas de limite sur un serveur 64 bits.</li><li><code>allkeys-lru</code> convient à un cache dont les clés n'ont pas de TTL, <code>volatile-lru</code> non.</li><li><code>save &quot;&quot;</code> évite d'écrire sur le disque un cache qu'on peut reconstruire.</li><li><code>info stats</code> et <code>evicted_keys</code> montrent que l'éviction travaille.</li></ul>
<h2 id="ce-que-ca-dit-de-la-maintenance-wordpress">Ce que ça dit de la maintenance WordPress</h2>
<p>Un site WordPress lent n'a pas toujours un problème de thème ou d'extension. Ici, le site était bien construit, et c'est le serveur qui manquait de mémoire. La maintenance d'un site, c'est aussi regarder ce qui tourne derrière, PHP, la base de données, le cache. Donc voilà, je préfère passer dix minutes par mois sur ces chiffres que deux jours à remettre un site en ligne après une panne.</p>
<p>Si votre site WordPress ralentit à Abidjan ou ailleurs en Côte d'Ivoire, et que personne ne regarde le serveur, <a href="/#contact">écrivez-moi</a>.</p>
<p>À lire aussi : <a href="/blog/referencement-apres-piratage-site-ivoirien/">le nettoyage complet d'un site WordPress piraté</a> et <a href="/blog/changer-hebergeur-site-web-cote-divoire/">changer d'hébergeur sans casser son site</a>.</p>
<p><strong>Sources :</strong></p>
<ul><li><a href="https://redis.io/docs/latest/develop/reference/eviction/" target="_blank" rel="noopener">Key eviction</a>, documentation Redis</li></ul>`,d={slug:e,titre:i,description:s,date:r,maj:n,image:"",motscles:o,mots:1057,sommaire:a,html:t};export{r as date,d as default,s as description,t as html,l as image,n as maj,u as mots,o as motscles,e as slug,a as sommaire,i as titre};
