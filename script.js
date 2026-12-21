/* ==========================================================================
   DRES — PORTFOLIO MOTION & INTERACTION ENGINE
   GPU-friendly 60 FPS transforms, zero external dependencies.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. PROJECT CASE DATA (7 реальных продуктов, без сырых имён папок)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'smart-home',
      index: '01 / КЕЙС',
      tag: 'iOS / Native App',
      title: 'Smart Home iOS App',
      lead:
        'Нативное приложение и локальный сервер для управления умным домом с предельно чистым тёмным интерфейсом. Объединяет несколько экосистем в одном экране с мгновенным откликом.',
      meta: [
        { label: 'Платформа', value: 'iOS (Sideload) + Mac' },
        { label: 'Тип', value: 'Native App & Server' },
        { label: 'Роль', value: 'Архитектура, UI/UX, Swift' },
        { label: 'Фокус', value: 'Контраст и скорость' }
      ],
      features: [
        'Единая панель управления устройствами и сценариями без переключения между тремя приложениями.',
        'Нативные интеграции со Sber Home, Яндекс Дом и локальным сервером Home Assistant.',
        'Тёмная монохромная дизайн-система, оптимизированная для вечернего использования и OLED-экранов.',
        'Сборка собственного .ipa пакета и установка через Sideload.'
      ],
      stack: ['Swift', 'SwiftUI', 'Python Server', 'Sber Home', 'Яндекс Дом', 'Home Assistant', 'Sideload']
    },
    {
      id: 'city-builder',
      index: '02 / КЕЙС',
      tag: '3D Game / Mobile',
      title: 'Low-Poly 3D City Builder',
      lead:
        'Мобильная инди-игра в лаконичной low-poly эстетике с живым симулированным миром. Поселение развивается в реальном времени: жители добывают и переносят ресурсы, сменяются день и ночь, а каждое здание влияет на экономику.',
      meta: [
        { label: 'Платформа', value: 'iOS / Android' },
        { label: 'Жанр', value: 'City Builder / Strategy' },
        { label: 'Роль', value: 'Геймдизайн, 3D, код' },
        { label: 'Фокус', value: 'Живой мир при 60 FPS' }
      ],
      features: [
        'Автономное поведение жителей: поиск ресурсов, транспортировка на склады и реакция на новые постройки.',
        'Динамический цикл дня и ночи с плавной сменой освещения и атмосферы.',
        'Строительная сетка, цепочки производства и балансировка ресурсов с удобным сенсорным управлением.',
        'Оптимизированная low-poly геометрия для стабильного фреймрейта на смартфонах.'
      ],
      stack: ['Godot', 'GDScript', 'Low-Poly 3D', 'AI Agents', 'Day/Night Cycle', 'Mobile Optimization']
    },
    {
      id: 'synth-studio',
      index: '03 / КЕЙС',
      tag: 'AI Studio / PWA',
      title: 'Synth AI Studio',
      lead:
        'Мобильная AI-студия в формате PWA с единым тёмным интерфейсом для чата, живого голосового общения и генерации изображений. Работает через serverless API на Vercel с поддержкой нескольких провайдеров и push-уведомлений.',
      meta: [
        { label: 'Формат', value: 'Mobile-first PWA' },
        { label: 'Фронтенд', value: 'React / TypeScript / Vite' },
        { label: 'Модели', value: 'DeepSeek, Qwen, Gemini+' },
        { label: 'Бэкенд', value: 'Vercel Serverless API' }
      ],
      features: [
        'Мультимодельный чат с поддержкой Markdown, кода и анализа изображений (Polza AI и Google Gemini).',
        'Живой голосовой режим Google Gemini Live поверх WebSocket audio с эфемерными токенами.',
        'Генерация изображений (Gemini Nano Banana 3, GPT-5.4 Image 2) с выбором пропорций, стилей и встроенной библиотекой.',
        'Изолированная авторизация, локальное хранение истории и Web Push уведомления.'
      ],
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'PWA', 'Gemini Live', 'Polza AI', 'Vercel API', 'Web Push']
    },
    {
      id: 'metraix-builder',
      index: '04 / КЕЙС',
      tag: 'Telegram Mini App',
      title: 'Metraix Bot Builder',
      lead:
        'Платформа для создания и управления Telegram-ботами через связку manager bot и Mini App. Объединяет генерацию спецификаций через ИИ, приём платежей и безопасное хранение токенов.',
      meta: [
        { label: 'Тип', value: 'SaaS / Telegram Mini App' },
        { label: 'Платежи', value: 'Telegram Stars / Coinso' },
        { label: 'Роль', value: 'Full-Stack, Security, AI' },
        { label: 'Безопасность', value: 'AES-256 Token Keyring' }
      ],
      features: [
        'Next.js Mini App интерфейс для управления дочерними ботами, тарифами и генерацией спецификаций через OpenRouter.',
        'Python manager bot обрабатывает Telegram updates, биллинг и жизненный цикл дочерних ботов.',
        'Ротация и шифрование токенов ботов через AES-256 keyring с безопасным dry-run/rollback мигратором.',
        'Хранение данных в SQLite локально и синхронизация с Supabase / PostgreSQL через Prisma.'
      ],
      stack: ['Next.js', 'Python', 'TypeScript', 'Supabase', 'Prisma', 'OpenRouter', 'Telegram Stars']
    },
    {
      id: 'telemetrix-saas',
      index: '05 / КЕЙС',
      tag: 'SaaS / Full-Stack',
      title: 'Telemetrix Analytics',
      lead:
        'Full-stack SaaS-сервис для аналитики Telegram-каналов. Позволяет отслеживать рост аудитории, охваты, вовлечённость и управлять подписками в чистом веб-интерфейсе.',
      meta: [
        { label: 'Тип', value: 'Full-Stack SaaS' },
        { label: 'Фронтенд', value: 'Next.js / TypeScript' },
        { label: 'Бэкенд', value: 'Express + PostgreSQL' },
        { label: 'Инфраструктура', value: 'Prisma + Docker' }
      ],
      features: [
        'Полноценная клиент-серверная архитектура: Next.js интерфейс, REST API на Express и реляционная БД PostgreSQL.',
        'Тарифные планы, мультиязычность (локальные словари) и интеграция с внешними CRM-потоками.',
        'Автоматизированные smoke-тесты, строгая проверка типов и сборка для деплоя в Docker.'
      ],
      stack: ['Next.js', 'Express', 'PostgreSQL', 'Prisma', 'TypeScript', 'Docker']
    },
    {
      id: 'ai-hub',
      index: '06 / КЕЙС',
      tag: 'AI / Multi-Model',
      title: 'AI Hub Multi-Model Platform',
      lead:
        'Мультимодельная AI-платформа и Telegram-бот с доступом к 10+ языковым моделям и генерации изображений в одном окне. Поддерживает гибридную маршрутизацию через OpenRouter и прямые API.',
      meta: [
        { label: 'Модели', value: 'GPT, Claude, Gemini, DeepSeek+' },
        { label: 'Медиа', value: 'DALL-E 3 / SDXL' },
        { label: 'БД', value: 'SQLAlchemy Async + Alembic' },
        { label: 'Контекст', value: 'До 128K токенов' }
      ],
      features: [
        'Переключение моделей прямо внутри диалога и сравнение ответов нескольких нейросетей на один запрос.',
        'Синхронизация каталога OpenRouter с фильтрацией по цене, скорости, контексту и провайдеру.',
        'Генерация изображений (DALL-E 3, Stable Diffusion XL) и обработка документов PDF.',
        'Полная SaaS-логика: подписки, платежи, промокоды, реферальная система и статистика использования.'
      ],
      stack: ['Python', 'OpenRouter', 'SQLAlchemy', 'Alembic', 'DALL-E 3', 'SDXL', 'Async IO']
    },
    {
      id: 'lifebox-pwa',
      index: '07 / КЕЙС',
      tag: 'AI Organizer / PWA',
      title: 'Lifebox',
      lead:
        'Личный органайзер с нулевым трением в формате PWA: задачи, встречи, питание, идеи и заметки добавляются через одну строку ввода или голосом. Встроенный ИИ сам раскладывает записи по категориям, считает КБЖУ по фото и отвечает на вопросы по личной истории.',
      meta: [
        { label: 'Формат', value: 'Local-First PWA' },
        { label: 'Стек', value: 'Vanilla JS / CSS / HTML' },
        { label: 'Голос', value: 'Gemini Live WebSocket' },
        { label: 'Провайдеры', value: 'Gemini / OpenAI / Claude' }
      ],
      features: [
        'Умный парсинг текста в структурированные сущности (task, event, food, idea, note) с локальным фолбэком без интернета.',
        'Оценка еды по фото: сжатие изображений на клиенте, расчёт веса порции, калорий и БЖУ прямо в ленту дня.',
        'Двунаправленный голосовой режим Gemini Live (16/24 kHz PCM) с function calling для добавления и поиска записей в реальном времени.',
        'Режим вопросов «?» по сохранённым записям, фильтрация по категориям и гибкое подключение API-ключа или собственного прокси.'
      ],
      stack: ['Vanilla JS', 'PWA', 'Service Worker', 'Gemini Live', 'Function Calling', 'Vision / КБЖУ', 'Local-First']
    }
  ];

  /* ------------------------------------------------------------------------
     2. HERO ENTRANCE REVEAL
     ------------------------------------------------------------------------ */
  const triggerHeroReveal = () => {
    document.body.classList.add('is-loaded');
  };

  if (document.readyState === 'complete') {
    requestAnimationFrame(triggerHeroReveal);
  } else {
    window.addEventListener('load', () => requestAnimationFrame(triggerHeroReveal), { once: true });
    setTimeout(triggerHeroReveal, 250);
  }

  /* ------------------------------------------------------------------------
     3. LIVE CLOCK (MOSCOW / UTC+3)
     ------------------------------------------------------------------------ */
  const timeEl = document.getElementById('liveTime');
  if (timeEl) {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat('ru-RU', {
          timeZone: 'Europe/Moscow',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(new Date());
        timeEl.textContent = formatted;
      } catch {
        const now = new Date();
        timeEl.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      }
    };
    updateTime();
    setInterval(updateTime, 15000);
  }

  /* ------------------------------------------------------------------------
     4. SCROLL REVEAL (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     5. PROJECT CATEGORY FILTER
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const projectsGrid = document.getElementById('projectsGrid');
  const cards = Array.from(document.querySelectorAll('.project-card'));
  const countEl = document.getElementById('projectsCount');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      if (projectsGrid) {
        projectsGrid.setAttribute('data-active-filter', filter);
      }

      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      let visibleCount = 0;
      cards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) {
          visibleCount++;
          card.classList.add('is-visible');
        }
      });

      if (countEl) {
        countEl.textContent = String(visibleCount).padStart(2, '0');
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. SCROLL PROGRESS BAR
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('scrollProgress');
  let scrollTicking = false;

  const updateProgress = () => {
    if (!progressBar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    scrollTicking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateProgress);
      }
    },
    { passive: true }
  );
  updateProgress();

  /* ------------------------------------------------------------------------
     7. CUSTOM CURSOR + KINETIC HERO PARALLAX (60 FPS RAF LERP)
     ------------------------------------------------------------------------ */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]'));
  const magneticItems = Array.from(document.querySelectorAll('.magnetic'));

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let normX = 0;
  let normY = 0;
  let curNormX = 0;
  let curNormY = 0;
  let cursorActivated = false;

  if (isFinePointer && !prefersReducedMotion) {
    document.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        normX = (mouseX / window.innerWidth - 0.5) * 2;
        normY = (mouseY / window.innerHeight - 0.5) * 2;

        if (!cursorActivated) {
          cursorActivated = true;
          ringX = mouseX;
          ringY = mouseY;
          document.body.classList.add('has-custom-cursor');
        }
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      document.body.classList.remove('has-custom-cursor');
      cursorActivated = false;
    });

    const interactiveTargets = document.querySelectorAll('[data-cursor]');
    interactiveTargets.forEach((el) => {
      const mode = el.getAttribute('data-cursor');
      el.addEventListener('mouseenter', () => {
        document.body.classList.toggle('cursor-view', mode === 'view');
        document.body.classList.toggle('cursor-hover', mode !== 'view');
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover', 'cursor-view');
      });
    });

    magneticItems.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });

    const animateFrame = () => {
      if (cursorDot && cursorRing && cursorActivated) {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        cursorRing.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      }

      curNormX += (normX - curNormX) * 0.06;
      curNormY += (normY - curNormY) * 0.06;

      for (let i = 0; i < parallaxItems.length; i++) {
        const item = parallaxItems[i];
        const depth = parseFloat(item.getAttribute('data-parallax') || '0');
        const tx = curNormX * depth * 400;
        const ty = curNormY * depth * 200;
        item.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      }

      requestAnimationFrame(animateFrame);
    };

    requestAnimationFrame(animateFrame);
  }

  /* ------------------------------------------------------------------------
     8. PROJECT CARDS: MONOCHROME POINTER GLOW
     ------------------------------------------------------------------------ */
  cards.forEach((card) => {
    card.addEventListener(
      'mousemove',
      (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      },
      { passive: true }
    );
  });

  /* ------------------------------------------------------------------------
     9. PROJECT DETAIL DRAWER / MODAL
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById('projectDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const closeBtn = document.getElementById('drawerClose');
  const prevBtn = document.getElementById('drawerPrev');
  const nextBtn = document.getElementById('drawerNext');

  const drawerIndex = document.getElementById('drawerIndex');
  const drawerTag = document.getElementById('drawerTag');
  const drawerTitle = document.getElementById('drawerTitle');
  const drawerLead = document.getElementById('drawerLead');
  const drawerMeta = document.getElementById('drawerMeta');
  const drawerFeatures = document.getElementById('drawerFeatures');
  const drawerStack = document.getElementById('drawerStack');

  let activeProjectIndex = 0;

  const renderProject = (idx) => {
    const project = PROJECTS[idx];
    if (!project) return;
    activeProjectIndex = idx;

    drawerIndex.textContent = project.index;
    drawerTag.textContent = project.tag;
    drawerTitle.textContent = project.title;
    drawerLead.textContent = project.lead;

    drawerMeta.innerHTML = project.meta
      .map(
        (m) => `
        <div class="drawer-meta-cell">
          <span class="drawer-meta-cell__label">${m.label}</span>
          <span class="drawer-meta-cell__value">${m.value}</span>
        </div>`
      )
      .join('');

    drawerFeatures.innerHTML = project.features.map((f) => `<li>${f}</li>`).join('');
    drawerStack.innerHTML = project.stack.map((s) => `<span class="pill">${s}</span>`).join('');
  };

  const openDrawer = (projectId) => {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    renderProject(idx);

    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    closeBtn.focus({ preventScroll: true });
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
  };

  cards.forEach((card) => {
    const id = card.getAttribute('data-project');
    card.addEventListener('click', () => openDrawer(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDrawer(id);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      renderProject((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      renderProject((activeProjectIndex + 1) % PROJECTS.length);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      closeDrawer();
    } else if (e.key === 'ArrowRight') {
      renderProject((activeProjectIndex + 1) % PROJECTS.length);
    } else if (e.key === 'ArrowLeft') {
      renderProject((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
    }
  });

  /* ------------------------------------------------------------------------
     10. [OPTIONAL] HERO MINIMALIST MOTION BACKGROUND (CANVAS 2D)
     Удалить этот блок + <canvas id="heroMotionCanvas"> + .hero-motion-canvas,
     если анимация не понадобится.
     ------------------------------------------------------------------------ */
  const heroCanvas = document.getElementById('heroMotionCanvas');
  const heroSection = document.querySelector('.hero');

  if (heroCanvas && heroSection && !prefersReducedMotion) {
    const ctx = heroCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isHeroVisible = true;
    let rafId = null;

    // Smooth pointer state inside hero
    const pointer = {
      x: 0.62,
      y: 0.46,
      tx: 0.62,
      ty: 0.46,
      active: false
    };

    const resizeCanvas = () => {
      const rect = heroCanvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      heroCanvas.width = Math.floor(width * dpr);
      heroCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    heroSection.addEventListener(
      'mousemove',
      (e) => {
        const rect = heroCanvas.getBoundingClientRect();
        pointer.tx = (e.clientX - rect.left) / width;
        pointer.ty = (e.clientY - rect.top) / height;
        pointer.active = true;
      },
      { passive: true }
    );

    heroSection.addEventListener('mouseleave', () => {
      pointer.active = false;
      pointer.tx = 0.62;
      pointer.ty = 0.46;
    });

    if ('IntersectionObserver' in window) {
      const visObserver = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0].isIntersecting;
          if (isHeroVisible && !rafId) {
            rafId = requestAnimationFrame(draw);
          }
        },
        { threshold: 0 }
      );
      visObserver.observe(heroSection);
    }

    const startTime = performance.now();

    const draw = (now) => {
      if (!isHeroVisible) {
        rafId = null;
        return;
      }

      const t = (now - startTime) * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;

      const px = pointer.x * width;
      const py = pointer.y * height;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle architectural radial glow following pointer
      const grad = ctx.createRadialGradient(px, py, 0, px, py, Math.max(width, height) * 0.42);
      grad.addColorStop(0, 'rgba(250, 250, 250, 0.048)');
      grad.addColorStop(0.5, 'rgba(250, 250, 250, 0.014)');
      grad.addColorStop(1, 'rgba(10, 10, 10, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // 2. Kinetic monochrome orbital rings & hairline arcs behind DRES
      const cx = width * 0.56 + (pointer.x - 0.5) * 44;
      const cy = height * 0.45 + (pointer.y - 0.5) * 26;
      const baseR = Math.min(width, height) * 0.28;

      ctx.save();
      ctx.translate(cx, cy);

      // Outer slow dashed ring
      ctx.save();
      ctx.rotate(t * 0.06);
      ctx.beginPath();
      ctx.setLineDash([4, 14]);
      ctx.arc(0, 0, baseR * 1.48, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(250, 250, 250, 0.075)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Mid hairline arc 1
      ctx.save();
      ctx.rotate(-t * 0.11);
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 1.12, -0.5, 2.2);
      ctx.strokeStyle = 'rgba(250, 250, 250, 0.13)';
      ctx.lineWidth = 1;
      ctx.stroke();
      // Orbiting dot on arc 1
      ctx.beginPath();
      ctx.arc(Math.cos(2.2) * baseR * 1.12, Math.sin(2.2) * baseR * 1.12, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(250, 250, 250, 0.55)';
      ctx.fill();
      ctx.restore();

      // Inner crisp breathing ring
      const pulse = 1 + Math.sin(t * 0.9) * 0.04;
      ctx.save();
      ctx.rotate(t * 0.18);
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.72 * pulse, 0.4, 4.1);
      ctx.strokeStyle = 'rgba(250, 250, 250, 0.095)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      // Small orbiting marker
      const a = 0.4;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * baseR * 0.72 * pulse, Math.sin(a) * baseR * 0.72 * pulse, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(250, 250, 250, 0.42)';
      ctx.fill();
      ctx.restore();

      // Subtle rotated hairline cross
      ctx.save();
      ctx.rotate(t * 0.03);
      ctx.strokeStyle = 'rgba(250, 250, 250, 0.045)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-baseR * 1.9, 0);
      ctx.lineTo(baseR * 1.9, 0);
      ctx.moveTo(0, -baseR * 1.9);
      ctx.lineTo(0, baseR * 1.9);
      ctx.stroke();
      ctx.restore();

      ctx.restore();

      // 3. Minimalist Swiss dot-wave field reacting gently to cursor
      const spacing = width < 640 ? 48 : 56;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) * 0.5;
      const offsetY = (height - (rows - 1) * spacing) * 0.5;
      const influenceR = 175;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing;
          const by = offsetY + r * spacing;

          // Gentle ambient wave
          const wave = Math.sin(bx * 0.008 + by * 0.006 + t * 0.85) * 0.5 + 0.5;

          const dx = bx - px;
          const dy = by - py;
          const dist = Math.hypot(dx, dy);

          let x = bx;
          let y = by;
          let alpha = 0.055 + wave * 0.075;
          let size = 1.0 + wave * 0.35;

          if (dist < influenceR && dist > 0.001) {
            const falloff = 1 - dist / influenceR;
            const eased = falloff * falloff;
            // Subtle magnetic push away from pointer
            x += (dx / dist) * eased * 14;
            y += (dy / dist) * eased * 14;
            alpha = Math.min(0.72, alpha + eased * 0.52);
            size += eased * 1.35;
          }

          ctx.fillStyle = `rgba(250, 250, 250, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Slow vertical hairline scan passing across the hero
      const scanX = ((t * 58) % (width + 240)) - 120;
      const scanGrad = ctx.createLinearGradient(scanX - 90, 0, scanX + 20, 0);
      scanGrad.addColorStop(0, 'rgba(250, 250, 250, 0)');
      scanGrad.addColorStop(0.85, 'rgba(250, 250, 250, 0.025)');
      scanGrad.addColorStop(1, 'rgba(250, 250, 250, 0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(scanX - 90, 0, 110, height);

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
  }
})();
