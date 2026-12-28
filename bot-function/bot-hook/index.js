// Yandex Cloud Function: Telegram webhook for the Flade bot.
// Env: API, KEY, ADMIN_PASS, TG_TOKEN, TG_CHAT_ID, WEBHOOK_SECRET, PUBLIC_URL

const API = process.env.API;
const KEY = process.env.KEY;
const ADMIN_PASS = process.env.ADMIN_PASS;
const TG_TOKEN = process.env.TG_TOKEN;
const TG_CHAT_ID = String(process.env.TG_CHAT_ID || '');
const SECRET = process.env.WEBHOOK_SECRET;
const PUBLIC_URL = process.env.PUBLIC_URL;

const ok = (body = 'ok') => ({ statusCode: 200, body: typeof body === 'string' ? body : JSON.stringify(body) });
const forbidden = () => ({ statusCode: 403, body: 'forbidden' });

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const list = a => (a && a.length ? ' — ' + a.map(esc).join(', ') : '');

async function rpc(fn, body) {
  const r = await fetch(`${API}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  return r.json();
}

async function tg(method, payload) {
  const r = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return r.json();
}

function lowerHeaders(h = {}) {
  return Object.fromEntries(Object.entries(h).map(([k, v]) => [k.toLowerCase(), v]));
}

async function reply(chatId, text) {
  await tg('sendMessage', { chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true });
}

async function handleStats() {
  const s = await rpc('bot_stats', { p_pass: ADMIN_PASS });
  if (!s || s.error) return 'Нет доступа к статистике: проверь ADMIN_PASS';
  const u = s.users || [], v = s.verified || [], d = s.developers || [];
  return `📊 Сегодня с 00:00 МСК\nНовые игроки: ${u.length}${list(u)}\nГалочки: ${v.length}${list(v)}\nЗначки разработчика: ${d.length}${list(d)}`;
}

function rewardText(r) {
  if (!r || typeof r !== 'object') return r ? String(r) : '';
  const parts = [];
  if (r.coins) parts.push(`${r.coins} FCoins`);
  if (r.premium_days) parts.push(`премиум ${r.premium_days} дн.`);
  if (r.title) parts.push(`титул ${r.title}`);
  if (r.banner) parts.push('баннер');
  return parts.join(', ');
}

async function handlePromo() {
  const p = await rpc('bot_promos', { p_pass: ADMIN_PASS });
  if (!Array.isArray(p)) return 'Нет доступа к промокодам: проверь ADMIN_PASS';
  if (!p.length) return 'Активных промокодов нет';
  const rows = p.map(x => {
    const uses = x.max ? `${x.uses} из ${x.max}` : `${x.uses} (без лимита)`;
    const when = x.when ? `до ${x.when} МСК` : 'бессрочно';
    const reward = rewardText(x.reward);
    const rw = reward ? `\n   🎁 Награда: ${esc(reward)}` : '';
    return `${esc(x.code)}: ${uses}, ${when}${rw}`;
  });
  return '🎟 Промокоды:\n' + rows.join('\n');
}

async function handleEvents() {
  const ev = await rpc('bot_events', { p_pass: ADMIN_PASS });
  if (!Array.isArray(ev)) return 'Нет доступа к событиям: проверь ADMIN_PASS';
  if (!ev.length) return 'Событий пока нет';
  const rows = ev.map(x => {
    const mult = [];
    if (Number(x.coin) !== 1) mult.push('монеты ×' + x.coin);
    if (Number(x.xp) !== 1) mult.push('опыт ×' + x.xp);
    if (x.game) mult.push('бонусная игра: ' + esc(x.game));
    const what = mult.length ? mult.join(', ') : 'без бонусов';
    return `• <b>${esc(x.title)}</b> [${esc(x.status)}]\n   с ${x.start} до ${x.end} МСК\n   ${what}`;
  });
  return '🎉 <b>События</b>\n' + rows.join('\n');
}

async function handleRemind(text) {
  const n = parseInt(text.split(/\s+/)[1], 10);
  if (!(n >= 1 && n <= 168)) return 'Укажи часы от 1 до 168, например: /remind 2';
  const res = await rpc('bot_set', { p_pass: ADMIN_PASS, p_key: 'remind_hours', p_val: { h: n } });
  if (res !== 'ok') return 'Не удалось сохранить: проверь ADMIN_PASS';
  return `Напоминание о промокодах: за ${n} ч до окончания`;
}

const HELP = `🤖 <b>Команды Flade</b>

📊 /stats — новые игроки, галочки и значки разработчика за сегодня
🎟 /promo — активные промокоды
⏰ /remind N — напоминание о промокодах за N часов до конца (1–168)
🎉 /events — события: бонусные игры, ×2 монеты и опыт
🟢 /status — пинг сайта и базы
❓ /help — этот список`;

async function handleStatus() {
  const t0 = Date.now();
  let db = 'нет ответа';
  try {
    const r = await fetch(`${API}/rest/v1/`, { headers: { apikey: KEY } });
    db = `${r.status}, ${Date.now() - t0} мс`;
  } catch (e) {}
  const t1 = Date.now();
  let site = 'нет ответа';
  try {
    const r = await fetch('https://fladegames.us.ci/', { method: 'HEAD' });
    site = `${r.status}, ${Date.now() - t1} мс`;
  } catch (e) {}
  const now = new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' });
  return `🟢 Статус на ${now} МСК\nСайт: ${site}\nSupabase: ${db}`;
}

exports.handler = async function (event) {
  const headers = lowerHeaders(event.headers);
  const query = event.queryStringParameters || {};

  // Одноразовая настройка: открой в браузере PUBLIC_URL?setup=WEBHOOK_SECRET
  if (event.httpMethod === 'GET') {
    if (!SECRET || query.setup !== SECRET) return forbidden();
    await tg('deleteWebhook', { drop_pending_updates: false });
    const res = await tg('setWebhook', { url: PUBLIC_URL, secret_token: SECRET, allowed_updates: ['message'] });
    return ok(res);
  }

  if (!SECRET || headers['x-telegram-bot-api-secret-token'] !== SECRET) return forbidden();

  const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : (event.body || '{}');
  let update;
  try { update = JSON.parse(raw); } catch (e) { return ok(); }

  const msg = update.message;
  if (!msg || !msg.text || !msg.chat) return ok();
  if (String(msg.chat.id) !== TG_CHAT_ID) return ok();

  const cmd = msg.text.trim().split(/\s+/)[0].toLowerCase();
  let text;
  if (cmd === '/stats') text = await handleStats();
  else if (cmd === '/promo') text = await handlePromo();
  else if (cmd === '/remind') text = await handleRemind(msg.text.trim());
  else if (cmd === '/status') text = await handleStatus();
  else if (cmd === '/events') text = await handleEvents();
  else text = HELP;

  await reply(msg.chat.id, text);
  return ok();
};
