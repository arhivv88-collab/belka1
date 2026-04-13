/* XBelka — Cabinet page JavaScript */
'use strict';

/* ── Toast ── */
let toastTimer;
window.toast = function(msg, type = 'ti') {
  const el = document.getElementById('toast');
  if (!el) return;
  el.innerHTML = msg;
  el.className = `show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.className = '', 3800);
};

/* ── Read localStorage data ── */
function getData() {
  const nuts    = parseInt(localStorage.getItem('xbelka_nuts') || '0');
  const history = JSON.parse(localStorage.getItem('xbelka_history') || '[]');
  const regs    = JSON.parse(localStorage.getItem('xbelka_regs') || '[]');
  const lang    = localStorage.getItem('xbelka_lang') || 'ru';

  // Count completed tasks (keys starting with done_)
  let tasksDone = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith('done_')) tasksDone++;
  }
  const registered = !!localStorage.getItem('xbelka_registered');

  // Total nuts ever earned (sum of positive history entries)
  const totalEarned = history.reduce((sum, item) => sum + (item.nuts > 0 ? item.nuts : 0), 0);

  return { nuts, history, regs, lang, tasksDone, registered, totalEarned };
}

/* ── Animate counter ── */
function animCount(el, target, duration = 1600) {
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString('ru');
    if (current >= target) clearInterval(timer);
  }, 16);
}

/* ── Render balance card ── */
function renderBalance(data) {
  const el = document.getElementById('cabinetNuts');
  if (el) setTimeout(() => animCount(el, data.nuts), 300);

  const fill = document.getElementById('cabinetFill');
  if (fill) {
    const pct = Math.min((data.nuts % 100), 100);
    setTimeout(() => { fill.style.width = pct + '%'; }, 500);
  }

  const lvlEl = document.getElementById('cabinetLevel');
  if (lvlEl) {
    let level, icon;
    if (data.nuts < 20)       { level = data.lang === 'en' ? 'Sprout' : 'Росток';        icon = '🌱'; }
    else if (data.nuts < 50)  { level = data.lang === 'en' ? 'Runner' : 'Бегун';         icon = '🏃'; }
    else if (data.nuts < 100) { level = data.lang === 'en' ? 'Squirrel' : 'Белка';       icon = '🐿️'; }
    else if (data.nuts < 200) { level = data.lang === 'en' ? 'Pro Squirrel' : 'Белка-про'; icon = '⚡'; }
    else                      { level = data.lang === 'en' ? 'Legend' : 'Легенда';        icon = '🏆'; }
    lvlEl.textContent = icon + ' ' + level;
  }

  // Level steps highlight
  const thresholds = [0, 20, 50, 100, 200];
  document.querySelectorAll('.lvl-step').forEach(el => {
    const lvl = parseInt(el.dataset.lvl);
    const nextIdx = thresholds.indexOf(lvl) + 1;
    const nextThresh = thresholds[nextIdx] ?? Infinity;
    if (data.nuts >= nextThresh) el.className = 'lvl-step done';
    else if (data.nuts >= lvl && data.nuts < nextThresh) el.className = 'lvl-step active';
    else el.className = 'lvl-step';
  });
}

/* ── Render stats row ── */
function renderStats(data) {
  const map = {
    statNuts:       data.totalEarned,
    statTasks:      data.tasksDone,
    statRuns:       data.regs.length,
  };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) setTimeout(() => animCount(el, val, 1200), 400);
  });

  const regBadge = document.getElementById('statRegistered');
  if (regBadge) {
    regBadge.textContent = data.registered
      ? (data.lang === 'en' ? '✅ Registered' : '✅ Зарегистрирован')
      : (data.lang === 'en' ? '— Not registered' : '— Не зарегистрирован');
    regBadge.className = 'stat-badge ' + (data.registered ? 'yes' : 'no');
  }
}

/* ── Format date ── */
function fmtDate(iso, lang) {
  try {
    const d = new Date(iso);
    return d.toLocaleString(lang === 'en' ? 'en-GB' : 'ru-RU', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  } catch(e) { return iso; }
}

/* ── Render history ── */
function renderHistory(data) {
  const wrap = document.getElementById('historyList');
  if (!wrap) return;
  if (!data.history.length) {
    wrap.innerHTML = `<div class="hist-empty">${data.lang === 'en' ? 'No activity yet — complete tasks to earn nuts!' : 'Пока нет активности — выполняй задания, чтобы заработать орешки!'}</div>`;
    return;
  }
  wrap.innerHTML = data.history.map(item => `
    <div class="hist-item">
      <div class="hist-icon">🌰</div>
      <div class="hist-body">
        <div class="hist-action">${item.action || (data.lang === 'en' ? 'Activity' : 'Активность')}</div>
        <div class="hist-date">${fmtDate(item.date, data.lang)}</div>
      </div>
      <div class="hist-nuts ${item.nuts > 0 ? 'plus' : 'minus'}">
        ${item.nuts > 0 ? '+' : ''}${item.nuts} ${data.lang === 'en' ? 'nuts' : 'ор.'}
      </div>
    </div>
  `).join('');
}

/* ── Rewards ── */
const REWARDS = [
  { name: 'Значок XBelka',      nameEn: 'XBelka Badge',      cost: 20,  icon: '📛' },
  { name: 'Стикерпак белочка',  nameEn: 'Squirrel Stickers',  cost: 35,  icon: '🎨' },
  { name: 'Браслет участника',  nameEn: 'Runner Bracelet',    cost: 50,  icon: '📿' },
  { name: 'Бандана XBelka',     nameEn: 'XBelka Bandana',     cost: 80,  icon: '🧣' },
  { name: 'Футболка XBelka',    nameEn: 'XBelka T-Shirt',     cost: 120, icon: '👕' },
  { name: 'Кепка XBelka',       nameEn: 'XBelka Cap',         cost: 150, icon: '🧢' },
  { name: 'Рюкзак белочки',     nameEn: 'Squirrel Backpack',  cost: 250, icon: '🎒' },
];

function renderRewards(data) {
  const wrap = document.getElementById('rewardsList');
  if (!wrap) return;
  // Prefer admin-configured prizes; fall back to built-in REWARDS
  const adminPrizes = JSON.parse(localStorage.getItem('xbelka_admin_prizes') || 'null');
  const list = adminPrizes
    ? adminPrizes.filter(p => p.active !== false).map(p => {
        const icon = p.title.match(/^(\S+)/)?.[1] || '🎁';
        const name = p.title.replace(/^(\S+)\s*/, '');
        return { name, nameEn: name, cost: p.nuts, icon };
      })
    : REWARDS;
  wrap.innerHTML = list.map(r => {
    const canAfford = data.nuts >= r.cost;
    const name = data.lang === 'en' ? r.nameEn : r.name;
    return `
      <div class="reward-card ${canAfford ? 'affordable' : ''}">
        <div class="reward-icon">${r.icon}</div>
        <div class="reward-name">${name}</div>
        <div class="reward-cost">
          <span class="reward-nut-count">${r.cost}</span>
          <span class="reward-nut-label">${data.lang === 'en' ? 'nuts' : 'орешков'}</span>
        </div>
        ${canAfford
          ? `<div class="reward-status available">${data.lang === 'en' ? '✅ Available' : '✅ Доступно'}</div>`
          : `<div class="reward-status locked">🔒 ${data.lang === 'en' ? 'Need' : 'Нужно'} ${r.cost - data.nuts} ${data.lang === 'en' ? 'more' : 'ещё'}</div>`
        }
      </div>
    `;
  }).join('');
}

/* ── Achievements ── */
const ACHIEVEMENTS = [
  { id: 'first_reg',   icon: '🏁', name: 'Первый старт',        nameEn: 'First Start',       desc: 'Зарегистрировался на забег',             descEn: 'Registered for a run',               check: d => d.registered },
  { id: 'nuts10',      icon: '🌰', name: '10 орешков',           nameEn: '10 Nuts',            desc: 'Заработал 10 орешков',                   descEn: 'Earned 10 nuts',                     check: d => d.totalEarned >= 10 },
  { id: 'nuts50',      icon: '🏆', name: '50 орешков',           nameEn: '50 Nuts',            desc: 'Заработал 50 орешков',                   descEn: 'Earned 50 nuts',                     check: d => d.totalEarned >= 50 },
  { id: 'nuts100',     icon: '💎', name: '100 орешков!',         nameEn: '100 Nuts!',          desc: 'Настоящий орехособиратель',              descEn: 'True nut collector',                 check: d => d.totalEarned >= 100 },
  { id: 'task1',       icon: '✅', name: 'Первое задание',        nameEn: 'First Task',         desc: 'Выполнил первое задание',                descEn: 'Completed your first task',          check: d => d.tasksDone >= 1 },
  { id: 'task3',       icon: '🎯', name: 'Активист',             nameEn: 'Activist',           desc: 'Выполнил 3 задания',                     descEn: 'Completed 3 tasks',                  check: d => d.tasksDone >= 3 },
  { id: 'task5',       icon: '⭐', name: 'Мегаактивист',         nameEn: 'Mega Activist',      desc: 'Выполнил все 5 заданий',                 descEn: 'Completed all 5 tasks',              check: d => d.tasksDone >= 5 },
  { id: 'multi_run',   icon: '🏃', name: 'Серийный бегун',       nameEn: 'Serial Runner',      desc: 'Зарегистрировался на 2 забега',          descEn: 'Registered for 2 runs',              check: d => d.regs.length >= 2 },
];

function renderAchievements(data) {
  const wrap = document.getElementById('achievementsList');
  if (!wrap) return;
  wrap.innerHTML = ACHIEVEMENTS.map(a => {
    const earned = a.check(data);
    const name = data.lang === 'en' ? a.nameEn : a.name;
    const desc = data.lang === 'en' ? a.descEn : a.desc;
    return `
      <div class="achiev-card ${earned ? 'earned' : 'locked'}">
        <div class="achiev-icon">${earned ? a.icon : '🔒'}</div>
        <div class="achiev-name">${name}</div>
        <div class="achiev-desc">${desc}</div>
        ${earned ? `<div class="achiev-badge">${data.lang === 'en' ? 'Earned!' : 'Получено!'}</div>` : ''}
      </div>
    `;
  }).join('');
}

/* ── Reset confirmation ── */
window.confirmReset = function() {
  const lang = localStorage.getItem('xbelka_lang') || 'ru';
  const msg = lang === 'en'
    ? 'Are you sure? This will delete ALL your nuts, history and progress!'
    : 'Уверен? Это удалит ВСЕ твои орешки, историю и прогресс!';
  if (!confirm(msg)) return;
  const keep = ['xbelka_lang', 'xbelka_mascot'];
  const saved = {};
  keep.forEach(k => { saved[k] = localStorage.getItem(k); });
  localStorage.clear();
  keep.forEach(k => { if (saved[k] !== null) localStorage.setItem(k, saved[k]); });
  toast(lang === 'en' ? '🔄 Progress reset.' : '🔄 Прогресс сброшен.', 'ti');
  setTimeout(() => location.reload(), 1200);
};

/* ── Share ── */
window.shareProgress = function() {
  const data = getData();
  const text = data.lang === 'en'
    ? `I've earned ${data.nuts} nuts in XBelka running club! Join us 🐿️ https://t.me/pushkinoserebryanka_5verst`
    : `Я заработал ${data.nuts} орешков в беговом клубе XBelka! Присоединяйся 🐿️ https://t.me/pushkinoserebryanka_5verst`;
  if (navigator.share) {
    navigator.share({ text }).catch(() => {});
  } else {
    navigator.clipboard?.writeText(text).then(() => {
      toast(data.lang === 'en' ? '📋 Copied to clipboard!' : '📋 Скопировано в буфер!', 'ts');
    });
  }
};

