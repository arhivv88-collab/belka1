/* XBelka Admin Panel — JavaScript
   ⚠️  Security note: In production, the bot token must be stored on a
   backend server (Node.js/Python/etc.), NOT in client-side JS.
   For a small community site this is acceptable as the admin page
   is password-protected.
*/
'use strict';

/* ══ CONFIG ══ */
const CONFIG = {
  // Токен бота УДАЛЁН из клиентского кода.
  // Он хранится только в api/config.php на сервере.
  TG_PROXY:   'api/send-telegram.php',         // серверный прокси
  TG_CHANNEL: '@pushkinoserebryanka_5verst',   // default channel (editable in settings)
  APP_NAME: 'XBelka Admin',
};

/* ══ DEFAULT ADMINS (stored & editable in localStorage) ══ */
const DEFAULT_ADMINS = [
  { username: 'admin', password: btoa('xbelka2025'), role: 'superadmin', name: 'Главный администратор' }
];

function getAdmins() {
  return JSON.parse(localStorage.getItem('xbelka_admins') || JSON.stringify(DEFAULT_ADMINS));
}
function saveAdmins(list) {
  localStorage.setItem('xbelka_admins', JSON.stringify(list));
}

/* ══ AUTH ══ */
let currentAdmin = null;

function checkSession() {
  const s = sessionStorage.getItem('xbelka_admin_session');
  if (s) {
    try { currentAdmin = JSON.parse(s); return true; } catch {}
  }
  return false;
}

function login(username, password) {
  const admins = getAdmins();
  const admin = admins.find(a => a.username === username && a.password === btoa(password));
  if (admin) {
    currentAdmin = admin;
    sessionStorage.setItem('xbelka_admin_session', JSON.stringify(admin));
    return true;
  }
  return false;
}

function logout() {
  sessionStorage.removeItem('xbelka_admin_session');
  currentAdmin = null;
  showScreen('login');
}

/* ══ SCREENS ══ */
function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const screen = document.getElementById('screen-' + name);
  if (screen) screen.classList.add('active');
  if (name !== 'login' && name !== 'loading') {
    document.getElementById('sidebar').style.display = 'flex';
    document.getElementById('topbar').style.display = 'flex';
    document.querySelectorAll('.nav-item').forEach(i =>
      i.classList.toggle('active', i.dataset.screen === name));
  } else {
    document.getElementById('sidebar').style.display = 'none';
    document.getElementById('topbar').style.display = 'none';
  }
}

/* ══ TOAST ══ */
let toastT;
function toast(msg, type = 'info') {
  const el = document.getElementById('adminToast');
  if (!el) return;
  el.innerHTML = msg;
  el.className = 'admin-toast show ' + type;
  clearTimeout(toastT);
  toastT = setTimeout(() => el.className = 'admin-toast', 3800);
}

/* ══ POST GENERATOR ══ */
const EMOJIS = {
  run:    ['🏃‍♀️','🏃','🏅','⏱️','🌲','💪','🔥'],
  start:  ['🚀','🎯','🏁','✨','🌟','💥'],
  nuts:   ['🌰','🎁','🏆','🎉'],
  nature: ['🌿','🌳','🍃','☀️','❄️','🌧️'],
};

