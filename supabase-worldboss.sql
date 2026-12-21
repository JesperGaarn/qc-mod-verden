create table if not exists public.wb_hits (id bigint generated always as identity primary key, created_at timestamptz not null default now(), wk date not null check (wk between current_date - 8 and current_date + 1), name text not null check (char_length(name) between 1 and 12), dmg integer not null check (dmg between 1 and 5000), ver smallint not null check (ver >= 7));
alter table public.wb_hits add column if not exists sec smallint not null default 0 check (sec between 0 and 90);
create index if not exists wb_hits_wk on public.wb_hits (wk);
alter table public.wb_hits enable row level security;
drop policy if exists "alle kan laese" on public.wb_hits;
drop policy if exists "alle kan indsende" on public.wb_hits;
create policy "alle kan laese" on public.wb_hits for select to anon using (true);
create policy "alle kan indsende" on public.wb_hits for insert to anon with check (true);
grant select, insert on public.wb_hits to anon;
