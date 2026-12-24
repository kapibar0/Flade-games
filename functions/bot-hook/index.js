// Yandex Cloud Function: Telegram webhook for the Flade bot (/stats, instant replies).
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

exports.handler = async function (event) {
  const headers = lowerHeaders(event.headers);
  const query = event.queryStringParameters || {};

  // Одноразовая настройка: открой в браузере PUBLIC_URL?setup=WEBHOOK_SECRET
  if (event.httpMethod === 'GET') {
    if (!SECRET || query.setup !== SECRET) return forbidden();
    // сначала сбрасываем старый webhook, иначе Telegram может оставить старый секрет
    await tg('deleteWebhook', { drop_pending_updates: false });
    const res = await tg('setWebhook', {
      url: PUBLIC_URL,
      secret_token: SECRET,
      allowed_updates: ['message']
    });
    return ok(res);
  }

  // Telegram присылает секрет в заголовке; без него запрос не обрабатываем
  if (!SECRET || headers['x-telegram-bot-api-secret-token'] !== SECRET) return forbidden();

  const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : (event.body || '{}');
  let update;
  try { update = JSON.parse(raw); } catch (e) { return ok(); }

  const msg = update.message;
  if (!msg || !msg.text || !msg.chat) return ok();
  // Отвечаем только владельцу бота
  if (String(msg.chat.id) !== TG_CHAT_ID) return ok();

  const cmd = msg.text.trim().split(/\s+/)[0].toLowerCase();
  if (cmd === '/stats') {
    const s = await rpc('bot_stats', { p_pass: ADMIN_PASS });
    let text;
    if (!s || s.error) {
      text = 'Нет доступа к статистике: проверь ADMIN_PASS';
    } else {
      const u = s.users || [], v = s.verified || [], d = s.developers || [];
      text = `📊 Сегодня с 00:00 МСК\nНовые игроки: ${u.length}${list(u)}\nГалочки: ${v.length}${list(v)}\nЗначки разработчика: ${d.length}${list(d)}`;
    }
    await tg('sendMessage', { chat_id: msg.chat.id, text, disable_web_page_preview: true });
  } else {
    await tg('sendMessage', { chat_id: msg.chat.id, text: 'Команды: /stats' });
  }
  return ok();
};
