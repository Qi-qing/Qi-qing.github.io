/* ============================================
   项梓敖 · Ziao Xiang | Personal Website
   ============================================ */
(function () {
  'use strict';

  const root = document.documentElement;

  /* ---------- 主题切换 ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('site-theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  root.setAttribute('data-theme', savedTheme || (prefersLight ? 'light' : 'dark'));

  themeToggle.addEventListener('click', function () {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    withTransition(function () {
      root.setAttribute('data-theme', next);
      localStorage.setItem('site-theme', next);
      if (window.particleTheme) window.particleTheme(next);
    }, true);
  });

  /* ---------- 粒子背景 + 鼠标光晕 ---------- */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('particles');
  const cursorGlow = document.getElementById('cursorGlow');
  let mouseX = -1000, mouseY = -1000;

  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let width = 0, height = 0;
    let isDark = root.getAttribute('data-theme') !== 'light';
    let loopTick = 0;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // 连线是 O(n²)，把粒子数砍到 45 以内是流畅度关键
      const count = Math.min(Math.floor((width * height) / 26000), 45);
      particles = Array.from({ length: count }, function () {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.7,
          vy: (Math.random() - 0.5) * 0.7,
          r: Math.random() * 1.6 + 0.6
        };
      });
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    window.particleTheme = function (theme) { isDark = theme !== 'light'; };

    function drawParticles() {
      ctx.clearRect(0, 0, width, height);
      const linkColor = isDark ? '139, 92, 246' : '100, 80, 180';
      const dotColor = isDark ? '196, 181, 253' : '90, 70, 160';
      const linkDistSq = 110 * 110;
      const mouseDistSq = 130 * 130;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // 鼠标轻微排斥：先用平方距离过滤，避免每颗粒子开方
        const dx = p.x - mouseX, dy = p.y - mouseY;
        const dSq = dx * dx + dy * dy;
        if (dSq < mouseDistSq && dSq > 0) {
          const d = Math.sqrt(dSq);
          p.x += (dx / d) * 0.6;
          p.y += (dy / d) * 0.6;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + dotColor + ', 0.55)';
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const d = Math.sqrt(dSq);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = 'rgba(' + linkColor + ', ' + (0.18 * (1 - d / 110)) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }

    // 光晕用 rAF 合并高频 mousemove，避免每帧多次写内联样式
    let glowX = -1000, glowY = -1000, glowQueued = false;
    function flushGlow() {
      glowQueued = false;
      if (!cursorGlow) return;
      cursorGlow.style.transform = 'translate3d(' + (glowX - 210) + 'px, ' + (glowY - 210) + 'px, 0)';
      cursorGlow.style.opacity = glowX < -900 ? '0' : '1';
    }
    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      glowX = e.clientX;
      glowY = e.clientY;
      if (!glowQueued) { glowQueued = true; requestAnimationFrame(flushGlow); }
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      mouseX = -1000; mouseY = -1000;
      glowX = -1000; glowY = -1000;
      if (!glowQueued) { glowQueued = true; requestAnimationFrame(flushGlow); }
    });

    (function loop() {
      // 页面不可见 / 彩蛋播放时暂停背景绘制；背景固定 30fps 即可
      if (!document.hidden && !document.body.classList.contains('collapse-mode') && loopTick++ % 2 === 0) {
        drawParticles();
      }
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- 中英双语 ---------- */
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  let currentLang = localStorage.getItem('site-lang') || 'zh';

  const typedWords = {
    zh: ['人工智能学习者', '大一新生', 'Web 开发者', '好奇探索者'],
    en: ['AI Enthusiast', 'CS Freshman', 'Web Developer', 'Lifelong Learner']
  };

  const pageTitles = {
    zh: '项梓敖 · Ziao Xiang | 个人网站',
    en: 'Ziao Xiang · 项梓敖 | Personal Website'
  };

  const pageDescriptions = {
    zh: '项梓敖 Ziao Xiang — CUHK-SZ 人工智能学院大一新生。探索我的项目、技能与成长记录。',
    en: 'Ziao Xiang — Freshman at the School of AI, CUHK-SZ. Explore my projects, skills, and journey.'
  };

  const sectionRailLabels = {
    zh: ['首页', '关于', '技能', '项目', '经历', '联系'],
    en: ['Home', 'About', 'Skills', 'Projects', 'Journey', 'Contact']
  };

  const metaDescription = document.querySelector('meta[name="description"]');

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    document.querySelectorAll('[data-zh]').forEach(function (el) {
      const value = el.getAttribute('data-' + currentLang);
      if (value !== null) el.textContent = value;
    });
    root.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    langLabel.textContent = currentLang === 'zh' ? 'EN' : '中';
    langToggle.setAttribute('aria-label', currentLang === 'zh' ? 'Switch to English' : '切换到中文');
    document.title = pageTitles[currentLang];
    if (metaDescription) metaDescription.setAttribute('content', pageDescriptions[currentLang]);
    document.querySelectorAll('.rail-dot').forEach(function (dot, i) {
      dot.setAttribute('data-label', (currentLang === 'zh' ? sectionRailLabels.zh : sectionRailLabels.en)[i]);
    });
    const activeDot = document.querySelector('.rail-dot.active');
    if (activeDot && nowViewingText) {
      const idx = Array.from(document.querySelectorAll('.rail-dot')).indexOf(activeDot);
      nowViewingText.textContent = (currentLang === 'zh' ? sectionRailLabels.zh : sectionRailLabels.en)[idx];
    }
    localStorage.setItem('site-lang', currentLang);
    resetTyped();
  }

  langToggle.addEventListener('click', function () {
    withTransition(function () {
      applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
    });
  });

  /* ---------- 打字机效果 ---------- */
  const typedEl = document.getElementById('typed');
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let typeTimer = null;

  function resetTyped() {
    if (typeTimer) clearTimeout(typeTimer);
    wordIndex = 0;
    charIndex = 0;
    deleting = false;
    if (typedEl) typedEl.textContent = '';
    typeTimer = setTimeout(typeTick, 300);
  }

  function typeTick() {
    if (!typedEl) return;
    const words = typedWords[currentLang];
    const current = words[wordIndex];
    if (deleting) {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    } else {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        typeTimer = setTimeout(typeTick, 1800);
        return;
      }
    }
    typeTimer = setTimeout(typeTick, deleting ? 60 : 110);
  }

  /* ---------- 移动端菜单 ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const allNavLinks = Array.from(document.querySelectorAll('.nav-link'));

  menuToggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  allNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 滚动进度条 & 导航栏状态 ---------- */
  const navbar = document.getElementById('navbar');
  const progress = document.getElementById('scrollProgress');

  const heroContent = document.querySelector('.hero-content');
  const heroVisual = document.querySelector('.hero-visual');

  const backToTop = document.getElementById('backToTop');
  const nowViewing = document.getElementById('nowViewing');

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (docHeight > 0 ? (scrollTop / docHeight) * 100 : 0) + '%';
    navbar.classList.toggle('scrolled', scrollTop > 20);
    if (backToTop) backToTop.classList.toggle('show', scrollTop > 400);
    if (nowViewing) nowViewing.classList.toggle('show', scrollTop > 300);
    if (!reduceMotion && scrollTop < window.innerHeight * 1.2) {
      if (heroContent) heroContent.style.transform = 'translateY(' + (scrollTop * 0.12) + 'px)';
      if (heroVisual) heroVisual.style.transform = 'translateY(' + (scrollTop * 0.28) + 'px)';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 当前导航高亮 + 章节导航 + 章节提示 ---------- */
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const railDots = Array.from(document.querySelectorAll('.rail-dot'));
  const nowViewingText = document.getElementById('nowViewingText');
  const nowViewingIndex = document.getElementById('nowViewingIndex');
  const sectionLabelMap = {
    zh: ['首页', '关于', '技能', '项目', '经历', '联系'],
    en: ['Home', 'About', 'Skills', 'Projects', 'Journey', 'Contact']
  };

  function setActiveSection(id) {
    allNavLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + id);
    });
    railDots.forEach(function (dot) {
      dot.classList.toggle('active', dot.getAttribute('href') === '#' + id);
    });
    const idx = sections.findIndex(function (s) { return s.id === id; });
    if (idx >= 0) {
      if (nowViewingText) nowViewingText.textContent = sectionLabelMap[currentLang][idx];
      if (nowViewingIndex) nowViewingIndex.textContent = String(idx + 1).padStart(2, '0') + ' / 06';
    }
  }

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  railDots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      const id = dot.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        flashSection(target);
      }
    });
  });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      flashSection(document.getElementById('home'));
    });
  }

  /* ---------- 滚动进入动画 ---------- */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealElements.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealElements.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- 数字滚动动画 ---------- */
  const stats = Array.from(document.querySelectorAll('.stat strong[data-count]'));
  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1400;
    const start = performance.now();
    function frame(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if ('IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    stats.forEach(function (el) { countObserver.observe(el); });
  }

  /* ---------- 卡片 3D 倾斜 + 光泽跟随（rAF 即时响应） ---------- */
  if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.project-card').forEach(function (card) {
      let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
      let frame = null, active = false;

      function render() {
        // 彩蛋播放时让出主线程，避免 rAF 写 transform 和掉落动画抢帧
        if (document.body.classList.contains('collapse-mode')) { frame = null; return; }
        currentX += (targetX - currentX) * 0.28;
        currentY += (targetY - currentY) * 0.28;
        card.style.transform = 'perspective(1000px) rotateX(' + currentX.toFixed(2) + 'deg) rotateY(' + currentY.toFixed(2) + 'deg) translateY(-4px)';
        if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01) {
          frame = requestAnimationFrame(render);
        } else {
          frame = null;
          if (!active) card.style.transform = '';
        }
      }
      function tick() { if (!frame) frame = requestAnimationFrame(render); }

      card.addEventListener('mouseenter', function () { card.classList.add('tilting'); active = true; }, { passive: true });
      card.addEventListener('mousemove', function (e) {
        if (!active) return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        targetX = (0.5 - py) * 8;
        targetY = (px - 0.5) * 10;
        card.style.setProperty('--mx', (px * 100) + '%');
        card.style.setProperty('--my', (py * 100) + '%');
        tick();
      }, { passive: true });
      card.addEventListener('mouseleave', function () {
        active = false;
        card.classList.remove('tilting');
        targetX = 0; targetY = 0;
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '50%');
        tick();
      });
    });
  }

  /* ---------- 首次交互引导 ---------- */
  const guideCard = document.getElementById('guideCard');
  const guideClose = document.getElementById('guideClose');
  const guideOk = document.getElementById('guideOk');
  const guideReplay = document.getElementById('guideReplay');
  const GUIDE_KEY = 'site-guide-seen';

  function showGuide() { if (guideCard) guideCard.classList.add('show'); }
  function hideGuide(markSeen) {
    if (guideCard) guideCard.classList.remove('show');
    if (markSeen) localStorage.setItem(GUIDE_KEY, '1');
  }
  if (guideCard && localStorage.getItem(GUIDE_KEY) !== '1') {
    setTimeout(showGuide, 1900);
  }
  if (guideOk) guideOk.addEventListener('click', function () { hideGuide(true); });
  if (guideClose) guideClose.addEventListener('click', function () { hideGuide(true); });
  if (guideReplay) guideReplay.addEventListener('click', showGuide);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && guideCard && guideCard.classList.contains('show')) hideGuide(true);
  });

  /* ---------- 入场幕布收尾 ---------- */
  const pageIntro = document.getElementById('pageIntro');
  if (pageIntro) {
    window.addEventListener('load', function () {
      setTimeout(function () { pageIntro.classList.add('done'); }, 1500);
    });
    setTimeout(function () { pageIntro.classList.add('done'); }, 2600);
  }

  /* ---------- 章节跳转扫光 ---------- */
  function flashSection(target) {
    if (!target || reduceMotion) return;
    target.classList.remove('section-flash');
    void target.offsetWidth;
    target.classList.add('section-flash');
    setTimeout(function () { target.classList.remove('section-flash'); }, 900);
  }
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () {
      const id = link.getAttribute('href').slice(1);
      flashSection(document.getElementById(id));
    });
  });

  /* ---------- 主题 / 语言切换转场（View Transitions） ---------- */
  function withTransition(mutator, theme) {
    if (!document.startViewTransition || reduceMotion) { mutator(); return; }
    if (theme) root.classList.add('theme-switching');
    const transition = document.startViewTransition(function () { mutator(); });
    if (theme) {
      transition.finished.finally(function () { root.classList.remove('theme-switching'); });
    }
  }

  /* ---------- 彩蛋：2 秒内连点 3 次非交互处 → 卡片掉落、撞底回弹一次后掉出 ---------- */
  const collapseCards = Array.from(document.querySelectorAll(
    '.project-card, .skill-category, .info-card, .stat, .timeline-item, .code-card, .contact-card'
  ));
  collapseCards.forEach(function (el, i) {
    el.style.setProperty('--collapse-i', String(i));
    el.style.setProperty('--fall-x', ((i % 3) - 1) * 26 + 'px');
    el.style.setProperty('--fall-r', ((i % 2) ? 1 : -1) * (8 + (i % 4) * 4) + 'deg');
  });
  function measureHitY() {
    // 先集中读、再集中写，避免逐个元素 getBoundingClientRect 造成布局抖动
    const hits = collapseCards.map(function (el) {
      const section = el.closest('section') || el.parentElement;
      if (!section) return null;
      const sectionRect = section.getBoundingClientRect();
      const cardRect = el.getBoundingClientRect();
      // 撞击面 = 该卡片所在 section 的底缘
      return { el: el, y: Math.max(40, Math.round(sectionRect.bottom - cardRect.bottom - 4)) };
    });
    hits.forEach(function (hit) {
      if (hit) hit.el.style.setProperty('--hit-y', hit.y + 'px');
    });
  }

  let clickBurst = [];
  let collapseBusy = false;
  function isInteractive(el) {
    return !!(el.closest && el.closest(
      'a, button, input, textarea, select, label, [role="button"], [contenteditable="true"], .guide-card, .section-rail, .navbar, .now-viewing, .back-to-top'
    ));
  }
  function triggerCollapse() {
    if (collapseBusy || reduceMotion) return;
    collapseBusy = true;
    measureHitY();
    document.body.classList.add('collapse-mode');
    setTimeout(function () {
      document.body.classList.remove('collapse-mode');
      document.body.classList.add('collapse-recover');
      setTimeout(function () {
        document.body.classList.remove('collapse-recover');
        collapseBusy = false;
      }, 700);
    }, 1300);
  }
  document.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || collapseBusy || isInteractive(e.target)) return;
    const now = performance.now();
    clickBurst = clickBurst.filter(function (t) { return now - t < 2000; });
    clickBurst.push(now);
    if (clickBurst.length >= 3) { clickBurst = []; triggerCollapse(); }
  });

  /* ---------- 按钮点击涟漪 ---------- */
  document.querySelectorAll('.btn, .icon-btn, .lang-toggle, .back-top').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      ripple.className = 'ripple';
      btn.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 650);
    });
  });

  /* ---------- 年份 ---------- */
  const yearEl = document.getElementById('year');
  const footerText = document.querySelector('.footer p');
  // 页脚整句由 i18n 管理，这里单独更新年份节点
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  if (footerText) {
    footerText.setAttribute('data-zh', '© ' + new Date().getFullYear() + ' 项梓敖. 用热爱与代码构建.');
    footerText.setAttribute('data-en', '© ' + new Date().getFullYear() + ' Ziao Xiang. Built with passion and code.');
  }

  /* ---------- 初始化 ---------- */
  applyLanguage(currentLang);
})();