const POST_TEMPLATES = {
  race_report: {
    label: 'Фотоотчёт с забега',
    generate: (d) => ({
      tg: `🐿️ <b>XBelka | Старт #${d.num || '??'} — отчёт!</b>\n\n${EMOJIS.run[Math.floor(Math.random()*EMOJIS.run.length)]} <b>${d.title || 'Наш субботний старт'}</b>\n📅 ${d.date || 'Суббота'} · ${d.location || 'Серебрянка, Пушкино'}\n\n${d.body || 'Ещё один невероятный старт позади!'}\n\n🏅 Участников: <b>${d.count || '—'}</b>\n⏱️ Лучшее время: <b>${d.best || '—'}</b>\n🌰 Орешки начислены всем финишёрам!\n\n🔗 Подробнее: xbelka.ru\n\n#XBelka #5верст #БегПушкино #Серебрянка`,
      wa:  `🐿️ *XBelka | Старт #${d.num || '??'}*\n\n${d.title || 'Наш субботний старт'}\n📅 ${d.date || 'Суббота'} · ${d.location || 'Серебрянка'}\n\n${d.body || 'Ещё один невероятный старт!'}\n\n✅ Участников: *${d.count || '—'}*\n⏱ Лучшее время: *${d.best || '—'}*\n🌰 Орешки начислены!\n\n#XBelka`,
      max: `🐿️ XBelka | Старт #${d.num || '??'} — отчёт!\n\n${d.title || 'Наш субботний старт'}\n📅 ${d.date} · ${d.location || 'Серебрянка'}\n\n${d.body || ''}\n\nУчастников: ${d.count || '—'}\nЛучшее время: ${d.best || '—'}\n🌰 Орешки начислены!\n\n#XBelka #5верст`,
    })
  },
  announcement: {
    label: 'Анонс старта',
    generate: (d) => ({
      tg: `🐿️ <b>XBelka | Ближайший старт!</b>\n\n🏁 <b>${d.title || 'Субботний старт'}</b>\n📅 <b>${d.date || 'Суббота, 09:00'}</b>\n📍 ${d.location || 'Серебрянка, Пушкино · скульптура «Алые паруса»'}\n\n${d.body || 'Ждём всех! Можно бежать, идти или просто прийти поболеть 🎉'}\n\n✅ Участие <b>бесплатное</b>\n🌰 Орешки за каждый финиш!\n\n👉 Зарегистрируйся: xbelka.ru\n\n#XBelka #СубботнийСтарт #БегПушкино`,
      wa:  `🐿️ *XBelka | Анонс старта!*\n\n🏁 *${d.title || 'Субботний старт'}*\n📅 ${d.date || 'Суббота, 09:00'}\n📍 ${d.location || 'Серебрянка, Пушкино'}\n\n${d.body || 'Ждём всех!'}\n\n✅ Бесплатно!\n🌰 Орешки за финиш!\n\n#XBelka`,
      max: `🐿️ XBelka | Анонс старта!\n\n${d.title || 'Субботний старт'}\n${d.date || 'Суббота, 09:00'}\n${d.location || 'Серебрянка, Пушкино'}\n\n${d.body || ''}\n\nБесплатно! 🌰 Орешки за финиш!\n\n#XBelka #СубботнийСтарт`,
    })
  },
  nuts_promo: {
    label: 'Акция с орешками',
    generate: (d) => ({
      tg: `🌰 <b>XBelka | Акция: двойные орешки!</b>\n\n${EMOJIS.nuts[Math.floor(Math.random()*EMOJIS.nuts.length)]} <b>${d.title || 'Двойные орешки в эту субботу!'}</b>\n\n${d.body || 'Приходи на старт и получи в 2 раза больше орешков за финиш!'}\n\n📅 ${d.date || 'Эту субботу · 09:00'}\n📍 ${d.location || 'Серебрянка, Пушкино'}\n\n💡 Орешки можно обменять на фирменные призы XBelka\n🔗 xbelka.ru\n\n#XBelka #Орешки #БегБесплатно`,
      wa:  `🌰 *XBelka | Акция!*\n\n*${d.title || 'Двойные орешки в эту субботу!'}*\n\n${d.body || 'Приходи на старт — получи 2х орешков!'}\n\n📅 ${d.date || 'Суббота · 09:00'}\n📍 ${d.location || 'Серебрянка'}\n\n#XBelka`,
      max: `🌰 XBelka | Акция!\n\n${d.title || 'Двойные орешки!'}\n\n${d.body || ''}\n\n${d.date || 'Суббота · 09:00'} · ${d.location || 'Серебрянка'}\n\n#XBelka #Орешки`,
    })
  },
  general: {
    label: 'Свой пост',
    generate: (d) => ({
      tg: `🐿️ <b>${d.title || 'XBelka'}</b>\n\n${d.body || ''}\n\n📅 ${d.date ? d.date + ' · ' : ''}${d.location || ''}\n\n#XBelka #БегПушкино`,
      wa:  `🐿️ *${d.title || 'XBelka'}*\n\n${d.body || ''}\n\n${d.date ? '📅 ' + d.date + '\n' : ''}${d.location ? '📍 ' + d.location : ''}\n\n#XBelka`,
      max: `🐿️ ${d.title || 'XBelka'}\n\n${d.body || ''}\n\n${d.date || ''} ${d.location || ''}\n\n#XBelka`,
    })
  }
};

let generatedPost = { tg: '', wa: '', max: '' };

