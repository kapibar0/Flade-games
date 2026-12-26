-- События сайта: двойные монеты/опыт и бонусная игра дня. Выполнить в SQL Editor Supabase.

create table if not exists site_events (
  id bigserial primary key,
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  coin_mult numeric not null default 1,   -- множитель монет за рекорды (2 = двойные)
  xp_mult numeric not null default 1,     -- множитель опыта
  bonus_game text,                        -- id игры: pong, checkers, wordle, memory, snake, 2048, dodge
  active boolean not null default true
);
alter table site_events enable row level security;  -- читает только функция ниже

create or replace function active_events()
returns json language sql security definer set search_path = public
as $$
  select coalesce(json_agg(json_build_object(
    'title', title, 'coin_mult', coin_mult, 'xp_mult', xp_mult, 'bonus_game', bonus_game
  ) order by starts_at), '[]'::json)
  from site_events
  where active and now() between starts_at and ends_at;
$$;

grant execute on function active_events() to anon, authenticated;

-- Примеры (раскомментируй и поменяй даты):
-- Двойные монеты и опыт на новогодние сутки:
-- insert into site_events (title, starts_at, ends_at, coin_mult, xp_mult)
-- values ('Новогодние рекорды', '2026-12-31 00:00+03', '2027-01-01 23:59+03', 2, 2);
-- Бонусная игра дня (двойные монеты и опыт только в этой игре):
-- insert into site_events (title, starts_at, ends_at, bonus_game)
-- values ('Бонусная игра: Шашки', '2026-12-31 00:00+03', '2026-12-31 23:59+03', 'checkers');
-- Выключить событие:
-- update site_events set active = false where id = 1;
