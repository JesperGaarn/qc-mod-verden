-- QC mod Verden: dagens udfordring og boss rush
create table if not exists public.daily_scores (id bigint generated always as identity primary key, created_at timestamptz not null default now(), day date not null check (day between current_date - 1 and current_date + 1), name text not null check (char_length(name) between 1 and 12), lv smallint not null check (lv between 0 and 30), w smallint not null check (w between 1 and 9), t integer not null check (t between 1000 and 900000), pts integer not null check (pts between 0 and 200000), ver smallint not null check (ver >= 7));
create index if not exists daily_scores_day_t on public.daily_scores (day, t);
alter table public.daily_scores enable row level security;
create policy "alle kan laese" on public.daily_scores for select to anon using (true);
create policy "alle kan indsende" on public.daily_scores for insert to anon with check (true);
grant select, insert on public.daily_scores to anon;
create table if not exists public.rush_scores (id bigint generated always as identity primary key, created_at timestamptz not null default now(), name text not null check (char_length(name) between 1 and 12), w smallint not null check (w between 1 and 9), n smallint not null check (n between 1 and 30), t integer not null check (t between 1000 and 7200000), ver smallint not null check (ver >= 7));
create index if not exists rush_scores_w_n_t on public.rush_scores (w, n desc, t);
alter table public.rush_scores enable row level security;
create policy "alle kan laese" on public.rush_scores for select to anon using (true);
create policy "alle kan indsende" on public.rush_scores for insert to anon with check (true);
grant select, insert on public.rush_scores to anon;
