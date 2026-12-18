-- QC mod Verden: fælles leaderboard
create table if not exists public.scores (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 12),
  score integer not null check (score between 0 and 500000),
  lvl smallint not null check (lvl between 0 and 7),
  w smallint not null check (w between 1 and 5)
);
create index if not exists scores_score_idx on public.scores (score desc);
alter table public.scores enable row level security;
drop policy if exists "alle kan laese" on public.scores;
drop policy if exists "alle kan indsende" on public.scores;
create policy "alle kan laese" on public.scores for select to anon using (true);
create policy "alle kan indsende" on public.scores for insert to anon with check (true);
grant select, insert on public.scores to anon;
