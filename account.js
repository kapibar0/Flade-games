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

  let user = null, account = '', pushTimer = null, formMode = '', startShown = false;

  const emailOf = nick => nick + '@flade.local';

  function hasProgress() {
    return profile.gamesPlayed > 0 || profile.coins > 0 || profile.xp > 0 ||
      Object.keys(profile.records || {}).length > 0;
  }

  function cleanProfile() {
    const p = JSON.parse(JSON.stringify(profile));
    delete p.adminPass;
    return p;
  }

  async function pushCloud() {
    if (!user) return;
    const { error } = await sb.from('game_profiles').upsert({
      user_id: user.id, data: cleanProfile(), updated_at: new Date().toISOString()
    });
    if (error) console.warn('Sync error:', error.message);
  }

  function scheduleUpload() {
    if (!user) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushCloud, 1500);
  }

  // Сохранение: как раньше локально, плюс отправка в облако для вошедших
  // Аватар и премиум обновляются в таблице рекордов сразу, когда меняются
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

  function applyFromCloud(data) {
    profile = data;
    normalizeProfile();
    origSave();
    renderProfile();
  }

  function updateAccUI() {
    const logged = !!user;
    $('accStatus').textContent = logged ? 'Вы вошли как @' + account : 'Вы играете как гость';
    $('accOpenBtn').style.display = logged ? 'none' : '';
    $('logoutBtn').style.display = logged ? '' : 'none';
  }

  function showModal(on) { $('accModal').style.display = on ? 'flex' : 'none'; }

  function showChoice() {
    $('accChoice').style.display = '';
    $('accForm').style.display = 'none';
    $('accErr').textContent = '';
    $('accTitle').textContent = 'Добро пожаловать!';
  }

  function showForm(mode) {
    formMode = mode;
    $('accChoice').style.display = 'none';
    $('accForm').style.display = '';
    $('accErr').textContent = '';
    $('accTitle').textContent = mode === 'reg' ? 'Регистрация' : 'Вход';
    $('accGo').textContent = mode === 'reg' ? 'Зарегистрироваться' : 'Войти';
  }

  function finishStart() {
    ls.set('flade-start-done', '1');
    showModal(false);
    updateAccUI();
  }

  async function doRegister(nick, pass) {
    const { data: taken } = await sb.from('profiles').select('id').eq('username', nick).maybeSingle();
    if (taken) throw new Error('Такой ник уже занят');

    const { data, error } = await sb.auth.signUp({ email: emailOf(nick), password: pass });
    if (error) throw new Error(error.message);
    if (!data.session) {
      const r = await sb.auth.signInWithPassword({ email: emailOf(nick), password: pass });
      if (r.error) throw new Error('Аккаунт создан, войдите кнопкой «Вход»');
    }

    const { error: pe } = await sb.from('profiles')
      .upsert({ id: data.user.id, username: nick }, { onConflict: 'id', ignoreDuplicates: true });
    if (pe) throw new Error('Ошибка профиля: ' + pe.message);

    user = data.user;
    account = nick;
    ls.set('flade-account', nick);

    // Гостевой прогресс переходит в новый аккаунт
    if (profile.nickname === 'Игрок') profile.nickname = nick;
    origSave();
    await pushCloud();
  }

  async function doLogin(nick, pass) {
    const { data, error } = await sb.auth.signInWithPassword({ email: emailOf(nick), password: pass });
    if (error) throw new Error('Неверный ник или пароль');

    user = data.user;
    account = nick;
    ls.set('flade-account', nick);

    const { data: row, error: e2 } = await sb.from('game_profiles')
      .select('data').eq('user_id', user.id).maybeSingle();
    if (e2) throw new Error('Ошибка загрузки: ' + e2.message);

    // Данные аккаунта заменяют гостевые
    if (row && row.data) applyFromCloud(row.data);
    else await pushCloud();
  }

  async function logout() {
    if (!confirm('Выйти? Прогресс на этом устройстве будет очищен. Данные аккаунта сохранятся в облаке.')) return;
    clearTimeout(pushTimer);
    await sb.auth.signOut();
    user = null;
    account = '';
    Object.keys(localStorage).forEach(k => { if (k.startsWith('flade-')) ls.del(k); });
    profile = JSON.parse(JSON.stringify(defaultProfile));
    origSave();
    renderProfile();
    updateAccUI();
    location.replace('start.html');
  }

  $('accBtnReg').onclick = () => showForm('reg');
  $('accBtnLogin').onclick = () => showForm('login');
  $('accBtnGuest').onclick = () => finishStart();
  $('accBack').onclick = () => showChoice();
  $('accOpenBtn').onclick = () => { location.href = 'start.html'; };
  $('logoutBtn').onclick = logout;

  $('accGo').onclick = async () => {
    const nick = $('accNick').value.trim().toLowerCase();
    const pass = $('accPass').value;
    if (!/^[a-z0-9_]{3,20}$/.test(nick)) return $('accErr').textContent = 'Ник: 3–20 символов, латиница, цифры или _';
    if (pass.length < 6) return $('accErr').textContent = 'Пароль: минимум 6 символов';
    if (formMode === 'login' && hasProgress() &&
        !confirm('Гостевой прогресс на этом устройстве будет заменён данными аккаунта. Продолжить?')) return;

    $('accErr').textContent = 'Подождите...';
    try {
      if (formMode === 'reg') await doRegister(nick, pass);
      else await doLogin(nick, pass);
      $('accPass').value = '';
      finishStart();
      renderProfile();
    } catch (e) {
      $('accErr').textContent = e.message;
    }
  };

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

  // Память: меньше ходов — лучше, но записываем тот же результат
  const origUpdateMemory = window.updateMemoryRecord;
  window.updateMemoryRecord = function (moves) {
    const before = Number(profile.records.memory) || 0;
    origUpdateMemory.apply(this, arguments);
    const after = Number(profile.records.memory) || 0;
    if (after !== before) pushScore('memory', after);
  };

  // === Таблица рекордов: окно с вкладками по играм ===
  function leaderShow(on) { $('leaderModal').style.display = on ? 'flex' : 'none'; }

  async function loadBoard(game) {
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

  $('boardBtn').onclick = () => {
    if (window.hideProfile) hideProfile();
    leaderShow(true);
    buildBoard();
  };
  $('leaderClose').onclick = () => leaderShow(false);

  (async function init() {
    const { data } = await sb.auth.getSession();
    if (data.session) {
      user = data.session.user;
      account = ls.get('flade-account') || '';
    }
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
