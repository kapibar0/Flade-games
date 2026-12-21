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
  // Пока облачный профиль не загружен, ничего не отправляем, чтобы не затереть его пустым
  let cloudReady = false;
  // Срок премиума (ISO-строка) из облака. Игра его не хранит, поэтому держим здесь
  let premiumUntil = null;
  // Автопродление премиума за монеты (флаг хранится в облаке)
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

  // Аватар и премиум обновляются в таблице рекордов, когда меняются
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

  // Сброс: если вошли, облачный профиль тоже становится пустым
  window.resetProfile = function () {
    origReset.apply(this, arguments);
    if (user) pushCloud();
  };

  window.openProfile = function () {
    updateAccUI();
    origOpen.apply(this, arguments);
  };

  // Загрузка облачного профиля при входе или старте на вошедшем аккаунте
  async function pullCloud() {
    // Сначала автопродление на сервере (списание монет), потом чтение облака
    const { error: arErr } = await sb.rpc('premium_autorenew');
    if (arErr) console.warn('Autorenew error:', arErr.message);

    const { data: row, error } = await sb.from('game_profiles')
      .select('data').eq('user_id', user.id).maybeSingle();
    if (error) { console.warn('Load error:', error.message); return; }

    if (row && row.data) {
      // Облачные данные заменяют локальные
      profile = row.data;
      normalizeProfile();
      premiumUntil = row.data.premium_until || null;
      autorenew = row.data.autorenew === true;
      checkPremiumExpiry();
      origSave();
      renderProfile();
      cloudReady = true;
    } else {
      // В облаке пусто: отправляем локальный прогресс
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

    // Почта: служебная (@flade.local) не показывается как привязанная
    const realMail = logged && user.email && !user.email.endsWith('@flade.local');
    $('accEmailView').textContent = realMail ? user.email : '—';
    $('accEmailRow').style.display = 'none';
    $('accEmailView').parentElement.style.display = 'none';

    const ar = $('accAutorenew');
    ar.checked = autorenew;
    ar.disabled = !logged;
  }

  // Блок «Аккаунт» в профиле: раскрыть и свернуть
  $('accToggle').onclick = () => {
    const box = $('accDetails');
    box.hidden = !box.hidden;
    $('accArrow').textContent = box.hidden ? '▸' : '▾';
  };

  // Отсчёт до конца премиума под ником в профиле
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

  // Переключатель автопродления премиума (добавляется в блок «Аккаунт»)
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

  // Смена почты: Supabase шлёт письмо на новый адрес, смена применяется после подтверждения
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

  // === Общая таблица рекордов ===
  // Отправляет новый рекорд в таблицу scores (только для вошедших)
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

  // Однократная выгрузка уже накопленных рекордов после первого входа
  async function syncScoresOnce() {
    if (!user || ls.get('flade-scores-synced')) return;
    for (const [game, value] of Object.entries(profile.records || {})) {
      await pushScore(game, Number(value) || 0);
    }
    ls.set('flade-scores-synced', '1');
  }

  // Обычные игры: больше — лучше
  const origUpdateRecord = window.updateRecord;
  window.updateRecord = function (game, value) {
    const before = Number(profile.records[game]) || 0;
    origUpdateRecord.apply(this, arguments);
    const after = Number(profile.records[game]) || 0;
    if (after !== before) pushScore(game, after);
  };

  // Память: меньше ходов — лучше
  const origUpdateMemory = window.updateMemoryRecord;
  window.updateMemoryRecord = function (moves) {
    const before = Number(profile.records.memory) || 0;
    origUpdateMemory.apply(this, arguments);
    const after = Number(profile.records.memory) || 0;
    if (after !== before) pushScore('memory', after);
  };

  // === Таблица рекордов ===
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

  // Проверка пароля админки на сервере (функция admin_check в Supabase).
  // Пароль в коде игры не хранится.
  window.adminCheck = async (pass) => {
    const { data, error } = await sb.rpc('admin_check', { p: pass });
    if (error) return false;
    return data === true;
  };

  // Промокоды: вся проверка и награда в базе (функция redeem_promo)
  window.redeemPromo = async function () {
    const code = $('promoInput').value.trim();
    if (!code) { showToast('Введите промокод', '', '🎟️'); return; }
    if (!user) { showToast('Войдите в аккаунт', 'Промокоды работают для вошедших', '🔑'); return; }

    const { data, error } = await sb.rpc('redeem_promo', { p_code: code });
    if (error) { showToast('Ошибка', error.message, '⚠️'); return; }

    const ok = typeof data === 'string' && data.indexOf('активирован') !== -1;
    showToast(ok ? 'Готово' : 'Промокод', data || '', ok ? '🎁' : '⚠️');
    if (ok) {
      $('promoInput').value = '';
      // Подтягиваем облачный профиль, чтобы награда сразу появилась
      await pullCloud();
    }
  };

  // Срок премиума: когда время вышло, премиум снимается
  function checkPremiumExpiry() {
    if (!premiumUntil) return;
    if (new Date(premiumUntil) > new Date()) return;
    premiumUntil = null;
    profile.premium = false;
    origSave();
    scheduleUpload();
  }

  // Награда за Новый год 2027: открывает рамку 2027 и титул «Легенда НГ»
  function grantNY() {
    if (profile.gotNY2027 === true) return;
    profile.gotNY2027 = true;
    origSave();
    scheduleUpload();
  }

  // Покупка премиума за монеты (вызывается из магазина)
  window.buyPremium = async function (plan) {
    if (!user) { showToast('Войдите в аккаунт', 'Покупки доступны для вошедших', '🔑'); return; }
    // Сначала отправляем локальные монеты, чтобы серверное списание не затёрлось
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

  // Админка: включить на 30 дней / выключить премиум игроку (через сервер)
  window.adminPlayerPremium = async function (pass, on) {
    if (!account) return 'Войдите в аккаунт';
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

  (async function init() {
    const { data } = await sb.auth.getSession();
    if (data.session) {
      user = data.session.user;
      regDate = user.created_at ? new Date(user.created_at).toLocaleDateString('ru-RU') : '';
      const { data: prof } = await sb.from('profiles')
        .select('username').eq('id', user.id).maybeSingle();
      // Ник: из профиля, иначе из данных регистрации, иначе из локальной записи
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

    // Показываем меню после экрана загрузки (с запасным таймером)
    const wait = setInterval(() => {
      const l = $('loadingScreen');
      if (!l || l.classList.contains('done')) { clearInterval(wait); showStartOnce(); }
    }, 300);
    setTimeout(showStartOnce, 8000);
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
      '<div class="acc-row"><span>Входящие</span><b>' + (incoming.map(r => r.nick + ' <button data-acc="' + r.nick + '">✓</button>').join(' ') || '—') + '</b></div>' +
      '<div class="acc-row"><span>Друзья</span><b>' + (friends.map(r => r.nick + ' <button data-rm="' + r.nick + '">✕</button>').join(' ') || '—') + '</b></div>';
    box.querySelectorAll('[data-acc]').forEach(b => b.onclick = async () => {
      const { data: res } = await sb.rpc('friend_accept', { p_nick: b.dataset.acc });
      showToast('Друзья', res || '', '👥'); loadFriends();
    });
    box.querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => {
      const { data: res } = await sb.rpc('friend_remove', { p_nick: b.dataset.rm });
      showToast('Друзья', res || '', '👥'); loadFriends();
    });
  }
  const addBtn = document.getElementById('friendCodeBtn');
  if (addBtn) addBtn.onclick = async () => {
    const inp = document.getElementById('friendCodeInput');
    const code = (inp.value || '').trim();
    if (!code) return;
    if (!user) { showToast('Войдите в аккаунт', '', '🔑'); return; }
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
