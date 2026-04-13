/* XBelka — Main page JavaScript */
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

/* ── Scroll reveal observer ── */
window.revealObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 70);
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

function initReveal() {
  document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach(el => revealObs.observe(el));
}

/* ── Header scroll ── */
function initHeader() {
  const h = document.getElementById('header');
  if (!h) return;
  const onScroll = () => h.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Mobile menu ── */
function initMobileMenu() {
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mobileNav');
  if (!burger || !mobileNav) return;
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });
}

/* ── Smooth scroll ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const offset = document.getElementById('header')?.offsetHeight || 68;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });
}

/* ── Counter animation ── */
function animateCounter(el, target, suffix = '', duration = 2000) {
  const step = target / (duration / 16);
  let current = 0;
  const fmt = n => Number.isInteger(target) ? Math.floor(n).toLocaleString('ru') : n.toFixed(0);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = fmt(current) + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const raw = el.dataset.target;
        // parse time format 29:58
        if (raw && raw.includes(':')) {
          el.textContent = raw;
        } else if (raw) {
          animateCounter(el, +raw, el.dataset.suffix || '');
        }
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => obs.observe(el));
}

/* ── Hero stats immediate animate ── */
function initHeroStats() {
  setTimeout(() => {
    document.querySelectorAll('.h-stat .n[data-target]').forEach(el => {
      const raw = el.dataset.target;
      if (raw && raw.includes(':')) el.textContent = raw;
      else if (raw) animateCounter(el, +raw, '');
    });
  }, 700);
}

/* ── Mascot config — change image paths here to swap mascots ── */
const MASCOT_SRC = {
  'mascot-a': 'img/mascot-run.png',   // 🏃 default running squirrel
  'mascot-b': 'img/mascot-hello.png', // 👋 waving squirrel
  'mascot-c': 'img/mascot-flag.png',  // 🚩 flag squirrel
};

/* ── Mascot switcher ── */
const mascots = ['mascot-a', 'mascot-b', 'mascot-c'];
let activeMascot = localStorage.getItem('xbelka_mascot') || 'mascot-a';

function switchMascot(id) {
  activeMascot = id;
  localStorage.setItem('xbelka_mascot', id);
  mascots.forEach(m => {
    const el = document.getElementById(m);
    if (el) el.style.display = m === id ? 'block' : 'none';
  });
  document.querySelectorAll('.mascot-opt').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mascot === id);
  });
}

function initMascot() {
  switchMascot(activeMascot);
  document.querySelectorAll('.mascot-opt').forEach(btn => {
    btn.addEventListener('click', () => switchMascot(btn.dataset.mascot));
  });
}

/* ── Nuts / wallet ── */
let nuts = parseInt(localStorage.getItem('xbelka_nuts') || '0');

function saveNuts(n) {
  nuts = Math.max(0, n);
  localStorage.setItem('xbelka_nuts', nuts);
}

function updateWalletUI() {
  const numEl = document.getElementById('walletNum');
  if (numEl) numEl.textContent = nuts.toLocaleString('ru');
  const fill = document.getElementById('walletFill');
  if (fill) setTimeout(() => fill.style.width = Math.min(nuts % 100, 100) + '%', 400);
  // sync cabinet link
  const nav = document.getElementById('walletNavNum');
  if (nav) nav.textContent = nuts;
}

function initWallet() {
  updateWalletUI();
  // Animate wallet on scroll
  const walletEl = document.querySelector('.wallet');
  if (walletEl) {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        const el = document.getElementById('walletNum');
        if (el) {
          let s = 0;
          const target = nuts;
          const timer = setInterval(() => {
            s = Math.min(s + Math.ceil(target / 60), target);
            el.textContent = s.toLocaleString('ru');
            if (s >= target) clearInterval(timer);
          }, 25);
        }
        obs.unobserve(entries[0].target);
      }
    }, { threshold: 0.5 });
    obs.observe(walletEl);
  }
}

