create table if not exists public.weekly_scores (id bigint generated always as identity primary key, created_at timestamptz not null default now(), wk date not null check (wk between current_date - 8 and current_date + 1), name text not null check (char_length(name) between 1 and 12), lv smallint not null check (lv between 0 and 30), w smallint not null check (w between 1 and 9), t integer not null check (t between 1000 and 900000), pts integer not null check (pts between 0 and 200000), ver smallint not null check (ver >= 7));
create index if not exists weekly_scores_wk_t on public.weekly_scores (wk, t);
alter table public.weekly_scores enable row level security;
create policy "alle kan laese" on public.weekly_scores for select to anon using (true);
create policy "alle kan indsende" on public.weekly_scores for insert to anon with check (true);
grant select, insert on public.weekly_scores to anon;
