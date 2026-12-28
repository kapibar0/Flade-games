-- Публичный профиль по нику. Возвращает только то, что можно показывать всем.
-- Запускать в Supabase SQL editor (заменит текущую функцию).
create or replace function public.public_profile_info(p_nick text)
returns json
language sql
stable
security definer
set search_path = public
as $function$
  select json_build_object(
    'nickname',    p.username,
    'verified',    coalesce((gp.data->>'verified')::boolean, false),
    'avatar',      gp.data->'avatar',
    'avatarPhoto', gp.data->'avatarPhoto',
    'frame',       gp.data->'frame',
    'title',       gp.data->'title',
    'banner',      gp.data->'banner',
    'bannerImage', gp.data->'bannerImage',
    'bannerDecor', gp.data->'bannerDecor',
    'about',       gp.data->'about',
    'status',      gp.data->'status',
    'xp',          gp.data->'xp',
    'gamesPlayed', gp.data->'gamesPlayed',
    'records',     gp.data->'records',
    'achievements',gp.data->'achievements'
  )
  from public.profiles p
  left join public.game_profiles gp on gp.user_id = p.id
  where p.username = p_nick
  limit 1;
$function$;
