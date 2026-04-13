/* XBelka — Internationalization (RU / EN) */
const LANG = {
  ru: {
    /* NAV */
    nav_about:'О нас', nav_location:'Маршрут', nav_training:'Обучение',
    nav_bonus:'Орешки', nav_news:'Новости', nav_reg:'Записаться',
    nav_cabinet:'Мой кабинет', nav_admin:'Войти',

    /* HERO */
    hero_eyebrow:'🌲 Каждую субботу в 9:00 · Серебрянка, Пушкино',
    hero_title_1:'Беги с', hero_title_2:'и получай', hero_title_3:'орешки!',
    hero_desc:'Бесплатные дружеские старты на 5 км каждую субботу в парке Серебрянка. Присоединяйся к нашему сообществу и собирай орешки за каждый шаг!',
    hero_btn1:'Записаться на забег 🏃', hero_btn2:'Узнать о маршруте',
    stat_runners:'бегунов', stat_events:'событий', stat_finishes:'финишей', stat_nuts:'орешков выдано',

    /* STATS STRIP */
    strip_1:'участников всего', strip_2:'еженедельных стартов', strip_3:'финишей',
    strip_4:'среднее время (мин)',

    /* ABOUT */
    about_label:'О бренде',
    about_title:'Мы — XBelka 🐿️ Весёлое беговое сообщество',
    about_desc1:'XBelka — это живое беговое сообщество Подмосковья. Каждую субботу мы собираемся в парке Серебрянка в Пушкино и вместе пробегаем 5 км по живописным тропам вдоль реки Серебрянки.',
    about_desc2:'Наш бренд — весёлая белочка с ушками-кисточками, которая любит играть в «догонялки». За каждое участие и активность в сообществе ты получаешь орешки — нашу внутреннюю валюту.',
    adv1_t:'Бесплатно навсегда', adv1_d:'Все старты полностью бесплатные. Только зарегистрируйся один раз и беги!',
    adv2_t:'Любой темп подходит', adv2_d:'Можно бежать, ходить или идти — мы рады всем и поддерживаем каждый шаг.',
    adv3_t:'Система орешков 🌰', adv3_d:'Копи орешки за участие, задания и приглашения друзей. Меняй на крутые призы!',
    adv4_t:'Дружное сообщество', adv4_d:'~30 постоянных участников, волонтёры, совместные фото и поддержка в чате.',
    mf1_label:'Участников', mf1_val:'~30 чел.',
    mf2_label:'Каждую субботу', mf2_val:'09:00 ⏰',

    /* LOCATION */
    loc_label:'Маршрут', loc_title:'Парк Серебрянка, Пушкино',
    loc_sub:'5 км по асфальтовым дорожкам вдоль реки Серебрянки. Старт у скульптуры «Алые паруса».',
    ls1_n:'835', ls1_l:'участников всего',
    ls2_n:'142', ls2_l:'проведено стартов',
    ls3_n:'4184', ls3_l:'финишей',
    ls4_n:'29:58', ls4_l:'среднее время',
    rd1_l:'Адрес старта', rd1_v:'мкр. Дзержинского, 1, Пушкино',
    rd2_l:'Расписание', rd2_v:'Каждая суббота, 09:00',
    rd3_l:'Дистанция', rd3_v:'5 км · 2 круга по парку',
    rd4_l:'Покрытие', rd4_v:'Асфальт, ровная трасса',
    rd5_l:'Старт/финиш', rd5_v:'У скульптуры «Алые паруса»',
    rd6_l:'Как добраться', rd6_v:'Авт. 16К, 37, 48 · 20 мин пешком от ст. Пушкино',

    /* TRAINING */
    train_label:'Обучение', train_title:'Беги умнее — учись с XBelka',
    train_sub:'Обучающий контент от опытных участников и тренеров — от первого шага до уверенного финиша',

    /* BONUS */
    bonus_label:'Программа орешков',
    bonus_title:'Собирай 🌰 — получай призы!',
    bonus_sub:'Орешки — наша внутренняя валюта. Участвуй в стартах, выполняй задания и обменивай орешки на брендированные призы XBelka',
    wallet_lbl:'твоих орешков',
    wallet_next:'до следующего уровня',
    rewards_title:'Призы за орешки:',

    /* TASKS */
    t1_title:'Пробеги 5 км с нами', t1_desc:'Прими участие в субботнем старте и финишируй. Покажи QR-код волонтёру для зачёта.',
    t2_title:'Опубликуй фото', t2_desc:'Поделись фото с финиша с хэштегом #XBelka и отметкой @pushkinoserebryanka_5verst.',
    t3_title:'Стань волонтёром', t3_desc:'Помоги на одном из стартов — помоги с разметкой, хронометражем или встречей участников.',
    t4_title:'Приведи друга', t4_desc:'Пригласи нового участника. Орешки начисляются после его первого финиша.',
    t5_title:'Пройди обучающий урок', t5_desc:'Изучи любой материал из раздела «Обучение» и выполни короткий тест.',
    btn_do:'Выполнить', btn_done:'Выполнено ✓',

    /* REGISTRATION */
    reg_label:'Регистрация',
    reg_title:'Запишись на ближайший старт',
    reg_sub:'Бесплатная регистрация. После регистрации ты получишь QR-код для участия.',
    lbl_name:'Имя и фамилия', lbl_phone:'Телефон или e-mail', lbl_date:'Дата старта',
    lbl_dist:'Дистанция', lbl_comment:'Комментарий (необязательно)', lbl_agree:'Я принимаю условия участия',
    btn_reg:'Записаться бесплатно 🏃',
    reg_ok_t:'Готово! Ты записан(а) 🎉',
    reg_ok_d:'Мы пришлём подтверждение. Ждём тебя в субботу в 09:00 у скульптуры «Алые паруса» в парке Серебрянка.',
    reg_ok_nuts:'+ 5 приветственных орешков 🌰',

    /* NEWS */
    news_label:'Новости',
    news_title:'Жизнь сообщества XBelka',
    news_sub:'Фотоотчёты со стартов, анонсы событий и новости нашего бегового сообщества',
    n1_date:'📅 5 апреля 2025 · Серебрянка, Пушкино',
    n1_title:'Весенний старт #142: рекорд участников!',
    n1_text:'В эту субботу на нашем 142-м старте собрались 34 участника — личный рекорд сезона! Погода порадовала солнцем, настроение было отличным. Самый быстрый финиш — 20:14. Присоединяйтесь каждую субботу!',
    n2_date:'📅 29 марта 2025', n2_title:'Новые орешки в программе лояльности!',
    n3_date:'📅 22 марта 2025', n3_title:'Старт #140: бежим в дождь и ветер 💪',
    n4_date:'📅 15 марта 2025', n4_title:'Зимний финал сезона — итоги и победители',

    /* CTA */
    cta_title:'Готов бежать с XBelka? 🐿️',
    cta_sub:'Бесплатно, дружелюбно и с орешками каждую субботу в Пушкино',
    cta_btn1:'Записаться на старт 🏃', cta_btn2:'Наш Telegram',

    /* FOOTER */
    foot_desc:'Бесплатные еженедельные старты на 5 км в парке Серебрянка, Пушкино. Каждую субботу в 09:00.',
    foot_routes:'Маршрут', foot_training:'Обучение', foot_community:'Сообщество',
    foot_copyright:'© 2025 XBelka · Пушкино, Московская область',
    foot_love:'Сделано с ❤️ и орешками 🌰',
  },

  en: {
    nav_about:'About', nav_location:'Route', nav_training:'Training',
    nav_bonus:'Nuts', nav_news:'News', nav_reg:'Sign Up',
    nav_cabinet:'My Cabinet', nav_admin:'Login',

    hero_eyebrow:'🌲 Every Saturday at 9:00 AM · Serebryanka Park, Pushkino',
    hero_title_1:'Run with', hero_title_2:'and earn', hero_title_3:'nuts!',
    hero_desc:'Free friendly 5K runs every Saturday in Serebryanka Park. Join our community and earn nuts for every step!',
    hero_btn1:'Sign up for a run 🏃', hero_btn2:'Explore the route',
    stat_runners:'runners', stat_events:'events', stat_finishes:'finishes', stat_nuts:'nuts awarded',

    strip_1:'total participants', strip_2:'weekly events held', strip_3:'total finishes',
    strip_4:'average time (min)',

    about_label:'About us',
    about_title:'We are XBelka 🐿️ A fun running community',
    about_desc1:'XBelka is a vibrant running community in the Moscow Region. Every Saturday we gather at Serebryanka Park in Pushkino and run 5 km along the scenic paths by the Serebryanka river.',
    about_desc2:'Our mascot is a cheerful squirrel with ear tufts who loves to play "tag". For every participation and activity you earn nuts — our community currency.',
    adv1_t:'Always free', adv1_d:'All runs are completely free. Register once and run every Saturday!',
    adv2_t:'Any pace welcome', adv2_d:'Run, jog, or walk — everyone is welcome and every step is celebrated.',
    adv3_t:'Nuts program 🌰', adv3_d:'Earn nuts for runs, tasks, and referrals. Exchange for branded XBelka prizes!',
    adv4_t:'Friendly community', adv4_d:'~30 regular participants, volunteers, group photos and chat support.',
    mf1_label:'Participants', mf1_val:'~30 people',
    mf2_label:'Every Saturday', mf2_val:'09:00 AM ⏰',

    loc_label:'Route', loc_title:'Serebryanka Park, Pushkino',
    loc_sub:'5 km on paved paths along the Serebryanka River. Start at the "Scarlet Sails" sculpture.',
    ls1_n:'835', ls1_l:'total participants',
    ls2_n:'142', ls2_l:'events held',
    ls3_n:'4184', ls3_l:'total finishes',
    ls4_n:'29:58', ls4_l:'average finish time',
    rd1_l:'Start address', rd1_v:'Dzerzhintsy district, 1, Pushkino',
    rd2_l:'Schedule', rd2_v:'Every Saturday, 09:00 AM',
    rd3_l:'Distance', rd3_v:'5 km · 2 laps around the park',
    rd4_l:'Surface', rd4_v:'Paved, flat course',
    rd5_l:'Start/Finish', rd5_v:'At the "Scarlet Sails" sculpture',
    rd6_l:'Getting there', rd6_v:'Bus 16K, 37, 48 · 20 min walk from Pushkino station',

    train_label:'Training', train_title:'Run smarter — learn with XBelka',
    train_sub:'Training content from experienced runners and coaches — from first steps to confident finishes',

    bonus_label:'Nuts program',
    bonus_title:'Collect 🌰 — win prizes!',
    bonus_sub:'Nuts are our community currency. Participate in runs, complete tasks, and exchange nuts for branded XBelka prizes',
    wallet_lbl:'your nuts',
    wallet_next:'to next level',
    rewards_title:'Redeem your nuts:',

    t1_title:'Run 5 km with us', t1_desc:'Join a Saturday run and cross the finish line. Show your QR code to a volunteer.',
    t2_title:'Share a photo', t2_desc:'Post a finish photo with #XBelka and tag @pushkinoserebryanka_5verst.',
    t3_title:'Volunteer', t3_desc:'Help at one of our events — assist with course marking, timing, or participant registration.',
    t4_title:'Refer a friend', t4_desc:'Invite a new participant. Nuts are awarded after their first finish.',
    t5_title:'Complete a training lesson', t5_desc:'Study any material from the Training section and pass a short quiz.',
    btn_do:'Complete', btn_done:'Done ✓',

    reg_label:'Registration', reg_title:'Sign up for the next run',
    reg_sub:'Free registration. After sign-up you will receive a QR code to participate.',
    lbl_name:'Full name', lbl_phone:'Phone or e-mail', lbl_date:'Run date',
    lbl_dist:'Distance', lbl_comment:'Comment (optional)', lbl_agree:'I accept the participation terms',
    btn_reg:'Sign up for free 🏃',
    reg_ok_t:'Done! You are signed up 🎉',
    reg_ok_d:'We will send a confirmation. See you Saturday at 9:00 AM at the Scarlet Sails sculpture in Serebryanka Park.',
    reg_ok_nuts:'+ 5 welcome nuts 🌰',

    news_label:'News',
    news_title:'XBelka community life',
    news_sub:'Race reports, event announcements and news from our running community',
    n1_date:'📅 April 5, 2025 · Serebryanka Park, Pushkino',
    n1_title:'Spring Run #142: record attendance!',
    n1_text:'This Saturday our 142nd event attracted 34 participants — a personal season record! Sunshine and great vibes. Fastest finish: 20:14. Join us every Saturday!',
    n2_date:'📅 March 29, 2025', n2_title:'New nuts in the loyalty program!',
    n3_date:'📅 March 22, 2025', n3_title:'Run #140: rain and wind — no problem 💪',
    n4_date:'📅 March 15, 2025', n4_title:'Winter season final — results and winners',

    cta_title:'Ready to run with XBelka? 🐿️',
    cta_sub:'Free, friendly and with nuts every Saturday in Pushkino',
    cta_btn1:'Sign up for a run 🏃', cta_btn2:'Our Telegram',

    foot_desc:'Free weekly 5K runs at Serebryanka Park, Pushkino. Every Saturday at 9:00 AM.',
    foot_routes:'Route', foot_training:'Training', foot_community:'Community',
    foot_copyright:'© 2025 XBelka · Pushkino, Moscow Oblast',
    foot_love:'Made with ❤️ and nuts 🌰',
  }
};

