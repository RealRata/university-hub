-- RealRata Workspace: ejecuta en Supabase > SQL Editor > New query
create table if not exists public.app_sync (
 user_id uuid not null references auth.users(id) on delete cascade,
 app_id text not null check (app_id in ('university-hub','ciencia-datos','finanzas')),
 payload jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now(),
 primary key(user_id,app_id)
);
alter table public.app_sync enable row level security;
drop policy if exists "Users can read their own app data" on public.app_sync;
create policy "Users can read their own app data" on public.app_sync for select to authenticated using(auth.uid()=user_id);
drop policy if exists "Users can insert their own app data" on public.app_sync;
create policy "Users can insert their own app data" on public.app_sync for insert to authenticated with check(auth.uid()=user_id);
drop policy if exists "Users can update their own app data" on public.app_sync;
create policy "Users can update their own app data" on public.app_sync for update to authenticated using(auth.uid()=user_id) with check(auth.uid()=user_id);
grant select, insert, update on table public.app_sync to authenticated;