function generatePost() {
  const templateKey = document.getElementById('postTemplate').value;
  const template = POST_TEMPLATES[templateKey];
  if (!template) return;

  const data = {
    title:    document.getElementById('postTitle').value.trim(),
    body:     document.getElementById('postBody').value.trim(),
    date:     document.getElementById('postDate').value,
    location: document.getElementById('postLocation').value.trim(),
    count:    document.getElementById('postCount').value.trim(),
    best:     document.getElementById('postBest').value.trim(),
    num:      document.getElementById('postNum').value.trim(),
  };

  generatedPost = template.generate(data);

  document.getElementById('previewTg').textContent  = generatedPost.tg;
  document.getElementById('previewWa').textContent  = generatedPost.wa;
  document.getElementById('previewMax').textContent = generatedPost.max;
  document.getElementById('postPreview').style.display = 'block';
  document.getElementById('postPreview').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function copyPost(platform) {
  const text = generatedPost[platform] || '';
  navigator.clipboard.writeText(text)
    .then(() => toast(`✅ ${platform.toUpperCase()} пост скопирован!`, 'success'))
    .catch(() => {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      toast(`✅ Скопировано!`, 'success');
    });
}

async function sendToTelegram() {
  const text = generatedPost.tg;
  if (!text) { toast('⚠️ Сначала сгенерируй пост', 'error'); return; }

  const settings = getSettings();
  const channel = settings.tgChannel || CONFIG.TG_CHANNEL;

  const btn = document.getElementById('btnSendTg');
  btn.textContent = '⏳ Отправляю...';
  btn.disabled = true;

  try {
    // Запрос идёт на серверный прокси — токен остаётся на сервере
    const resp = await fetch(CONFIG.TG_PROXY, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: channel, text })
    });
    const json = await resp.json();
    if (json.ok) {
      toast('✅ Пост отправлен в Telegram!', 'success');
      logPost(generatedPost.tg, 'telegram');
    } else {
      toast('❌ Ошибка: ' + (json.description || 'Неизвестная ошибка. Проверь настройки.'), 'error');
    }
  } catch (err) {
    toast('❌ Сетевая ошибка: ' + err.message, 'error');
  } finally {
    btn.textContent = '✈️ Отправить в Telegram';
    btn.disabled = false;
  }
}

function logPost(text, platform) {
  const logs = JSON.parse(localStorage.getItem('xbelka_postlogs') || '[]');
  logs.unshift({ ts: new Date().toISOString(), platform, text: text.slice(0, 200), admin: currentAdmin?.name || 'admin' });
  localStorage.setItem('xbelka_postlogs', JSON.stringify(logs.slice(0, 100)));
  renderPostLogs();
}

function renderPostLogs() {
  const logs = JSON.parse(localStorage.getItem('xbelka_postlogs') || '[]');
  const el = document.getElementById('postLogs');
  if (!el) return;
  el.innerHTML = logs.length === 0
    ? '<div style="text-align:center;padding:24px;opacity:.5">Постов пока нет</div>'
    : logs.map(l => `
      <div class="log-item">
        <div class="log-platform">${l.platform === 'telegram' ? '✈️ TG' : l.platform}</div>
        <div class="log-info">
          <div class="log-text">${escHtml(l.text.slice(0, 80))}…</div>
          <div class="log-meta">${new Date(l.ts).toLocaleString('ru')} · ${l.admin}</div>
        </div>
      </div>`).join('');
}

function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

/* ══ STATS DASHBOARD ══ */
function renderDashboard() {
  const regs    = JSON.parse(localStorage.getItem('xbelka_regs')    || '[]');
  const history = JSON.parse(localStorage.getItem('xbelka_history') || '[]');
  const nuts    = parseInt(localStorage.getItem('xbelka_nuts')      || '0');
  const logs    = JSON.parse(localStorage.getItem('xbelka_postlogs')|| '[]');

  document.getElementById('dashRegs').textContent  = regs.length;
  document.getElementById('dashNuts').textContent  = nuts.toLocaleString('ru');
  document.getElementById('dashPosts').textContent = logs.length;

  // Last registrations table
  const tbody = document.getElementById('regTableBody');
  if (tbody) {
    tbody.innerHTML = regs.length === 0
      ? '<tr><td colspan="5" style="text-align:center;padding:24px;opacity:.5">Регистраций ещё нет</td></tr>'
      : regs.slice(0, 20).map(r => `
        <tr>
          <td>${escHtml(r.name)}</td>
          <td>${escHtml(r.phone)}</td>
          <td>${r.date || '—'}</td>
          <td>${r.distance || '5km'}</td>
          <td>${new Date(r.ts).toLocaleDateString('ru')}</td>
        </tr>`).join('');
  }
}

