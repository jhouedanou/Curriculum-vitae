---
titre: Supabase et l'erreur 403 sur une application terrain
description: Une app de terrain à Abidjan refuse d'enregistrer un point de vente, erreur 403 et RLS. Le diagnostic SQL, le piège de insert().select() et les règles à ne pas casser.
date: 2026-12-12T14:00:00Z
motscles: application web sur mesure Abidjan, développeur web freelance Abidjan, Supabase RLS, erreur 403 Supabase, row-level security
brouillon: non
---

Quand je construis une application web sur mesure à Abidjan, j'utilise souvent Supabase : une base PostgreSQL, l'authentification et une API prête à l'emploi. C'est rapide à mettre en place. Mais Supabase protège les tables avec la sécurité au niveau des lignes (RLS), et une règle mal écrite bloque l'application sans message clair pour l'utilisateur.

C'est ce qui est arrivé sur une application de terrain que je développe, utilisée par des commerciaux pour créer des points de vente depuis leur téléphone. Voici le diagnostic, étape par étape, tel que je le fais en tant que [développeur web freelance à Abidjan](/).

## Le symptôme

Un commercial remplit le formulaire, appuie sur Enregistrer, et rien ne se passe. Dans la console du navigateur :

```text
POST /rest/v1/pdv 403 (Forbidden)
```

Et dans la réponse de l'API, selon les cas :

```text
new row violates row-level security policy for table "pdv"
permission denied for table pdv
```

Ces deux messages ne disent pas la même chose. Le premier vient d'une règle RLS qui refuse la ligne. Le second vient d'un droit manquant au niveau de la table elle-même, avant même que les règles RLS soient lues.

## Regarder les règles en place

Dans l'éditeur SQL de Supabase, je liste les règles de la table :

```sql
select policyname, cmd, roles, qual, with_check
from pg_policies
where tablename = 'pdv';
```

Puis les droits accordés aux rôles :

```sql
select grantee, privilege_type
from information_schema.role_table_grants
where table_name = 'pdv';
```

Le rôle `authenticated` doit avoir le droit `INSERT` sur la table, et une règle RLS doit autoriser l'insertion pour l'utilisateur connecté. Si le droit manque, c'est le message « permission denied ». Si la règle manque ou refuse, c'est « violates row-level security policy ».

## Le piège de insert().select()

Dans le code de l'application, l'enregistrement ressemblait à ceci :

```js
const { data, error } = await supabase
  .from('pdv')
  .insert(nouveauPdv)
  .select()
```

Le `.select()` à la fin demande à Supabase de renvoyer la ligne créée. Pour la renvoyer, Supabase doit pouvoir la lire. Il faut donc une règle `INSERT` et aussi une règle `SELECT` qui autorise l'utilisateur à voir cette ligne. Sans la règle de lecture, l'insertion est refusée, même si la règle d'insertion est correcte. C'est le piège qui fait perdre le plus de temps.

Une règle d'insertion propre, liée à l'utilisateur connecté :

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

Adaptez la condition à votre modèle : par équipe, par région, par rôle.

## Ce que je refuse de faire pour « débloquer vite »

Trois raccourcis circulent sur les forums. Je n'en utilise aucun :

- écrire `with check (true)`, qui laisse n'importe quel utilisateur connecté écrire n'importe quoi ;
- désactiver la RLS sur la table, ce qui ouvre toutes les données à l'API publique ;
- mettre la clé `service_role` dans l'application mobile ou le navigateur. Cette clé ignore toutes les règles. Une fois dans le code client, n'importe qui peut la récupérer.

L'application fonctionnerait, oui, mais les données des clients seraient exposées.

## Vérifier la correction

Je teste avec un vrai compte de commercial, pas avec un compte administrateur. Je crée un point de vente, je vérifie qu'il apparaît, puis je vérifie qu'un autre commercial ne peut pas le voir si la règle prévoit le contraire. Un test qui passe avec le compte admin ne prouve rien sur la RLS.

## Ma position

La RLS de Supabase est contraignante au début, mais c'est elle qui protège les données quand l'application est entre les mains de dizaines d'utilisateurs sur le terrain. Je préfère écrire deux règles de plus et les tester que livrer une application rapide et ouverte à tous.

Vous avez un projet d'application web ou mobile avec une base de données à protéger ? [Écrivez-moi](/#contact).

À lire aussi : [changer d'hébergeur sans casser son site](/blog/changer-hebergeur-site-web-cote-divoire/) et [un QR code d'application qui expire](/blog/application-mobile-qr-code-expire/).