window.earnNuts = function(amount, taskName, btnEl) {
  // Use admin-configured nut value if available
  const adminTasks = JSON.parse(localStorage.getItem('xbelka_admin_tasks') || 'null');
  if (adminTasks) {
    const found = adminTasks.find(t => t.title.includes(taskName) || taskName.includes(t.title));
    if (found && found.active !== false) amount = found.nuts;
  }
  const key = 'done_' + taskName.replace(/\s/g, '_');
  if (localStorage.getItem(key)) {
    toast('🌰 Это задание уже выполнено!', 'ti');
    return;
  }
  saveNuts(nuts + amount);
  localStorage.setItem(key, '1');
  updateWalletUI();
  if (btnEl) {
    btnEl.textContent = t('btn_done');
    btnEl.classList.add('done');
  }
  // Save to history
  const history = JSON.parse(localStorage.getItem('xbelka_history') || '[]');
  history.unshift({ date: new Date().toISOString(), action: taskName, nuts: amount });
  localStorage.setItem('xbelka_history', JSON.stringify(history.slice(0, 50)));
  toast(`🌰 +${amount} орешков за «${taskName}»! Всего: ${nuts.toLocaleString('ru')}`, 'ts');
  setTimeout(() => {
    const total = parseInt(localStorage.getItem('xbelka_nuts') || '0');
    openShare(`Я заработал +${amount} орешков за «${taskName}» в XBelka 🐿️🌰 Всего у меня ${total} орешков! Присоединяйся к забегам в Пушкино каждую субботу!`);
  }, 1200);
};

function initTasks() {
  document.querySelectorAll('[data-task]').forEach(btn => {
    const taskName = btn.dataset.task;
    const key = 'done_' + taskName.replace(/\s/g, '_');
    if (localStorage.getItem(key)) {
      btn.textContent = t('btn_done');
      btn.classList.add('done');
    }
  });
}

/* ── Registration form ── */
function initRegForm() {
  const form = document.getElementById('regForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name   = form.querySelector('#regName').value.trim();
    const phone  = form.querySelector('#regPhone').value.trim();
    const agree  = form.querySelector('#regAgree').checked;
    if (!name || !phone) { toast('⚠️ Заполни имя и контакт', 'te'); return; }
    if (!agree)           { toast('⚠️ Прими условия участия', 'te'); return; }

    // Save registration
    const regs = JSON.parse(localStorage.getItem('xbelka_regs') || '[]');
    const reg = {
      id: Date.now(),
      name,
      phone,
      date: form.querySelector('#regDate').value,
      distance: form.querySelector('#regDist').value,
      comment: form.querySelector('#regComment').value,
      ts: new Date().toISOString()
    };
    regs.unshift(reg);
    localStorage.setItem('xbelka_regs', JSON.stringify(regs));

    // Award welcome nuts
    if (!localStorage.getItem('xbelka_registered')) {
      saveNuts(nuts + 5);
      localStorage.setItem('xbelka_registered', '1');
      updateWalletUI();
      const history = JSON.parse(localStorage.getItem('xbelka_history') || '[]');
      history.unshift({ date: new Date().toISOString(), action: 'Регистрация на старт', nuts: 5 });
      localStorage.setItem('xbelka_history', JSON.stringify(history.slice(0, 50)));
    }

    // Show success
    form.style.display = 'none';
    document.getElementById('regSuccess').style.display = 'block';
    toast('🎉 Регистрация успешна! +5 орешков', 'ts');
  });
}

/* ── Set default date for registration (next Saturday) ── */
function setNextSaturday() {
  const inp = document.getElementById('regDate');
  if (!inp) return;
  const now = new Date();
  const day = now.getDay();
  const diff = day === 6 ? 7 : (6 - day);
  const sat = new Date(now);
  sat.setDate(now.getDate() + diff);
  inp.value = sat.toISOString().split('T')[0];
  inp.min   = sat.toISOString().split('T')[0];
}

/* ── Stat strip counters ── */
function initStripCounters() {
  const vals = [835, 142, 4184, '29:58'];
  const els  = document.querySelectorAll('.stat-n[data-target]');
  const obs  = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      els.forEach(el => {
        const raw = el.dataset.target;
        if (raw.includes(':')) el.textContent = raw;
        else animateCounter(el, +raw, el.dataset.suffix || '');
      });
      obs.disconnect();
    }
  }, { threshold: 0.5 });
  const strip = document.querySelector('.stats-strip');
  if (strip) obs.observe(strip);
}

