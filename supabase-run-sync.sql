-- Kaizo Atlas 2.2.1 : synchronisation des runs avec le compte
-- À exécuter une fois dans l'éditeur SQL de Supabase.

create table if not exists public.run_sync (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.run_sync enable row level security;

drop policy if exists "run_sync_select_own" on public.run_sync;
drop policy if exists "run_sync_insert_own" on public.run_sync;
drop policy if exists "run_sync_update_own" on public.run_sync;
drop policy if exists "run_sync_delete_own" on public.run_sync;

create policy "run_sync_select_own" on public.run_sync for select using (auth.uid() = user_id);
create policy "run_sync_insert_own" on public.run_sync for insert with check (auth.uid() = user_id);
create policy "run_sync_update_own" on public.run_sync for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "run_sync_delete_own" on public.run_sync for delete using (auth.uid() = user_id);

grant select, insert, update, delete on public.run_sync to authenticated;
