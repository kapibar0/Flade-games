-- Админ: убрать купленные фоны игры у игрока.
-- Выполнить в SQL Editor один раз.
--
-- Использование (замени значения):
--   select admin_remove_skins('ADMIN_PASS', 'НИК_ИГРОКА', 'snake');          -- все фоны игры snake
--   select admin_remove_skins('ADMIN_PASS', 'НИК_ИГРОКА', 'snake', 'city');  -- только фон city

create or replace function admin_remove_skins(p_pass text, p_nick text, p_game text, p_key text default null)
returns json language plpgsql security definer set search_path = public, extensions as $$
declare
  uid uuid;
  prof jsonb;
  kept jsonb;
  removed int := 0;
  prefix text := 'skin-' || p_game || '-';
begin
  if not bot_check(p_pass) then return json_build_object('error', 'denied'); end if;

  select user_id, data into uid, prof from game_profiles
  where data->>'nickname' = p_nick limit 1;
  if uid is null then return json_build_object('error', 'not_found'); end if;

  select coalesce(jsonb_agg(e), '[]'::jsonb) into kept
  from jsonb_array_elements_text(coalesce(prof->'unlockedSkins', '[]'::jsonb)) e
  where not (starts_with(e, prefix) and (p_key is null or e = prefix || p_key));

  select count(*) into removed
  from jsonb_array_elements_text(coalesce(prof->'unlockedSkins', '[]'::jsonb)) e
  where starts_with(e, prefix) and (p_key is null or e = prefix || p_key);

  update game_profiles
  set data = jsonb_set(data, '{unlockedSkins}', kept)
  where user_id = uid;

  -- если выбранный фон этой игры был удалён, сбрасываем выбор
  update game_profiles
  set data = data #- array['skins', p_game]
  where user_id = uid and (p_key is null or data->'skins'->>p_game = p_key);

  return json_build_object('ok', true, 'removed', removed, 'nick', p_nick, 'game', p_game);
end $$;

revoke all on function admin_remove_skins(text, text, text, text) from public, anon, authenticated;
grant execute on function admin_remove_skins(text, text, text, text) to anon, authenticated;