let currentLang = localStorage.getItem('xbelka_lang') || 'ru';

function t(key) {
  return LANG[currentLang][key] || LANG.ru[key] || key;
}

function applyLang() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const attr = el.getAttribute('data-i18n-attr');
    const val = t(key);
    if (attr) el.setAttribute(attr, val);
    else el.textContent = val;
  });
  // Update lang buttons
  document.querySelectorAll('.lang-btn, .mobile-lang button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
  document.documentElement.lang = currentLang;
}

function switchLang(lang) {
  currentLang = lang;
  localStorage.setItem('xbelka_lang', lang);
  applyLang();
}

// Training cards content per lang
const trainCards = {
  ru: [
    { icon:'📖', lvl:'lvl-b', lvlT:'Новичок', title:'Первые шаги: как начать бегать', body:'Правильная техника бега, выбор обуви, план тренировок на 8 недель для абсолютного новичка. Пробегаем первые 5 км!', meta:'⏱ 45 мин · 8 уроков', nuts:'+30 🌰' },
    { icon:'🫁', lvl:'lvl-m', lvlT:'Средний', title:'Дыхание и пульсовые зоны', body:'Как правильно дышать на бегу, что такое пульсовые зоны и как тренироваться эффективнее.', meta:'⏱ 30 мин · 5 уроков', nuts:'+25 🌰' },
    { icon:'🏔️', lvl:'lvl-a', lvlT:'Продвинутый', title:'Техника трейлового бега', body:'Бег по пересечённой местности, специальное оборудование, безопасность и лучшие трейлы Подмосковья.', meta:'⏱ 50 мин · 7 уроков', nuts:'+50 🌰' },
    { icon:'🧘', lvl:'lvl-b', lvlT:'Новичок', title:'Разминка и заминка', body:'10 минут до и после бега, которые защитят тебя от травм. Видео-упражнения для любого уровня.', meta:'⏱ 20 мин · 3 урока', nuts:'+15 🌰' },
    { icon:'🥗', lvl:'lvl-m', lvlT:'Средний', title:'Питание для бегунов', body:'Что есть до, во время и после пробежки. Гидратация, гели и восстановление после нагрузки.', meta:'⏱ 35 мин · 6 уроков', nuts:'+35 🌰' },
    { icon:'🏃', lvl:'lvl-a', lvlT:'Продвинутый', title:'Подготовка к полумарафону', body:'12-недельный план подготовки к 21 км. Темповые тренировки, длинные пробежки и восстановление.', meta:'⏱ 1.5 ч · 14 уроков', nuts:'+80 🌰' },
  ],
  en: [
    { icon:'📖', lvl:'lvl-b', lvlT:'Beginner', title:'First steps: how to start running', body:'Proper running form, shoe selection, 8-week training plan for absolute beginners. Run your first 5K!', meta:'⏱ 45 min · 8 lessons', nuts:'+30 🌰' },
    { icon:'🫁', lvl:'lvl-m', lvlT:'Intermediate', title:'Breathing and heart rate zones', body:'How to breathe while running, what heart rate zones are and how to train more effectively.', meta:'⏱ 30 min · 5 lessons', nuts:'+25 🌰' },
    { icon:'🏔️', lvl:'lvl-a', lvlT:'Advanced', title:'Trail running technique', body:'Off-road running, specialized gear, safety on the trails and the best routes in Moscow Oblast.', meta:'⏱ 50 min · 7 lessons', nuts:'+50 🌰' },
    { icon:'🧘', lvl:'lvl-b', lvlT:'Beginner', title:'Warm-up and cool-down', body:'10 minutes before and after your run that protect you from injuries. Video exercises for all levels.', meta:'⏱ 20 min · 3 lessons', nuts:'+15 🌰' },
    { icon:'🥗', lvl:'lvl-m', lvlT:'Intermediate', title:'Nutrition for runners', body:'What to eat before, during and after a run. Hydration, gels and post-run recovery.', meta:'⏱ 35 min · 6 lessons', nuts:'+35 🌰' },
    { icon:'🏃', lvl:'lvl-a', lvlT:'Advanced', title:'Half-marathon preparation', body:'12-week plan for 21 km. Tempo workouts, long runs and recovery strategies.', meta:'⏱ 1.5 h · 14 lessons', nuts:'+80 🌰' },
  ]
};

function renderTrainCards() {
  const grid = document.getElementById('trainGrid');
  if (!grid) return;
  grid.innerHTML = trainCards[currentLang].map((c, i) => `
    <div class="train-card reveal" style="transition-delay:${i * 80}ms">
      <div class="train-head">
        <div class="train-icon" style="background:${c.lvl==='lvl-b'?'var(--Gl)':c.lvl==='lvl-m'?'var(--Yb)':'var(--Pl)'}">${c.icon}</div>
        <span class="train-lvl ${c.lvl}">${c.lvlT}</span>
        <div class="train-title">${c.title}</div>
      </div>
      <div class="train-body">${c.body}</div>
      <div class="train-foot">
        <span class="train-meta">${c.meta}</span>
        <span class="train-nuts">${c.nuts}</span>
      </div>
    </div>`).join('');
  // re-observe new cards
  grid.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
}

// Re-render dynamic content on lang switch
const _switchLangOrig = switchLang;
window.switchLang = function(lang) {
  _switchLangOrig(lang);
  renderTrainCards();
};
