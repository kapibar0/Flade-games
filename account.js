(function () {
  const SB_URL = 'https://yoqxekubnixhxtvuqpiv.supabase.co';
  const SB_KEY = 'sb_publishable_elRx4Ys0bRNxHJeHjSwbYA_fA7tXng7';
  const sb = supabase.createClient(SB_URL, SB_KEY);
  const $ = id => document.getElementById(id);

  const ls = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
    del: k => { try { localStorage.removeItem(k); } catch (e) {} }
  };

  const origSave = saveProfile;
  const origReset = resetProfile;
  const origOpen = openProfile;

  let user = null, account = '', regDate = '', pushTimer = null, startShown = false;
  let cloudReady = false;
  let premiumUntil = null;
  let autorenew = false;

  function cleanProfile() {
    const p = JSON.parse(JSON.stringify(profile));
    delete p.adminPass;
    if (premiumUntil) p.premium_until = premiumUntil;
    if (autorenew) p.autorenew = true;
    return p;
  }

  async function pushCloud() {
    if (!user || !cloudReady) return;
    const { error } = await sb.from('game_profiles').upsert({
      user_id: user.id, data: cleanProfile(), updated_at: new Date().toISOString()
    });
    if (error) console.warn('Sync error:', error.message);
  }

  function scheduleUpload() {
    if (!user || !cloudReady) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushCloud, 1500);
  }

  let lastMeta = null;
  function syncMeta() {
    if (!user) return;
    const avatar = typeof profile.avatar === 'string' && profile.avatar.length <= 8 ? profile.avatar : null;
    const premium = !!profile.premium;
    const key = avatar + '|' + premium;
    if (key === lastMeta) return;
    lastMeta = key;
    sb.from('scores').update({ avatar, premium }).eq('user_id', user.id)
      .then(({ error }) => { if (error) console.warn('Meta error:', error.message); });
  }

  window.saveProfile = function () {
    origSave.apply(this, arguments);
    scheduleUpload();
    syncMeta();
  };

  window.resetProfile = function () {
    origReset.apply(this, arguments);
    if (user) pushCloud();
  };

  window.openProfile = function () {
    updateAccUI();
    origOpen.apply(this, arguments);
  };

  async function pullCloud() {
    const { error: arErr } = await sb.rpc('premium_autorenew');
    if (arErr) console.warn('Autorenew error:', arErr.message);

    const { data: row, error } = await sb.from('game_profiles')
      .select('data').eq('user_id', user.id).maybeSingle();
    if (error) { console.warn('Load error:', error.message); return; }

    if (row && row.data) {
      profile = row.data;
      normalizeProfile();
      premiumUntil = row.data.premium_until || null;
      autorenew = row.data.autorenew === true;
      checkPremiumExpiry();
      origSave();
      renderProfile();
      cloudReady = true;
    } else {
      cloudReady = true;
      await pushCloud();
    }
  }

  function updateAccUI() {
    const logged = !!user;
    $('accStatus').textContent = logged ? 'Вы вошли как @' + account : 'Вы играете как гость';
    $('accOpenBtn').style.display = logged ? 'none' : '';
    $('logoutBtn').style.display = logged ? '' : 'none';

    $('accNickView').textContent = logged ? account : '—';
    $('accDateView').textContent = logged && regDate ? regDate : '—';
    $('accGuestMsg').style.display = logged ? 'none' : '';
    $('accPassRow').style.display = logged ? '' : 'none';

    const realMail = logged && user.email && !user.email.endsWith('@flade.local');
    $('accEmailView').textContent = realMail ? user.email : '—';
    $('accEmailRow').style.display = 'none';
    $('accEmailView').parentElement.style.display = 'none';

    const ar = $('accAutorenew');
    if (ar) { ar.checked = autorenew; ar.disabled = !logged; }
  }

  $('accToggle').onclick = () => {
    const box = $('accDetails');
    box.hidden = !box.hidden;
    $('accArrow').textContent = box.hidden ? '▸' : '▾';
  };

  const pcEl = document.createElement('div');
  pcEl.id = 'premCountdown';
  pcEl.style.cssText = 'font-size:12px;color:#f4d35e;margin-top:4px;text-align:center';
  $('profileName').insertAdjacentElement('afterend', pcEl);

  function fmtLeft(ms) {
    const s = Math.floor(ms / 1000);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    const pad = n => String(n).padStart(2, '0');
    const time = pad(h) + ':' + pad(m) + ':' + pad(sec);
    return d > 0 ? d + ' д ' + time : time;
  }

  function tickPremium() {
    if (!premiumUntil || !user) { pcEl.textContent = ''; return; }
    const left = new Date(premiumUntil) - Date.now();
    pcEl.textContent = left > 0 ? '⭐ Премиум: ' + fmtLeft(left) : '';
  }
  setInterval(tickPremium, 1000);
  tickPremium();

  const arLabel = document.createElement('label');
  arLabel.style.cssText = 'display:flex;align-items:center;gap:10px;margin-top:10px;font-size:14px;cursor:pointer';
  arLabel.className = 'ar-check';
  arLabel.innerHTML = '<input type="checkbox" id="accAutorenew"> Автопродление премиума за монеты (7 дней = 2500)';
  $('accDetails').appendChild(arLabel);
  $('accAutorenew').onchange = e => {
    if (!user) { e.target.checked = false; return; }
    autorenew = e.target.checked;
    scheduleUpload();
  };

  $('accPassBtn').onclick = async () => {
    const p = $('accNewPass').value;
    const msg = $('accPassMsg');
    if (!user) { msg.textContent = 'Войдите, чтобы сменить пароль'; return; }
    if (p.length < 6) { msg.textContent = 'Пароль: минимум 6 символов'; return; }
    msg.textContent = 'Подождите...';
    const { error } = await sb.auth.updateUser({ password: p });
    if (error) { msg.textContent = 'Ошибка: ' + error.message; return; }
    $('accNewPass').value = '';
    msg.textContent = 'Пароль изменён';
  };

  $('accEmailBtn').onclick = async () => {
    const em = $('accEmailNew').value.trim().toLowerCase();
    const msg = $('accEmailMsg');
    if (!user) { msg.textContent = 'Войдите, чтобы сменить почту'; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { msg.textContent = 'Укажите корректную почту'; return; }
    msg.textContent = 'Подождите...';
    const { error } = await sb.auth.updateUser({ email: em });
    if (error) { msg.textContent = 'Ошибка: ' + error.message; return; }
    $('accEmailNew').value = '';
    msg.textContent = 'Письмо отправлено на новую почту. Подтвердите смену по ссылке.';
  };

  $('accOpenBtn').onclick = () => { location.href = 'start.html'; };
  $('logoutBtn').onclick = logout;

  async function logout() {
    if (!confirm('Выйти? Прогресс на этом устройстве будет очищен. Данные аккаунта сохранятся в облаке.')) return;
    clearTimeout(pushTimer);
    await sb.auth.signOut();
    user = null;
    account = '';
    Object.keys(localStorage).forEach(k => { if (k.startsWith('flade-')) ls.del(k); });
    location.replace('start.html');
  }

  function showStartOnce() {
    if (startShown || user || ls.get('flade-start-done')) return;
    startShown = true;
    location.replace('start.html');
  }

  async function pushScore(game, value) {
    if (!user || !account || !(value > 0)) return;
    const { error } = await sb.from('scores').upsert({
      user_id: user.id, username: account, game,
      score: Math.floor(value), updated_at: new Date().toISOString(),
      avatar: typeof profile.avatar === 'string' && profile.avatar.length <= 8 ? profile.avatar : null,
      premium: !!profile.premium
    });
    if (error) console.warn('Score error:', error.message);
  }

  async function syncScoresOnce() {
    if (!user || ls.get('flade-scores-synced')) return;
    for (const [game, value] of Object.entries(profile.records || {})) {
      await pushScore(game, Number(value) || 0);
    }
    ls.set('flade-scores-synced', '1');
  }

  const origUpdateRecord = window.updateRecord;
  window.updateRecord = function (game, value) {
    const before = Number(profile.records[game]) || 0;
    origUpdateRecord.apply(this, arguments);
    const after = Number(profile.records[game]) || 0;
    if (after !== before) pushScore(game, after);
  };

  const origUpdateMemory = window.updateMemoryRecord;
  window.updateMemoryRecord = function (moves) {
    const before = Number(profile.records.memory) || 0;
    origUpdateMemory.apply(this, arguments);
    const after = Number(profile.records.memory) || 0;
    if (after !== before) pushScore('memory', after);
  };

  /* ============================================================
     ТАБЛИЦА РЕКОРДОВ
     ============================================================ */
  function leaderShow(on) { $('leaderModal').style.display = on ? 'flex' : 'none'; }

  async function loadBoard(game) {
    try {
      document.querySelectorAll('#leaderTabs button').forEach(b => {
        b.classList.toggle('secondary', b.dataset.g !== game);
      });
      const list = $('leaderList');
      list.innerHTML = '';
      $('leaderStatus').textContent = 'Загрузка...';

      const { data, error } = await sb.from('scores')
        .select('username,avatar,premium,score')
        .eq('game', game)
        .order('score', { ascending: game === 'memory' })
        .limit(20);
      if (error) { $('leaderStatus').textContent = 'Ошибка: ' + error.message; return; }
      $('leaderStatus').textContent = data.length ? '' : 'Пока никто не записал рекорд';

      data.forEach((r, i) => {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid var(--line)';

        const rank = document.createElement('b');
        rank.textContent = '#' + (i + 1);
        rank.style.minWidth = '34px';

        const av = document.createElement('span');
        av.textContent = r.avatar || '🙂';
        av.style.fontSize = '22px';

        const name = document.createElement('span');
        name.style.cssText = 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
        name.textContent = (r.premium ? '★ ' : '') + r.username;
        if (r.premium) name.style.color = '#f4d35e';

        const sc = document.createElement('b');
        sc.textContent = r.score;

        row.append(rank, av, name, sc);
        list.appendChild(row);
      });
    } catch (e) {
      $('leaderStatus').textContent = 'Ошибка: ' + e.message;
    }
  }

  function buildBoard() {
    const names = t('gameNames') || {};
    const tabs = $('leaderTabs');
    tabs.innerHTML = '';
    const keys = Object.keys(names);
    keys.forEach(g => {
      const b = document.createElement('button');
      b.className = 'btn secondary';
      b.dataset.g = g;
      b.style.cssText = 'padding:6px 10px;font-size:12px';
      b.textContent = names[g];
      b.onclick = () => loadBoard(g);
      tabs.appendChild(b);
    });
    if (keys.length) loadBoard(keys[0]);
  }

  if ($('boardBtn')) $('boardBtn').onclick = () => {
    if (window.hideProfile) hideProfile();
    leaderShow(true);
    buildBoard();
  };
  if ($('leaderClose')) $('leaderClose').onclick = () => leaderShow(false);

  /* ============================================================
     АДМИНКА / ПРОМОКОДЫ / ПРЕМИУМ
     ============================================================ */
  window.adminCheck = async (pass) => {
    const { data, error } = await sb.rpc('admin_check', { p: pass });
    if (error) return false;
    return data === true;
  };

  window.redeemPromo = async function () {
    const code = $('promoInput').value.trim();
    if (!code) { showToast('Введи промокод', '', '🎟️'); return; }
    if (!user) { showToast('Войди в аккаунт', 'Промокоды работают для вошедших', '🔑'); return; }

    const { data, error } = await sb.rpc('redeem_promo', { p_code: code });
    if (error) { showToast('Ошибка', 'Попробуй позже', '⚠️'); return; }

    const ok = data === 'ok';
    const errText = {
      used_up: 'Промокод закончился',
      already: 'Ты уже активировал этот код',
      expired: 'Срок действия истёк',
      not_found: 'Такого промокода нет',
      no_auth: 'Войди в аккаунт'
    }[data] || 'Что-то пошло не так';

    showToast(ok ? 'Готово' : 'Не получилось', ok ? 'Награда начислена' : errText, ok ? '🎁' : '⚠️');

    if (ok) {
      $('promoInput').value = '';
      await pullCloud();
    }
  };

  function checkPremiumExpiry() {
    if (!premiumUntil) return;
    if (new Date(premiumUntil) > new Date()) return;
    premiumUntil = null;
    profile.premium = false;
    origSave();
    scheduleUpload();
  }

  function grantNY() {
    if (profile.gotNY2027 === true) return;
    profile.gotNY2027 = true;
    origSave();
    scheduleUpload();
  }

  window.buyPremium = async function (plan) {
    if (!user) { showToast('Войди в аккаунт', 'Покупки доступны для вошедших', '🔑'); return; }
    await pushCloud();
    const { data, error } = await sb.rpc('buy_premium', { p_plan: plan });
    if (error) { showToast('Ошибка', error.message, '⚠️'); return; }
    const msgs = {
      ok: ['Премиум куплен', 'Срок продлён', '⭐'],
      no_coins: ['Недостаточно монет', '', '🪙'],
      bad_plan: ['Неизвестный тариф', '', '⚠️'],
      no_profile: ['Нет профиля в облаке', 'Попробуйте позже', '⚠️']
    };
    const m = msgs[data] || ['Ошибка', data || '', '⚠️'];
    showToast(m[0], m[1], m[2]);
    if (data === 'ok') await pullCloud();
    if (typeof renderShop === 'function') renderShop();
  };

  window.adminPlayerPremium = async function (pass, on) {
    if (!account) return 'Войди в аккаунт';
    const { data, error } = await sb.rpc('admin_player_update', {
      p_pass: pass,
      p_nick: account,
      p_coins: null,
      p_premium_off: !on,
      p_add_premium_days: on ? 30 : null
    });
    if (error) return error.message;
    if (data === 'ok') await pullCloud();
    return data;
  };

  /* ============================================================
     ДРУЗЬЯ + ПРОФИЛЬ ДРУГА + ЧАТ
     ============================================================ */
  let currentChatPeer = null;
  let chatChannel = null;
  let chatEmojisOpen = false;

  const CHAT_EMOJIS = ['😀','😁','😂','🤣','😊','😍','😎','🤩','😅','😉','🙃','😇','🤔','😴','😢','😭','😡','🥳','😱','🤯','👍','👎','👏','🙏','🤝','💪','🔥','✨','🎉','🎁','❤️','💙','💚','💛','⭐','🌟','💎','🏆','🎮','🕹️','⚽','🏀','🍕','🍔','🍩','☕','🎄','🎅','❄️','☃️','🤖','👾','🚀','🌙','☀️','🌈'];

  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function fmtChatTime(ts) {
    const d = new Date(ts);
    return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  }

  function openFriendProfile(nick, avatar) {
    const modal = $('friendProfileModal');
    if (!modal) return;
    $('fpTitle').textContent = 'Профиль @' + nick;
    $('fpName').textContent = nick;
    $('fpAvatar').textContent = avatar || nick.charAt(0).toUpperCase();
    $('fpAvatar').className = 'profile-avatar avatar-frame-0';
    $('fpSubtitle').innerHTML = 'Профиль Flade Games';
    $('fpBanner').className = 'profile-banner banner-1';
    $('fpGames').textContent = '—';
    $('fpRecords').textContent = '—';
    $('fpLevel').textContent = '—';
    $('fpRecordsList').innerHTML = '<div class="empty-records">Загрузка…</div>';

    $('fpChatBtn').onclick = () => {
      modal.style.display = 'none';
      openChat(nick, avatar);
    };

    modal.style.display = 'flex';

    sb.from('scores').select('game,score,avatar,premium').eq('username', nick)
      .then(({ data }) => {
        if (!data || !data.length) {
          $('fpRecordsList').innerHTML = '<div class="empty-records">Рекордов пока нет</div>';
          return;
        }
        const rec = data[0];
        if (rec.avatar) $('fpAvatar').textContent = rec.avatar;
        if (rec.premium) $('fpSubtitle').innerHTML = '<div class="profile-title">👑 Премиум</div>';
        $('fpRecords').textContent = data.length;
        const list = $('fpRecordsList');
        list.innerHTML = '';
        data.sort((a, b) => (a.game === 'memory' ? a.score - b.score : b.score - a.score))
          .forEach(r => {
            const row = document.createElement('div');
            row.className = 'record-row';
            const l = document.createElement('span');
            const s = document.createElement('span');
            const names = (typeof t === 'function' ? t('gameNames') : null) || {};
            l.textContent = names[r.game] || r.game;
            s.textContent = r.score;
            row.append(l, s);
            list.appendChild(row);
          });
      })
      .catch(() => {
        $('fpRecordsList').innerHTML = '<div class="empty-records">Не удалось загрузить</div>';
      });
  }

  async function openChat(nick, avatar) {
    const modal = $('chatModal');
    if (!modal) return;
    if (!user) { showToast('Войди в аккаунт', '', '🔑'); return; }

    currentChatPeer = nick;
    $('chatPeerName').textContent = nick;
    $('chatPeerAvatar').textContent = avatar || nick.charAt(0).toUpperCase();
    $('chatPeerStatus').textContent = 'в сети';
    $('chatMessages').innerHTML = '<div class="chat-empty">Загрузка сообщений…</div>';
    modal.style.display = 'flex';

    await loadChatHistory(nick);

    if (chatChannel) { try { await sb.removeChannel(chatChannel); } catch(e){} chatChannel = null; }
    chatChannel = sb.channel('chat-' + user.id + '-' + nick)
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'direct_messages' },
        payload => {
          const m = payload.new;
          if (!m) return;
          const pair = [m.sender, m.recipient].sort().join('|');
          const myPair = [account, nick].sort().join('|');
          if (pair === myPair) appendChatMessage(m);
        })
      .subscribe();
  }

  async function loadChatHistory(nick) {
    const box = $('chatMessages');
    const { data, error } = await sb
      .from('direct_messages')
      .select('id,sender,recipient,body,created_at')
      .or(`and(sender.eq.${account},recipient.eq.${nick}),and(sender.eq.${nick},recipient.eq.${account})`)
      .order('created_at', { ascending: true })
      .limit(200);

    if (error) {
      box.innerHTML = '<div class="chat-empty">Ошибка загрузки: ' + error.message + '</div>';
      return;
    }
    box.innerHTML = '';
    if (!data || !data.length) {
      box.innerHTML = '<div class="chat-empty">Сообщений пока нет. Напиши первым 👋</div>';
      return;
    }
    data.forEach(m => appendChatMessage(m, false));
    box.scrollTop = box.scrollHeight;
  }

  function appendChatMessage(m, scroll = true) {
    const box = $('chatMessages');
    if (!box) return;
    if (box.querySelector('.chat-empty')) box.innerHTML = '';
    const isMe = m.sender === account;
    const div = document.createElement('div');
    div.className = 'chat-msg ' + (isMe ? 'me' : 'them');
    div.innerHTML = escapeHTML(m.body) +
      '<span class="chat-msg-time">' + fmtChatTime(m.created_at) + '</span>';
    box.appendChild(div);
    if (scroll) box.scrollTop = box.scrollHeight;
  }

  async function sendChatMessage() {
    const inp = $('chatInput');
    const body = (inp.value || '').trim();
    if (!body || !currentChatPeer) return;
    inp.value = '';
    const { error } = await sb.from('direct_messages').insert({
      sender: account, recipient: currentChatPeer, body
    });
    if (error) {
      showToast('Не отправлено', error.message, '⚠️');
    }
  }

  function renderEmojiBar() {
    const bar = $('chatEmojiBar');
    if (!bar || bar.dataset.ready) return;
    bar.dataset.ready = '1';
    CHAT_EMOJIS.forEach(e => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = e;
      b.onclick = () => {
        const inp = $('chatInput');
        inp.value += e;
        inp.focus();
      };
      bar.appendChild(b);
    });
  }

  (function bindChatUI() {
    if (window.__chatBound) return;
    window.__chatBound = true;

    const btnEmoji = $('chatEmojiBtn');
    if (btnEmoji) btnEmoji.onclick = () => {
      renderEmojiBar();
      const bar = $('chatEmojiBar');
      chatEmojisOpen = !chatEmojisOpen;
      bar.classList.toggle('open', chatEmojisOpen);
    };

    const btnSend = $('chatSend');
    if (btnSend) btnSend.onclick = sendChatMessage;

    const inp = $('chatInput');
    if (inp) inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); sendChatMessage(); }
    });

    const btnClose = $('chatClose');
    if (btnClose) btnClose.onclick = async () => {
      $('chatModal').style.display = 'none';
      if (chatChannel) { try { await sb.removeChannel(chatChannel); } catch(e){} chatChannel = null; }
      currentChatPeer = null;
      chatEmojisOpen = false;
      $('chatEmojiBar').classList.remove('open');
    };

    const btnBack = $('chatBack');
    if (btnBack) btnBack.onclick = () => {
      $('chatModal').style.display = 'none';
      if (chatChannel) { try { sb.removeChannel(chatChannel); } catch(e){} chatChannel = null; }
      currentChatPeer = null;
      chatEmojisOpen = false;
      $('chatEmojiBar').classList.remove('open');
    };
  })();

  async function loadFriends() {
    const box = document.getElementById('friendsBox');
    const codeEl = document.getElementById('accFriendCode');
    if (!box) return;
    if (!user) { box.innerHTML = ''; if (codeEl) codeEl.textContent = '—'; return; }

    const { data: code } = await sb.rpc('friend_my_code');
    if (codeEl) codeEl.textContent = code || '—';

    const { data, error } = await sb.rpc('friend_list');
    if (error) { box.textContent = 'Ошибка загрузки друзей'; return; }

    const rows = data || [];
    const incoming = rows.filter(r => r.status === 'pending' && r.incoming);
    const friends = rows.filter(r => r.status === 'accepted');

    box.innerHTML =
      '<div class="acc-row"><span>Входящие</span><b>' +
        (incoming.map(r => r.nick + ' <button class="btn secondary" style="padding:4px 8px;font-size:12px" data-acc="' + r.nick + '">✓</button>').join(' ') || '—') +
      '</b></div>' +
      '<div class="acc-row"><span>Друзья</span><b>' +
        (friends.map(r =>
          '<span class="friend-chip" style="display:inline-flex;align-items:center;gap:4px;margin:2px 4px 2px 0">' +
            '<span>' + r.nick + '</span>' +
            '<button class="btn secondary" style="padding:4px 6px;font-size:12px" data-prof="' + r.nick + '" title="Профиль">👤</button>' +
            '<button class="btn secondary" style="padding:4px 6px;font-size:12px" data-chat="' + r.nick + '" title="Чат">💬</button>' +
            '<button class="btn secondary" style="padding:4px 6px;font-size:12px" data-rm="' + r.nick + '" title="Удалить">✕</button>' +
          '</span>'
        ).join(' ') || '—') +
      '</b></div>';

    box.querySelectorAll('[data-acc]').forEach(b => b.onclick = async () => {
      const { data: res } = await sb.rpc('friend_accept', { p_nick: b.dataset.acc });
      showToast('Друзья', res || '', '👥'); loadFriends();
    });
    box.querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => {
      const { data: res } = await sb.rpc('friend_remove', { p_nick: b.dataset.rm });
      showToast('Друзья', res || '', '👥'); loadFriends();
    });
    box.querySelectorAll('[data-prof]').forEach(b => b.onclick = () => {
      openFriendProfile(b.dataset.prof);
    });
    box.querySelectorAll('[data-chat]').forEach(b => b.onclick = async () => {
      let avatar = null;
      try {
        const { data } = await sb.from('scores').select('avatar').eq('username', b.dataset.chat).limit(1);
        if (data && data[0]) avatar = data[0].avatar;
      } catch(e){}
      openChat(b.dataset.chat, avatar);
    });
  }

  /* ============================================================
     ИНИЦИАЛИЗАЦИЯ
     ============================================================ */
  (async function init() {
    const { data } = await sb.auth.getSession();
    if (data.session) {
      user = data.session.user;
      regDate = user.created_at ? new Date(user.created_at).toLocaleDateString('ru-RU') : '';
      const { data: prof } = await sb.from('profiles')
        .select('username').eq('id', user.id).maybeSingle();
      account = (prof && prof.username)
        || (user.user_metadata && user.user_metadata.username)
        || ls.get('flade-account') || '';
      if (account) ls.set('flade-account', account);
      await pullCloud();
    }
    grantNY();
    updateAccUI();
    syncScoresOnce();
    lastMeta = null;
    syncMeta();

    const wait = setInterval(() => {
      const l = $('loadingScreen');
      if (!l || l.classList.contains('done')) { clearInterval(wait); showStartOnce(); }
    }, 300);
    setTimeout(showStartOnce, 8000);
  })();

  const addBtn = document.getElementById('friendCodeBtn');
  if (addBtn) addBtn.onclick = async () => {
    const inp = document.getElementById('friendCodeInput');
    const code = (inp.value || '').trim();
    if (!code) return;
    if (!user) { showToast('Войди в аккаунт', '', '🔑'); return; }
    const { data: res, error } = await sb.rpc('friend_add_by_code', { p_code: code });
    if (error) { showToast('Ошибка', error.message, '⚠️'); return; }
    showToast('Друзья', res || '', '👥');
    inp.value = '';
    loadFriends();
  };

  const copyBtn = document.getElementById('copyFriendCode');
  if (copyBtn) copyBtn.onclick = async () => {
    const code = (document.getElementById('accFriendCode').textContent || '').trim();
    if (!code || code === '—') { showToast('Код пока не загружен', '', '⚠️'); return; }
    try {
      await navigator.clipboard.writeText(code);
    } catch (e) {
      const t = document.createElement('textarea');
      t.value = code; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (x) {}
      t.remove();
    }
    showToast('Скопировано', code, '📋');
  };

  const accT = document.getElementById('accToggle');
  if (accT) accT.addEventListener('click', loadFriends);
  window.loadFriends = loadFriends;

  let friendTries = 0;
  const friendWait = setInterval(() => {
    friendTries++;
    const ce = document.getElementById('accFriendCode');
    if (user && ce && ce.textContent.trim() === '—') loadFriends();
    if ((ce && ce.textContent.trim() !== '—') || friendTries > 40) clearInterval(friendWait);
  }, 1000);
})();
