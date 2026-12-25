-- Промокоды для друзей. Выполнить один раз в SQL Editor Supabase.

create table if not exists invite_codes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  code text unique not null
);
create table if not exists invite_uses (
  invitee uuid primary key references auth.users(id) on delete cascade,
  referrer uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table invite_codes enable row level security;
alter table invite_uses enable row level security;

-- Свой код приглашения (создается один раз)
create or replace function get_invite_code()
returns text language plpgsql security definer set search_path = public
as $$
declare uid uuid := auth.uid(); c text;
begin
  if uid is null then return 'no_auth'; end if;
  select code into c from invite_codes where user_id = uid;
  if c is null then
    loop
      c := 'FR' || upper(substr(md5(random()::text || clock_timestamp()::text || uid::text), 1, 6));
      begin
        insert into invite_codes (user_id, code) values (uid, c);
        exit;
      exception when unique_violation then
        select code into c from invite_codes where user_id = uid;
        if c is not null then exit; end if;
      end;
    end loop;
  end if;
  return c;
end $$;

-- Ввод чужого кода: +300 монет обоим, один раз на аккаунт, максимум 50 приглашений на игрока
create or replace function redeem_invite(p_code text)
returns text language plpgsql security definer set search_path = public
as $$
declare uid uuid := auth.uid(); ref uuid; n int;
begin
  if uid is null then return 'no_auth'; end if;
  select user_id into ref from invite_codes where code = upper(trim(p_code));
  if ref is null then return 'not_found'; end if;
  if ref = uid then return 'self'; end if;
  if exists (select 1 from invite_uses where invitee = uid) then return 'already'; end if;
  select count(*) into n from invite_uses where referrer = ref;
  if n >= 50 then return 'limit'; end if;

  insert into invite_uses (invitee, referrer) values (uid, ref);

  update game_profiles
  set data = jsonb_set(data, '{coins}', to_jsonb(coalesce((data->>'coins')::int, 0) + 300))
  where user_id in (uid, ref);

  return 'ok';
end $$;

revoke all on function get_invite_code() from public, anon;
revoke all on function redeem_invite(text) from public, anon;
grant execute on function get_invite_code() to authenticated;
grant execute on function redeem_invite(text) to authenticated;
