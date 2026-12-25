-- Ежедневная награда по календарю (по датам). Выполнить в SQL Editor Supabase.

-- одна запись на игрока и дату (раньше была одна запись на игрока)
alter table daily_claims drop constraint if exists daily_claims_pkey;
alter table daily_claims add primary key (user_id, claimed_on);

drop function if exists claim_daily(int);

-- Забрать награду за сегодня (по Москве). Награда зависит от числа месяца.
create or replace function claim_daily()
returns json language plpgsql security definer set search_path = public
as $$
declare
  uid uuid := auth.uid();
  today date := (now() at time zone 'Europe/Moscow')::date;
  md text := to_char(today, 'MM-DD');
  d int := extract(day from today)::int;
  holiday boolean;
  coins int;
  prem_days int := 0;
  label text;
  cur_until timestamptz;
  new_until timestamptz;
begin
  if uid is null then raise exception 'no_auth'; end if;

  if exists (select 1 from daily_claims where user_id = uid and claimed_on = today) then
    return json_build_object('ok', false, 'error', 'already');
  end if;

  holiday := md in ('01-01','02-23','03-08','05-09','06-12','12-31');
  if holiday then
    coins := 500; prem_days := 3; label := 'Праздник';
  elsif d in (7, 14, 21, 28) then
    coins := case d when 7 then 250 when 14 then 400 else 500 end;
    prem_days := 3; label := d || ' число — важная дата';
  else
    coins := 50 + ((d - 1) % 6) * 25; label := d || ' число';
  end if;

  insert into daily_claims (user_id, claimed_on) values (uid, today);

  update game_profiles
  set data = jsonb_set(data, '{coins}', to_jsonb(coalesce((data->>'coins')::int, 0) + coins))
  where user_id = uid
  returning case when coalesce(data->>'premium_until', '') = '' then null
                 else (data->>'premium_until')::timestamptz end
  into cur_until;

  if prem_days > 0 then
    new_until := greatest(coalesce(cur_until, now()), now()) + make_interval(days => prem_days);
    update game_profiles
    set data = jsonb_set(jsonb_set(data, '{premium}', 'true'::jsonb),
                         '{premium_until}', to_jsonb(to_char(new_until at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')))
    where user_id = uid;
  end if;

  return json_build_object('ok', true, 'coins', coins, 'premium_days', prem_days, 'label', label);
end $$;

-- Даты, за которые уже забрана награда (за последние 62 дня)
create or replace function daily_history()
returns json language sql security definer set search_path = public
as $$
  select coalesce(json_agg(claimed_on order by claimed_on), '[]'::json)
  from daily_claims
  where user_id = auth.uid() and claimed_on >= current_date - 62;
$$;

revoke all on function claim_daily() from public, anon;
revoke all on function daily_history() from public, anon;
grant execute on function claim_daily() to authenticated;
grant execute on function daily_history() to authenticated;