/* ── Reward chip click ── */
window.showReward = function(name, cost) {
  toast(`🌰 ${name} — стоит ${cost} орешков`, 'ti');
};

/* ── Render wallet prizes from admin config ── */
const SITE_DEFAULT_PRIZES = [
  { title:'📛 Значок XBelka', nuts:20  },
  { title:'🎨 Стикерпак белочка', nuts:35 },
  { title:'📿 Браслет участника', nuts:50 },
  { title:'👕 Майка XBelka',  nuts:200 },
  { title:'🧢 Кепка XBelka',  nuts:150 },
  { title:'🎒 Беговой рюкзак', nuts:500 },
  { title:'🏅 VIP-участие в старте', nuts:300 },
  { title:'📦 Starter Pack XBelka', nuts:1000 },
];

function initWalletPrizes() {
  const el = document.getElementById('walletRewards');
  if (!el) return;
  const prizes = JSON.parse(localStorage.getItem('xbelka_admin_prizes') || 'null') || SITE_DEFAULT_PRIZES;
  const active = prizes.filter(p => p.active !== false);
  el.innerHTML = active.map(p => {
    const icon  = p.title.match(/^(\S+)/)?.[1] || '🎁';
    const name  = p.title.replace(/^(\S+)\s*/, '');
    const short = name.length > 10 ? name.slice(0,10) + '…' : name;
    return `<div class="rwd-chip" onclick="showReward('${name.replace(/'/g,"\\'")}','${p.nuts}')">
      <div class="rwd-icon">${icon}</div>
      <div class="rwd-name">${short}</div>
      <div class="rwd-cost">${p.nuts} 🌰</div>
    </div>`;
  }).join('');
}

/* ── Countdown to next Saturday 09:00 ── */
function initCountdown() {
  function getNextSat() {
    const now = new Date();
    const d = new Date(now);
    d.setHours(9, 0, 0, 0);
    const day = d.getDay(); // 0=Sun,6=Sat
    const diff = day === 6 ? (now < d ? 0 : 7) : (6 - day) % 7 || 7;
    d.setDate(d.getDate() + diff);
    return d;
  }
  function pad(n) { return String(n).padStart(2,'0'); }
  function tick() {
    const diff = getNextSat() - new Date();
    if (diff <= 0) return;
    const days = Math.floor(diff / 86400000);
    const hrs  = Math.floor((diff % 86400000) / 3600000);
    const min  = Math.floor((diff % 3600000)  / 60000);
    const sec  = Math.floor((diff % 60000)    / 1000);
    const s = id => document.getElementById(id);
    if (s('cdDays')) s('cdDays').textContent = days;
    if (s('cdHrs'))  s('cdHrs').textContent  = pad(hrs);
    if (s('cdMin'))  s('cdMin').textContent  = pad(min);
    if (s('cdSec'))  s('cdSec').textContent  = pad(sec);
  }
  tick();
  setInterval(tick, 1000);
}

