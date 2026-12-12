const e="application-web-sur-mesure-abidjan-supabase-rls",r="Supabase et l'erreur 403 sur une application terrain",i="Une app de terrain à Abidjan refuse d'enregistrer un point de vente, erreur 403 et RLS. Le diagnostic SQL, le piège de insert().select() et les règles à ne pas casser.",t="2026-12-12T14:00:00.000Z",n="2026-12-12T17:00:00.000Z",o="",a=["application web sur mesure Abidjan","développeur web freelance Abidjan","Supabase RLS","erreur 403 Supabase","row-level security"],u=1137,s=[{id:"avant-de-commencer",texte:"Avant de commencer"},{id:"1-lire-le-symptome",texte:"1. Lire le symptôme"},{id:"2-regarder-les-regles-en-place",texte:"2. Regarder les règles en place"},{id:"3-le-piege-de-insert-select",texte:"3. Le piège de insert().select()"},{id:"4-ecrire-des-regles-propres",texte:"4. Écrire des règles propres"},{id:"5-ce-que-je-refuse-de-faire-pour-debloquer-vite",texte:"5. Ce que je refuse de faire pour « débloquer vite »"},{id:"6-verifier-la-correction",texte:"6. Vérifier la correction"},{id:"a-retenir",texte:"À retenir"},{id:"ma-position",texte:"Ma position"}],l=`<p>Une erreur 403 sur Supabase au moment d'enregistrer une ligne vient presque toujours de la sécurité au niveau des lignes (RLS, pour <em>row-level security</em>), c'est-à-dire des règles qui disent quel utilisateur peut lire ou écrire quelle ligne d'une table. On la règle en lisant les règles en place, en vérifiant les droits du rôle <code>authenticated</code> sur la table, et en ajoutant une règle de lecture quand le code demande à récupérer la ligne créée. Quand je construis une application web sur mesure à Abidjan, j'utilise souvent Supabase, et c'est un blocage classique.</p>
<p>C'est arrivé sur une application de terrain que je développe, utilisée par des commerciaux pour créer des points de vente depuis leur téléphone. Voici le diagnostic, étape par étape, tel que je le fais en tant que <a href="/">développeur web freelance à Abidjan</a>.</p>
<h2 id="avant-de-commencer">Avant de commencer</h2>
<p>Il faut un accès à l'éditeur SQL du projet Supabase, le code de l'application, et surtout un compte de test qui a exactement les mêmes droits qu'un vrai utilisateur. Un compte administrateur ne sert à rien pour ce diagnostic, parce qu'il ne voit pas les mêmes blocages.</p>
<h2 id="1-lire-le-symptome">1. Lire le symptôme</h2>
<p>Un commercial remplit le formulaire, appuie sur <strong>Enregistrer</strong>, et rien ne se passe. Dans la console du navigateur :</p>
<pre><code>POST /rest/v1/pdv 403 (Forbidden)</code></pre>
<p>Et dans la réponse de l'API, selon les cas :</p>
<pre><code>new row violates row-level security policy for table &quot;pdv&quot;
permission denied for table pdv</code></pre>
<p>Ces deux messages ne disent pas la même chose. Le premier vient d'une règle RLS qui refuse la ligne. Le second vient d'un droit manquant au niveau de la table elle-même, avant même que les règles RLS soient lues. Je note toujours lequel des deux apparaît avant de toucher à quoi que ce soit, parce que la correction n'est pas la même.</p>
<p>Sur le terrain, l'utilisateur ne voit souvent aucun de ces messages. Il voit un bouton qui ne réagit pas, ou un chargement qui tourne. Donc la première amélioration, avant même la correction, c'est d'afficher un message d'erreur clair dans l'application quand <code>error</code> n'est pas vide.</p>
<h2 id="2-regarder-les-regles-en-place">2. Regarder les règles en place</h2>
<p>Dans l'éditeur SQL de Supabase, je liste les règles de la table :</p>
<pre><code>select policyname, cmd, roles, qual, with_check
from pg_policies
where tablename = 'pdv';</code></pre>
<ul><li><code>cmd</code> dit pour quelle opération la règle s'applique (SELECT, INSERT, UPDATE, DELETE ou ALL).</li><li><code>roles</code> dit à quels rôles elle s'applique, en général <code>authenticated</code> pour les utilisateurs connectés.</li><li><code>qual</code> est la condition pour lire ou modifier une ligne existante, <code>with_check</code> la condition pour écrire une nouvelle ligne.</li></ul>
<p>Puis les droits accordés aux rôles :</p>
<pre><code>select grantee, privilege_type
from information_schema.role_table_grants
where table_name = 'pdv';</code></pre>
<p>Le rôle <code>authenticated</code> doit avoir le droit <code>INSERT</code> sur la table, et une règle RLS doit autoriser l'insertion pour l'utilisateur connecté. Si le droit manque, c'est le message « permission denied ». Si la règle manque ou refuse, c'est « violates row-level security policy ».</p>
<h2 id="3-le-piege-de-insert-select">3. Le piège de insert().select()</h2>
<p>Dans le code de l'application, l'enregistrement ressemblait à ceci :</p>
<pre><code>const { data, error } = await supabase
  .from('pdv')
  .insert(nouveauPdv)
  .select()</code></pre>
<p>Le <code>.select()</code> à la fin demande à Supabase de renvoyer la ligne créée. Pour la renvoyer, Supabase doit pouvoir la lire. Il faut donc une règle <code>INSERT</code> et aussi une règle <code>SELECT</code> qui autorise l'utilisateur à voir cette ligne. Sans la règle de lecture, l'insertion est refusée, même si la règle d'insertion est correcte. C'est le piège qui m'a fait perdre le plus de temps.</p>
<p>La <a href="https://supabase.com/docs/guides/database/postgres/row-level-security" target="_blank" rel="noopener">documentation de Supabase sur la RLS</a> dit la même chose pour les mises à jour, une opération <code>UPDATE</code> demande aussi une règle <code>SELECT</code> correspondante.</p>
<h2 id="4-ecrire-des-regles-propres">4. Écrire des règles propres</h2>
<p>Une règle d'insertion liée à l'utilisateur connecté :</p>
<pre><code>create policy &quot;pdv_insert_own&quot;
on public.pdv for insert
to authenticated
with check (created_by = auth.uid());</code></pre>
<p>Et la règle de lecture qui va avec :</p>
<pre><code>create policy &quot;pdv_select_own&quot;
on public.pdv for select
to authenticated
using (created_by = auth.uid());</code></pre>
<ul><li><code>auth.uid()</code> renvoie l'identifiant de l'utilisateur connecté qui fait la requête.</li><li><code>with check</code> vérifie la ligne qu'on essaie d'écrire, <code>using</code> filtre les lignes qu'on a le droit de voir.</li></ul>
<p>Sur une application de terrain, il arrive qu'un commercial ne voie pas seulement ses propres points de vente, qu'un superviseur voie ceux de son équipe et un responsable ceux de sa région. Dans ce cas, je garde la règle courte et je mets la logique dans une table d'affectation (qui appartient à quelle équipe) que la règle interroge. Une règle de vingt lignes avec des sous-requêtes partout devient impossible à relire six mois plus tard.</p>
<h2 id="5-ce-que-je-refuse-de-faire-pour-debloquer-vite">5. Ce que je refuse de faire pour « débloquer vite »</h2>
<p>Trois raccourcis circulent sur les forums. Je n'en utilise aucun.</p>
<ul><li>Écrire <code>with check (true)</code>, qui laisse n'importe quel utilisateur connecté écrire n'importe quoi.</li><li>Désactiver la RLS sur la table, ce qui ouvre toutes les données à l'API publique.</li><li>Mettre la clé <code>service_role</code> dans l'application mobile ou le navigateur. Selon la documentation de Supabase, cette clé passe par un rôle qui ignore toutes les règles RLS. Une fois dans le code client, n'importe qui peut la récupérer en ouvrant l'application.</li></ul>
<p>L'application fonctionnerait, oui, mais les données des clients seraient exposées.</p>
<h2 id="6-verifier-la-correction">6. Vérifier la correction</h2>
<p>Je teste avec un vrai compte de commercial, pas avec un compte administrateur. Je crée un point de vente, je vérifie qu'il apparaît, puis je vérifie qu'un autre commercial ne peut pas le voir si la règle prévoit le contraire. Un test qui passe avec le compte admin ne prouve rien sur la RLS.</p>
<p>Je teste aussi le cas inverse, celui qui doit échouer. Un commercial qui essaie d'enregistrer un point de vente au nom d'un collègue doit recevoir un refus. Si ce refus n'arrive pas, la règle est trop large.</p>
<h2 id="a-retenir">À retenir</h2>
<ul><li>« permission denied » veut dire un droit manquant sur la table, « violates row-level security policy » une règle qui refuse.</li><li><code>insert().select()</code> demande une règle d'insertion et une règle de lecture.</li><li>Jamais de <code>with check (true)</code>, jamais de RLS désactivée, jamais de clé <code>service_role</code> côté client.</li><li>On teste avec un compte qui a les droits d'un vrai utilisateur, dans les deux sens.</li></ul>
<h2 id="ma-position">Ma position</h2>
<p>La RLS de Supabase est contraignante au début, mais c'est elle qui protège les données quand l'application est entre les mains de dizaines d'utilisateurs sur le terrain. Donc voilà, je préfère écrire deux règles de plus et les tester que livrer une application rapide et ouverte à tous.</p>
<p>Vous avez un projet d'application web ou mobile avec une base de données à protéger ? <a href="/#contact">Écrivez-moi</a>.</p>
<p>À lire aussi : <a href="/blog/changer-hebergeur-site-web-cote-divoire/">changer d'hébergeur sans casser son site</a> et <a href="/blog/application-mobile-qr-code-expire/">un QR code d'application qui expire</a>.</p>
<p><strong>Sources :</strong></p>
<ul><li><a href="https://supabase.com/docs/guides/database/postgres/row-level-security" target="_blank" rel="noopener">Row Level Security</a>, documentation Supabase</li></ul>`,c={slug:e,titre:r,description:i,date:t,maj:n,image:"",motscles:a,mots:1137,sommaire:s,html:l};export{t as date,c as default,i as description,l as html,o as image,n as maj,u as mots,a as motscles,e as slug,s as sommaire,r as titre};
