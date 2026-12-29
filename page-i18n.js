(function () {
  const translations = {
    '← Назад':'← Back','Шашки':'Checkers','Внимание':'Notice',
    'Онлайн-игра в понге работает только с VPN. Без VPN комната может не создаться.':'Pong online multiplayer may require a VPN. Without it, a room might not be created.',
    'Понятно':'Got it','Создать комнату':'Create room','КОД':'CODE','Войти':'Join',
    'Создайте комнату или введите код друга.':"Create a room or enter your friend's code.",
    'Код комнаты:':'Room code:','Код:':'Code:','Выйти':'Leave',
    'Ждём соперника...':'Waiting for an opponent...','Ждём соперника.':'Waiting for an opponent.',
    'Игра идёт':'Game in progress','Подключаемся...':'Connecting...',
    'Код из 4 букв.':'The code must contain 4 letters.',
    'Вы вышли из комнаты.':'You left the room.',
    'Вы выиграли!':'You won!','Соперник выиграл':'Your opponent won',
    'Полный экран':'Fullscreen','Полный экран недоступен':'Fullscreen is unavailable',
    'Продолжайте взятие':'Continue capturing',
    'Вы проиграли: нет ходов.':'You lost: no legal moves.',
    ' Нажмите на доску, чтобы начать заново.':' Tap the board to start a new game.',
    'Ваш ход':'Your turn','Ход соперника':"Opponent's turn",
    'Ход не сохранился, проверьте связь.':'Move was not saved. Check your connection.',
    'Не загрузилась библиотека Supabase. Проверьте интернет или VPN.':'Supabase library failed to load. Check your internet connection or VPN.',
    'Не удалось создать комнату. Попробуйте ещё раз.':'Could not create the room. Please try again.',
    'Комната не найдена. Проверьте код.':'Room not found. Check the code.',
    'Код из 4 букв.':'The code must contain 4 letters.',
    'Связь с сервером:':'Server connection:'
  };
  const textRecords = new WeakMap();
  const attrRecords = new WeakMap();
  function translateText(value) {
    const trimmed = value.trim();
    if (!trimmed) return value;
    let translated = translations[trimmed];
    if (!translated && trimmed.startsWith('Связь с сервером:')) translated = 'Server connection:' + trimmed.slice('Связь с сервером:'.length).replace(/\. Проверьте интернет\.$/, '. Check your internet connection.');
    if (!translated && trimmed.startsWith('Ждём соперника. Отправьте ему код:')) translated = 'Waiting for an opponent. Send them this code:' + trimmed.slice('Ждём соперника. Отправьте ему код:'.length);
    if (!translated && trimmed.startsWith('Ждём соперника. Код:')) translated = 'Waiting for an opponent. Code:' + trimmed.slice('Ждём соперника. Код:'.length);
    if (!translated && trimmed.startsWith('Вы выиграли!')) translated = 'You won!' + trimmed.slice('Вы выиграли!'.length).replace('Нажмите на доску, чтобы начать заново.', 'Tap the board to start a new game.');
    if (!translated && trimmed.startsWith('Вы проиграли: нет ходов.')) translated = 'You lost: no legal moves.' + trimmed.slice('Вы проиграли: нет ходов.'.length).replace('Нажмите на доску, чтобы начать заново.', 'Tap the board to start a new game.');
    if (!translated) return value;
    return value.replace(trimmed, translated);
  }
  function apply(root) {
    const english = localStorage.getItem('flade-lang') === 'en';
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.parentElement || /^(SCRIPT|STYLE|TEXTAREA)$/.test(node.parentElement.tagName)) continue;
      let rec = textRecords.get(node);
      if (!rec) { rec = { original: node.nodeValue, translated: null }; textRecords.set(node, rec); }
      else if (node.nodeValue !== rec.translated && node.nodeValue !== rec.original) rec.original = node.nodeValue;
      const next = english ? translateText(rec.original) : rec.original;
      if (node.nodeValue !== next) node.nodeValue = next;
      rec.translated = next;
    }
    root.querySelectorAll && root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el => {
      let rec = attrRecords.get(el);
      if (!rec) { rec = {}; attrRecords.set(el, rec); }
      ['placeholder','title','aria-label'].forEach(attr => {
        if (!el.hasAttribute(attr)) return;
        if (rec[attr] === undefined) rec[attr] = el.getAttribute(attr);
        const original = rec[attr];
        const next = english ? (translations[original.trim()] || original) : original;
        if (el.getAttribute(attr) !== next) el.setAttribute(attr, next);
      });
    });
  }
  try {
    document.documentElement.lang = localStorage.getItem('flade-lang') === 'en' ? 'en' : 'ru';
    apply(document.body);
    new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'childList') record.addedNodes.forEach(node => { if (node.nodeType === 1) apply(node); });
        else if (record.type === 'characterData') apply(record.target.parentElement || document.body);
      }
    }).observe(document.body,{childList:true,subtree:true,characterData:true});
  } catch (e) {}
})();
