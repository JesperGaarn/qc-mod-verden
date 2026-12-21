-- QC mod Verden: hvem er online lige nu
create table if not exists public.qc_online(
  dev  text primary key,
  name text,
  mode text,
  seen timestamptz not null default now()
);
alter table public.qc_online enable row level security;

drop policy if exists "online laes" on public.qc_online;
create policy "online laes" on public.qc_online for select to anon, authenticated using (true);

-- enhedens id er ikke synligt for andre, kun navn, hvad de laver og hvornår
revoke all on public.qc_online from anon, authenticated;
grant select (name, mode, seen) on public.qc_online to anon, authenticated;

create or replace function public.qc_ping(d text, n text, m text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare c integer;
begin
  if d is null or length(d) < 8 or length(d) > 40 then return 0; end if;
  insert into qc_online(dev, name, mode, seen)
  values (d, nullif(left(coalesce(n,''),16),''), left(coalesce(m,''),12), now())
  on conflict (dev) do update set name = excluded.name, mode = excluded.mode, seen = now();
  delete from qc_online where seen < now() - interval '1 day';
  select count(*) into c from qc_online where seen > now() - interval '2 minutes';
  return c;
end $$;

revoke all on function public.qc_ping(text,text,text) from public;
grant execute on function public.qc_ping(text,text,text) to anon, authenticated;
