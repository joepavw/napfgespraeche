-- Napfgespräche Praxis-App · Supabase-Schema
-- Im SQL-Editor des Supabase-Projekts einmal ausführen.

-- 1) Zugelassene Nutzer (nur diese E-Mails dürfen lesen/schreiben)
create table if not exists public.team (email text primary key, name text, role text default 'berater');
insert into public.team (email, name) values ('joe.rahn@gmail.com', 'Joe') on conflict do nothing;
-- Sabines Adresse hier ergänzen:
-- insert into public.team (email, name) values ('sabine@…', 'Sabine');

create or replace function public.is_team() returns boolean language sql stable as $$
  select exists (select 1 from public.team t where lower(t.email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

-- 2) Dokumentenspeicher: ein Datensatz je Kunde/Tier/Fall/Befund/Plan/Aufgabe/Logeintrag
create table if not exists public.records (
  id uuid primary key,
  kind text not null check (kind in ('clients','animals','cases','findings','plans','tasks','log')),
  data jsonb not null,
  created_by text default (auth.jwt() ->> 'email'),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists records_kind_idx on public.records (kind);
create index if not exists records_updated_idx on public.records (updated_at);

alter table public.records enable row level security;
alter table public.team enable row level security;
drop policy if exists team_rw on public.records;
create policy team_rw on public.records for all to authenticated using (public.is_team()) with check (public.is_team());
drop policy if exists team_read on public.team;
create policy team_read on public.team for select to authenticated using (public.is_team());

-- 3) Dateien (Befunde als PDF/Bild): privater Bucket "befunde"
insert into storage.buckets (id, name, public) values ('befunde', 'befunde', false) on conflict do nothing;
drop policy if exists befunde_rw on storage.objects;
create policy befunde_rw on storage.objects for all to authenticated
  using (bucket_id = 'befunde' and public.is_team()) with check (bucket_id = 'befunde' and public.is_team());

-- 4) Realtime (optional, damit Joe und Sabine gleichzeitig arbeiten können)
alter publication supabase_realtime add table public.records;
