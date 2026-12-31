const BANNER_DECOR = [
  {id:'star', name:'⭐ Звезда', svg:'<path d="M12 2.4l2.9 6 6.6 1-4.8 4.7 1.1 6.6-5.8-3.1-5.8 3.1 1.1-6.6-4.8-4.7 6.6-1z"/><path d="M12 6.1l1.7 3.5 3.9.6-2.8 2.7.7 3.9-3.5-1.9-3.5 1.9.7-3.9-2.8-2.7 3.9-.6z" fill="none" stroke="#000" stroke-width=".8" stroke-linejoin="round"/>'},
  {id:'moon', name:'🌙 Луна', svg:'<path d="M19.8 14.1A8.6 8.6 0 0 1 9.9 4.2 8.8 8.8 0 1 0 19.8 14.1z"/><path d="M15.9 3.2v2.1M14.8 4.25H17M20 7.3v1.5M19.25 8.05h1.5" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round"/>'},
  {id:'snow', name:'❄️ Снежинка', svg:'<path d="M12 2.2v19.6M3.5 7.1l17 9.8M3.5 16.9l17-9.8" fill="none" stroke="#000" stroke-width="2.1" stroke-linecap="round"/><path d="M8.8 5.2L12 8.1l3.2-2.9M8.8 18.8l3.2-2.9 3.2 2.9M3.8 11l4-.2-.9-3.8M20.2 13l-4 .2.9 3.8M8.2 17l-.4-4-3.6 1.4M15.8 7l.4 4 3.6-1.4" fill="none" stroke="#000" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:'bolt', name:'⚡ Молния', svg:'<path d="M13.7 1.8L4.2 13.3h6.2l-.9 8.9 10.3-13h-6.5z"/><path d="M13.3 5.8l-5 6.1h4.4l-.5 4.8 4.5-6h-4.3z" fill="none" stroke="#000" stroke-width="1" stroke-linejoin="round"/>'},
  {id:'flame', name:'🔥 Огонь', svg:'<path d="M12.4 2.1c.7 4.2 5.8 6.2 5.8 11.6a6.2 6.2 0 0 1-12.4 0c0-2.7 1.2-4.6 3.2-7.1.1 2.5 1.1 3.4 2 3.7 1.2-2.1 1.6-4.8 1.4-8.2z"/><path d="M12.4 12.1c.4 1.7 2.1 2.5 2.1 4.4a2.6 2.6 0 0 1-5.2 0c0-1.1.6-2 1.5-3.1.2 1 .6 1.3 1 1.5.5-.8.7-1.6.6-2.8z" fill="none" stroke="#000" stroke-width="1.1" stroke-linejoin="round"/>'},
  {id:'gift', name:'🎁 Подарок', svg:'<path d="M3 9h18v3H3zM4.2 12h15.6v9H4.2z"/><path d="M10.8 9h2.4v12h-2.4z"/><path d="M12 8.8C8.1 9 6.2 7.9 6.2 5.9c0-1.3 1-2.2 2.2-2.2 1.8 0 3.1 2.2 3.6 5.1zM12 8.8c3.9.2 5.8-.9 5.8-2.9 0-1.3-1-2.2-2.2-2.2-1.8 0-3.1 2.2-3.6 5.1z" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 14.3h5M13.5 14.3h5M5.5 17h5M13.5 17h5" fill="none" stroke="#000" stroke-width=".8" stroke-linecap="round" opacity=".8"/>'},
  {id:'tree', name:'🎄 Ёлка', svg:'<path d="M12 2.2l4.2 5.2h-2l5.1 6.1h-3l4 5H3.7l4-5h-3l5.1-6.1h-2z"/><path d="M10.5 18.5h3v3h-3z"/><path d="M12 4.2v1.4M8.1 12.1h1.5M14.4 12.1h1.5M6.6 16h2M15.4 16h2" fill="none" stroke="#000" stroke-width="1.1" stroke-linecap="round"/><circle cx="12" cy="8.8" r="1" fill="#000"/>'},
  {id:'gem', name:'💎 Кристалл', svg:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M6 3l2.2 6L12 21 9.8 9 6 3zM18 3l-2.2 6L12 21l2.2-12L18 3zM2 9h20M9.8 9h4.4" fill="none" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/>'},
  {id:'heart', name:'❤️ Сердце', svg:'<path d="M12 21s-8.2-5.1-8.2-11a4.7 4.7 0 0 1 8.2-3.1A4.7 4.7 0 0 1 20.2 10C20.2 15.9 12 21 12 21z"/><path d="M6.4 10.1c.1-1.6 1.2-2.6 2.5-2.6M14.1 6.8c1.8-.3 3.5 1 3.7 2.8" fill="none" stroke="#000" stroke-width="1.3" stroke-linecap="round"/>'},
  {id:'crown', name:'👑 Корона', svg:'<path d="M3 18.5L1.8 7l5.1 4 5.1-7.1 5.1 7.1 5.1-4-1.2 11.5z"/><path d="M4.5 15.6h15M6.9 11l1.3 3.2M12 7l0 7.2M17.1 11l-1.3 3.2M4.1 20.5h15.8" fill="none" stroke="#000" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1.8" cy="6.1" r="1.4"/><circle cx="12" cy="2.8" r="1.4"/><circle cx="22.2" cy="6.1" r="1.4"/>'}
];
const BANNER_INK = {1:'#03343f',2:'#3b0764',3:'#5c3300',4:'#052e16',5:'#422006',6:'#0a1a3f',7:'#450a0a',8:'#9ca3af',9:'#d8c3a5'};
const BANNER_COUNT = 9;
const $ = id => document.getElementById(id);
let activeGame = null;
let cleanupGame = null;

/* ============================================================
   VERSION
   ============================================================ */
const APP_VERSION = '5.0.0';

/* ============================================================
   HAPTIC
   ============================================================ */
const Haptic = {
    light: () => { try { if (navigator.vibrate) navigator.vibrate(40); } catch(e){} },
    medium: () => { try { if (navigator.vibrate) navigator.vibrate(80); } catch(e){} },
    heavy: () => { try { if (navigator.vibrate) navigator.vibrate([100, 50, 100]); } catch(e){} }
};

/* ============================================================
   SOUND
   ============================================================ */
let volumeLevel = 1;
try { const v = parseFloat(localStorage.getItem('flade-volume')); if (Number.isFinite(v)) volumeLevel = Math.max(0, Math.min(1, v)); } catch(e){}

const Sound = (() => {
    let ctx = null, enabled = true;
    function ensure() {
        if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ ctx = null; } }
        if (ctx && ctx.state === 'suspended') ctx.resume();
        return ctx;
    }
    function beep(freq=440, duration=.08, type='sine', baseVolume=.08) {
        if (!enabled || volumeLevel <= 0) return;
        const ac = ensure(); if (!ac) return;
        const osc = ac.createOscillator(), gain = ac.createGain();
        osc.type = type; osc.frequency.value = freq;
        const v = baseVolume * volumeLevel;
        gain.gain.setValueAtTime(v, ac.currentTime);
        gain.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + duration);
        osc.connect(gain).connect(ac.destination);
        osc.start(); osc.stop(ac.currentTime + duration);
    }
    function chord(freqs=[440,554,659], duration=.18, volume=.07) {
        if (!enabled || volumeLevel <= 0) return;
        freqs.forEach((f,i) => setTimeout(() => beep(f,duration,'triangle',volume), i*30));
    }
    return {
        enable(){ enabled = true; ensure(); },
        disable(){ enabled = false; },
        toggle(){ enabled = !enabled; if (enabled) ensure(); return enabled; },
        eat(){ beep(880,.06,'square',.06); },
        intro(){ [[659.3,0],[523.3,.5],[659.3,1],[784,1.5]].forEach(([f,d]) => setTimeout(() => beep(f,.4,'triangle',.07), d*1000)); },
        move(){ beep(300,.04,'sine',.04); },
        flip(){ beep(520,.05,'triangle',.05); },
        match(){ chord([660,880],.12,.07); },
        flap(){ beep(660,.05,'square',.05); },
        score(){ beep(990,.07,'sine',.06); },
        line(){ chord([523,659,784],.14,.07); },
        gameover(){ beep(180,.35,'sawtooth',.08); },
        click(){ beep(440,.04,'sine',.05); },
        spring(){ beep(1200,.12,'triangle',.08); },
        propeller(){ chord([784,1046,1318],.22,.07); },
        bounce(){ beep(600,.05,'square',.06); },
        brick(){ beep(1000,.04,'triangle',.05); },
        rec(){ chord([784,988,1318],.22,.09); },
        card(){ beep(560,.04,'triangle',.05); },
        chip(){ beep(760,.06,'square',.05); },
        win(){ chord([523,659,784,1046],.25,.09); }
    };
})();

function toggleSound() {
    const on = Sound.toggle();
    const btn = $('soundBtn');
    if (btn) { btn.textContent = on ? '🔊' : '🔇'; btn.classList.toggle('active', on); }
    try { localStorage.setItem('flade-sound', on ? '1' : '0'); } catch(e){}
    Haptic.light();
}
try {
    if (localStorage.getItem('flade-sound') === '0') {
        Sound.disable();
        const b = $('soundBtn'); if (b) { b.textContent = '🔇'; b.classList.remove('active'); }
    } else {
        const b = $('soundBtn'); if (b) b.classList.add('active');
    }
} catch(e){}

/* ============================================================
   RIPPLE
   ============================================================ */
// Ripple отключён в polish-glass.css; не создаём скрытые DOM-элементы на каждом нажатии.

/* ============================================================
   CONFETTI
   ============================================================ */
function spawnConfetti() {
    if (profile && profile.perfMode) return;
    const container = $('confetti-container'); if (!container) return;
    const colors = ['#55d6c2', '#5da9ff', '#f4d35e', '#ff647c', '#70d68a', '#b58cff'];
    for (let i = 0; i < 40; i++) {
        const conf = document.createElement('div');
        conf.style.position = 'absolute';
        conf.style.width = (Math.random() * 8 + 4) + 'px';
        conf.style.height = (Math.random() * 8 + 4) + 'px';
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        conf.style.left = (Math.random() * 100) + 'vw';
        conf.style.top = '-10px';
        conf.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        conf.style.opacity = '0.9';
        const duration = Math.random() * 2 + 2;
        const delay = Math.random() * 0.5;
        conf.animate([
            { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
            { transform: `translateY(100vh) rotate(${Math.random()*720}deg)`, opacity: 0 }
        ], { duration: duration * 1000, delay: delay * 1000, easing: 'cubic-bezier(.37,0,.63,1)' }).onfinish = () => conf.remove();
        container.appendChild(conf);
    }
    Haptic.heavy();
}

/* ============================================================
   I18N
   ============================================================ */
const I18N = {
    ru: {
        heroTitle1:'Играй.', heroTitle2:'Побеждай.', heroSub:'',
        premiumTitle:'Flade Premium', premiumBack:'← Назад', premiumShopLink:'👑 Flade Premium', premiumPageDescription:'Открой дополнительные возможности Flade Games с Premium.',
        premiumStatusTitle:'Текущий статус', premiumActive:'⭐ Премиум активен', premiumInactive:'⭐ Премиум не активен',
        premiumRemaining:'Осталось: ', premiumDaysShort:'д', premiumNoExpiry:'Дата окончания не указана', premiumExpired:'Срок действия истёк',
        premiumActivateHint:'Выбери тариф ниже, чтобы активировать Premium.', premiumBenefitsTitle:'Возможности Flade Premium',
        premiumBenefitAvatarsTitle:'10 эмодзи для аватара', premiumBenefitAvatars:'Можно выбрать: 🦉 🦋 🐉 🦅 🐺 👑 💠 🌌 🎩 🧿.',
        premiumBenefitLeaderboardTitle:'Значок в таблице рекордов', premiumBenefitLeaderboard:'Золотая звёздочка рядом с ником.',
        premiumBenefitFrameTitle:'Радужная рамка', premiumBenefitFrame:'Доступ к радужной рамке профиля без отдельной покупки.',
        premiumBenefitTitleTitle:'Титул Premium', premiumBenefitTitle:'Эксклюзивный титул «Премиум» под ником.',
        premiumBenefitNicknameTitle:'Градиент никнейма', premiumBenefitNickname:'Шесть цветовых градиентов для оформления ника.',
        premiumPlansTitle:'Выбери срок Premium', premiumPlanDay:'На день', premiumPlanDayDuration:'1 день', premiumPlanWeek:'На неделю', premiumPlanWeekDuration:'7 дней',
        premiumPlanThreeWeeks:'На 3 недели', premiumPlanThreeWeeksDuration:'21 день', premiumPlanMonth:'На месяц',
        premiumPlanMonthDuration:'30 дней', premiumBuy:'Активировать', premiumFootnote:'Для покупки войди в аккаунт. Оплата списывается в FCoins.',
        catArcade:'Аркады', catPuzzle:'Головоломки', catClassic:'Классика', catCards:'Карточные',
        gamesCount:n=>`${n} ${n===1?'игра':(n<5?'игры':'игр')}`,
        play:'Играть', buy:'Купить', locked:'Закрыто', back:'← Назад', backToCategories:'← Категории', newGame:'Новая игра', restart:'Начать заново', score:'Счёт', record:'Рекорд',
        pause:'Пауза', resume:'Продолжить', gameOver:'Игра окончена', profile:'Профиль игрока', save:'Сохранить', nickname:'Новый никнейм', volume:'Громкость',
        copyBtn:'📋 Скопировать профиль', pasteBtn:'📥 Вставить из буфера', resetBtn:'🗑️ Сбросить профиль', resetDone:'Профиль сброшен',
        copyDone:'Профиль скопирован', copyErr:'Не удалось скопировать', importDone:'Профиль загружен', importErr:'Не удалось прочитать JSON',
        pasteEmpty:'Буфер пуст', pasteManual:'Вставь JSON в поле ниже', gamesPlayed:'Запусков игр', recordsCount:'Личных рекордов',
        myRecords:'Мои рекорды', noRecords:'Пока нет рекордов.', moves:'ходов', wins:'побед', aboutTitle:'About Flade Games', close:'Закрыть', newRecord:'Новый рекорд!',
        aboutPlaceholder:'Расскажи о себе', aboutRemaining:'осталось', accountSavedTitle:'Сохранённые аккаунты', accountSavedCount:'{count}/{max} сохранено', accountCurrent:'Текущий', accountSwitch:'Переключить', accountAdd:'Добавить аккаунт', accountLimit:'Достигнут лимит аккаунтов', accountSwitchError:'Не удалось переключить аккаунт', accountAddHint:'Сначала сохраним текущий аккаунт, затем откроем вход.', accountRemove:'Удалить из списка',
        fold:'Фолд', call:'Колл', raise:'Рейз', check:'Чек', allin:'Олл-ин', pot:'Банк', hand:'Комбинация', trump:'Козырь', deck:'Колода', take:'Взять', done:'Бито', splitPot:'Банк разделён',
        shareTitle:'Поделиться', shareCopied:'Результат скопирован!', shareText:(game,score)=>`Я набрал ${score} в ${game} в Flade Games! Попробуй побить рекорд 🎮`,
        onbSkip:'Пропустить', onbNext:'Далее', onbDone:'Погнали!',
        gameNames:{snake:'Neon Snake','2048':'2048',memory:'Memory Match',dodge:'Orbit Dodge',flappy:'Flappy Bird',tetris:'Tetris',doodle:'Doodle Jump',ttt:'Крестики-нолики',pong:'Пинг понг',breakout:'Arkanoid',puzzle15:'Пятнашки',poker:'Покер',durak:'Дурак',koz:'Козёл',blackjack:'Блэкджек',wordle:'Вордли',checkers:'Шашки'}
    },
    en: {
        heroTitle1:'Play.', heroTitle2:'Win.', heroSub:'Pick a category and start playing.',
        premiumTitle:'Flade Premium', premiumBack:'← Back', premiumShopLink:'👑 Flade Premium', premiumPageDescription:'Unlock more Flade Games features with Premium.',
        premiumStatusTitle:'Current status', premiumActive:'⭐ Premium active', premiumInactive:'⭐ Premium inactive',
        premiumRemaining:'Time left: ', premiumDaysShort:'d', premiumNoExpiry:'Expiration date is unavailable', premiumExpired:'Premium has expired',
        premiumActivateHint:'Choose a plan below to activate Premium.', premiumBenefitsTitle:'Flade Premium features',
        premiumBenefitAvatarsTitle:'10 avatar emojis', premiumBenefitAvatars:'Choose from: 🦉 🦋 🐉 🦅 🐺 👑 💠 🌌 🎩 🧿.',
        premiumBenefitLeaderboardTitle:'Leaderboard badge', premiumBenefitLeaderboard:'A gold star appears next to your nickname.',
        premiumBenefitFrameTitle:'Rainbow frame', premiumBenefitFrame:'Access to the profile rainbow frame at no extra cost.',
        premiumBenefitTitleTitle:'Premium title', premiumBenefitTitle:'An exclusive “Premium” title displayed under your nickname.',
        premiumBenefitNicknameTitle:'Nickname gradients', premiumBenefitNickname:'Choose from six color gradients for your nickname.',
        premiumPlansTitle:'Choose your Premium duration', premiumPlanDay:'1 day', premiumPlanDayDuration:'1 day', premiumPlanWeek:'1 week', premiumPlanWeekDuration:'7 days',
        premiumPlanThreeWeeks:'3 weeks', premiumPlanThreeWeeksDuration:'21 days', premiumPlanMonth:'1 month',
        premiumPlanMonthDuration:'30 days', premiumBuy:'Activate', premiumFootnote:'Sign in to purchase. Payment is charged in FCoins.',
        catArcade:'Arcade', catPuzzle:'Puzzles', catClassic:'Classic', catCards:'Cards',
        gamesCount:n=>`${n} ${n===1?'game':'games'}`,
        play:'Play', buy:'Buy', locked:'Locked', back:'← Back', backToCategories:'← Categories', newGame:'New game', restart:'Restart', score:'Score', record:'Best',
        pause:'Pause', resume:'Resume', gameOver:'Game over', profile:'Player profile', save:'Save', nickname:'New nickname', volume:'Volume',
        copyBtn:'📋 Copy profile', pasteBtn:'📥 Paste', resetBtn:'🗑️ Reset profile', resetDone:'Profile reset',
        copyDone:'Profile copied', copyErr:'Copy failed', importDone:'Profile loaded', importErr:'Could not parse JSON',
        pasteEmpty:'Clipboard is empty', pasteManual:'Paste JSON below', gamesPlayed:'Games launched', recordsCount:'Records',
        myRecords:'My records', noRecords:'No records yet.', moves:'moves', wins:'wins', aboutTitle:'About Flade Games', close:'Close', newRecord:'New record!',
        aboutPlaceholder:'Tell us about yourself', aboutRemaining:'left', accountSavedTitle:'Saved accounts', accountSavedCount:'{count}/{max} saved', accountCurrent:'Current', accountSwitch:'Switch', accountAdd:'Add account', accountLimit:'Account limit reached', accountSwitchError:'Could not switch account', accountAddHint:'Your current account will be saved before opening sign-in.', accountRemove:'Remove from list',
        fold:'Fold', call:'Call', raise:'Raise', check:'Check', allin:'All-in', pot:'Pot', hand:'Hand', trump:'Trump', deck:'Deck', take:'Take', done:'Done', splitPot:'Split pot',
        shareTitle:'Share', shareCopied:'Result copied!', shareText:(game,score)=>`I scored ${score} in ${game} on Flade Games! Try to beat it 🎮`,
        onbSkip:'Skip', onbNext:'Next', onbDone:'Let\'s go!',
        gameNames:{snake:'Neon Snake','2048':'2048',memory:'Memory Match',dodge:'Orbit Dodge',flappy:'Flappy Bird',tetris:'Tetris',doodle:'Doodle Jump',ttt:'Tic-tac-toe',pong:'Pong',breakout:'Arkanoid',puzzle15:'15 Puzzle',poker:'Poker',durak:'Durak',koz:'Kozel',blackjack:'Blackjack',wordle:'Wordle',checkers:'Checkers'}
    }
};
let currentLang = 'ru';
try { const l = localStorage.getItem('flade-lang'); if (l === 'en' || l === 'ru') currentLang = l; } catch(e){}
const t = k => I18N[currentLang][k] || k;

/* ============================================================
   PROMO CODES
   ============================================================ */
const PROMO_CODES = {
    'NEWVER': { type: 'coins', value: 200, desc: '200 FCoins' }
};

/* ============================================================
   PROFILE
   ============================================================ */
const PROFILE_KEY = 'flade-profile-v350';
const GLASS_DEFAULT = { alpha: 8, blur: 8, hi: 28 };
function normalizeGlassConfig(value) {
    const source = value && typeof value === 'object' ? value : {};
    const read = (key, min, max, fallback) => {
        const n = Number(source[key]);
        return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
    };
    return {
        alpha: read('alpha', 0, 40, GLASS_DEFAULT.alpha),
        blur: read('blur', 0, 16, GLASS_DEFAULT.blur),
        hi: read('hi', 0, 50, GLASS_DEFAULT.hi)
    };
}
const defaultProfile = {
    nickname:'Игрок', nicknameGradient:'', gamesPlayed:0, records:{}, settings:{ smartAI:false, snow:true }, streak:{ count:0, lastDate:null },
    avatar:'', frame:0, title:'', avatarBg:'auto', gotNY2027:false, onboarded:false, achievements:{},
    coins:0, premium:false, unlockedGames:[], adminPass:null, unlockedThemes: [], unlockedSkins: [], skins: {}, coinLog: [],
    unlockedTitles: [], banner: 1, bannerImage: '', bannerUnlocked: false, bannerDecor: [], unlockedDecor: [], unlockedBanners: [], framesOwned: [], frame12Owned: false, about: '', status: null, avatarPhoto: '',
    xp: 0, usedPromos: [], glass: false, glassCfg: { ...GLASS_DEFAULT }, perfMode: false
};
let profile = loadProfile();

function loadProfile() {
    try {
        const s = JSON.parse(localStorage.getItem(PROFILE_KEY) || localStorage.getItem('flade-profile-v340'));
        if (s && typeof s === 'object') return {
            nickname: typeof s.nickname === 'string' && s.nickname.trim() ? s.nickname : 'Игрок',
            nicknameGradient: typeof s.nicknameGradient === 'string' ? s.nicknameGradient : '',
            gamesPlayed: Number.isFinite(s.gamesPlayed) ? s.gamesPlayed : 0,
            records: s.records && typeof s.records === 'object' ? s.records : {},
            settings: s.settings && typeof s.settings === 'object' ? s.settings : { smartAI:false, snow:true },
            streak: s.streak && typeof s.streak === 'object' ? s.streak : { count:0, lastDate:null },
            avatar: typeof s.avatar === 'string' ? s.avatar : '',
            frame: Number.isFinite(s.frame) ? s.frame : 0,
            title: typeof s.title === 'string' ? s.title : '',
            avatarBg: typeof s.avatarBg === 'string' ? s.avatarBg : 'auto',
            gotNY2027: !!s.gotNY2027,
            onboarded: !!s.onboarded,
            achievements: s.achievements && typeof s.achievements === 'object' ? s.achievements : {},
            coins: Number.isFinite(s.coins) ? s.coins : 0,
            premium: !!s.premium,
            unlockedGames: Array.isArray(s.unlockedGames) ? s.unlockedGames : [],
            unlockedThemes: Array.isArray(s.unlockedThemes) ? s.unlockedThemes : [],
            unlockedSkins: Array.isArray(s.unlockedSkins) ? s.unlockedSkins : [],
            skins: (s.skins && typeof s.skins === 'object') ? s.skins : {},
            coinLog: Array.isArray(s.coinLog) ? s.coinLog : [],
            unlockedTitles: Array.isArray(s.unlockedTitles) ? s.unlockedTitles : [],
            banner: Number.isFinite(s.banner) ? s.banner : 1,
            bannerDecor: Array.isArray(s.bannerDecor) ? s.bannerDecor.filter(x => typeof x === 'string').slice(0, 3) : [],
            about: typeof s.about === 'string' ? s.about : '',
            status: s.status && typeof s.status === 'object' ? s.status : null,
            avatarPhoto: typeof s.avatarPhoto === 'string' ? s.avatarPhoto : '',
            bannerImage: typeof s.bannerImage === 'string' ? s.bannerImage : '',
            bannerUnlocked: !!s.bannerUnlocked,
            xp: Number.isFinite(s.xp) ? s.xp : 0,
            usedPromos: Array.isArray(s.usedPromos) ? s.usedPromos : [],
            glass: !!s.glass,
            glassCfg: normalizeGlassConfig(s.glassCfg),
            perfMode: !!s.perfMode,
            adminPass: typeof s.adminPass === 'string' ? s.adminPass : null
        };
    } catch(e){}
    return JSON.parse(JSON.stringify(defaultProfile));
}

function getAboutLimit() { return profile && profile.premium ? 115 : 70; }
const ABOUT_EMOJI_RE = (() => {
    try { return new RegExp('[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3]', 'u'); }
    catch(e) { return /[\\u2600-\\u27BF\\uD83C-\\uDBFF]/; }
})();
function aboutGraphemes(value) {
    const str = String(value || '');
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(str), x => x.segment);
    }
    return Array.from(str);
}
function getAboutLength(value) {
    return aboutGraphemes(value).reduce((sum, part) => sum + (ABOUT_EMOJI_RE.test(part) ? 2 : 1), 0);
}
function limitAboutText(value, limit) {
    let result = '', used = 0;
    for (const part of aboutGraphemes(value)) {
        const cost = ABOUT_EMOJI_RE.test(part) ? 2 : 1;
        if (used + cost > limit) break;
        result += part;
        used += cost;
    }
    return result;
}

function ownsBannerPreset(id) {
    return Number(id) === 9 ? (profile.unlockedBanners || []).includes(9) : !!profile.bannerUnlocked;
}
function normalizeProfile() {
    if (!profile || typeof profile !== 'object') profile = JSON.parse(JSON.stringify(defaultProfile));
    if (typeof profile.nickname !== 'string' || !profile.nickname.trim()) profile.nickname = 'Игрок';
    if (!['aurora','sunset','galaxy','emerald','solar','crimson'].includes(profile.nicknameGradient)) profile.nicknameGradient = '';
    if (!Number.isFinite(profile.gamesPlayed)) profile.gamesPlayed = 0;
    if (!profile.records || typeof profile.records !== 'object') profile.records = {};
    if (!profile.settings || typeof profile.settings !== 'object') profile.settings = { smartAI:false, snow:true };
    if (typeof profile.settings.snow !== 'boolean') profile.settings.snow = true;
    if (!profile.streak || typeof profile.streak !== 'object') profile.streak = { count:0, lastDate:null };
    if (typeof profile.avatar !== 'string') profile.avatar = '';
    if (!Number.isFinite(profile.frame)) profile.frame = 0;
    if (typeof profile.title !== 'string') profile.title = '';
    if (typeof profile.avatarBg !== 'string' || !/^(auto|grad-[1-5]|pat-[1-3])$/.test(profile.avatarBg)) profile.avatarBg = 'auto';
    if (typeof profile.gotNY2027 !== 'boolean') profile.gotNY2027 = false;
    if (typeof profile.onboarded !== 'boolean') profile.onboarded = false;
    if (!profile.achievements || typeof profile.achievements !== 'object') profile.achievements = {};
    if (!Number.isFinite(profile.coins)) profile.coins = 0;
    if (typeof profile.premium !== 'boolean') profile.premium = false;
    if (!Array.isArray(profile.unlockedGames)) profile.unlockedGames = [];
    if (typeof profile.adminPass !== 'string') profile.adminPass = null;
    if (!Array.isArray(profile.unlockedThemes)) profile.unlockedThemes = [];
    if (!Array.isArray(profile.unlockedSkins)) profile.unlockedSkins = [];
    if (!profile.skins || typeof profile.skins !== 'object') profile.skins = {};
    if (!Array.isArray(profile.coinLog)) profile.coinLog = [];
    if (!Array.isArray(profile.unlockedTitles)) profile.unlockedTitles = [];
    if (!Number.isFinite(profile.banner) || profile.banner < 1 || profile.banner > BANNER_COUNT) profile.banner = 1;
    if (!Array.isArray(profile.bannerDecor)) profile.bannerDecor = [];
    if (!Array.isArray(profile.unlockedDecor)) profile.unlockedDecor = [];
    if (!Array.isArray(profile.unlockedBanners)) profile.unlockedBanners = [];
    if (!Array.isArray(profile.framesOwned)) profile.framesOwned = [];
    profile.bannerDecor = profile.bannerDecor.filter(x => BANNER_DECOR.some(d => d.id === x)).slice(0, 3);
    if (typeof profile.about !== 'string') profile.about = ''; profile.about = limitAboutText(profile.about, getAboutLimit());
    if (!profile.status || typeof profile.status.text !== 'string' || !Number.isFinite(profile.status.at)) profile.status = null;
    if (typeof profile.avatarPhoto !== 'string') profile.avatarPhoto = '';
    if (typeof profile.bannerImage !== 'string') profile.bannerImage = '';
    if (typeof profile.bannerUnlocked !== 'boolean') profile.bannerUnlocked = false;
    // Убираем Premium-кастомизацию сразу после окончания подписки.
    if (!profile.premium) {
        if (['🦉','🦋','🐉','🦅','🐺','👑','💠','🌌','🎩','🧿'].includes(profile.avatar)) profile.avatar = '';
        profile.nicknameGradient = '';
        if (profile.frame === 12 && !profile.frame12Owned) profile.frame = 0;
        if (profile.title === 'premium') profile.title = '';
    }
    // Баннер и декор нельзя показывать без покупки; баннер №9 покупается отдельно.
    if (!ownsBannerPreset(profile.banner)) {
        profile.banner = 0;
        profile.bannerImage = '';
        profile.bannerDecor = [];
    }
    if (!Number.isFinite(profile.xp) || profile.xp < 0) profile.xp = 0;
    if (!Array.isArray(profile.usedPromos)) profile.usedPromos = [];
    if (typeof profile.glass !== 'boolean') profile.glass = false;
    profile.glassCfg = normalizeGlassConfig(profile.glassCfg);
}

/* ============================================================
   XP / LEVELS
   ============================================================ */
function getLevel() { return Math.floor(profile.xp / 350) + 1; }
function getXpInLevel() { return profile.xp % 350; }
function addXp(amount) {
    normalizeProfile();
    const beforeLevel = getLevel();
    profile.xp = Math.max(0, (profile.xp || 0) + Math.floor(Number(amount) || 0));
    const afterLevel = getLevel();
    if (afterLevel > beforeLevel) {
        showToast('Новый уровень!', `Ур. ${afterLevel}`, '⭐');
        Sound.win(); spawnConfetti(); Haptic.heavy();
        addCoins(100 * (afterLevel - beforeLevel));
    }
    saveProfile();
}

function checkStreak() {
    normalizeProfile();
    const today = new Date().toISOString().slice(0,10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0,10);
    if (profile.streak.lastDate === today) return;
    if (profile.streak.lastDate === yesterday) profile.streak.count++;
    else profile.streak.count = 1;
    profile.streak.lastDate = today;
    saveProfile();
}

// Награды: обычные дни 50–150, 7 дней 250, 14 дней 400, 21+ (каждые 7) 500, праздники 500
const DAILY_HOLIDAYS = {
    '01-01': 'Новый год', '02-23': 'День защитника Отечества', '03-08': '8 марта',
    '05-09': 'День Победы', '06-12': 'День России', '12-31': 'Канун Нового года'
};
const MONTHS_RU = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
function mskToday() { return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Moscow' }); }
function dailyReward(dateStr) {
    const d = parseInt(dateStr.slice(8), 10), md = dateStr.slice(5);
    if (DAILY_HOLIDAYS[md]) return { coins: 500, prem: 3, label: DAILY_HOLIDAYS[md], holiday: true };
    const big = { 7: 250, 14: 400, 21: 500, 28: 500 };
    if (big[d]) return { coins: big[d], prem: 3, label: d + ' число — важная дата', holiday: false };
    return { coins: 50 + ((d - 1) % 6) * 25, prem: 0, label: d + ' число', holiday: false };
}
async function claimDaily() {
    const { data, error } = await sb.rpc('claim_daily');
    if (error) { showToast('Не получилось', /no_auth/.test(error.message) ? 'Войди в аккаунт' : 'Попробуй позже', '⚠️'); return; }
    if (!data || !data.ok) { showToast('Уже получено', 'Приходи завтра', '🎁'); openDaily(); return; }
    logCoins(data.coins, 'Ежедневная награда');
    showToast('Награда получена', '+' + data.coins + ' FCoins' + (data.premium_days ? ' и премиум на ' + data.premium_days + ' дн.' : ''), '🎁');
    if (typeof Sound !== 'undefined' && Sound.win) Sound.win();
    if (typeof spawnConfetti === 'function') spawnConfetti();
    if (window.pullCloud) await window.pullCloud();
    openDaily();
}
function dailyTileTap(ds, state) {
    const r = dailyReward(ds), day = ds.slice(8).replace(/^0/, '');
    if (state === 'got') showToast('Уже получено', day + ' число', '✅');
    else if (state === 'today') claimDaily();
    else if (state === 'missed') showToast('Пропущено', 'Награду за ' + day + ' число уже не забрать', '✖');
    else showToast('Ещё закрыто', 'Откроется ' + day + ' числа: ' + r.coins + ' FCoins' + (r.prem ? ' и премиум' : ''), '🔒');
}
async function openDaily() {
    normalizeProfile();
    const today = mskToday();
    const y = parseInt(today.slice(0, 4), 10), m = parseInt(today.slice(5, 7), 10);
    const days = new Date(y, m, 0).getDate();
    const offset = (new Date(y, m - 1, 1).getDay() + 6) % 7;
    const { data: hist } = await sb.rpc('daily_history');
    const claimed = new Set(Array.isArray(hist) ? hist : []);
    let cells = '';
    for (let i = 0; i < offset; i++) cells += '<div></div>';
    for (let d = 1; d <= days; d++) {
        const ds = y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
        const r = dailyReward(ds);
        let state, icon;
        if (claimed.has(ds)) { state = 'got'; icon = '✅'; }
        else if (ds === today) { state = 'today'; icon = '🎁'; }
        else if (ds < today) { state = 'missed'; icon = '✖'; }
        else { state = 'locked'; icon = '🔒'; }
        cells += '<button type="button" class="dtile dtile-' + state + (r.holiday ? ' dtile-holiday' : '') + '" data-date="' + ds + '" data-state="' + state + '">'
            + '<span class="dnum">' + d + '</span>'
            + '<span class="dcoins">+' + r.coins + '</span>'
            + '<span class="dprem">' + (r.prem ? '⭐' : '') + '</span>'
            + '<span class="dicon">' + icon + '</span></button>';
    }
    $('dailyMonth').textContent = MONTHS_RU[m - 1] + ' ' + y;
    $('dailyStreak').textContent = profile.streak.count || 0;
    $('dailyGrid').innerHTML = cells;
    $('dailyGrid').querySelectorAll('.dtile').forEach(b => b.onclick = () => dailyTileTap(b.dataset.date, b.dataset.state));
    const tr = dailyReward(today);
    $('dailyToday').textContent = 'Сегодня: +' + tr.coins + ' FCoins' + (tr.prem ? ' и премиум на 3 дня' : '') + ' · ' + tr.label;
    $('dailyClaim').disabled = claimed.has(today);
    $('dailyClaim').textContent = claimed.has(today) ? 'Получено сегодня' : 'Забрать награду';
    $('dailyModal').hidden = false;
}

function saveProfile() {
    normalizeProfile();
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); } catch(e){}
    updateProfileButton();
    updateCoinBadge();
    if (typeof updateNyStreak === 'function') updateNyStreak();
}

/* ============================================================
   COINS
   ============================================================ */
function getCoins() { normalizeProfile(); return profile.coins || 0; }
function addCoins(amount, reason = 'Игра') {
    normalizeProfile();
    const delta = Math.floor(Number(amount) || 0);
    profile.coins = Math.max(0, (profile.coins || 0) + delta);
    logCoins(delta, reason);
    saveProfile();
}
// Запись в журнал FCoins (баланс не меняет: им управляет сервер там, где он начисляет)
function logCoins(amount, reason) {
    normalizeProfile();
    const a = Math.floor(Number(amount) || 0);
    if (!a) return;
    profile.coinLog = profile.coinLog || [];
    profile.coinLog.push({ t: Date.now(), a, r: String(reason || 'Игра') });
    if (profile.coinLog.length > 500) profile.coinLog = profile.coinLog.slice(-500);
}
function updateCoinBadge() {
    const el = $('coinValue'); if (el) el.textContent = getCoins();
    const sp = $('shopCoins'); if (sp) sp.textContent = getCoins();
    const cp = $('coinsInProfile'); if (cp) cp.textContent = getCoins();
}

/* ============================================================
   PROFILE UI
   ============================================================ */
function updateProfileButton() {
    const b = $('profileButton'); if (!b) return;
    normalizeProfile();
    const first = profile.nickname.trim().charAt(0).toUpperCase();
    if (profile.avatar) b.innerHTML = `<span style="font-size:19px">${profile.avatar}</span>`;
    else if (profile.nickname !== 'Игрок' && profile.nickname !== 'Player') b.innerHTML = `<span>${escapeHTML(first||'И')}</span>`;
    else b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"></circle><path d="M4.5 21c.7-4.1 3.3-6.2 7.5-6.2s6.8 2.1 7.5 6.2"></path></svg>`;
}

function escapeHTML(v) { return String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function openProfile() {
    const modal = $('profileModal');
    if (!modal) {
        console.error('openProfile: #profileModal не найден');
        if (typeof showToast === 'function') showToast('Профиль недоступен', 'Не найдено окно профиля. Обнови страницу.', '⚠️');
        return;
    }
    // Сначала показываем окно: ошибка при подготовке данных больше не блокирует его открытие.
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
    try {
        normalizeProfile();
        renderProfile();
        if (typeof Haptic !== 'undefined' && Haptic.light) Haptic.light();
    } catch(e) {
        console.error('openProfile error:', e && (e.stack || e));
        const detail = String(e && e.message || e || 'Неизвестная ошибка').slice(0, 180);
        if (typeof showToast === 'function') showToast('Ошибка обновления профиля', detail, '⚠️');
    }
}
function hideProfile(){ const modal = $('profileModal'); if (modal) { modal.style.display='none'; modal.setAttribute('aria-hidden','true'); } }

function openAvatarPicker() {
    try {
        normalizeProfile();
        highlightAvatarChoice();
        applyAvatarBg();
        const frame11 = $('frame11'), titleLegenda = $('titleLegenda'), titlePremium = $('titlePremium'), titleVip = $('titleVip'), titlePro = $('titlePro');
        if (frame11) frame11.style.display = profile.gotNY2027 ? 'block' : 'none';
        if (titleLegenda) titleLegenda.style.display = profile.gotNY2027 ? 'block' : 'none';
        if (titlePremium) titlePremium.style.display = profile.premium ? 'block' : 'none';
        if (titleVip) titleVip.style.display = profile.unlockedTitles.includes('vip') ? 'block' : 'none';
        if (titlePro) titlePro.style.display = profile.unlockedTitles.includes('pro') ? 'block' : 'none';
        renderPremiumAvatarGrid();
        renderNicknameGradientPicker();
        renderOwnedCustomizationItems();
        const m = $('avatarModal'); if (m) m.style.display = 'flex';
        Haptic.light();
    } catch(e) { console.error('openAvatarPicker error:', e); }
}
function hideAvatarPicker() { const m = $('avatarModal'); if (m) m.style.display = 'none'; }


const NICKNAME_GRADIENTS = {
 aurora:'linear-gradient(100deg,#35d6c5,#4c9dff)',
 sunset:'linear-gradient(100deg,#ffb347,#ff5f8f)',
 galaxy:'linear-gradient(100deg,#a78bfa,#5b7cfa)',
 emerald:'linear-gradient(100deg,#55d98a,#19b6a5)',
 solar:'linear-gradient(100deg,#ffe27a,#f59e0b)',
 crimson:'linear-gradient(100deg,#ff647c,#c026d3)'
};
function applyNicknameGradient(el,id){
 if(!el)return;
 const gradient=profile.premium?NICKNAME_GRADIENTS[id]:null;
 el.classList.toggle('nickname-gradient',!!gradient);
 el.style.backgroundImage=gradient||'none';
}
function renderNicknameGradientPicker(){
 const section=$('nicknameGradientSection'),grid=$('nicknameGradientGrid');
 if(!section||!grid)return;
 section.style.display=profile.premium?'block':'none';grid.innerHTML='';
 const names={aurora:'Северное сияние',sunset:'Закат',galaxy:'Галактика',emerald:'Изумруд',solar:'Солнечный',crimson:'Рубин'};
 Object.entries(NICKNAME_GRADIENTS).forEach(([id,gradient])=>{
  const b=document.createElement('button');b.type='button';
  b.className='nickname-gradient-choice'+(profile.nicknameGradient===id?' selected':'');
  b.dataset.gradient=id;b.title=names[id];b.style.backgroundImage=gradient;
  b.setAttribute('aria-label',names[id]);b.onclick=()=>setNicknameGradient(id);grid.appendChild(b);
 });
}
function setNicknameGradient(id){
 if(!profile.premium){showToast('Только для Premium','Эта настройка доступна с Premium','👑');return;}
 if(id&&!Object.prototype.hasOwnProperty.call(NICKNAME_GRADIENTS,id))return;
 profile.nicknameGradient=id||'';saveProfile();renderNicknameGradientPicker();renderProfile();Haptic.light();
}
function renderOwnedCustomizationItems(){
 const ownedFrame=id=>id===12?(profile.premium||!!profile.frame12Owned):(profile.framesOwned||[]).includes(id);
 [12,13,14,15].forEach(id=>{
  const btn=document.querySelector('#frameGrid .frame-choice[data-frame="'+id+'"]');
  if(btn&&btn.parentElement)btn.parentElement.style.display=ownedFrame(id)?'':'none';
 });
 document.querySelectorAll('#bannerBgGrid [data-banner]').forEach(btn=>{
  const id=Number(btn.dataset.banner);
  btn.style.display=ownsBannerPreset(id)?'':'none';
 });
}
function refreshCustomizationIfOpen(){
 const modal=$('avatarModal');
 if(modal&&modal.style.display==='flex'){renderOwnedCustomizationItems();renderDecorPicker();highlightAvatarChoice();}
}

function renderPremiumAvatarGrid() {
    const grid = $('premiumAvatarGrid'); if (!grid) return;
    grid.innerHTML = '';
    const premAvatars = ['🦉','🦋','🐉','🦅','🐺','👑','💠','🌌','🎩','🧿'];
    premAvatars.forEach(av => {
        const owned = profile.premium;
        const btn = document.createElement('button');
        btn.className = 'btn secondary avatar-choice';
        btn.style.cssText = 'opacity:' + (owned ? '1' : '0.45');
        btn.dataset.avatar = av;
        btn.textContent = av;
        btn.onclick = () => {
            if (!profile.premium) { showToast('Только для премиума', 'Купи премиум в магазине', '👑'); return; }
            setAvatar(av);
        };
        grid.appendChild(btn);
    });
}

function highlightAvatarChoice() {
    document.querySelectorAll('.title-choice[data-title]').forEach(el => el.classList.toggle('selected', el.dataset.title === (profile.title || '')));
    document.querySelectorAll('.title-choice[data-decor]').forEach(el => el.classList.toggle('selected', (profile.bannerDecor || []).includes(el.dataset.decor)));
    document.querySelectorAll('.frame-choice').forEach(el => el.classList.toggle('selected', el.dataset.frame === String(profile.frame || 0)));
    document.querySelectorAll('.avatar-choice').forEach(el => el.classList.remove('selected'));
    document.querySelectorAll('.avatar-frame-preview').forEach(el => el.classList.remove('selected'));
    if (profile.avatar) { const el = document.querySelector(`.avatar-choice[data-avatar="${profile.avatar}"]`); if (el) el.classList.add('selected'); }
    const fr = document.querySelector(`.avatar-frame-preview[data-frame="${profile.frame || 0}"]`); if (fr) fr.classList.add('selected');
    document.querySelectorAll('.avatar-bg-choice').forEach(el => el.classList.remove('selected'));
    const bgEl = document.querySelector(`.avatar-bg-choice[data-bg="${profile.avatarBg || 'auto'}"]`); if (bgEl) bgEl.classList.add('selected');
    document.querySelectorAll('#titleGrid button').forEach(el => el.style.boxShadow = '');
    if (profile.title === 'legenda_ny') {
        const btn = document.querySelector(`#titleGrid button[onclick="setTitle('legenda_ny')"]`);
        if (btn) btn.style.boxShadow = '0 0 0 2px var(--accent), 0 0 14px rgba(85,214,194,.6)';
    } else if (profile.title === 'premium') {
        const btn = document.querySelector(`#titleGrid button[onclick="setTitle('premium')"]`);
        if (btn) btn.style.boxShadow = '0 0 0 2px var(--accent), 0 0 14px rgba(85,214,194,.6)';
    } else if (profile.title === 'vip') {
        const btn = document.querySelector(`#titleGrid button[onclick="setTitle('vip')"]`);
        if (btn) btn.style.boxShadow = '0 0 0 2px var(--accent), 0 0 14px rgba(85,214,194,.6)';
    } else if (profile.title === 'pro') {
        const btn = document.querySelector(`#titleGrid button[onclick="setTitle('pro')"]`);
        if (btn) btn.style.boxShadow = '0 0 0 2px var(--accent), 0 0 14px rgba(85,214,194,.6)';
    } else {
        const btn = document.querySelector(`#titleGrid button[onclick="setTitle('')"]`);
        if (btn) btn.style.boxShadow = '0 0 0 2px var(--accent), 0 0 14px rgba(85,214,194,.6)';
    }
    document.querySelectorAll('#bannerBgGrid .avatar-bg-choice').forEach(el => el.classList.remove('selected'));
    const bEl = document.querySelector(`#bannerBgGrid .avatar-bg-choice[data-banner="${profile.banner || 1}"]`);
    if (bEl && !profile.bannerImage) bEl.classList.add('selected');
}

function setAvatar(emoji) { profile.avatar = emoji; highlightAvatarChoice(); const av = $('profileAvatar'); if (av) av.textContent = emoji || profile.nickname.trim().charAt(0).toUpperCase() || '?'; Haptic.medium(); }
function setFrame(id) {
    if (id === 11 && !profile.gotNY2027) { showToast('Рамка 2027', 'Получи за Новый год', '🎄'); return; }
    if (id === 12 && !(profile.premium || profile.frame12Owned)) { showToast('Радужная рамка', 'Купи в магазине за 250 FCoins', '🌈'); return; }
    if ([13, 14, 15].includes(id) && !(profile.framesOwned || []).includes(id)) { showToast('Рамка закрыта', 'Купи в магазине', '🔒'); return; }
    profile.frame = id; highlightAvatarChoice(); updateProfileAvatar();
    if ((profile.avatarBg || 'auto') === 'auto') applyAvatarBg();
    Haptic.light();
}
function setTitle(titleId) {
    if (titleId === 'legenda_ny' && !profile.gotNY2027) { showToast('Титул закрыт', 'Получи за Новый год', '🎄'); return; }
    if (titleId === 'premium' && !profile.premium) { showToast('Титул закрыт', 'Купи премиум', '👑'); return; }
    if (titleId === 'vip' && !profile.unlockedTitles.includes('vip')) { showToast('Титул VIP закрыт', 'Купи в магазине', '💎'); return; }
    if (titleId === 'pro' && !profile.unlockedTitles.includes('pro')) { showToast('Титул PRO закрыт', 'Купи в магазине', '🔥'); return; }
    profile.title = titleId; highlightAvatarChoice(); Haptic.light();
}
function setAvatarBg(bg) { profile.avatarBg = bg; highlightAvatarChoice(); applyAvatarBg(); Haptic.light(); }

function setBannerPreset(n) {
    if (!ownsBannerPreset(n)) {
        showToast('Баннер не куплен', n === 9 ? 'Купи в магазине за 750 FCoins' : 'Купи в магазине за 1000 FCoins', '🖼️');
        return;
    }
    profile.banner = n;
    profile.bannerImage = '';
    saveProfile(); renderProfile(); highlightAvatarChoice(); Haptic.light();
}
function loadScriptOnce(src) {
    return new Promise((res, rej) => {
        if (window.heic2any) return res();
        const sc = document.createElement('script');
        sc.src = src; sc.onload = () => res(); sc.onerror = () => rej(new Error('load'));
        document.head.appendChild(sc);
    });
}
async function bannerSourceBlob(file) {
    const isHeic = /heic|heif/i.test(file.type || '') || /\.(heic|heif)$/i.test(file.name || '');
    if (!isHeic) return file;
    await loadScriptOnce('heic2any.min.js');
    const out = await window.heic2any({ blob: file, toType: 'image/jpeg', quality: 0.9 });
    return Array.isArray(out) ? out[0] : out;
}
function uploadBanner(ev) {
    if (!profile.bannerUnlocked) { showToast('Баннер не куплен', 'Купи в магазине за 1000 FCoins', '🖼️'); return; }
    const file = ev.target.files && ev.target.files[0];
    ev.target.value = '';
    if (!file) return;
    const fail = () => showToast('Картинка не открылась', 'Попробуй JPG, PNG или HEIC', '⚠️');
    showToast('Загружаю картинку…', '', '🖼');
    bannerSourceBlob(file).then(blob => {
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const w = 800, h = 220;
            canvas.width = w; canvas.height = h;
            const ctx = canvas.getContext('2d');
            const scale = Math.max(w / img.width, h / img.height);
            const sw = w / scale, sh = h / scale;
            const sx = (img.width - sw) / 2, sy = (img.height - sh) / 2;
            ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
            URL.revokeObjectURL(url);
            profile.bannerImage = canvas.toDataURL('image/jpeg', 0.7);
            saveProfile(); renderProfile();
            showToast('Баннер загружен', '', '🖼');
        };
        img.onerror = () => { URL.revokeObjectURL(url); fail(); };
        img.src = url;
    }).catch(fail);
}
function clearBanner() {
    profile.bannerImage = '';
    saveProfile(); renderProfile(); highlightAvatarChoice();
    Haptic.light();
}

function applyAvatarBg() {
    normalizeProfile();
    const bg = profile.avatarBg || 'auto';
    const value = (bg === 'auto') ? getAutoBgForFrame(profile.frame) : bgToCss(bg);
    document.documentElement.style.setProperty('--avatar-bg', value);
}
function bgToCss(bg) {
    const map = {
        'grad-1':'linear-gradient(135deg,#55d6c2,#5da9ff)',
        'grad-2':'linear-gradient(135deg,#a78bfa,#ff647c)',
        'grad-3':'linear-gradient(135deg,#f4d35e,#ee964b)',
        'grad-4':'linear-gradient(135deg,#70d68a,#43d9d0)',
        'grad-5':'linear-gradient(135deg,#1a2d44,#2b4b6f)',
        'pat-1':'radial-gradient(circle,#ffffff33 2px,transparent 2px) 0 0/12px 12px,linear-gradient(135deg,#071321,#1a2d44)',
        'pat-2':'repeating-linear-gradient(45deg,#55d6c2,#55d6c2 6px,#5da9ff 6px,#5da9ff 12px)',
        'pat-3':'radial-gradient(circle at 30% 30%,#a78bfa55,transparent 60%),radial-gradient(circle at 70% 70%,#ff647c55,transparent 60%),#071321'
    };
    return map[bg] || map['grad-1'];
}
function getAutoBgForFrame(frame) {
    const f = Number.isFinite(frame) ? frame : 0;
    if (f === 9 || f === 10 || f === 11 || f === 5) return 'linear-gradient(135deg,#071321,#1a2d44)';
    return 'linear-gradient(135deg,var(--accent),var(--accent2))';
}

function saveAvatarChoice() { saveProfile(); renderProfile(); hideAvatarPicker(); backToCategories(); Haptic.heavy(); }
function updateProfileAvatar() {
    const av = $('profileAvatar'); if (!av) return;
    const frame = Number.isFinite(profile.frame) ? profile.frame : 0;
    av.className = 'profile-avatar avatar-frame-' + frame;
}

function renderProfile() {
    try {
        normalizeProfile();
        if (!$('profileName')) return;
        $('profileName').textContent = profile.nickname;
        applyNicknameGradient($('profileName'), profile.premium ? profile.nicknameGradient : '');
        const titleSub = $('profileSubtitle');
        if (titleSub) {
            if (profile.title === 'legenda_ny') titleSub.innerHTML = '<div class="profile-title">🎄 Легенда Нового Года</div>';
            else if (profile.title === 'premium') titleSub.innerHTML = '<div class="profile-title">👑 Премиум</div>';
            else if (profile.title === 'vip') titleSub.innerHTML = '<div class="profile-title" style="color:#5da9ff;border-color:#5da9ff;">💎 VIP</div>';
            else if (profile.title === 'pro') titleSub.innerHTML = '<div class="profile-title" style="color:#ff7a59;border-color:#ff7a59;">🔥 PRO</div>';
            else titleSub.textContent = 'Профиль Flade Games';
        }
        // Декор и оформление баннера не должны прерывать отрисовку остальных данных профиля.
        try { renderDecorPicker(); } catch (e) { console.error('renderDecorPicker:', e); }
        try { renderBannerLook(); } catch (e) { console.error('renderBannerLook:', e); }
        const banner = $('profileBanner');
        if (banner) {
            if (profile.bannerImage) {
                banner.className = 'profile-banner custom';
                banner.style.backgroundImage = `url(${profile.bannerImage})`;
            } else {
                banner.className = 'profile-banner banner-' + (profile.banner || 0);
                banner.style.backgroundImage = '';
            }
        }
        const av = $('profileAvatar'); if (av) av.textContent = profile.avatar || profile.nickname.trim().charAt(0).toUpperCase() || '?';
        try { updateProfileAvatar(); } catch (e) { console.error('updateProfileAvatar:', e); }
        try { applyAvatarBg(); } catch (e) { console.error('applyAvatarBg:', e); }
        const levelLabel = $('levelLabel'); if (levelLabel) levelLabel.textContent = 'Уровень ' + getLevel();
        const xpLabel = $('xpLabel'); if (xpLabel) xpLabel.textContent = getXpInLevel() + ' / 350 XP';
        const xpFill = $('xpBarFill'); if (xpFill) xpFill.style.width = (getXpInLevel() / 350 * 100).toFixed(1) + '%';
        if ($('nicknameInput')) $('nicknameInput').value = profile.nickname;
        if ($('gamesPlayed')) $('gamesPlayed').textContent = profile.gamesPlayed;
        if ($('streakValue')) $('streakValue').textContent = Number(profile.streak && profile.streak.count) || 0;
        if ($('aiToggle')) $('aiToggle').checked = !!profile.settings.smartAI;
        if ($('snowToggle')) $('snowToggle').checked = profile.settings.snow !== false;
        if ($('glassToggle')) $('glassToggle').checked = !!profile.glass;
        if ($('coinsInProfile')) $('coinsInProfile').textContent = getCoins();
        if ($('premiumStatus')) $('premiumStatus').textContent = profile.premium ? '👑' : '—';
        if ($('achCount')) $('achCount').textContent = Object.keys(profile.achievements || {}).length + '/' + ACHIEVEMENTS.length;
        try { renderTree(); } catch(e){}
        const entries = Object.entries(profile.records).filter(([,v]) => Number.isFinite(v));
        if ($('recordsCount')) $('recordsCount').textContent = entries.length;
        const names = t('gameNames');
        const list = $('recordsList'); if (!list) return;
        list.innerHTML = '';
        if (!entries.length) { list.innerHTML = `<div class="empty-records">${t('noRecords')}</div>`; return; }
        const order = ['snake','2048','memory','dodge','flappy','tetris','doodle','ttt','pong','breakout','puzzle15','poker','durak','koz','blackjack','wordle','checkers'];
        entries.sort((a,b) => order.indexOf(a[0]) - order.indexOf(b[0])).forEach(([k,v]) => {
            const row = document.createElement('div'); row.className = 'record-row';
            const l = document.createElement('span'); const s = document.createElement('span');
            l.textContent = names[k] || k;
            s.textContent = (k==='memory') ? v+' '+t('moves') : (k==='ttt' ? v+' '+t('wins') : v);
            row.append(l,s); list.appendChild(row);
        });
        const saveBtn = document.querySelector('#profileModal .profile-edit .btn'); if (saveBtn) saveBtn.textContent = t('save');
    } catch(e) {
        console.error('renderProfile partial failure:', e);
        // Keep the modal usable even if an optional profile widget has invalid data.
    }
}

function saveNickname() {
    const v = $('nicknameInput') ? $('nicknameInput').value.trim().slice(0,20) : '';
    if (!v) return;
    const oldTreeKey = treeKey();
    profile.nickname = v;
    try {
        const newTreeKey = treeKey();
        if (oldTreeKey !== newTreeKey) {
            const raw = localStorage.getItem(oldTreeKey);
            if (raw && localStorage.getItem(newTreeKey) === null) {
                localStorage.setItem(newTreeKey, raw);
                localStorage.removeItem(oldTreeKey);
            }
        }
    } catch(e){}
    saveProfile(); renderProfile(); Haptic.light();
}
function toggleAI(checked) { profile.settings.smartAI = checked; saveProfile(); Haptic.light(); }
function toggleSnowMenu() { toggleSnow(profile.settings.snow === false); }
function toggleSnow(checked) { profile.settings.snow = checked; saveProfile(); applySnowSetting(); Haptic.light(); }
function toggleGlass(checked) {
    profile.glass = checked;
    saveProfile();
    applyGlassSetting();
    Haptic.light();
}
function applyGlassVars() {
    const c = normalizeGlassConfig(profile.glassCfg);
    profile.glassCfg = c;
    const st = document.body.style;
    st.setProperty('--gl-alpha', (c.alpha / 100).toFixed(2));
    st.setProperty('--gl-alpha-pct', c.alpha + '%');
    st.setProperty('--gl-blur', c.blur + 'px');
    st.setProperty('--gl-hi', (c.hi / 100).toFixed(2));
    document.body.classList.toggle('glass-noblur', c.blur === 0);
}
function syncGlassInputs() {
    const c = normalizeGlassConfig(profile.glassCfg);
    [['glassAlpha','alpha'],['glassBlur','blur'],['glassHi','hi']].forEach(([id,k]) => { const el = $(id); if (el) el.value = c[k]; });
}
function initGlassSettings() {
    const row = $('glassRow'), panel = $('glassPanel');
    if (!row || !panel) return;
    syncGlassInputs(); applyGlassVars();
    const toggle = () => {
        const open = panel.hidden;
        panel.hidden = !open;
        row.setAttribute('aria-expanded', String(open));
        const chev = row.querySelector('.glass-chev'); if (chev) chev.textContent = open ? '▾' : '▸';
    };
    row.addEventListener('click', e => { if (e.target.closest('.switch')) return; toggle(); });
    row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    [['glassAlpha','alpha'],['glassBlur','blur'],['glassHi','hi']].forEach(([id,k]) => {
        const el = $(id); if (!el) return;
        el.addEventListener('input', () => { profile.glassCfg = normalizeGlassConfig({ ...profile.glassCfg, [k]: Number(el.value) }); applyGlassVars(); });
        el.addEventListener('change', () => { saveProfile(); Haptic.light(); });
    });
    const rb = $('glassReset');
    if (rb) rb.onclick = () => { profile.glassCfg = Object.assign({}, GLASS_DEFAULT); syncGlassInputs(); applyGlassVars(); saveProfile(); };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initGlassSettings); else initGlassSettings();
function togglePerf(v) { profile.perfMode = !!v; saveProfile(); applyGlassSetting(); Haptic.light(); }
let glassVisibilityObserver = null;
let glassVisibilityMutationObserver = null;
const GLASS_LAZY_SELECTOR = [
    'header', '.card', '.shop-item', '.category-card', '.toggle-row', '.glass-panel', '.controls',
    '.btn.secondary', '.stat-box', '.profile-stats > *', '.profile-io', '.gamehead',
    '.control-btn', '.setting-row', '.game-stats', '.record-row', '.acc-row',
    '.profile-top', '.profile-xp', '.records-list', '#nyCountdown', '#nyStreak', '.icon-btn',
    '.premium-hero-card', '.premium-status-panel', '.premium-benefit', '.premium-plan',
    '.shop-block', '.premium-benefit-accordion', '.premium-plan-picker',
    '.cards-table', '.bj-table', '.seat', '.wordle-grid', '.memory-board', '.board2048',
    '#tttBoard', '.tetris-next', '.bj-actions', '.action-bar', '.memory-levels', '.ttt-levels',
    '.pong-controls', '.breakout-controls', '.dodge-controls',
    '.modal-content', '.toast', '.header-actions'
].join(',');

function stopGlassVisibilityTracking() {
    if (glassVisibilityObserver) glassVisibilityObserver.disconnect();
    if (glassVisibilityMutationObserver) glassVisibilityMutationObserver.disconnect();
    glassVisibilityObserver = null;
    glassVisibilityMutationObserver = null;
    document.querySelectorAll('.glass-lazy').forEach(el => {
        el.classList.remove('glass-lazy', 'glass-in-view');
    });
}

function startGlassVisibilityTracking() {
    if (!('IntersectionObserver' in window)) return;
    // Повторные вызовы applyGlassSetting не должны пересоздавать observer:
    // иначе уже помеченные glass-lazy элементы останутся без glass-in-view.
    if (glassVisibilityObserver) return;
    // Захватываем observer локально: отложенный MutationObserver callback
    // может выполниться уже после stopGlassVisibilityTracking().
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            entry.target.classList.toggle('glass-in-view', entry.isIntersecting);
        });
    }, { root: null, rootMargin: '0px', threshold: 0 });
    glassVisibilityObserver = observer;

    const observeGlassElements = root => {
        if (glassVisibilityObserver !== observer) return;
        if (!root || root.nodeType !== 1) return;
        if (root.matches(GLASS_LAZY_SELECTOR) && !root.classList.contains('glass-lazy')) {
            root.classList.add('glass-lazy');
            observer.observe(root);
        }
        root.querySelectorAll(GLASS_LAZY_SELECTOR + ':not(.glass-lazy)').forEach(el => {
            if (glassVisibilityObserver !== observer) return;
            el.classList.add('glass-lazy');
            observer.observe(el);
        });
    };

    observeGlassElements(document.body);
    const mutationObserver = new MutationObserver(records => {
        if (glassVisibilityObserver !== observer) return;
        records.forEach(record => record.addedNodes.forEach(node => {
            if (glassVisibilityObserver === observer && node.nodeType === 1) observeGlassElements(node);
        }));
    });
    glassVisibilityMutationObserver = mutationObserver;
    mutationObserver.observe(document.body, { childList: true, subtree: true });
}

function applyGlassSetting() {
    applyGlassVars();
    document.body.classList.toggle('glass', !!profile.glass);
    document.body.classList.toggle('perf', !!profile.perfMode);
    if (profile.glass && !profile.perfMode) startGlassVisibilityTracking();
    else stopGlassVisibilityTracking();
    const pt = $('perfToggle'); if (pt) pt.checked = !!profile.perfMode;
    const gt = $('glassToggle');
    if (gt) gt.checked = !!profile.glass;
}
const SNOW_SVG = "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5' stroke='white' stroke-width='2' stroke-linecap='round' fill='none'/></svg>");
function buildSnow() {
    const box = document.querySelector('.snow');
    if (!box || box.dataset.built) return;
    box.dataset.built = '1';
    
    for (let i = 0; i < 22; i++) {
        const f = document.createElement('span');
        const size = 10 + Math.random() * 12;
        f.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;width:${size.toFixed(0)}px;height:${size.toFixed(0)}px;` +
            `animation-duration:${(9 + Math.random() * 9).toFixed(1)}s;animation-delay:-${(Math.random() * 15).toFixed(1)}s;` +
            `opacity:${(0.45 + Math.random() * 0.5).toFixed(2)};background-image:url("${SNOW_SVG}")`;
        box.appendChild(f);
    }
}
// Цветная гирлянда по дуге над главным экраном: лампочки медленно мигают разными цветами
function buildGarland() {
    const hero = $('nyCountdown');
    if (!hero || hero.querySelector('.xmas-string')) return;
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'xmas-string');
    svg.setAttribute('viewBox', '0 0 1000 200');
    svg.setAttribute('preserveAspectRatio', 'none');
    const d = 'M0 0 C200 190 800 190 1000 0';
    const wire = document.createElementNS(NS, 'path');
    wire.setAttribute('d', d); wire.setAttribute('fill', 'none');
    const isLightTheme = document.body.dataset.theme === 'light';
    wire.setAttribute('stroke', isLightTheme ? '#79502f' : 'rgba(255,255,255,.85)');
    wire.setAttribute('stroke-width', '2.5');
    wire.setAttribute('vector-effect', 'non-scaling-stroke');
    svg.appendChild(wire);
    const colors = ['#ff4d6d', '#ffd166', '#06d6a0', '#4cc9f0'];
    const N = 22;
    const total = wire.getTotalLength();
    for (let i = 0; i < N; i++) {
        const p = wire.getPointAtLength(total * i / (N - 1));
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', p.y.toFixed(1));
        c.setAttribute('r', '9');
        c.setAttribute('fill', colors[i % colors.length]);
        c.style.color = colors[i % colors.length];
        c.setAttribute('class', 'bulb ' + (i % 4 < 2 ? 'g0' : 'g1'));
        svg.appendChild(c);
    }
    hero.appendChild(svg);
}
function applySnowSetting() {
    const on = profile.settings.snow !== false;
    document.body.classList.toggle('nyon', on);
    if (on) { buildSnow(); buildGarland(); }
    const btn = $('snowBtn'); if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
}
// Фон игры: ставим на панель игры, холст делаем прозрачным (см. style.css)
// Узоры для фонов: слои, размеры слоёв и ключ соответствия «игра:ключ фона»
const skinSvg = svg => 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
const SKIN_PAT = {
    /* Предметные узоры для покупных игровых оформлений: неоновая электроника, дерево,
       ткань, камень, облака, листья, кирпич, звёзды и другие узнаваемые материалы. */
    stars: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><g fill="none" stroke="#b8d5ff" stroke-width="1.5" opacity=".8"><path d="M18 42L48 25 72 52 102 37M112 112l24-20 22 17"/></g><g fill="#e7f2ff"><circle cx="18" cy="42" r="2.5"/><circle cx="48" cy="25" r="2"/><circle cx="72" cy="52" r="2.5"/><circle cx="102" cy="37" r="2"/><circle cx="112" cy="112" r="2"/><circle cx="136" cy="92" r="2.5"/><circle cx="158" cy="109" r="2"/></g><path d="M139 28v13m-6-6h13M35 116v10m-5-5h10" stroke="#b8d5ff" stroke-width="1.5"/></svg>'), 'radial-gradient(ellipse at 50% 50%,rgba(55,85,155,.12),transparent 70%)'], s:['180px 180px','100% 100%'] },
    grid: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><g fill="none" stroke="#52f3ed" stroke-width="2" opacity=".8"><path d="M0 30h32v22h25V28h30M160 112h-32V88h-25V65H82M15 160v-28h27v-18h22"/></g><g fill="#b4fffb"><circle cx="32" cy="30" r="3"/><circle cx="87" cy="28" r="3"/><circle cx="103" cy="65" r="3"/><circle cx="128" cy="112" r="3"/><circle cx="64" cy="114" r="3"/></g></svg>'), 'linear-gradient(145deg,rgba(0,30,45,.12),rgba(0,0,0,.2))'], s:['160px 160px','100% 100%'] },
    bricks: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100" viewBox="0 0 160 100"><g fill="none" stroke="#d89a6b" stroke-width="2" opacity=".55"><path d="M0 1h160M0 34h160M0 67h160M0 99h160M40 1v33M120 1v33M80 34v33M0 67v32M120 67v32"/></g><path d="M8 8h23m49 0h30m-73 33h28m51 0h24m-91 34h28m45 0h28" stroke="#ffcc9b" opacity=".18" stroke-width="3"/></svg>'), 'linear-gradient(145deg,rgba(45,18,8,.12),rgba(0,0,0,.24))'], s:['160px 100px','100% 100%'] },
    stripes: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="120" viewBox="0 0 180 120"><g fill="none" stroke="#d6a36b" stroke-width="2" opacity=".5"><path d="M0 18q42-8 90 0t90 0M0 32q42-8 90 0t90 0M0 77q42-8 90 0t90 0M0 92q42-8 90 0t90 0"/></g><g fill="#f1c48b" opacity=".25"><ellipse cx="42" cy="55" rx="14" ry="5"/><ellipse cx="136" cy="46" rx="20" ry="6"/></g></svg>'), 'linear-gradient(135deg,rgba(80,45,20,.12),rgba(0,0,0,.22))'], s:['180px 120px','100% 100%'] },
    dots: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><g fill="#f7e6bd" opacity=".5"><circle cx="16" cy="17" r="2"/><circle cx="52" cy="12" r="1.5"/><circle cx="83" cy="31" r="2"/><circle cx="29" cy="59" r="1.5"/><circle cx="69" cy="78" r="2"/><circle cx="9" cy="91" r="1.5"/></g><g fill="none" stroke="#f7e6bd" opacity=".25"><circle cx="52" cy="53" r="14"/><circle cx="52" cy="53" r="21"/></g></svg>')], s:['100px 100px'] },
    diag: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 150 150"><g fill="none" stroke="#5cecff" stroke-width="2" opacity=".65"><path d="M-20 120L35 65l20 20 55-55M40 170l55-55 18 18 50-50"/></g><g fill="#ff65d5"><circle cx="35" cy="65" r="3"/><circle cx="110" cy="30" r="3"/><circle cx="95" cy="115" r="3"/><circle cx="113" cy="133" r="3"/></g></svg>'), 'radial-gradient(circle at 75% 20%,rgba(255,60,190,.16),transparent 45%)'], s:['150px 150px','100% 100%'] },
    waves: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="100" viewBox="0 0 180 100"><g fill="none" stroke="#8ceee5" stroke-width="2" opacity=".55"><path d="M-10 25q22-18 45 0t45 0 45 0 45 0M-10 43q22-18 45 0t45 0 45 0 45 0M-10 61q22-18 45 0t45 0 45 0 45 0"/></g><g fill="none" stroke="#baf8f1" opacity=".45"><circle cx="35" cy="83" r="5"/><circle cx="49" cy="72" r="2.5"/><circle cx="140" cy="80" r="4"/></g></svg>'), 'linear-gradient(180deg,rgba(30,145,160,.12),rgba(0,15,30,.18))'], s:['180px 100px','100% 100%'] },
    clouds: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="190" height="120" viewBox="0 0 190 120"><g fill="#fff" opacity=".16"><path d="M10 55q0-18 19-18 5-24 30-17 15 3 17 20 21-4 23 16z"/><path d="M105 95q0-17 18-17 5-22 27-16 14 4 15 19 18-3 20 14z"/></g><g fill="none" stroke="#fff" opacity=".22"><path d="M5 104q45-13 90 0t90 0"/></g></svg>'), 'linear-gradient(160deg,rgba(255,190,150,.12),transparent 65%)'], s:['190px 120px','100% 100%'] },
    lattice: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140"><g fill="none" stroke="#e8c978" stroke-width="2" opacity=".5"><path d="M70 10l60 60-60 60L10 70z"/><path d="M70 30l40 40-40 40L30 70z"/><path d="M70 49l21 21-21 21-21-21z"/></g><circle cx="70" cy="70" r="5" fill="#ffe5a0" opacity=".6"/></svg>')], s:['140px 140px'] },
    windows: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="150" viewBox="0 0 160 150"><g fill="none" stroke="#ffd28a" stroke-width="2" opacity=".5"><path d="M15 135V48a32 32 0 0 1 64 0v87M27 135V50a20 20 0 0 1 40 0v85M98 135V68a25 25 0 0 1 50 0v67M110 135V69a13 13 0 0 1 26 0v66"/></g></svg>')], s:['160px 150px'] },
    forest: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="170" height="160" viewBox="0 0 170 160"><g fill="none" stroke="#91d99b" stroke-width="2" opacity=".65"><path d="M18 145q30-32 48-88M39 112q-22-3-24-25 21 1 24 25zm12-23q-2-22 20-30 2 21-20 30zm-21 32q-18 5-28-12 18-9 28 12zM115 150q-12-27 4-56 17 29-4 56z"/></g><path d="M125 150V35m0 32q-25-3-27-27 23 0 27 27m0 19q24-2 26-26-23 0-26 26" fill="none" stroke="#b3e8a4" stroke-width="2" opacity=".45"/></svg>'), 'radial-gradient(ellipse at 50% 100%,rgba(30,100,55,.2),transparent 65%)'], s:['170px 160px','100% 100%'] },
    marble: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="150" viewBox="0 0 180 150"><g fill="none" stroke="#d8e6ee" stroke-width="2" opacity=".32"><path d="M-10 25q35-25 55 4t50 0 95-5M-10 75q30-20 54 2t47-8 99 3M-10 125q45-28 72 0t58-7 70 0"/></g><g fill="none" stroke="#fff" opacity=".16"><path d="M40 0q-10 35 12 50t-5 60M130 0q-22 34-4 58t-10 92"/></g></svg>')], s:['180px 150px'] },
    lava: { l: [skinSvg('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="150" viewBox="0 0 160 150"><g fill="none" stroke="#ff9a42" stroke-width="2.5" opacity=".65"><path d="M8 0l18 30-9 22 23 19-10 26 21 20-4 33M88 0L75 24l17 20-12 22 20 19-7 25 18 40M145 0l-17 25 10 20-18 26 14 22-12 25 13 32"/></g><g fill="#ffcf63" opacity=".45"><circle cx="48" cy="24" r="2"/><circle cx="108" cy="54" r="2"/><circle cx="30" cy="118" r="2.5"/></g></svg>'), 'radial-gradient(ellipse at 50% 100%,rgba(255,75,10,.22),transparent 65%)'], s:['160px 150px','100% 100%'] },
    none: { l: ['linear-gradient(145deg,rgba(255,255,255,.035),rgba(0,0,0,.14))'], s:['100% 100%'] }
};
const SKIN_KEY = {
    'snake:grid':'grid','snake:lava':'lava',
    'flappy:sunset':'clouds','flappy:night':'stars','flappy:mint':'waves',
    'doodle:clouds':'clouds','doodle:space':'stars','doodle:forest':'forest',
    'dodge:stars':'stars','dodge:nebula':'diag','dodge:ice':'marble',
    'breakout:brick':'bricks','breakout:neon':'diag','breakout:glass':'marble',
    '2048:sand':'stripes','2048:marble':'marble','2048:choco':'stripes',
    'memory:velvet':'stripes','memory:ice':'marble','memory:emerald':'forest',
    'tetris:night':'stars','tetris:synth':'diag','tetris:bamboo':'forest',
    'ttt:chalk':'marble','ttt:paper':'none','ttt:podium':'lattice',
    'puzzle15:wood':'stripes','puzzle15:ivory':'marble','puzzle15:aqua':'waves',
    'wordle:paper':'marble','wordle:midnight':'stars','wordle:forest':'forest',
    'checkers:wood':'stripes','checkers:marble':'marble','checkers:neon':'diag',
    'pong:court':'forest','pong:night':'stars','pong:fire':'lava',
    'poker:felt':'forest','poker:bordeaux':'lava','poker:gold':'lattice',
    'durak:village':'stripes','durak:bluetable':'waves','durak:red':'lava',
    'koz:emerald':'forest','koz:antique':'lattice','koz:nightk':'stars',
    'blackjack:casino':'forest','blackjack:royal':'lattice','blackjack:goldbj':'lattice'
};
// Светлый или тёмный фон: по средней яркости первого цвета градиента
function skinTone(css) {
    const m = css.match(/#([0-9a-fA-F]{6})/) || css.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!m) return 'dark';
    let r, gg, b;
    if (m[0][0] === '#') { r = parseInt(m[1].slice(0,2),16); gg = parseInt(m[1].slice(2,4),16); b = parseInt(m[1].slice(4,6),16); }
    else { r = +m[1]; gg = +m[2]; b = +m[3]; }
    return (0.299*r + 0.587*gg + 0.114*b) > 150 ? 'light' : 'dark';
}
function applySkin(gid) {
    const panel = $('gamePanel'); if (!panel) return;
    const s = activeSkinFor(gid);
    window.skinOn = !!s;
    if (s) {
        // Всё окно игры: затемнённый цвет скина
        // Плавный переход: фон скина уходит к цвету окна у верхнего и нижнего краёв
        panel.style.background = 'linear-gradient(to bottom, var(--panel) 0%, transparent 18%, transparent 82%, var(--panel) 100%), linear-gradient(rgba(5,8,15,.5),rgba(5,8,15,.5)), ' + s.css;
        panel.style.backgroundSize = 'cover';
        // Игровое поле: узор скина поверх цвета
        const p = SKIN_PAT[SKIN_KEY[s.game + ':' + s.key] || 'none'] || SKIN_PAT.none;
        const layers = p.l.concat([s.css]);
        const sizes = p.s.concat(['cover']);
        panel.style.setProperty('--skin-field', layers.join(','));
        panel.style.setProperty('--skin-size', sizes.join(','));
        panel.dataset.skin = '1';
        panel.dataset.skinGame = s.game;
        panel.dataset.skinKey = s.key;
        panel.dataset.tone = skinTone(s.css);
    } else {
        panel.style.background = ''; panel.style.backgroundSize = '';
        panel.style.removeProperty('--skin-field'); panel.style.removeProperty('--skin-size');
        delete panel.dataset.skin;
        delete panel.dataset.skinGame;
        delete panel.dataset.skinKey;
    }
}
function registerGameLaunch(id){ profile.gamesPlayed++; addXp(Math.round(10 * eventMult(id).xp)); checkStreak(); saveProfile(); }

// События из базы (таблица site_events): множители FCoins и опыта, бонусная игра дня
window.FLADE_EVENTS = [];
function eventMult(game) {
    let coins = 1, xp = 1;
    for (const e of window.FLADE_EVENTS || []) {
        coins *= Number(e.coin_mult) || 1;
        xp *= Number(e.xp_mult) || 1;
        if (game && e.bonus_game === game) { coins *= 2; xp *= 2; }
    }
    return { coins, xp };
}
function renderEventBanner() {
    const el = $('eventBanner'); if (!el) return;
    const names = { pong: 'Pong', checkers: 'Шашки', wordle: 'Вордли', memory: 'Memory Match' };
    const ev = window.FLADE_EVENTS || [];
    el.textContent = '';
    if (!ev.length) { el.hidden = true; return; }
    for (const e of ev) {
        const line = document.createElement('div');
        let text = '🎉 ' + e.title;
        if (Number(e.coin_mult) > 1) text += ' · FCoins ×' + e.coin_mult;
        if (Number(e.xp_mult) > 1) text += ' · опыт ×' + e.xp_mult;
        if (e.bonus_game) text += ' · бонусная игра: ' + (names[e.bonus_game] || e.bonus_game) + ' ×2';
        line.textContent = text;
        el.appendChild(line);
    }
    el.hidden = false;
}
async function loadEvents() {
    try {
        const { data } = await window.sb.rpc('active_events');
        window.FLADE_EVENTS = Array.isArray(data) ? data : [];
    } catch (e) { window.FLADE_EVENTS = []; }
    renderEventBanner();
}
window.addEventListener('load', () => { if (window.sb) loadEvents(); });

function showVictoryToast(game, coins = 0) {
    const names = t('gameNames');
    const earned = Math.max(0, Math.floor(Number(coins) || 0));
    showToast('Победа!', `${names[game] || game} · +${earned} FCoins`, '🎉');
}

function updateRecord(game, value) {
    const score = Math.floor(Number(value) || 0);
    if (score <= 0) return;
    const previous = Number(profile.records[game]) || 0;
    if (score > previous) {
        profile.records[game] = score;
        const m = eventMult(game);
        const bonus = Math.floor(Math.min(500, Math.max(50, Math.floor(score / 2))) * m.coins);
        addCoins(bonus, 'Рекорд: ' + game);
        addXp(Math.round(25 * m.xp));
        saveProfile();
        const names = t('gameNames');
        showToast(t('newRecord'), `${names[game] || game} — ${score} (+${bonus} FCoins)`);
        Sound.rec(); spawnConfetti();
        setTimeout(() => showShareButton(game, score), 400);
    }
    checkAchievements(game, score);
}
function updateMemoryRecord(moves) {
    const result = Math.max(1,Math.floor(Number(moves)||0));
    const previous = Number(profile.records.memory);
    if (!previous || result < previous) {
        profile.records.memory = result;
        const m = eventMult('memory');
        addCoins(Math.floor(Math.min(500, Math.max(50, Math.floor(1000 / result))) * m.coins), 'Рекорд: Memory Match');
        addXp(Math.round(25 * m.xp));
        saveProfile();
        showToast(t('newRecord'), `${t('gameNames').memory} — ${result} ${t('moves')} (+${Math.floor(Math.min(500, Math.max(50, Math.floor(1000 / result))) * m.coins)} FCoins)`);
        Sound.rec(); spawnConfetti();
        setTimeout(() => showShareButton('memory', result), 400);
        checkAchievements('memory', result);
    }
}

let toastTimer = null;
const TOAST_EN = {
    'Новый уровень!':'New level!','Не получилось':'Failed','Уже получено':'Already claimed','Приходи завтра':'Come back tomorrow',
    'Войди в аккаунт':'Sign in','Попробуй позже':'Try later','Награда получена':'Reward claimed','Пропущено':'Skipped',
    'Награду за':'Reward for','число уже не забрать':'can no longer be claimed','Ещё закрыто':'Locked for now','Откроется':'Unlocks on',
    'Только для премиума':'Premium only','Купи премиум в магазине':'Buy premium in the shop','Рамка 2027':'2027 frame','Получи за Новый год':'Get it for New Year',
    'Премиум-рамка':'Premium frame','Титул закрыт':'Title locked','Купи премиум':'Buy premium','Титул VIP закрыт':'VIP title locked','Купи в магазине':'Buy in the shop',
    'Титул PRO закрыт':'PRO title locked','Баннер не куплен':'Banner not bought','Купи в магазине за 1000 FCoins':'Buy in the shop for 1000 FCoins',
    'Картинка не открылась':"Couldn't open the image",'Попробуй JPG, PNG или HEIC':'Try JPG, PNG or HEIC','Загружаю картинку…':'Uploading image…',
    'Баннер загружен':'Banner uploaded','Ссылка скопирована':'Link copied','Введи промокод':'Enter a promo code','Уже использован':'Already used',
    'Неверный промокод':'Invalid promo code','Промокод активирован!':'Promo code activated!','Неверный пароль':'Wrong password',
    'Недоступно':'Unavailable','Войдите в аккаунт':'Sign in to your account','Ошибка':'Error','Премиум: вкл на 30 дней':'Premium: on for 30 days',
    'Все достижения выданы':'All achievements granted','Укажи ник игрока':'Enter a player nickname','Нет связи с сервером':'No connection to the server',
    'Игрок не найден':'Player not found','Нет доступа':'No access','Тема не открыта':'Theme not unlocked','Купи её в магазине':'Buy it in the shop',
    'Бонусная игра':'Bonus game','Сегодня двойные FCoins и опыт':'Double FCoins and XP today','Магазин недоступен':'Shop unavailable',
    'Войдите в аккаунт':'Sign in to your account','Фон выбран':'Background selected','Недостаточно FCoins':'Not enough FCoins',
    'Фон куплен!':'Background bought!','Уже куплено':'Already bought','Тема открыта!':'Theme unlocked!','Титул открыт!':'Title unlocked!',
    'Баннер открыт!':'Banner unlocked!','Уже открыто':'Already unlocked','Премиум уже куплен':'Premium already bought','Куплено!':'Bought!',
    'Достижение получено!':'Achievement unlocked!','Проверь вкладку 🏆':'Check the 🏆 tab','Ёлка сохранена!':'Tree saved!',
    'Она в твоём профиле':'It is on your profile','Результат скопирован':'Result copied','Слово неполное':'Word is incomplete',
    'Слова нет в словаре':'Word not in dictionary','Победа!':'Victory!','Попытки кончились':'Out of guesses','Есть обязательное взятие!':'You must take!',
    'Не больше двух':'No more than two','Сними один эмодзи, чтобы добавить другой':'Remove one emoji to add another','Сохранено':'Saved',
    'Мысль видна 24 часа':'Thought is visible for 24 hours','Фото сохранено':'Photo saved','Мысль удалена':'Thought deleted',
    'Твой код для друзей':'Your friend code','друг вводит его здесь, вы оба получаете 300 FCoins':'a friend enters it here, you both get 300 FCoins',
    'Друзья':'Friends','Заявка отправлена':'Request sent','Готово':'Done','Награда начислена':'Reward added','Не отправлено':'Not sent',
    'Скопировано':'Copied','Отправь другу':'Send it to a friend','Не скопировалось':"Couldn't copy",'Выдели код и скопируй вручную':'Select the code and copy it manually',
    'Код пока не загружен':'Code not loaded yet','Попробуй JPG, PNG или HEIC':'Try JPG, PNG or HEIC','Ошибка':'Error','Промокоды работают для вошедших':'Promo codes work for signed-in players',
    'Покупки доступны для вошедших':'Purchases are available for signed-in players','Ссылка скопирована':'Link copied','Пятнашки':'15 Puzzle','Новый рекорд!':'New record!',
    'ходов':'moves','Убрано фонов':'Backgrounds removed','Фон':'Background','Премиум':'Premium','FCoins установлены':'FCoins set','Уровень установлен':'Level set',
    'Ошибка: ':'Error: ','Недостаточно FCoins':'Not enough FCoins','Сохранено':'Saved','Ур.':'Lvl','Награда получена':'Reward claimed'
};
function translateToastText(s) {
    if (currentLang !== 'en' || !s) return s;
    if (TOAST_EN[s]) return TOAST_EN[s];
    let out = s;
    const keys = Object.keys(TOAST_EN).sort((a, b) => b.length - a.length);
    for (const k of keys) if (out.includes(k)) out = out.split(k).join(TOAST_EN[k]);
    out = out.replace(/ числа/g, ' of the month').replace(/ число/g, ' of the month').replace(/ дн\./g, ' d.').replace(/ и премиум/g, ' and premium');
    return out;
}
function showToast(title, subtitle, emoji='🏆') {
    const toast = $('toast'); if (!toast) return;
    title = translateToastText(title); subtitle = translateToastText(subtitle);
    const em = toast.querySelector('.toast-emoji'); if (em) em.textContent = emoji;
    const tt = $('toastTitle'); if (tt) tt.textContent = title;
    const tg = $('toastGame'); if (tg) tg.textContent = subtitle || '';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function showShareButton(gameId, score) {
    const head = document.querySelector('#gamePanel .gamehead'); if (!head) return;
    let btn = $('shareBtn');
    if (!btn) {
        btn = document.createElement('button'); btn.id = 'shareBtn'; btn.className = 'share-btn';
        btn.setAttribute('aria-label', t('shareTitle')); btn.title = t('shareTitle'); btn.textContent = '📤';
        const backBtn = head.querySelector('.btn.secondary');
        if (backBtn && backBtn.nextSibling) head.insertBefore(btn, backBtn.nextSibling); else head.appendChild(btn);
    }
    btn.classList.remove('hidden');
    btn.onclick = () => shareResult(gameId, score);
}
function shareResult(gameId, score) {
    const names = t('gameNames'); const gameName = names[gameId] || gameId;
    const text = t('shareText')(gameName, score);
    Haptic.light();
    if (navigator.share) { navigator.share({ title:'Flade Games', text }).catch(()=>{}); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(()=>showToast(t('shareCopied'),'','📤')).catch(()=>fallbackCopy(text)); return; }
    fallbackCopy(text);
}
function fallbackCopy(text) {
    try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, text.length);

        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);

        if (ok) {
            showToast('Ссылка скопирована');
        } else {
            prompt('Скопируйте ссылку:', text);
        }
        return ok;
    } catch (e) {
        prompt('Скопируйте ссылку:', text);
        return false;
    }
}

/* ============================================================
   PROMO REDEEM
   ============================================================ */
function redeemPromo() {
    const inp = $('promoInput'); if (!inp) return;
    const code = inp.value.trim().toUpperCase();
    if (!code) { showToast('Введи промокод', '', '🎟️'); return; }
    if (profile.usedPromos.includes(code)) { showToast('Уже использован', code, '✔'); return; }
    const promo = PROMO_CODES[code];
    if (!promo) { showToast('Неверный промокод', code, '⚠️'); return; }
    if (promo.type === 'coins') addCoins(promo.value, 'Промокод ' + (promo.code || ''));
    if (promo.type === 'title' && !profile.unlockedTitles.includes(promo.value)) profile.unlockedTitles.push(promo.value);
    if (promo.type === 'theme' && !profile.unlockedThemes.includes(promo.value)) profile.unlockedThemes.push(promo.value);
    if (promo.type === 'banner') profile.bannerUnlocked = true;
    if (promo.type === 'premium') profile.premium = true;
    profile.usedPromos.push(code);
    saveProfile();
    Sound.win(); Haptic.heavy();
    showToast('Промокод активирован!', promo.desc, '🎁');
    inp.value = '';
    renderProfile();
    renderShop();
    updateThemeOptions();
}

/* ============================================================
   SHARE PROFILE (?p=...)
   ============================================================ */
function packProfile() {
    const mini = {
        nickname: profile.nickname,
        nicknameGradient: profile.premium ? profile.nicknameGradient : '',
        avatar: profile.avatar,
        frame: profile.frame,
        title: profile.title,
        banner: profile.banner,
        bannerImage: profile.bannerImage,
        gamesPlayed: profile.gamesPlayed,
        level: getLevel(),
        records: profile.records
    };
    const bytes = new TextEncoder().encode(JSON.stringify(mini));
    let bin = ''; bytes.forEach(c => bin += String.fromCharCode(c));
    return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}

function shareProfile() {
    const url = location.origin + location.pathname + '?u=' + encodeURIComponent(profile.nickname || '');
    const text = `🔥 Мой профиль в Flade Games: смотреть ${url}`;
    const html = `🔥 Мой профиль в Flade Games: <a href="${url}">смотреть</a>`;
    if (typeof Haptic !== 'undefined' && Haptic.light) Haptic.light();

    // 0) Буфер с HTML: слово «смотреть» становится ссылкой, обычный текст — запасной вариант
    if (navigator.clipboard && window.ClipboardItem) {
        const item = new ClipboardItem({
            'text/plain': new Blob([text], { type: 'text/plain' }),
            'text/html': new Blob([html], { type: 'text/html' })
        });
        navigator.clipboard.write([item])
            .then(() => showToast('Ссылка скопирована'))
            .catch(() => fallbackCopy(text));
        return;
    }

    // 1) Сначала пробуем в буфер
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
            .then(() => showToast('Ссылка скопирована'))
            .catch(() => fallbackCopy(text));
        return;
    }

    // 2) Потом системный шаринг
    if (navigator.share) {
        navigator.share({ title: 'Flade Games', text, url })
            .catch(() => fallbackCopy(text));
        return;
    }

    // 3) Крайний случай
    fallbackCopy(text);
}

function unpackProfile(str) {
    try {
        str = str.replace(/-/g,'+').replace(/_/g,'/');
        while (str.length % 4) str += '=';
        const bytes = Uint8Array.from(atob(str), c => c.charCodeAt(0));
        const data = JSON.parse(new TextDecoder().decode(bytes));
        return data && data.nickname ? data : null;
    } catch(e) { return null; }
}

/* ============================================================
   ADMIN (с установкой уровня)
   ============================================================ */
let adminUnlocked = false;
let adminTapCount = 0;
let adminTapTimer = null;

let adminPassCache = '';
async function openAdmin() {
    const p = prompt('Введите пароль администратора:');
    if (p === null) return;
    const ok = window.adminCheck ? await window.adminCheck(p.trim()) : false;
    if (!ok) {
        showToast('Неверный пароль', '', '⚠️');
        return;
    }
    adminUnlocked = true;
    adminPassCache = p.trim();
    showAdminPanel();
}

function showAdminPanel() {
    const m = $('adminModal'); if (m) { m.style.display = 'flex'; return; }
    const modal = document.createElement('div');
    modal.id = 'adminModal';
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    modal.innerHTML = `
        <div class="modal-content">
            <div class="gamehead">
                <h2>🛠 Админ-панель</h2>
                <button class="btn secondary" id="adminCloseBtn">✕</button>
            </div>
            <p style="color:var(--muted);font-size:13px;margin:0 0 16px 0">Доступ разрешён.</p>

            <div class="setting-row" style="margin:12px 0">
                <div class="setting-info">
                    <label>МОНЕТЫ</label>
                    <span>Текущий баланс: ${getCoins()}</span>
                </div>
                <div class="setting-control">
                    <input id="adminCoinsInput" type="number" value="${getCoins()}" style="width:100px;padding:6px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--text);text-align:center;">
                    <button class="btn secondary" id="adminSetCoinsBtn" style="padding:8px 12px;font-size:13px;">Установить</button>
                </div>
            </div>

            <div class="setting-row" style="margin:12px 0">
                <div class="setting-info">
                    <label>УРОВЕНЬ</label>
                    <span>Установить любой уровень (1–999)</span>
                </div>
                <div class="setting-control">
                    <input id="adminLevelInput" type="number" min="1" max="999" value="${getLevel()}"
                           style="width:80px;padding:6px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--text);text-align:center;">
                    <button class="btn secondary" id="adminSetLevelBtn" style="padding:8px 12px;font-size:13px;">Установить</button>
                </div>
            </div>

            <div class="setting-row" style="margin:12px 0">
                <div class="setting-info">
                    <label>ПРЕМИУМ</label>
                    <span>Включить / выключить премиум</span>
                </div>
                <div class="setting-control">
                    <button class="btn secondary" id="adminPremiumBtn" style="padding:8px 12px;font-size:13px;">${profile.premium ? 'Выключить' : 'Включить'}</button>
                </div>
            </div>

            <div class="setting-row" style="margin:12px 0">
                <div class="setting-info">
                    <label>ДОСТИЖЕНИЯ</label>
                    <span>Выдать все достижения</span>
                </div>
                <div class="setting-control">
                    <button class="btn secondary" id="adminUnlockAchBtn" style="padding:8px 12px;font-size:13px;">Выдать все</button>
                </div>
            </div>

            <div class="setting-row" style="margin:12px 0;flex-direction:column;align-items:stretch;gap:8px">
                <div class="setting-info">
                    <label>ФОНЫ ИГРОКА</label>
                    <span>Убрать купленные фоны игры у игрока по нику</span>
                </div>
                <input id="adminSkinNick" type="text" placeholder="Ник игрока" style="padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--text);">
                <select id="adminSkinGame" style="padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--text);">${Object.values(CATEGORIES).flatMap(c => c.games).map(g => `<option value="${g.id}">${g.name || g.id}</option>`).join('')}</select>
                <input id="adminSkinKey" type="text" placeholder="Один фон (необязательно), например city" style="padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--text);">
                <button class="btn secondary" id="adminRemoveSkinsBtn" style="padding:8px 12px;font-size:13px;">Убрать фоны</button>
            </div>

            <button class="btn secondary" id="adminCloseBtn2" style="width:100%;margin-top:15px;">Закрыть</button>
        </div>
    `;
    document.body.appendChild(modal);

    const closeBtns = modal.querySelectorAll('#adminCloseBtn, #adminCloseBtn2');
    closeBtns.forEach(b => b.onclick = () => modal.remove());

    const setCoinsBtn = modal.querySelector('#adminSetCoinsBtn');
    if (setCoinsBtn) {
        setCoinsBtn.onclick = () => {
            const inp = modal.querySelector('#adminCoinsInput');
            let n = parseInt(inp ? inp.value : '0', 10);
            if (!Number.isFinite(n)) n = 0;
            profile.coins = Math.max(0, n);
            saveProfile(); renderProfile(); updateCoinBadge();
            showToast('FCoins установлены: ' + profile.coins, '', '🪙');
        };
    }

    const setLevelBtn = modal.querySelector('#adminSetLevelBtn');
    if (setLevelBtn) {
        setLevelBtn.onclick = () => {
            const inp = modal.querySelector('#adminLevelInput');
            let lvl = parseInt(inp ? inp.value : '1', 10);
            if (!Number.isFinite(lvl)) lvl = 1;
            lvl = Math.max(1, Math.min(999, lvl));
            profile.xp = (lvl - 1) * 350;
            saveProfile(); renderProfile();
            showToast('Уровень установлен: ' + lvl, '', '⭐');
        };
    }

    const premBtn = modal.querySelector('#adminPremiumBtn');
    if (premBtn) {
        premBtn.onclick = async () => {
            if (!window.adminPlayerPremium) { showToast('Недоступно', 'Войдите в аккаунт', '⚠️'); return; }
            const on = !profile.premium;
            const res = await window.adminPlayerPremium(adminPassCache, on);
            if (res !== 'ok') { showToast('Ошибка', res, '⚠️'); return; }
            premBtn.textContent = profile.premium ? 'Выключить' : 'Включить';
            showToast('Премиум: ' + (profile.premium ? 'вкл на 30 дней' : 'выкл'), '', '👑');
            renderProfile();
        };
    }

    const achBtn = modal.querySelector('#adminUnlockAchBtn');
    if (achBtn) {
        achBtn.onclick = () => {
            if (typeof ACHIEVEMENTS !== 'undefined' && Array.isArray(ACHIEVEMENTS)) {
                ACHIEVEMENTS.forEach(a => profile.achievements[a.id] = true);
            }
            saveProfile(); renderProfile();
            showToast('Все достижения выданы', '', '🏆');
        };
    }

    const skinsBtn = modal.querySelector('#adminRemoveSkinsBtn');
    if (skinsBtn) {
        skinsBtn.onclick = async () => {
            const nick = (modal.querySelector('#adminSkinNick').value || '').trim();
            const game = modal.querySelector('#adminSkinGame').value;
            const key = (modal.querySelector('#adminSkinKey').value || '').trim() || null;
            if (!nick) { showToast('Укажи ник игрока', '', '⚠️'); return; }
            if (!window.sb) { showToast('Нет связи с сервером', '', '⚠️'); return; }
            const { data, error } = await window.sb.rpc('admin_remove_skins', { p_pass: adminPassCache, p_nick: nick, p_game: game, p_key: key });
            if (error) { showToast('Ошибка: ' + error.message, '', '⚠️'); return; }
            if (data && data.error) { showToast(data.error === 'not_found' ? 'Игрок не найден' : 'Нет доступа', '', '⚠️'); return; }
            showToast(`Убрано фонов: ${data.removed}`, nick, '🎨');
        };
    }
}

function initAdminTrigger() {
    const trigger = $('adminSecretTrigger'); if (!trigger) return;
    trigger.addEventListener('click', () => {
        adminTapCount++;
        clearTimeout(adminTapTimer);
        adminTapTimer = setTimeout(() => { adminTapCount = 0; }, 1500);
        if (adminTapCount >= 5) {
            adminTapCount = 0;
            openAdmin();
        }
    });
}

function toggleFullscreen() {
    if (window.FLADE_IN_APP) return;
    const doc = document.documentElement;
    if (!document.fullscreenElement) {
        if (doc.requestFullscreen) {
            doc.requestFullscreen().catch(() => {});
        } else if (doc.webkitRequestFullscreen) {
            doc.webkitRequestFullscreen();
        } else if (doc.msRequestFullscreen) {
            doc.msRequestFullscreen();
        }
    } else {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        else if (document.msExitFullscreen) document.msExitFullscreen();
    }
}

function updateFullscreenBtn() {
    const btn = document.getElementById('fullscreenBtn');
    if (!btn) return;
    const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
    btn.textContent = isFs ? '✕' : '⛶';
    btn.title = isFs ? 'Выйти из полноэкранного' : 'На весь экран';
}

document.addEventListener('fullscreenchange', updateFullscreenBtn);
document.addEventListener('webkitfullscreenchange', updateFullscreenBtn);
// Кнопка полного экрана: срабатывает сразу на касание (даже во время прокрутки)
(() => { const fb = $('fullscreenBtn'); if (!fb) return;
  fb.addEventListener('click', e => { e.stopPropagation(); toggleFullscreen(); });
})();
['fullscreenchange','webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, () => { const b = $('fullscreenBtn'); if (b) b.classList.toggle('active', !!document.fullscreenElement); }));
document.addEventListener('msfullscreenchange', updateFullscreenBtn);

// Полный экран при первом касании на любой странице
(function() {
    if (window.FLADE_IN_APP) return;
    const goFs = (ev) => {
        if (ev && ev.target && ev.target.closest && ev.target.closest('#fullscreenBtn')) return; // кнопку обрабатывает сама
        const el = document.documentElement;
        const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
        if (!isFs) {
            const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
            if (req) {
                try {
                    const res = req.call(el);
                    if (res && res.catch) res.catch(() => {});
                } catch (e) {}
            }
        }
    };
    document.addEventListener('pointerdown', goFs, { capture: true });
    document.addEventListener('touchstart', goFs, { capture: true });
})();

function openSharedProfile(data) {
    if (!data) return;
    const modal = $('sharedProfileModal'); if (!modal) return;
    const banner = $('sharedBanner');
    if (banner) {
        if (data.bannerImage) {
            banner.className = 'profile-banner custom';
            banner.style.backgroundImage = `url(${data.bannerImage})`;
        } else {
            banner.className = 'profile-banner banner-' + (data.banner || 1);
            banner.style.backgroundImage = '';
        }
    }
    const av = $('sharedAvatar');
    if (av) { av.textContent = data.avatar || data.nickname.charAt(0).toUpperCase() || '?'; av.className = 'profile-avatar avatar-frame-' + (data.frame || 0); }
    const nm = $('sharedName'); if (nm) { nm.textContent = data.nickname; applyNicknameGradient(nm, data.nicknameGradient || ''); }
    const sub = $('sharedSubtitle'); if (sub) {
        if (data.title === 'legenda_ny') sub.innerHTML = '<div class="profile-title">🎄 Легенда Нового Года</div>';
        else if (data.title === 'premium') sub.innerHTML = '<div class="profile-title">👑 Премиум</div>';
        else if (data.title === 'vip') sub.innerHTML = '<div class="profile-title" style="color:#5da9ff;border-color:#5da9ff;">💎 VIP</div>';
        else if (data.title === 'pro') sub.innerHTML = '<div class="profile-title" style="color:#ff7a59;border-color:#ff7a59;">🔥 PRO</div>';
        else sub.textContent = 'Профиль Flade Games';
    }
    if ($('sharedGames')) $('sharedGames').textContent = data.gamesPlayed || 0;
    const recs = data.records || {};
    const entries = Object.entries(recs).filter(([,v]) => Number.isFinite(v));
    if ($('sharedRecords')) $('sharedRecords').textContent = entries.length;
    if ($('sharedLevel')) $('sharedLevel').textContent = data.level || 1;
    const list = $('sharedRecordsList');
    if (list) {
        list.innerHTML = '';
        if (!entries.length) { list.innerHTML = '<div class="empty-records">Рекордов пока нет</div>'; }
        else {
            const names = t('gameNames');
            const order = ['snake','2048','memory','dodge','flappy','tetris','doodle','ttt','pong','breakout','puzzle15','poker','durak','koz','blackjack','wordle','checkers'];
            entries.sort((a,b) => order.indexOf(a[0]) - order.indexOf(b[0])).forEach(([k,v]) => {
                const row = document.createElement('div'); row.className = 'record-row';
                const l = document.createElement('span'); const s = document.createElement('span');
                l.textContent = names[k] || k;
                s.textContent = (k==='memory') ? v+' '+t('moves') : (k==='ttt' ? v+' '+t('wins') : v);
                row.append(l,s); list.appendChild(row);
            });
        }
    }
    modal.style.display = 'flex';
    Haptic.light();
}

function hideSharedProfile() { const m = $('sharedProfileModal'); if (m) m.style.display = 'none'; }

function checkSharedProfileFromUrl() {
    try {
        const params = new URLSearchParams(location.search);
        const u = params.get('u');
        if (u) {
            history.replaceState(null, '', location.pathname);
            const tryOpen = (n) => { if (window.openFriendProfile) window.openFriendProfile(u); else if (n < 40) setTimeout(() => tryOpen(n + 1), 150); };
            tryOpen(0);
            return;
        }
        const p = params.get('p');
        if (!p) return;
        const data = unpackProfile(p);
        if (data) openSharedProfile(data);
        history.replaceState(null, '', location.pathname);
    } catch(e){}
}

async function resetProfile() {
    const msg = currentLang === 'en' ? 'Reset profile? All records will be lost.' : 'Сбросить профиль? Все рекорды будут удалены.';
    if (!(await window.gameConfirm(msg))) return;
    profile = JSON.parse(JSON.stringify(defaultProfile));
    try { Object.keys(localStorage).forEach(k => { if (k.startsWith('flade-')) localStorage.removeItem(k); }); } catch(e){}
    volumeLevel = 1;
    updateProfileButton(); renderProfile(); initVolume(); applyAvatarBg();
    showToast(t('resetDone'), '', '🗑️');
    Sound.click();
}

/* ============================================================
   THEMES / ABOUT / VOLUME
   ============================================================ */
function showAbout(){ const m = $('aboutModal'); if(m) m.style.display='flex'; Haptic.light(); }
function hideAbout(){ const m = $('aboutModal'); if(m) m.style.display='none'; }

const themeSelect = $('themeSelect');
function setTheme(theme) {
    if (['retro', 'forest', 'toxic', 'dracula'].includes(theme) && !profile.unlockedThemes.includes(theme)) {
        showToast('Тема не открыта', 'Купи её в магазине', '🛒');
        if (themeSelect) themeSelect.value = localStorage.getItem('flade-theme-v200') || 'auto';
        return;
    }
    let finalTheme = theme;
    if (theme === 'auto') finalTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.body.dataset.theme = finalTheme;
    if (themeSelect) themeSelect.value = theme;
    try { localStorage.setItem('flade-theme-v200', theme); } catch(e){}
}
function updateThemeOptions() {
    const sel = document.getElementById('themeSelect');
    if (!sel) return;
    sel.querySelectorAll('option').forEach(o => {
        if (['retro', 'forest', 'toxic', 'dracula'].includes(o.value)) {
            const unlocked = profile.unlockedThemes.includes(o.value);
            const item = SHOP_ITEMS.find(i => i.type === 'theme' && i.value === o.value);
            const price = item ? item.price : 500;
            const labels = {
                retro: '📼 Retro',
                forest: '🌲 Forest',
                toxic: '☢ Toxic',
                dracula: '🧛 Dracula'
            };
            o.disabled = !unlocked;
            o.textContent = labels[o.value] + (unlocked ? '' : ` (${price} FCoins)`);
        }
    });
}

try { const s = localStorage.getItem('flade-theme-v200'); if (s) setTheme(s); else setTheme('auto'); } catch(e){ setTheme('auto'); }
if (themeSelect) themeSelect.addEventListener('change', () => { setTheme(themeSelect.value); try { profile.theme = localStorage.getItem('flade-theme-v200') || 'auto'; saveProfile(); } catch (e) {} Haptic.light(); });
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (localStorage.getItem('flade-theme-v200') === 'auto') setTheme('auto'); });

function initVolume() {
    const vr = $('volumeRange'); const vv = $('volumeValue');
    if (!vr) return;
    vr.value = Math.round(volumeLevel*100);
    if (vv) vv.textContent = Math.round(volumeLevel*100)+'%';
    if (vr.dataset.bound === '1') return;
    vr.dataset.bound = '1';
    let timer = null;
    vr.addEventListener('input', () => {
        volumeLevel = Math.max(0, Math.min(1, Number(vr.value)/100));
        if (vv) vv.textContent = Math.round(volumeLevel*100)+'%';
        clearTimeout(timer);
        timer = setTimeout(() => { try { localStorage.setItem('flade-volume', String(volumeLevel)); } catch(e){} }, 200);
    });
}
initVolume();

const langSelect = $('langSelect');
if (langSelect) { langSelect.value = currentLang; langSelect.addEventListener('change', () => { currentLang = langSelect.value; try { localStorage.setItem('flade-lang', currentLang); } catch(e){} applyLanguage(); Haptic.light(); }); }

/* ============================================================
   CATEGORIES
   ============================================================ */
const CATEGORIES = {
    arcade: { icon:'🕹️', titleKey:'catArcade', games: [
        {id:'snake',  emoji:'🐍', name:'Neon Snake',  descRu:'Классическая змейка в неоновом стиле.', descEn:'Classic neon snake.'},
        {id:'flappy', emoji:'🐤', name:'Flappy Bird', descRu:'Пролетай между трубами.', descEn:'Fly through pipes.'},
        {id:'doodle', emoji:'🦘', name:'Doodle Jump', descRu:'Прыгай вверх. Пружины и пропеллер помогают!', descEn:'Jump up. Springs and propellers help!'},
        {id:'dodge',  emoji:'🪐', name:'Orbit Dodge', descRu:'Уклоняйся от препятствий.', descEn:'Dodge obstacles.'},
        {id:'breakout',emoji:'🧱', name:'Arkanoid',   descRu:'Разбей все блоки. Тапни по полю для запуска.', descEn:'Break all blocks. Tap to launch.'}
    ]},
    puzzle: { icon:'🧩', titleKey:'catPuzzle', games: [
        {id:'2048',   emoji:'🔢', name:'2048',            descRu:'Собери плитку 2048.', descEn:'Reach the 2048 tile.'},
        {id:'memory', emoji:'🧠', name:'Memory Match',    descRu:'Найди все пары. 4×4 / 6×6 / 8×8.', descEn:'Find all pairs. 4×4 / 6×6 / 8×8.'},
        {id:'tetris', emoji:'🧱', name:'Tetris',          descRu:'Собирай линии.', descEn:'Clear lines.'},
        {id:'ttt',    emoji:'❌⭕',name:'Tic-tac-toe',    descRu:'Сыграй против ИИ.', descEn:'Play vs AI.'},
        {id:'puzzle15', emoji:'🔢', name:'Пятнашки',      descRu:'Собери числа от 1 до 15.', descEn:'Slide tiles 1 to 15.'},
        {id:'wordle', emoji:'🟩', name:'Вордли',          descRu:'Угадай слово за 6 попыток. RU/EN.', descEn:'Guess the word in 6 tries. RU/EN.'},
        {id:'checkers', emoji:'⚫', name:'Шашки',         descRu:'Классические шашки против ИИ.', descEn:'Classic checkers vs AI.'}
    ]},
    classic: { icon:'🎯', titleKey:'catClassic', games: [
        {id:'pong', emoji:'🏓', name:'Pong', descRu:'Классика против ИИ.', descEn:'Classic vs AI.'}
    ]},
    cards: { icon:'🃏', titleKey:'catCards', games: [
        {id:'poker', emoji:'♠️', name:'Покер (Холдем)', descRu:'Техасский холдем против трёх ИИ. Фишки — только для игры.', descEn:'Texas Hold\'em vs 3 AI. Chips are for fun only.'},
        {id:'durak', emoji:'🃏', name:'Дурак',           descRu:'Подкидной дурак против ИИ. 36 карт.', descEn:'Podkidnoy Durak vs AI. 36 cards.'},
        {id:'koz',   emoji:'🐐', name:'Козёл',           descRu:'Командная игра 2 на 2. 36 карт.', descEn:'Team game 2v2. 36 cards.'},
        {id:'blackjack', emoji:'🎴', name:'Блэкджек',    descRu:'Набери 21 и обыграй дилера.', descEn:'Get 21 and beat the dealer.'}
    ]}
};
let activeGameCategory = null;
let lastOpenedCategory = null;

function playRandomGame() {
    const allGames = [];
    Object.values(CATEGORIES).forEach(cat => cat.games.forEach(g => allGames.push(g.id)));
    if (allGames.length === 0) return;
    const randomId = allGames[Math.floor(Math.random() * allGames.length)];
    openGame(randomId);
    Sound.click(); Haptic.medium();
}

function switchScreen(hideId, showId) {
    const hideEl = $(hideId); const showEl = $(showId);
    if (hideEl && hideEl.style.display !== 'none') {
        hideEl.classList.add('screen-exit');
        setTimeout(() => {
            hideEl.style.display = 'none'; hideEl.classList.remove('screen-exit');
            if (showEl) {
                showEl.style.display = showId === 'categoryScreen' || showId === 'gamePanel' ? 'block' : (showId === 'categoriesScreen' ? 'block' : 'flex');
                showEl.classList.remove('screen-anim'); void showEl.offsetWidth; showEl.classList.add('screen-anim');
            }
        }, 200);
    } else {
        if (hideEl) hideEl.style.display = 'none';
        if (showEl) {
            showEl.style.display = showId === 'categoryScreen' || showId === 'gamePanel' ? 'block' : (showId === 'categoriesScreen' ? 'block' : 'flex');
            showEl.classList.remove('screen-anim'); void showEl.offsetWidth; showEl.classList.add('screen-anim');
        }
    }
}

function openCategory(key) {
    const cat = CATEGORIES[key]; if (!cat) return;
    lastOpenedCategory = key;
    const titleEl = $('categoryTitle'); if(titleEl) titleEl.textContent = `${cat.icon} ${t(cat.titleKey)}`;
    const grid = $('categoryGames'); if(!grid) return;
    grid.innerHTML = '';
    grid.classList.remove('animate-in'); void grid.offsetWidth; grid.classList.add('animate-in');
    cat.games.forEach((g, idx) => {
        const card = document.createElement('article');
        card.className = 'card game-card stagger-item';
        card.style.animationDelay = (idx * 70) + 'ms';
        const desc = currentLang === 'en' ? g.descEn : g.descRu;
        const isLocked = !!g.price && !profile.premium && !profile.unlockedGames.includes(g.id);
        const btnText = isLocked ? `🔒 ${g.price} FCoins` : t('play');
        card.innerHTML = `<div class="emoji">${g.emoji}</div><h2>${g.name}</h2><p>${desc}</p><button class="btn" style="${isLocked?'background:rgba(244,211,94,.15);color:#f4d35e;border:1px solid rgba(244,211,94,.5)':''}">${btnText}</button>`;
        card.querySelector('button').onclick = () => openGame(g.id, key);
        grid.appendChild(card);
    });
    const currentVisible = ['categoriesScreen','gamePanel'].find(id => $(id).style.display !== 'none' && $(id).style.display !== '');
    switchScreen(currentVisible || 'categoriesScreen', 'categoryScreen');
    Sound.click(); Haptic.light();
}

function backToCategories() { stopCurrentGame(); activeGame = null; const cur = ['categoryScreen','gamePanel'].find(id=>$(id).style.display!=='none'); switchScreen(cur||'categoryScreen','categoriesScreen'); window.scrollTo({top:0,behavior:'smooth'}); Haptic.light(); }
function stopCurrentGame() { if (typeof cleanupGame === 'function') cleanupGame(); cleanupGame = null; }
function openGame(id, categoryKey) {
    const game = Object.values(CATEGORIES).flatMap(c => c.games).find(g => g.id === id);
    if (game && game.price && !profile.premium && !profile.unlockedGames.includes(id)) {
        buyShopItem('game-' + id);
        return;
    }
    stopCurrentGame(); activeGame = id;
    activeGameCategory = categoryKey || null;
    registerGameLaunch(id);
    applySkin(id);
    const bonusNow = (window.FLADE_EVENTS || []).some(e => e.bonus_game === id);
    if (bonusNow) showToast('Бонусная игра', 'Сегодня двойные FCoins и опыт', '🎁');
    const cur = ['categoriesScreen','categoryScreen'].find(id=>$(id).style.display!=='none');
    switchScreen(cur||'categoryScreen', 'gamePanel');
    const launchers = {
        snake: startSnake, '2048': start2048, memory: () => startMemory(4), dodge: startDodge,
        flappy: startFlappy, tetris: startTetris, doodle: startDoodle, ttt: startTTT,
        pong: () => openModePicker('pong'), breakout: startBreakout, puzzle15: startPuzzle15, poker: startPoker, durak: startDurak, koz: startKoz,
        blackjack: startBlackjack, wordle: startWordle, checkers: () => openModePicker('checkers')
    };
    if (launchers[id]) launchers[id]();
    Sound.click(); Haptic.light();
    window.scrollTo({top:0,behavior:'smooth'});
}
function openModePicker(id) {
    const panel = $('gamePanel');
    const title = id === 'pong' ? '🏓 Пинг понг' : '⚫ Шашки';
    panel.innerHTML = `
        <div class="gamehead"><h2>${title}</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div style="display:grid;gap:12px;margin-top:12px">
            <button class="btn" onclick="startGameMode('${id}','offline')">🤖 Против ИИ</button>
            <button class="btn secondary" onclick="startGameMode('${id}','online')">🌐 Играть онлайн</button>
        </div>`;
}
function startGameMode(id, mode) {
    if (mode === 'online') {
        window.location.href = id === 'pong' ? 'pong.html' : 'checkers.html';
        return;
    }
    if (id === 'pong') startPong(); else startCheckers();
}
function back() { stopCurrentGame(); activeGame = null; if (activeGameCategory) openCategory(activeGameCategory); else backToCategories(); window.scrollTo({top:0,behavior:'smooth'}); }

function applyLanguage() {
    const hero = document.querySelector('.hero');
    if (hero) {
        const e = hero.querySelector('.eyebrow'); if (e) e.textContent = t('heroEyebrow');
        const h = hero.querySelector('h1'); if (h) h.innerHTML = `${t('heroTitle1')} <span>${t('heroTitle2')}</span>`;
        const p = hero.querySelector('p'); if (p) p.textContent = t('heroSub');
    }
    document.querySelectorAll('.category-card').forEach(card => {
        const key = card.dataset.cat; const cat = CATEGORIES[key];
        if (!cat) return;
        const tEl = card.querySelector('.category-title'); const sEl = card.querySelector('.category-sub');
        if (tEl) tEl.textContent = t(cat.titleKey);
        if (sEl) sEl.textContent = t('gamesCount')(cat.games.length);
    });
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (key) el.textContent = t(key);
    });
    const premiumBtn = $('premiumPageBtn');
    if (premiumBtn) premiumBtn.textContent = t('premiumShopLink');
    const backToCatBtn = document.querySelector('#categoryScreen .category-header .btn');
    if (backToCatBtn) backToCatBtn.textContent = t('backToCategories');
    if (lastOpenedCategory && $('categoryScreen').style.display !== 'none') openCategory(lastOpenedCategory);
    if ($('profileModal').style.display === 'flex') renderProfile();
}

/* ============================================================
   SHOP
   ============================================================ */
const SHOP_ITEMS = [
    { id:'frame-12', type:'frame', value:12, price:250, emoji:'🌈', name:'Радужная рамка', desc:'Без премиума — за FCoins. Если первым купить премиум, рамка откроется автоматически' },
    { id:'frame-13', type:'frame', value:13, price:300, emoji:'⬚', name:'Пунктирная рамка', desc:'Рамка аватарки с пунктиром' },
    { id:'frame-14', type:'frame', value:14, price:350, emoji:'◎', name:'Двойная рамка', desc:'Двойная рамка аватарки' },
    { id:'frame-15', type:'frame', value:15, price:250, emoji:'⁙', name:'Точечная рамка', desc:'Рамка аватарки из точек' },
    { id:'banner-9', type:'banner_style', value:9, price:750, emoji:'🟫', name:'Баннер: коричнево-чёрный', desc:'Градиент от коричневого к чёрному' },
    { id:'decor-tree', type:'decor', value:'tree', price:200, emoji:'🎄', name:'Украшение: Ёлка', desc:'Ёлка на баннер профиля' },
    { id:'decor-gem', type:'decor', value:'gem', price:200, emoji:'💎', name:'Украшение: Кристалл', desc:'Кристалл на баннер профиля' },
    { id:'decor-heart', type:'decor', value:'heart', price:200, emoji:'❤️', name:'Украшение: Сердце', desc:'Сердце на баннер профиля' },
    { id:'decor-crown', type:'decor', value:'crown', price:200, emoji:'👑', name:'Украшение: Корона', desc:'Корона на баннер профиля' },
    { id:'decor-gift', type:'decor', value:'gift', price:200, emoji:'🎁', name:'Украшение: Подарок', desc:'Подарок на баннер профиля' },
    { id:'theme-retro', type:'theme', value:'retro', price:750, emoji:'📼', name:'Тема: Retro', desc:'Ретро-оформление в стиле старых экранов' },
    { id:'theme-forest', type:'theme', value:'forest', price:700, emoji:'🌲', name:'Тема: Forest', desc:'Спокойная природная зелёная тема' },
    { id:'theme-toxic', type:'theme', value:'toxic', price:650, emoji:'☢️', name:'Тема: Toxic', desc:'Кислотно-зелёная тема оформления' },
    { id:'theme-dracula', type:'theme', value:'dracula', price:700, emoji:'🧛', name:'Тема: Dracula', desc:'Тёмно-бордовая тема оформления' },
    { id:'title-vip', type:'title', value:'vip', price:350, emoji:'💎', name:'Титул: VIP', desc:'Особый статус VIP в профиле' },
    { id:'title-pro', type:'title', value:'pro', price:300, emoji:'🔥', name:'Титул: PRO', desc:'Особый статус PRO в профиле' },
    { id:'banner-custom', type:'banner', value:'custom', price:1000, emoji:'🖼️', name:'Баннер профиля', desc:'Свой баннер + фоны на выбор' }
];

// Фоны игр: покупаются в магазине, применяются при запуске игры
const GAME_SKINS = [
    { key:'grid', game:'snake', name:"Неон-сетка", price:250, css:'linear-gradient(160deg,#05131f,#0f3d4a)' },
    { key:'lava', game:'snake', name:"Лава", price:300, css:'linear-gradient(160deg,#2a0a05,#7a1f0a)' },
    { key:'sunset', game:'flappy', name:"Закат", price:200, css:'linear-gradient(160deg,#ff9a5a,#ff5e87)' },
    { key:'night', game:'flappy', name:"Ночное небо", price:250, css:'linear-gradient(160deg,#0b1d3a,#1f3f77)' },
    { key:'mint', game:'flappy', name:"Мятная роса", price:300, css:'linear-gradient(160deg,#7fe3c2,#2aa9a0)' },
    { key:'space', game:'doodle', name:"Космос", price:250, css:'linear-gradient(160deg,#100833,#3b1a7a)' },
    { key:'forest', game:'doodle', name:"Лес", price:300, css:'linear-gradient(160deg,#1e4d2b,#5fae6e)' },
    { key:'stars', game:'dodge', name:"Звёздное поле", price:200, css:'linear-gradient(160deg,#02030a,#1a1f40)' },
    { key:'nebula', game:'dodge', name:"Туманность", price:250, css:'linear-gradient(160deg,#2a0f3d,#7a2b8a)' },
    { key:'ice', game:'dodge', name:"Синий лёд", price:300, css:'linear-gradient(160deg,#06224a,#2b7bb9)' },
    { key:'brick', game:'breakout', name:"Кирпичная стена", price:200, css:'linear-gradient(160deg,#2b1a12,#6b3b25)' },
    { key:'neon', game:'breakout', name:"Неон", price:250, css:'linear-gradient(160deg,#050510,#1d0d3f)' },
    { key:'glass', game:'breakout', name:"Стекло", price:300, css:'linear-gradient(160deg,#0f2730,#2c6d7a)' },
    { key:'choco', game:'2048', name:"Шоколад", price:300, css:'linear-gradient(160deg,#3b2517,#7a4a2c)' },
    { key:'velvet', game:'memory', name:"Бархат", price:200, css:'linear-gradient(160deg,#2a0b14,#6b1d33)' },
    { key:'emerald', game:'memory', name:"Изумруд", price:300, css:'linear-gradient(160deg,#0a2f1f,#1f7a4d)' },
    { key:'night', game:'tetris', name:"Ночной", price:200, css:'linear-gradient(160deg,#0a0d1f,#1f2a5a)' },
    { key:'synth', game:'tetris', name:"Синтвейв", price:250, css:'linear-gradient(160deg,#2a0a3d,#c0307a)' },
    { key:'bamboo', game:'tetris', name:"Бамбук", price:300, css:'linear-gradient(160deg,#1c3a1a,#6fa35a)' },
    { key:'chalk', game:'ttt', name:"Мел", price:200, css:'linear-gradient(160deg,#1e2a2f,#3e5560)' },
    { key:'podium', game:'ttt', name:"Подиум", price:300, css:'linear-gradient(160deg,#2d1f4d,#6a4fb0)' },
    { key:'wood', game:'puzzle15', name:"Дерево", price:200, css:'linear-gradient(160deg,#4a2f1d,#8b5e34)' },
    { key:'aqua', game:'puzzle15', name:"Аква", price:300, css:'linear-gradient(160deg,#0b3c5d,#1d7aa6)' },
    { key:'midnight', game:'wordle', name:"Полночь", price:250, css:'linear-gradient(160deg,#0d1b2a,#1b3a5c)' },
    { key:'forest', game:'wordle', name:"Лес", price:300, css:'linear-gradient(160deg,#14331f,#2f6b3f)' },
    { key:'wood', game:'checkers', name:"Дерево", price:200, css:'linear-gradient(160deg,#3b2314,#7b4a27)' },
    { key:'neon', game:'checkers', name:"Неон", price:300, css:'linear-gradient(160deg,#080814,#2a1050)' },
    { key:'court', game:'pong', name:"Корт", price:200, css:'linear-gradient(160deg,#0c4a2f,#1f7a4a)' },
    { key:'night', game:'pong', name:"Ночь", price:250, css:'linear-gradient(160deg,#06061a,#1c1c4d)' },
    { key:'fire', game:'pong', name:"Огонь", price:300, css:'linear-gradient(160deg,#4d0f0f,#c2401b)' },
    { key:'felt', game:'poker', name:"Зелёное сукно", price:200, css:'linear-gradient(160deg,#0b3d1f,#156b36)' },
    { key:'bordeaux', game:'poker', name:"Бордо", price:250, css:'linear-gradient(160deg,#3d0b17,#7a1a2e)' },
    { key:'gold', game:'poker', name:"Чёрное золото", price:300, css:'linear-gradient(160deg,#111111,#4a3a10)' },
    { key:'village', game:'durak', name:"Деревенский", price:200, css:'linear-gradient(160deg,#2c2418,#5c4a30)' },
    { key:'bluetable', game:'durak', name:"Синий стол", price:250, css:'linear-gradient(160deg,#0b1f3d,#1d4a7a)' },
    { key:'red', game:'durak', name:"Красный", price:300, css:'linear-gradient(160deg,#3d0a0a,#8a1f1f)' },
    { key:'emerald', game:'koz', name:"Изумруд", price:200, css:'linear-gradient(160deg,#062a1a,#0f5a3a)' },
    { key:'antique', game:'koz', name:"Старинный", price:250, css:'linear-gradient(160deg,#2a1f0a,#6b5020)' },
    { key:'nightk', game:'koz', name:"Ночной", price:300, css:'linear-gradient(160deg,#080a1a,#1a2050)' },
    { key:'casino', game:'blackjack', name:"Казино", price:200, css:'linear-gradient(160deg,#0a2a18,#17583a)' },
    { key:'royal', game:'blackjack', name:"Королевский", price:250, css:'linear-gradient(160deg,#2a0a2a,#6a1a6a)' },
    { key:'goldbj', game:'blackjack', name:"Золото", price:300, css:'linear-gradient(160deg,#1a1405,#5c4a12)' },
];
function skinById(id) { return GAME_SKINS.find(s => 'skin-' + s.game + '-' + s.key === id); }
function activeSkinFor(gid) {
    const key = (profile.skins || {})[gid];
    return key ? GAME_SKINS.find(s => s.game === gid && s.key === key) : null;
}
GAME_SKINS.forEach(s => SHOP_ITEMS.push({ id:'skin-'+s.game+'-'+s.key, type:'skin', value:s.game+':'+s.key, price:s.price, emoji:'🎨', name:s.name, desc:'Фон для игры: '+s.game }));

let premiumReturnScreen = 'categoriesScreen';
function openPremiumPage() {
    const current = ['categoriesScreen','categoryScreen','gamePanel'].find(id => $(id) && $(id).style.display !== 'none') || 'categoriesScreen';
    premiumReturnScreen = current;
    hideShop();
    if (typeof hideShopSub === 'function') hideShopSub();
    const hero = $('hero'); if (hero) hero.style.display = 'none';
    switchScreen(current, 'premiumScreen');
    applyLanguage();
    // Инициализируем частицы после показа страницы: canvas уже имеет реальные размеры.
    requestAnimationFrame(() => {
        selectPremiumPlan(selectedPremiumPlanIndex);
        setupPremiumParticles();
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    Haptic.light();
}
function closePremiumPage() {
    const hero = $('hero'); if (hero) hero.style.display = '';
    switchScreen('premiumScreen', premiumReturnScreen || 'categoriesScreen');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    Haptic.light();
}
const PREMIUM_PLAN_OPTIONS = [
    {key:'day',nameKey:'premiumPlanDay',durationKey:'premiumPlanDayDuration',name:'На день',duration:'1 день',price:1000},
    {key:'week',nameKey:'premiumPlanWeek',durationKey:'premiumPlanWeekDuration',name:'На неделю',duration:'7 дней',price:5000},
    {key:'three_weeks',nameKey:'premiumPlanThreeWeeks',durationKey:'premiumPlanThreeWeeksDuration',name:'На 3 недели',duration:'21 день',price:9000},
    {key:'month',nameKey:'premiumPlanMonth',durationKey:'premiumPlanMonthDuration',name:'На месяц',duration:'30 дней',price:15000}
];
const PREMIUM_LAST_INDEX = PREMIUM_PLAN_OPTIONS.length - 1;
let selectedPremiumPlanIndex = 1;
let premiumParticleFrame = 0;
function setupPremiumParticles() {
    const picker = document.querySelector('.premium-plan-picker');
    const hero = document.querySelector('.premium-hero-card');
    if (!picker || !hero) return;
    const slider = $('premiumPlanSlider');
    const heroCanvas = hero.querySelector('.premium-hero-particle-canvas');
    const pickerCanvas = picker.querySelector('.premium-particle-canvas');
    if (!slider || !heroCanvas || !pickerCanvas || !heroCanvas.getContext || !pickerCanvas.getContext) return;
    if (picker.dataset.particlesReady === '1') {
        picker.dataset.particleLevel = String(selectedPremiumPlanIndex);
        return;
    }
    picker.dataset.particlesReady = '1';
    const heroCtx = heroCanvas.getContext('2d');
    const pickerCtx = pickerCanvas.getContext('2d');
    if (!heroCtx || !pickerCtx) return;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heroCounts = [10,15,24,33];
    const config = [{rate:2.5,speed:.38,size:.9,life:850,glow:2},{rate:8,speed:.62,size:1.35,life:1050,glow:4},{rate:17,speed:.92,size:1.8,life:1250,glow:7},{rate:31,speed:1.25,size:2.25,life:1450,glow:11}];
    const heroParticles = [], sliderParticles = [];
    let last = 0, accumulator = 0, hw = 1, hh = 1, pw = 1, ph = 1, dpr = 1;
    function fit(canvas,ctx) {
        const r=canvas.parentElement.getBoundingClientRect();
        const w=Math.max(1,r.width),h=Math.max(1,r.height);
        canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
        ctx.setTransform(dpr,0,0,dpr,0,0);
        return {w,h};
    }
    function resize() {
        dpr=Math.min(window.devicePixelRatio||1,1.5);
        const h=fit(heroCanvas,heroCtx),p=fit(pickerCanvas,pickerCtx);
        hw=h.w;hh=h.h;pw=p.w;ph=p.h;
    }
    function seedHero(count) {
        heroParticles.length=0;
        for(let i=0;i<count;i++){
            const angle=Math.random()*Math.PI*2,dist=12+Math.random()*Math.max(hw,hh)*.48;
            const speed=.22+Math.random()*.55;
            heroParticles.push({x:hw/2+Math.cos(angle)*dist,y:hh/2+Math.sin(angle)*dist,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,size:.8+Math.random()*1.5,alpha:.35+Math.random()*.5});
        }
    }
    function seedSlider() {
        sliderParticles.length=0;
        for(let i=0;i<4;i++){
            const angle=Math.random()*Math.PI*2;
            sliderParticles.push({x:pw/2,y:ph/2,vx:Math.cos(angle)*(.22+Math.random()*.3),vy:Math.sin(angle)*(.22+Math.random()*.3),size:.8+Math.random()*.8,alpha:.35+Math.random()*.35});
        }
    }
    function sliderOrigin() {
        const a=picker.getBoundingClientRect(),b=slider.getBoundingClientRect(),v=Number(slider.value)||0,m=Math.max(1,Number(slider.max)||3);
        return {x:b.left-a.left+12+(b.width-24)*(v/m),y:b.top-a.top+b.height/2};
    }
    function frame(now) {
        premiumParticleFrame=requestAnimationFrame(frame);
        const visible=document.visibilityState==='visible';
        const hr=hero.getBoundingClientRect(),pr=picker.getBoundingClientRect();
        const heroVisible=visible&&hr.width>0&&hr.height>0&&hr.bottom>0&&hr.top<innerHeight;
        const pickerVisible=visible&&pr.width>0&&pr.height>0&&pr.bottom>0&&pr.top<innerHeight;
        heroCtx.clearRect(0,0,hw,hh);
        pickerCtx.clearRect(0,0,pw,ph);
        if(!heroVisible&&!pickerVisible){last=now;return;}
        const dt=last?Math.min(50,now-last):16;last=now;
        if(heroVisible){
            const count=heroCounts[selectedPremiumPlanIndex];
            while(heroParticles.length<count) {
                const a=Math.random()*Math.PI*2,s=.25+Math.random()*.55;
                heroParticles.push({x:hw/2,y:hh/2,vx:Math.cos(a)*s,vy:Math.sin(a)*s,size:.8+Math.random()*1.5,alpha:.35+Math.random()*.5});
            }
            while(heroParticles.length>count)heroParticles.pop();
            for(const q of heroParticles){
                q.x+=q.vx*dt*.06;q.y+=q.vy*dt*.06;
                if(q.x<0||q.x>hw||q.y<0||q.y>hh){const a=Math.random()*Math.PI*2,s=.25+Math.random()*.55;q.x=hw/2;q.y=hh/2;q.vx=Math.cos(a)*s;q.vy=Math.sin(a)*s;}
                heroCtx.beginPath();heroCtx.arc(q.x,q.y,q.size,0,Math.PI*2);
                heroCtx.fillStyle='rgba(202,180,255,'+q.alpha+')';heroCtx.shadowBlur=9;heroCtx.shadowColor='#a78bfa';heroCtx.fill();
            }
            heroCtx.shadowBlur=0;
        }
        if(pickerVisible){
            const c=config[selectedPremiumPlanIndex],origin=sliderOrigin();
            accumulator+=dt*c.rate/1000;
            while(accumulator>=1){accumulator-=1;const a=Math.random()*Math.PI*2,s=c.speed*(.65+Math.random()*.9);sliderParticles.push({x:origin.x,y:origin.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,age:0,life:c.life*(.7+Math.random()*.6),size:c.size*(.45+Math.random()*.4),hue:265+(Math.random()-.5)*35});}
            for(let i=sliderParticles.length-1;i>=0;i--){
                const q=sliderParticles[i];q.age+=dt;
                if(q.age>=q.life){sliderParticles.splice(i,1);continue;}
                q.x+=q.vx*dt*.06;q.y+=q.vy*dt*.06;q.vx*=.997;q.vy*=.997;
                const fade=1-q.age/q.life;
                pickerCtx.globalAlpha=fade*.72;pickerCtx.fillStyle='hsla('+q.hue+',100%,78%,1)';pickerCtx.shadowColor='#a78bfa';pickerCtx.shadowBlur=c.glow*fade;
                pickerCtx.beginPath();pickerCtx.arc(q.x,q.y,q.size,0,Math.PI*2);pickerCtx.fill();
            }
            pickerCtx.globalAlpha=1;pickerCtx.shadowBlur=0;
        }
    }
    resize();
    seedHero(heroCounts[selectedPremiumPlanIndex]);seedSlider();
    if('ResizeObserver'in window){const ro=new ResizeObserver(()=>{resize();seedHero(heroCounts[selectedPremiumPlanIndex]);seedSlider();});ro.observe(hero);ro.observe(picker);}
    else window.addEventListener('resize',()=>{resize();seedHero(heroCounts[selectedPremiumPlanIndex]);seedSlider();},{passive:true});
    picker.dataset.particleLevel=String(selectedPremiumPlanIndex);
    if(!reduceMotion)premiumParticleFrame=requestAnimationFrame(frame);
}
function selectPremiumPlan(index) {
    selectedPremiumPlanIndex = Math.max(0,Math.min(PREMIUM_LAST_INDEX,Number(index)||0));
    const plan = PREMIUM_PLAN_OPTIONS[selectedPremiumPlanIndex];
    const slider = $('premiumPlanSlider');
    if (slider) slider.style.setProperty('--slider-fill',(selectedPremiumPlanIndex*100/PREMIUM_LAST_INDEX)+'%');
    const name = $('premiumSelectedName'), duration = $('premiumSelectedDuration'), price = $('premiumSelectedPrice');
    if (name) { name.dataset.i18n=plan.nameKey; name.textContent=t(plan.nameKey)||plan.name; }
    if (duration) { duration.dataset.i18n=plan.durationKey; duration.textContent=t(plan.durationKey)||plan.duration; }
    if (price) {
        price.innerHTML=plan.price.toLocaleString('ru-RU')+' <small>FCoins</small>';
        price.classList.remove('premium-selected-animate'); void price.offsetWidth; price.classList.add('premium-selected-animate');
    }
    if (duration) {
        duration.classList.remove('premium-selected-animate'); void duration.offsetWidth; duration.classList.add('premium-selected-animate');
    }
    const picker=document.querySelector('.premium-plan-picker');
    if(picker)picker.dataset.particleLevel=String(selectedPremiumPlanIndex);
    setupPremiumParticles();
    const dots=document.querySelectorAll('.premium-plan-dots span');
    dots.forEach((dot,i)=>dot.classList.toggle('is-selected',i===selectedPremiumPlanIndex));
    const scale=document.querySelectorAll('.premium-plan-scale span');
    scale.forEach((item,i)=>item.classList.toggle('is-current',i===selectedPremiumPlanIndex));
}
function buySelectedPremiumPlan() { return buyPremiumPlan(PREMIUM_PLAN_OPTIONS[selectedPremiumPlanIndex].key); }
function togglePremiumBenefit(button) {
    const item=button.closest('.premium-benefit-accordion');
    if (!item) return;
    const panel=item.querySelector('.premium-benefit-panel');
    const opening=panel.hidden;
    if(opening){
        panel.hidden=false;
        requestAnimationFrame(()=>{item.classList.add('is-open');});
    }else{
        item.classList.remove('is-open');
        window.setTimeout(()=>{if(!item.classList.contains('is-open'))panel.hidden=true;},360);
    }
    button.setAttribute('aria-expanded',String(opening));
    button.querySelector('i').textContent=opening?'⌃':'⌄';
    if (typeof Haptic!=='undefined'&&Haptic.light) Haptic.light();
}
async function buyPremiumPlan(plan) {
    if (typeof window.buyPremium !== 'function') {
        showToast('Покупки недоступны', 'Попробуй обновить страницу', '⚠️');
        return;
    }
    await window.buyPremium(plan);
}

function openShop() {
    const m = document.getElementById('shopModal');
    if (!m) { console.error('shopModal not found'); return; }
    // Keep the shop overlay outside transformed/stacked app containers.
    if (m.parentElement !== document.body) document.body.appendChild(m);
    m.style.position = 'fixed';
    m.style.inset = '0';
    m.style.zIndex = '10000';
    m.style.display = 'flex';
    m.style.visibility = 'visible';
    m.style.opacity = '1';
    m.style.pointerEvents = 'auto';
    m.setAttribute('aria-hidden', 'false');
    try {
        if (typeof renderShop === 'function') renderShop();
        else console.error('renderShop is unavailable');
    } catch (error) {
        console.error('Shop render failed:', error);
        if (typeof showToast === 'function') showToast('Магазин открыт с ошибкой загрузки', 'Обнови страницу и попробуй снова', '⚠️');
    }
    if (typeof Haptic !== 'undefined' && Haptic.light) Haptic.light();
}
window.openShop = openShop;
function hideShop() { const m = $('shopModal'); if (m) m.style.display = 'none'; }
function isOwnedItem(item) {
    if (item.type === 'game') return profile.premium || profile.unlockedGames.includes(item.value);
    if (item.type === 'frame') return item.value === 12 ? (profile.premium || !!profile.frame12Owned) : (profile.framesOwned || []).includes(item.value);
    if (item.type === 'premium') return profile.premium;
    if (item.type === 'banner_style') return (profile.unlockedBanners || []).includes(item.value);
    if (item.type === 'decor') return (profile.unlockedDecor || []).includes(item.value);
    if (item.type === 'theme') return profile.unlockedThemes.includes(item.value);
    if (item.type === 'title') return profile.unlockedTitles.includes(item.value);
    if (item.type === 'banner') return profile.bannerUnlocked;
    if (item.type === 'skin') return profile.unlockedSkins.includes(item.id);
    return false;
}
function shopCard(item) {
    const owned = isOwnedItem(item);
    const div = document.createElement('div');
    div.className = 'shop-item' + (owned ? ' owned' : '');
    let action;
    if (item.type === 'skin') {
        const [gid, key] = item.value.split(':');
        const chosen = (profile.skins || {})[gid] === key;
        action = owned
            ? `<button class="btn" style="width:100%;padding:8px;font-size:12px" onclick="buyShopItem('${item.id}')">${chosen ? '✔ Выбрано' : 'Выбрать'}</button>`
            : `<button class="btn" style="width:100%;padding:8px;font-size:12px" onclick="buyShopItem('${item.id}')">${item.price} FCoins</button>`;
    } else {
        action = owned
            ? `<div class="shop-price" style="color:var(--accent)">✔ Получено</div>`
            : `<button class="btn" style="width:100%;padding:8px;font-size:12px" onclick="buyShopItem('${item.id}')">${item.price} FCoins</button>`;
    }
    div.innerHTML = `
        <div class="shop-emoji">${item.emoji}</div>
        <div class="shop-name">${item.name}</div>
        <div class="shop-desc">${item.desc}</div>
        ${action}`;
    return div;
}
// Блоки категорий магазина; по нажатию открывается отдельное окно
const SHOP_CATS = [
    { title: '✨ Рамки', items: i => i.type === 'frame' },
    { title: '🎨 Темы', items: i => i.type === 'theme' },
    { title: '🏷️ Титулы', items: i => i.type === 'title' },
    { title: '🖼️ Баннер', items: i => i.type === 'banner' || i.type === 'banner_style' || i.type === 'decor' }
];
function renderShop() {
    const grid = $('shopGrid'); if (!grid) return;
    grid.innerHTML = '';
    updateCoinBadge();
    const block = (title, sub, onclick) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'shop-block';
        b.innerHTML = `<div class="shop-block-title"><span>${title}</span><span class="shop-block-arrow" aria-hidden="true">›</span></div><div class="shop-block-sub">${sub}</div>`;
        b.onclick = onclick;
        grid.appendChild(b);
    };
    for (const cat of SHOP_CATS) {
        const items = SHOP_ITEMS.filter(i => cat.items(i) && i.type !== 'skin');
        const owned = items.filter(isOwnedItem).length;
        block(cat.title, owned + '/' + items.length + ' куплено', () => openShopSub(cat.title, items));
    }
    for (const gid of [...new Set(GAME_SKINS.map(s => s.game))]) {
        const items = SHOP_ITEMS.filter(i => i.type === 'skin' && i.value.split(':')[0] === gid);
        const owned = items.filter(isOwnedItem).length;
        block('🎨 ' + (GAME_TITLE[gid] || gid), 'Фоны: ' + owned + '/' + items.length, () => openShopSub('Фоны: ' + (GAME_TITLE[gid] || gid), items));
    }
    if (window.shopSubOpen) openShopSub(window.shopSubTitle, window.shopSubItems, true);
}
function openShopSub(title, items, silent) {
    window.shopSubTitle = title; window.shopSubItems = items;
    const m = $('shopSubModal'); if (!m) return;
    $('shopSubTitle').textContent = title;
    const grid = $('shopSubGrid'); grid.innerHTML = '';
    items.forEach(i => grid.appendChild(shopCard(i)));
    if (!silent) { m.style.display = 'flex'; window.shopSubOpen = true; Haptic.light(); }
}
function hideShopSub() { const m = $('shopSubModal'); if (m) m.style.display = 'none'; window.shopSubOpen = false; }
function buyGenericItem(item) {
    if (isOwnedItem(item)) {
        if (item.type === 'frame') { profile.frame = item.value; saveProfile(); updateProfileAvatar(); showToast('Рамка выбрана', item.name, '🖼️'); }
        else if (item.type === 'banner_style') { profile.banner = item.value; profile.bannerImage = ''; saveProfile(); renderProfile(); showToast('Баннер выбран', item.name, '🖼️'); }
        else { toggleDecor(item.value); }
        renderShop(); return;
    }
    if (getCoins() < item.price) { showToast('Недостаточно FCoins', `Нужно ${item.price - getCoins()} FCoins`, '⚠️'); return; }
    addCoins(-item.price, 'Покупка: ' + item.name);
    if (item.type === 'frame') { if (item.value === 12) profile.frame12Owned = true; else profile.framesOwned.push(item.value); }
    else if (item.type === 'banner_style') profile.unlockedBanners.push(item.value);
    else if (item.type === 'decor') profile.unlockedDecor.push(item.value);
    saveProfile(); Sound.win(); Haptic.heavy();
    showToast('Куплено!', item.name, '✅');
    renderShop();
    refreshCustomizationIfOpen();
}
function buyShopItem(id) {
    const item = SHOP_ITEMS.find(i => i.id === id);
    if (!item) return;
    if (['frame', 'banner_style', 'decor'].includes(item.type)) { buyGenericItem(item); return; }
    if (item.type === 'skin') {
        const [gid, key] = item.value.split(':');
        if (profile.unlockedSkins.includes(item.id)) {
            profile.skins[gid] = key; saveProfile(); applySkin(gid);
            showToast('Фон выбран', item.name, '🎨'); renderShop(); return;
        }
        if (getCoins() < item.price) { showToast('Недостаточно FCoins', `Нужно ${item.price - getCoins()} FCoins`, '⚠️'); return; }
        addCoins(-item.price, 'Покупка: ' + item.name);
        profile.unlockedSkins.push(item.id);
        profile.skins[gid] = key;
        saveProfile(); applySkin(gid);
        Sound.win(); Haptic.heavy();
        showToast('Фон куплен!', item.name, '✅');
        renderShop();
        return;
    }

    if (item.type === 'theme') {
        if (profile.unlockedThemes.includes(item.value)) { showToast('Уже куплено', '', '✔'); return; }
        if (getCoins() < item.price) { showToast('Недостаточно FCoins', `Нужно ${item.price - getCoins()} FCoins`, '⚠️'); return; }
        addCoins(-item.price, 'Покупка: ' + item.name);
        profile.unlockedThemes.push(item.value);
        saveProfile();
        Sound.win(); Haptic.heavy();
        showToast('Тема открыта!', item.name, '✅');
        setTheme(item.value);
        updateThemeOptions();
        renderShop();
        return;
    }

    if (item.type === 'title') {
        if (profile.unlockedTitles.includes(item.value)) { showToast('Уже куплено', '', '✔'); return; }
        if (getCoins() < item.price) { showToast('Недостаточно FCoins', `Нужно ${item.price - getCoins()} FCoins`, '⚠️'); return; }
        addCoins(-item.price, 'Покупка: ' + item.name);
        profile.unlockedTitles.push(item.value);
        saveProfile();
        Sound.win(); Haptic.heavy();
        showToast('Титул открыт!', item.name, '✅');
        renderShop();
        return;
    }

    if (item.type === 'banner') {
        if (profile.bannerUnlocked) { showToast('Уже куплено', '', '✔'); return; }
        if (getCoins() < item.price) { showToast('Недостаточно FCoins', `Нужно ${item.price - getCoins()} FCoins`, '⚠️'); return; }
        addCoins(-item.price, 'Покупка: ' + item.name);
        profile.bannerUnlocked = true;
        saveProfile();
        Sound.win(); Haptic.heavy();
        showToast('Баннер открыт!', item.name, '✅');
        renderShop();
        return;
    }

    if (item.type === 'game' && (profile.premium || profile.unlockedGames.includes(item.value))) { showToast('Уже открыто', '', '✔'); return; }
    if (item.type === 'premium' && profile.premium) { showToast('Премиум уже куплен', '', '👑'); return; }
    if (getCoins() < item.price) { showToast('Недостаточно FCoins', `Нужно ${item.price - getCoins()} FCoins`, '⚠️'); return; }

    addCoins(-item.price, 'Покупка: ' + item.name);
    if (item.type === 'game') { if (!profile.unlockedGames.includes(item.value)) profile.unlockedGames.push(item.value); }
    if (item.type === 'premium') { profile.premium = true; }

    saveProfile();
    Sound.win(); Haptic.heavy();
    showToast('Куплено!', item.name, '✅');
    renderShop();
   if (lastOpenedCategory && $('categoryScreen').style.display !== 'none') {
        openCategory(lastOpenedCategory);
    }
}

/* ============================================================
   ACHIEVEMENTS
   ============================================================ */
const ACHIEVEMENTS = [
    { id:'first_game', title:'Первый шаг', desc:'Запусти любую игру', icon:'🎮' },
    { id:'snake_10', title:'Змейка-новичок', desc:'Набери 10 очков в Змейке', icon:'🐍' },
    { id:'snake_50', title:'Змейка-мастер', desc:'Набери 50 очков в Змейке', icon:'🐍' },
    { id:'pong_win', title:'Теннисист', desc:'Победи ИИ в Понге', icon:'🏓' },
    { id:'flappy_10', title:'Летчик', desc:'Пролети 10 труб', icon:'🐤' },
    { id:'tetris_1000', title:'Строитель', desc:'Набери 1000 очков в Тетрисе', icon:'🧱' },
    { id:'ttt_win', title:'Тактик', desc:'Победи в Крестиках-ноликах', icon:'❌⭕' },
    { id:'doodle_100', title:'Прыгун', desc:'Набери 100 высоты в Doodle Jump', icon:'🦘' },
    { id:'breakout_win', title:'Разрушитель', desc:'Набери 300 очков в Arkanoid', icon:'🧱' },
    { id:'puzzle15_solve', title:'Пятнашки', desc:'Собери Пятнашки', icon:'🔢' },
    { id:'memory_win', title:'Память', desc:'Собери все пары в Memory', icon:'🧠' },
    { id:'coins_100', title:'Копилка', desc:'Накопи 100 FCoins', icon:'🪙' },
    { id:'coins_500', title:'Богач', desc:'Накопи 500 FCoins', icon:'💰' },
    { id:'premium', title:'Премиум', desc:'Купи премиум', icon:'👑' }
];

function checkAchievements(game, score) {
    normalizeProfile();
    let unlocked = false;
    if (!profile.achievements.first_game && profile.gamesPlayed > 0) { profile.achievements.first_game = true; unlocked = true; }
    if (game === 'snake' && score >= 10 && !profile.achievements.snake_10) { profile.achievements.snake_10 = true; unlocked = true; }
    if (game === 'snake' && score >= 50 && !profile.achievements.snake_50) { profile.achievements.snake_50 = true; unlocked = true; }
    if (game === 'pong' && score > 0 && !profile.achievements.pong_win) { profile.achievements.pong_win = true; unlocked = true; }
    if (game === 'flappy' && score >= 10 && !profile.achievements.flappy_10) { profile.achievements.flappy_10 = true; unlocked = true; }
    if (game === 'tetris' && score >= 1000 && !profile.achievements.tetris_1000) { profile.achievements.tetris_1000 = true; unlocked = true; }
    if (game === 'ttt' && score > 0 && !profile.achievements.ttt_win) { profile.achievements.ttt_win = true; unlocked = true; }
    if (game === 'doodle' && score >= 100 && !profile.achievements.doodle_100) { profile.achievements.doodle_100 = true; unlocked = true; }
    if (game === 'breakout' && score >= 300 && !profile.achievements.breakout_win) { profile.achievements.breakout_win = true; unlocked = true; }
    if (game === 'puzzle15' && !profile.achievements.puzzle15_solve) { profile.achievements.puzzle15_solve = true; unlocked = true; }
    if (game === 'memory' && score >= 1 && !profile.achievements.memory_win) { profile.achievements.memory_win = true; unlocked = true; }
    if (getCoins() >= 100 && !profile.achievements.coins_100) { profile.achievements.coins_100 = true; unlocked = true; }
    if (getCoins() >= 500 && !profile.achievements.coins_500) { profile.achievements.coins_500 = true; unlocked = true; }
    if (profile.premium && !profile.achievements.premium) { profile.achievements.premium = true; unlocked = true; }

    if (unlocked) {
        saveProfile();
        Sound.win();
        spawnConfetti();
        showToast('Достижение получено!', 'Проверь вкладку 🏆', '🏆');
    }
}

function openAchievements() {
    const modal = $('achievementsModal');
    if (modal) {
        modal.style.display = 'flex';
        modal.setAttribute('aria-hidden', 'false');
    }
    const list = $('achievementsList');
    if (!list) return;
    list.innerHTML = '';
    normalizeProfile();
    const unlocked = ACHIEVEMENTS.filter(ach => !!profile.achievements[ach.id]).length;
    const summary = document.createElement('section');
    summary.className = 'achievement-summary';
    const percent = ACHIEVEMENTS.length ? Math.round(unlocked / ACHIEVEMENTS.length * 100) : 0;
    summary.innerHTML = `
        <div class="achievement-summary-top"><span>Открыто достижений</span><strong>${unlocked} / ${ACHIEVEMENTS.length}</strong></div>
        <div class="achievement-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${ACHIEVEMENTS.length}" aria-valuenow="${unlocked}" aria-label="Открытые достижения"><span style="width:${percent}%"></span></div>
        <div class="achievement-summary-foot">${percent}% завершено</div>
    `;
    list.appendChild(summary);
    ACHIEVEMENTS.forEach((ach, index) => {
        const isUnlocked = !!profile.achievements[ach.id];
        const div = document.createElement('div');
        div.className = 'record-row achievement-row' + (isUnlocked ? ' is-unlocked' : ' is-locked');
        div.style.setProperty('--achievement-index', index);
        div.innerHTML = `
            <div class="achievement-row-main">
                <span class="achievement-icon">${ach.icon}</span>
                <div class="achievement-copy">
                    <div class="achievement-title">${ach.title}</div>
                    <div class="achievement-description">${ach.desc}</div>
                </div>
            </div>
            <span class="achievement-state" aria-label="${isUnlocked ? 'Открыто' : 'Закрыто'}">${isUnlocked ? '✓' : '🔒'}</span>
        `;
        list.appendChild(div);
    });
}
function hideAchievements() {
    const m = $('achievementsModal');
    if (m) m.style.display = 'none';
}

/* ============================================================
   TREE
   ============================================================ */
const TREE_HOST = 'https://tree.fladegames.us.ci/';
const TREE_COLORS = { classic:['#1e7a3a','#2a9d4f'], snowy:['#1b6b36','#f4f8ff'], spruce:['#1f5f6b','#2f8aa0'] };
const TREE_TYPES = ['ornament','garland','star','gift'];
let pendingTreeOpen = false;

function treeKey() { return 'flade-tree-' + profile.nickname; }
function packTree(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = ''; bytes.forEach(c => bin += String.fromCharCode(c));
    return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function sanitizeTree(d) {
    if (!d || d.v !== 1 || !Array.isArray(d.items)) return null;
    const clamp = (n,a,b) => Math.min(b, Math.max(a, Number(n) || 0));
    return {
        v: 1, t: Number(d.t) || 0,
        tree: TREE_COLORS[d.tree] ? d.tree : 'classic',
        garland: typeof d.garland === 'string' ? d.garland : null,
        items: d.items.slice(0,150)
            .filter(i => i && TREE_TYPES.includes(i.type) && typeof i.kind === 'string')
            .map((i,n) => ({ id: n+1, type: i.type, kind: i.kind.slice(0,16), x: clamp(i.x,0,1), y: clamp(i.y,0,1), s: clamp(i.s,.4,3) }))
    };
}
function unpackTree(str) {
    try {
        str = str.replace(/-/g,'+').replace(/_/g,'/');
        while (str.length % 4) str += '=';
        const bytes = Uint8Array.from(atob(str), c => c.charCodeAt(0));
        return sanitizeTree(JSON.parse(new TextDecoder().decode(bytes)));
    } catch(e) { return null; }
}
function getTree() { try { return sanitizeTree(JSON.parse(localStorage.getItem(treeKey()))); } catch(e) { return null; } }
function openTreeEditor() {
    let url = TREE_HOST + '?user=' + encodeURIComponent(profile.nickname)
        + '&back=' + encodeURIComponent('https://fladegames.us.ci/')
        + '&lang=' + currentLang;
    const tr = getTree();
    if (tr) url += '#tree=' + packTree(tr);
    Haptic.light();
    location.href = url;
}
function treeSVG(name, garland) {
    const [c1,c2] = TREE_COLORS[name] || TREE_COLORS.classic;
    const tier = (y,w,h,c) => `<polygon points="${150-w/2},${y+h} 150,${y} ${150+w/2},${y+h}" fill="${c}"/>`;
    // Снег: верхняя половина яруса, граница посередине с неровным краем
    const snowCap = (y,w,h) => {
        const Y0 = y + h*0.5;
        const half = Y => (w/2)*(Y-y)/h;
        const dy = [4,-5,7,-2,5,-6,3,-4];
        const xr = 150 + half(Y0), xl = 150 - half(Y0), n = dy.length + 1;
        let d = `M150 ${y-1} L${xr.toFixed(1)} ${Y0}`;
        dy.forEach((o,k) => {
            const x = xr - (xr-xl)*(k+1)/n;
            d += ` L${x.toFixed(1)} ${(Y0+o).toFixed(1)}`;
        });
        d += ` L${xl.toFixed(1)} ${Y0} Z`;
        return `<path d="${d}" fill="#f7fbff" stroke="#d3e6f7" stroke-width="1" stroke-linejoin="round"/>`;
    };
    const snowy = name === 'snowy';
    let svg = `<svg viewBox="0 0 300 400"><rect x="135" y="340" width="30" height="40" fill="#6b4226"/>`
        + tier(230,240,120,c1);
    if (snowy) svg += snowCap(230,240,120);
    svg += tier(140,190,120,c2);
    if (snowy) svg += snowCap(140,190,120);
    svg += tier(60,140,110,c1);
    if (snowy) {
        svg += snowCap(60,140,110);
        svg += `<ellipse cx="150" cy="384" rx="125" ry="13" fill="#eaf4ff"/>`
            +  `<ellipse cx="90" cy="378" rx="30" ry="8" fill="#f7fbff"/><ellipse cx="215" cy="379" rx="34" ry="9" fill="#f7fbff"/>`
            +  `<circle cx="60" cy="90" r="2" fill="#fff" opacity=".8"/><circle cx="245" cy="140" r="2.4" fill="#fff" opacity=".8"/>`
            +  `<circle cx="40" cy="220" r="1.8" fill="#fff" opacity=".7"/><circle cx="262" cy="260" r="2" fill="#fff" opacity=".7"/>`;
    }
    if (garland) svg += swagSVG(garland);
    return svg + `</svg>`;
}
const GPAL = {'g-warm':['#ffd54a','#ffb300','#fff2a8'], 'g-color':['#ff4d4d','#ffd54a','#4ddb6b','#4da6ff'], 'g-ice':['#bfe9ff','#ffffff','#8fd3ff']};
const GARCS = [[110, 34, 22],[196, 48, 28],[312, 84, 34]];
function swagSVG(kind){
    const pal = GPAL[kind]; if(!pal) return '';
    let out = '', k = 0;
    GARCS.forEach(([y0, a, b])=>{
        const line = [];
        for (let i=0;i<=60;i++){ const th = Math.PI*i/60; line.push([150 - a*Math.cos(th), y0 + b*Math.sin(th)]); }
        out += `<path d="${line.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('')}" fill="none" stroke="#2f2f2f" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`;
        const total = line.reduce((s,q,i)=> i ? s + Math.hypot(q[0]-line[i-1][0], q[1]-line[i-1][1]) : 0, 0);
        const n = Math.max(5, Math.round(total/15)), step = total/n;
        let acc = 0, next = step/2;
        for (let i=1;i<line.length;i++){
            acc += Math.hypot(line[i][0]-line[i-1][0], line[i][1]-line[i-1][1]);
            if (acc >= next){
                next += step;
                const x = line[i][0], y = line[i][1], c = pal[k++ % pal.length];
                out += `<circle cx="${x.toFixed(1)}" cy="${(y+3).toFixed(1)}" r="6" fill="${c}" opacity=".3"/>`
                     + `<ellipse cx="${x.toFixed(1)}" cy="${(y+3).toFixed(1)}" rx="3" ry="4" fill="${c}"/>`;
            }
        }
    });
    return out;
}
function renderTree() {
    const box = $('treePreview'), empty = $('treeEmpty'), del = $('treeDelBtn'), edit = $('treeEditBtn');
    if (!box) return;
    const tr = getTree();
    if (!tr) {
        box.style.display = 'none'; box.innerHTML = '';
        if (empty) empty.style.display = 'block';
        if (del) del.style.display = 'none';
        if (edit) edit.textContent = '🎄 Создать ёлку';
        return;
    }
    box.innerHTML = treeSVG(tr.tree, tr.garland);
    tr.items.forEach(it => {
        if (it.type === 'garland') return;
        const el = document.createElement('div');
        el.className = 'it'; el.textContent = it.kind;
        el.style.left = (it.x*100) + '%'; el.style.top = (it.y*100) + '%';
        el.style.setProperty('--s', it.s);
        box.appendChild(el);
    });
    box.style.display = 'block';
    if (empty) empty.style.display = 'none';
    if (del) del.style.display = '';
    if (edit) edit.textContent = '✏️ Редактировать';
}
// Окно ёлки в стиле игры (вместо системного prompt)
function treeDialog(opts) {
    const back = document.createElement('div');
    back.className = 'tree-dlg-back';
    back.innerHTML = '<div class="tree-dlg"><div class="tree-dlg-title"></div><textarea class="tree-dlg-input" spellcheck="false" autocapitalize="off"></textarea><div class="tree-dlg-btns"><button class="btn secondary tree-dlg-cancel">Отмена</button><button class="btn tree-dlg-ok"></button></div></div>';
    back.querySelector('.tree-dlg-title').textContent = opts.title;
    const ta = back.querySelector('.tree-dlg-input');
    ta.value = opts.value || ''; ta.readOnly = !!opts.readonly;
    back.querySelector('.tree-dlg-ok').textContent = opts.okText;
    const close = () => back.remove();
    back.querySelector('.tree-dlg-cancel').onclick = close;
    back.onclick = (e) => { if (e.target === back) close(); };
    back.querySelector('.tree-dlg-ok').onclick = () => { if (opts.onOk(ta.value, ta) !== false) close(); };
    document.body.appendChild(back);
    setTimeout(() => { ta.focus(); if (opts.readonly) ta.select(); }, 50);
}
// Окно подтверждения в стиле игры (вместо системного confirm)
window.gameConfirm = function (msg) {
    return new Promise(resolve => {
        const back = document.createElement('div');
        back.className = 'tree-dlg-back';
        back.innerHTML = '<div class="tree-dlg"><div class="tree-dlg-title">Подтверждение</div><div class="tree-dlg-text"></div><div class="tree-dlg-btns"><button class="btn secondary tree-dlg-cancel">Отмена</button><button class="btn tree-dlg-ok">Да</button></div></div>';
        back.querySelector('.tree-dlg-text').textContent = msg;
        const done = (v) => { back.remove(); resolve(v); };
        back.querySelector('.tree-dlg-cancel').onclick = () => done(false);
        back.querySelector('.tree-dlg-ok').onclick = () => done(true);
        back.onclick = (e) => { if (e.target === back) done(false); };
        document.body.appendChild(back);
    });
};
function importTree() {
    treeDialog({
        title: 'Импорт ёлки', okText: 'Импортировать', value: '',
        onOk: (raw) => {
            try {
                let code = raw.trim();
                const m = code.match(/#tree=([^&\s]+)/);
                if (m) code = m[1];
                code = code.replace(/-/g,'+').replace(/_/g,'/');
                while (code.length % 4) code += '=';
                const bytes = Uint8Array.from(atob(code), c => c.charCodeAt(0));
                const obj = sanitizeTree(JSON.parse(new TextDecoder().decode(bytes)));
                if (!obj) throw new Error('bad');
                localStorage.setItem(treeKey(), JSON.stringify(obj));
                renderTree(); Haptic.medium();
                showToast('Ёлка импортирована', '', '🎄');
                return true;
            } catch (e) {
                showToast('Не получилось', 'Проверь код ёлки', '⚠️');
                return false;
            }
        }
    });
}
function exportTree() {
    const tr = getTree();
    if (!tr) { showToast('Ёлки пока нет', 'Сначала создай её', '🎄'); return; }
    treeDialog({
        title: 'Экспорт ёлки', okText: 'Скопировать', value: packTree(tr), readonly: true,
        onOk: (code, ta) => {
            if (!(navigator.clipboard && navigator.clipboard.writeText)) { ta.select(); showToast('Скопируй код вручную', '', '📤'); return false; }
            navigator.clipboard.writeText(code)
                .then(() => showToast('Код ёлки скопирован', '', '📤'))
                .catch(() => { ta.select(); showToast('Скопируй код вручную', '', '📤'); });
            return true;
        }
    });
    Haptic.light();
}
function logoutAndClose() { hideAvatarPicker(); if (window.logout) window.logout(); }
async function deleteMyTree() {
   if (!(await window.gameConfirm('Удалить твою ёлку?'))) return;
    try { localStorage.removeItem(treeKey()); } catch(e){}
    bridgeCall({ type: 'del' });
    renderTree(); Haptic.medium();
}
function bridgeCall(msg, cb) {
    try {
        const fr = document.createElement('iframe');
        fr.style.display = 'none';
        let done = false;
        const finish = (data) => { if (done) return; done = true; window.removeEventListener('message', onMsg); fr.remove(); if (cb) cb(data); };
        const onMsg = (e) => { if (e.origin !== TREE_HOST.replace(/\/$/, '')) return; finish(e.data); };
        window.addEventListener('message', onMsg);
        fr.onload = () => { try { fr.contentWindow.postMessage(msg, TREE_HOST.replace(/\/$/, '')); } catch(e) { finish(null); } };
        fr.src = TREE_HOST + 'bridge.html?user=' + encodeURIComponent(profile.nickname);
        document.body.appendChild(fr);
        setTimeout(() => finish(null), 4000);
    } catch(e) { if (cb) cb(null); }
}
function syncTreeFromBridge() {
    bridgeCall({ type: 'get' }, (res) => {
        if (!res || res.type !== 'tree') return;
        const remote = sanitizeTree(res.data); if (!remote) return;
        const local = getTree();
        if (!local || remote.t > local.t) {
            try { localStorage.setItem(treeKey(), JSON.stringify(remote)); } catch(e){}
            renderTree();
        }
    });
}
function importTreeFromHash() {
    const m = location.hash.match(/^#tree=([\w-]+)$/); if (!m) return;
    const tr = unpackTree(m[1]);
    try { history.replaceState(null, '', location.pathname + location.search); } catch(e){}
    if (!tr) return;
    try { localStorage.setItem(treeKey(), JSON.stringify(tr)); pendingTreeOpen = true; } catch(e){}
}

function runLoadingScreen() {
    const screen = $('loadingScreen'), bar = $('loadingBar'), pct = $('loadingPercent');
    const stageEl = $('loadingStage'), memeEl = $('loadingMeme');
    if (!screen || !bar) { afterLoading(); return; }
    // Загрузка только при первом входе в этой вкладке: при возврате с других страниц сразу показываем игру
    try {
        if (sessionStorage.getItem('flade-booted')) { screen.style.display = 'none'; afterLoading(); return; }
        sessionStorage.setItem('flade-booted', '1');
    } catch (e) {}
    const MEMES = ['Гладим кота', 'Ищем ключи от сервера', 'Уже почти, честно'];
    // Интро-звук: ми–до–ми–соль при появлении иконки (уважает кнопку звука)
    try { Sound.intro(); } catch (e) {}
    // Сначала иконка по центру, через секунду она уезжает наверх и появляется загрузка
    setTimeout(() => screen.classList.add('shown'), 500);
    const withTimeout = (p, ms) => Promise.race([Promise.resolve(p).catch(() => {}), new Promise(r => setTimeout(r, ms))]);
    // Ждём, пока появится клиент Supabase (account.js), и заодно сессию игрока
    const waitAuth = () => new Promise(r => {
        let n = 0;
        const t = setInterval(() => {
            if ((window.sb && window.sb.auth) || ++n > 120) { clearInterval(t); r(); }
        }, 50);
    }).then(() => (window.sb && window.sb.auth) ? window.sb.auth.getSession() : null);
    // Картинки, которые уже есть в разметке, но ещё не загружены
    const waitImages = () => Promise.all([...document.images].filter(i => !i.complete)
        .map(i => new Promise(r => { i.onload = i.onerror = r; })));
    const stages = [
        { label: 'Подключаем сервер', run: () => withTimeout(waitAuth(), 8000) },
        { label: 'Загружаем профиль', run: () => { try { loadProfile(); } catch (e) {} return Promise.resolve(); } },
        { label: 'Расставляем ёлки', run: () => withTimeout(waitImages(), 6000) },
        { label: 'Включаем снег', run: () => withTimeout(document.fonts ? document.fonts.ready : null, 3000) },
        { label: 'Почти готово', run: () => Promise.resolve() }
    ];
    const total = stages.length;
    let done = 0, shown = 0, finished = false;
    let memeIdx = Math.floor(Math.random() * MEMES.length);
    if (memeEl) memeEl.textContent = MEMES[memeIdx];
    const memeTimer = setInterval(() => {
        memeIdx = (memeIdx + 1) % MEMES.length;
        if (memeEl) memeEl.textContent = MEMES[memeIdx];
    }, 1200);
    const setTarget = () => {
        const target = Math.round((done / total) * 100);
        if (stageEl) stageEl.textContent = done < total ? stages[done].label : 'Готово';
        return target;
    };
    // Полоска плавно догоняет реальный прогресс, никогда не уходит назад
    let target = setTarget();
    const tick = () => {
        if (finished) return;
        shown = Math.min(target, shown + Math.max(0.6, (target - shown) * 0.12));
        if (shown > 99 && done < total) shown = 99;
        bar.style.width = shown.toFixed(2) + '%';
        if (pct) pct.textContent = Math.floor(shown) + '%';
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    const start = performance.now();
    const finish = () => {
        if (finished) return; finished = true;
        clearInterval(memeTimer);
        bar.style.width = '100%'; if (pct) pct.textContent = '100%';
        if (stageEl) stageEl.textContent = 'Готово';
        setTimeout(() => { screen.classList.add('done'); setTimeout(() => { screen.style.display = 'none'; afterLoading(); }, 550); }, 220);
    };
    (async () => {
        for (const st of stages) {
            try { await st.run(); } catch (e) {}
            done++;
            target = setTarget();
            if (done === total) break;
        }
        // Минимум на экране, чтобы полоска не мелькала
        const wait = Math.max(0, 2000 - (performance.now() - start));
        setTimeout(() => { target = 100; shown = Math.max(shown, 0); setTimeout(finish, 300); }, wait);
    })();
    // Страховка: если что-то зависло, всё равно заходим в игру через 12 с
    setTimeout(finish, 12000);
}

// Запоминаем, где был пользователь, перед уходом на другую страницу (например, редактор ёлки)
function isModalOpen(id) { const m = $(id); return !!m && getComputedStyle(m).display !== 'none'; }
function saveReturnState() {
    try { sessionStorage.setItem('flade-return', JSON.stringify({ y: window.scrollY, p: isModalOpen('profileModal'), s: isModalOpen('shopModal'), t: Date.now() })); } catch (e) {}
}
function restoreReturnState(skipProfile) {
    let st = null;
    try { st = JSON.parse(sessionStorage.getItem('flade-return') || 'null'); sessionStorage.removeItem('flade-return'); } catch (e) {}
    if (!st || Date.now() - st.t > 30 * 60 * 1000) return;
    if (st.s) openShop(); else if (st.p && !skipProfile) openProfile();
    setTimeout(() => window.scrollTo(0, st.y || 0), 200);
}
window.addEventListener('pagehide', saveReturnState);

function afterLoading() {
    document.body.classList.add('ready');
    normalizeProfile();
    checkSharedProfileFromUrl();
    if (!pendingTreeOpen) restoreReturnState();
    if (pendingTreeOpen) { pendingTreeOpen = false; showToast('Ёлка сохранена!', 'Она в твоём профиле', '🎄'); openProfile(); return; }
    if (!profile.onboarded) setTimeout(() => startOnboarding(), 350);
}

/* ============================================================
   ONBOARDING
   ============================================================ */
const ONB_STEPS = [
    { sel: '#profileButton', side: 'bottom', titleKey: 'onb1Title', textKey: 'onb1Text' },
    { sel: '#themeSelect',   side: 'bottom', titleKey: 'onb2Title', textKey: 'onb2Text' },
    { sel: '#nyStreak',      side: 'top',    titleKey: 'onb3Title', textKey: 'onb3Text' },
    { sel: '#categoriesScreen .categories-grid', side: 'top', titleKey: 'onb4Title', textKey: 'onb4Text' }
];
let onbIndex = 0;
let onbCurrentTarget = null;
function startOnboarding() {
    if (profile.onboarded) return;
    onbIndex = 0;
    const overlay = $('onboarding'); if (!overlay) return;
    overlay.classList.add('show'); showOnboardingStep(); Haptic.light();
}
function showOnboardingStep() {
    const step = ONB_STEPS[onbIndex];
    if (!step) { endOnboarding(true); return; }
    const target = document.querySelector(step.sel);
    if (!target) { nextOnboardingStep(); return; }
    if (onbCurrentTarget) onbCurrentTarget.classList.remove('onb-highlight');
    onbCurrentTarget = target;
    target.classList.add('onb-highlight');
    target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    const popup = $('onbPopup'), label = $('onbStepLabel'), title = $('onbTitle'), text = $('onbText'), nextBtn = $('onbNext');
    if (label) label.textContent = `${currentLang==='en'?'STEP':'ШАГ'} ${onbIndex+1} / ${ONB_STEPS.length}`;
    if (title) title.textContent = onbTitleText(step.titleKey);
    if (text) text.textContent = onbTextText(step.textKey);
    if (nextBtn) nextBtn.textContent = onbIndex === ONB_STEPS.length-1 ? t('onbDone') : t('onbNext');
    setTimeout(() => positionOnboardingPopup(target, popup, step.side), 50);
}
function onbTitleText(key) {
    const ru = { onb1Title:'Профиль', onb2Title:'Темы', onb3Title:'Стрик', onb4Title:'Игры' };
    const en = { onb1Title:'Profile', onb2Title:'Themes', onb3Title:'Streak', onb4Title:'Games' };
    return (currentLang==='en'?en:ru)[key] || key;
}
function onbTextText(key) {
    const ru = { onb1Text:'Здесь твой ник, аватар, рамка и титул. Нажми — откроется кастомизация.', onb2Text:'Меняй тему оформления: авто, новогодняя, тёмная, светлая и другие.', onb3Text:'Заходи каждый день — счётчик стрика растёт. Не пропускай!', onb4Text:'Выбирай категорию: аркады, головоломки, классика или карточные. Удачи!' };
    const en = { onb1Text:'Your nickname, avatar, frame and title live here. Tap to customize.', onb2Text:'Switch themes: auto, new year, dark, light and more.', onb3Text:'Come back daily — your streak grows. Don\'t miss a day!', onb4Text:'Pick a category: arcade, puzzles, classic or cards. Good luck!' };
    return (currentLang==='en'?en:ru)[key] || key;
}
function positionOnboardingPopup(target, popup, side) {
    if (!popup) return;
    const r = target.getBoundingClientRect(), pr = popup.getBoundingClientRect(), margin = 18;
    let top, left;
    if (side === 'bottom') top = r.bottom + margin; else top = r.top - pr.height - margin;
    left = r.left + r.width/2 - pr.width/2;
    left = Math.max(10, Math.min(window.innerWidth - pr.width - 10, left));
    top = Math.max(10, Math.min(window.innerHeight - pr.height - 10, top));
    popup.style.top = top + 'px'; popup.style.left = left + 'px';
}
function nextOnboardingStep() { Haptic.light(); onbIndex++; if (onbIndex >= ONB_STEPS.length) { endOnboarding(true); return; } showOnboardingStep(); }
function skipOnboarding() { Haptic.light(); endOnboarding(true); }
function endOnboarding(completed) {
    if (onbCurrentTarget) { onbCurrentTarget.classList.remove('onb-highlight'); onbCurrentTarget = null; }
    const overlay = $('onboarding'); if (overlay) overlay.classList.remove('show');
    if (completed) { profile.onboarded = true; saveProfile(); }
}
window.addEventListener('resize', () => {
    const overlay = $('onboarding');
    if (overlay && overlay.classList.contains('show') && onbCurrentTarget) {
        const step = ONB_STEPS[onbIndex];
        if (step) positionOnboardingPopup(onbCurrentTarget, $('onbPopup'), step.side);
    }
});

/* ============================================================
   SWIPE / CARD UTILS / NY STREAK
   ============================================================ */
function addSwipe(el, callback) {
    if (!el) return;
    let touchStartX = 0, touchStartY = 0;
    el.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; touchStartY = e.changedTouches[0].screenY; }, {passive: true});
    el.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].screenX - touchStartX;
        const dy = e.changedTouches[0].screenY - touchStartY;
        const absX = Math.abs(dx), absY = Math.abs(dy);
        if (Math.max(absX, absY) < 30) return;
        if (absX > absY) callback(dx > 0 ? 'right' : 'left'); else callback(dy > 0 ? 'down' : 'up');
    }, {passive: true});
}

const SUITS = ['♠','♥','♦','♣'];
const SUIT_COLORS = { '♠':'black', '♣':'black', '♥':'red', '♦':'red' };
const RANKS36 = ['6','7','8','9','10','J','Q','K','A'];
const RANKS52 = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
function makeDeck(ranks) { const d=[]; for (const s of SUITS) for (const r of ranks) d.push({r,s}); return d; }
function shuffle(a) { for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function cardHTML(card, small=false, hidden=false, onClick='') {
    const sizeClass = small ? ' small' : '';
    const action = onClick ? ` role="button" tabindex="0" onclick="${onClick}"` : '';
    if (hidden) return `<div class="playing-card card-back hidden${sizeClass}" aria-label="Закрытая карта"${action}><span class="card-back-mark" aria-hidden="true">✦</span></div>`;
    const cls = SUIT_COLORS[card.s] === 'red' ? ' red' : '';
    const label = `${card.r} ${card.s}`;
    return `<div class="playing-card card-face${sizeClass}${cls}" data-rank="${card.r}" data-suit="${card.s}" aria-label="${label}"${action}><span class="rank">${card.r}</span><span class="suit">${card.s}</span><span class="rank-bottom">${card.r}</span></div>`;
}
function updateNyStreak() {
    const el = $('nyStreakValue'); if (!el) return;
    const container = $('nyStreak'); if (container) container.style.display = 'block';
    normalizeProfile(); el.textContent = profile.streak.count;
}

/* ============================================================
   GAMES — существующие (Snake, 2048, Memory, Dodge, Flappy,
   Tetris, Doodle, TTT, Pong, Breakout, Puzzle15, Poker, Durak, Kozel)
   + новые (Blackjack, Wordle, Checkers)
   ============================================================ */
let snakePaused=false, dodgePaused=false, flappyPaused=false, doodlePaused=false, pongPaused=false, breakoutPaused=false, memoryPaused=false, grid2048Paused=false, tttPaused=false;

/* ---- BLACKJACK ---- */
let bjState = null;

function startBlackjack() {
    bjState = {
        deck: shuffle(makeDeck(RANKS52)),
        player: [],
        dealer: [],
        bet: 100,
        phase: 'bet',
        message: '',
        over: false
    };
    renderBlackjack();
    cleanupGame = () => { bjState = null; };
}

function bjScore(hand) {
    let total = 0, aces = 0;
    hand.forEach(c => {
        const v = rankValue(c.r);
        if (v === 14) { total += 11; aces++; }
        else if (v > 10) total += 10;
        else total += v;
    });
    while (total > 21 && aces > 0) { total -= 10; aces--; }
    return total;
}

function bjSetBet(val) {
    const st = bjState; if (!st) return;
    const n = parseInt(val, 10);
    if (Number.isFinite(n) && n >= 100 && n <= 50000) {
        st.bet = n;
    }
    const btn = document.querySelector('.bj-bet-box .btn');
    if (btn) {
        const v = Number.isFinite(n) && n >= 100 && n <= 50000 ? n : st.bet;
        btn.textContent = 'Раздать (' + v + ' FCoins)';
    }
}

function bjDeal() {
    const st = bjState; if (!st) return;
    if (st.phase !== 'bet') return;

    const inp = $('bjBetInput');
    let bet = inp ? parseInt(inp.value, 10) : st.bet;
    if (!Number.isFinite(bet)) bet = 100;
    if (bet < 100) bet = 100;
    if (bet > 50000) bet = 50000;
    st.bet = bet;

    if (getCoins() < st.bet) {
        showToast('Недостаточно FCoins', '', '⚠️');
        return;
    }

    addCoins(-st.bet);

    st.deck = shuffle(makeDeck(RANKS52));
    st.player = [st.deck.pop(), st.deck.pop()];
    st.dealer = [st.deck.pop(), st.deck.pop()];
    st.phase = 'player';
    st.message = '';
    renderBlackjack();
    Sound.card(); Haptic.light();
}

function bjHit() {
    const st = bjState; if (!st || st.phase !== 'player') return;
    st.player.push(st.deck.pop());
    Sound.card(); Haptic.light();
    if (bjScore(st.player) > 21) { bjStand(); return; }
    renderBlackjack();
}

function bjStand() {
    const st = bjState; if (!st || st.phase !== 'player') return;
    st.phase = 'dealer';
    while (bjScore(st.dealer) < 17) st.dealer.push(st.deck.pop());

    const p = bjScore(st.player), d = bjScore(st.dealer);
    let result = '';

    if (p > 21) result = 'Ты перебрал. Дилер победил.';
    else if (d > 21) result = 'Дилер перебрал. Ты победил!';
    else if (p > d) result = 'Ты победил!';
    else if (p < d) result = 'Дилер победил.';
    else result = 'Ничья.';

    st.message = result;

    if (p <= 21 && (d > 21 || p > d)) {
        const before = getCoins();
        const payout = Math.floor(st.bet * 1.5);
        addCoins(payout);
        updateRecord('blackjack', getCoins());
        showVictoryToast('blackjack', getCoins() - before);
        Sound.win(); Haptic.heavy();
    } else if (p === d) {
        addCoins(st.bet);
        Sound.score(); Haptic.medium();
    } else {
        Sound.gameover(); Haptic.heavy();
    }

    st.phase = 'over';
    renderBlackjack();
}

function bjNew() { startBlackjack(); }

// ✅ Шаринг результата Блэкджека (без ошибки копирования)
function shareBjResult() {
    const st = bjState; if (!st) return;
    const p = bjScore(st.player), d = bjScore(st.dealer);
    const text = `🎴 Блэкджек в Flade Games!\nТы: ${p} | Дилер: ${d}\n${st.message}\nИграй: ${location.origin + location.pathname}`;
    if (typeof Haptic !== 'undefined' && Haptic.light) Haptic.light();

    // 1) Буфер обмена
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
            .then(() => showToast('Результат скопирован'))
            .catch(() => fallbackCopy(text));
        return;
    }
    // 2) Системный шаринг
    if (navigator.share) {
        navigator.share({ title: 'Flade Games — Блэкджек', text })
            .catch(() => fallbackCopy(text));
        return;
    }
    // 3) Fallback
    fallbackCopy(text);
}

function renderBlackjack() {
    const st = bjState; if (!st) return;
    const panel = $('gamePanel'); if (!panel) return;

    panel.innerHTML = `
        <div class="gamehead">
            <h2>🎴 Блэкджек</h2>
            <button class="btn secondary" onclick="back()">${t('back')}</button>
        </div>
        <div class="bj-table">
            <div class="bj-label">Дилер (${bjScore(st.dealer)})</div>
            <div class="bj-row">${st.dealer.map(c => cardHTML(c)).join('')}</div>

            <div class="bj-label">Ты (${bjScore(st.player)})</div>
            <div class="bj-row">${st.player.map(c => cardHTML(c)).join('')}</div>

            ${st.message ? `<div class="hand-label">${st.message}</div>` : ''}

            ${st.phase === 'bet' ? `
                <div class="bj-bet-box">
                    <label for="bjBetInput" class="bj-label">Ставка (100–50 000)</label>
                    <input id="bjBetInput" type="number" min="100" max="50000" step="50"
                           value="${st.bet}" oninput="bjSetBet(this.value)"
                           style="width:100%;padding:10px;border-radius:12px;border:1px solid #444;background:#1a1a2a;color:#fff;text-align:center;font-size:16px;margin-bottom:8px;">
                    <button class="btn" onclick="bjDeal()">Раздать (${st.bet} FCoins)</button>
                </div>
            ` : ''}

            ${st.phase === 'player' ? `
                <div class="bj-actions">
                    <button class="btn" onclick="bjHit()">Ещё</button>
                    <button class="btn secondary" onclick="bjStand()">Хватит</button>
                </div>
            ` : ''}

            ${st.phase === 'over' ? `
                <div class="bj-actions">
                    <button class="btn" onclick="bjNew()">${t('newGame')}</button>
                    <button class="btn secondary" onclick="shareBjResult()">Поделиться</button>
                </div>
            ` : ''}
        </div>`;
}

/* ---- WORDLE ---- */
const WORDLE_RU = [
'АБАЖУР','АББАТ','АБЗАЦ','АБРИКОС','АБСУРД','АВАНС','АВАРИЯ','АВГУСТ','АВИАЦИЯ','АВТОБУС',
'АВТОР','АГЕНТ','АГОНИЯ','АДЕПТ','АДМИРАЛ','АДРЕС','АЖИОТАЖ','АЗАРТ','АЗБУКА','АЗИМУТ',
'АЙСБЕРГ','АККОРД','АКУЛА','АКЦЕНТ','АЛЛЕЯ','АЛМАЗ','АЛТАРЬ','АЛФАВИТ','АЛЬБОМ','АЛЬЯНС',
'АМБАР','АМПУЛА','АМУЛЕТ','АНАЛИЗ','АНАЛОГ','АНАНАС','АНАРХИЯ','АНГАР','АНГЕЛ','АНЕКДОТ',
'АНКЕТА','АНФАС','АПАТИЯ','АППАРАТ','АППЕТИТ','АПРЕЛЬ','АПТЕКА','АРБУЗ','АРЕНА','АРЕСТ',
'АРКА','АРОМАТ','АРСЕНАЛ','АРТЕЛЬ','АРТИСТ','АРХИВ','АРШИН','АСКЕТ','АСПЕКТ','АСТМА',
'АТАКА','АТЕЛЬЕ','АТЛАНТ','АТЛЕТ','АТЛАС','АТОМ','АУКЦИОН','АФЕРА','АФИША','АФОРИЗМ',
'АХИНЕЯ','БАБА','БАБОЧКА','БАГАЖ','БАГОР','БАЗАР','БАЙКА','БАК','БАЛАГАН','БАЛАНС',
'БАЛЕТ','БАЛКА','БАЛКОН','БАЛЛ','БАЛЛАДА','БАМБУК','БАНАН','БАНДА','БАНДИТ','БАНК',
'БАНКЕТ','БАРАБАН','БАРАК','БАРАН','БАРЖА','БАРМЕН','БАРОН','БАРХАТ','БАСНЯ','БАССЕЙН',
'БАТАРЕЯ','БАТОН','БАШНЯ','БАЯН','БЕГ','БЕГЛЕЦ','БЕГУН','БЕДА','БЕДРО','БЕЗДНА',
'БЕЛКА','БЕЛОК','БЕЛЫЙ','БЕРЕГ','БЕРЕТ','БЕРЕЗА','БЕСЕДА','БЕСИК','БЕТОН','БИВЕНЬ',
'БИДОН','БИЗНЕС','БИЛЕТ','БИНОКЛЬ','БИОЛОГ','БИРЖА','БИРКА','БИРЮЗА','БИТВА','БЛАГО',
'БЛЕСК','БЛИН','БЛОК','БЛОХА','БЛЮДО','БОБЕР','БОЕЦ','БОКАЛ','БОЛВАН','БОЛЕЗНЬ',
'БОЛОТО','БОЛТ','БОМБА','БОР','БОРОДА','БОРТ','БОРЩ','БОТИНОК','БОЧКА','БОЯЗНЬ',
'БРАК','БРАТ','БРЕВНО','БРЕД','БРИГАДА','БРИТВА','БРОВЬ','БРОД','БРОНЯ','БРОШЬ',
'БРУС','БРЮКИ','БРЮХО','БУБЕН','БУГОР','БУДКА','БУДНИ','БУКВА','БУКЕТ','БУЛКА',
'БУМАГА','БУНКЕР','БУНТ','БУРАН','БУРЯ','БУСЫ','БУТОН','БУФЕТ','БУХТА','БЫК',
'БЫТ','БЮДЖЕТ','БЮРО','ВАГОН','ВАЗА','ВАЛ','ВАЛЕТ','ВАЛУН','ВАННА','ВАРЕНЬЕ',
'ВАТА','ВАФЛЯ','ВАХТА','ВЕДРО','ВЕЕР','ВЕК','ВЕЛИКАН','ВЕНА','ВЕНИК','ВЕНОК',
'ВЕРА','ВЕРХ','ВЕС','ВЕСНА','ВЕСТЬ','ВЕТВЬ','ВЕТЕР','ВЕЧЕР','ВЕЩЬ','ВЗГЛЯД',
'ВЗДОХ','ВЗЛЕТ','ВЗНОС','ВЗРЫВ','ВИД','ВИЗИТ','ВИЛКА','ВИНА','ВИНТ','ВИСКИ',
'ВИТОК','ВКЛАД','ВКУС','ВЛАСТЬ','ВНУК','ВОДА','ВОЖДЬ','ВОЗ','ВОЗДУХ','ВОЙНА',
'ВОЛ','ВОЛК','ВОЛНА','ВОЛОС','ВОЛЯ','ВОПРОС','ВОРОН','ВОРОТ','ВОРОТА','ВОСТОК',
'ВРАГ','ВРАЧ','ВРЕМЯ','ВРЕД','ВХОД','ВЫБОР','ВЫВОД','ВЫЕЗД','ВЫЗОВ','ВЫХОД',
'ГАЗ','ГАЗЕТА','ГАЗОН','ГАЛКА','ГАММА','ГАРАЖ','ГВОЗДЬ','ГЕРОЙ','ГИБЕЛЬ','ГИМН',
'ГЛАЗ','ГЛАС','ГЛИНА','ГЛУБИНА','ГЛУПЕЦ','ГНЕВ','ГНЕЗДО','ГОД','ГОЛОВА','ГОЛОС',
'ГОЛУБЬ','ГОРА','ГОРЕ','ГОРОД','ГОРОХ','ГОСТЬ','ГРАБЛИ','ГРАДУС','ГРАНИЦА','ГРЕХ',
'ГРИБ','ГРОМ','ГРОШ','ГРУДЬ','ГРУЗ','ГРУППА','ГРЯЗЬ','ГУБА','ГУСЬ','ДАВЛЕНИЕ',
'ДАМА','ДАТА','ДВЕРЬ','ДВИЖЕНИЕ','ДВОР','ДЕБЮТ','ДЕВИЗ','ДЕВУШКА','ДЕД','ДЕЛО',
'ДЕНЬ','ДЕНЬГИ','ДЕРЕВО','ДЕТАЛЬ','ДЕТИ','ДЖАЗ','ДЖИН','ДИВАН','ДИЕТА','ДИКАРЬ',
'ДИСК','ДИЧЬ','ДЛИНА','ДНО','ДОБРО','ДОВОД','ДОГОВОР','ДОЖДЬ','ДОКТОР','ДОКУМЕНТ',
'ДОЛГ','ДОЛЯ','ДОМ','ДОМА','ДОСКА','ДОСУГ','ДОХОД','ДОЧЬ','ДРАКА','ДРАМА',
'ДРОБЬ','ДРУГ','ДУБ','ДУГА','ДУХ','ДУХИ','ДУЭЛЬ','ДЫМ','ДЫМКА','ДЫРА',
'ДЫХАНИЕ','ДЮЖИНА','ЕДА','ЕДОК','ЕЗДА','ЖАБА','ЖАЖДА','ЖАЛО','ЖАРА','ЖГУТ',
'ЖЕЛАНИЕ','ЖЕЛЕЗО','ЖЕЛТОК','ЖЕМЧУГ','ЖЕРТВА','ЖЕСТ','ЖЕСТЬ','ЖИВОТ','ЖИЗНЬ','ЖИЛА',
'ЖИР','ЖИТЕЛЬ','ЖНЕЦ','ЖУК','ЖУЛИК','ЖУРАВЛЬ','ЗАБОР','ЗАВОД','ЗАВТРАК','ЗАГАР',
'ЗАД','ЗАДАЧА','ЗАКАЗ','ЗАКАТ','ЗАКОН','ЗАЛ','ЗАМОК','ЗАПАД','ЗАПАХ','ЗАПОР',
'ЗАРЯ','ЗАСУХА','ЗАТЕЯ','ЗАХВАТ','ЗВЕРЬ','ЗВОН','ЗВУК','ЗДАНИЕ','ЗЕБРА','ЗЕВ',
'ЗЕЛЕНЬ','ЗЕМЛЯ','ЗЕРКАЛО','ЗЕРНО','ЗИМА','ЗЛО','ЗМЕЯ','ЗНАК','ЗНАНИЕ','ЗНОЙ',
'ЗОЛА','ЗОЛОТО','ЗОНА','ЗОНТ','ЗООПАРК','ЗРАЧОК','ЗУБ','ЗУБР','ИГЛА','ИГРА',
'ИГРОК','ИДЕЯ','ИЗБА','ИЗБЫТОК','ИЗВЕСТИЕ','ИЗГИБ','ИЗГНАНИЕ','ИЗДАНИЕ','ИЗЛОМ','ИЗМЕНА',
'ИЗНОС','ИЗОБРЕТЕНИЕ','ИЗУМРУД','ИКОНА','ИКРА','ИЛ','ИМЯ','ИНДЕЕЦ','ИНЖЕНЕР','ИНСТРУМЕНТ',
'ИНТЕРЕС','ИРИС','ИСК','ИСКРА','ИСПУГ','ИСТОК','ИСТОРИЯ','ИСТРЕБИТЕЛЬ','ИТОГ','ИЮЛЬ',
'ИЮНЬ','КАБИНА','КАБЛУК','КАГОР','КАДР','КАЗАК','КАЗАН','КАЗИНО','КАЗНЬ','КАЛАЧ',
'КАМЕРА','КАМЕНЬ','КАМПАНИЯ','КАНАЛ','КАНАТ','КАНДАЛЫ','КАПИТАН','КАПЛЯ','КАРАВАН','КАРАНДАШ',
'КАРАУЛ','КАРКАС','КАРМАН','КАРТА','КАРТИНА','КАРТОН','КАРУСЕЛЬ','КАССА','КАСТА','КАТЕР',
'КАТОК','КАТЮША','КАЧЕЛИ','КАША','КАШТАН','КВАДРАТ','КВАС','КВИТАНЦИЯ','КЕГЛЯ','КЕДР',
'КЕКС','КЕПКА','КЕРОСИН','КЕФИР','КИВИ','КИЛО','КИЛОГРАММ','КИНО','КИОСК','КИПА',
'КИПЕНИЕ','КИРПИЧ','КИСЕЛЬ','КИСТЬ','КИТ','КЛАД','КЛАДБИЩЕ','КЛАСС','КЛЕВЕР','КЛЕЙ',
'КЛЕТКА','КЛЕЩ','КЛИЕНТ','КЛИМАТ','КЛИНОК','КЛОК','КЛОН','КЛОУН','КЛУБ','КЛУМБА',
'КЛЮЧ','КЛЯТВА','КНИГА','КНОПКА','КНУТ','КОБРА','КОВЕР','КОВШ','КОГОТЬ','КОД',
'КОЖА','КОЗА','КОЗЕЛ','КОЗЫРЬ','КОЙКА','КОКОН','КОКОС','КОЛ','КОЛБА','КОЛДУН',
'КОЛЕНО','КОЛЕСО','КОЛИЧЕСТВО','КОЛЛЕДЖ','КОЛОДЕЦ','КОЛОКОЛ','КОЛОНИЯ','КОЛОС','КОЛПАК','КОЛЬЦО',
'КОЛЮЧКА','КОМАНДА','КОМАР','КОМЕТА','КОМНАТА','КОМОД','КОМПАНИЯ','КОМПАС','КОМПЬЮТЕР','КОНВЕРТ',
'КОНЕЦ','КОНКУРС','КОНТЕЙНЕР','КОНТРАКТ','КОНУС','КОНФЕТА','КОНЬ','КОНЬКИ','КОПЕЙКА','КОПИЛКА',
'КОПНА','КОПЫТО','КОРА','КОРАБЛЬ','КОРЕНЬ','КОРЗИНА','КОРИДОР','КОРОБКА','КОРОВА','КОРОЛЬ',
'КОРОНА','КОРПУС','КОРТ','КОСА','КОСМОС','КОСТЕР','КОСТЬ','КОСТЮМ','КОТ','КОТЕЛ',
'КОТЕЛОК','КОТИК','КОФТА','КОЧКА','КОШЕЛЬ','КОШКА','КОШМАР','КРАБ','КРАЙ','КРАН',
'КРАПИВА','КРАСКА','КРАСОТА','КРЕМ','КРЕПОСТЬ','КРЕСЛО','КРЕСТ','КРИК','КРОВ','КРОВАТЬ',
'КРОЛИК','КРОНА','КРОТ','КРУГ','КРУЖКА','КРУПА','КРУТИЗНА','КРЫЛО','КРЫША','КРЮК',
'КРЯЖ','КУБ','КУБИК','КУВШИН','КУДА','КУЗНЕЦ','КУЗОВ','КУКЛА','КУЛАК','КУЛИК',
'КУЛИНАР','КУЛЬТУРА','КУПЕ','КУПОЛ','КУРГАН','КУРИЦА','КУРОРТ','КУРС','КУРТКА','КУСТ',
'КУХНЯ','КУЧА','ЛАВКА','ЛАГЕРЬ','ЛАДОНЬ','ЛАЗ','ЛАЗЕР','ЛАМПА','ЛАПА','ЛАПША',
'ЛАСКА','ЛЕБЕДЬ','ЛЕВ','ЛЕГЕНДА','ЛЕД','ЛЕЖАК','ЛЕЗВИЕ','ЛЕЙКА','ЛЕКАРСТВО','ЛЕНТА',
'ЛЕС','ЛЕСТНИЦА','ЛЕТО','ЛЕТЧИК','ЛЕЩ','ЛИВЕНЬ','ЛИЛИЯ','ЛИМИТ','ЛИМОН','ЛИНИЯ',
'ЛИПА','ЛИС','ЛИСТ','ЛИТР','ЛИФТ','ЛИЦО','ЛИШНИЙ','ЛОБ','ЛОВУШКА','ЛОДКА',
'ЛОЖКА','ЛОЖЬ','ЛОКОТЬ','ЛОМ','ЛОМТИК','ЛОСК','ЛОСЬ','ЛОТОК','ЛОШАДЬ','ЛУГ',
'ЛУК','ЛУНА','ЛУНКА','ЛУЧ','ЛЫЖИ','ЛЮБОВЬ','ЛЮК','ЛЮСТРА','ЛЯГУШКА','МАГАЗИН',
'МАГИЯ','МАЗЬ','МАЙ','МАЙКА','МАК','МАКЕТ','МАКСИМУМ','МАЛЕНЬКИЙ','МАЛИНА','МАЛЬЧИК',
'МАМА','МАНДАРИН','МАРКА','МАРТ','МАСКА','МАСЛО','МАСТЕР','МАСШТАБ','МАТЕРИЯ','МАТЧ',
'МАТЬ','МАЧТА','МЕБЕЛЬ','МЕДАЛЬ','МЕДВЕДЬ','МЕДИЦИНА','МЕЛ','МЕЛЬНИЦА','МЕНЮ','МЕРА',
'МЕСТО','МЕСЯЦ','МЕТАЛЛ','МЕТЕЛЬ','МЕТОД','МЕЧ','МЕЧТА','МЕШОК','МИГ','МИЛЛИОН',
'МИНА','МИНУТА','МИР','МИСКА','МИССИЯ','МИТИНГ','МОДА','МОДЕЛЬ','МОЗГ','МОЛОКО',
'МОЛОТ','МОЛЧАНИЕ','МОМЕНТ','МОНАХ','МОНИТОР','МОНОПОЛИЯ','МОРЕ','МОРКОВЬ','МОРОЗ','МОСТ',
'МОТИВ','МОТОР','МОХ','МУЖ','МУЗЕЙ','МУЗЫКА','МУКА','МУРАВЕЙ','МУСОР','МУХА',
'МЫЛО','МЫСЛЬ','МЫШКА','МЯЧ','НАБОР','НАВАЛ','НАВЕС','НАГРАДА','НАДЕЖДА','НАДПИСЬ',
'НАЗВАНИЕ','НАКАЛ','НАЛЕТ','НАМЕК','НАПАДЕНИЕ','НАПИТОК','НАРОД','НАРЯД','НАСЛЕДСТВО','НАСТРОЕНИЕ',
'НАУКА','НАХОДКА','НАЧАЛО','НЕБО','НЕВОД','НЕДЕЛЯ','НЕДОСТАТОК','НЕДУГ','НЕЖНОСТЬ','НЕЙРОН',
'НЕКИЙ','НЕЛЕПИЦА','НЕНАВИСТЬ','НЕПРИЯТНОСТЬ','НЕРВ','НЕФТЬ','НИЗ','НИТКА','НИЩИЙ','НОВОСТЬ',
'НОВЫЙ','НОГА','НОЖ','НОЖНИЦЫ','НОЛЬ','НОМЕР','НОРА','НОС','НОСОК','НОТА',
'НОЧЬ','НОША','НРАВ','НУЛЬ','НЯНЯ','ОБЕД','ОБЛАКО','ОБЛИК','ОБМАН','ОБМЕН',
'ОБРАЗ','ОБРАЗЕЦ','ОБУВЬ','ОБУЧЕНИЕ','ОБЪЕКТ','ОБЪЕМ','ОБЫЧАЙ','ОГОНЬ','ОГРАДА','ОДЕЖДА',
'ОДИНОЧЕСТВО','ОЖЕРЕЛЬЕ','ОЗЕРО','ОКЕАН','ОКНО','ОКО','ОКРАИНА','ОКТЯБРЬ','ОЛЕНЬ','ОПАСНОСТЬ',
'ОПЕРА','ОПЕРАЦИЯ','ОПОРА','ОПУШКА','ОПЫТ','ОРАНЖЕВЫЙ','ОРБИТА','ОРГАН','ОРЕЛ','ОРЕХ',
'ОРУЖИЕ','ОСА','ОСЕНЬ','ОСКОЛОК','ОСНОВА','ОСТРОВ','ОСТРЫЙ','ОТВЕТ','ОТДЫХ','ОТЕЛЬ',
'ОТЕЦ','ОТЗЫВ','ОТКРЫТИЕ','ОТЛИВ','ОТРЯД','ОТЧАЯНИЕ','ОФИС','ОХОТА','ОЦЕНКА','ОЧАГ',
'ОЧЕРЕДЬ','ОЧКИ','ОШИБКА','ПАВЛИН','ПАДЕНИЕ','ПАКЕТ','ПАЛАТА','ПАЛЕЦ','ПАЛКА','ПАЛУБА',
'ПАМЯТНИК','ПАМЯТЬ','ПАНАМА','ПАНДА','ПАНИКА','ПАПА','ПАРА','ПАРАД','ПАРЕНЬ','ПАРИ',
'ПАРК','ПАРОВОЗ','ПАРОЛЬ','ПАРТА','ПАРТИЯ','ПАРУС','ПАССАЖИР','ПАСТЬ','ПАУК','ПАУЗА',
'ПАХАРЬ','ПАЧКА','ПЕДАЛЬ','ПЕЙЗАЖ','ПЕНА','ПЕНАЛ','ПЕНИЕ','ПЕНСИЯ','ПЕПЕЛ','ПЕРВЫЙ',
'ПЕРЕВОД','ПЕРЕД','ПЕРЕЛЕТ','ПЕРЕМЕНА','ПЕРИОД','ПЕРСИК','ПЕРСОНА','ПЕС','ПЕСНЯ','ПЕСОК',
'ПЕТЛЯ','ПЕТУХ','ПЕЧАТЬ','ПЕЧЕНЬ','ПЕЧЬ','ПЕЩЕРА','ПИЛА','ПИЛОТ','ПИР','ПИРОГ',
'ПИРОЖОК','ПИСТОЛЕТ','ПИСЬМО','ПИТАНИЕ','ПЛАМЯ','ПЛАН','ПЛАНЕТА','ПЛАТА','ПЛАТЬЕ','ПЛАЩ',
'ПЛЕМЯ','ПЛЕН','ПЛЕСК','ПЛЕТЬ','ПЛОЩАДЬ','ПЛЮС','ПОБЕДА','ПОВАР','ПОВОРОТ','ПОГОДА',
'ПОДАРОК','ПОДВИГ','ПОДВАЛ','ПОДЪЕЗД','ПОЕЗД','ПОЖАР','ПОЗОР','ПОИСК','ПОКАЗ','ПОКЛОН',
'ПОКОЙ','ПОКРЫТИЕ','ПОЛ','ПОЛЕТ','ПОЛЕ','ПОЛКА','ПОЛК','ПОЛОВИНА','ПОЛОСА','ПОЛОТНО',
'ПОЛУЧКА','ПОЛЮС','ПОМОЩЬ','ПОНЕДЕЛЬНИК','ПОНИМАНИЕ','ПОПА','ПОПЫТКА','ПОРТ','ПОРТРЕТ','ПОРЯДОК',
'ПОСЕЛОК','ПОСЛЕДСТВИЕ','ПОСУДА','ПОТОК','ПОТОЛОК','ПОХОД','ПОЧВА','ПОЧЕТ','ПОЧТА','ПОЭТ',
'ПОЯС','ПРАВДА','ПРАВИЛО','ПРАЗДНИК','ПРАКТИКА','ПРЕДМЕТ','ПРЕДОК','ПРЕЗИДЕНТ','ПРЕЛЕСТЬ','ПРЕМИЯ',
'ПРЕПЯТСТВИЕ','ПРИБОР','ПРИВЕТ','ПРИЗ','ПРИЗНАК','ПРИКАЗ','ПРИМЕР','ПРИНЦИП','ПРИРОДА','ПРИЧИНА',
'ПРОБА','ПРОВОД','ПРОГРАММА','ПРОДАЖА','ПРОЕКТ','ПРОЗРАК','ПРОК','ПРОМЫСЕЛ','ПРОПАСТЬ','ПРОСВЕТ',
'ПРОСТОР','ПРОТЕСТ','ПРОФЕССОР','ПРОХОД','ПРОЦЕНТ','ПРУД','ПРЫЖОК','ПТИЦА','ПУГАЛО','ПУЗЫРЬ',
'ПУЛЯ','ПУНКТ','ПУРГА','ПУСТЫНЯ','ПУТЕШЕСТВИЕ','ПУТЬ','ПЧЕЛА','ПЬЕСА','ПЯТКА','ПЯТНО',
'РАБ','РАБОТА','РАВНИНА','РАДАР','РАДОСТЬ','РАЗБОР','РАЗВЕДКА','РАЗГОВОР','РАЗМЕР','РАЗУМ',
'РАЙ','РАК','РАКЕТА','РАМА','РАНА','РАНЕЦ','РАСПИСАНИЕ','РАССВЕТ','РАССКАЗ','РАСТЕНИЕ',
'РАСХОД','РЕАКЦИЯ','РЕБЕНОК','РЕБРО','РЕВОЛЬВЕР','РЕГИОН','РЕДАКТОР','РЕДИС','РЕЖИМ','РЕЗЕРВ',
'РЕЗУЛЬТАТ','РЕЙС','РЕКА','РЕКЛАМА','РЕКОРД','РЕЛЬС','РЕМОНТ','РЕСНИЦА','РЕСТОРАН','РЕФОРМА',
'РЕЦЕПТ','РЕЧЬ','РЕШЕНИЕ','РЕШЕТКА','РИС','РИСК','РИТМ','РИФМА','РОБОТ','РОД',
'РОДИНА','РОЖЬ','РОЗА','РОЗЫГРЫШ','РОК','РОМАН','РОСА','РОСКОШЬ','РОСТ','РОТ',
'РОЩА','РУБАШКА','РУБЕЖ','РУБЛЬ','РУДА','РУЖЬЕ','РУКА','РУКАВ','РУЛЕТ','РУЛЕТКА',
'РУЛЬ','РУПОР','РУЧЕЙ','РЫБА','РЫБАК','РЫНОК','РЫСЬ','РЫЧАГ','РЮКЗАК','РЯД',
'РЯБЬ','САД','САЖА','САЛАЗКИ','САЛАТ','САЛФЕТКА','САЛЮТ','САМОЛЕТ','САНИ','САПОГ',
'САРАЙ','САХАР','СБОР','СВАДЬБА','СВАЛКА','СВЕКЛА','СВЕТ','СВЕЧА','СВИДАНИЕ','СВИНЬЯ',
'СВОБОДА','СВОД','СВЯЗЬ','СЕДАЯ','СЕДЛО','СЕЗОН','СЕЙФ','СЕКРЕТ','СЕКЦИЯ','СЕЛО',
'СЕМЬЯ','СЕНТЯБРЬ','СЕРДЦЕ','СЕРЕДИНА','СЕРИЯ','СЕТЬ','СЕЧА','СИГНАЛ','СИЛА','СИЛУЭТ',
'СИМВОЛ','СИНИЦА','СИРОТА','СИСТЕМА','СИТУАЦИЯ','СКАЗКА','СКАЛА','СКАМЕЙКА','СКАФАНДР','СКВЕР',
'СКЕЛЕТ','СКИДКА','СКЛАД','СКЛОН','СКОБКА','СКОТ','СКРИПКА','СКУКА','СЛАВА','СЛАДОСТЬ',
'СЛЕД','СЛЕЗА','СЛИВ','СЛОВО','СЛОГ','СЛОН','СЛУХ','СЛУЧАЙ','СМЕЛОСТЬ','СМЕНА',
'СМЕРТЬ','СМЕХ','СМЕСЬ','СМЕТАНА','СМОЛА','СМЫСЛ','СНЕГ','СНЕЖИНКА','СНОП','СОБАКА',
'СОБРАНИЕ','СОВА','СОВЕТ','СОГЛАСИЕ','СОДЕРЖАНИЕ','СОЕДИНЕНИЕ','СОЗВЕЗДИЕ','СОК','СОКОЛ','СОКРОВИЩЕ',
'СОЛДАТ','СОЛНЦЕ','СОЛО','СОЛОМА','СОН','СООБЩЕНИЕ','СООРУЖЕНИЕ','СОСЕД','СОСНА','СОСТАВ',
'СОТНЯ','СОТРУДНИК','СОЧИНЕНИЕ','СПАЛЬНЯ','СПАСИТЕЛЬ','СПЕКТАКЛЬ','СПЕХ','СПИНА','СПИСОК','СПИЧКА',
'СПОР','СПОСОБ','СПРАВКА','СПУСК','СРЕДА','СРОК','СТАВКА','СТАДИОН','СТАДО','СТАЖ',
'СТАКАН','СТАЛЬ','СТАНОК','СТАНЦИЯ','СТАРАНИЕ','СТАРИК','СТАТЬЯ','СТВОЛ','СТЕКЛО','СТЕНА',
'СТЕПЬ','СТИХ','СТОЛ','СТОЛБ','СТОЛИЦА','СТОЛОВАЯ','СТОРОНА','СТОЯНКА','СТРАНА','СТРАХ',
'СТРАЖ','СТРЕЛА','СТРОКА','СТРОЙ','СТРУНА','СТУДЕНТ','СТУЛ','СТУПЕНЬ','СУД','СУДЬБА',
'СУК','СУМКА','СУП','СУПРУГ','СУТЬ','СУХОЙ','СУША','СУЩНОСТЬ','СФЕРА','СХЕМА',
'СХОД','СЦЕНА','СЧЕТ','СЪЕЗД','СЫН','СЫР','СЫРОСТЬ','ТАБЛИЦА','ТАБЛЕТКА','ТАБОР',
'ТАЗ','ТАЙНА','ТАКСИ','ТАЛАНТ','ТАЛИЯ','ТАНЕЦ','ТАНК','ТАНЦОР','ТАПКА','ТАРЕЛКА',
'ТАРИФ','ТАЯНИЕ','ТВЕРДОСТЬ','ТВОРЕЦ','ТЕАТР','ТЕКСТ','ТЕЛЕВИЗОР','ТЕЛЕФОН','ТЕЛО','ТЕМА',
'ТЕМНОТА','ТЕМП','ТЕНЬ','ТЕПЛО','ТЕРЕМ','ТЕРМИН','ТЕРРИТОРИЯ','ТЕСТО','ТЕТРАДЬ','ТЕЧЕНИЕ',
'ТИГР','ТИП','ТИРАЖ','ТИШИНА','ТКАНЬ','ТОВАР','ТОВАРИЩ','ТОК','ТОЛК','ТОЛПА',
'ТОМ','ТОН','ТОННЕЛЬ','ТОПОР','ТОПОЛЬ','ТОРГ','ТОРМОЗ','ТОРТ','ТОСКА','ТОЧКА',
'ТРАВА','ТРАВМА','ТРАКТОР','ТРАМВАЙ','ТРАССА','ТРЕБОВАНИЕ','ТРЕВОГА','ТРЕНИРОВКА','ТРЕСК','ТРЕУГОЛЬНИК',
'ТРОПА','ТРОСТЬ','ТРУБА','ТРУД','ТРУП','ТРУС','ТРЮК','ТУМАН','ТУМБА','ТУННЕЛЬ',
'ТУПИК','ТУФЛЯ','ТУЧА','ТУШЬ','ТЫЛ','ТЫСЯЧА','ТЮЛЬ','ТЯЖЕСТЬ','УБОРКА','УГОЛ',
'УГОЛЬ','УДАР','УДАЧА','УЖИН','УЗЕЛ','УЗОР','УКАЗ','УКЛАД','УКРОП','УКСУС',
'УЛИЦА','УЛЫБКА','УМ','УМЕНИЕ','УНИВЕРСИТЕТ','УПАДОК','УПОР','УРАГАН','УРОЖАЙ','УРОК',
'УСПЕХ','УСТАЛОСТЬ','УСТРОЙСТВО','УТРО','УТЮГ','УХО','УЧАСТОК','УЧАСТНИК','УЧЕБНИК','УЧЕНИК',
'УЧИТЕЛЬ','УЩЕРБ','ФАБРИКА','ФАЗА','ФАКЕЛ','ФАКТ','ФАЛЬШЬ','ФАМИЛИЯ','ФАНТАЗИЯ','ФАРШ',
'ФЕВРАЛЬ','ФЕЙЕРВЕРК','ФЕРМА','ФЕСТИВАЛЬ','ФИГУРА','ФИЗИКА','ФИЛЬМ','ФИНИШ','ФИРМА','ФИТИЛЬ',
'ФЛАГ','ФЛЕЙТА','ФЛОТ','ФОКУС','ФОНАРЬ','ФОНД','ФОНТАН','ФОРМА','ФОРТ','ФОРУМ',
'ФОТО','ФРАЗА','ФРАНЦИЯ','ФРОНТ','ФРУКТ','ФУНКЦИЯ','ФУТБОЛ','ФУТЛЯР','ХАЛАТ','ХАОС',
'ХАРАКТЕР','ХВОСТ','ХВОЯ','ХИЖИНА','ХИРУРГ','ХЛЕБ','ХЛОПОК','ХОД','ХОЗЯИН','ХОЛМ',
'ХОЛОД','ХОР','ХРАМ','ХРАНИТЕЛЬ','ХРУСТАЛЬ','ХУДОЖНИК','ХУТОР','ЦАРЬ','ЦВЕТ','ЦВЕТОК',
'ЦЕЛЬ','ЦЕНА','ЦЕНТР','ЦЕПЬ','ЦЕРЕМОНИЯ','ЦЕРКОВЬ','ЦИКЛ','ЦИРК','ЦИФРА','ЦУНАМИ',
'ЧАЙ','ЧАЙКА','ЧАС','ЧАСТЬ','ЧАША','ЧЕЛОВЕК','ЧЕМОДАН','ЧЕРЕП','ЧЕРЕШНЯ','ЧЕРТА',
'ЧЕРТЕЖ','ЧЕСТЬ','ЧЕТВЕРГ','ЧИСЛО','ЧИСТОТА','ЧЛЕН','ЧТЕНИЕ','ЧУВСТВО','ЧУДО','ЧУТЬЕ',
'ШАГ','ШАЙБА','ШАЛАШ','ШАПКА','ШАРИК','ШАХТА','ШАХМАТЫ','ШВЕЯ','ШЕПОТ','ШЕСТ',
'ШЕЯ','ШИНА','ШИНЕЛЬ','ШИРМА','ШИТЬЕ','ШКАФ','ШКОЛА','ШКУРА','ШЛЕМ','ШЛЮЗ',
'ШНУР','ШОРОХ','ШОССЕ','ШПИОН','ШРАМ','ШТАБ','ШТАТ','ШТОРА','ШТОРМ','ШТРАФ',
'ШТУКА','ШУБА','ШУМ','ШУТКА','ЩЕКА','ЩЕНОК','ЩЕТКА','ЩИТ','ЩУКА','ЭВАКУАЦИЯ',
'ЭКЗАМЕН','ЭКРАН','ЭКСКУРСИЯ','ЭКСПЕРТ','ЭЛЕКТРИЧЕСТВО','ЭЛЕМЕНТ','ЭНЕРГИЯ','ЭПОХА','ЭСКАЛАТОР','ЭСКИЗ',
'ЭСТАФЕТА','ЭТАЖ','ЭТАП','ЭТИКЕТ','ЭФФЕКТ','ЮБИЛЕЙ','ЮБКА','ЮГ','ЮМОР','ЮНОША',
'ЯБЛОКО','ЯВЛЕНИЕ','ЯГОДА','ЯЗЫК','ЯКОРЬ','ЯМА','ЯРМАРКА','ЯРОСТЬ','ЯЩИК','ЯЩЕРИЦА'
];
const WORDLE_EN = [
'ABOUT','ABOVE','ABUSE','ACTOR','ACUTE','ADMIT','ADOPT','ADULT','AFTER','AGAIN',
'AGENT','AGREE','AHEAD','ALARM','ALBUM','ALERT','ALIKE','ALIVE','ALLOW','ALONE',
'ALONG','ALTER','AMONG','ANGER','ANGLE','ANGRY','APART','APPLE','APPLY','ARENA',
'ARGUE','ARISE','ARRAY','ASIDE','ASSET','AUDIO','AUDIT','AVOID','AWARD','AWARE',
'AWFUL','BADLY','BAKER','BASES','BASIC','BASIS','BEACH','BEGAN','BEGIN','BEGUN',
'BEING','BELOW','BENCH','BILLY','BIRTH','BLACK','BLAME','BLIND','BLOCK','BLOOD',
'BOARD','BOOST','BOOTH','BOUND','BRAIN','BRAND','BREAD','BREAK','BREED','BRIEF',
'BRING','BROAD','BROKE','BROWN','BUILD','BUILT','BUYER','CABLE','CALIF','CARRY',
'CATCH','CAUSE','CHAIN','CHAIR','CHAOS','CHARM','CHART','CHASE','CHEAP','CHECK',
'CHEST','CHIEF','CHILD','CHINA','CHOSE','CIVIL','CLAIM','CLASS','CLEAN','CLEAR',
'CLICK','CLIMB','CLOCK','CLOSE','CLOUD','COACH','COAST','COULD','COUNT','COURT',
'COVER','CRAFT','CRASH','CREAM','CRIME','CROSS','CROWD','CROWN','CURVE','CYCLE',
'DAILY','DANCE','DATED','DEALT','DEATH','DEBUT','DELAY','DELTA','DENSE','DEPTH',
'DOING','DOUBT','DOZEN','DRAFT','DRAMA','DRAWN','DREAM','DRESS','DRILL','DRINK',
'DRIVE','DROVE','DYING','EAGER','EARLY','EARTH','EIGHT','ELITE','EMPTY','ENEMY',
'ENJOY','ENTER','ENTRY','EQUAL','ERROR','EVENT','EVERY','EXACT','EXIST','EXTRA',
'FAITH','FALSE','FAULT','FIBER','FIELD','FIFTH','FIFTY','FIGHT','FINAL','FIRST',
'FIXED','FLASH','FLEET','FLOOR','FLUID','FOCUS','FORCE','FORTH','FORTY','FORUM',
'FOUND','FRAME','FRANK','FRAUD','FRESH','FRONT','FRUIT','FULLY','FUNNY','GIANT',
'GIVEN','GLASS','GLOBE','GOING','GRACE','GRADE','GRAND','GRANT','GRASS','GREAT',
'GREEN','GROSS','GROUP','GROWN','GUARD','GUESS','GUEST','GUIDE','HAPPY','HARRY',
'HEART','HEAVY','HENCE','HENRY','HORSE','HOTEL','HOUSE','HUMAN','IDEAL','IMAGE',
'INDEX','INNER','INPUT','ISSUE','JAPAN','JIMMY','JOINT','JONES','JUDGE','KNOWN',
'LABEL','LARGE','LASER','LATER','LAUGH','LAYER','LEARN','LEASE','LEAST','LEAVE',
'LEGAL','LEVEL','LEWIS','LIGHT','LIMIT','LINKS','LIVES','LOCAL','LOGIC','LOOSE',
'LOWER','LUCKY','LUNCH','LYING','MAGIC','MAJOR','MAKER','MARCH','MARIA','MATCH',
'MAYBE','MAYOR','MEANT','MEDIA','METAL','MIGHT','MINOR','MINUS','MIXED','MODEL',
'MONEY','MONTH','MORAL','MOTOR','MOUNT','MOUSE','MOUTH','MOVIE','MUSIC','NEEDS',
'NEVER','NEWLY','NIGHT','NOISE','NORTH','NOTED','NOVEL','NURSE','OCCUR','OCEAN',
'OFFER','OFTEN','ORDER','OTHER','OUGHT','PAINT','PANEL','PAPER','PARTY','PEACE',
'PETER','PHASE','PHONE','PHOTO','PIECE','PILOT','PITCH','PLACE','PLAIN','PLANE',
'PLANT','PLATE','POINT','POUND','POWER','PRESS','PRICE','PRIDE','PRIME','PRINT',
'PRIOR','PRIZE','PROOF','PROUD','PROVE','QUEEN','QUICK','QUIET','QUITE','RADIO',
'RAISE','RANGE','RAPID','RATIO','REACH','READY','REFER','RIGHT','RIVAL','RIVER',
'ROBIN','ROGER','ROMAN','ROUGH','ROUND','ROUTE','ROYAL','RURAL','SCALE','SCENE',
'SCOPE','SCORE','SENSE','SERVE','SEVEN','SHALL','SHAPE','SHARE','SHARP','SHEET',
'SHELF','SHELL','SHIFT','SHIRT','SHOCK','SHOOT','SHORT','SHOWN','SIGHT','SINCE',
'SIXTH','SIXTY','SIZED','SKILL','SLEEP','SLIDE','SMALL','SMART','SMILE','SMITH',
'SMOKE','SOLID','SOLVE','SORRY','SOUND','SOUTH','SPACE','SPARE','SPEAK','SPEED',
'SPEND','SPENT','SPLIT','SPOKE','SPORT','STAFF','STAGE','STAKE','STAND','START',
'STATE','STEAM','STEEL','STICK','STILL','STOCK','STONE','STOOD','STORE','STORM',
'STORY','STRIP','STUCK','STUDY','STUFF','STYLE','SUGAR','SUITE','SUPER','SWEET',
'TABLE','TAKEN','TASTE','TAXES','TEACH','TEETH','TERRY','TEXAS','THANK','THEFT',
'THEIR','THEME','THERE','THESE','THICK','THING','THINK','THIRD','THOSE','THREE',
'THREW','THROW','TIGHT','TIMES','TIRED','TITLE','TODAY','TOPIC','TOTAL','TOUCH',
'TOUGH','TOWER','TRACK','TRADE','TRAIN','TREAT','TREND','TRIAL','TRIED','TRIES',
'TRUCK','TRULY','TRUST','TRUTH','TWICE','UNDER','UNDUE','UNION','UNITY','UNTIL',
'UPPER','UPSET','URBAN','USAGE','USUAL','VALID','VALUE','VIDEO','VIRUS','VISIT',
'VITAL','VOICE','WASTE','WATCH','WATER','WHEEL','WHERE','WHICH','WHILE','WHITE',
'WHOLE','WHOSE','WOMAN','WOMEN','WORLD','WORRY','WORSE','WORST','WORTH','WOULD',
'WOUND','WRITE','WRONG','WROTE','YIELD','YOUNG','YOUTH'
];

let wordleLang = null;
let wordleState = null;

function startWordle() {
    const isRu = (wordleLang || currentLang) === 'ru';
    const dict = isRu ? WORDLE_RU : WORDLE_EN;
    const word = dict[Math.floor(Math.random() * dict.length)];
    wordleState = { word, guesses: [], current: '', dict, len: word.length, over: false, won: false };
    renderWordle();
    cleanupGame = () => { wordleState = null; };
}
function setWordleLang(lang) {
    wordleLang = lang;
    startWordle();
    Haptic.light();
}
function wordleType(letter) {
    const st = wordleState; if (!st || st.over) return;
    if (st.current.length >= st.len) return;
    st.current += letter.toUpperCase();
    renderWordle();
}
function wordleBackspace() {
    const st = wordleState; if (!st || st.over) return;
    st.current = st.current.slice(0, -1);
    renderWordle();
}
function wordleEnter() {
    const st = wordleState; if (!st || st.over) return;
    if (st.current.length !== st.len) { showToast('Слово неполное', '', '⚠️'); return; }
    if (!st.dict.includes(st.current)) { showToast('Слова нет в словаре', st.current, '⚠️'); return; }
    st.guesses.push(st.current);
    if (st.current === st.word) {
        st.won = true; st.over = true;
        const before = getCoins();
        Sound.win(); Haptic.heavy(); spawnConfetti();
        addCoins(Math.floor(200 * eventMult('wordle').coins), 'Победа: Вордли');
        updateRecord('wordle', 100);
        showVictoryToast('wordle', getCoins() - before);
        renderWordle();
        return;
    }
    if (st.guesses.length >= 6) {
        st.over = true;
        showToast('Попытки кончились', `Слово: ${st.word}`, '😢');
        Sound.gameover(); Haptic.heavy();
    }
    st.current = '';
    renderWordle();
}
function wordleColor(guess, word, idx) {
    if (guess[idx] === word[idx]) return 'correct';
    if (word.includes(guess[idx])) return 'present';
    return 'absent';
}
function renderWordle() {
    const st = wordleState; if (!st) return;
    const panel = $('gamePanel'); if (!panel) return;
    const rows = [];
    for (let i = 0; i < 6; i++) {
        const guess = st.guesses[i] || (i === st.guesses.length ? st.current : '');
        const cells = [];
        for (let j = 0; j < st.len; j++) {
            const ch = guess[j] || '';
            let cls = '';
            if (i < st.guesses.length && ch) cls = wordleColor(st.guesses[i], st.word, j);
            cells.push(`<div class="wordle-cell ${cls}">${ch}</div>`);
        }
        rows.push(`<div class="wordle-row" style="--len:${st.len}">${cells.join('')}</div>`);
    }
    const kbRu = ['ЙЦУКЕНГШЩЗХЪ','ФЫВАПРОЛДЖЭ','ЯЧСМИТЬБЮ'];
    const kbEn = ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
    const kb = st.len === 5 ? ((wordleLang || currentLang) === 'ru' ? kbRu : kbEn) : ((wordleLang || currentLang) === 'ru' ? kbRu : kbEn);
    const kbHTML = kb.map(row => `<div class="wordle-keyboard-row">${row.split('').map(ch => `<button class="wordle-key" onclick="wordleType('${ch}')">${ch}</button>`).join('')}</div>`).join('');
    panel.innerHTML = `
        <div class="gamehead"><h2>🟩 Вордли</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="controls" style="margin-bottom:8px">
                <button class="btn ${(wordleLang||currentLang)==='ru' ? '' : 'secondary'}" onclick="setWordleLang('ru')">RU</button>
                <button class="btn ${(wordleLang||currentLang)==='en' ? '' : 'secondary'}" onclick="setWordleLang('en')">EN</button>
            </div>
            <div class="wordle-grid">${rows.join('')}</div>
            <div class="wordle-keyboard">${kbHTML}</div>
            <div class="controls">
                <button class="btn secondary" onclick="wordleBackspace()">⌫</button>
                <button class="btn" onclick="wordleEnter()">Enter</button>
            </div>
            <button class="btn secondary" onclick="startWordle()">${t('newGame')}</button>
        </div>`;
}

/* ---- CHECKERS ---- */
let checkersState = null;

function startCheckers() {
    const board = Array.from({ length: 8 }, () => Array(8).fill(null));
    for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2 === 1) board[r][c] = { color: 'black', king: false };
    for (let r = 5; r < 8; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2 === 1) board[r][c] = { color: 'white', king: false };

    checkersState = {
        board,
        turn: 'white',
        selected: null,
        over: false,
        message: 'Твой ход',
        combo: null // { r, c } — если идёт цепочка взятий
    };
    renderCheckers();
    cleanupGame = () => { checkersState = null; };
}

function checkersClick(r, c) {
    const st = checkersState;
    if (!st || st.over || st.turn !== 'white') return;
    const piece = st.board[r][c];

    // Если идёт цепочка взятий — можно кликать только по достижимым клеткам
    if (st.combo) {
        const moves = getJumpMoves(st.board, st.combo.r, st.combo.c);
        const m = moves.find(x => x.r === r && x.c === c);
        if (m) applyJump(st, st.combo.r, st.combo.c, r, c);
        return;
    }

    if (piece && piece.color === 'white') {
        // Если есть обязательное взятие — выбирать можно только фигуру, которая может бить
        const anyJump = findAnyJump(st.board, 'white');
        if (anyJump && !(anyJump.r === r && anyJump.c === c)) {
            showToast('Есть обязательное взятие!', '', '⚠️');
            return;
        }
        st.selected = [r, c];
        renderCheckers();
        return;
    }

    if (st.selected) {
        const [sr, sc] = st.selected;
        const jumps = getJumpMoves(st.board, sr, sc);
        const j = jumps.find(x => x.r === r && x.c === c);
        if (j) {
            applyJump(st, sr, sc, r, c);
            return;
        }
        const simple = getSimpleMoves(st.board, sr, sc);
        const s = simple.find(x => x.r === r && x.c === c);
        if (s) {
            // Если есть обязательное взятие — простой ход запрещён
            if (findAnyJump(st.board, 'white')) {
                showToast('Есть обязательное взятие!', '', '⚠️');
                return;
            }
            const piece2 = st.board[sr][sc];
            st.board[r][c] = piece2;
            st.board[sr][sc] = null;
            if (r === 0 && !piece2.king) piece2.king = true;
            st.turn = 'black';
            st.selected = null;
            st.message = 'Ход соперника';
            renderCheckers();
            Sound.move(); Haptic.light();
            setTimeout(checkersAIMove, 500);
        }
    }
}

// --- ПОЛУЧЕНИЕ ХОДОВ ---
function getSimpleMoves(board, r, c) {
    const p = board[r][c]; if (!p) return [];
    const dirs = p.king ? [[-1,-1],[-1,1],[1,-1],[1,1]] : (p.color === 'white' ? [[-1,-1],[-1,1]] : [[1,-1],[1,1]]);
    const res = [];
    for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && !board[nr][nc]) res.push({ r: nr, c: nc });
    }
    return res;
}

function getJumpMoves(board, r, c) {
    const p = board[r][c]; if (!p) return [];
    const dirs = p.king ? [[-1,-1],[-1,1],[1,-1],[1,1]] : (p.color === 'white' ? [[-1,-1],[-1,1]] : [[1,-1],[1,1]]);
    const res = [];
    for (const [dr, dc] of dirs) {
        const mr = r + dr, mc = c + dc, nr = r + 2*dr, nc = c + 2*dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
            const mid = board[mr][mc];
            if (mid && mid.color !== p.color && !board[nr][nc]) {
                res.push({ r: nr, c: nc, mr, mc });
            }
        }
    }
    return res;
}

function findAnyJump(board, color) {
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && p.color === color && getJumpMoves(board, r, c).length) return { r, c };
    }
    return null;
}

// --- ПРИМЕНЕНИЕ ПРЫЖКА (С ЦЕПОЧКОЙ) ---
function applyJump(st, sr, sc, r, c) {
    const jumps = getJumpMoves(st.board, sr, sc);
    const m = jumps.find(x => x.r === r && x.c === c);
    if (!m) return;

    const piece = st.board[sr][sc];
    st.board[m.mr][m.mc] = null; // съедаем
    st.board[r][c] = piece;
    st.board[sr][sc] = null;
    if (r === 0 && !piece.king) piece.king = true;

    Sound.move(); Haptic.light();

    // Проверяем, может ли эта же фигура бить дальше
    const more = getJumpMoves(st.board, r, c);
    if (more.length) {
        st.combo = { r, c };
        st.selected = [r, c];
        st.message = 'Продолжай взятие!';
        renderCheckers();
        return;
    }

    // Цепочка закончилась
    st.combo = null;
    st.selected = null;
    st.turn = 'black';
    st.message = 'Ход соперника';
    renderCheckers();
    setTimeout(checkersAIMove, 500);
}

// --- ИИ (с цепочкой взятий) ---
function checkersAIMove() {
    const st = checkersState; if (!st || st.over || st.turn !== 'black') return;

    // Ищем любой прыжок
    let jump = null;
    for (let r = 0; r < 8 && !jump; r++) for (let c = 0; c < 8 && !jump; c++) {
        const p = st.board[r][c];
        if (p && p.color === 'black') {
            const j = getJumpMoves(st.board, r, c);
            if (j.length) jump = { r, c, m: j[0] };
        }
    }

    if (jump) {
        const piece = st.board[jump.r][jump.c];
        st.board[jump.m.mr][jump.m.mc] = null;
        st.board[jump.m.r][jump.m.c] = piece;
        st.board[jump.r][jump.c] = null;
        if (jump.m.r === 7 && !piece.king) piece.king = true;

        // ИИ продолжает цепочку, пока может
        let cr = jump.m.r, cc = jump.m.c;
        let more = getJumpMoves(st.board, cr, cc);
        while (more.length) {
            const nm = more[0];
            st.board[nm.mr][nm.mc] = null;
            st.board[nm.r][nm.c] = piece;
            st.board[cr][cc] = null;
            if (nm.r === 7 && !piece.king) piece.king = true;
            cr = nm.r; cc = nm.c;
            more = getJumpMoves(st.board, cr, cc);
        }

        st.turn = 'white';
        st.message = 'Твой ход';
        renderCheckers();
        Sound.move(); Haptic.light();
        return;
    }

    // Если прыжков нет — простой ход
    const all = [];
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        const p = st.board[r][c];
        if (p && p.color === 'black') {
            getSimpleMoves(st.board, r, c).forEach(m => all.push({ r, c, m }));
        }
    }
    if (!all.length) {
        st.over = true;
        st.message = 'Ты победил!';
        renderCheckers();
        return;
    }
    const pick = all[Math.floor(Math.random() * all.length)];
    const piece = st.board[pick.r][pick.c];
    st.board[pick.m.r][pick.m.c] = piece;
    st.board[pick.r][pick.c] = null;
    if (pick.m.r === 7 && !piece.king) piece.king = true;
    st.turn = 'white';
    st.message = 'Твой ход';
    renderCheckers();
    Sound.move(); Haptic.light();
}

// --- РЕНДЕР ---
function renderCheckers() {
    const st = checkersState; if (!st) return;
    const panel = $('gamePanel'); if (!panel) return;

    let cells = '';
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        const p = st.board[r][c];
        const dark = (r + c) % 2 === 1;
        const sel = st.selected && st.selected[0] === r && st.selected[1] === c;
        const isCombo = st.combo && st.combo.r === r && st.combo.c === c;
        const canPick = p && p.color === 'white' && st.turn === 'white';
        cells += `<div class="checkers-cell ${dark ? 'dark' : 'light'} ${sel || isCombo ? 'selected' : ''} ${canPick ? 'pickable' : ''}" onclick="checkersClick(${r},${c})">`
            + (p ? `<div class="checkers-piece ${p.color} ${p.king ? 'king' : ''}"></div>` : '')
            + `</div>`;
    }

    panel.innerHTML = `
        <div class="gamehead">
            <h2>⚫ Шашки</h2>
            <button class="btn secondary" onclick="back()">${t('back')}</button>
        </div>
        <div class="center">
            <div class="hand-label">${st.message}</div>
            <div class="checkers-board">${cells}</div>
            <button class="btn secondary" onclick="startCheckers()">${t('newGame')}</button>
        </div>`;
}

/* ---- NEON SNAKE ---- */
let snakeInterval=null, snake=[], snakeDir={x:1,y:0}, snakeNextDir={x:1,y:0}, snakeFood={x:10,y:10}, snakeScore=0, snakeOver=false, snakeCanvas=null, snakeCtx=null;
const SNAKE_SIZE=20;
function startSnake() {
    clearInterval(snakeInterval); window.removeEventListener('keydown',snakeKeyHandler); snakePaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🐍 Neon Snake</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="snake-score">${t('score')}: <span class="score" id="snakeScore">0</span></div>
            <canvas id="snakeCanvas" width="400" height="400"></canvas>
            <p class="hint" id="snakeHint">Стрелки или WASD. Свайп по полю. Через стены можно проходить!</p>
            <div class="directional-pad snake-pad" aria-label="Управление Змейкой">
                <button type="button" class="control-btn" aria-label="Вверх" onclick="changeSnakeDir(0,-1)">↑</button>
                <button type="button" class="control-btn" aria-label="Влево" onclick="changeSnakeDir(-1,0)">←</button>
                <button type="button" class="control-btn" aria-label="Вниз" onclick="changeSnakeDir(0,1)">↓</button>
                <button type="button" class="control-btn" aria-label="Вправо" onclick="changeSnakeDir(1,0)">→</button>
            </div>
            <button class="btn" onclick="startSnake()">${t('restart')}</button>
            <button class="btn secondary" id="snakePauseBtn" onclick="toggleSnakePause()">${t('pause')}</button>
        </div>`;
    snakeCanvas = $('snakeCanvas'); snakeCtx = snakeCanvas.getContext('2d');
    snake = [{x:8,y:10},{x:7,y:10},{x:6,y:10}];
    snakeDir = {x:1,y:0}; snakeNextDir = {x:1,y:0}; snakeScore = 0; snakeOver = false;
    placeSnakeFood(); $('snakeScore').textContent = 0; drawSnake();
    addSwipe(snakeCanvas, dir => { const map = { up: [0,-1], down: [0,1], left: [-1,0], right: [1,0] }; changeSnakeDir(...map[dir]); });
    snakeInterval = setInterval(stepSnake,115);
    cleanupGame = () => { clearInterval(snakeInterval); window.removeEventListener('keydown',snakeKeyHandler); };
    window.addEventListener('keydown',snakeKeyHandler);
}
function toggleSnakePause() {
    if (snakeOver) return;
    snakePaused=!snakePaused; clearInterval(snakeInterval);
    if (!snakePaused) snakeInterval=setInterval(stepSnake,115);
    const b=$('snakePauseBtn'); if (b) b.textContent = snakePaused?t('resume'):t('pause');
    Haptic.light();
}
function snakeKeyHandler(event) {
    if (event.key==='p'||event.key==='P'||event.key==='Escape'){ event.preventDefault(); toggleSnakePause(); return; }
    const keys = {ArrowUp:[0,-1],w:[0,-1],W:[0,-1],ArrowDown:[0,1],s:[0,1],S:[0,1],ArrowLeft:[-1,0],a:[-1,0],A:[-1,0],ArrowRight:[1,0],d:[1,0],D:[1,0]};
    if (keys[event.key]) { event.preventDefault(); changeSnakeDir(...keys[event.key]); }
}
function changeSnakeDir(x,y){ if (x === -snakeDir.x && y === -snakeDir.y) return; snakeNextDir = {x,y}; }
function placeSnakeFood(){ do { snakeFood = {x:Math.floor(Math.random()*SNAKE_SIZE),y:Math.floor(Math.random()*SNAKE_SIZE)}; } while (snake.some(p => p.x===snakeFood.x && p.y===snakeFood.y)); }
function stepSnake() {
    if (snakeOver || snakePaused) return;
    snakeDir = {...snakeNextDir};
    const head = {x:(snake[0].x+snakeDir.x+SNAKE_SIZE)%SNAKE_SIZE,y:(snake[0].y+snakeDir.y+SNAKE_SIZE)%SNAKE_SIZE};
    const eating = head.x === snakeFood.x && head.y === snakeFood.y;
    const bodyToCheck = eating ? snake : snake.slice(0,-1);
    if (bodyToCheck.some(p => p.x===head.x && p.y===head.y)) {
        snakeOver = true; clearInterval(snakeInterval);
        $('snakeHint').textContent = t('gameOver')+'! '+t('score')+': '+snakeScore;
        updateRecord('snake',snakeScore); Sound.gameover(); Haptic.heavy(); drawSnake(); return;
    }
    snake.unshift(head);
    if (eating) { snakeScore++; $('snakeScore').textContent = snakeScore; Sound.eat(); Haptic.light(); placeSnakeFood(); } else snake.pop();
    drawSnake();
}
function drawSnake() {
    if (!snakeCtx) return;
    const ctx = snakeCtx;
    ctx.clearRect(0,0,400,400);
    ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(0,0,400,400);
    ctx.strokeStyle = 'rgba(255,255,255,.035)'; ctx.lineWidth = 1;
    for (let i=0;i<=20;i++){ ctx.beginPath(); ctx.moveTo(i*20,0); ctx.lineTo(i*20,400); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0,i*20); ctx.lineTo(400,i*20); ctx.stroke(); }
    ctx.fillStyle = '#ff647c'; ctx.shadowColor = '#ff647c'; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(snakeFood.x*20+10,snakeFood.y*20+10,7,0,Math.PI*2); ctx.fill(); ctx.shadowBlur = 0;
    snake.forEach((part,index) => { ctx.fillStyle = index===0?'#b5fff1':'#42d6b7'; ctx.shadowColor='#42d6b7'; ctx.shadowBlur=index===0?13:7; ctx.beginPath(); ctx.roundRect(part.x*20+2,part.y*20+2,16,16,5); ctx.fill(); });
    ctx.shadowBlur = 0;
    if (snakePaused && !snakeOver) { ctx.fillStyle='rgba(0,0,0,.55)'; ctx.fillRect(0,0,400,400); ctx.fillStyle='white'; ctx.font='bold 27px Arial'; ctx.textAlign='center'; ctx.fillText(t('pause').toUpperCase(),200,200); }
    if (snakeOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,400,400); ctx.fillStyle='white'; ctx.font='bold 27px Arial'; ctx.textAlign='center'; ctx.fillText('GAME OVER',200,190); }
}

/* ---- 2048 ---- */
let grid2048=[], score2048=0, gameOver2048=false;
function start2048() {
    window.removeEventListener('keydown',key2048); grid2048Paused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🔢 2048</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <p>${t('score')}: <b class="score" id="score2048">0</b></p>
            <div class="board2048" id="board2048"></div>
            <div class="directional-pad puzzle-pad" aria-label="Управление 2048">
                <button type="button" class="control-btn" aria-label="Вверх" onclick="move2048('up')">↑</button>
                <button type="button" class="control-btn" aria-label="Влево" onclick="move2048('left')">←</button>
                <button type="button" class="control-btn" aria-label="Вниз" onclick="move2048('down')">↓</button>
                <button type="button" class="control-btn" aria-label="Вправо" onclick="move2048('right')">→</button>
            </div>
            <p class="hint" id="hint2048">Стрелки или свайпы.</p>
            <button class="btn" onclick="start2048()">${t('newGame')}</button>
            <button class="btn secondary" id="2048PauseBtn" onclick="toggle2048Pause()">${t('pause')}</button>
        </div>`;
    grid2048 = Array.from({length:4},()=>[0,0,0,0]); score2048 = 0; gameOver2048 = false;
    addTile2048(); addTile2048(); render2048();
    addSwipe($('board2048'), dir => move2048(dir));
    cleanupGame = () => window.removeEventListener('keydown',key2048);
    window.addEventListener('keydown',key2048);
}
function toggle2048Pause() { grid2048Paused=!grid2048Paused; const b=$('2048PauseBtn'); if (b) b.textContent = grid2048Paused?t('resume'):t('pause'); Haptic.light(); }
function addTile2048() { const e=[]; for(let r=0;r<4;r++)for(let c=0;c<4;c++) if(grid2048[r][c]===0) e.push([r,c]); if(!e.length)return; const [r,c]=e[Math.floor(Math.random()*e.length)]; grid2048[r][c]=Math.random()<.9?2:4; }
function render2048() { const b=$('board2048'); if(!b)return; b.innerHTML=''; grid2048.flat().forEach(v=>{ const tile=document.createElement('div'); tile.className='tile2048'; tile.textContent=v||''; if(v)tile.dataset.v=v; b.appendChild(tile); }); const sc=$('score2048'); if (sc) sc.textContent = score2048; }
function key2048(event) {
    if (event.key==='p'||event.key==='P'||event.key==='Escape'){ event.preventDefault(); toggle2048Pause(); return; }
    const map = {ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
    if (map[event.key]) { event.preventDefault(); move2048(map[event.key]); }
}
function move2048(dir) {
    if (gameOver2048 || grid2048Paused) return;
    const old = JSON.stringify(grid2048); let merged=false;
    for (let i=0;i<4;i++) {
        let line=[]; for(let j=0;j<4;j++) line.push(dir==='left'||dir==='right'?grid2048[i][j]:grid2048[j][i]);
        if (dir==='right'||dir==='down') line.reverse();
        line = line.filter(v => v!==0);
        for (let j=0;j<line.length-1;j++) if (line[j]===line[j+1]) { line[j]*=2; score2048+=line[j]; line.splice(j+1,1); merged=true; }
        while (line.length<4) line.push(0);
        if (dir==='right'||dir==='down') line.reverse();
        for (let j=0;j<4;j++) { if (dir==='left'||dir==='right') grid2048[i][j]=line[j]; else grid2048[j][i]=line[j]; }
    }
    if (old !== JSON.stringify(grid2048)) {
        addTile2048(); render2048(); if (merged) { Sound.score(); Haptic.light(); } else Haptic.light();
        if (grid2048.flat().includes(2048)) { const before = getCoins(); $('hint2048').textContent = 'Победа! 2048!'; updateRecord('2048',score2048); showVictoryToast('2048', getCoins() - before); }
        else if (is2048GameOver()) { gameOver2048 = true; $('hint2048').textContent = t('gameOver')+': '+score2048; updateRecord('2048',score2048); Sound.gameover(); Haptic.heavy(); }
    }
}
function is2048GameOver() { for(let r=0;r<4;r++)for(let c=0;c<4;c++){ if(grid2048[r][c]===0)return false; if(r<3&&grid2048[r][c]===grid2048[r+1][c])return false; if(c<3&&grid2048[r][c]===grid2048[r][c+1])return false; } return true; }

/* ---- MEMORY ---- */
const memoryEmojis = ['🚀','🐱','🎮','🌙','🍕','⚽','🎧','⭐','🦊','🍀','🎸','🌈','🐼','🍉','🏀','🛸','🦄','🍩','🎲','🌻','🐸','🧩','🍓','🚲','🐙','🎯','🪁','🦋','🥝','🎹','🌍','🧸'];
let memoryDeck=[], memoryOpen=[], memoryMoves=0, memoryMatched=0, memorySeconds=0, memoryTimer=null, memoryFlipTimeout=null, memoryLock=false, memoryStarted=false, memoryPairsTotal=8, memoryLevel=4;
function startMemory(level=4) {
    stopMemory(); memoryLevel=[4,6,8].includes(level)?level:4; memoryPairsTotal=memoryLevel*memoryLevel/2; memoryPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🧠 Memory Match</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="memory-levels">
                <button class="btn ${memoryLevel===4?'':'secondary'}" onclick="startMemory(4)">4×4</button>
                <button class="btn ${memoryLevel===6?'':'secondary'}" onclick="startMemory(6)">6×6</button>
                <button class="btn ${memoryLevel===8?'':'secondary'}" onclick="startMemory(8)">8×8</button>
            </div>
            <div class="memory-info">
                <span>Ходы: <b class="score" id="memoryMoves">0</b></span>
                <span>Пары: <b class="score" id="memoryPairs">0/${memoryPairsTotal}</b></span>
                <span>Время: <b class="score" id="memoryTime">00:00</b></span>
            </div>
            <div class="memory-board level-${memoryLevel}" id="memoryBoard"></div>
            <p class="hint" id="memoryHint">Найди все ${memoryPairsTotal} пар</p>
            <button class="btn" onclick="startMemory(${memoryLevel})">${t('newGame')}</button>
            <button class="btn secondary" id="memoryPauseBtn" onclick="toggleMemoryPause()">${t('pause')}</button>
        </div>`;
    memoryDeck = memoryEmojis.slice(0,memoryPairsTotal); memoryDeck = [...memoryDeck,...memoryDeck].sort(()=>Math.random()-.5);
    memoryOpen=[]; memoryMoves=0; memoryMatched=0; memorySeconds=0; memoryLock=false; memoryStarted=false;
    renderMemory(); cleanupGame = stopMemory;
}
function toggleMemoryPause() { memoryPaused=!memoryPaused; if (memoryPaused) clearInterval(memoryTimer); else if (memoryStarted) { memoryTimer = setInterval(() => { memorySeconds++; const tt=$('memoryTime'); if (tt) tt.textContent = String(Math.floor(memorySeconds/60)).padStart(2,'0')+':'+String(memorySeconds%60).padStart(2,'0'); },1000); } const b=$('memoryPauseBtn'); if (b) b.textContent = memoryPaused?t('resume'):t('pause'); Haptic.light(); }
function renderMemory() { const board=$('memoryBoard'); if(!board)return; board.innerHTML=''; memoryDeck.forEach((emoji,index)=>{ const c=document.createElement('button'); c.className='memory-card'; c.type='button'; c.textContent='?'; c.addEventListener('click',()=>flipMemoryCard(index,c)); board.appendChild(c); }); }
function flipMemoryCard(index,card) {
    if (memoryPaused || memoryLock || card.classList.contains('flipped') || card.classList.contains('matched')) return;
    Haptic.light();
    if (!memoryStarted) { memoryStarted = true; memoryTimer = setInterval(() => { memorySeconds++; const tt=$('memoryTime'); if (tt) tt.textContent = String(Math.floor(memorySeconds/60)).padStart(2,'0')+':'+String(memorySeconds%60).padStart(2,'0'); },1000); }
    card.classList.add('flipped'); card.textContent = memoryDeck[index]; Sound.flip();
    memoryOpen.push({index,card});
    if (memoryOpen.length < 2) return;
    memoryMoves++; $('memoryMoves').textContent = memoryMoves;
    const first = memoryOpen[0], second = memoryOpen[1];
    if (memoryDeck[first.index] === memoryDeck[second.index]) {
        first.card.classList.add('matched'); second.card.classList.add('matched'); first.card.disabled=true; second.card.disabled=true;
        memoryMatched++; $('memoryPairs').textContent = memoryMatched+'/'+memoryPairsTotal; Sound.match(); Haptic.medium(); memoryOpen=[];
        if (memoryMatched === memoryPairsTotal) { const before = getCoins(); clearInterval(memoryTimer); $('memoryHint').textContent = 'Win! '+memoryMoves+' '+t('moves'); updateMemoryRecord(memoryMoves); showVictoryToast('memory', getCoins() - before); Sound.score(); }
    } else {
        memoryLock = true;
        memoryFlipTimeout = setTimeout(() => { first.card.classList.remove('flipped'); second.card.classList.remove('flipped'); first.card.textContent='?'; second.card.textContent='?'; memoryOpen=[]; memoryLock=false; memoryFlipTimeout=null; },750);
    }
}
function stopMemory(){ clearInterval(memoryTimer); memoryTimer=null; clearTimeout(memoryFlipTimeout); memoryFlipTimeout=null; memoryOpen=[]; memoryLock=false; }

/* ---- ORBIT DODGE ---- */
let dodgeCanvas=null, dodgeCtx=null, dodgeAnimation=null, dodgeLastTime=0, dodgePlayer={x:250,y:350}, dodgeObstacles=[], dodgeScore=0, dodgeOver=false, dodgeKeys={}, dodgeSpawn=0;
function startDodge() {
    cancelAnimationFrame(dodgeAnimation); window.removeEventListener('keydown',dodgeKeyDown); window.removeEventListener('keyup',dodgeKeyUp); dodgePaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🪐 Orbit Dodge</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <p>${t('score')}: <b class="score" id="dodgeScore">0</b></p>
            <canvas id="dodgeCanvas" width="600" height="400"></canvas>
            <p class="hint" id="dodgeHint">Уклоняйся от препятствий!</p>
            <div class="dodge-controls">
                <button class="control-btn" onpointerdown="setDodgeDirection('left',true)" onpointerup="setDodgeDirection('left',false)" onpointercancel="setDodgeDirection('left',false)" onpointerleave="setDodgeDirection('left',false)">←</button>
                <button class="control-btn" onpointerdown="setDodgeDirection('right',true)" onpointerup="setDodgeDirection('right',false)" onpointercancel="setDodgeDirection('right',false)" onpointerleave="setDodgeDirection('right',false)">→</button>
            </div>
            <button class="btn" onclick="startDodge()">${t('restart')}</button>
            <button class="btn secondary" id="dodgePauseBtn" onclick="toggleDodgePause()">${t('pause')}</button>
        </div>`;
    dodgeCanvas = $('dodgeCanvas'); dodgeCtx = dodgeCanvas.getContext('2d');
    dodgePlayer = {x:300,y:350}; dodgeObstacles=[]; dodgeScore=0; dodgeOver=false; dodgeSpawn=0; dodgeLastTime=0; dodgeKeys={};
    $('dodgeScore').textContent = 0;
    cleanupGame = () => { cancelAnimationFrame(dodgeAnimation); window.removeEventListener('keydown',dodgeKeyDown); window.removeEventListener('keyup',dodgeKeyUp); dodgeKeys={}; };
    window.addEventListener('keydown',dodgeKeyDown); window.addEventListener('keyup',dodgeKeyUp);
    dodgeAnimation = requestAnimationFrame(dodgeLoop);
}
function toggleDodgePause() { if (dodgeOver) return; dodgePaused=!dodgePaused; if (dodgePaused) cancelAnimationFrame(dodgeAnimation); else { dodgeLastTime=0; dodgeAnimation=requestAnimationFrame(dodgeLoop); } const b=$('dodgePauseBtn'); if (b) b.textContent = dodgePaused?t('resume'):t('pause'); drawDodge(); Haptic.light(); }
function setDodgeDirection(direction,pressed){ dodgeKeys[direction] = pressed; }
function dodgeKeyDown(event){
    if (event.key==='p'||event.key==='P'||event.key==='Escape'){ event.preventDefault(); toggleDodgePause(); return; }
    const map = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'};
    if (map[event.key]) { event.preventDefault(); dodgeKeys[map[event.key]] = true; }
}
function dodgeKeyUp(event){ const map = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'}; if (map[event.key]) dodgeKeys[map[event.key]] = false; }
function dodgeLoop(time) {
    if (activeGame !== 'dodge' || dodgeOver || dodgePaused) return;
    if (!dodgeLastTime) dodgeLastTime = time;
    const delta = Math.min((time-dodgeLastTime)/16.67,2); dodgeLastTime = time;
    updateDodge(delta); drawDodge(); dodgeAnimation = requestAnimationFrame(dodgeLoop);
}
function updateDodge(delta) {
    const speed = 5*delta;
    if (dodgeKeys.left) dodgePlayer.x -= speed;
    if (dodgeKeys.right) dodgePlayer.x += speed;
    dodgePlayer.x = Math.max(13,Math.min(587,dodgePlayer.x));
    dodgeSpawn += delta;
    if (dodgeSpawn > 30) { dodgeSpawn = 0; dodgeObstacles.push({x:Math.random()*580+10,y:-20,r:Math.random()*10+8,speed:2.5+Math.random()*2+dodgeScore*.015}); }
    dodgeObstacles.forEach(o => o.y += o.speed*delta);
    dodgeObstacles = dodgeObstacles.filter(o => o.y < 430);
    dodgeScore += delta*.08; $('dodgeScore').textContent = Math.floor(dodgeScore);
    for (const o of dodgeObstacles) {
        const dx = dodgePlayer.x-o.x, dy = dodgePlayer.y-o.y;
        if (Math.sqrt(dx*dx+dy*dy) < o.r+10) { dodgeOver=true; $('dodgeHint').textContent = t('gameOver')+': '+Math.floor(dodgeScore); updateRecord('dodge',Math.floor(dodgeScore)); Sound.gameover(); Haptic.heavy(); break; }
    }
}
function drawDodge() {
    const ctx = dodgeCtx; ctx.clearRect(0,0,600,400);
    ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(0,0,600,400);
    for (let i=0;i<45;i++){ ctx.fillStyle='rgba(255,255,255,.35)'; ctx.fillRect((i*97)%600,(i*53)%400,2,2); }
    dodgeObstacles.forEach(o => { ctx.beginPath(); ctx.fillStyle='#ff647c'; ctx.shadowColor='#ff647c'; ctx.shadowBlur=12; ctx.arc(o.x,o.y,o.r,0,Math.PI*2); ctx.fill(); });
    ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.fillStyle='#63e5d0'; ctx.shadowColor='#63e5d0'; ctx.shadowBlur=16;
    ctx.moveTo(dodgePlayer.x,dodgePlayer.y-13); ctx.lineTo(dodgePlayer.x-11,dodgePlayer.y+11); ctx.lineTo(dodgePlayer.x+11,dodgePlayer.y+11); ctx.closePath(); ctx.fill(); ctx.shadowBlur=0;
    if (dodgePaused && !dodgeOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,600,400); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 28px Arial'; ctx.fillText(t('pause').toUpperCase(),300,190); }
    if (dodgeOver) { ctx.fillStyle='rgba(0,0,0,.65)'; ctx.fillRect(0,0,600,400); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 30px Arial'; ctx.fillText('GAME OVER',300,190); ctx.font='17px Arial'; ctx.fillText(t('score')+': '+Math.floor(dodgeScore),300,225); }
}

/* ---- FLAPPY BIRD ---- */
let flappyCanvas=null, flappyCtx=null, flappyAnimation=null, flappyLastTime=0, flappyBird={x:95,y:170,velocity:0}, flappyPipes=[], flappyScore=0, flappyStarted=false, flappyOver=false, flappySpawn=0;
const FLAPPY_GRAVITY=.26, FLAPPY_FLAP=-5.2;
function startFlappy() {
    cancelAnimationFrame(flappyAnimation); window.removeEventListener('keydown',flappyKeyHandler); flappyPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🐤 Flappy Bird</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
                <div class="center">
            <div class="game-stats"><span>${t('score')}: <b class="score" id="flappyScore">0</b></span><span>${t('record')}: <b class="score" id="flappyBest">${profile.records.flappy||0}</b></span></div>
            <canvas id="flappyCanvas" width="480" height="300"></canvas>
            <p class="hint" id="flappyHint">Нажми на экран, кнопку или пробел.</p>
            <div class="controls"><button class="btn" onclick="flappyAction()">Взмах!</button></div>
            <button class="btn secondary" onclick="startFlappy()">${t('restart')}</button>
            <button class="btn secondary" id="flappyPauseBtn" onclick="toggleFlappyPause()">${t('pause')}</button>
        </div>`;
    flappyCanvas = $('flappyCanvas'); flappyCtx = flappyCanvas.getContext('2d');
    flappyBird = {x:95,y:150,velocity:0}; flappyPipes=[]; flappyScore=0; flappyStarted=false; flappyOver=false; flappySpawn=0; flappyLastTime=0;
    flappyCanvas.addEventListener('pointerdown',flappyPointerHandler);
    cleanupGame = () => { cancelAnimationFrame(flappyAnimation); window.removeEventListener('keydown',flappyKeyHandler); if (flappyCanvas) flappyCanvas.removeEventListener('pointerdown',flappyPointerHandler); };
    window.addEventListener('keydown',flappyKeyHandler); drawFlappy();
}
function toggleFlappyPause() { if (flappyOver) return; if (!flappyStarted) return; flappyPaused=!flappyPaused; if (flappyPaused) cancelAnimationFrame(flappyAnimation); else { flappyLastTime=0; flappyAnimation=requestAnimationFrame(flappyLoop); } const b=$('flappyPauseBtn'); if (b) b.textContent = flappyPaused?t('resume'):t('pause'); drawFlappy(); Haptic.light(); }
function flappyPointerHandler(event){ event.preventDefault(); flappyAction(); }
function flappyKeyHandler(event){
    if (event.key==='p'||event.key==='P'||event.key==='Escape'){ event.preventDefault(); toggleFlappyPause(); return; }
    if (event.code==='Space'||event.key==='ArrowUp') { event.preventDefault(); if (activeGame==='flappy') flappyAction(); }
}
function flappyAction() {
    if (activeGame !== 'flappy' || flappyOver) return;
    if (flappyPaused) flappyPaused = false;
    if (!flappyStarted) { flappyStarted=true; flappyLastTime=0; flappyAnimation = requestAnimationFrame(flappyLoop); }
    flappyBird.velocity = FLAPPY_FLAP; Sound.flap(); Haptic.light();
}
function flappyLoop(time) {
    if (activeGame !== 'flappy' || flappyOver || flappyPaused) return;
    if (!flappyLastTime) flappyLastTime = time;
    const delta = Math.min((time-flappyLastTime)/16.67,1.6); flappyLastTime = time;
    updateFlappy(delta); drawFlappy(); if (!flappyOver) flappyAnimation = requestAnimationFrame(flappyLoop);
}
function updateFlappy(delta) {
    flappyBird.velocity += FLAPPY_GRAVITY*delta; flappyBird.y += flappyBird.velocity*delta;
    flappySpawn += delta;
    if (flappySpawn > 110) { flappySpawn=0; const gap=140; const top=35+Math.random()*105; flappyPipes.push({x:500,top,gap,passed:false}); }
    flappyPipes.forEach(p => p.x -= 2.2*delta); flappyPipes = flappyPipes.filter(p => p.x > -65);
    for (const p of flappyPipes) {
        if (!p.passed && p.x+55 < flappyBird.x) { p.passed=true; flappyScore++; $('flappyScore').textContent = flappyScore; Sound.score(); Haptic.medium(); }
        const wX = flappyBird.x+13 > p.x && flappyBird.x-13 < p.x+55;
        const oG = flappyBird.y-11 < p.top || flappyBird.y+11 > p.top+p.gap;
        if (wX && oG) endFlappy();
    }
    if (flappyBird.y < 0 || flappyBird.y > 300) endFlappy();
}
function endFlappy() { if (flappyOver) return; flappyOver=true; $('flappyHint').textContent = t('gameOver')+': '+flappyScore; updateRecord('flappy',flappyScore); $('flappyBest').textContent = profile.records.flappy||0; Sound.gameover(); Haptic.heavy(); cancelAnimationFrame(flappyAnimation); }
function drawFlappy() {
    const ctx = flappyCtx; ctx.clearRect(0,0,480,300);
    const sky = ctx.createLinearGradient(0,0,0,300); sky.addColorStop(0,'#83d8f5'); sky.addColorStop(1,'#d7f4ff');
    if (!window.skinOn) { ctx.fillStyle = sky; ctx.fillRect(0,0,480,300); }
    ctx.fillStyle='rgba(255,255,255,.75)';
    [[65,55],[220,90],[390,45]].forEach(([x,y]) => { ctx.beginPath(); ctx.arc(x,y,17,0,Math.PI*2); ctx.arc(x+18,y+4,13,0,Math.PI*2); ctx.arc(x-16,y+7,12,0,Math.PI*2); ctx.fill(); });
    flappyPipes.forEach(p => { ctx.fillStyle='#36a85b'; ctx.fillRect(p.x,0,55,p.top-8); ctx.fillRect(p.x-5,p.top-8,65,8); ctx.fillRect(p.x,p.top+p.gap+8,55,300-(p.top+p.gap+8)); ctx.fillRect(p.x-5,p.top+p.gap,65,8); });
    ctx.fillStyle='#e6b83f'; ctx.strokeStyle='#9b6b22'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.ellipse(flappyBird.x,flappyBird.y,14,11,0,0,Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle='white'; ctx.beginPath(); ctx.arc(flappyBird.x+5,flappyBird.y-4,4,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(flappyBird.x+6,flappyBird.y-4,1.8,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#ef8b32'; ctx.beginPath(); ctx.moveTo(flappyBird.x+12,flappyBird.y); ctx.lineTo(flappyBird.x+22,flappyBird.y+3); ctx.lineTo(flappyBird.x+12,flappyBird.y+6); ctx.fill();
    ctx.fillStyle='#c9a45b'; ctx.fillRect(0,286,480,14);
    if (!flappyStarted) { ctx.fillStyle='rgba(0,0,0,.45)'; ctx.fillRect(0,0,480,300); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 23px Arial'; ctx.fillText('Нажми, чтобы начать',240,150); }
    if (flappyPaused && !flappyOver) { ctx.fillStyle='rgba(0,0,0,.55)'; ctx.fillRect(0,0,480,300); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 28px Arial'; ctx.fillText(t('pause').toUpperCase(),240,155); }
    if (flappyOver) { ctx.fillStyle='rgba(0,0,0,.45)'; ctx.fillRect(0,0,480,300); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 30px Arial'; ctx.fillText('GAME OVER',240,145); ctx.font='18px Arial'; ctx.fillText(t('score')+': '+flappyScore,240,178); }
}

/* ---- TETRIS ---- */
const TETRIS_COLS=10, TETRIS_ROWS=15, TETRIS_BLOCK=24;
const TETRIS_SHAPES = [
    {matrix:[[1,1,1,1]],color:'#55d6c2'},{matrix:[[1,1],[1,1]],color:'#f4d35e'},{matrix:[[0,1,0],[1,1,1]],color:'#b58cff'},
    {matrix:[[1,0,0],[1,1,1]],color:'#5da9ff'},{matrix:[[0,0,1],[1,1,1]],color:'#ff9f5a'},{matrix:[[0,1,1],[1,1,0]],color:'#70d68a'},{matrix:[[1,1,0],[0,1,1]],color:'#ff718b'}
];
let tetrisCanvas=null, tetrisCtx=null, tetrisBoard=[], tetrisPiece=null, tetrisNext=null, tetrisScore=0, tetrisLines=0, tetrisLevel=1, tetrisOver=false, tetrisPaused=false, tetrisAnimation=null, tetrisLastTime=0, tetrisDropCounter=0;
function randomTetrisPiece() { const s = TETRIS_SHAPES[Math.floor(Math.random()*TETRIS_SHAPES.length)]; return {matrix:s.matrix.map(r=>[...r]),color:s.color,x:Math.floor(TETRIS_COLS/2)-Math.ceil(s.matrix[0].length/2),y:0}; }
function startTetris() {
    cancelAnimationFrame(tetrisAnimation); window.removeEventListener('keydown',tetrisKeyHandler); tetrisPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🧱 Tetris</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="tetris-layout">
                <canvas id="tetrisCanvas" width="240" height="360"></canvas>
                <div class="tetris-next-wrap">
                    <p class="hint" style="margin:0 0 6px;">Следующая:</p>
                    <canvas class="tetris-next" id="tetrisNext" width="100" height="100"></canvas>
                    <button class="btn secondary tetris-pause" onclick="toggleTetrisPause()" id="tetrisPause">${t('pause')}</button>
                </div>
            </div>
            <div class="directional-pad tetris-pad" aria-label="Управление Тетрисом">
                <button type="button" class="control-btn" aria-label="Влево" onclick="moveTetris(-1)">←</button>
                <button type="button" class="control-btn" aria-label="Вправо" onclick="moveTetris(1)">→</button>
                <button type="button" class="control-btn" aria-label="Вниз" onclick="softDropTetris()">↓</button>
                <button type="button" class="control-btn" aria-label="Повернуть" onclick="rotateTetris()">↻</button>
            </div>
            <div class="tetris-stats">
                <span>${t('score')}: <b id="tetrisScore">0</b></span>
                <span>Линии: <b id="tetrisLines">0</b></span>
                <span>Уровень: <b id="tetrisLevel">1</b></span>
            </div>
            <p class="hint" id="tetrisHint" style="margin:6px 0 4px;">← → · ↑ · ↓ · Space · Свайпы</p>
            <button class="btn tetris-newgame" onclick="startTetris()">${t('newGame')}</button>
        </div>`;
    tetrisCanvas = $('tetrisCanvas'); tetrisCtx = tetrisCanvas.getContext('2d');
    tetrisBoard = Array.from({length:TETRIS_ROWS},()=>Array(TETRIS_COLS).fill(0));
    tetrisScore=0; tetrisLines=0; tetrisLevel=1; tetrisOver=false; tetrisPaused=false; tetrisLastTime=0; tetrisDropCounter=0;
    tetrisPiece = randomTetrisPiece(); tetrisNext = randomTetrisPiece(); updateTetrisStats();
    addSwipe(tetrisCanvas, dir => {
        if (dir === 'left') moveTetris(-1);
        else if (dir === 'right') moveTetris(1);
        else if (dir === 'down') hardDropTetris();
        else if (dir === 'up') rotateTetris();
    });
    cleanupGame = () => { cancelAnimationFrame(tetrisAnimation); window.removeEventListener('keydown',tetrisKeyHandler); };
    window.addEventListener('keydown',tetrisKeyHandler); tetrisAnimation = requestAnimationFrame(tetrisLoop);
}
function tetrisCollides(piece,offsetX=0,offsetY=0,matrix=piece.matrix) {
    for (let y=0;y<matrix.length;y++) for (let x=0;x<matrix[y].length;x++) {
        if (!matrix[y][x]) continue;
        const bx = piece.x+x+offsetX, by = piece.y+y+offsetY;
        if (bx<0 || bx>=TETRIS_COLS || by>=TETRIS_ROWS) return true;
        if (by>=0 && tetrisBoard[by][bx]) return true;
    }
    return false;
}
function getGhostY() { let g = tetrisPiece.y; while (!tetrisCollides(tetrisPiece,0,g - tetrisPiece.y + 1)) g++; return g; }
function moveTetris(dir) { if (tetrisOver||tetrisPaused) return; if (!tetrisCollides(tetrisPiece,dir,0)) { tetrisPiece.x += dir; Sound.move(); Haptic.light(); } drawTetris(); }
function rotateMatrix(m) { return m[0].map((_,i)=>m.map(row=>row[i]).reverse()); }
function rotateTetris() {
    if (tetrisOver||tetrisPaused) return;
    const r = rotateMatrix(tetrisPiece.matrix);
    if (!tetrisCollides(tetrisPiece,0,0,r)) tetrisPiece.matrix = r;
    else if (!tetrisCollides(tetrisPiece,-1,0,r)) { tetrisPiece.x--; tetrisPiece.matrix = r; }
    else if (!tetrisCollides(tetrisPiece,1,0,r)) { tetrisPiece.x++; tetrisPiece.matrix = r; }
    Sound.move(); Haptic.light(); drawTetris();
}
function softDropTetris() { if (tetrisOver||tetrisPaused) return; if (!tetrisCollides(tetrisPiece,0,1)) { tetrisPiece.y++; tetrisScore++; Sound.move(); } else lockTetrisPiece(); updateTetrisStats(); drawTetris(); }
function hardDropTetris() { if (tetrisOver||tetrisPaused) return; while (!tetrisCollides(tetrisPiece,0,1)) { tetrisPiece.y++; tetrisScore+=2; } lockTetrisPiece(); updateTetrisStats(); drawTetris(); Haptic.medium(); }
function lockTetrisPiece() {
    tetrisPiece.matrix.forEach((row,y)=>row.forEach((v,x)=>{ if (v && tetrisPiece.y+y>=0) tetrisBoard[tetrisPiece.y+y][tetrisPiece.x+x] = tetrisPiece.color; }));
    clearTetrisLines();
    tetrisPiece = tetrisNext; tetrisPiece.x = Math.floor(TETRIS_COLS/2)-Math.ceil(tetrisPiece.matrix[0].length/2); tetrisPiece.y = 0;
    tetrisNext = randomTetrisPiece();
    if (tetrisCollides(tetrisPiece)) { tetrisOver=true; $('tetrisHint').textContent = t('gameOver')+': '+tetrisScore; updateRecord('tetris',tetrisScore); Sound.gameover(); Haptic.heavy(); cancelAnimationFrame(tetrisAnimation); }
}
function clearTetrisLines() {
    let cleared = 0;
    for (let y=TETRIS_ROWS-1;y>=0;y--) { if (tetrisBoard[y].every(Boolean)) { tetrisBoard.splice(y,1); tetrisBoard.unshift(Array(TETRIS_COLS).fill(0)); cleared++; y++; } }
    if (cleared) { tetrisLines += cleared; tetrisScore += [0,100,300,500,800][cleared]*tetrisLevel; tetrisLevel = Math.floor(tetrisLines/10)+1; Sound.line(); Haptic.medium(); }
    updateTetrisStats();
}
function updateTetrisStats() { if ($('tetrisScore')) $('tetrisScore').textContent = tetrisScore; if ($('tetrisLines')) $('tetrisLines').textContent = tetrisLines; if ($('tetrisLevel')) $('tetrisLevel').textContent = tetrisLevel; }
function drawTetrisCell(ctx,x,y,color,size) { ctx.fillStyle = color; ctx.fillRect(x*size+1,y*size+1,size-2,size-2); ctx.fillStyle='rgba(255,255,255,.18)'; ctx.fillRect(x*size+3,y*size+3,size-6,3); }
function drawTetris() {
    if (!tetrisCtx) return;
    const ctx = tetrisCtx; const H = TETRIS_ROWS*TETRIS_BLOCK;
    ctx.clearRect(0,0,240,H); ctx.fillStyle='rgba(0,0,0,.22)'; ctx.fillRect(0,0,240,H);
    ctx.strokeStyle='rgba(255,255,255,.07)';
    for (let x=0;x<=TETRIS_COLS;x++){ ctx.beginPath(); ctx.moveTo(x*TETRIS_BLOCK,0); ctx.lineTo(x*TETRIS_BLOCK,H); ctx.stroke(); }
    for (let y=0;y<=TETRIS_ROWS;y++){ ctx.beginPath(); ctx.moveTo(0,y*TETRIS_BLOCK); ctx.lineTo(240,y*TETRIS_BLOCK); ctx.stroke(); }
    tetrisBoard.forEach((row,y)=>row.forEach((c,x)=>{ if (c) drawTetrisCell(ctx,x,y,c,TETRIS_BLOCK); }));
    if (tetrisPiece) {
        if (!tetrisOver && !tetrisPaused) {
            const g = getGhostY(); ctx.globalAlpha=.5; ctx.strokeStyle=tetrisPiece.color; ctx.lineWidth=2;
            tetrisPiece.matrix.forEach((row,y)=>row.forEach((v,x)=>{ if (v) { const gy=g+y; if (gy>=0) ctx.strokeRect((tetrisPiece.x+x)*TETRIS_BLOCK+1,gy*TETRIS_BLOCK+1,TETRIS_BLOCK-2,TETRIS_BLOCK-2); } }));
            ctx.globalAlpha = 1;
        }
        tetrisPiece.matrix.forEach((row,y)=>row.forEach((v,x)=>{ if (v && tetrisPiece.y+y>=0) drawTetrisCell(ctx,tetrisPiece.x+x,tetrisPiece.y+y,tetrisPiece.color,TETRIS_BLOCK); }));
    }
    const nc = $('tetrisNext');
    if (nc && tetrisNext) { const nctx = nc.getContext('2d'); nctx.clearRect(0,0,100,100); const size=20; const ox=(5-tetrisNext.matrix[0].length)/2, oy=(5-tetrisNext.matrix.length)/2; tetrisNext.matrix.forEach((row,y)=>row.forEach((v,x)=>{ if (v) drawTetrisCell(nctx,ox+x,oy+y,tetrisNext.color,size); })); }
    if (tetrisPaused || tetrisOver) { ctx.fillStyle='rgba(0,0,0,.62)'; ctx.fillRect(0,0,240,H); ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.font='bold 23px Arial'; ctx.fillText(tetrisOver?'GAME OVER':t('pause').toUpperCase(),120,H/2); }
}
function tetrisLoop(time) {
    if (activeGame !== 'tetris' || tetrisOver) return;
    if (!tetrisLastTime) tetrisLastTime = time;
    const delta = Math.min(time-tetrisLastTime,50); tetrisLastTime = time;
    if (!tetrisPaused) {
        tetrisDropCounter += delta;
        const interval = Math.max(90,800-(tetrisLevel-1)*65);
        if (tetrisDropCounter > interval) { tetrisDropCounter=0; if (!tetrisCollides(tetrisPiece,0,1)) tetrisPiece.y++; else lockTetrisPiece(); }
    }
    drawTetris(); tetrisAnimation = requestAnimationFrame(tetrisLoop);
}
function tetrisKeyHandler(event) {
    if (activeGame !== 'tetris') return;
    if (['ArrowLeft','ArrowRight','ArrowDown','ArrowUp',' '].includes(event.key) || event.code==='Space') event.preventDefault();
    if (event.key==='ArrowLeft') moveTetris(-1);
    if (event.key==='ArrowRight') moveTetris(1);
    if (event.key==='ArrowDown') softDropTetris();
    if (event.key==='ArrowUp') rotateTetris();
    if (event.code==='Space') hardDropTetris();
    if (event.key==='p'||event.key==='P'||event.key==='Escape') toggleTetrisPause();
}
function toggleTetrisPause() { if (tetrisOver) return; tetrisPaused = !tetrisPaused; const b=$('tetrisPause'); if (b) b.textContent = tetrisPaused?t('resume'):t('pause'); drawTetris(); Haptic.light(); }

/* ---- DOODLE JUMP ---- */
let doodleCanvas=null, doodleCtx=null, doodleAnimation=null, doodleLastTime=0;
let doodlePlayer={x:170,y:420,vx:0,vy:0,w:28,h:30}, doodlePlatforms=[], doodleCamera=0, doodleScore=0, doodleOver=false, doodleKeys={};
let doodlePropeller=0;
const DOODLE_W=340, DOODLE_H=560, DOODLE_GRAVITY=.55, DOODLE_JUMP=-13, DOODLE_MOVE=5.5;
function startDoodle() {
    cancelAnimationFrame(doodleAnimation); window.removeEventListener('keydown',doodleKeyDown); window.removeEventListener('keyup',doodleKeyUp); doodlePaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🦘 Doodle Jump</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats"><span>Высота: <b class="score" id="doodleScore">0</b></span></div>
            <canvas id="doodleCanvas" width="340" height="560"></canvas>
            <p class="hint" id="doodleHint">Стрелки или A/D. Пружины и пропеллер помогают!</p>
            <div class="dodge-controls">
                <button class="control-btn" onpointerdown="setDoodleKey('left',true)" onpointerup="setDoodleKey('left',false)" onpointercancel="setDoodleKey('left',false)" onpointerleave="setDoodleKey('left',false)">←</button>
                <button class="control-btn" onpointerdown="setDoodleKey('right',true)" onpointerup="setDoodleKey('right',false)" onpointercancel="setDoodleKey('right',false)" onpointerleave="setDoodleKey('right',false)">→</button>
            </div>
            <button class="btn" onclick="startDoodle()">${t('restart')}</button>
            <button class="btn secondary" id="doodlePauseBtn" onclick="toggleDoodlePause()">${t('pause')}</button>
        </div>`;
    doodleCanvas = $('doodleCanvas'); doodleCtx = doodleCanvas.getContext('2d');
    doodlePlayer = {x:DOODLE_W/2-14,y:DOODLE_H-90,vx:0,vy:DOODLE_JUMP,w:28,h:30};
    doodlePlatforms=[]; doodleCamera=0; doodleScore=0; doodleOver=false; doodleKeys={}; doodleLastTime=0; doodlePropeller=0;
    for (let i=0;i<10;i++) doodlePlatforms.push(makeDoodlePlatform(DOODLE_H-40-i*55));
    $('doodleScore').textContent = 0;
    cleanupGame = () => { cancelAnimationFrame(doodleAnimation); window.removeEventListener('keydown',doodleKeyDown); window.removeEventListener('keyup',doodleKeyUp); doodleKeys={}; };
    window.addEventListener('keydown',doodleKeyDown); window.addEventListener('keyup',doodleKeyUp);
    doodleAnimation = requestAnimationFrame(doodleLoop);
}
function toggleDoodlePause() { if (doodleOver) return; doodlePaused=!doodlePaused; if (doodlePaused) cancelAnimationFrame(doodleAnimation); else { doodleLastTime=0; doodleAnimation=requestAnimationFrame(doodleLoop); } const b=$('doodlePauseBtn'); if (b) b.textContent = doodlePaused?t('resume'):t('pause'); drawDoodle(); Haptic.light(); }
function makeDoodlePlatform(y) {
    const r = Math.random(); let type='normal', hasSpring=false, hasPropeller=false;
    if (y < DOODLE_H - 200) {
        if (r<0.22) type='moving'; else if (r<0.36) type='breaking'; else if (r<0.46) type='disappearing';
        if (Math.random()<0.12) hasSpring=true; if (Math.random()<0.03) hasPropeller=true;
    }
    return {x:Math.random()*(DOODLE_W-70), y, w:70, h:12, type, dir: Math.random()<.5?-1:1, speed:.8+Math.random()*.9, broken:false, breakTimer:0, used:false, hasSpring, hasPropeller, propellerTaken:false};
}
function setDoodleKey(k,pressed){ doodleKeys[k] = pressed; }
function doodleKeyDown(e){ if (e.key==='p'||e.key==='P'||e.key==='Escape'){ e.preventDefault(); toggleDoodlePause(); return; } const m={ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'}; if (m[e.key]) { e.preventDefault(); doodleKeys[m[e.key]]=true; } }
function doodleKeyUp(e){ const m={ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'}; if (m[e.key]) doodleKeys[m[e.key]]=false; }
function doodleLoop(time) {
    if (activeGame !== 'doodle' || doodleOver || doodlePaused) return;
    if (!doodleLastTime) doodleLastTime = time;
    const delta = Math.min((time-doodleLastTime)/16.67,1.6); doodleLastTime = time;
    updateDoodle(delta); drawDoodle(); doodleAnimation = requestAnimationFrame(doodleLoop);
}
function updateDoodle(delta) {
    if (doodleKeys.left) doodlePlayer.vx = -DOODLE_MOVE; else if (doodleKeys.right) doodlePlayer.vx = DOODLE_MOVE; else doodlePlayer.vx = 0;
    doodlePlayer.x += doodlePlayer.vx*delta;
    if (doodlePlayer.x < -doodlePlayer.w) doodlePlayer.x = DOODLE_W;
    if (doodlePlayer.x > DOODLE_W) doodlePlayer.x = -doodlePlayer.w;
    if (doodlePropeller > 0) { doodlePropeller -= delta; doodlePlayer.vy = -7; }
    else doodlePlayer.vy += DOODLE_GRAVITY*delta;
    doodlePlayer.y += doodlePlayer.vy*delta;
    for (const p of doodlePlatforms) {
        if (p.type==='moving' && !p.broken) { p.x += p.dir*p.speed*delta; if (p.x<0){p.x=0;p.dir=1;} if (p.x+p.w>DOODLE_W){p.x=DOODLE_W-p.w;p.dir=-1;} }
        if (p.broken) p.breakTimer -= delta;
    }
    if (doodlePlayer.vy > 0 && doodlePropeller <= 0) {
        for (const p of doodlePlatforms) {
            if (p.broken || p.used) continue;
            if (doodlePlayer.x+doodlePlayer.w > p.x && doodlePlayer.x < p.x+p.w && doodlePlayer.y+doodlePlayer.h > p.y && doodlePlayer.y+doodlePlayer.h < p.y+p.h+15) {
                if (p.type==='disappearing') { p.used=true; doodlePlayer.vy = DOODLE_JUMP; Sound.flap(); }
                else if (p.type==='breaking') { p.broken=true; p.breakTimer=18; Sound.move(); }
                else if (p.hasSpring) { doodlePlayer.vy = DOODLE_JUMP*1.6; Sound.spring(); Haptic.medium(); }
                else { doodlePlayer.vy = DOODLE_JUMP; Sound.flap(); }
            }
        }
    }
    for (const p of doodlePlatforms) {
        if (p.hasPropeller && !p.propellerTaken && !p.broken) {
            if (doodlePlayer.x+doodlePlayer.w > p.x && doodlePlayer.x < p.x+p.w && doodlePlayer.y+doodlePlayer.h > p.y-20 && doodlePlayer.y < p.y+p.h) {
                p.propellerTaken = true; doodlePropeller = 180; Sound.propeller(); Haptic.heavy();
            }
        }
    }
    if (doodlePlayer.y < DOODLE_H*0.35) {
        const shift = DOODLE_H*0.35 - doodlePlayer.y;
        doodlePlayer.y += shift; doodlePlatforms.forEach(p => p.y += shift); doodleCamera += shift;
        doodleScore = Math.floor(doodleCamera/10); $('doodleScore').textContent = doodleScore;
    }
    doodlePlatforms = doodlePlatforms.filter(p => p.y < DOODLE_H+40 && !(p.broken && p.breakTimer <= 0));
    while (doodlePlatforms.length < 10) { const topY = Math.min(...doodlePlatforms.map(p=>p.y), DOODLE_H); doodlePlatforms.push(makeDoodlePlatform(topY-55)); }
    if (doodlePlayer.y > DOODLE_H+50) { doodleOver=true; updateRecord('doodle',doodleScore); Sound.gameover(); Haptic.heavy(); $('doodleHint').textContent = t('gameOver')+': '+doodleScore; }
}
function drawDoodle() {
    const ctx = doodleCtx; ctx.clearRect(0,0,DOODLE_W,DOODLE_H);
    const g = ctx.createLinearGradient(0,0,0,DOODLE_H); g.addColorStop(0,'#0e2a42'); g.addColorStop(1,'#17486a');
    if (!window.skinOn) { ctx.fillStyle = g; ctx.fillRect(0,0,DOODLE_W,DOODLE_H); }
    for (let i=0;i<30;i++){ ctx.fillStyle='rgba(255,255,255,.18)'; ctx.fillRect((i*73)%DOODLE_W,(i*47)%DOODLE_H,2,2); }
    doodlePlatforms.forEach(p => {
        if (p.broken) { const a = Math.max(0,p.breakTimer/18); ctx.globalAlpha=a; ctx.fillStyle='#ff647c'; ctx.shadowColor='#ff647c'; ctx.shadowBlur=10; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; ctx.globalAlpha=1; }
        else if (p.used) { ctx.globalAlpha=.35; ctx.fillStyle='#c1afd9'; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.globalAlpha=1; }
        else if (p.type==='disappearing') { ctx.fillStyle='#c1afd9'; ctx.shadowColor='#c1afd9'; ctx.shadowBlur=6; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; }
        else if (p.type==='moving') { ctx.fillStyle='#5da9ff'; ctx.shadowColor='#5da9ff'; ctx.shadowBlur=8; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; }
        else if (p.type==='breaking') { ctx.fillStyle='#ff647c'; ctx.shadowColor='#ff647c'; ctx.shadowBlur=6; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; }
        else { ctx.fillStyle='#55d6c2'; ctx.shadowColor='#55d6c2'; ctx.shadowBlur=8; ctx.beginPath(); ctx.roundRect(p.x,p.y,p.w,p.h,6); ctx.fill(); ctx.shadowBlur=0; }
        if (p.hasSpring && !p.broken) { ctx.fillStyle='#f4d35e'; ctx.fillRect(p.x+p.w/2-4,p.y-8,8,8); ctx.strokeStyle='#f4d35e'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(p.x+p.w/2-4,p.y-8); ctx.lineTo(p.x+p.w/2+4,p.y-4); ctx.lineTo(p.x+p.w/2-4,p.y); ctx.stroke(); }
        if (p.hasPropeller && !p.propellerTaken && !p.broken) { ctx.fillStyle='#a78bfa'; ctx.shadowColor='#a78bfa'; ctx.shadowBlur=10; ctx.beginPath(); ctx.arc(p.x+p.w/2,p.y-14,7,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#a78bfa'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(p.x+p.w/2-9,p.y-18); ctx.lineTo(p.x+p.w/2+9,p.y-18); ctx.stroke(); ctx.shadowBlur=0; }
    });
    ctx.fillStyle='#f4d35e'; ctx.shadowColor='#f4d35e'; ctx.shadowBlur=12;
    ctx.beginPath(); ctx.roundRect(doodlePlayer.x,doodlePlayer.y,doodlePlayer.w,doodlePlayer.h,8); ctx.fill(); ctx.shadowBlur=0;
    ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(doodlePlayer.x+9,doodlePlayer.y+10,2.5,0,Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(doodlePlayer.x+19,doodlePlayer.y+10,2.5,0,Math.PI*2); ctx.fill();
    if (doodlePropeller > 0) { ctx.strokeStyle='#a78bfa'; ctx.lineWidth=3; const w = Math.sin(Date.now()/60)*6; ctx.beginPath(); ctx.moveTo(doodlePlayer.x+doodlePlayer.w/2-10+w,doodlePlayer.y-8); ctx.lineTo(doodlePlayer.x+doodlePlayer.w/2+10-w,doodlePlayer.y-8); ctx.stroke(); }
    if (doodlePaused && !doodleOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,DOODLE_W,DOODLE_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 26px Arial'; ctx.fillText(t('pause').toUpperCase(),DOODLE_W/2,DOODLE_H/2); }
    if (doodleOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,DOODLE_W,DOODLE_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 26px Arial'; ctx.fillText('GAME OVER',DOODLE_W/2,DOODLE_H/2-10); ctx.font='18px Arial'; ctx.fillText(t('score')+': '+doodleScore,DOODLE_W/2,DOODLE_H/2+22); }
}

/* ---- TIC-TAC-TOE ---- */
let tttBoardArr=[], tttHuman='X', tttAI='O', tttLevel='medium', tttOver=false, tttWins=0, tttBusy=false;
function startTTT() {
    tttBoardArr=Array(9).fill(''); tttOver=false; tttBusy=false; tttPaused=false; tttWins=0;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>❌⭕ Крестики-нолики</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="ttt-levels">
                <button class="btn ${tttLevel==='easy'?'':'secondary'}" onclick="setTTTLevel('easy')">Лёгкий</button>
                <button class="btn ${tttLevel==='medium'?'':'secondary'}" onclick="setTTTLevel('medium')">Средний</button>
                <button class="btn ${tttLevel==='hard'?'':'secondary'}" onclick="setTTTLevel('hard')">Сложный</button>
            </div>
            <p>Ты: <b class="score">X</b> · ИИ: <b class="score">O</b></p>
            <div id="tttBoard"></div>
            <p class="hint" id="tttHint">Твой ход!</p>
            <button class="btn" onclick="startTTT()">${t('newGame')}</button>
            <button class="btn secondary" id="tttPauseBtn" onclick="toggleTTTPause()">${t('pause')}</button>
        </div>`;
    renderTTT(); cleanupGame = () => {};
}
function toggleTTTPause() { tttPaused=!tttPaused; const b=$('tttPauseBtn'); if (b) b.textContent = tttPaused?t('resume'):t('pause'); Haptic.light(); }
function setTTTLevel(level){ tttLevel = level; startTTT(); Haptic.light(); }
function renderTTT() { const b = $('tttBoard'); if (!b) return; b.innerHTML=''; tttBoardArr.forEach((v,i)=>{ const c=document.createElement('button'); c.className='ttt-cell'+(v==='X'?' x':v==='O'?' o':''); c.textContent=v; c.disabled=!!v||tttOver||tttBusy; c.onclick=()=>tttHumanMove(i); b.appendChild(c); }); }
function tttHumanMove(i) { if (tttOver||tttBusy||tttPaused||tttBoardArr[i]) return; tttBusy=true; tttBoardArr[i]=tttHuman; Sound.click(); Haptic.light(); const w = tttWinner(tttBoardArr); if (w) { tttFinish(w); return; } if (tttBoardArr.every(Boolean)) { tttFinish('draw'); return; } renderTTT(); setTimeout(tttAIMove,320); }
function tttAIMove() {
    if (tttOver||tttPaused) { tttBusy=false; return; }
    let idx;
    const smart = profile.settings.smartAI;
    if (tttLevel==='easy') idx=tttRandomMove();
    else if (tttLevel==='medium') idx=smart ? tttBestMove() : tttHeuristicMove();
    else idx=tttBestMove();
    if (idx==null){tttBusy=false;return;}
    tttBoardArr[idx]=tttAI; Sound.move(); Haptic.light();
    const w = tttWinner(tttBoardArr); if (w) { tttFinish(w); return; } if (tttBoardArr.every(Boolean)) { tttFinish('draw'); return; } tttBusy=false; renderTTT();
}
function tttRandomMove() { const e = tttBoardArr.map((v,i)=>v?null:i).filter(v=>v!=null); return e.length ? e[Math.floor(Math.random()*e.length)] : null; }
function tttHeuristicMove() { for (const who of [tttAI,tttHuman]) for (let i=0;i<9;i++) if (!tttBoardArr[i]) { tttBoardArr[i]=who; const w=tttWinner(tttBoardArr); tttBoardArr[i]=''; if (w===who) return i; } if (!tttBoardArr[4]) return 4; return tttRandomMove(); }
function tttBestMove() { let bs=-Infinity,b=null; for (let i=0;i<9;i++) if (!tttBoardArr[i]) { tttBoardArr[i]=tttAI; const s = tttMinimax(tttBoardArr,false); tttBoardArr[i]=''; if (s>bs) { bs=s; b=i; } } return b; }
function tttMinimax(board,isMax) { const w = tttWinner(board); if (w===tttAI) return 10; if (w===tttHuman) return -10; if (board.every(Boolean)) return 0; if (isMax) { let b=-Infinity; for(let i=0;i<9;i++) if(!board[i]){ board[i]=tttAI; b=Math.max(b,tttMinimax(board,false)); board[i]=''; } return b; } else { let b=Infinity; for(let i=0;i<9;i++) if(!board[i]){ board[i]=tttHuman; b=Math.min(b,tttMinimax(board,true)); board[i]=''; } return b; } }
function tttWinner(b) { const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]; for (const [a,c,d] of L) if (b[a] && b[a]===b[c] && b[a]===b[d]) return b[a]; return null; }
function tttFinish(r) { tttOver=true; tttBusy=false; renderTTT(); if (r===tttHuman) { const before = getCoins(); $('tttHint').textContent = 'Ты победил! 🎉'; tttWins++; updateRecord('ttt',tttWins); showVictoryToast('ttt', getCoins() - before); Sound.score(); Haptic.heavy(); } else if (r===tttAI) { $('tttHint').textContent = 'ИИ победил. Попробуй ещё!'; Sound.gameover(); Haptic.heavy(); } else { $('tttHint').textContent = 'Ничья!'; Sound.flip(); Haptic.medium(); } }

/* ---- PONG ---- */
let pongCanvas=null, pongCtx=null, pongAnimation=null, pongLastTime=0;
let pongPlayer={y:150,h:70}, pongAI={y:150,h:70}, pongBall={x:280,y:180,vx:3.2,vy:2.2,r:9}, pongPlayerScore=0, pongAIScore=0, pongOver=false, pongKeys={}, pongInvert=false, pongStreak=0;
const PONG_W=560, PONG_H=360, PONG_PADDLE_W=12, PONG_MAX=7;
function startPong() {
    cancelAnimationFrame(pongAnimation); window.removeEventListener('keydown',pongKeyDown); window.removeEventListener('keyup',pongKeyUp); pongPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🏓 Пинг понг</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats"><span>Ты: <b class="score" id="pongPlayer">0</b></span><span>ИИ: <b class="score" id="pongAI">0</b></span></div>
            <canvas id="pongCanvas" width="560" height="360"></canvas>
            <p class="hint" id="pongHint">Стрелки или кнопки. Первый до ${PONG_MAX} побеждает.</p>
            <div class="pong-controls">
                <button class="control-btn" id="pongBtnUp" onpointerdown="setPongKey('up',true)" onpointerup="setPongKey('up',false)" onpointercancel="setPongKey('up',false)" onpointerleave="setPongKey('up',false)">↑</button>
                <button class="control-btn" id="pongBtnDown" onpointerdown="setPongKey('down',true)" onpointerup="setPongKey('down',false)" onpointercancel="setPongKey('down',false)" onpointerleave="setPongKey('down',false)">↓</button>
            </div>
            <div class="controls"><button class="btn secondary" id="pongInvertBtn" onclick="togglePongInvert()">Управление: обычное</button></div>
            <button class="btn" onclick="startPong()">${t('restart')}</button>
            <button class="btn secondary" id="pongPauseBtn" onclick="togglePongPause()">${t('pause')}</button>
        </div>`;
    pongCanvas = $('pongCanvas'); pongCtx = pongCanvas.getContext('2d');
    pongPlayer = {y:PONG_H/2-35,h:70}; pongAI = {y:PONG_H/2-35,h:70}; pongBall = {x:PONG_W/2,y:PONG_H/2,vx:3.2,vy:2.2,r:9};
    pongPlayerScore=0; pongAIScore=0; pongOver=false; pongKeys={}; pongLastTime=0;
    try { pongInvert = localStorage.getItem('flade-pong-invert') === '1'; } catch(e){ pongInvert = false; }
    $('pongPlayer').textContent = 0; $('pongAI').textContent = 0; updatePongInvertBtn();
    addSwipe(pongCanvas, dir => { if (dir === 'up') pongKeys.up = true; else if (dir === 'down') pongKeys.down = true; });
    cleanupGame = () => { cancelAnimationFrame(pongAnimation); window.removeEventListener('keydown',pongKeyDown); window.removeEventListener('keyup',pongKeyUp); pongKeys={}; };
    window.addEventListener('keydown',pongKeyDown); window.addEventListener('keyup',pongKeyUp);
    pongAnimation = requestAnimationFrame(pongLoop);
}
function togglePongPause() { if (pongOver) return; pongPaused=!pongPaused; if (pongPaused) cancelAnimationFrame(pongAnimation); else { pongLastTime=0; pongAnimation=requestAnimationFrame(pongLoop); } const b=$('pongPauseBtn'); if (b) b.textContent = pongPaused?t('resume'):t('pause'); drawPong(); Haptic.light(); }
function updatePongInvertBtn() { const b=$('pongInvertBtn'); if (b) b.textContent = pongInvert ? 'Управление: инвертированное' : 'Управление: обычное'; const u=$('pongBtnUp'); const d=$('pongBtnDown'); if (u) u.textContent = pongInvert?'↓':'↑'; if (d) d.textContent = pongInvert?'↑':'↓'; }
function togglePongInvert() { pongInvert = !pongInvert; try { localStorage.setItem('flade-pong-invert', pongInvert?'1':'0'); } catch(e){} pongKeys={}; updatePongInvertBtn(); Sound.click(); Haptic.light(); }
function setPongKey(k,pressed){ pongKeys[k]=pressed; }
function pongKeyDown(e){
    if (e.key==='p'||e.key==='P'||e.key==='Escape'){ e.preventDefault(); togglePongPause(); return; }
    const m = pongInvert ? {ArrowUp:'down',w:'down',W:'down',ArrowDown:'up',s:'up',S:'up'} : {ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down'};
    if (m[e.key]) { e.preventDefault(); pongKeys[m[e.key]] = true; }
}
function pongKeyUp(e){ const m = pongInvert ? {ArrowUp:'down',w:'down',W:'down',ArrowDown:'up',s:'up',S:'up'} : {ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down'}; if (m[e.key]) pongKeys[m[e.key]] = false; }
function pongLoop(time) {
    if (activeGame !== 'pong' || pongOver || pongPaused) return;
    if (!pongLastTime) pongLastTime = time;
    const delta = Math.min((time-pongLastTime)/16.67,2); pongLastTime = time;
    updatePong(delta); drawPong(); pongAnimation = requestAnimationFrame(pongLoop);
}
function updatePong(delta) {
    const speed = 6*delta;
    const upKey = pongInvert?'down':'up'; const downKey = pongInvert?'up':'down';
    if (pongKeys[upKey]) pongPlayer.y -= speed;
    if (pongKeys[downKey]) pongPlayer.y += speed;
    pongPlayer.y = Math.max(0,Math.min(PONG_H-pongPlayer.h,pongPlayer.y));
    const c = pongAI.y + pongAI.h/2; const target = pongBall.y; const sp = 3.4*delta;
    if (profile.settings.smartAI) { if (c < target-2) pongAI.y += sp*1.5; else if (c > target+2) pongAI.y -= sp*1.5; }
    else { if (c < target-8) pongAI.y += sp; else if (c > target+8) pongAI.y -= sp; }
    pongAI.y = Math.max(0,Math.min(PONG_H-pongAI.h,pongAI.y));
    pongBall.x += pongBall.vx*delta; pongBall.y += pongBall.vy*delta;
    if (pongBall.y-pongBall.r < 0) { pongBall.y = pongBall.r; pongBall.vy *= -1; Sound.move(); }
    if (pongBall.y+pongBall.r > PONG_H) { pongBall.y = PONG_H-pongBall.r; pongBall.vy *= -1; Sound.move(); }
    const px = 20;
    if (pongBall.x-pongBall.r < px+PONG_PADDLE_W && pongBall.x > px && pongBall.y > pongPlayer.y && pongBall.y < pongPlayer.y+pongPlayer.h) { pongBall.x = px+PONG_PADDLE_W+pongBall.r; pongBall.vx = Math.abs(pongBall.vx)*1.03; pongBall.vy += (pongBall.y-(pongPlayer.y+pongPlayer.h/2))*0.08; Sound.flip(); Haptic.light(); }
    const ax = PONG_W-px-PONG_PADDLE_W;
    if (pongBall.x+pongBall.r > ax && pongBall.x < ax+PONG_PADDLE_W && pongBall.y > pongAI.y && pongBall.y < pongAI.y+pongAI.h) { pongBall.x = ax-pongBall.r; pongBall.vx = -Math.abs(pongBall.vx)*1.03; pongBall.vy += (pongBall.y-(pongAI.y+pongAI.h/2))*0.08; Sound.flip(); Haptic.light(); }
    if (pongBall.x < -20) { pongAIScore++; $('pongAI').textContent = pongAIScore; pongStreak = 0; Sound.gameover(); Haptic.heavy(); resetPongBall(); }
    if (pongBall.x > PONG_W+20) { pongPlayerScore++; $('pongPlayer').textContent = pongPlayerScore; Sound.score(); Haptic.medium(); resetPongBall(); }
    if (pongPlayerScore >= PONG_MAX || pongAIScore >= PONG_MAX) {
        pongOver = true;
        const win = pongPlayerScore >= PONG_MAX;
        $('pongHint').textContent = win ? 'Ты победил! 🎉' : 'ИИ победил. Попробуй ещё!';
        if (win) { const before = getCoins(); Sound.score(); pongStreak++; updateRecord('pong', pongStreak); showVictoryToast('pong', getCoins() - before); } else { pongStreak = 0; Sound.gameover(); }
        Haptic.heavy();
    }
}
function resetPongBall() { pongBall = {x:PONG_W/2,y:PONG_H/2,vx:(Math.random()<.5?-1:1)*3.2,vy:(Math.random()*2-1)*2.2,r:9}; }
function drawPong() {
    const ctx = pongCtx; ctx.clearRect(0,0,PONG_W,PONG_H);
    ctx.fillStyle='rgba(0,0,0,.25)'; ctx.fillRect(0,0,PONG_W,PONG_H);
    ctx.strokeStyle='rgba(255,255,255,.15)'; ctx.setLineDash([8,10]); ctx.beginPath(); ctx.moveTo(PONG_W/2,0); ctx.lineTo(PONG_W/2,PONG_H); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle='#55d6c2'; ctx.shadowColor='#55d6c2'; ctx.shadowBlur=12; ctx.fillRect(20,pongPlayer.y,PONG_PADDLE_W,pongPlayer.h);
    ctx.fillStyle='#5da9ff'; ctx.shadowColor='#5da9ff'; ctx.shadowBlur=12; ctx.fillRect(PONG_W-20-PONG_PADDLE_W,pongAI.y,PONG_PADDLE_W,pongAI.h); ctx.shadowBlur=0;
    ctx.fillStyle='#fff'; ctx.shadowColor='#fff'; ctx.shadowBlur=14; ctx.beginPath(); ctx.arc(pongBall.x,pongBall.y,pongBall.r,0,Math.PI*2); ctx.fill(); ctx.shadowBlur=0;
    if (pongPaused && !pongOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,PONG_W,PONG_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 28px Arial'; ctx.fillText(t('pause').toUpperCase(),PONG_W/2,PONG_H/2); }
    if (pongOver) { ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(0,0,PONG_W,PONG_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 30px Arial'; ctx.fillText(pongPlayerScore>=PONG_MAX?'YOU WIN!':'GAME OVER',PONG_W/2,PONG_H/2); }
}

/* ---- ARKANOID ---- */
let breakoutCanvas=null, breakoutCtx=null, breakoutAnimation=null, breakoutLastTime=0;
let breakoutPaddle={x:230,w:100,h:14}, breakoutBall={x:280,y:300,vx:3.5,vy:-3.5,r:8}, breakoutBricks=[], breakoutScore=0, breakoutLives=3, breakoutOver=false, breakoutStarted=false, breakoutKeys={}, breakoutWon=false;
const BREAKOUT_W=560, BREAKOUT_H=360;
function startBreakout() {
    cancelAnimationFrame(breakoutAnimation); window.removeEventListener('keydown',breakoutKeyDown); window.removeEventListener('keyup',breakoutKeyUp); breakoutPaused=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🧱 Arkanoid</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats">
                <span>${t('score')}: <b class="score" id="breakoutScore">0</b></span>
                <span>Жизни: <b class="score" id="breakoutLives">3</b></span>
            </div>
            <canvas id="breakoutCanvas" width="560" height="360"></canvas>
            <p class="hint" id="breakoutHint">Стрелки или кнопки. Тапни по полю — запуск.</p>
            <div class="breakout-controls">
                <button class="control-btn" onpointerdown="setBreakoutKey('left',true)" onpointerup="setBreakoutKey('left',false)" onpointercancel="setBreakoutKey('left',false)" onpointerleave="setBreakoutKey('left',false)">←</button>
                <button class="control-btn" onpointerdown="setBreakoutKey('right',true)" onpointerup="setBreakoutKey('right',false)" onpointercancel="setBreakoutKey('right',false)" onpointerleave="setBreakoutKey('right',false)">→</button>
            </div>
            <button class="btn" onclick="startBreakout()">${t('restart')}</button>
            <button class="btn secondary" id="breakoutPauseBtn" onclick="toggleBreakoutPause()">${t('pause')}</button>
        </div>`;
    breakoutCanvas = $('breakoutCanvas'); breakoutCtx = breakoutCanvas.getContext('2d');
    breakoutPaddle = {x:BREAKOUT_W/2-50,w:100,h:14}; breakoutBall = {x:BREAKOUT_W/2,y:BREAKOUT_H-40,vx:3.5,vy:-3.5,r:8};
    breakoutScore=0; breakoutLives=3; breakoutOver=false; breakoutStarted=false; breakoutKeys={}; breakoutLastTime=0; breakoutWon=false;
    buildBreakoutBricks(); $('breakoutScore').textContent = 0; $('breakoutLives').textContent = 3;
    const tapHandler = (e) => { e.preventDefault(); if (!breakoutStarted && !breakoutOver && !breakoutPaused) { breakoutStarted = true; Haptic.light(); } };
    breakoutCanvas.addEventListener('pointerdown', tapHandler);
    addSwipe(breakoutCanvas, dir => { if (dir === 'left') breakoutKeys.left = true; else if (dir === 'right') breakoutKeys.right = true; });
    cleanupGame = () => { cancelAnimationFrame(breakoutAnimation); window.removeEventListener('keydown',breakoutKeyDown); window.removeEventListener('keyup',breakoutKeyUp); if (breakoutCanvas) breakoutCanvas.removeEventListener('pointerdown',tapHandler); breakoutKeys={}; };
    window.addEventListener('keydown',breakoutKeyDown); window.addEventListener('keyup',breakoutKeyUp);
    breakoutAnimation = requestAnimationFrame(breakoutLoop);
}
function toggleBreakoutPause() { if (breakoutOver) return; breakoutPaused=!breakoutPaused; if (breakoutPaused) cancelAnimationFrame(breakoutAnimation); else { breakoutLastTime=0; breakoutAnimation=requestAnimationFrame(breakoutLoop); } const b=$('breakoutPauseBtn'); if (b) b.textContent = breakoutPaused?t('resume'):t('pause'); drawBreakout(); Haptic.light(); }
function buildBreakoutBricks() {
    breakoutBricks = [];
    const cols=8, rows=5, bw=62, bh=20, gap=6, offsetTop=40, offsetLeft=(BREAKOUT_W - (cols*bw + (cols-1)*gap))/2;
    const colors = ['#ff647c','#ff9f5a','#f4d35e','#70d68a','#5da9ff'];
    for (let r=0;r<rows;r++) for (let c=0;c<cols;c++) breakoutBricks.push({x:offsetLeft + c*(bw+gap), y:offsetTop + r*(bh+gap), w:bw, h:bh, color:colors[r%colors.length], alive:true});
}
function setBreakoutKey(k,pressed){ breakoutKeys[k]=pressed; }
function breakoutKeyDown(e) {
    if (e.key==='p'||e.key==='P'||e.key==='Escape'){ e.preventDefault(); toggleBreakoutPause(); return; }
    const m = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'};
    if (m[e.key]) { e.preventDefault(); breakoutKeys[m[e.key]] = true; }
    if (e.code==='Space' || e.key===' ') { e.preventDefault(); if (!breakoutStarted && !breakoutOver && !breakoutPaused && activeGame==='breakout') breakoutStarted = true; }
}
function breakoutKeyUp(e){ const m = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'}; if (m[e.key]) breakoutKeys[m[e.key]] = false; }
function breakoutLoop(time) {
    if (activeGame !== 'breakout' || breakoutOver || breakoutPaused) return;
    if (!breakoutLastTime) breakoutLastTime = time;
    const delta = Math.min((time-breakoutLastTime)/16.67,2); breakoutLastTime = time;
    updateBreakout(delta); drawBreakout(); breakoutAnimation = requestAnimationFrame(breakoutLoop);
}
function updateBreakout(delta) {
    const speed = 7*delta;
    if (breakoutKeys.left) breakoutPaddle.x -= speed;
    if (breakoutKeys.right) breakoutPaddle.x += speed;
    breakoutPaddle.x = Math.max(0,Math.min(BREAKOUT_W-breakoutPaddle.w,breakoutPaddle.x));
    if (!breakoutStarted) { breakoutBall.x = breakoutPaddle.x + breakoutPaddle.w/2; breakoutBall.y = BREAKOUT_H-40; return; }
    breakoutBall.x += breakoutBall.vx*delta; breakoutBall.y += breakoutBall.vy*delta;
    if (breakoutBall.x-breakoutBall.r < 0) { breakoutBall.x = breakoutBall.r; breakoutBall.vx *= -1; Sound.bounce(); }
    if (breakoutBall.x+breakoutBall.r > BREAKOUT_W) { breakoutBall.x = BREAKOUT_W-breakoutBall.r; breakoutBall.vx *= -1; Sound.bounce(); }
    if (breakoutBall.y-breakoutBall.r < 0) { breakoutBall.y = breakoutBall.r; breakoutBall.vy *= -1; Sound.bounce(); }
    if (breakoutBall.y+breakoutBall.r > BREAKOUT_H-breakoutPaddle.h && breakoutBall.x > breakoutPaddle.x && breakoutBall.x < breakoutPaddle.x+breakoutPaddle.w) {
        breakoutBall.y = BREAKOUT_H-breakoutPaddle.h-breakoutBall.r;
        const rel = (breakoutBall.x-(breakoutPaddle.x+breakoutPaddle.w/2))/(breakoutPaddle.w/2);
        breakoutBall.vx = rel*5; breakoutBall.vy = -Math.abs(breakoutBall.vy); Sound.bounce(); Haptic.light();
    }
    if (breakoutBall.y-breakoutBall.r > BREAKOUT_H) {
        breakoutLives--; $('breakoutLives').textContent = breakoutLives; Sound.gameover(); Haptic.heavy();
        if (breakoutLives <= 0) { breakoutOver=true; updateRecord('breakout',breakoutScore); $('breakoutHint').textContent = t('gameOver')+': '+breakoutScore; }
        else { breakoutStarted=false; breakoutBall.x = breakoutPaddle.x+breakoutPaddle.w/2; breakoutBall.y = BREAKOUT_H-40; breakoutBall.vx = 3.5*(Math.random()<.5?-1:1); breakoutBall.vy = -3.5; }
    }
    for (const b of breakoutBricks) {
        if (!b.alive) continue;
        if (breakoutBall.x+breakoutBall.r > b.x && breakoutBall.x-breakoutBall.r < b.x+b.w && breakoutBall.y+breakoutBall.r > b.y && breakoutBall.y-breakoutBall.r < b.y+b.h) {
            b.alive = false; breakoutScore += 10; $('breakoutScore').textContent = breakoutScore; Sound.brick(); Haptic.light();
            const oL = breakoutBall.x+breakoutBall.r-b.x, oR = (b.x+b.w)-(breakoutBall.x-breakoutBall.r);
            const oT = breakoutBall.y+breakoutBall.r-b.y, oB = (b.y+b.h)-(breakoutBall.y-breakoutBall.r);
            const m = Math.min(oL,oR,oT,oB);
            if (m===oL||m===oR) breakoutBall.vx *= -1; else breakoutBall.vy *= -1;
            break;
        }
    }
    const aliveCount = breakoutBricks.filter(b=>b.alive).length;
    if (aliveCount === 0 && !breakoutOver && !breakoutWon) {
        breakoutWon = true; breakoutOver = true;
        const before = getCoins();
        updateRecord('breakout', breakoutScore);
        showVictoryToast('breakout', getCoins() - before);
        $('breakoutHint').textContent = 'Победа! '+t('score')+': '+breakoutScore;
        Sound.win(); Haptic.heavy();
    }
}
function drawBreakout() {
    const ctx = breakoutCtx; ctx.clearRect(0,0,BREAKOUT_W,BREAKOUT_H);
    ctx.fillStyle='rgba(0,0,0,.25)'; ctx.fillRect(0,0,BREAKOUT_W,BREAKOUT_H);
    for (const b of breakoutBricks) { if (!b.alive) continue; ctx.fillStyle=b.color; ctx.shadowColor=b.color; ctx.shadowBlur=8; ctx.beginPath(); ctx.roundRect(b.x,b.y,b.w,b.h,5); ctx.fill(); }
    ctx.shadowBlur = 0;
    ctx.fillStyle='#55d6c2'; ctx.shadowColor='#55d6c2'; ctx.shadowBlur=12; ctx.beginPath(); ctx.roundRect(breakoutPaddle.x,BREAKOUT_H-breakoutPaddle.h-5,breakoutPaddle.w,breakoutPaddle.h,7); ctx.fill();
    ctx.fillStyle='#fff'; ctx.shadowColor='#fff'; ctx.shadowBlur=14; ctx.beginPath(); ctx.arc(breakoutBall.x,breakoutBall.y,breakoutBall.r,0,Math.PI*2); ctx.fill(); ctx.shadowBlur=0;
    if (!breakoutStarted && !breakoutOver && !breakoutPaused) { ctx.fillStyle='rgba(0,0,0,.5)'; ctx.fillRect(0,0,BREAKOUT_W,BREAKOUT_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 22px Arial'; ctx.fillText('Тапни по полю или нажми Пробел',BREAKOUT_W/2,BREAKOUT_H/2); }
    if (breakoutPaused && !breakoutOver) { ctx.fillStyle='rgba(0,0,0,.65)'; ctx.fillRect(0,0,BREAKOUT_W,BREAKOUT_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 28px Arial'; ctx.fillText(t('pause').toUpperCase(),BREAKOUT_W/2,BREAKOUT_H/2); }
    if (breakoutOver) { ctx.fillStyle='rgba(0,0,0,.65)'; ctx.fillRect(0,0,BREAKOUT_W,BREAKOUT_H); ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 30px Arial'; ctx.fillText(breakoutWon?'YOU WIN!':'GAME OVER',BREAKOUT_W/2,BREAKOUT_H/2); }
}

/* ---- 15-PUZZLE ---- */
let p15Board=[], p15Moves=0, p15Started=false, p15Timer=null, p15Seconds=0, p15Over=false;
function startPuzzle15() {
    clearInterval(p15Timer); p15Moves=0; p15Seconds=0; p15Started=false; p15Over=false;
    $('gamePanel').innerHTML = `
        <div class="gamehead"><h2>🔢 Пятнашки</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="center">
            <div class="game-stats">
                <span>Ходы: <b class="score" id="p15Moves">0</b></span>
                <span>Время: <b class="score" id="p15Time">00:00</b></span>
            </div>
            <div id="p15Board" style="width:min(100%,340px);aspect-ratio:1;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:20px auto;background:rgba(0,0,0,.2);padding:8px;border-radius:16px;border:1px solid var(--line)"></div>
            <p class="hint" id="p15Hint">Нажми на плитку рядом с пустой клеткой, чтобы поменять их местами.</p>
            <button class="btn" onclick="startPuzzle15()">${t('newGame')}</button>
        </div>`;
    p15Board = [...Array(15).keys()].map(i=>i+1); p15Board.push(0);
    for (let i=0;i<100;i++) {
        const emptyIdx = p15Board.indexOf(0);
        const valid = p15GetValidMoves(emptyIdx);
        const move = valid[Math.floor(Math.random()*valid.length)];
        [p15Board[emptyIdx], p15Board[move]] = [p15Board[move], p15Board[emptyIdx]];
    }
    if (isP15Solved()) startPuzzle15();
    renderP15();
    cleanupGame = () => clearInterval(p15Timer);
}
function p15GetValidMoves(emptyIdx) {
    const moves = [];
    const r = Math.floor(emptyIdx/4), c = emptyIdx%4;
    if (r > 0) moves.push(emptyIdx - 4);
    if (r < 3) moves.push(emptyIdx + 4);
    if (c > 0) moves.push(emptyIdx - 1);
    if (c < 3) moves.push(emptyIdx + 1);
    return moves;
}
function renderP15() {
    const board = $('p15Board'); if (!board) return;
    board.innerHTML = '';
    p15Board.forEach((num, i) => {
        const tile = document.createElement('button');
        tile.className = 'p15-tile';
        tile.style.cssText = 'aspect-ratio:1;border-radius:10px;font-size:clamp(18px,5vw,28px);font-weight:900;cursor:pointer;border:none;transition:all .15s;display:grid;place-items:center;';
        if (num === 0) {
            tile.style.background = 'rgba(0,0,0,.3)'; tile.style.boxShadow = 'inset 0 0 10px rgba(0,0,0,.5)';
            tile.style.cursor = 'default';
        } else {
            tile.style.background = 'linear-gradient(135deg,var(--accent),var(--accent2))';
            tile.style.color = '#071321';
            tile.style.boxShadow = '0 2px 6px rgba(0,0,0,.3)';
        }
        tile.textContent = num || '';
        if (num !== 0) tile.onclick = () => p15Move(i);
        board.appendChild(tile);
    });
    if ($('p15Moves')) $('p15Moves').textContent = p15Moves;
}
function p15Move(idx) {
    if (p15Over) return;
    const emptyIdx = p15Board.indexOf(0);
    if (!p15GetValidMoves(emptyIdx).includes(idx)) return;
    [p15Board[emptyIdx], p15Board[idx]] = [p15Board[idx], p15Board[emptyIdx]];
    p15Moves++;
    Sound.move(); Haptic.light();
    if (!p15Started) {
        p15Started = true;
        p15Timer = setInterval(() => {
            p15Seconds++;
            if ($('p15Time')) $('p15Time').textContent = String(Math.floor(p15Seconds/60)).padStart(2,'0')+':'+String(p15Seconds%60).padStart(2,'0');
        }, 1000);
    }
    renderP15();
    if (isP15Solved()) {
        p15Over = true; clearInterval(p15Timer);
        const before = getCoins();
        Sound.win(); Haptic.heavy(); spawnConfetti();
        $('p15Hint').textContent = `🎉 Победа! ${p15Moves} ходов за ${p15Seconds} сек.`;
        const currentRecord = profile.records.puzzle15;
        if (!currentRecord || p15Moves < currentRecord) {
            profile.records.puzzle15 = p15Moves;
            saveProfile();
            showToast('Новый рекорд!', `Пятнашки — ${p15Moves} ходов`);
        }
        checkAchievements('puzzle15', 1);
        showVictoryToast('puzzle15', getCoins() - before);
    }
}
function isP15Solved() {
    for (let i=0;i<15;i++) if (p15Board[i] !== i+1) return false;
    return true;
}

/* ---- POKER ---- */
let pokerState = null;
const POKER_START = 1000, POKER_SB = 10, POKER_BB = 20;
const POKER_SEATS = ['Ты','Алиса','Боб','Карл'];

function startPoker() {
    pokerState = {
        players: POKER_SEATS.map((name,i)=>({
            name,
            isHuman: i === 0,
            stack: i === 0 ? getCoins() : Math.floor(1000 + Math.random() * 9000),
            hand: [],
            bet: 0,
            folded: false,
            allin: false,
            acted: false
        })),
        deck: [], community: [], pot: 0, currentBet: 0, dealer: 0, turn: 0,
        phase: 'preflop', over: false, handOver: false, winnerText: ''
    };
    renderPoker();
    nextPokerHand();
    cleanupGame = () => { pokerState = null; };
}
function nextPokerHand() {
    const st = pokerState; if (!st) return;
    const alive = st.players.filter(p=>p.stack>0);
    if (alive.length < 2) { st.over = true; renderPoker(); return; }
    st.deck = shuffle(makeDeck(RANKS52));
    st.community = []; st.pot = 0; st.currentBet = 0;
    st.phase = 'preflop'; st.handOver = false; st.winnerText = '';
    st.players.forEach(p=>{ p.hand=[]; p.bet=0; p.folded=p.stack<=0; p.allin=false; p.acted=false; });
    st.dealer = (st.dealer+1) % st.players.length;
    while (st.players[st.dealer].stack<=0) st.dealer = (st.dealer+1) % st.players.length;
    const sbIdx = nextActiveSeat(st, st.dealer);
    const bbIdx = nextActiveSeat(st, sbIdx);
    postBlind(st, sbIdx, POKER_SB);
    postBlind(st, bbIdx, POKER_BB);
    st.currentBet = POKER_BB;
    for (let i=0;i<2;i++) st.players.forEach(p=>{ if (!p.folded) p.hand.push(st.deck.pop()); });
    st.turn = nextActiveSeat(st, bbIdx);
    renderPoker();
    if (st.turn === 0) setTimeout(()=>showPokerActions(), 200);
    else setTimeout(pokerAITurn, 700);
}
function nextActiveSeat(st, from) {
    let i = from;
    for (let k=0;k<st.players.length;k++) {
        i = (i+1) % st.players.length;
        if (st.players[i].stack>0 && !st.players[i].folded) return i;
    }
    return from;
}
function postBlind(st, idx, amt) {
    const p = st.players[idx];
    const v = Math.min(amt, p.stack);
    p.stack -= v; p.bet += v; st.pot += v;
    if (p.stack === 0) p.allin = true;
}
function activePlayers(st) { return st.players.filter(p=>!p.folded); }
function pokerAITurn() {
    const st = pokerState; if (!st || st.handOver || st.over) return;
    if (st.turn === 0) return;
    const p = st.players[st.turn];
    if (p.folded || p.stack<=0) { st.turn = nextActiveSeat(st, st.turn); return pokerAITurn(); }
    const toCall = st.currentBet - p.bet;
    const strength = pokerAIStrength(p, st);
    const smart = profile.settings.smartAI;
    let action;
    if (toCall <= 0) {
        if (strength > (smart?0.6:0.7) && Math.random()<(smart?0.7:0.5)) action = {type:'raise', amt: Math.min(p.stack, st.currentBet + POKER_BB*(smart?3:2))};
        else if (strength > 0.5 && Math.random()<(smart?0.4:0.3)) action = {type:'raise', amt: Math.min(p.stack, st.currentBet + POKER_BB)};
        else action = {type:'check'};
    } else {
        const potOdds = toCall / (st.pot + toCall);
        if (strength < potOdds*(smart?0.9:0.8) && Math.random()<(smart?0.8:0.7)) action = {type:'fold'};
        else if (strength > (smart?0.65:0.75) && Math.random()<(smart?0.5:0.35)) action = {type:'raise', amt: Math.min(p.stack, st.currentBet*(smart?3:2) + POKER_BB)};
        else action = {type:'call'};
    }
    applyPokerAction(st.turn, action);
}
function pokerAIStrength(p, st) {
    const known = [...p.hand, ...st.community];
    if (known.length < 5) {
        if (known.length === 2) {
            const [a,b] = p.hand;
            const hi = Math.max(rankValue(a.r), rankValue(b.r));
            const pair = a.r===b.r;
            let base = pair ? 0.55 : Math.max(0.15, (hi-1)/16);
            if (a.s===b.s) base += 0.05;
            return base;
        }
        return 0.4;
    }
    const hand = evaluatePokerHand(known);
    return [0.15,0.35,0.45,0.55,0.65,0.75,0.85,0.95,1][hand.rank];
}
function rankValue(r) { return ['2','3','4','5','6','7','8','9','10','J','Q','K','A'].indexOf(r)+1; }
function evaluatePokerHand(cards) {
    if (cards.length < 5) {
        if (cards.length===2 && cards[0].r===cards[1].r) return {rank:1, name:'Пара'};
        return {rank:0, name:'Старшая карта'};
    }
    const combos = [];
    const n = cards.length;
    for (let a=0;a<n-4;a++) for (let b=a+1;b<n-3;b++) for (let c=b+1;c<n-2;c++) for (let d=c+1;d<n-1;d++) for (let e=d+1;e<n;e++) combos.push([cards[a],cards[b],cards[c],cards[d],cards[e]]);
    let best = null;
    combos.forEach(c=>{ const ev = eval5(c); if (!best || compareEval(ev,best)>0) best = ev; });
    return best;
}
function eval5(c) {
    const ranks = c.map(x=>rankValue(x.r)).sort((a,b)=>b-a);
    const suits = c.map(x=>x.s);
    const flush = suits.every(s=>s===suits[0]);
    const uniq = [...new Set(ranks)];
    let straight = false, straightHigh = 0;
    if (uniq.length===5) {
        if (uniq[0]-uniq[4]===4) { straight = true; straightHigh = uniq[0]; }
        if (uniq.join(',')==='14,5,4,3,2') { straight = true; straightHigh = 5; }
    }
    const counts = {}; ranks.forEach(r=>counts[r]=(counts[r]||0)+1);
    const groups = Object.entries(counts).map(([r,c])=>({r:+r,c})).sort((a,b)=> b.c-a.c || b.r-a.r);
    if (flush && straight) return {rank:8, name:'Стрит-флеш', tie:[straightHigh]};
    if (groups[0].c===4) return {rank:7, name:'Каре', tie:[groups[0].r, groups[1].r]};
    if (groups[0].c===3 && groups[1].c===2) return {rank:6, name:'Фулл-хаус', tie:[groups[0].r, groups[1].r]};
    if (flush) return {rank:5, name:'Флеш', tie:ranks};
    if (straight) return {rank:4, name:'Стрит', tie:[straightHigh]};
    if (groups[0].c===3) return {rank:3, name:'Тройка', tie:[groups[0].r, ...groups.slice(1).map(g=>g.r)]};
    if (groups[0].c===2 && groups[1].c===2) return {rank:2, name:'Две пары', tie:[groups[0].r, groups[1].r, groups[2].r]};
    if (groups[0].c===2) return {rank:1, name:'Пара', tie:[groups[0].r, ...groups.slice(1).map(g=>g.r)]};
    return {rank:0, name:'Старшая карта', tie:ranks};
}
function compareEval(a, b) {
    if (a.rank !== b.rank) return a.rank - b.rank;
    const ta = a.tie || [], tb = b.tie || [];
    for (let i=0;i<Math.max(ta.length,tb.length);i++) {
        const x = ta[i]||0, y = tb[i]||0;
        if (x!==y) return x-y;
    }
    return 0;
}
function applyPokerAction(seatIdx, action) {
    const st = pokerState; if (!st || st.handOver) return;
    const p = st.players[seatIdx];
    if (action.type==='fold') { p.folded = true; Sound.move(); }
    else if (action.type==='check') { Sound.move(); }
    else if (action.type==='call') {
        const toCall = Math.min(st.currentBet - p.bet, p.stack);
        p.stack -= toCall; p.bet += toCall; st.pot += toCall;
        if (p.stack === 0) p.allin = true;
        Sound.chip(); Haptic.light();
    } else if (action.type==='raise') {
        const target = Math.min(action.amt, p.stack + p.bet);
        const add = target - p.bet;
        p.stack -= add; p.bet = target; st.pot += add;
        st.currentBet = Math.max(st.currentBet, target);
        if (p.stack === 0) p.allin = true;
        Sound.chip(); Haptic.medium();
    }
    p.acted = true;
    st.turn = nextActiveSeat(st, seatIdx);
    renderPoker();
    setTimeout(checkPokerRoundEnd, 300);
}
function checkPokerRoundEnd() {
    const st = pokerState; if (!st || st.handOver || st.over) return;
    const alive = activePlayers(st);
    if (alive.length === 1) { endPokerHand(alive[0]); return; }
    const allActed = alive.every(p => p.acted && (p.bet === st.currentBet || p.allin));
    if (allActed) {
        if (st.phase === 'preflop') { st.phase = 'flop'; st.community.push(st.deck.pop(), st.deck.pop(), st.deck.pop()); }
        else if (st.phase === 'flop') { st.phase = 'turn'; st.community.push(st.deck.pop()); }
        else if (st.phase === 'turn') { st.phase = 'river'; st.community.push(st.deck.pop()); }
        else if (st.phase === 'river') { endPokerHand(null); return; }
        st.players.forEach(p=>{ p.bet=0; p.acted=false; });
        st.currentBet = 0;
        st.turn = nextActiveSeat(st, st.dealer);
        renderPoker();
        if (st.turn === 0) setTimeout(()=>showPokerActions(), 400);
        else setTimeout(pokerAITurn, 700);
    } else {
        if (st.turn === 0) setTimeout(()=>showPokerActions(), 300);
        else setTimeout(pokerAITurn, 600);
    }
}
function endPokerHand(singleWinner) {
    const st = pokerState; if (!st) return;
    st.handOver = true;
    let winners = [];
    if (singleWinner) { winners = [singleWinner]; }
    else {
        const alive = activePlayers(st);
        const evals = alive.map(p=>({p, ev: evaluatePokerHand([...p.hand, ...st.community])}));
        evals.sort((a,b)=>compareEval(b.ev,a.ev));
        const best = evals[0].ev;
        winners = evals.filter(e=>compareEval(e.ev,best)===0).map(e=>e.p);
    }
    const share = Math.floor(st.pot / winners.length);
    winners.forEach(w=>{ w.stack += share; });
    st.pot -= share * winners.length;
    if (winners.length === 1) {
        const w = winners[0];
        const ev = evaluatePokerHand([...w.hand, ...st.community]);
        st.winnerText = `${w.name} — ${ev.name}`;
        if (w.isHuman) { const before = getCoins(); Sound.win(); Haptic.heavy(); updateRecord('poker', w.stack); showVictoryToast('poker', getCoins() - before); }
        else { Sound.gameover(); Haptic.heavy(); }
    } else {
        st.winnerText = t('splitPot');
        Sound.score(); Haptic.medium();
    }
    renderPoker();
    setTimeout(() => { if (pokerState === st) nextPokerHand(); }, 2500);
}
function showPokerActions() {
    const st = pokerState; if (!st || st.handOver || st.over) return;
    if (st.turn !== 0) return;
    const p = st.players[0];
    const toCall = st.currentBet - p.bet;
    const bar = $('pokerActions');
    if (!bar) return;
    const canCheck = toCall <= 0;
    const canCall = toCall > 0 && toCall < p.stack;
    const canRaise = p.stack > toCall + POKER_BB;
    bar.innerHTML = `
        <button class="btn danger" onclick="pokerHumanAction('fold')">${t('fold')}</button>
        ${canCheck ? `<button class="btn secondary" onclick="pokerHumanAction('check')">${t('check')}</button>` : ''}
        ${canCall ? `<button class="btn secondary" onclick="pokerHumanAction('call')">${t('call')} ${toCall}</button>` : ''}
        ${canRaise ? `<button class="btn" onclick="pokerHumanAction('raise')">${t('raise')}</button>` : ''}
        ${p.stack <= toCall ? `<button class="btn" onclick="pokerHumanAction('call')">${t('allin')}</button>` : ''}
    `;
}
function pokerHumanAction(type) {
    const st = pokerState; if (!st) return;
    const p = st.players[0];
    if (type === 'raise') {
        const min = st.currentBet + POKER_BB;
        const max = p.stack + p.bet;
        const val = prompt(`${t('raise')}: ${min}–${max}`, String(Math.min(max, st.currentBet + POKER_BB*2)));
        if (val === null) return;
        const amt = Math.max(min, Math.min(max, parseInt(val) || min));
        applyPokerAction(0, {type:'raise', amt});
    } else {
        applyPokerAction(0, {type:type});
    }
    const bar = $('pokerActions'); if (bar) bar.innerHTML = '';
    Haptic.light();
}
function renderPoker() {
    const st = pokerState; if (!st) return;
    const panel = $('gamePanel'); if (!panel) return;
    if (!panel.querySelector('.cards-table')) {
        panel.innerHTML = `
            <div class="gamehead"><h2>♠️ Покер (Холдем)</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
            <div class="cards-table" id="pokerTable">
                <div class="pot">${t('pot')}: <b id="pokerPot">0</b></div>
                <div class="seat-row" id="pokerSeatsTop"></div>
                <div class="community" id="pokerCommunity"></div>
                <div class="hand-label" id="pokerHandLabel"></div>
                <div class="seat-row" id="pokerSeatsBottom"></div>
                <div class="action-bar" id="pokerActions"></div>
            </div>
            <div class="controls"><button class="btn secondary" onclick="startPoker()">${t('newGame')}</button></div>
        `;
    }
    const potEl = $('pokerPot'); if (potEl) potEl.textContent = st.pot;
    const top = $('pokerSeatsTop'), bottom = $('pokerSeatsBottom');
    if (top) top.innerHTML = ''; if (bottom) bottom.innerHTML = '';
    st.players.forEach((p,i)=>{
        const seat = document.createElement('div');
        seat.className = 'seat' + (st.turn===i && !st.handOver ? ' active' : '') + (p.folded ? ' folded' : '');
        const showCards = p.isHuman || st.handOver;
        const cardsHTML = p.hand.map(c=>cardHTML(c, true, !showCards)).join('');
        seat.innerHTML = `
            <div class="seat-name">${p.name}${i===st.dealer?' 🎩':''}</div>
            <div class="seat-stack">${p.stack} FCoins</div>
            <div class="seat-bet">${p.bet>0?p.bet+' FCoins':''}</div>
            <div class="seat-cards">${cardsHTML}</div>
        `;
        if (top && (i===1 || i===2)) top.appendChild(seat);
        else if (bottom) bottom.appendChild(seat);
    });
    const commEl = $('pokerCommunity'); if (commEl) commEl.innerHTML = st.community.map(c=>cardHTML(c)).join('');
    const p0 = st.players[0];
    const labelEl = $('pokerHandLabel');
    if (labelEl) {
        if (st.handOver && st.winnerText) labelEl.textContent = st.winnerText;
        else if (p0.hand.length) {
            const known = [...p0.hand, ...st.community];
            if (known.length >= 2) {
                const ev = evaluatePokerHand(known);
                labelEl.textContent = `${t('hand')}: ${ev.name}`;
            }
        } else labelEl.textContent = '';
    }
    if (st.handOver) { const bar = $('pokerActions'); if (bar) bar.innerHTML = ''; }
}

/* ---- DURAK ---- */
let durakState = null;
let durakAITimer = null;
const DURAK_MAX_THROWS = 3;
function startDurak() {
    const deck = shuffle(makeDeck(RANKS36));
    const trumpCard = deck[0];
    const trump = trumpCard.s;
    const hands = { human: [], ai: [] };
    for (let i = 0; i < 6; i++) { hands.human.push(deck.pop()); hands.ai.push(deck.pop()); }
    durakState = { deck, trumpCard, trump, hands, table: [], discard: [], turn: 'human', phase: 'attack', over: false, message: '', trumpTaken: false };
    renderDurak();
    cleanupGame = () => { durakState = null; };
}
function durakCanBeat(attack, defend) {
    if (attack.s === defend.s) return rankValue(defend.r) > rankValue(attack.r);
    if (defend.s === durakState.trump && attack.s !== durakState.trump) return true;
    return false;
}
function durakDrawToSix(who) {
    const st = durakState;
    while (st.hands[who].length < 6 && st.deck.length > 0) st.hands[who].push(st.deck.pop());
    if (st.deck.length === 0 && !st.trumpTaken && st.hands[who].length < 6) {
        st.hands[who].push(st.trumpCard); st.trumpTaken = true;
    }
}
function renderDurak() {
    const st = durakState; if (!st) return;
    if (!st.over && st.table.length === 0 && st.deck.length === 0) {
        if (st.hands.human.length === 0) return durakEnd('human');
        if (st.hands.ai.length === 0) return durakEnd('ai');
    }
    const panel = $('gamePanel'); if (!panel) return;
    const humanCards = st.hands.human.map((c, i) => cardHTML(c, false, false, `durakHumanPlay(${i})`)).join('');
    const aiCards = st.hands.ai.map(() => cardHTML(null, true, true)).join('');
    const tableHTML = st.table.map((pair) => `
        <div style="display:inline-flex;gap:4px;padding:4px;border-radius:10px;background:rgba(0,0,0,.2);margin:2px">
            ${cardHTML(pair.attack)}
            ${pair.defend ? cardHTML(pair.defend) : '<div style="width:38px;height:52px;border:1px dashed var(--line);border-radius:6px"></div>'}
        </div>`).join('');
    const trumpLabel = st.trumpTaken ? '(в игре)' : `${st.trump} ${st.trumpCard.r}`;
    panel.innerHTML = `
        <div class="gamehead"><h2>🃏 Дурак</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="cards-table">
            <div class="pot">${t('trump')}: <b style="color:${SUIT_COLORS[st.trump]==='red'?'#ff647c':'#edf6ff'}">${trumpLabel}</b> · ${t('deck')}: <b>${st.deck.length}</b></div>
            <div class="seat-row">
                <div class="seat" style="flex:2">
                    <div class="seat-name">ИИ (${st.hands.ai.length})</div>
                    <div class="seat-cards">${aiCards}</div>
                </div>
            </div>
            <div class="community" style="min-height:70px">${tableHTML || '<span style="color:var(--muted);align-self:center">Стол пуст</span>'}</div>
            <div class="hand-label">${st.message || (st.turn==='human' ? (st.phase==='attack'?'Твой ход: атакуй':'Твой ход: отбивайся') : 'Ход ИИ...')}</div>
            <div class="seat-row">
                <div class="seat" style="flex:2">
                    <div class="seat-name">Ты</div>
                    <div class="seat-cards">${humanCards}</div>
                </div>
            </div>
            <div class="action-bar">
                ${st.phase==='attack' && st.turn==='human' && st.table.length>0 ? `<button class="btn" onclick="durakHumanDone()">${t('done')}</button>` : ''}
                ${st.phase==='defend' && st.turn==='human' && st.table.some(p => !p.defend) ? `<button class="btn secondary" onclick="durakHumanTake()">${t('take')}</button>` : ''}
            </div>
        </div>
        <div class="controls"><button class="btn secondary" onclick="startDurak()">${t('newGame')}</button></div>
    `;
    if (st.turn === 'ai' && !st.over) { clearTimeout(durakAITimer); durakAITimer = setTimeout(durakAITurn, 700); }
}
function durakHumanPlay(idx) {
    const st = durakState; if (!st || st.turn !== 'human' || st.over) return;
    const card = st.hands.human[idx];
    if (st.phase === 'attack') {
        if (st.table.length >= DURAK_MAX_THROWS) { st.message = 'Больше 3 карт не подкинуть'; renderDurak(); return; }
        if (st.table.length > 0) {
            const ranksOnTable = new Set(st.table.flatMap(p => [p.attack.r, p.defend ? p.defend.r : null]).filter(Boolean));
            if (!ranksOnTable.has(card.r)) { st.message = 'Нужен такой же ранг'; renderDurak(); return; }
        }
        st.table.push({attack: card, defend: null});
        st.hands.human.splice(idx, 1);
        st.phase = 'defend'; st.turn = 'ai'; Sound.card(); Haptic.light(); renderDurak();
    } else if (st.phase === 'defend') {
        const undefended = st.table.find(p => !p.defend);
        if (!undefended) return;
        if (durakCanBeat(undefended.attack, card)) {
            undefended.defend = card;
            st.hands.human.splice(idx, 1);
            Sound.card(); Haptic.light();
            const stillOpen = st.table.some(p => !p.defend);
            if (!stillOpen) { st.phase = 'attack'; st.turn = 'ai'; st.message = 'Бито. ИИ может подкинуть'; }
            renderDurak();
        } else { st.message = 'Эта карта не бьёт'; renderDurak(); }
    }
}
function durakHumanDone() {
    const st = durakState; if (!st) return;
    const allDefended = st.table.every(p => p.defend);
    if (!allDefended) { st.message = 'Есть неотбитые карты'; renderDurak(); return; }
    st.discard.push(...st.table.flatMap(p => [p.attack, p.defend]));
    st.table = [];
    durakDrawToSix('human'); durakDrawToSix('ai');
    st.turn = 'ai'; st.phase = 'attack'; st.message = '';
    if (st.hands.human.length === 0) { durakEnd('human'); return; }
    renderDurak();
}
function durakHumanTake() {
    const st = durakState; if (!st) return;
    const toTake = [];
    st.table.forEach(p => { toTake.push(p.attack); if (p.defend) toTake.push(p.defend); });
    st.hands.human.push(...toTake);
    st.table = [];
    durakDrawToSix('ai');
    st.turn = 'ai'; st.phase = 'attack'; st.message = 'Ты взял карты';
    Haptic.medium(); renderDurak();
}
function durakAITurn() {
    const st = durakState; if (!st || st.turn !== 'ai' || st.over) return;
    const smart = profile.settings.smartAI;
    if (st.phase === 'attack') {
        if (st.table.length === 0) {
            if (st.hands.ai.length === 0) { durakEnd('ai'); return; }
            const idx = smart ? durakAIPickAttackSmart() : durakAIPickAttack();
            st.table.push({attack: st.hands.ai[idx], defend: null});
            st.hands.ai.splice(idx, 1);
            st.phase = 'defend'; st.turn = 'human';
            Sound.card(); Haptic.light(); renderDurak();
        } else {
            const ranksOnTable = new Set(st.table.flatMap(p => [p.attack.r, p.defend ? p.defend.r : null]).filter(Boolean));
            const canAdd = st.hands.ai.find(c => ranksOnTable.has(c.r));
            if (canAdd && st.table.length < DURAK_MAX_THROWS) {
                const idx = st.hands.ai.indexOf(canAdd);
                st.table.push({attack: canAdd, defend: null});
                st.hands.ai.splice(idx, 1);
                st.turn = 'human'; st.phase = 'defend';
                Sound.card(); Haptic.light(); renderDurak();
            } else { durakAIDone(); }
        }
    } else if (st.phase === 'defend') {
        const undefended = st.table.find(p => !p.defend);
        if (!undefended) { st.phase = 'attack'; st.turn = 'human'; renderDurak(); return; }
        const beatIdx = smart ? durakAIPickDefendSmart(undefended) : st.hands.ai.findIndex(c => durakCanBeat(undefended.attack, c));
        if (beatIdx >= 0) {
            undefended.defend = st.hands.ai[beatIdx];
            st.hands.ai.splice(beatIdx, 1);
            Sound.card(); Haptic.light();
            const stillOpen = st.table.some(p => !p.defend);
            if (stillOpen) { renderDurak(); return; }
            st.phase = 'attack'; st.turn = 'human';
            renderDurak();
        } else { durakAITake(); }
    }
}
function durakAIPickAttack() {
    const st = durakState;
    let best = 0;
    for (let i = 1; i < st.hands.ai.length; i++) {
        if (rankValue(st.hands.ai[i].r) < rankValue(st.hands.ai[best].r)) best = i;
    }
    return best;
}
function durakAIPickAttackSmart() {
    const st = durakState;
    let best = 0, bestScore = 999;
    for (let i = 0; i < st.hands.ai.length; i++) {
        const c = st.hands.ai[i];
        let score = rankValue(c.r);
        if (c.s === st.trump) score += 20;
        if (score < bestScore) { bestScore = score; best = i; }
    }
    return best;
}
function durakAIPickDefendSmart(undefended) {
    const st = durakState;
    const valid = [];
    st.hands.ai.forEach((c, i) => { if (durakCanBeat(undefended.attack, c)) valid.push({c, i}); });
    if (!valid.length) return -1;
    const sameSuit = valid.filter(v => v.c.s === undefended.attack.s);
    if (sameSuit.length) { sameSuit.sort((a,b)=>rankValue(a.c.r)-rankValue(b.c.r)); return sameSuit[0].i; }
    const trumps = valid.filter(v => v.c.s === st.trump);
    trumps.sort((a,b)=>rankValue(a.c.r)-rankValue(b.c.r));
    return trumps[0].i;
}
function durakAIDone() {
    const st = durakState; if (!st) return;
    st.discard.push(...st.table.flatMap(p => [p.attack, p.defend]));
    st.table = [];
    durakDrawToSix('human'); durakDrawToSix('ai');
    st.turn = 'human'; st.phase = 'attack'; st.message = 'ИИ отбился';
    if (st.hands.ai.length === 0) { durakEnd('ai'); return; }
    renderDurak();
}
function durakAITake() {
    const st = durakState; if (!st) return;
    const toTake = [];
    st.table.forEach(p => { toTake.push(p.attack); if (p.defend) toTake.push(p.defend); });
    st.hands.ai.push(...toTake);
    st.table = [];
    durakDrawToSix('human');
    st.turn = 'human'; st.phase = 'attack'; st.message = 'ИИ взял карты';
    Haptic.medium(); renderDurak();
}
function durakEnd(winner) {
    const st = durakState; if (!st) return;
    st.over = true;
    st.message = winner === 'human' ? '🎉 Ты победил!' : 'ИИ победил';
    if (winner === 'human') { const before = getCoins(); Sound.win(); Haptic.heavy(); const prev = profile.records.durak || 0; updateRecord('durak', prev + 1); showVictoryToast('durak', getCoins() - before); }
    else { Sound.gameover(); Haptic.heavy(); }
    renderDurak();
}

/* ---- KOZEL ---- */
let kozState = null;
function startKoz() {
    const deck = shuffle(makeDeck(RANKS36));
    const hands = { you: [], ally: [], ai1: [], ai2: [] };
    for (let i = 0; i < 6; i++) {
        hands.you.push(deck.pop()); hands.ally.push(deck.pop());
        hands.ai1.push(deck.pop()); hands.ai2.push(deck.pop());
    }
    kozState = { deck, hands, trump: null, table: [], turn: 'you', teamAScore: 0, teamBScore: 0, over: false, message: 'Козырь будет назначен первым ходом', waitingTrump: true, trickCount: 0 };
    renderKoz();
    cleanupGame = () => { kozState = null; };
}
function renderKoz() {
    const st = kozState; if (!st) return;
    const panel = $('gamePanel'); if (!panel) return;
    const youCards = st.hands.you.map((c, i) => cardHTML(c, false, false, `kozPlayCard(${i})`)).join('');
    const tableHTML = st.table.map((c) => `
        <div style="display:inline-flex;flex-direction:column;align-items:center;margin:2px">
            ${cardHTML(c.card)}
            <small style="font-size:10px;color:var(--muted)">${c.owner}</small>
        </div>`).join('');
    panel.innerHTML = `
        <div class="gamehead"><h2>🐐 Козёл (2 на 2)</h2><button class="btn secondary" onclick="back()">${t('back')}</button></div>
        <div class="cards-table">
            <div class="pot">Ты + Союзник: <b>${st.teamAScore}</b> · ИИ1 + ИИ2: <b>${st.teamBScore}</b> · ${t('trump')}: <b>${st.trump || '—'}</b> · ${t('deck')}: <b>${st.deck.length}</b></div>
            <div class="seat-row">
                <div class="seat"><div class="seat-name">ИИ1 (${st.hands.ai1.length})</div><div class="seat-cards">${st.hands.ai1.map(()=> cardHTML(null, true, true)).join('')}</div></div>
                <div class="seat"><div class="seat-name">Союзник (${st.hands.ally.length})</div><div class="seat-cards">${st.hands.ally.map(()=> cardHTML(null, true, true)).join('')}</div></div>
            </div>
            <div class="community" style="min-height:70px">${tableHTML || '<span style="color:var(--muted);align-self:center">Стол пуст</span>'}</div>
            <div class="hand-label">${st.message}</div>
            <div class="seat-row">
                <div class="seat"><div class="seat-name">ИИ2 (${st.hands.ai2.length})</div><div class="seat-cards">${st.hands.ai2.map(()=> cardHTML(null, true, true)).join('')}</div></div>
                <div class="seat" style="flex:2"><div class="seat-name">Ты</div><div class="seat-cards">${youCards}</div></div>
            </div>
            <div class="action-bar">
                ${st.waitingTrump && st.turn === 'you' ? `<button class="btn" onclick="kozDeclareTrump()">Назначить козырь</button>` : ''}
            </div>
        </div>
        <div class="controls"><button class="btn secondary" onclick="startKoz()">${t('newGame')}</button></div>
    `;
    if (st.turn !== 'you' && !st.over && !st.waitingTrump) setTimeout(kozAITurn, 700);
}
function kozDeclareTrump() {
    const st = kozState; if (!st) return;
    const suits = ['♠','♥','♦','♣'];
    const pick = prompt('Выбери козырь: ♠ ♥ ♦ ♣', '♠');
    const s = suits.includes(pick) ? pick : '♠';
    st.trump = s; st.waitingTrump = false;
    st.message = `Козырь: ${s}. Твой ход`;
    Haptic.light(); renderKoz();
}
function kozPlayCard(idx) {
    const st = kozState; if (!st || st.turn !== 'you' || st.over || st.waitingTrump) return;
    const card = st.hands.you[idx];
    if (st.table.length > 0) {
        const lead = st.table[0].card;
        const sameSuit = card.s === lead.s;
        const canBeat = sameSuit ? rankValue(card.r) > rankValue(lead.r) : card.s === st.trump && lead.s !== st.trump;
        if (!canBeat) { st.message = 'Не бьёт'; renderKoz(); return; }
    }
    st.table.push({card, owner: 'Ты'});
    st.hands.you.splice(idx, 1);
    Sound.card(); Haptic.light();
    st.turn = 'ai1';
    renderKoz();
}
function kozAITurn() {
    const st = kozState; if (!st || st.over) return;
    const owner = st.turn;
    const hand = st.hands[owner];
    if (!hand || hand.length === 0) { kozAdvanceTurn(); return; }
    let chosen = null;
    const smart = profile.settings.smartAI;
    if (st.table.length === 0) {
        chosen = smart ? kozAIPickLeadSmart(hand, st) : hand[0];
    } else {
        const lead = st.table[0].card;
        const idx = hand.findIndex(c => c.s === lead.s && rankValue(c.r) > rankValue(lead.r));
        const trumpIdx = hand.findIndex(c => c.s === st.trump && lead.s !== st.trump);
        if (smart) {
            if (idx >= 0) chosen = hand[idx];
            else if (trumpIdx >= 0) chosen = hand[trumpIdx];
            else chosen = hand.reduce((a,b)=>rankValue(a.r) < rankValue(b.r) ? a : b);
        } else {
            chosen = idx >= 0 ? hand[idx] : (trumpIdx >= 0 ? hand[trumpIdx] : hand[0]);
        }
    }
    const ci = hand.indexOf(chosen);
    st.table.push({card: chosen, owner: owner === 'ally' ? 'Союзник' : owner === 'ai1' ? 'ИИ1' : 'ИИ2'});
    hand.splice(ci, 1);
    Sound.card(); Haptic.light();
    kozAdvanceTurn();
}
function kozAIPickLeadSmart(hand, st) {
    const nonTrump = hand.filter(c => c.s !== st.trump);
    if (nonTrump.length) return nonTrump.reduce((a,b)=>rankValue(a.r) < rankValue(b.r) ? a : b);
    return hand.reduce((a,b)=>rankValue(a.r) < rankValue(b.r) ? a : b);
}
function kozAdvanceTurn() {
    const st = kozState; if (!st) return;
    const order = ['you', 'ai1', 'ally', 'ai2'];
    const cur = order.indexOf(st.turn);
    const next = order[(cur + 1) % 4];
    st.turn = next;
    if (st.turn === 'you') {
        const bestIdx = st.table.reduce((bi, c, i) => {
            const b = st.table[bi].card;
            if (c.card.s === b.s && rankValue(c.card.r) > rankValue(b.r)) return i;
            if (c.card.s === st.trump && b.s !== st.trump) return i;
            return bi;
        }, 0);
        const winner = st.table[bestIdx].owner;
        st.message = `Взятка: ${winner}`;
        if (winner === 'Ты' || winner === 'Союзник') st.teamAScore++;
        else st.teamBScore++;
        st.table = [];
        st.turn = (winner === 'Ты' || winner === 'Союзник') ? 'you' : 'ai1';
        st.trickCount++;
        Haptic.medium();
        if (st.hands.you.length === 0 && st.hands.ally.length === 0 && st.hands.ai1.length === 0 && st.hands.ai2.length === 0) {
            st.over = true;
            if (st.teamAScore > st.teamBScore) { const before = getCoins(); st.message = `🎉 Победа! ${st.teamAScore}:${st.teamBScore}`; Sound.win(); Haptic.heavy(); updateRecord('koz', st.teamAScore); showVictoryToast('koz', getCoins() - before); }
            else { st.message = `Поражение ${st.teamAScore}:${st.teamBScore}`; Sound.gameover(); Haptic.heavy(); }
        }
    } else {
        st.message = `Ход: ${next === 'ally' ? 'Союзник' : next === 'ai1' ? 'ИИ1' : 'ИИ2'}`;
    }
    renderKoz();
}

/* ============================================================
   VERSION UI + INIT
   ============================================================ */
function applyVersionEverywhere() {
    document.title = 'Flade Games';
    const footer = $('footerText');
    if (footer) footer.textContent = 'FLADE GAMES © 2026 · v' + APP_VERSION + ' · Разработано: Kap Team';
    const aboutVer = $('aboutVersion');
    if (aboutVer) aboutVer.textContent = APP_VERSION;
    const menuVer = document.querySelector('.menu-version');
    if (menuVer) menuVer.textContent = 'PRE-ALPHA // VERSION ' + APP_VERSION;
    const settingsVer = document.querySelector('.settings-version');
    if (settingsVer) settingsVer.textContent = 'BV // ' + APP_VERSION;
    const footerVersion = $('footerVersion');
    if (footerVersion) footerVersion.textContent = 'v' + APP_VERSION;
}

applyVersionEverywhere();
try { updateProfileButton(); } catch(e){}
try { updateCoinBadge(); } catch(e){}
try { applyLanguage(); } catch(e){}
try { initVolume(); } catch(e){}
try { checkStreak(); } catch(e){}
try { updateNyStreak(); } catch(e){}
try { applyAvatarBg(); } catch(e){}
try { applySnowSetting(); } catch(e){}
try { applyGlassSetting(); } catch(e){}
try { importTreeFromHash(); } catch(e){}
try { runLoadingScreen(); } catch(e){}
try { syncTreeFromBridge(); } catch(e){}
try { updateThemeOptions(); } catch(e){}
updateFullscreenBtn();
initAdminTrigger();

// === СКРЫТЬ ПЛАШКУ LAYERO ===
(function hideLayeroBadge() {
    function kill() {
        // 1. Прячем саму ссылку на layero.ru (и layero.app, если появится)
        document.querySelectorAll('a[href*="layero.ru"], a[href*="layero.app"]').forEach(el => {
            el.style.display = 'none';
            el.style.visibility = 'hidden';
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';

            // 2. Прячем родительский контейнер, если он больше ни для чего не нужен
            const parent = el.parentElement;
            if (parent && parent !== document.body && parent.children.length <= 2) {
                parent.style.display = 'none';
            }
        });

        // 3. Если плашка вставлена как отдельный фиксированный блок без <a>, ищем по id/class
        document.querySelectorAll('[id*="layero"], [class*="layero"]').forEach(el => {
            // не трогаем сам контент игры
            if (!el.closest('#gamePanel') && !el.closest('.wrap')) {
                el.style.display = 'none';
            }
        });
    }

    // Запускаем сразу и несколько раз, т.к. плашка может вставиться позже
    kill();
    setTimeout(kill, 300);
    setTimeout(kill, 1000);
    setTimeout(kill, 2500);
    setInterval(kill, 1500);
})();

// Названия игр для блоков в магазине
const GAME_TITLE = {
    snake:'Neon Snake', flappy:'Flappy Bird', doodle:'Doodle Jump', dodge:'Orbit Dodge', breakout:'Arkanoid',
    '2048':'2048', memory:'Memory Match', tetris:'Tetris', ttt:'Tic-tac-toe', puzzle15:'Пятнашки',
    wordle:'Вордли', checkers:'Шашки', pong:'Pong', poker:'Покер', durak:'Дурак', koz:'Козёл', blackjack:'Блэкджек'
};
// Под игрой: выбор фона из купленных (или без фона)
function updateSkinPicker() {
    const pick = $('skinPicker'); if (!pick) return;
    const panel = $('gamePanel');
    const visible = !!activeGame && !!panel;
    const owned = visible ? GAME_SKINS.filter(s => s.game === activeGame && profile.unlockedSkins.includes('skin-' + s.game + '-' + s.key)) : [];
    pick.textContent = '';
    const allSkins = visible ? GAME_SKINS.filter(s => s.game === activeGame) : [];
    if (!allSkins.length) { pick.hidden = true; return; }
    const cur = (profile.skins || {})[activeGame] || null;
    const title = document.createElement('div');
    title.textContent = '🎨 Фон игры';
    title.className = 'skin-title';
    pick.appendChild(title);
    const row = document.createElement('div');
    row.className = 'skin-row';
    const choices = [{ key: null, name: 'Без фона', css: 'transparent' }].concat(owned);
    for (const c of choices) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn secondary';
        b.textContent = c.name;
        const active = (c.key || null) === cur;
        if (active) b.classList.add('active');
        b.onclick = () => {
            profile.skins = profile.skins || {};
            profile.skins[activeGame] = c.key;
            saveProfile(); applySkin(activeGame); updateSkinPicker();
        };
        row.appendChild(b);
    }
    pick.appendChild(row);
    const locked = allSkins.filter(s => !owned.includes(s));
    const shopItems = SHOP_ITEMS.filter(i => i.type === 'skin' && i.value.split(':')[0] === activeGame);
    const more = document.createElement('div');
    more.className = 'skin-row skin-more';
    const gName = GAME_TITLE[activeGame] || activeGame;
    const buy = document.createElement('button');
    buy.type = 'button';
    buy.className = 'btn';
    buy.style.cssText = 'padding:6px 10px;font-size:12px;';
    buy.textContent = locked.length ? '🛒 Купить фоны (' + locked.length + ')' : '🛒 Все фоны куплены';
    buy.onclick = () => openShopSub('Фоны: ' + gName, shopItems);
    more.appendChild(buy);
    pick.appendChild(more);
    pick.hidden = false;
}
// Обновляем выбор фона при каждом переключении экранов
const __switchScreenBase = switchScreen;
switchScreen = function (from, to) { __switchScreenBase(from, to); updateSkinPicker(); setTimeout(updateSkinPicker, 350); };

// FCoins: журнал пополнений и списаний по периодам
let coinsPeriod = 'week';
function openCoins() { const m = $('coinsModal'); if (m) m.style.display = 'flex'; renderCoins(); Haptic.light(); }
function hideCoins() { const m = $('coinsModal'); if (m) m.style.display = 'none'; }
function setCoinsPeriod(p) { coinsPeriod = p; renderCoins(); }
function renderCoins() {
    normalizeProfile();
    $('coinsBalance').textContent = getCoins();
    const now = Date.now();
    const dayStart = new Date(new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Moscow' }) + 'T00:00:00+03:00').getTime();
    const from = { day: dayStart, week: now - 7 * 864e5, month: now - 30 * 864e5, all: 0 }[coinsPeriod];
    document.querySelectorAll('#coinsFilters button').forEach(b => b.classList.toggle('active', b.dataset.p === coinsPeriod));
    const rows = (profile.coinLog || []).filter(e => e.t >= from).slice().reverse();
    const list = $('coinsList'); list.innerHTML = '';
    if (!rows.length) { list.textContent = 'Пока пусто'; return; }
    for (const e of rows) {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid var(--line,#22305c);font-size:14px;';
        const left = document.createElement('div');
        left.textContent = new Date(e.t).toLocaleString('ru-RU', { timeZone: 'Europe/Moscow', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + ' · ' + e.r;
        const right = document.createElement('b');
        right.textContent = (e.a > 0 ? '+' : '') + e.a + ' FCoins';
        right.style.color = e.a > 0 ? '#34d399' : '#f87171';
        row.appendChild(left); row.appendChild(right);
        list.appendChild(row);
    }
}

// Пасхалка: 5 быстрых нажатий на логотип → «Valió la pena»
(function () {
    let taps = 0, timer = null;
    function showEgg() {
        const el = document.createElement('div');
        el.textContent = 'Valió la pena ✨';
        el.setAttribute('role', 'status');
        el.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(.9);z-index:99999;padding:18px 28px;border-radius:18px;background:rgba(10,18,32,.92);color:#7fe9d8;font:800 22px system-ui,sans-serif;border:1px solid #55d6c2;box-shadow:0 12px 40px rgba(0,0,0,.4);opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;white-space:nowrap';
        document.body.appendChild(el);
        requestAnimationFrame(() => { el.style.opacity = '1'; el.style.transform = 'translate(-50%,-50%) scale(1)'; });
        setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 400); }, 2200);
    }
    document.addEventListener('click', e => {
        if (!e.target.closest || !e.target.closest('.logo')) return;
        taps++;
        clearTimeout(timer);
        timer = setTimeout(() => { taps = 0; }, 1500);
        if (taps >= 5) { taps = 0; showEgg(); }
    });
})();

// Футер: версия берётся из APP_VERSION, а не из старой строки
(function () {
    const f = document.getElementById('footerText');
    if (f && typeof APP_VERSION !== 'undefined') f.textContent = `FLADE GAMES © 2026 · v${APP_VERSION} · Разработано: Kap Team`;
})();


// ===== Баннер: цвет, эмодзи-украшения (до трёх) =====
function decorUrl(svg) {
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#000">' + svg + '</svg>') + '")';
}
function makeDecorPos(n = 6) {
    // Сетка из трёх рядов (нечётные сдвинуты). Берём по два случайных места из каждого ряда — ровно по всему баннеру
    const rows = [
        [10, 36, 62, 88],
        [23, 49, 75],
        [10, 36, 62, 88]
    ];
    const ys = [14, 46, 78];
    const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const cells = [];
    rows.forEach((xs, ri) => shuffle(xs).slice(0, 2).forEach(x => cells.push({ l: x, t: ys[ri] })));
    return shuffle(cells).slice(0, n).map(c => ({
        l: c.l + (Math.random() * 4 - 2), t: c.t + (Math.random() * 4 - 2), s: 30, r: 0
    }));
}
window.shuffleDecorPos = function () { window.__decorPos = makeDecorPos(6); };
function paintDecor(b, ids) {
    b.querySelectorAll('.bdecor').forEach(n => n.remove());
    const kinds = (ids || []).slice(0, 2);
    if (!kinds.length) return;
    // Как на референсе: стаггер-сетка по всему баннеру; ближе к аватарке крупнее, к краям мельче
    const ROWS = [6, 24, 42, 60, 78];
    const AV = { x: 50, y: 60 };
    ROWS.forEach((y, r) => {
        const xs = (r % 2 === 0) ? [6, 22, 38, 54, 70, 86] : [14, 30, 46, 62, 78, 94];
        xs.forEach((x, c) => {
            const id = kinds[(r + c) % kinds.length];
            const d = BANNER_DECOR.find(q => q.id === id); if (!d) return;
            const dist = Math.min(1, Math.hypot((x - AV.x) / 50, (y - AV.y) / 42) / 1.2);
            const size = Math.round(38 - 20 * dist);
            const sp = document.createElement('span');
            sp.className = 'bdecor';
            sp.style.cssText = `left:${x}%;top:${y}%;width:${size}px;height:${size}px;transform:translate(-50%,-50%);`;
            sp.style.setProperty('--m', decorUrl(d.svg));
            sp.appendChild(document.createElement('i'));
            b.appendChild(sp);
        });
    });
}
function renderBannerLook() {
    const b = $('profileBanner'); if (!b) return;
    try {
        b.style.setProperty('--bink', BANNER_INK[profile.banner || 1] || '#ffffff');
        paintDecor(b, profile.bannerDecor);
    } catch (e) {
        console.error('renderBannerLook failed:', e && (e.stack || e));
    }
}
function renderDecorPicker() {
    const grid = $('decorGrid'); if (!grid) return;
    const sel = profile.bannerDecor || [];
    grid.innerHTML = '';
    if (!ownsBannerPreset(profile.banner)) {
        grid.innerHTML = '<div class="customization-locked-note">Сначала купи баннер, чтобы использовать украшения.</div>';
        return;
    }
    BANNER_DECOR.filter(d => !['tree','gem','heart','crown','gift'].includes(d.id) || (profile.unlockedDecor || []).includes(d.id)).forEach(d => {
        const b = document.createElement('button');
        b.className = 'title-choice'; b.dataset.decor = d.id;
        b.style.setProperty('--tc', 'var(--fg)');
        b.textContent = d.name;
        if (sel.includes(d.id)) b.classList.add('selected');
        b.onclick = () => toggleDecor(d.id);
        grid.appendChild(b);
    });
}
function toggleDecor(id) {
    if (!ownsBannerPreset(profile.banner)) { showToast('Баннер не куплен', 'Сначала купи баннер в магазине', '🖼️'); return; }
    if (['tree','gem','heart','crown','gift'].includes(id) && !(profile.unlockedDecor || []).includes(id)) { showToast('Украшение закрыто', 'Купи в магазине за 200 FCoins', '🔒'); return; }
    const arr = profile.bannerDecor || (profile.bannerDecor = []);
    shuffleDecorPos();
    const i = arr.indexOf(id);
    if (i >= 0) arr.splice(i, 1);
    else if (arr.length >= 2) { showToast('Не больше двух', 'Сними один эмодзи, чтобы добавить другой', '✨'); return; }
    else arr.push(id);
    saveProfile(); renderProfile(); Haptic.light();
}


// ===== Профиль: «О себе», мысль на 24 часа, фото аватарки с обрезкой =====
const TITLE_LABEL = {legenda_ny:'🎄 Легенда Нового года', premium:'👑 Премиум', vip:'💎 VIP', pro:'🔥 PRO'};
function statusActive() {
    return !!(profile.status && profile.status.text && Date.now() - profile.status.at < 86400000);
}
function renderAvatarPhoto() {
    const av = $('profileAvatar'); if (!av) return;
    let img = av.querySelector('.avphoto');
    if (profile.avatarPhoto) {
        if (!img) { img = document.createElement('img'); img.className = 'avphoto'; img.alt = ''; av.appendChild(img); }
        if (img.src !== profile.avatarPhoto) img.src = profile.avatarPhoto;
    } else if (img) img.remove();
}
function renderAboutCard() {
    const t = $('aboutTitle'); if (t) t.textContent = TITLE_LABEL[profile.title] || 'Без титула';
    const ai = $('aboutInput');
    if (ai) {
        const limit = getAboutLimit();
        if (document.activeElement !== ai) ai.value = limitAboutText(profile.about || '', limit);
        if (!ai._bound) {
            ai._bound = true;
            ai.addEventListener('input', () => {
                const limitNow = getAboutLimit();
                const limited = limitAboutText(ai.value, limitNow);
                if (limited !== ai.value) ai.value = limited;
                $('aboutCount').textContent = getAboutLength(ai.value);
                $('aboutLimit').textContent = limitNow;
                const remaining = $('aboutRemaining'); if (remaining) remaining.textContent = (currentLang === 'en' ? 'left ' : 'осталось ') + Math.max(0, limitNow - getAboutLength(ai.value));
            });
        }
        const countEl = $('aboutCount'), limitEl = $('aboutLimit');
        if (countEl) countEl.textContent = getAboutLength(ai.value);
        if (limitEl) limitEl.textContent = limit;
        const left = Math.max(0, limit - getAboutLength(ai.value));
        const remaining = $('aboutRemaining'); if (remaining) remaining.textContent = (currentLang === 'en' ? 'left ' : 'осталось ') + left;
        ai.placeholder = t('aboutPlaceholder');
    }
    const bub = $('statusBubble');
    if (bub) { if (statusActive()) { bub.textContent = profile.status.text; bub.hidden = false; } else bub.hidden = true; }
    const rm = $('removePhotoBtn'); if (rm) rm.hidden = !profile.avatarPhoto;
    const pt = $('profileTitle'); if (pt) pt.textContent = 'Ваш профиль';
    const cs = $('clearStatusBtn'); if (cs) cs.hidden = !statusActive();
}
function saveAbout() {
    profile.about = limitAboutText(($('aboutInput').value || '').trim(), getAboutLimit());
    const st = ($('statusInput').value || '').trim().slice(0, 60);
    if (st) { profile.status = { text: st, at: Date.now() }; $('statusInput').value = ''; }
    saveProfile(); renderProfile();
    showToast('Сохранено', st ? 'Мысль видна 24 часа' : '', '✨');
}
function removeAvatarPhoto() {
    profile.avatarPhoto = ''; saveProfile(); renderProfile();
}
function openPhotoPicker() {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = () => { const f = inp.files && inp.files[0]; if (f) openCropModal(f); };
    inp.click();
}
function openCropModal(file) {
    bannerSourceBlob(file).then(blob => new Promise((res, rej) => {
        const url = URL.createObjectURL(blob); const img = new Image();
        img.onload = () => res({ img, url }); img.onerror = () => rej(new Error('img'));
        img.src = url;
    })).then(({ img, url }) => buildCrop(img, url))
      .catch(() => showToast('Картинка не открылась', 'Попробуй JPG, PNG или HEIC', '⚠️'));
}
function buildCrop(img, url) {
    const W = 240;
    const old = document.getElementById('cropOverlay'); if (old) old.remove();
    const ov = document.createElement('div');
    ov.id = 'cropOverlay'; ov.className = 'crop-overlay';
    ov.innerHTML = '<div class="crop-panel"><div class="crop-title">Фото для аватарки</div>' +
        '<div class="crop-stage" id="cropStage"><img id="cropImg" src="' + url + '" alt=""></div>' +
        '<input type="range" id="cropZoom" min="1" max="3" step="0.01" value="1" aria-label="Масштаб">' +
        '<div class="crop-actions"><button class="btn secondary" id="cropCancel">Отмена</button><button class="btn" id="cropSave">Сохранить</button></div></div>';
    document.body.appendChild(ov);
    const stage = ov.querySelector('#cropStage'), imgEl = ov.querySelector('#cropImg'), zoomEl = ov.querySelector('#cropZoom');
    const base = Math.max(W / img.width, W / img.height);
    let zoom = 1, tx = 0, ty = 0, drag = null;
    const close = () => { ov.remove(); URL.revokeObjectURL(url); };
    const clampT = () => {
        const k = base * zoom;
        const mx = Math.max(0, (img.width * k - W) / 2), my = Math.max(0, (img.height * k - W) / 2);
        tx = Math.min(mx, Math.max(-mx, tx)); ty = Math.min(my, Math.max(-my, ty));
    };
    const draw = () => {
        clampT();
        const k = base * zoom;
        imgEl.style.width = img.width * k + 'px'; imgEl.style.height = img.height * k + 'px';
        imgEl.style.left = (W / 2 - img.width * k / 2 + tx) + 'px';
        imgEl.style.top = (W / 2 - img.height * k / 2 + ty) + 'px';
    };
    stage.addEventListener('pointerdown', e => { drag = { x: e.clientX - tx, y: e.clientY - ty }; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', e => { if (!drag) return; tx = e.clientX - drag.x; ty = e.clientY - drag.y; draw(); });
    const endDrag = () => { drag = null; };
    stage.addEventListener('pointerup', endDrag); stage.addEventListener('pointercancel', endDrag);
    zoomEl.addEventListener('input', () => { zoom = +zoomEl.value; draw(); });
    ov.querySelector('#cropCancel').onclick = close;
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    ov.querySelector('#cropSave').onclick = () => {
        const k = base * zoom;
        const left = W / 2 - img.width * k / 2 + tx, top = W / 2 - img.height * k / 2 + ty;
        const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 256;
        canvas.getContext('2d').drawImage(img, -left / k, -top / k, W / k, W / k, 0, 0, 256, 256);
        profile.avatarPhoto = canvas.toDataURL('image/jpeg', 0.82);
        saveProfile(); renderProfile(); close();
        showToast('Фото сохранено', '', '📷');
    };
    draw();
}
// Порядок важен: после базовой отрисовки профиля добавляем фото и блок «О себе»
const __renderProfileBase = renderProfile;
renderProfile = function () {
    __renderProfileBase();
    try { renderAvatarPhoto(); } catch (e) { console.error('renderAvatarPhoto failed:', e && (e.stack || e)); }
    try { renderAboutCard(); } catch (e) { console.error('renderAboutCard failed:', e && (e.stack || e)); }
};

// При открытии сайта всегда показываем шапку, а не прокрученную середину страницы
try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
window.addEventListener('load', () => { if (!location.hash) window.scrollTo(0, 0); });

function clearStatus() {
    profile.status = null; saveProfile(); renderProfile();
    showToast('Мысль удалена', '', '🗑️');
}

/* ============================================================
   EN fallback: переводит оставшийся русский текст в статичной разметке
   (кнопки, подписи, плейсхолдеры). Включается только при языке en.
   ============================================================ */
const EN_FALLBACK = {
    "Аква": "Aqua",
    "Бамбук": "Bamboo",
    "Бархат": "Velvet",
    "Бордо": "Bordeaux",
    "Деревенский": "Rustic",
    "Дерево": "Wood",
    "Закат": "Sunset",
    "Звёздное поле": "Starfield",
    "Зелёное сукно": "Green felt",
    "Золото": "Gold",
    "Изумруд": "Emerald",
    "Казино": "Casino",
    "Кирпичная стена": "Brick wall",
    "Королевский": "Royal",
    "Корт": "Court",
    "Космос": "Space",
    "Красный": "Red",
    "Лава": "Lava",
    "Лес": "Forest",
    "Мел": "Chalk",
    "Мятная роса": "Mint dew",
    "Неон": "Neon",
    "Неон-сетка": "Neon grid",
    "Ночное небо": "Night sky",
    "Ночной": "Night",
    "Ночь": "Night",
    "Огонь": "Fire",
    "Подиум": "Podium",
    "Полночь": "Midnight",
    "Синий лёд": "Blue ice",
    "Синий стол": "Blue table",
    "Синтвейв": "Synthwave",
    "Старинный": "Antique",
    "Стекло": "Glass",
    "Туманность": "Nebula",
    "Чёрное золото": "Black gold",
    "Шоколад": "Chocolate",
    "Первый шаг": "First step",
    "Запусти любую игру": "Launch any game",
    "Змейка-новичок": "Snake rookie",
    "Набери 10 очков в Змейке": "Score 10 points in Snake",
    "Змейка-мастер": "Snake master",
    "Набери 50 очков в Змейке": "Score 50 points in Snake",
    "Теннисист": "Table tennis pro",
    "Победи ИИ в Понге": "Beat the AI in Pong",
    "Летчик": "Pilot",
    "Пролети 10 труб": "Fly through 10 pipes",
    "Строитель": "Builder",
    "Набери 1000 очков в Тетрисе": "Score 1000 points in Tetris",
    "Тактик": "Tactician",
    "Победи в Крестиках-ноликах": "Win a tic-tac-toe game",
    "Прыгун": "Jumper",
    "Набери 100 высоты в Doodle Jump": "Reach 100 height in Doodle Jump",
    "Разрушитель": "Wrecker",
    "Набери 300 очков в Arkanoid": "Score 300 points in Arkanoid",
    "Редактировать": "Edit",
    "Друзья": "Friends",
    "Вы вошли как": "Signed in as",
    "Вы вошли как @": "Signed in as @",
    "Входящие": "Incoming",
    "✏️ Редактировать":"✏️ Edit","📥 Импорт ёлки":"📥 Import tree","📤 Экспорт ёлки":"📤 Export tree",
    "🚪 Выйти":"🚪 Leave","👑 Перейти на страницу Premium":"👑 Go to Premium page",
    "Вы играете как гость":"You are playing as a guest","Ошибка: ":"Error: ",
    "Письмо отправлено на новую почту. Подтвердите смену по ссылке.":"A confirmation email was sent to your new address. Confirm the change using the link.",
    "Выйти? Прогресс на этом устройстве будет очищен. Данные аккаунта сохранятся в облаке.":"Sign out? Progress on this device will be cleared. Account data will remain in the cloud.",
    "Твой код для друзей":"Your friend code","Введи промокод":"Enter a promo code","Попробуй позже":"Try again later",
    "Готово":"Done","+300 FCoins тебе и другу":"+300 FCoins for you and your friend","Не получилось":"Failed",
    "Ты уже вводил код приглашения":"You have already used an invite code","Нельзя вводить свой код":"You cannot use your own code",
    "Такого кода нет":"This code does not exist","У этого игрока закончились приглашения":"This player has no invitations left",
    "Что-то пошло не так":"Something went wrong","Приглашение друга":"Friend invitation","Заявка отправлена":"Request sent",
    "Промокод закончился":"Promo code has expired","Ты уже активировал этот код":"You have already activated this code",
    "Срок действия истёк":"This code has expired","Награда начислена":"Reward added",
    "Описания пока нет":"No description yet","Рекордов пока нет":"No records yet","Не удалось загрузить":"Could not load",
    "Загрузка сообщений…":"Loading messages…","Сообщений пока нет. Напиши первым 👋":"No messages yet. Send the first one 👋",
    "Не отправлено":"Not sent","Ошибка загрузки друзей":"Could not load friends",
    "Скопировано":"Copied","Отправь другу":"Send to a friend","Не скопировалось":"Could not copy",
    "Выдели код и скопируй вручную: ":"Select the code and copy it manually: ","Код пока не загружен":"Code has not loaded yet",
    "Войди в аккаунт":"Sign in to your account","Войдите, чтобы сменить пароль":"Sign in to change your password",
    "Войдите, чтобы сменить почту":"Sign in to change your email","Покупки доступны для вошедших":"Purchases are available to signed-in users",
    "Премиум куплен":"Premium purchased","Срок продлён":"Duration extended","Недостаточно FCoins":"Not enough FCoins",
    "Неизвестный тариф":"Unknown plan","Нет профиля в облаке":"Cloud profile not found","Попробуйте позже":"Please try again later",
    "Пароль изменён":"Password changed","Пароль: минимум 6 символов":"Password: at least 6 characters",
    "Укажите корректную почту":"Enter a valid email address","Подождите...":"Please wait...",
    "Промокоды работают для вошедших":"Promo codes are available to signed-in users",
    "Пока никто не записал рекорд":"No one has posted a record yet","Загрузка...":"Loading...",
    "Автопродление премиума за FCoins (7 дней = 5000)":"Auto-renew Premium for FCoins (7 days = 5000)",
    'Входящие':'Incoming','Вы вошли как':'Signed in as','Вы вошли как @':'Signed in as @','Автопродление премиума за FCoins (7 дней = 5000)':'Auto-renew premium for FCoins (7 days = 2500)','Ваш профиль':'Your profile','Легенда Нового года':'New Year Legend','Ваш код для друзей':'Your friend code','Твой промокод для друга:':'Your friend promo code:','Твой код для друга:':'Your friend code:','Мой код друга':'My friend code','Друг':'Friend','Ник':'Nick','Дата регистрации':'Registered','Блэкджек':'Blackjack','Вордли':'Wordle','Пинг понг':'Pong','Шашки':'Checkers',
    'Добро пожаловать!':'Welcome!','Зарегистрируйтесь, войдите в аккаунт или играйте как гость. Прогресс сохраняется на этом устройстве.':'Sign up, sign in, or play as a guest. Progress is saved on this device.','📝 Регистрация':'📝 Sign up','🔑 Вход':'🔑 Sign in','👤 Продолжить как гость':'👤 Continue as guest',
    'Авто':'Auto','Бирюза':'Teal','Бирюза→Голубой':'Teal→Sky','Ваши мысли...':'Your thoughts...','Достижения':'Achievements',
    'Жёлтый':'Yellow','Закрыть':'Close','Звук':'Sound','Зелёный':'Green','Зелёный→Бирюза':'Green→Teal','Золото':'Gold',
    'Золото→Оранж':'Gold→Orange','Код друга (8 символов)':'Friend code (8 characters)','Красный':'Red','На весь экран':'Fullscreen',
    'Напиши сообщение…':'Write a message…','Настройки':'Settings','Неон-пятна':'Neon dots','Новая почта':'New email',
    'Новый никнейм':'New nickname','Новый пароль (минимум 6)':'New password (min 6)','Полосы':'Stripes','Промокод':'Promo code',
    'Профиль':'Profile','Расскажи о себе (до 100 символов)':'Tell about yourself (up to 100 characters)','Синий':'Blue',
    'Скопировать':'Copy','Тема оформления':'Theme','Точки':'Dots','Тёмно-синий':'Dark blue','Фиолет':'Violet','Фиолет→Роза':'Violet→Rose',
    'Фото':'Photo','Чёрно-коричневый':'Black-brown','Чёрный':'Black','Язык / Language':'Language',
    'FLADE GAMES © 2026 · v4.5.0 · Разработано: Kap Team':'FLADE GAMES © 2026 · v4.5.0 · Made by Kap Team',
    'Flade Games — небольшая коллекция мини-игр, созданная Kap Team.':'Flade Games is a small collection of mini-games made by Kap Team.',
    '«На экран «Домой»»':'"Add to Home screen"','«Поделиться»':'"Share"','Ёлки пока нет. Создай её в редакторе!':'No tree yet. Create one in the editor!',
    'А':'A','Аватар':'Avatar','Аркады':'Arcade','Баланс:':'Balance:','Баннер профиля':'Profile banner','Без рамки':'No frame',
    'Без титула':'No title','Белый':'White','Бирюза':'Teal','Блики':'Glare','Блэкджек':'Blackjack','Вордли':'Wordle','Вс':'Su',
    'Все':'All','Вт':'Tu','Вы играете как гость. Войдите, чтобы увидеть данные аккаунта.':'You are playing as a guest. Sign in to see account data.',
    'Выключи, если лагает':'Turn off if it lags','Головоломки':'Puzzles','Громкость':'Volume','Далее':'Next','Дата регистрации':'Registered',
    'Двойная':'Double','День':'Day','Дней подряд':'days in a row','До Нового года 2027 осталось':'Days left until New Year 2027',
    'Достижений':'Achievements','Друг':'Friend','Дурак':'Durak','Забрать можно только награду за сегодня':"You can only claim today's reward",
    'Забрать награду':'Claim reward','Запусков':'Launches','Здесь твой ник, аватар, рамка и титул. Нажми — откроется кастомизация.':'Your nickname, avatar, frame and title are here. Tap to customize.',
    'Игрок':'Player','Игры:':'Games:','Играй.':'Play.','И':'And','НГ':'NY','Карточные':'Cards','Категория':'Category','Классика':'Classic',
    'Козёл':'Kozel','Крестики-нолики':'Tic-tac-toe','Меньше эффектов, выше FPS':'Fewer effects, higher FPS','Месяц':'Month',
    'Мои рекорды':'My records','Мой код друга':'My friend code','Никнейм':'Nickname','Ник':'Nick','Новый рекорд!':'New record!',
    'Неделя':'Week','Неон':'Neon','Отмена':'Cancel','Пинг понг':'Pong','Побеждай.':'Win.','Покер (Холдем)':"Poker (Hold'em)",
    'Полоса':'Bar','Понятно':'Got it','Почта':'Email','Преломление':'Refraction','Премиум 👑':'Premium 👑','Премиум-аватарки':'Premium avatars',
    'Прозрачность':'Transparency','Пропустить':'Skip','Профиль друга':"Friend's profile",'Профиль игрока':'Player profile',
    'Пунктир':'Dashed','Пятнашки':'15 Puzzle','Радуга':'Rainbow','Размытие':'Blur','Рамка профиля':'Profile frame',
    'Режим производительности':'Performance mode','Рекордов':'Records','Рекорды':'Records','Роза':'Rose','Сбросить':'Reset',
    'Сильное размытие может тормозить на слабых телефонах.':'Strong blur may slow down weak phones.','Сложнее соперники в играх':'Tougher opponents in games',
    'Снегопад':'Snowfall','Сохранить':'Save','Стеклянный стиль. Нажми на строку, чтобы настроить':'Glass style. Tap the row to adjust',
    'Стрик:':'Streak:','Твой промокод для друга:':'Your friend promo code:','Твой код для друга:':'Your friend code:','Твой новогодний стрик:':'Your New Year streak:','Тень':'Shadow',
    'Титул':'Title','Точки':'Dots','У тебя:':'You have:','Убрать фото':'Remove photo','Удалить мысль':'Delete thought',
    'Улучшенный ИИ':'Smarter AI','Уровень':'Level','Уровень 1':'Level 1','Фон аватарки':'Avatar background','Чт':'Th',
    'Чтобы играть без панели браузера, нажми':'To play without the browser bar, tap','ШАГ 1 / 4':'STEP 1 / 4','Шашки':'Checkers',
    'в сети':'online','дн.':'d.','дней подряд':'days in a row','← Категории':'← Categories',
    '✖ пропущено · 🔒 откроется':'✖ skipped · 🔒 unlocks','✦ СЧАСТЛИВОГО НОВОГО ГОДА ✦':'✦ HAPPY NEW YEAR ✦',
    '➕ Добавить':'➕ Add','⭐ премиум · ✅ получено':'⭐ premium · ✅ claimed','🌐 Онлайн: Понг':'🌐 Online: Pong','🌐 Онлайн: Шашки':'🌐 Online: Checkers',
    '🎁 Ежедневная награда':'🎁 Daily reward','🎄 Легенда НГ':'🎄 NY Legend','🎄 Моя ёлка':'🎄 My tree','🎄 Создать ёлку':'🎄 Create a tree',
    '🎟️ Активировать':'🎟️ Activate','🎲 Случайная игра':'🎲 Random game','🏆 Достижения':'🏆 Achievements','🏆 Таблица рекордов':'🏆 High scores',
    '👑 Премиум':'👑 Premium','👤 Аккаунт':'👤 Account','👤 Профиль друга':"👤 Friend's profile",'💬 Написать':'💬 Message',
    '💾 Сохранить':'💾 Save','📋 Скопировать текст':'📋 Copy text','📤 Поделиться профилем':'📤 Share profile','📧 Сменить почту':'📧 Change email',
    '🔄 Авто':'🔄 Auto','🔐 Сменить пароль':'🔐 Change password','🔑 Войти / Регистрация':'🔑 Sign in / Sign up',
    '🔒 Политика конфиденциальности и авторские права':'🔒 Privacy policy and copyright','🗑️ Сбросить профиль':'🗑️ Reset profile',
    '🗑️ Удалить':'🗑️ Delete','🚪 Выйти из аккаунта':'🚪 Sign out','🛒 Магазин':'🛒 Shop','➕ Добавить':'➕ Add',
    'Пн':'Mo','Пт':'Fr','Ср':'We','Сб':'Sa','Вт':'Tu','Шашки':'Checkers','Дурак':'Durak','Головоломки':'Puzzles',
    'Настройки':'Settings','Профиль':'Profile','Закрыть':'Close','Сохранить':'Save','Понятно':'Got it',
    'Пинг понг':'Pong','Блэкджек':'Blackjack','Вордли':'Wordle','Пятнашки':'15 Puzzle','Козёл':'Kozel',
    '2 игры':'2 games','4 игры':'4 games','5 игр':'5 games','7 игр':'7 games','Блики':'Glare','Тень':'Shadow',
    'Аватар':'Avatar','Фото':'Photo','Точки':'Dots','Бирюза':'Teal','Выключи, если лагает':'Turn off if it lags',
    'Забрать награду':'Claim reward','Мои рекорды':'My records','Новый рекорд!':'New record!','Пропустить':'Skip','Далее':'Next',
    'Сложнее соперники в играх':'Tougher opponents in games','Улучшенный ИИ':'Smarter AI'
};
const EN_PARTS = [['Покупка: ','Purchase: '],['Покупка:','Purchase:'],['Вы вошли как','Signed in as']];
function enParts(s) {
    let out = s, hit = false;
    for (const [a, b] of EN_PARTS) if (out.includes(a)) { out = out.split(a).join(b); hit = true; }
    return hit ? out : null;
}
function enLookup(s) {
    if (Object.prototype.hasOwnProperty.call(EN_FALLBACK, s)) return EN_FALLBACK[s];
    const m = s.match(/^([\p{Extended_Pictographic}\uFE0F\u200D\s]+)(.+)$/u);
    if (m && Object.prototype.hasOwnProperty.call(EN_FALLBACK, m[2].trim())) return m[1] + EN_FALLBACK[m[2].trim()];
    return null;
}
const __enOriginal = new WeakMap();
const __enAttrs = ['placeholder', 'title', 'aria-label'];
function enTranslateTree(root) {
    const en = currentLang === 'en';
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
        const p = node.parentNode;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) continue;
        if (!__enOriginal.has(node)) __enOriginal.set(node, node.nodeValue);
        const orig = __enOriginal.get(node);
        let next = orig;
        if (en) {
            const trimmed = orig.trim();
            const tr = trimmed && (enLookup(trimmed) || enParts(trimmed));
            if (tr) next = orig.replace(trimmed, tr);
        }
        if (node.nodeValue !== next) node.nodeValue = next;
    }
    root.querySelectorAll && root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el => {
        for (const a of __enAttrs) {
            if (!el.hasAttribute(a)) continue;
            const key = '__en_' + a;
            if (el[key] === undefined) el[key] = el.getAttribute(a);
            const orig = el[key];
            const tr = en ? enLookup(orig.trim()) : null;
            const next = tr || orig;
            if (el.getAttribute(a) !== next) el.setAttribute(a, next);
        }
    });
}
let __enScheduled = false;
function enScheduleTranslate() {
    if (__enScheduled) return;
    __enScheduled = true;
    requestAnimationFrame(() => { __enScheduled = false; try { enTranslateTree(document.body); } catch (e) {} });
}
try {
    new MutationObserver(enScheduleTranslate).observe(document.body, { childList: true, subtree: true, characterData: true });
    enScheduleTranslate();
} catch (e) {}
try { document.getElementById('langSelect') && document.getElementById('langSelect').addEventListener('change', () => setTimeout(enScheduleTranslate, 0)); } catch (e) {}

/* Главное меню: кнопки по одной в строке */
(function () { const st = document.createElement('style'); st.textContent = '#hero > button.btn{display:block;margin-left:auto;margin-right:auto;}'; document.head.appendChild(st); })();
