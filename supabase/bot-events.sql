-- Бот: список событий (для команды /events). Выполнить в SQL Editor.
create or replace function bot_events(p_pass text) returns json
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not bot_check(p_pass) then return json_build_object('error', 'denied'); end if;
  return coalesce((
    select json_agg(json_build_object(
      'title', title,
      'start', to_char(starts_at at time zone 'Europe/Moscow', 'DD.MM HH24:MI'),
      'end', to_char(ends_at at time zone 'Europe/Moscow', 'DD.MM HH24:MI'),
      'coin', coin_mult,
      'xp', xp_mult,
      'game', bonus_game,
      'status', case when not active then 'выключено'
                     when now() < starts_at then 'скоро'
                     when now() <= ends_at then 'идёт'
                     else 'завершено' end
    ) order by starts_at desc)
    from (select * from site_events order by starts_at desc limit 30) e
  ), '[]'::json);
end $$;