/* ══ BONUS MANAGER ══ */
const DEFAULT_TASKS = [
  { id:1, title:'Пробеги 5 км с нами',    nuts:20, active:true },
  { id:2, title:'Опубликуй фото',         nuts:15, active:true },
  { id:3, title:'Стань волонтёром',        nuts:40, active:true },
  { id:4, title:'Приведи друга',           nuts:50, active:true },
  { id:5, title:'Пройди обучающий урок',  nuts:30, active:true },
];

const DEFAULT_PRIZES = [
  { id:1, title:'📛 Значок XBelka',       nuts:20,   active:true },
  { id:2, title:'🎨 Стикерпак белочка',   nuts:35,   active:true },
  { id:3, title:'📿 Браслет участника',   nuts:50,   active:true },
  { id:4, title:'👕 Майка XBelka',        nuts:200,  active:true },
  { id:5, title:'🧢 Кепка XBelka',        nuts:150,  active:true },
  { id:6, title:'🎒 Беговой рюкзак',      nuts:500,  active:true },
  { id:7, title:'🏅 VIP-участие в старте', nuts:300, active:true },
  { id:8, title:'📦 Starter Pack XBelka', nuts:1000, active:true },
];

function getTasksData() {
  return JSON.parse(localStorage.getItem('xbelka_admin_tasks') || 'null') || DEFAULT_TASKS;
}
function saveTasks(tasks) {
  localStorage.setItem('xbelka_admin_tasks', JSON.stringify(tasks));
}

function getPrizesData() {
  return JSON.parse(localStorage.getItem('xbelka_admin_prizes') || 'null') || DEFAULT_PRIZES;
}
function savePrizes(prizes) {
  localStorage.setItem('xbelka_admin_prizes', JSON.stringify(prizes));
}

function renderBonusManager() {
  const tasks = getTasksData();
  const el = document.getElementById('tasksList');
  if (el) {
    el.innerHTML = tasks.map(t => `
      <div class="task-row ${t.active ? '' : 'inactive'}">
        <div class="task-row-title">${escHtml(t.title)}</div>
        <div class="task-row-nuts">🌰 ${t.nuts}</div>
        <div class="task-row-actions">
          <button class="abtn abtn-sm abtn-ghost" onclick="editTask(${t.id})" title="Редактировать">✏️</button>
          <button class="abtn abtn-sm ${t.active ? 'abtn-danger' : 'abtn-success'}" onclick="toggleTask(${t.id})">
            ${t.active ? 'Выкл' : 'Вкл'}
          </button>
        </div>
      </div>`).join('');
  }
  renderPrizes();
}

function renderPrizes() {
  const prizes = getPrizesData();
  const el = document.getElementById('prizesList');
  if (!el) return;
  el.innerHTML = prizes.map(p => `
    <div class="task-row ${p.active ? '' : 'inactive'}">
      <div class="task-row-title">${escHtml(p.title)}</div>
      <div class="task-row-nuts">${p.nuts} 🌰</div>
      <div class="task-row-actions">
        <button class="abtn abtn-sm abtn-ghost" onclick="editPrize(${p.id})" title="Редактировать">✏️</button>
        <button class="abtn abtn-sm ${p.active ? 'abtn-danger' : 'abtn-success'}" onclick="togglePrize(${p.id})">
          ${p.active ? 'Выкл' : 'Вкл'}
        </button>
      </div>
    </div>`).join('');
}

function toggleTask(id) {
  const tasks = getTasksData();
  const t = tasks.find(x => x.id === id);
  if (t) { t.active = !t.active; saveTasks(tasks); renderBonusManager(); }
}

function togglePrize(id) {
  const prizes = getPrizesData();
  const p = prizes.find(x => x.id === id);
  if (p) { p.active = !p.active; savePrizes(prizes); renderPrizes(); }
}

/* ══ MODAL ══ */
let _modalSaveFn = null;
let _modalDeleteFn = null;

function openModal(title, bodyHTML, saveFn, deleteFn) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHTML;
  _modalSaveFn = saveFn || null;
  _modalDeleteFn = deleteFn || null;
  const delBtn = document.getElementById('modalDeleteBtn');
  if (delBtn) delBtn.style.display = deleteFn ? 'inline-flex' : 'none';
  document.getElementById('editModal').classList.add('open');
}

