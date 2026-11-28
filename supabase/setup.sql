-- Ghar Kharcha: online storage.
-- Run this whole file once in the Supabase SQL Editor, then run the last
-- (commented) line with your own family code.

create table if not exists public.kharcha_ledgers (
  hash text primary key,
  created_at timestamptz not null default now()
);

create table if not exists public.kharcha_rows (
  ledger text not null references public.kharcha_ledgers (hash) on delete cascade,
  key text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (ledger, key)
);

-- No policies on purpose: the tables cannot be read or written directly with
-- the public key. Everything goes through the functions below, which need
-- the family code.
alter table public.kharcha_ledgers enable row level security;
alter table public.kharcha_rows enable row level security;

create or replace function public.kharcha_hash(p_code text)
returns text language sql immutable
as $$ select encode(sha256(convert_to(p_code, 'UTF8')), 'hex') $$;

create or replace function public.kharcha_check(p_code text)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from kharcha_ledgers l where l.hash = kharcha_hash(p_code)) $$;

create or replace function public.kharcha_pull(p_code text, p_since timestamptz default null)
returns table (key text, data jsonb, updated_at timestamptz)
language sql stable security definer set search_path = public
as $$
  select r.key, r.data, r.updated_at
  from kharcha_rows r
  where r.ledger = kharcha_hash(p_code)
    and (p_since is null or r.updated_at > p_since)
  order by r.updated_at
$$;

create or replace function public.kharcha_push(p_code text, p_key text, p_data jsonb)
returns timestamptz language plpgsql security definer set search_path = public
as $$
declare
  h text := kharcha_hash(p_code);
  ts timestamptz;
begin
  if not exists (select 1 from kharcha_ledgers l where l.hash = h) then
    raise exception 'unknown family code';
  end if;
  if p_key !~ '^(settings|[0-9]{4}-[0-9]{2})$' then
    raise exception 'bad key';
  end if;
  if length(p_data::text) > 200000 then
    raise exception 'too large';
  end if;
  insert into kharcha_rows as r (ledger, key, data, updated_at)
  values (h, p_key, p_data, clock_timestamp())
  on conflict (ledger, key) do update set data = excluded.data, updated_at = excluded.updated_at
  returning r.updated_at into ts;
  return ts;
end
$$;

create or replace function public.kharcha_create_ledger(p_code text)
returns text language plpgsql security definer set search_path = public
as $$
begin
  if length(p_code) < 12 then
    raise exception 'family code must be at least 12 characters';
  end if;
  insert into kharcha_ledgers (hash) values (kharcha_hash(p_code)) on conflict do nothing;
  return 'ready';
end
$$;

revoke all on function public.kharcha_hash(text) from public, anon, authenticated;
revoke all on function public.kharcha_check(text) from public;
revoke all on function public.kharcha_pull(text, timestamptz) from public;
revoke all on function public.kharcha_push(text, text, jsonb) from public;
revoke all on function public.kharcha_create_ledger(text) from public, anon, authenticated;

grant execute on function public.kharcha_check(text) to anon, authenticated;
grant execute on function public.kharcha_pull(text, timestamptz) to anon, authenticated;
grant execute on function public.kharcha_push(text, text, jsonb) to anon, authenticated;

-- Last step: choose a long family code (12+ characters, hard to guess) and run:
-- select public.kharcha_create_ledger('PUT-YOUR-FAMILY-CODE-HERE');