/* ── Language toggle ── */
window.switchCabLang = function(lang) {
  localStorage.setItem('xbelka_lang', lang);
  location.reload();
};

/* ── Apply language strings to static elements ── */
const CAB_I18N = {
  ru: {
    title:       'Личный кабинет',
    nav_home:    'На главную',
    nav_cab:     'Кабинет',
    balance_title: 'Мои орешки',
    balance_sub: 'Прогресс до следующего уровня',
    stats_title: 'Моя статистика',
    s_earned:    'Всего заработано',
    s_tasks:     'Заданий выполнено',
    s_runs:      'Забегов записано',
    s_reg:       'Статус',
    history_title: 'История активности',
    rewards_title: 'Магазин наград',
    rewards_sub: 'Обменивай орешки на призы клуба',
    achiev_title: 'Достижения',
    achiev_sub:  'Собирай бейджи за активность',
    share_btn:   '📤 Поделиться результатом',
    reset_btn:   '🔄 Сбросить прогресс',
    back_btn:    '← На главную',
    footer_copy: '© 2025 XBelka. Каждая суббота — новый старт.',
  },
  en: {
    title:       'Personal Cabinet',
    nav_home:    'Home',
    nav_cab:     'Cabinet',
    balance_title: 'My Nuts',
    balance_sub: 'Progress to next level',
    stats_title: 'My Statistics',
    s_earned:    'Total Earned',
    s_tasks:     'Tasks Completed',
    s_runs:      'Runs Registered',
    s_reg:       'Status',
    history_title: 'Activity History',
    rewards_title: 'Rewards Shop',
    rewards_sub: 'Exchange nuts for club prizes',
    achiev_title: 'Achievements',
    achiev_sub:  'Collect badges for activity',
    share_btn:   '📤 Share Result',
    reset_btn:   '🔄 Reset Progress',
    back_btn:    '← Back to Home',
    footer_copy: '© 2025 XBelka. Every Saturday is a new start.',
  }
};

function applyI18n(lang) {
  const str = CAB_I18N[lang] || CAB_I18N.ru;
  document.querySelectorAll('[data-cab-i18n]').forEach(el => {
    const key = el.dataset.cabI18n;
    if (str[key] !== undefined) el.textContent = str[key];
  });
  document.title = 'XBelka — ' + str.title;
  // lang buttons
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  const data = getData();
  applyI18n(data.lang);
  renderBalance(data);
  renderStats(data);
  renderHistory(data);
  renderRewards(data);
  renderAchievements(data);

  // Toast div
  if (!document.getElementById('toast')) {
    const t = document.createElement('div');
    t.id = 'toast';
    document.body.appendChild(t);
  }
});
