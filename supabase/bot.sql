-- Бот: статистика, уведомления и /stats. Выполнить один раз в SQL Editor Supabase.

-- 1. даты выдачи галочки и значка разработчика
alter table profiles add column if not exists verified_at timestamptz;
alter table profiles add column if not exists developer_at timestamptz;

create or replace function stamp_profile_grants() returns trigger
language plpgsql as $$
begin
  if new.verified and not coalesce(old.verified, false) then new.verified_at := now(); end if;
  if new.developer and not coalesce(old.developer, false) then new.developer_at := now(); end if;
  return new;
end $$;

drop trigger if exists trg_stamp_grants on profiles;
create trigger trg_stamp_grants before update on profiles
  for each row execute function stamp_profile_grants();

-- 2. состояние бота (доступа с сайта нет: только через функции с паролем)
create table if not exists bot_state (key text primary key, value jsonb not null);
alter table bot_state enable row level security;

-- 3. проверка админ-пароля (таблица admin_secret из шпаргалки)
create or replace function bot_check(p_pass text) returns boolean
language sql security definer stable set search_path = public, extensions as $$
  select exists (select 1 from admin_secret where hash = crypt(p_pass, hash))
$$;

create or replace function bot_get(p_pass text, p_key text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not bot_check(p_pass) then return null; end if;
  return (select value from bot_state where key = p_key);
end $$;

create or replace function bot_set(p_pass text, p_key text, p_val jsonb) returns text
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not bot_check(p_pass) then return 'denied'; end if;
  insert into bot_state (key, value) values (p_key, p_val)
  on conflict (key) do update set value = excluded.value;
  return 'ok';
end $$;

-- 4. новое с прошлого опроса (первый запуск без истории)
create or replace function bot_poll(p_pass text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare
  last_ts timestamptz;
  now_ts timestamptz := now();
begin
  if not bot_check(p_pass) then return json_build_object('error', 'denied'); end if;
  select (value->>'ts')::timestamptz into last_ts from bot_state where key = 'last_tick';
  if last_ts is null then last_ts := now_ts; end if;
  insert into bot_state (key, value) values ('last_tick', jsonb_build_object('ts', now_ts))
  on conflict (key) do update set value = excluded.value;
  return json_build_object(
    'users', coalesce((select json_agg(p.username) from profiles p
                        join auth.users u on u.id = p.id
                        where u.created_at > last_ts and u.created_at <= now_ts and p.username is not null), '[]'::json),
    'verified', coalesce((select json_agg(username) from profiles
                        where verified_at > last_ts and verified_at <= now_ts), '[]'::json),
    'developers', coalesce((select json_agg(username) from profiles
                        where developer_at > last_ts and developer_at <= now_ts), '[]'::json)
  );
end $$;

-- 5. статистика за сегодня с 00:00 по Москве (для /stats)
create or replace function bot_stats(p_pass text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare
  day_start timestamptz := date_trunc('day', now() at time zone 'Europe/Moscow') at time zone 'Europe/Moscow';
begin
  if not bot_check(p_pass) then return json_build_object('error', 'denied'); end if;
  return json_build_object(
    'users', coalesce((select json_agg(p.username) from profiles p
                        join auth.users u on u.id = p.id
                        where u.created_at >= day_start and p.username is not null), '[]'::json),
    'verified', coalesce((select json_agg(username) from profiles where verified_at >= day_start), '[]'::json),
    'developers', coalesce((select json_agg(username) from profiles where developer_at >= day_start), '[]'::json)
  );
end $$;

-- 6. доступ: вызывать могут только с паролем внутри функций
revoke all on function bot_check(text) from public, anon, authenticated;
grant execute on function bot_get(text, text), bot_set(text, text, jsonb), bot_poll(text), bot_stats(text) to anon, authenticated;