function closeModal() {
  document.getElementById('editModal').classList.remove('open');
  _modalSaveFn = null;
  _modalDeleteFn = null;
}

function modalSave() {
  if (_modalSaveFn) _modalSaveFn();
}

function modalDelete() {
  if (_modalDeleteFn) _modalDeleteFn();
}

/* ── Task editing ── */
function editTask(id) {
  const tasks = getTasksData();
  const t = tasks.find(x => x.id === id);
  if (!t) return;
  openModal('✏️ Редактировать задание',
    `<div class="fg"><label>Название задания</label>
     <input class="fi" id="edit_task_title" value="${escHtml(t.title)}"></div>
     <div class="fg"><label>Орешки 🌰</label>
     <input class="fi" type="number" id="edit_task_nuts" value="${t.nuts}" min="1"></div>`,
    () => {
      const title = document.getElementById('edit_task_title').value.trim();
      const nuts  = parseInt(document.getElementById('edit_task_nuts').value);
      if (!title || !nuts || nuts < 1) { toast('⚠️ Заполни все поля', 'error'); return; }
      const ts = getTasksData();
      const idx = ts.findIndex(x => x.id === id);
      if (idx >= 0) { ts[idx].title = title; ts[idx].nuts = nuts; }
      saveTasks(ts);
      closeModal();
      renderBonusManager();
      toast('✅ Задание обновлено!', 'success');
    },
    () => {
      if (!confirm('Удалить это задание?')) return;
      saveTasks(getTasksData().filter(x => x.id !== id));
      closeModal();
      renderBonusManager();
      toast('✅ Задание удалено', 'success');
    }
  );
}

function addTask() {
  openModal('➕ Новое задание',
    `<div class="fg"><label>Название задания</label>
     <input class="fi" id="new_task_title" placeholder="Описание задания"></div>
     <div class="fg"><label>Орешки 🌰</label>
     <input class="fi" type="number" id="new_task_nuts" value="10" min="1"></div>`,
    () => {
      const title = document.getElementById('new_task_title').value.trim();
      const nuts  = parseInt(document.getElementById('new_task_nuts').value);
      if (!title || !nuts || nuts < 1) { toast('⚠️ Заполни все поля', 'error'); return; }
      const tasks = getTasksData();
      const maxId = tasks.reduce((m, t) => Math.max(m, t.id), 0);
      tasks.push({ id: maxId + 1, title, nuts, active: true });
      saveTasks(tasks);
      closeModal();
      renderBonusManager();
      toast('✅ Задание добавлено!', 'success');
    }
  );
}

/* ── Prize editing ── */
function editPrize(id) {
  const prizes = getPrizesData();
  const p = prizes.find(x => x.id === id);
  if (!p) return;
  openModal('✏️ Редактировать приз',
    `<div class="fg"><label>Название приза</label>
     <input class="fi" id="edit_prize_title" value="${escHtml(p.title)}"></div>
     <div class="fg"><label>Стоимость (орешки) 🌰</label>
     <input class="fi" type="number" id="edit_prize_nuts" value="${p.nuts}" min="1"></div>`,
    () => {
      const title = document.getElementById('edit_prize_title').value.trim();
      const nuts  = parseInt(document.getElementById('edit_prize_nuts').value);
      if (!title || !nuts || nuts < 1) { toast('⚠️ Заполни все поля', 'error'); return; }
      const ps = getPrizesData();
      const idx = ps.findIndex(x => x.id === id);
      if (idx >= 0) { ps[idx].title = title; ps[idx].nuts = nuts; }
      savePrizes(ps);
      closeModal();
      renderPrizes();
      toast('✅ Приз обновлён!', 'success');
    },
    () => {
      if (!confirm('Удалить этот приз?')) return;
      savePrizes(getPrizesData().filter(x => x.id !== id));
      closeModal();
      renderPrizes();
      toast('✅ Приз удалён', 'success');
    }
  );
}

