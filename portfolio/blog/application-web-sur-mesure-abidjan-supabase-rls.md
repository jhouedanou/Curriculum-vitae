---
titre: Supabase et l'erreur 403 sur une application terrain
description: Une app de terrain à Abidjan refuse d'enregistrer un point de vente, erreur 403 et RLS. Le diagnostic SQL, le piège de insert().select() et les règles à ne pas casser.
date: 2026-12-12T14:00:00Z
maj: 2026-12-12T17:00:00Z
motscles: application web sur mesure Abidjan, développeur web freelance Abidjan, Supabase RLS, erreur 403 Supabase, row-level security
brouillon: non
---

Une erreur 403 sur Supabase au moment d'enregistrer une ligne vient presque toujours de la sécurité au niveau des lignes (RLS, pour *row-level security*), c'est-à-dire des règles qui disent quel utilisateur peut lire ou écrire quelle ligne d'une table. On la règle en lisant les règles en place, en vérifiant les droits du rôle `authenticated` sur la table, et en ajoutant une règle de lecture quand le code demande à récupérer la ligne créée. Quand je construis une application web sur mesure à Abidjan, j'utilise souvent Supabase, et c'est un blocage classique.

C'est arrivé sur une application de terrain que je développe, utilisée par des commerciaux pour créer des points de vente depuis leur téléphone. Voici le diagnostic, étape par étape, tel que je le fais en tant que [développeur web freelance à Abidjan](/).

## Avant de commencer

Il faut un accès à l'éditeur SQL du projet Supabase, le code de l'application, et surtout un compte de test qui a exactement les mêmes droits qu'un vrai utilisateur. Un compte administrateur ne sert à rien pour ce diagnostic, parce qu'il ne voit pas les mêmes blocages.

## 1. Lire le symptôme

Un commercial remplit le formulaire, appuie sur **Enregistrer**, et rien ne se passe. Dans la console du navigateur :

```text
POST /rest/v1/pdv 403 (Forbidden)
```

Et dans la réponse de l'API, selon les cas :

```text
new row violates row-level security policy for table "pdv"
permission denied for table pdv
```

Ces deux messages ne disent pas la même chose. Le premier vient d'une règle RLS qui refuse la ligne. Le second vient d'un droit manquant au niveau de la table elle-même, avant même que les règles RLS soient lues. Je note toujours lequel des deux apparaît avant de toucher à quoi que ce soit, parce que la correction n'est pas la même.

Sur le terrain, l'utilisateur ne voit souvent aucun de ces messages. Il voit un bouton qui ne réagit pas, ou un chargement qui tourne. Donc la première amélioration, avant même la correction, c'est d'afficher un message d'erreur clair dans l'application quand `error` n'est pas vide.

## 2. Regarder les règles en place

Dans l'éditeur SQL de Supabase, je liste les règles de la table :

```sql
select policyname, cmd, roles, qual, with_check
from pg_policies
where tablename = 'pdv';
```

- `cmd` dit pour quelle opération la règle s'applique (SELECT, INSERT, UPDATE, DELETE ou ALL).
- `roles` dit à quels rôles elle s'applique, en général `authenticated` pour les utilisateurs connectés.
- `qual` est la condition pour lire ou modifier une ligne existante, `with_check` la condition pour écrire une nouvelle ligne.

Puis les droits accordés aux rôles :

```sql
select grantee, privilege_type
from information_schema.role_table_grants
where table_name = 'pdv';
```

Le rôle `authenticated` doit avoir le droit `INSERT` sur la table, et une règle RLS doit autoriser l'insertion pour l'utilisateur connecté. Si le droit manque, c'est le message « permission denied ». Si la règle manque ou refuse, c'est « violates row-level security policy ».

## 3. Le piège de insert().select()

Dans le code de l'application, l'enregistrement ressemblait à ceci :

```js
const { data, error } = await supabase
  .from('pdv')
  .insert(nouveauPdv)
  .select()
```

