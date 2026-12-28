-- Бот: список промокодов (/promo) и напоминания об истечении. Выполнить один раз в SQL Editor.

create or replace function bot_promos(p_pass text) returns json
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not bot_check(p_pass) then return json_build_object('error', 'denied'); end if;
  return coalesce((
    select json_agg(json_build_object(
      'code', code,
      'uses', uses,
      'max', max_uses,
      'reward', reward::text,
      'when', to_char(expires_at at time zone 'Europe/Moscow', 'DD.MM HH24:MI')
    ) order by expires_at nulls last, code)
    from promo_codes
    where expires_at is null or expires_at > now()
  ), '[]'::json);
end $$;

create or replace function bot_promo_remind(p_pass text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare
  hours int := coalesce((select (value->>'h')::int from bot_state where key = 'remind_hours'), 1);
  done jsonb := coalesce((select value from bot_state where key = 'promo_reminded'), '[]'::jsonb);
  res json;
begin
  if not bot_check(p_pass) then return json_build_object('error', 'denied'); end if;

  select coalesce(json_agg(json_build_object(
           'code', code,
           'when', to_char(expires_at at time zone 'Europe/Moscow', 'DD.MM HH24:MI')
         ) order by expires_at), '[]'::json)
    into res
  from promo_codes
  where expires_at > now()
    and expires_at <= now() + make_interval(hours => hours)
    and not (done ? code);

  insert into bot_state (key, value)
  select 'promo_reminded', done || coalesce(jsonb_agg(code), '[]'::jsonb)
  from promo_codes
  where expires_at > now()
    and expires_at <= now() + make_interval(hours => hours)
    and not (done ? code)
  on conflict (key) do update set value = excluded.value;

  return res;
end $$;

grant execute on function bot_promos(text), bot_promo_remind(text) to anon, authenticated;