function addPrize() {
  openModal('➕ Новый приз',
    `<div class="fg"><label>Название приза (можно с эмодзи)</label>
     <input class="fi" id="new_prize_title" placeholder="🎽 Футболка XBelka"></div>
     <div class="fg"><label>Стоимость (орешки) 🌰</label>
     <input class="fi" type="number" id="new_prize_nuts" value="100" min="1"></div>`,
    () => {
      const title = document.getElementById('new_prize_title').value.trim();
      const nuts  = parseInt(document.getElementById('new_prize_nuts').value);
      if (!title || !nuts || nuts < 1) { toast('⚠️ Заполни все поля', 'error'); return; }
      const prizes = getPrizesData();
      const maxId = prizes.reduce((m, p) => Math.max(m, p.id), 0);
      prizes.push({ id: maxId + 1, title, nuts, active: true });
      savePrizes(prizes);
      closeModal();
      renderPrizes();
      toast('✅ Приз добавлен!', 'success');
    }
  );
}

/* ── Registration editing ── */
function editReg(idx) {
  const regs = JSON.parse(localStorage.getItem('xbelka_regs') || '[]');
  const r = regs[idx];
  if (!r) return;
  openModal('✏️ Редактировать регистрацию',
    `<div class="fg"><label>Имя и фамилия</label>
     <input class="fi" id="edit_reg_name" value="${escHtml(r.name||'')}"></div>
     <div class="fg"><label>Телефон / e-mail</label>
     <input class="fi" id="edit_reg_phone" value="${escHtml(r.phone||'')}"></div>
     <div class="form-row">
       <div class="fg"><label>Дата старта</label>
       <input class="fi" type="date" id="edit_reg_date" value="${r.date||''}"></div>
       <div class="fg"><label>Дистанция</label>
       <select class="fi" id="edit_reg_dist">
         <option value="5km" ${(r.distance||'5km')==='5km'?'selected':''}>5 км</option>
         <option value="walk" ${r.distance==='walk'?'selected':''}>Ходьба</option>
       </select></div>
     </div>
     <div class="fg"><label>Комментарий</label>
     <textarea class="fi" id="edit_reg_comment">${escHtml(r.comment||'')}</textarea></div>`,
    () => {
      const regs2 = JSON.parse(localStorage.getItem('xbelka_regs') || '[]');
      const name  = document.getElementById('edit_reg_name').value.trim();
      const phone = document.getElementById('edit_reg_phone').value.trim();
      if (!name || !phone) { toast('⚠️ Имя и контакт обязательны', 'error'); return; }
      regs2[idx] = {
        ...regs2[idx],
        name,
        phone,
        date:     document.getElementById('edit_reg_date').value,
        distance: document.getElementById('edit_reg_dist').value,
        comment:  document.getElementById('edit_reg_comment').value.trim(),
      };
      localStorage.setItem('xbelka_regs', JSON.stringify(regs2));
      closeModal();
      renderFullRegs();
      toast('✅ Регистрация обновлена!', 'success');
    },
    () => { deleteReg(idx); }
  );
}

function deleteReg(idx) {
  if (!confirm('Удалить эту регистрацию?')) return;
  const regs = JSON.parse(localStorage.getItem('xbelka_regs') || '[]');
  regs.splice(idx, 1);
  localStorage.setItem('xbelka_regs', JSON.stringify(regs));
  closeModal();
  renderFullRegs();
  renderDashboard();
  toast('✅ Регистрация удалена', 'success');
}

/* ══ REGISTRATIONS ══ */
function renderFullRegs() {
  const regs  = JSON.parse(localStorage.getItem('xbelka_regs') || '[]');
  const tbody = document.getElementById('regTableBodyFull');
  if (!tbody) return;
  tbody.innerHTML = regs.length === 0
    ? '<tr><td colspan="7" style="text-align:center;padding:24px;opacity:.5">Нет регистраций</td></tr>'
    : regs.map((r, idx) => `<tr>
        <td>${escHtml(r.name||'')}</td>
        <td>${escHtml(r.phone||'')}</td>
        <td>${r.date||'—'}</td>
        <td>${r.distance||'5km'}</td>
        <td>${escHtml((r.comment||'').slice(0,60))}</td>
        <td>${new Date(r.ts).toLocaleString('ru')}</td>
        <td style="white-space:nowrap">
          <button class="abtn abtn-sm abtn-ghost" onclick="editReg(${idx})" title="Редактировать">✏️</button>
          <button class="abtn abtn-sm abtn-danger" onclick="deleteReg(${idx})" title="Удалить" style="margin-left:4px">🗑️</button>
        </td>
      </tr>`).join('');
}

/* ══ SETTINGS ══ */
function getSettings() {
  return JSON.parse(localStorage.getItem('xbelka_settings') || JSON.stringify({
    tgChannel: CONFIG.TG_CHANNEL,
    siteName: 'XBelka',
  }));
}

