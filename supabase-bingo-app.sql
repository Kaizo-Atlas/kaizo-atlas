-- Kaizo Atlas 3.0 : Bingo alimenté par les runs de l’application Windows
-- À exécuter une fois dans l’éditeur SQL de Supabase.

create or replace function public.sync_bingo_app(p_week date)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  donnees jsonb;
  jeu text;
  r jsonb;
  ts timestamptz;
  jour date;
  sem date;
  nb int;
  poke text;
  ajoutes int := 0;
begin
  if uid is null then
    raise exception 'Connexion requise';
  end if;

  select data into donnees from public.run_sync where user_id = uid;
  if donnees is null then
    return 0;
  end if;

  for jeu in select jsonb_object_keys(coalesce(donnees -> 'jeux', '{}'::jsonb)) loop
    for r in select * from jsonb_array_elements(coalesce(donnees -> 'jeux' -> jeu -> 'runs', '[]'::jsonb)) loop
      -- Seules les runs terminées envoyées par le compagnon PC comptent.
      if coalesce(r ->> 'note', '') !~* '\(compagnon PC\)\s*$' then
        continue;
      end if;
      begin
        ts := (r ->> 'date')::timestamptz;
      exception when others then
        continue;
      end;
      if ts is null then
        continue;
      end if;

      -- Semaine du lundi UTC, comme le site.
      jour := (ts at time zone 'UTC')::date;
      sem := jour - (extract(isodow from jour)::int - 1);
      if sem <> p_week then
        continue;
      end if;

      nb := coalesce((r ->> 'n')::int, 0);
      poke := coalesce(r ->> 'p', '');
      if nb <= 0 or poke = '' then
        continue;
      end if;

      if not exists (
        select 1 from public.bingo_entries
        where user_id = uid
          and week = p_week
          and game = jeu
          and pokemon = poke
          and bosses = nb
      ) then
        insert into public.bingo_entries (user_id, week, game, pokemon, bosses, verified)
        values (uid, p_week, jeu, poke, nb, true);
        ajoutes := ajoutes + 1;
      end if;
    end loop;
  end loop;

  return ajoutes;
end;
$$;

revoke all on function public.sync_bingo_app(date) from public;
grant execute on function public.sync_bingo_app(date) to authenticated;
