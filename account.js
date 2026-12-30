(function () {
  const SB_URL = 'https://d5dg91s4cb3utdqsb6t5.sive1a5y.apigw.yandexcloud.net';
  const SB_KEY = 'sb_publishable_elRx4Ys0bRNxHJeHjSwbYA_fA7tXng7';
  const sb = supabase.createClient(SB_URL, SB_KEY);
  window.sb = sb;
  window.logout = function () { return logout(); };
  window.openFriendProfile = function (nick, avatar) { return openFriendProfile(nick, avatar); };
  const $ = id => document.getElementById(id);

  const accountMenuStyle = document.createElement('style');
  accountMenuStyle.textContent = `
    #accountSwitcher .account-switch-actions{position:relative;display:flex;align-items:center;gap:6px;flex:none}
    #accountSwitcher .account-more-btn{width:34px;height:34px;display:grid;place-items:center;border:1px solid var(--line,rgba(128,128,128,.22));border-radius:10px;background:var(--card,rgba(128,128,128,.1));color:var(--text,inherit);font-size:21px;line-height:1;cursor:pointer;transition:background .16s ease,border-color .16s ease,color .16s ease}
    #accountSwitcher .account-more-btn:hover,#accountSwitcher .account-more-btn[aria-expanded="true"]{background:color-mix(in srgb,var(--accent,#55d6c2) 13%,var(--card,transparent));border-color:var(--accent,#55d6c2);color:var(--text,inherit)}
    #accountSwitcher .account-more-btn:focus-visible,#accountSwitcher .account-more-menu button:focus-visible{outline:2px solid var(--accent,#55d6c2);outline-offset:2px}
    #accountSwitcher .account-more-menu{position:absolute;z-index:30;right:0;top:calc(100% + 6px);min-width:190px;display:flex;flex-direction:column;gap:4px;padding:6px;border:1px solid var(--line,rgba(128,128,128,.22));border-radius:12px;background:var(--panel,var(--card,rgba(128,128,128,.96)));color:var(--text,inherit);box-shadow:0 10px 28px rgba(0,0,0,.24);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
    #accountSwitcher .account-more-menu button{width:100%;padding:10px 11px;border:0;border-radius:8px;background:transparent;color:var(--text,inherit);font:inherit;font-size:13px;text-align:left;cursor:pointer;transition:background .15s ease,color .15s ease}
    #accountSwitcher .account-more-menu button:hover{background:color-mix(in srgb,var(--accent,#55d6c2) 12%,transparent)}
    #accountSwitcher .account-more-menu button.is-danger{color:#ef626f}
    #accountSwitcher .account-more-menu button.is-danger:hover{background:color-mix(in srgb,#ef626f 13%,transparent)}
    @media(max-width:380px){#accountSwitcher .account-more-btn{width:31px;height:32px}#accountSwitcher .account-more-menu{min-width:176px}}
  `;
  document.head.appendChild(accountMenuStyle);


  const ls = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
    del: k => { try { localStorage.removeItem(k); } catch (e) {} }
  };

  const ACCOUNT_VAULT_KEY = 'flade-account-vault-v1';
  function readAccountVault() {
    try {
      const value = JSON.parse(ls.get(ACCOUNT_VAULT_KEY) || '[]');
      return Array.isArray(value) ? value.filter(x => x && typeof x.user_id === 'string' && x.refresh_token && x.access_token) : [];
    } catch (e) { return []; }
  }
  function writeAccountVault(items) { ls.set(ACCOUNT_VAULT_KEY, JSON.stringify(items)); }
  function saveAccountSession(session, username, metadata) {
    if (!session || !session.user || !session.access_token || !session.refresh_token) return;
    const id = session.user.id;
    const existing = readAccountVault();
    if (!existing.some(x => x.user_id === id) && existing.length >= accountLimit()) return false;
    const list = existing.filter(x => x.user_id !== id);
    list.unshift({
      user_id: id,
      username: username || (session.user.user_metadata && session.user.user_metadata.username) || session.user.email || 'Аккаунт',
      avatar: metadata && typeof metadata.avatar === 'string' ? metadata.avatar : (profile && typeof profile.avatar === 'string' ? profile.avatar : ''),
      premium: metadata && typeof metadata.premium === 'boolean' ? metadata.premium : !!(profile && profile.premium),
      access_token: session.access_token,
      refresh_token: session.refresh_token,
      token_type: session.token_type || 'bearer',
      expires_at: session.expires_at || null,
      expires_in: session.expires_in || null
    });
    writeAccountVault(list.slice(0, 5));
    return true;
  }
  function removeAccountSession(id) {
    const next = readAccountVault().filter(x => x.user_id !== id);
    writeAccountVault(next);
  }
  function accountLimit() { return profile && profile.premium ? 5 : 3; }


  const origSave = saveProfile;
  const origReset = resetProfile;
  const origOpen = openProfile;

  let user = null, account = '', regDate = '', pushTimer = null, startShown = false, switchingAccount = false;
  let cloudReady = false;
  let premiumUntil = null;
  let autorenew = false;
  let isVerified = false;
  let isDev = false;
  const BADGE = '<svg class="vbadge" viewBox="0 0 24 24" width="20" height="20" role="img" aria-label="Верифицирован" style="vertical-align:-4px;margin-right:6px;flex:none"><defs> <linearGradient id="vbg" x1="0" y1="0" x2="1" y2="1"> <stop offset="0" stop-color="#5da9ff"/> <stop offset="1" stop-color="#2563eb"/> </linearGradient> </defs> <path fill="url(#vbg)" d="M21.750 12.000 L21.736 12.170 L21.697 12.339 L21.632 12.505 L21.545 12.667 L21.439 12.826 L21.319 12.979 L21.188 13.128 L21.054 13.272 L20.919 13.413 L20.789 13.550 L20.670 13.685 L20.564 13.820 L20.475 13.957 L20.405 14.096 L20.355 14.239 L20.326 14.388 L20.318 14.543 L20.327 14.705 L20.351 14.875 L20.387 15.053 L20.430 15.236 L20.477 15.425 L20.522 15.617 L20.560 15.811 L20.587 16.004 L20.600 16.194 L20.594 16.379 L20.567 16.555 L20.517 16.721 L20.444 16.875 L20.347 17.015 L20.228 17.142 L20.089 17.253 L19.932 17.350 L19.761 17.435 L19.580 17.508 L19.393 17.571 L19.204 17.629 L19.018 17.683 L18.837 17.737 L18.666 17.794 L18.506 17.858 L18.361 17.932 L18.231 18.017 L18.116 18.116 L18.017 18.231 L17.932 18.361 L17.858 18.506 L17.794 18.666 L17.737 18.837 L17.683 19.018 L17.629 19.204 L17.571 19.393 L17.508 19.580 L17.435 19.761 L17.350 19.932 L17.253 20.089 L17.142 20.228 L17.015 20.347 L16.875 20.444 L16.721 20.517 L16.555 20.567 L16.379 20.594 L16.194 20.600 L16.004 20.587 L15.811 20.560 L15.617 20.522 L15.425 20.477 L15.236 20.430 L15.053 20.387 L14.875 20.351 L14.705 20.327 L14.543 20.318 L14.388 20.326 L14.239 20.355 L14.096 20.405 L13.957 20.475 L13.820 20.564 L13.685 20.670 L13.550 20.789 L13.413 20.919 L13.272 21.054 L13.128 21.188 L12.979 21.319 L12.826 21.439 L12.667 21.545 L12.505 21.632 L12.339 21.697 L12.170 21.736 L12.000 21.750 L11.830 21.736 L11.661 21.697 L11.495 21.632 L11.333 21.545 L11.174 21.439 L11.021 21.319 L10.872 21.188 L10.728 21.054 L10.587 20.919 L10.450 20.789 L10.315 20.670 L10.180 20.564 L10.043 20.475 L9.904 20.405 L9.761 20.355 L9.612 20.326 L9.457 20.318 L9.295 20.327 L9.125 20.351 L8.947 20.387 L8.764 20.430 L8.575 20.477 L8.383 20.522 L8.189 20.560 L7.996 20.587 L7.806 20.600 L7.621 20.594 L7.445 20.567 L7.279 20.517 L7.125 20.444 L6.985 20.347 L6.858 20.228 L6.747 20.089 L6.650 19.932 L6.565 19.761 L6.492 19.580 L6.429 19.393 L6.371 19.204 L6.317 19.018 L6.263 18.837 L6.206 18.666 L6.142 18.506 L6.068 18.361 L5.983 18.231 L5.884 18.116 L5.769 18.017 L5.639 17.932 L5.494 17.858 L5.334 17.794 L5.163 17.737 L4.982 17.683 L4.796 17.629 L4.607 17.571 L4.420 17.508 L4.239 17.435 L4.068 17.350 L3.911 17.253 L3.772 17.142 L3.653 17.015 L3.556 16.875 L3.483 16.721 L3.433 16.555 L3.406 16.379 L3.400 16.194 L3.413 16.004 L3.440 15.811 L3.478 15.617 L3.523 15.425 L3.570 15.236 L3.613 15.053 L3.649 14.875 L3.673 14.705 L3.682 14.543 L3.674 14.388 L3.645 14.239 L3.595 14.096 L3.525 13.957 L3.436 13.820 L3.330 13.685 L3.211 13.550 L3.081 13.413 L2.946 13.272 L2.812 13.128 L2.681 12.979 L2.561 12.826 L2.455 12.667 L2.368 12.505 L2.303 12.339 L2.264 12.170 L2.250 12.000 L2.264 11.830 L2.303 11.661 L2.368 11.495 L2.455 11.333 L2.561 11.174 L2.681 11.021 L2.812 10.872 L2.946 10.728 L3.081 10.587 L3.211 10.450 L3.330 10.315 L3.436 10.180 L3.525 10.043 L3.595 9.904 L3.645 9.761 L3.674 9.612 L3.682 9.457 L3.673 9.295 L3.649 9.125 L3.613 8.947 L3.570 8.764 L3.523 8.575 L3.478 8.383 L3.440 8.189 L3.413 7.996 L3.400 7.806 L3.406 7.621 L3.433 7.445 L3.483 7.279 L3.556 7.125 L3.653 6.985 L3.772 6.858 L3.911 6.747 L4.068 6.650 L4.239 6.565 L4.420 6.492 L4.607 6.429 L4.796 6.371 L4.982 6.317 L5.163 6.263 L5.334 6.206 L5.494 6.142 L5.639 6.068 L5.769 5.983 L5.884 5.884 L5.983 5.769 L6.068 5.639 L6.142 5.494 L6.206 5.334 L6.263 5.163 L6.317 4.982 L6.371 4.796 L6.429 4.607 L6.492 4.420 L6.565 4.239 L6.650 4.068 L6.747 3.911 L6.858 3.772 L6.985 3.653 L7.125 3.556 L7.279 3.483 L7.445 3.433 L7.621 3.406 L7.806 3.400 L7.996 3.413 L8.189 3.440 L8.383 3.478 L8.575 3.523 L8.764 3.570 L8.947 3.613 L9.125 3.649 L9.295 3.673 L9.457 3.682 L9.612 3.674 L9.761 3.645 L9.904 3.595 L10.043 3.525 L10.180 3.436 L10.315 3.330 L10.450 3.211 L10.587 3.081 L10.728 2.946 L10.872 2.812 L11.021 2.681 L11.174 2.561 L11.333 2.455 L11.495 2.368 L11.661 2.303 L11.830 2.264 L12.000 2.250 L12.170 2.264 L12.339 2.303 L12.505 2.368 L12.667 2.455 L12.826 2.561 L12.979 2.681 L13.128 2.812 L13.272 2.946 L13.413 3.081 L13.550 3.211 L13.685 3.330 L13.820 3.436 L13.957 3.525 L14.096 3.595 L14.239 3.645 L14.388 3.674 L14.543 3.682 L14.705 3.673 L14.875 3.649 L15.053 3.613 L15.236 3.570 L15.425 3.523 L15.617 3.478 L15.811 3.440 L16.004 3.413 L16.194 3.400 L16.379 3.406 L16.555 3.433 L16.721 3.483 L16.875 3.556 L17.015 3.653 L17.142 3.772 L17.253 3.911 L17.350 4.068 L17.435 4.239 L17.508 4.420 L17.571 4.607 L17.629 4.796 L17.683 4.982 L17.737 5.163 L17.794 5.334 L17.858 5.494 L17.932 5.639 L18.017 5.769 L18.116 5.884 L18.231 5.983 L18.361 6.068 L18.506 6.142 L18.666 6.206 L18.837 6.263 L19.018 6.317 L19.204 6.371 L19.393 6.429 L19.580 6.492 L19.761 6.565 L19.932 6.650 L20.089 6.747 L20.228 6.858 L20.347 6.985 L20.444 7.125 L20.517 7.279 L20.567 7.445 L20.594 7.621 L20.600 7.806 L20.587 7.996 L20.560 8.189 L20.522 8.383 L20.477 8.575 L20.430 8.764 L20.387 8.947 L20.351 9.125 L20.327 9.295 L20.318 9.457 L20.326 9.612 L20.355 9.761 L20.405 9.904 L20.475 10.043 L20.564 10.180 L20.670 10.315 L20.789 10.450 L20.919 10.587 L21.054 10.728 L21.188 10.872 L21.319 11.021 L21.439 11.174 L21.545 11.333 L21.632 11.495 L21.697 11.661 L21.736 11.830 Z"/> <path fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7.6 12.2 L10.6 15.2 L16.4 9.2"/></svg>';
  const DEV_BADGE = '<svg class="dbadge" viewBox="0 0 24 24" width="21" height="21" role="img" aria-label="Разработчик Flade Games" style="vertical-align:-4px;margin-right:6px;flex:none"><defs><linearGradient id="devPentagon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c084fc"/><stop offset="1" stop-color="#7e22ce"/></linearGradient></defs><path d="M12 1.5 22 8.8 18.2 21.5H5.8L2 8.8Z" fill="url(#devPentagon)" stroke="#e9d5ff" stroke-width="1"/><text x="12" y="14.1" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8.1" font-weight="800" letter-spacing="-.65" fill="#fff">&lt;/&gt;</text></svg>';

  function nameBadgesMarkup() {
    const badges = (isVerified ? BADGE : '') + (isDev ? DEV_BADGE : '');
    return badges ? '<span class="name-badges" style="display:inline-flex;align-items:center;gap:7px;margin-left:7px;vertical-align:middle;white-space:nowrap">' + badges + '</span>' : '';
  }

  function cleanProfile() {
    const p = JSON.parse(JSON.stringify(profile));
    delete p.adminPass;
    if (premiumUntil) p.premium_until = premiumUntil;
    if (autorenew) p.autorenew = true;
    return p;
  }

  async function pushCloud() {
    if (!user || !cloudReady) return false;
    const { error } = await sb.from('game_profiles').upsert({
      user_id: user.id, data: cleanProfile(), updated_at: new Date().toISOString()
    });
    if (error) { console.warn('Sync error:', error.message); return false; }
    return true;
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
    renderSavedAccounts();
  };

  window.resetProfile = function () {
    origReset.apply(this, arguments);
    if (user) pushCloud();
  };

  // Галочка и значок разработчика должны оставаться у ника при каждом обновлении профиля
  function addNameBadges() {
    const pn = $('profileName');
    if (!pn || !user) return;
    pn.querySelectorAll('.name-badges, .vbadge, .dbadge').forEach(n => n.remove());
    const suffix = nameBadgesMarkup();
    if (suffix) pn.insertAdjacentHTML('beforeend', suffix);
  }
  const origRenderProfile = window.renderProfile;
  window.renderProfile = function () {
    const r = origRenderProfile.apply(this, arguments);
    addNameBadges();
    return r;
  };
  window.openProfile = function () {
    updateAccUI();
    origOpen.apply(this, arguments);
    if (window.shuffleDecorPos) { try { shuffleDecorPos(); } catch (e) { console.warn('shuffleDecorPos:', e); } }
    if (window.renderBannerLook) { try { renderBannerLook(); } catch (e) { console.warn('renderBannerLook:', e); } }
    const pn = $('profileName');
    if (pn) {
      pn.querySelectorAll('.name-badges, .vbadge, .dbadge').forEach(n => n.remove());
      if (user) {
        const suffix = nameBadgesMarkup();
        if (suffix) pn.insertAdjacentHTML('beforeend', suffix);
      }
    }
  };

  async function pullCloud() {
    const { error: arErr } = await sb.rpc('premium_autorenew');
    if (arErr) console.warn('Autorenew error:', arErr.message);

    const { data: row, error } = await sb.from('game_profiles')
      .select('data').eq('user_id', user.id).maybeSingle();
    if (error) { console.warn('Load error:', error.message); return; }

    if (row && row.data) {
      // Стрик не должен откатываться: берём более свежий из локального и облачного
      const localStreak = profile && profile.streak ? profile.streak : null;
      profile = row.data;
      normalizeProfile();
      const cs = profile.streak || { count: 0, lastDate: null };
      const ls = localStreak || { count: 0, lastDate: null };
      if (ls.lastDate && (!cs.lastDate || ls.lastDate > cs.lastDate || (ls.lastDate === cs.lastDate && ls.count > cs.count))) profile.streak = ls;
      if (typeof checkStreak === 'function') checkStreak();
      try {
        const cloudTheme = row.data.theme;
        if (cloudTheme && cloudTheme !== localStorage.getItem('flade-theme-v200') && window.setTheme) window.setTheme(cloudTheme);
      } catch (e) {}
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

  // Живая синхронизация между устройствами: отправить несохранённое и подтянуть облако
  let syncBusy = false, lastSync = 0;
  async function syncNow(force) {
    if (syncBusy || !user || !cloudReady || document.hidden) return;
    if (!force && Date.now() - lastSync < 15000) return;
    syncBusy = true; lastSync = Date.now();
    try {
      if (pushTimer) { clearTimeout(pushTimer); pushTimer = null; const ok = await pushCloud(); if (!ok) return; }
      await pullCloud();
    } catch (e) { console.warn('Sync:', e.message); }
    finally { syncBusy = false; }
  }
  window.syncNow = syncNow;
  document.addEventListener('visibilitychange', () => { if (!document.hidden) syncNow(true); });
  window.addEventListener('focus', () => syncNow(false));
  setInterval(() => syncNow(false), 30000);

  function renderSavedAccounts() {
    const section = $('accountSwitcher'), listEl = $('accountSwitcherList'), countEl = $('accountSwitcherCount'), addBtn = $('accountAddBtn');
    if (!section || !listEl) return;
    section.hidden = !user;
    if (!user) return;
    const items = readAccountVault();
    const max = accountLimit();
    if (countEl) countEl.textContent = t('accountSavedCount').replace('{count}', items.length).replace('{max}', max);
    listEl.textContent = '';
    items.forEach(item => {
      const row = document.createElement('div'); row.className = 'account-switch-item' + (item.user_id === user.id ? ' is-current' : '');
      const avatar = document.createElement('div'); avatar.className = 'account-switch-avatar'; avatar.textContent = item.avatar || (item.username || 'A').trim().charAt(0).toUpperCase() || 'A';
      const info = document.createElement('div'); info.className = 'account-switch-info';
      const name = document.createElement('strong'); name.textContent = item.username || 'Аккаунт';
      const status = document.createElement('span'); status.textContent = item.user_id === user.id ? t('accountCurrent') : (item.premium ? '👑 Premium' : 'Flade Games');
      info.append(name, status);
      const actions = document.createElement('div'); actions.className = 'account-switch-actions';
      const action = document.createElement('button'); action.type = 'button'; action.className = 'account-switch-action';
      action.textContent = item.user_id === user.id ? '✓' : t('accountSwitch');
      action.disabled = item.user_id === user.id;
      if (item.user_id !== user.id) action.onclick = () => switchSavedAccount(item.user_id);
      const more = document.createElement('button'); more.type = 'button'; more.className = 'account-more-btn';
      more.textContent = '⋮'; more.title = 'Действия с аккаунтом'; more.setAttribute('aria-label', 'Действия с аккаунтом');
      more.setAttribute('aria-expanded', 'false');
      more.onclick = event => {
        event.stopPropagation();
        const opened = actions.querySelector('.account-more-menu');
        if (opened) { opened.remove(); more.setAttribute('aria-expanded', 'false'); return; }
        listEl.querySelectorAll('.account-more-menu').forEach(menu => menu.remove());
        listEl.querySelectorAll('.account-more-btn').forEach(btn => btn.setAttribute('aria-expanded', 'false'));
        const menu = document.createElement('div'); menu.className = 'account-more-menu';
        const view = document.createElement('button'); view.type = 'button'; view.textContent = 'Просмотр профиля';
        view.onclick = () => {
          menu.remove(); more.setAttribute('aria-expanded', 'false');
          if (item.user_id === user.id) window.openProfile();
          else if (typeof window.openFriendProfile === 'function') window.openFriendProfile(item.username, item.avatar);
          else showToast('Профиль недоступен', 'Не удалось открыть просмотр профиля.', '⚠️');
        };
        menu.appendChild(view);
        if (item.user_id !== user.id) {
          const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'is-danger';
          remove.textContent = 'Удалить из переключателя';
          remove.onclick = async () => {
            menu.remove(); more.setAttribute('aria-expanded', 'false');
            const ok = await window.gameConfirm('Убрать аккаунт «' + (item.username || 'Аккаунт') + '» из переключателя? Сам аккаунт Flade Games не будет удалён.');
            if (!ok) return;
            removeAccountSession(item.user_id);
            renderSavedAccounts();
            showToast('Аккаунт удалён из списка', 'Сам аккаунт и его данные не удалены.', '✓');
          };
          menu.appendChild(remove);
        }
        actions.appendChild(menu); more.setAttribute('aria-expanded', 'true');
      };
      actions.append(action, more);
      row.append(avatar, info, actions); listEl.appendChild(row);
    });
    if (addBtn) {
      addBtn.disabled = items.length >= max;
      addBtn.title = items.length >= max ? t('accountLimit') : '';
      addBtn.onclick = addAnotherAccount;
    }
  }

  async function switchSavedAccount(id) {
    if (!user || id === user.id) return;
    const target = readAccountVault().find(x => x.user_id === id);
    if (!target) return;
    try {
      // Сначала сохраняем актуальную сессию текущего аккаунта и его облачный профиль.
      const { data: current } = await sb.auth.getSession();
      if (current.session) saveAccountSession(current.session, account);
      if (cloudReady && !(await pushCloud())) {
        showToast('Не удалось сохранить', 'Проверь соединение и попробуй снова', '⚠️');
        return;
      }

      switchingAccount = true;

      // Refresh token мог обновиться после последнего сохранения в хранилище.
      // Принудительно обновляем его до переключения, чтобы записать новую пару токенов.
      let refreshed = await sb.auth.refreshSession({ refresh_token: target.refresh_token });
      let session = refreshed && refreshed.data && refreshed.data.session;
      let authError = refreshed && refreshed.error;

      // Если refresh не прошёл, пробуем восстановить сессию сохранённой парой токенов.
      if (!session) {
        const restored = await sb.auth.setSession({
          access_token: target.access_token,
          refresh_token: target.refresh_token
        });
        session = restored && restored.data && restored.data.session;
        authError = restored && restored.error || authError;
      }

      if (!session) throw authError || new Error('Saved account session unavailable');
      if (!session.user || session.user.id !== target.user_id) {
        await sb.auth.signOut({ scope: 'local' });
        throw new Error('Restored session user does not match saved account');
      }

      // Сохраняем именно обновлённые токены — следующий переход уже не использует старую пару.
      if (!saveAccountSession(session, target.username, target)) {
        throw new Error('Could not update saved account session');
      }
      ['flade-profile-v350','flade-profile-v340','flade-account','flade-dev','flade-verified','flade-scores-synced'].forEach(k => ls.del(k));
      location.reload();
    } catch (e) {
      switchingAccount = false;
      console.warn('Account switch error:', e && (e.message || e));
      const message = String(e && e.message || '');
      const expired = /refresh token|invalid grant|session.*(expired|not found)|token.*(expired|invalid)/i.test(message);
      showToast(
        expired ? 'Нужно снова войти в аккаунт' : t('accountSwitchError'),
        expired
          ? 'Сохранённый вход этого аккаунта больше не действует. Нажми «Добавить аккаунт» и войди в него заново.'
          : 'Не удалось переключиться. Проверь соединение и попробуй ещё раз.',
        '⚠️'
      );
    }
  }

  async function addAnotherAccount() {
    if (!user) return;
    const items = readAccountVault();
    if (!items.some(x => x.user_id === user.id) && items.length >= accountLimit()) {
      showToast(t('accountLimit'), '', '⚠️'); return;
    }
    try {
      const { data } = await sb.auth.getSession();
      if (data.session) saveAccountSession(data.session, account);
      if (cloudReady && !(await pushCloud())) {
        showToast('Не удалось сохранить', 'Проверь соединение и попробуй снова', '⚠️'); return;
      }
      await sb.auth.signOut({ scope: 'local' });
      const keep = [ACCOUNT_VAULT_KEY, 'flade-theme-v200', 'flade-lang'];
      Object.keys(localStorage).forEach(k => { if (k.startsWith('flade-') && !keep.includes(k)) ls.del(k); });
      location.replace('start.html');
    } catch (e) {
      console.warn('Add account error:', e);
      showToast('Не удалось открыть вход', 'Попробуй ещё раз', '⚠️');
    }
  }

  window.switchSavedAccount = switchSavedAccount;
  window.addAnotherAccount = addAnotherAccount;

  function updateAccUI() {
    const logged = !!user;
    $('accStatus').textContent = logged ? 'Вы вошли как @' + account : 'Вы играете как гость';
    $('accOpenBtn').style.display = logged ? 'none' : '';
    $('logoutBtn').style.display = logged ? '' : 'none';

    $('accNickView').innerHTML = logged ? escapeHTML(account) + nameBadgesMarkup() : '—';
    $('accDateView').textContent = logged && regDate ? regDate : '—';
    $('accGuestMsg').style.display = logged ? 'none' : '';
    $('accPassRow').style.display = logged ? '' : 'none';

    const realMail = logged && user.email && !user.email.endsWith('@flade.local');
    $('accEmailView').textContent = realMail ? user.email : '—';
    $('accEmailRow').style.display = 'none';
    $('accEmailView').parentElement.style.display = 'none';

    const ar = $('accAutorenew');
    if (ar) { ar.checked = autorenew; ar.disabled = !logged; }
    renderSavedAccounts();
  }

  $('accToggle').onclick = () => {
    const box = $('accDetails');
    box.hidden = !box.hidden;
    $('accArrow').textContent = box.hidden ? '▸' : '▾';
  };

  sb.auth.onAuthStateChange((event, session) => {
    if (!switchingAccount && session && (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED')) {
      saveAccountSession(session, account);
      renderSavedAccounts();
    }
  });

  const premiumStatusEl = $('premiumCurrentStatus');
  const premiumCountdownEl = $('premiumCountdown');

  function fmtLeft(ms) {
    const s = Math.floor(ms / 1000);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    const pad = n => String(n).padStart(2, '0');
    const time = pad(h) + ':' + pad(m) + ':' + pad(sec);
    const dayUnit = typeof t === 'function' ? t('premiumDaysShort') : 'd';
    return d > 0 ? d + ' ' + dayUnit + ' ' + time : time;
  }

  function tickPremium() {
    if (!premiumStatusEl || !premiumCountdownEl) return;
    const active = !!profile.premium;
    premiumStatusEl.textContent = active
      ? (typeof t === 'function' ? t('premiumActive') : '⭐ Premium active')
      : (typeof t === 'function' ? t('premiumInactive') : '⭐ Premium inactive');
    premiumStatusEl.classList.toggle('is-active', active);

    if (premiumUntil && user) {
      const left = new Date(premiumUntil) - Date.now();
      if (left > 0) {
        premiumCountdownEl.textContent = (typeof t === 'function' ? t('premiumRemaining') : 'Time left: ') + fmtLeft(left);
      } else {
        premiumCountdownEl.textContent = typeof t === 'function' ? t('premiumExpired') : 'Premium has expired';
        if (profile.premium) checkPremiumExpiry();
      }
    } else {
      premiumCountdownEl.textContent = active
        ? (typeof t === 'function' ? t('premiumNoExpiry') : 'Expiration date is unavailable')
        : (typeof t === 'function' ? t('premiumActivateHint') : 'Choose a plan below to activate Premium.');
    }
  }
  setInterval(tickPremium, 1000);
  tickPremium();

  const arLabel = document.createElement('label');
  arLabel.style.cssText = 'display:flex;align-items:center;gap:10px;margin-top:10px;font-size:14px;cursor:pointer';
  arLabel.className = 'ar-check';
  arLabel.innerHTML = '<input type="checkbox" id="accAutorenew"> Автопродление премиума за FCoins (7 дней = 2500)';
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
    if (!(await window.gameConfirm('Выйти из этого аккаунта? Остальные сохранённые аккаунты останутся на устройстве.'))) return;
    clearTimeout(pushTimer);
    if (user) removeAccountSession(user.id);
    await sb.auth.signOut({ scope: 'local' });
    user = null;
    account = '';
    isVerified = false;
    isDev = false;
    ls.set('flade-dev', '0');
    if (presenceTimer) { clearInterval(presenceTimer); presenceTimer = null; }
    let savedTheme = null;
    try { savedTheme = localStorage.getItem('flade-theme-v200'); } catch (e) {}
    Object.keys(localStorage).forEach(k => { if (k.startsWith('flade-') && k !== ACCOUNT_VAULT_KEY) ls.del(k); });
    if (savedTheme) { try { localStorage.setItem('flade-theme-v200', savedTheme); } catch (e) {} }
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

        row.style.cursor = 'pointer';
        row.addEventListener('click', () => openFriendProfile(r.username, r.avatar));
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

  window.pullCloud = pullCloud;
  window.redeemPromo = async function () {
    const code = $('promoInput').value.trim();
    if (!user) { showToast('Войди в аккаунт', 'Промокоды работают для вошедших', '🔑'); return; }
    if (!code) {
      const { data: mine } = await sb.rpc('get_invite_code');
      if (mine && mine !== 'no_auth') showToast('Твой код для друзей', mine + ' — друг вводит его здесь, вы оба получаете 300 FCoins', '👥');
      else showToast('Введи промокод', '', '🎟️');
      return;
    }
    if (/^FR[A-Z0-9]{6}$/i.test(code)) {
      const { data: fc } = await sb.rpc('invite_friend_code', { p_code: code.toUpperCase() });
      const { data: r, error: e } = await sb.rpc('redeem_invite', { p_code: code.toUpperCase() });
      if (e) { showToast('Ошибка', 'Попробуй позже', '⚠️'); return; }
      const msg = {
        ok: ['Готово', '+300 FCoins тебе и другу'],
        already: ['Не получилось', 'Ты уже вводил код приглашения'],
        self: ['Не получилось', 'Нельзя вводить свой код'],
        not_found: ['Не получилось', 'Такого кода нет'],
        limit: ['Не получилось', 'У этого игрока закончились приглашения'],
        no_auth: ['Не получилось', 'Войди в аккаунт']
      }[r] || ['Что-то пошло не так', ''];
      showToast(msg[0], msg[1], r === 'ok' ? '🎁' : '⚠️');
      if (r === 'ok') {
        if (window.logCoins) logCoins(300, 'Приглашение друга');
        $('promoInput').value = ''; await pullCloud();
        if (fc) {
          const { data: fr } = await sb.rpc('friend_add_by_code', { p_code: fc });
          showToast('Друзья', fr || 'Заявка отправлена', '👥');
          loadFriends();
        }
      }
      return;
    }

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
    if (window.renderProfile) window.renderProfile();
    if (window.renderPremiumAvatarGrid) window.renderPremiumAvatarGrid();
    if (window.renderNicknameGradientPicker) window.renderNicknameGradientPicker();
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
      no_coins: ['Недостаточно FCoins', '', '🪙'],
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
    if (data === 'ok') {
      await pullCloud();
      if (!on) {
        // Отключение администратором обнуляет срок полностью, чтобы повторное включение начиналось с 30 дней.
        premiumUntil = null;
        profile.premium = false;
        origSave();
        await pushCloud();
        tickPremium();
      }
    }
    return data;
  };

  /* ============================================================
     ДРУЗЬЯ + ПРОФИЛЬ ДРУГА + ЧАТ
     ============================================================ */
  let currentChatPeer = null;
  let chatChannel = null;

  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function fmtChatTime(ts) {
    const d = new Date(ts);
    return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  }

  const AV_BG = {
    'grad-1': 'linear-gradient(135deg,#55d6c2,#5da9ff)',
    'grad-2': 'linear-gradient(135deg,#a78bfa,#ff647c)',
    'grad-3': 'linear-gradient(135deg,#f4d35e,#ee964b)',
    'grad-4': 'linear-gradient(135deg,#70d68a,#43d9d0)',
    'grad-5': 'linear-gradient(135deg,#1a2d44,#2b4b6f)',
    'pat-1': 'radial-gradient(circle,#ffffff33 2px,transparent 2px) 0 0/12px 12px,linear-gradient(135deg,#071321,#1a2d44)',
    'pat-2': 'repeating-linear-gradient(45deg,#55d6c2,#55d6c2 6px,#5da9ff 6px,#5da9ff 12px)',
    'pat-3': 'radial-gradient(circle at 30% 30%,#a78bfa55,transparent 60%),radial-gradient(circle at 70% 70%,#ff647c55,transparent 60%),#071321'
  };
  const TITLE_TEXT = {
    legenda_ny: '🎄 Легенда Нового Года',
    premium: '👑 Премиум',
    vip: '💎 VIP',
    pro: '🔥 PRO'
  };

  function openFriendProfile(nick, avatar) {
    const modal = $('friendProfileModal');
    if (!modal) return;
    let profileLoaded = false;
    $('fpTitle').textContent = 'Профиль @' + nick;
    $('fpName').textContent = nick;
    $('fpAvatar').textContent = avatar || nick.charAt(0).toUpperCase();
    $('fpAvatar').className = 'profile-avatar avatar-frame-0';
    $('fpAvatar').style.background = 'linear-gradient(135deg, var(--accent), var(--accent2))';
    $('fpSubtitle').innerHTML = 'Профиль Flade Games';
    $('fpBanner').className = 'profile-banner banner-1';
    $('fpBanner').style.backgroundImage = '';
    $('fpGames').textContent = '—';
    $('fpRecords').textContent = '—';
    $('fpLevel').textContent = '—';
    $('fpRecordsList').innerHTML = '<div class="empty-records">Загрузка…</div>';

    sb.rpc('public_profile_info', { p_nick: nick }).then(({ data }) => {
      if (!data) return;
      profileLoaded = true;
      sb.rpc('public_is_developer', { p_nick: nick }).then(({ data: isDevP }) => {
        const nameBadges = (data.verified ? BADGE : '') + (isDevP ? DEV_BADGE : '');
        const suffix = nameBadges ? '<span class="name-badges" style="display:inline-flex;align-items:center;gap:7px;margin-left:7px;vertical-align:middle;white-space:nowrap">' + nameBadges + '</span>' : '';
        $('fpName').innerHTML = escapeHTML(nick) + suffix;
      }).catch(() => {});

      const fb = $('fpBanner');
      if (data.bannerImage) {
        fb.className = 'profile-banner custom';
        fb.style.backgroundImage = 'url(' + data.bannerImage + ')';
      } else {
        fb.className = 'profile-banner banner-' + (data.banner || 1);
        fb.style.backgroundImage = '';
      }

      const av = $('fpAvatar');
      const frame = Number.isFinite(data.frame) ? data.frame : 0;
      av.className = 'profile-avatar avatar-frame-' + frame;
      av.textContent = data.avatar || avatar || nick.charAt(0).toUpperCase();
      const bg = data.avatarBg || 'auto';
      av.style.background = AV_BG[bg] || 'linear-gradient(135deg, var(--accent), var(--accent2))';
      if (data.avatarPhoto) { av.innerHTML = ''; const im = document.createElement('img'); im.className = 'avphoto'; im.alt = ''; im.src = data.avatarPhoto; av.appendChild(im); av.style.background = 'none'; }
      if (!data.bannerImage) { fb.style.setProperty('--bink', BANNER_INK[data.banner || 1] || '#ffffff'); paintDecor(fb, data.bannerDecor); }
      const fst = $('fpStatus');
      if (fst) { if (data.status && data.status.text) { fst.textContent = data.status.text; fst.hidden = false; } else fst.hidden = true; }
      const fab = $('fpAbout');
      if (fab) {
        $('fpAboutTitle').textContent = TITLE_LABEL[data.title] || 'Без титула';
        $('fpAboutText').textContent = data.about || 'Описания пока нет';
        fab.hidden = false;
      }

      const sub = TITLE_TEXT[data.title];
      $('fpSubtitle').innerHTML = sub ? '<div class="profile-title">' + sub + '</div>' : 'Профиль Flade Games';

      const xp = Number(data.xp) || 0;
      $('fpLevel').textContent = Math.floor(xp / 350) + 1;
      $('fpGames').textContent = Number(data.gamesPlayed) || 0;
    });

    $('fpChatBtn').onclick = () => {
      modal.style.display = 'none';
      openChat(nick, avatar);
    };

    modal.style.display = 'flex';

    sb.from('scores').select('game,score,avatar,premium').eq('username', nick)
      .then(({ data }) => {
        if (!data || !data.length) {
          $('fpRecordsList').innerHTML = '<div class="empty-records">Рекордов пока нет</div>';
          $('fpRecords').textContent = 0;
          return;
        }
        const rec = data[0];
        if (!profileLoaded && rec.avatar) $('fpAvatar').textContent = rec.avatar;
        if (rec.premium && !profileLoaded) $('fpSubtitle').innerHTML = '<div class="profile-title">👑 Премиум</div>';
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

  let presenceTimer = null;
  function startPresence() {
    const ping = () => { try { sb.rpc('touch_presence'); } catch (e) {} };
    ping();
    if (presenceTimer) clearInterval(presenceTimer);
    presenceTimer = setInterval(ping, 60000);
  }
  async function setPeerStatus(nick) {
    const el = $('chatPeerStatus');
    try {
      const { data } = await sb.rpc('peer_last_seen', { p_nick: nick });
      if (!data) { el.textContent = 'не в сети'; return; }
      const online = Date.now() - Date.parse(data) < 3 * 60 * 1000;
      el.textContent = online ? 'в сети' : 'был(а) в сети ' + new Date(data).toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    } catch (e) { el.textContent = ''; }
  }

  async function openChat(nick, avatar) {
    const modal = $('chatModal');
    if (!modal) return;
    if (!user) { showToast('Войди в аккаунт', '', '🔑'); return; }

    currentChatPeer = nick;
    $('chatPeerName').textContent = nick;
    $('chatPeerAvatar').textContent = avatar || nick.charAt(0).toUpperCase();
    $('chatPeerStatus').textContent = '…';
    setPeerStatus(nick);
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

  (function bindChatUI() {
    if (window.__chatBound) return;
    window.__chatBound = true;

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
    };

    const btnBack = $('chatBack');
    if (btnBack) btnBack.onclick = () => {
      $('chatModal').style.display = 'none';
      if (chatChannel) { try { sb.removeChannel(chatChannel); } catch(e){} chatChannel = null; }
      currentChatPeer = null;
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
          '<span class="friend-chip" style="display:inline-flex;align-items:center;gap:4px;margin:2px 4px 2px 0;white-space:nowrap">' +
            '<span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:120px">' + r.nick + '</span>' +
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

  async function loadInvite() {
    const box = $('inviteBox'), codeEl = $('inviteCode'), btn = $('inviteCopy');
    if (!window.__inviteTimer) window.__inviteTimer = setInterval(loadInvite, 5 * 60 * 1000);
    if (!box || !codeEl || !btn) return;
    const { data: code, error } = await sb.rpc('get_invite_code');
    if (error || !code || code === 'no_auth') return;
    codeEl.textContent = code;
    box.hidden = false;
    btn.onclick = async () => {
      const text = 'Еще не играешь в Flade Games? Я играю и уже получил промокод на FCoins: https://fladegames.us.ci\n'
        + 'Мой промокод: ' + code + ' (введи его в разделе промокодов, получим оба по 300 FCoins)';
      try {
        await navigator.clipboard.writeText(text);
        showToast('Скопировано', 'Отправь другу', '📋');
      } catch (e) {
        showToast('Не скопировалось', 'Выдели код и скопируй вручную: ' + code, '⚠️');
      }
    };
  }

  /* ============================================================
     ИНИЦИАЛИЗАЦИЯ
     ============================================================ */
  (async function init() {
    const { data } = await sb.auth.getSession();
    if (data.session) {
      user = data.session.user;
      loadInvite();
      regDate = user.created_at ? new Date(user.created_at).toLocaleDateString('ru-RU') : '';
      const { data: prof } = await sb.from('profiles')
        .select('username,verified,developer').eq('id', user.id).maybeSingle();
      isVerified = !!(prof && prof.verified);
      isDev = !!(prof && prof.developer);
      ls.set('flade-dev', isDev ? '1' : '0');
      startPresence();
      ls.set('flade-verified', isVerified ? '1' : '0');
      account = (prof && prof.username)
        || (user.user_metadata && user.user_metadata.username)
        || ls.get('flade-account') || '';
      if (account) ls.set('flade-account', account);
      await pullCloud();
      const { data: active } = await sb.auth.getSession();
      if (active.session) saveAccountSession(active.session, account);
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

// Окошко «Верификация Kap Team» по нажатию на галочку
(function () {
  document.addEventListener('click', function (e) {
    var old = document.getElementById('vbPop');
    if (old) old.remove();
    var b = e.target && e.target.closest ? e.target.closest('.vbadge, .dbadge') : null;
    if (!b) return;
    e.stopPropagation();
    var r = b.getBoundingClientRect();
    var pop = document.createElement('div');
    pop.id = 'vbPop';
    pop.setAttribute('role', 'tooltip');
    pop.innerHTML = b.classList.contains('dbadge') ? 'Разработчик<br>Flade Games' : 'Верификация<br>Kap Team';
    pop.style.cssText =
      'position:fixed;z-index:9999;visibility:hidden;' +
      'padding:10px 16px;border-radius:16px;' +
      'background:#0b1a2e;border:1px solid #5da9ff;color:#eaf9ff;' +
      'font:600 14px/1.35 system-ui,sans-serif;text-align:center;' +
      'box-shadow:0 8px 24px rgba(0,0,0,.45);white-space:nowrap;cursor:default;';
    document.body.appendChild(pop);
    // над галочкой, слева от неё (как на наброске)
    var place = function () {
      var rr = b.getBoundingClientRect();
      pop.style.left = (rr.left - 8) + 'px';
      pop.style.top = (rr.top - pop.offsetHeight - 10) + 'px';
      pop.style.visibility = (rr.bottom < 0 || rr.top > innerHeight) ? 'hidden' : 'visible';
    };
    place();
    var follow = function () {
      if (!document.getElementById('vbPop')) { removeEventListener('scroll', follow, true); return; }
      place();
    };
    addEventListener('scroll', follow, true);
  }, true);
})();