function saveSettings() {
  const s = {
    tgChannel: document.getElementById('settingChannel').value.trim() || CONFIG.TG_CHANNEL,
    siteName:  document.getElementById('settingName').value.trim()    || 'XBelka',
  };
  localStorage.setItem('xbelka_settings', JSON.stringify(s));
  toast('✅ Настройки сохранены!', 'success');
}

function loadSettings() {
  const s = getSettings();
  const ch = document.getElementById('settingChannel');
  const nm = document.getElementById('settingName');
  if (ch) ch.value = s.tgChannel;
  if (nm) nm.value = s.siteName;
}

/* ══ ADMINS MANAGER ══ */
function renderAdminsTable() {
  const admins = getAdmins();
  const el = document.getElementById('adminsList');
  if (!el) return;
  el.innerHTML = admins.map((a, i) => `
    <tr>
      <td>${escHtml(a.username)}</td>
      <td>${escHtml(a.name || '')}</td>
      <td><span class="role-badge ${a.role}">${a.role}</span></td>
      <td>
        ${a.role !== 'superadmin' || admins.filter(x=>x.role==='superadmin').length > 1
          ? `<button class="abtn abtn-sm abtn-danger" onclick="removeAdmin(${i})">Удалить</button>` : '—'}
      </td>
    </tr>`).join('');
}

function addAdmin() {
  const u = document.getElementById('newAdminUser').value.trim();
  const p = document.getElementById('newAdminPass').value.trim();
  const n = document.getElementById('newAdminName').value.trim();
  const r = document.getElementById('newAdminRole').value;
  if (!u || !p) { toast('⚠️ Заполни логин и пароль', 'error'); return; }
  const admins = getAdmins();
  if (admins.find(a => a.username === u)) { toast('⚠️ Такой логин уже существует', 'error'); return; }
  admins.push({ username: u, password: btoa(p), role: r, name: n || u });
  saveAdmins(admins);
  toast('✅ Администратор добавлен!', 'success');
  document.getElementById('newAdminUser').value = '';
  document.getElementById('newAdminPass').value = '';
  document.getElementById('newAdminName').value = '';
  renderAdminsTable();
}

function removeAdmin(idx) {
  if (!confirm('Удалить администратора?')) return;
  const admins = getAdmins();
  admins.splice(idx, 1);
  saveAdmins(admins);
  renderAdminsTable();
  toast('✅ Удалено', 'success');
}

/* ══ TEMPLATE FIELD VISIBILITY ══ */
function onTemplateChange() {
  const key = document.getElementById('postTemplate').value;
  const showExtra = ['race_report'].includes(key);
  document.querySelectorAll('.extra-field').forEach(el => {
    el.style.display = showExtra ? 'block' : 'none';
  });
}

/* ══ INIT ══ */
document.addEventListener('DOMContentLoaded', () => {
  if (checkSession()) {
    showScreen('dashboard');
    renderDashboard();
    renderPostLogs();
    renderBonusManager();
    loadSettings();
    renderAdminsTable();
    document.getElementById('adminName').textContent = currentAdmin?.name || currentAdmin?.username;
  } else {
    showScreen('login');
  }

  // Login form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const u = document.getElementById('loginUser').value.trim();
      const p = document.getElementById('loginPass').value;
      if (login(u, p)) {
        showScreen('dashboard');
        renderDashboard();
        renderPostLogs();
        renderBonusManager();
        loadSettings();
        renderAdminsTable();
        document.getElementById('adminName').textContent = currentAdmin?.name || currentAdmin?.username;
      } else {
        toast('❌ Неверный логин или пароль', 'error');
      }
    });
  }

  // Nav items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      showScreen(item.dataset.screen);
      if (item.dataset.screen === 'dashboard')     renderDashboard();
      if (item.dataset.screen === 'bonus')         renderBonusManager();
      if (item.dataset.screen === 'settings')      loadSettings();
      if (item.dataset.screen === 'admins')        renderAdminsTable();
      if (item.dataset.screen === 'registrations') renderFullRegs();
    });
  });

  // Template change
  const tmplSel = document.getElementById('postTemplate');
  if (tmplSel) tmplSel.addEventListener('change', onTemplateChange);

  // Close modal on overlay click or Escape
  const modalOverlay = document.getElementById('editModal');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
});