Le `.select()` à la fin demande à Supabase de renvoyer la ligne créée. Pour la renvoyer, Supabase doit pouvoir la lire. Il faut donc une règle `INSERT` et aussi une règle `SELECT` qui autorise l'utilisateur à voir cette ligne. Sans la règle de lecture, l'insertion est refusée, même si la règle d'insertion est correcte. C'est le piège qui m'a fait perdre le plus de temps.

La [documentation de Supabase sur la RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) dit la même chose pour les mises à jour, une opération `UPDATE` demande aussi une règle `SELECT` correspondante.

## 4. Écrire des règles propres

Une règle d'insertion liée à l'utilisateur connecté :

```sql
create policy "pdv_insert_own"
on public.pdv for insert
to authenticated
with check (created_by = auth.uid());
```

Et la règle de lecture qui va avec :

```sql
create policy "pdv_select_own"
on public.pdv for select
to authenticated
using (created_by = auth.uid());
```

- `auth.uid()` renvoie l'identifiant de l'utilisateur connecté qui fait la requête.
- `with check` vérifie la ligne qu'on essaie d'écrire, `using` filtre les lignes qu'on a le droit de voir.

Sur une application de terrain, il arrive qu'un commercial ne voie pas seulement ses propres points de vente, qu'un superviseur voie ceux de son équipe et un responsable ceux de sa région. Dans ce cas, je garde la règle courte et je mets la logique dans une table d'affectation (qui appartient à quelle équipe) que la règle interroge. Une règle de vingt lignes avec des sous-requêtes partout devient impossible à relire six mois plus tard.

## 5. Ce que je refuse de faire pour « débloquer vite »

Trois raccourcis circulent sur les forums. Je n'en utilise aucun.

- Écrire `with check (true)`, qui laisse n'importe quel utilisateur connecté écrire n'importe quoi.
- Désactiver la RLS sur la table, ce qui ouvre toutes les données à l'API publique.
- Mettre la clé `service_role` dans l'application mobile ou le navigateur. Selon la documentation de Supabase, cette clé passe par un rôle qui ignore toutes les règles RLS. Une fois dans le code client, n'importe qui peut la récupérer en ouvrant l'application.

L'application fonctionnerait, oui, mais les données des clients seraient exposées.

## 6. Vérifier la correction

Je teste avec un vrai compte de commercial, pas avec un compte administrateur. Je crée un point de vente, je vérifie qu'il apparaît, puis je vérifie qu'un autre commercial ne peut pas le voir si la règle prévoit le contraire. Un test qui passe avec le compte admin ne prouve rien sur la RLS.

Je teste aussi le cas inverse, celui qui doit échouer. Un commercial qui essaie d'enregistrer un point de vente au nom d'un collègue doit recevoir un refus. Si ce refus n'arrive pas, la règle est trop large.

## À retenir

- « permission denied » veut dire un droit manquant sur la table, « violates row-level security policy » une règle qui refuse.
- `insert().select()` demande une règle d'insertion et une règle de lecture.
- Jamais de `with check (true)`, jamais de RLS désactivée, jamais de clé `service_role` côté client.
- On teste avec un compte qui a les droits d'un vrai utilisateur, dans les deux sens.

## Ma position

La RLS de Supabase est contraignante au début, mais c'est elle qui protège les données quand l'application est entre les mains de dizaines d'utilisateurs sur le terrain. Donc voilà, je préfère écrire deux règles de plus et les tester que livrer une application rapide et ouverte à tous.

Vous avez un projet d'application web ou mobile avec une base de données à protéger ? [Écrivez-moi](/#contact).

À lire aussi : [changer d'hébergeur sans casser son site](/blog/changer-hebergeur-site-web-cote-divoire/) et [un QR code d'application qui expire](/blog/application-mobile-qr-code-expire/).

**Sources :**

- [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security), documentation Supabase
