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

async function handlePromo() {
  const p = await rpc('bot_promos', { p_pass: ADMIN_PASS });
  if (!Array.isArray(p)) return 'Нет доступа к промокодам: проверь ADMIN_PASS';
  if (!p.length) return 'Активных промокодов нет';
  const rows = p.map(x => {
    const uses = x.max ? `${x.uses} из ${x.max}` : `${x.uses} (без лимита)`;
    const when = x.when ? `до ${x.when} МСК` : 'бессрочно';
    return `${esc(x.code)}: ${uses}, ${when}`;
  });
  return '🎟 Промокоды:\n' + rows.join('\n');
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
➕ /newpromo КОД МОНЕТЫ [ЛИМИТ] [ДНЕЙ] — создать промокод на монеты. ЛИМИТ 0 — без лимита, ДНЕЙ 0 — бессрочно
💰 /grant НИК СУММА — выдать монеты (минус — забрать)
⭐ /premium НИК ДНЕЙ — выдать премиум
✅ /verify НИК on|off — галочка верификации
🛠 /dev НИК on|off — значок разработчика
❓ /help — этот список`;

const ADMIN_ERR = {
  forbidden: 'Нет доступа: проверь ADMIN_PASS',
  no_user: 'Игрок с таким ником не найден',
  bad_value: 'Значение вне допустимого диапазона',
  bad_code: 'Код: 3–20 символов, латиница, цифры, _ и -',
  bad_coins: 'Монеты: от 1 до 100000',
  exists: 'Такой промокод уже есть'
};

async function handleNewPromo(parts) {
  const [, code, coinsS, maxS = '0', daysS = '0'] = parts;
  if (!code || !coinsS) return 'Формат: /newpromo КОД МОНЕТЫ [ЛИМИТ] [ДНЕЙ]\nНапример: /newpromo WINTER 500 100 7';
  const res = await rpc('bot_promo_create', {
    p_pass: ADMIN_PASS, p_code: code, p_coins: parseInt(coinsS, 10),
    p_max: parseInt(maxS, 10) || 0, p_days: parseInt(daysS, 10) || 0
  });
  if (res === 'ok') return `Промокод ${esc(code.toUpperCase())} создан: ${esc(coinsS)} монет`;
  return ADMIN_ERR[res] || 'Ошибка: ' + esc(JSON.stringify(res));
}

async function handleGrant(parts) {
  const [, nick, amountS] = parts;
  const n = parseInt(amountS, 10);
  if (!nick || !Number.isInteger(n)) return 'Формат: /grant НИК СУММА\nНапример: /grant dogma 500';
  const res = await rpc('bot_grant', { p_pass: ADMIN_PASS, p_nick: nick, p_coins: n });
  if (res === 'ok') return `${esc(nick)}: ${n > 0 ? '+' : ''}${n} монет`;
  return ADMIN_ERR[res] || 'Ошибка: ' + esc(JSON.stringify(res));
}

async function handlePremium(parts) {
  const [, nick, daysS] = parts;
  const n = parseInt(daysS, 10);
  if (!nick || !Number.isInteger(n)) return 'Формат: /premium НИК ДНЕЙ\nНапример: /premium dogma 7';
  const res = await rpc('bot_premium', { p_pass: ADMIN_PASS, p_nick: nick, p_days: n });
  if (res === 'ok') return `${esc(nick)}: премиум +${n} дн.`;
  return ADMIN_ERR[res] || 'Ошибка: ' + esc(JSON.stringify(res));
}

async function handleFlag(parts, fn, label) {
  const [, nick, onOff] = parts;
  const v = (onOff || '').toLowerCase();
  if (!nick || (v !== 'on' && v !== 'off')) return `Формат: /${label} НИК on|off`;
  const res = await rpc(fn, { p_pass: ADMIN_PASS, p_nick: nick, p_on: v === 'on' });
  if (res === 'ok') return `${esc(nick)}: ${label === 'verify' ? 'галочка' : 'значок разработчика'} ${v === 'on' ? 'выдан' : 'снят'}`;
  return ADMIN_ERR[res] || 'Ошибка: ' + esc(JSON.stringify(res));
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

  const parts = msg.text.trim().split(/\s+/);
  const cmd = parts[0].toLowerCase();
  let text;
  if (cmd === '/stats') text = await handleStats();
  else if (cmd === '/promo') text = await handlePromo();
  else if (cmd === '/remind') text = await handleRemind(msg.text.trim());
  else if (cmd === '/newpromo') text = await handleNewPromo(parts);
  else if (cmd === '/grant') text = await handleGrant(parts);
  else if (cmd === '/premium') text = await handlePremium(parts);
  else if (cmd === '/verify') text = await handleFlag(parts, 'bot_verify', 'verify');
  else if (cmd === '/dev') text = await handleFlag(parts, 'bot_dev', 'dev');
  else text = HELP;

  await reply(msg.chat.id, text);
  return ok();
};