/* ── Leaderboard ── */
function initLeaderboard() {
  const DEMO = [
    { name:'Анна К.',      nuts:340 },
    { name:'Дмитрий В.',   nuts:285 },
    { name:'Мария С.',     nuts:210 },
    { name:'Иван П.',      nuts:190 },
    { name:'Ольга Р.',     nuts:155 },
    { name:'Сергей М.',    nuts:120 },
    { name:'Екатерина Л.', nuts: 95 },
  ];
  const myNuts = parseInt(localStorage.getItem('xbelka_nuts') || '0');
  if (myNuts > 0) DEMO.push({ name:'Ты', nuts: myNuts, you: true });
  DEMO.sort((a,b) => b.nuts - a.nuts);

  const rankClass = i => ['r1','r2','r3'][i] || 'rn';
  const medal     = i => ['🥇','🥈','🥉'][i] || (i+1);

  const list = document.getElementById('lbList');
  if (list) {
    list.innerHTML = DEMO.slice(0,7).map((p,i) => `
      <div class="lb-row reveal" style="animation-delay:${i*60}ms">
        <div class="lb-rank ${rankClass(i)}">${medal(i)}</div>
        <div class="lb-name">${p.name}${p.you ? '<span class="lb-you">← ты</span>':''}</div>
        <div class="lb-nuts">${p.nuts} 🌰</div>
      </div>`).join('');
  }

  const crown = document.getElementById('lbCrown');
  if (crown && DEMO[0]) {
    crown.innerHTML = `
      <div class="lb-crown-card lb-crown-1 reveal-r">
        <div class="lb-crown-icon">🏆</div>
        <div class="lb-crown-name">${DEMO[0].name}</div>
        <div class="lb-crown-nuts">${DEMO[0].nuts} 🌰</div>
      </div>
      <div style="background:var(--white);border-radius:var(--r-lg);padding:18px 22px;border:1px solid var(--gray-200)">
        <div style="font-weight:800;font-size:.9rem;margin-bottom:10px">🐿️ Твой результат</div>
        <div style="font-size:1.6rem;font-weight:900;font-family:var(--font-heading);color:var(--gold-dark)">${myNuts} 🌰</div>
        <div style="font-size:.82rem;color:var(--gray-600);margin-top:4px">Копи орешки каждую субботу!</div>
      </div>`;
  }
}

/* ── Share popup ── */
let _shareText = '';
window.openShare = function(text) {
  _shareText = text;
  document.getElementById('shareTitle').textContent = '🌰 Поделись результатом!';
  document.getElementById('sharePopup').classList.add('show');
  setTimeout(() => document.getElementById('sharePopup').classList.remove('show'), 8000);
};
window.closeShare = function() {
  document.getElementById('sharePopup').classList.remove('show');
};
window.shareTo = function(platform) {
  const url  = encodeURIComponent('https://t.me/pushkinoserebryanka_5verst');
  const text = encodeURIComponent(_shareText);
  if (platform === 'tg')   window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank');
  if (platform === 'wa')   window.open(`https://wa.me/?text=${text}%20${url}`, '_blank');
  if (platform === 'copy') {
    navigator.clipboard?.writeText(_shareText).catch(() => {});
    toast('📋 Скопировано!', 'ts');
    closeShare();
  }
};

/* ── Language switcher init ── */
function initLang() {
  applyLang();
  renderTrainCards();
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => switchLang(btn.dataset.lang));
  });
}

/* ── Nuts falling animation ── */
function initFallingNuts() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  ['🌰','🌰','🌰','🌰','🌰'].forEach((n, i) => {
    const el = document.createElement('div');
    el.className = 'nut-fall';
    el.textContent = n;
    el.style.left        = (8 + i * 20) + '%';
    el.style.animationDuration  = (6 + i * 1.5) + 's';
    el.style.animationDelay     = (i * 1.2) + 's';
    hero.appendChild(el);
  });
}

/* ── Init ── */

/* ── iOS Language Toggle ── */
function updateLangToggle() {
  const lang = localStorage.getItem('xbelka_lang') || 'ru';
  const toggle = document.getElementById('langToggle');
  const lblRU  = document.getElementById('lblRU');
  const lblEN  = document.getElementById('lblEN');
  if (toggle) toggle.classList.toggle('en', lang === 'en');
  if (lblRU)  lblRU.classList.toggle('active', lang === 'ru');
  if (lblEN)  lblEN.classList.toggle('active', lang === 'en');
}

window.toggleLang = function() {
  const cur = localStorage.getItem('xbelka_lang') || 'ru';
  switchLang(cur === 'ru' ? 'en' : 'ru');
  updateLangToggle();
};

document.addEventListener('DOMContentLoaded', () => {
  initLang();
  updateLangToggle();
  initHeader();
  initMobileMenu();
  initSmoothScroll();
  initReveal();
  initCounters();
  initHeroStats();
  initMascot();
  initWallet();
  initTasks();
  initRegForm();
  setNextSaturday();
  initStripCounters();
  initFallingNuts();
  initCountdown();
  initLeaderboard();
  initWalletPrizes();

  // Toast div
  if (!document.getElementById('toast')) {
    const t = document.createElement('div');
    t.id = 'toast';
    document.body.appendChild(t);
  }
});
