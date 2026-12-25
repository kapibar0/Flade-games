-- Коды для друзей: меняются каждые 30 минут, при вводе создаётся заявка в друзья.
-- Выполнить ПОСЛЕ supabase/invites.sql.

alter table invite_codes add column if not exists friend_code text;
alter table invite_codes add column if not exists created_at timestamptz not null default now();

-- Свой код (обновляется, если прошло 30 минут)
create or replace function get_invite_code()
returns text language plpgsql security definer set search_path = public
as $$
declare uid uuid := auth.uid(); c text; ts timestamptz; fc text;
begin
  if uid is null then return 'no_auth'; end if;
  select code, created_at into c, ts from invite_codes where user_id = uid;
  if c is not null and ts > now() - interval '30 minutes' then
    return c;
  end if;
  c := 'FR' || upper(substr(md5(random()::text || clock_timestamp()::text || uid::text), 1, 6));
  select friend_my_code()::text into fc;
  insert into invite_codes (user_id, code, friend_code, created_at)
  values (uid, c, fc, now())
  on conflict (user_id) do update
    set code = excluded.code, friend_code = excluded.friend_code, created_at = now();
  return c;
end $$;

-- Код дружбы пригласившего (только для действующего кода)
create or replace function invite_friend_code(p_code text)
returns text language sql security definer set search_path = public
as $$
  select friend_code from invite_codes
  where code = upper(trim(p_code))
    and created_at > now() - interval '30 minutes'
    and user_id <> coalesce(auth.uid(), '00000000-0000-0000-0000-000000000000'::uuid);
$$;

-- Ввод кода: +300 монет обоим, только действующий код
create or replace function redeem_invite(p_code text)
returns text language plpgsql security definer set search_path = public
as $$
declare uid uuid := auth.uid(); ref uuid; n int;
begin
  if uid is null then return 'no_auth'; end if;
  select user_id into ref from invite_codes
  where code = upper(trim(p_code)) and created_at > now() - interval '30 minutes';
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

grant execute on function get_invite_code() to authenticated;
grant execute on function invite_friend_code(text) to authenticated;
grant execute on function redeem_invite(text) to authenticated;
