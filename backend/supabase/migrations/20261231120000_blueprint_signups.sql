-- Blueprint sign-ups, unsubscribes and the send log.
-- Only the server functions can touch these tables: RLS is on, no policy lets
-- a browser in, and the public roles have no grants.

create table public.blueprint_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null unique check (email = lower(email) and char_length(email) between 3 and 255),
  source text not null default 'home-offer-form',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.suppressed_emails (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(email)),
  reason text not null check (reason in ('unsubscribe', 'bounce', 'complaint')),
  metadata jsonb,
  created_at timestamptz not null default now()
);

create table public.email_unsubscribe_tokens (
  id uuid primary key default gen_random_uuid(),
  token text not null unique,
  email text not null unique check (email = lower(email)),
  created_at timestamptz not null default now(),
  used_at timestamptz
);

create table public.email_sends (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  status text not null default 'pending' check (status in ('pending', 'sent', 'failed')),
  provider_id text,
  error text,
  created_at timestamptz not null default now()
);
create index email_sends_created on public.email_sends (created_at);
create index email_sends_email on public.email_sends (email, created_at);

alter table public.blueprint_leads enable row level security;
alter table public.suppressed_emails enable row level security;
alter table public.email_unsubscribe_tokens enable row level security;
alter table public.email_sends enable row level security;
revoke all on public.blueprint_leads, public.suppressed_emails,
  public.email_unsubscribe_tokens, public.email_sends from anon, authenticated;
grant all on public.blueprint_leads, public.suppressed_emails,
  public.email_unsubscribe_tokens, public.email_sends to service_role;

-- Saves the lead, then decides whether an email may go out.
-- status: send | recent | suppressed | busy
create function public.signup_claim(p_name text, p_email text, p_source text)
returns table (status text, token text, send_id uuid)
language plpgsql security definer set search_path = '' as $$
declare
  v_email text := lower(btrim(p_email));
  v_token text;
  v_send uuid;
begin
  -- One sign-up at a time, so two quick clicks cannot both pass the checks.
  perform pg_catalog.pg_advisory_xact_lock(724001);

  insert into public.blueprint_leads (name, email, source)
  values (btrim(p_name), v_email, p_source)
  on conflict (email) do nothing;

  if exists (select 1 from public.suppressed_emails s where s.email = v_email) then
    return query select 'suppressed'::text, null::text, null::uuid; return;
  end if;

  if exists (select 1 from public.email_sends e
             where e.email = v_email and e.status <> 'failed' and e.created_at > now() - interval '10 minutes') then
    return query select 'recent'::text, null::text, null::uuid; return;
  end if;

  -- Resend's free plan allows 100 emails a day. Stop just short of it.
  if (select count(*) from public.email_sends e
      where e.status <> 'failed' and e.created_at > now() - interval '1 day') >= 95 then
    return query select 'busy'::text, null::text, null::uuid; return;
  end if;

  insert into public.email_unsubscribe_tokens (token, email)
  values (replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), v_email)
  on conflict (email) do nothing;
  select t.token into v_token from public.email_unsubscribe_tokens t where t.email = v_email;

  insert into public.email_sends (email) values (v_email) returning id into v_send;
  return query select 'send'::text, v_token, v_send;
end $$;

create function public.signup_finish(p_send_id uuid, p_ok boolean, p_provider_id text, p_error text)
returns void language sql security definer set search_path = '' as $$
  update public.email_sends
  set status = case when p_ok then 'sent' else 'failed' end,
      provider_id = p_provider_id, error = left(p_error, 1000)
  where id = p_send_id;
$$;

-- p_confirm false only checks the link. Returns: valid | already | done | invalid
create function public.email_unsubscribe(p_token text, p_confirm boolean)
returns text language plpgsql security definer set search_path = '' as $$
declare v public.email_unsubscribe_tokens%rowtype;
begin
  select * into v from public.email_unsubscribe_tokens t where t.token = p_token for update;
  if not found then return 'invalid'; end if;
  if v.used_at is not null then return 'already'; end if;
  if not p_confirm then return 'valid'; end if;
  insert into public.suppressed_emails (email, reason) values (v.email, 'unsubscribe')
  on conflict (email) do nothing;
  update public.email_unsubscribe_tokens set used_at = now() where id = v.id;
  return 'done';
end $$;

create function public.email_suppress(p_email text, p_reason text, p_metadata jsonb)
returns void language sql security definer set search_path = '' as $$
  insert into public.suppressed_emails (email, reason, metadata)
  values (lower(btrim(p_email)), p_reason, p_metadata)
  on conflict (email) do nothing;
$$;

revoke execute on function public.signup_claim(text, text, text),
  public.signup_finish(uuid, boolean, text, text),
  public.email_unsubscribe(text, boolean),
  public.email_suppress(text, text, jsonb) from public, anon, authenticated;
grant execute on function public.signup_claim(text, text, text),
  public.signup_finish(uuid, boolean, text, text),
  public.email_unsubscribe(text, boolean),
  public.email_suppress(text, text, jsonb) to service_role;
