-- Админ-команды бота: промокоды, монеты, премиум, галочки, значки. Выполнить в SQL Editor Supabase.
-- Все функции проверяют пароль бота через bot_check.

create or replace function bot_promo_create(p_pass text, p_code text, p_coins int, p_max int, p_days int)
returns text language plpgsql security definer set search_path = public
as $$
begin
  if not bot_check(p_pass) then return 'forbidden'; end if;
  if p_code is null or p_code !~ '^[A-Za-z0-9_-]{3,20}$' then return 'bad_code'; end if;
  if p_coins is null or p_coins < 1 or p_coins > 100000 then return 'bad_coins'; end if;
  insert into promo_codes (code, reward, max_uses, uses, expires_at)
  values (
    upper(p_code),
    json_build_object('type', 'coins', 'value', p_coins)::jsonb,
    nullif(greatest(coalesce(p_max, 0), 0), 0),
    0,
    case when coalesce(p_days, 0) > 0 then now() + make_interval(days => p_days) else null end
  );
  return 'ok';
exception when unique_violation then
  return 'exists';
end $$;

create or replace function bot_grant(p_pass text, p_nick text, p_coins int)
returns text language plpgsql security definer set search_path = public
as $$
declare uid uuid;
begin
  if not bot_check(p_pass) then return 'forbidden'; end if;
  if p_coins is null or abs(p_coins) > 100000 then return 'bad_value'; end if;
  select id into uid from profiles where username = p_nick;
  if uid is null then return 'no_user'; end if;
  update game_profiles
  set data = jsonb_set(data, '{coins}', to_jsonb(greatest(coalesce((data->>'coins')::int, 0) + p_coins, 0)))
  where user_id = uid;
  return 'ok';
end $$;

create or replace function bot_premium(p_pass text, p_nick text, p_days int)
returns text language plpgsql security definer set search_path = public
as $$
declare uid uuid; cur_until timestamptz; new_until timestamptz;
begin
  if not bot_check(p_pass) then return 'forbidden'; end if;
  if p_days is null or p_days < 1 or p_days > 365 then return 'bad_value'; end if;
  select id into uid from profiles where username = p_nick;
  if uid is null then return 'no_user'; end if;
  select case when coalesce(data->>'premium_until', '') = '' then null
              else (data->>'premium_until')::timestamptz end
  into cur_until from game_profiles where user_id = uid;
  new_until := greatest(coalesce(cur_until, now()), now()) + make_interval(days => p_days);
  update game_profiles
  set data = jsonb_set(jsonb_set(data, '{premium}', 'true'::jsonb),
                       '{premium_until}', to_jsonb(to_char(new_until at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')))
  where user_id = uid;
  return 'ok';
end $$;

create or replace function bot_verify(p_pass text, p_nick text, p_on boolean)
returns text language plpgsql security definer set search_path = public
as $$
begin
  if not bot_check(p_pass) then return 'forbidden'; end if;
  update profiles set verified = coalesce(p_on, false) where username = p_nick;
  if not found then return 'no_user'; end if;
  return 'ok';
end $$;

create or replace function bot_dev(p_pass text, p_nick text, p_on boolean)
returns text language plpgsql security definer set search_path = public
as $$
begin
  if not bot_check(p_pass) then return 'forbidden'; end if;
  update profiles set developer = coalesce(p_on, false) where username = p_nick;
  if not found then return 'no_user'; end if;
  return 'ok';
end $$;

grant execute on function bot_promo_create(text, text, int, int, int) to anon, authenticated;
grant execute on function bot_grant(text, text, int) to anon, authenticated;
grant execute on function bot_premium(text, text, int) to anon, authenticated;
grant execute on function bot_verify(text, text, boolean) to anon, authenticated;
grant execute on function bot_dev(text, text, boolean) to anon, authenticated;
