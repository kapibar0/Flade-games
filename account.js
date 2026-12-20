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

  function cleanProfile() {
    const p = JSON.parse(JSON.stringify(profile));
    delete p.adminPass;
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
    const { data: row, error } = await sb.from('game_profiles')
      .select('data').eq('user_id', user.id).maybeSingle();
    if (error) { console.warn('Load error:', error.message); return; }

    if (row && row.data) {
      // Облачные данные заменяют локальные
      profile = row.data;
      normalizeProfile();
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
    $('accEmailRow').style.display = logged ? '' : 'none';
  }

  // Блок «Аккаунт» в профиле: раскрыть и свернуть
  $('accToggle').onclick = () => {
    const box = $('accDetails');
    box.hidden = !box.hidden;
    $('accArrow').textContent = box.hidden ? '▸' : '▾';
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

  // Награда за Новый год 2027: открывает рамку 2027 и титул «Легенда НГ»
  function grantNY() {
    if (profile.gotNY2027 === true) return;
    profile.gotNY2027 = true;
    origSave();
    scheduleUpload();
  }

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
})();
