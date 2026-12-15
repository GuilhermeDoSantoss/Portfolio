/* ==========================================================================
   GUILHERME DOS SANTOS — PORTFOLIO
   JavaScript puro, sem dependências. Cada função init* cuida de uma única
   responsabilidade e é tolerante à ausência dos elementos que utiliza.

   Princípios de performance:
   - um único listener de scroll, despachado via requestAnimationFrame;
   - animações apenas com transform/opacity;
   - efeitos de cursor só em dispositivos com ponteiro fino;
   - canvas pausado fora da tela e com a aba em segundo plano;
   - modo "lite" para hardware limitado e respeito a prefers-reduced-motion.
   ========================================================================== */
(() => {
  'use strict';

  // ---------- ambiente ----------
  const root = document.documentElement;
  const $  = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer   = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  // hardware bem limitado: menos partículas e sem efeitos contínuos de cursor
  const lowPower      = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2;
  const allowPointerFx = finePointer && !reducedMotion;

  if (lowPower) root.classList.add('is-lite');

  // Tarefas executadas a cada frame em que houve rolagem (ver initScrollLoop).
  const scrollTasks = [];

  // ---------- preloader ----------
  // Sai no carregamento real da página; o teto evita espera por recursos lentos.
  function initPreloader() {
    const MAX_WAIT_MS = 1500;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      root.classList.add('is-loaded');
      const preloader = $('#preloader');
      if (preloader) setTimeout(() => preloader.remove(), 700);
    };
    if (document.readyState === 'complete') finish();
    else {
      window.addEventListener('load', finish, { once: true });
      setTimeout(finish, MAX_WAIT_MS);
    }
  }

  // ---------- divisão de texto ----------
  // Envolve cada palavra em spans animáveis, preservando <em>, <br> etc.
  function splitWords(element) {
    let index = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const fragment = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { fragment.append(' '); return; }
            const outer = document.createElement('span');
            const inner = document.createElement('span');
            outer.className = 'word';
            inner.className = 'word__in';
            inner.style.setProperty('--i', index++);
            inner.textContent = part;
            outer.append(inner);
            fragment.append(outer);
          });
          child.replaceWith(fragment);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          walk(child);
        }
      });
    };
    walk(element);
    element.classList.add('is-split');
  }

  function splitChars(element) {
    const text = element.textContent;
    element.textContent = '';
    Array.from(text).forEach((char, i) => {
      const span = document.createElement('span');
      span.className = 'char';
      span.style.setProperty('--i', i);
      span.textContent = char;
      element.append(span);
    });
    element.classList.add('is-split');
  }

  function initTextSplit() {
    if (reducedMotion) return;
    $$('[data-split]').forEach(splitWords);
    $$('[data-split-chars]').forEach(splitChars);
  }

  // ---------- reveal por rolagem ----------
  function initReveal() {
    const targets = $$('[data-reveal], [data-split]');
    if (!targets.length) return;

    // escalonamento: filhos de [data-stagger] entram em sequência
    $$('[data-stagger]').forEach((group) => {
      $$(':scope > [data-reveal], :scope > li > [data-reveal]', group).forEach((item, i) => {
        item.style.setProperty('--d', `${Math.min(i * 0.08, 0.5)}s`);
      });
    });
    $$('.stack__group').forEach((group) => {
      $$('.chip', group).forEach((chip, i) => chip.style.setProperty('--i', i));
    });

    // Ao terminar, o elemento volta ao estado natural do componente
    // (libera as transições de hover e o tilt).
    const settle = (element) => {
      element.removeAttribute('data-reveal');
      element.style.removeProperty('--d');
      element.classList.add('is-settled');
    };

    const reveal = (element) => {
      element.classList.add('is-in');
      if (element.hasAttribute('data-reveal')) {
        const delay = parseFloat(element.style.getPropertyValue('--d')) || 0;
        setTimeout(() => settle(element), reducedMotion ? 0 : (delay + 1.6) * 1000);
      }
    };

    if (!('IntersectionObserver' in window)) { targets.forEach(reveal); return; }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    targets.forEach((target) => observer.observe(target));
  }

  // ---------- loop de rolagem ----------
  function initScrollLoop() {
    let ticking = false;
    const run = () => {
      ticking = false;
      const state = { y: window.scrollY, vh: window.innerHeight };
      scrollTasks.forEach((task) => task(state));
    };
    const request = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(run);
    };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request, { passive: true });
    request();
  }

  // ---------- barra de progresso de leitura + estados do cabeçalho ----------
  function initScrollChrome() {
    const bar    = $('#scroll-progress');
    const header = $('#site-header');
    const fab    = $('#whatsapp-fab');

    scrollTasks.push(({ y, vh }) => {
      const max = document.documentElement.scrollHeight - vh;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (fab) fab.classList.toggle('is-visible', y > vh * 0.6);
    });
  }

  // ---------- navegação ----------
  function initNav() {
    const header    = $('#site-header');
    const toggle    = $('#nav-toggle');
    const menu      = $('#nav-menu');
    const indicator = $('#nav-indicator');
    const links     = $$('.nav__link');
    if (!header || !toggle || !menu) return;

    const setOpen = (open) => {
      header.classList.toggle('is-open', open);
      document.body.classList.toggle('is-locked', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'fechar menu' : 'abrir menu');
    };
    const isOpen = () => header.classList.contains('is-open');

    toggle.addEventListener('click', () => setOpen(!isOpen()));
    menu.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', (event) => {
      if (isOpen() && !header.contains(event.target)) setOpen(false);
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
      if (event.matches) setOpen(false);
    });

    // indicador deslizante da seção ativa
    let activeLink = null;
    const moveIndicator = () => {
      if (!indicator) return;
      if (!activeLink) { indicator.style.setProperty('--on', 0); return; }
      indicator.style.setProperty('--x', `${activeLink.offsetLeft}px`);
      indicator.style.setProperty('--w', `${activeLink.offsetWidth}px`);
      indicator.style.setProperty('--on', 1);
    };
    const setActive = (id) => {
      activeLink = links.find((link) => link.getAttribute('href') === `#${id}`) || null;
      links.forEach((link) => {
        const active = link === activeLink;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
      moveIndicator();
    };

    if ('IntersectionObserver' in window) {
      // a seção ativa é a que cruza a linha central da viewport
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
      }, { rootMargin: '-45% 0px -55% 0px' });
      $$('main section[id]').forEach((section) => observer.observe(section));
    }
    window.addEventListener('resize', moveIndicator, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
  }

  // ---------- hero: especialidades digitadas ----------
  function initRotator() {
    const element = $('#hero-rotator');
    if (!element || reducedMotion) return;
    const words = (element.dataset.words || '').split('|').filter(Boolean);
    if (!words.length) return;

    const TYPE_MS = 65, ERASE_MS = 32, HOLD_MS = 1700;
    let wordIndex = 0, charIndex = 0, erasing = false, timer = null;

    const tick = () => {
      const word = words[wordIndex];
      charIndex += erasing ? -1 : 1;
      element.textContent = word.slice(0, charIndex);

      let delay = erasing ? ERASE_MS : TYPE_MS;
      if (!erasing && charIndex === word.length) { erasing = true; delay = HOLD_MS; }
      else if (erasing && charIndex === 0) { erasing = false; wordIndex = (wordIndex + 1) % words.length; delay = 350; }
      timer = setTimeout(tick, delay);
    };

    element.textContent = '';
    timer = setTimeout(tick, 1400);
    document.addEventListener('visibilitychange', () => {
      clearTimeout(timer);
      if (!document.hidden) timer = setTimeout(tick, 400);
    });
  }

  // ---------- contadores (apenas métricas existentes no conteúdo) ----------
  function initCounters() {
    const counters = $$('[data-count]');
    if (!counters.length || reducedMotion || !('IntersectionObserver' in window)) return;

    const animate = (element) => {
      const target = Number(element.dataset.count);
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const progress = clamp((now - start) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(target * eased).toLocaleString('pt-BR');
        if (progress < 1) requestAnimationFrame(step);
      };
      element.textContent = '0';
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        // espera a entrada do hero para o número não animar escondido
        setTimeout(() => animate(entry.target), 900);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach((counter) => observer.observe(counter));
  }

  // ---------- hero: rede de partículas interconectadas ----------
  function initParticles() {
    const canvas = $('#hero-canvas');
    const hero   = $('#home');
    if (!canvas || !hero || !canvas.getContext) return;

    const context = canvas.getContext('2d');
    const LINK_DISTANCE = 130;
    const pointer = { x: -9999, y: -9999 };
    let width = 0, height = 0, particles = [], frame = null, visible = true;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 2);
      width  = hero.clientWidth;
      height = hero.clientHeight;
      canvas.width  = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const limit = lowPower || width < 700 ? 34 : 84;
      const count = Math.min(limit, Math.round((width * height) / 16000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.4 + 0.6,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > width)  a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          if (distance < LINK_DISTANCE) {
            context.strokeStyle = `rgba(110, 150, 255, ${(1 - distance / LINK_DISTANCE) * 0.22})`;
            context.lineWidth = 1;
            context.beginPath(); context.moveTo(a.x, a.y); context.lineTo(b.x, b.y); context.stroke();
          }
        }

        // conexões com o cursor
        const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pd < 190) {
          context.strokeStyle = `rgba(34, 220, 255, ${(1 - pd / 190) * 0.5})`;
          context.beginPath(); context.moveTo(a.x, a.y); context.lineTo(pointer.x, pointer.y); context.stroke();
        }

        context.fillStyle = 'rgba(150, 185, 255, 0.75)';
        context.beginPath(); context.arc(a.x, a.y, a.r, 0, Math.PI * 2); context.fill();
      }
    };

    const loop = () => { draw(); frame = requestAnimationFrame(loop); };
    const start = () => { if (!frame && visible && !document.hidden && !reducedMotion) frame = requestAnimationFrame(loop); };
    const stop  = () => { if (frame) { cancelAnimationFrame(frame); frame = null; } };

    build();
    draw();                       // com reduced motion fica apenas este quadro estático

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { build(); draw(); }, 200);   // debounce
    }, { passive: true });

    if (allowPointerFx) {
      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
      }, { passive: true });
      hero.addEventListener('pointerleave', () => { pointer.x = pointer.y = -9999; });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        visible ? start() : stop();
      }).observe(hero);
    }
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
  }

  // ---------- hero: parallax em camadas + spotlight ----------
  function initHeroDepth() {
    const hero = $('#home');
    if (!hero || reducedMotion) return;
    const layers = $$('[data-parallax]', hero).map((element) => ({ element, speed: Number(element.dataset.parallax) }));

    scrollTasks.push(({ y, vh }) => {
      if (y > vh * 1.2) return;   // fora da tela: nada a fazer
      layers.forEach(({ element, speed }) => { element.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`; });
    });

    const spot = $('#hero-spot');
    if (spot && allowPointerFx) {
      let pending = false, x = 0, y = 0;
      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        x = event.clientX - rect.left; y = event.clientY - rect.top;
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
          pending = false;
          spot.style.setProperty('--mx', `${x}px`);
          spot.style.setProperty('--my', `${y}px`);
        });
      }, { passive: true });
    }
  }

  // ---------- efeitos de cursor: brilho global, spotlight, tilt, magnetismo ----------
  function initCursorGlow() {
    const glow = $('#cursor-glow');
    if (!glow || !allowPointerFx || lowPower) return;

    let targetX = 0, targetY = 0, x = 0, y = 0, frame = null;
    const follow = () => {
      x += (targetX - x) * 0.14;
      y += (targetY - y) * 0.14;
      glow.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      // o loop se encerra sozinho quando o brilho alcança o cursor
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5 ? requestAnimationFrame(follow) : null;
    };
    window.addEventListener('pointermove', (event) => {
      targetX = event.clientX; targetY = event.clientY;
      if (!glow.classList.contains('is-active')) { x = targetX; y = targetY; glow.classList.add('is-active'); }
      if (!frame) frame = requestAnimationFrame(follow);
    }, { passive: true });
    document.addEventListener('pointerleave', () => glow.classList.remove('is-active'));
  }

  // Liga um handler de pointermove limitado a um cálculo por frame.
  function onPointerFrame(element, handler) {
    let pending = false, last = null;
    element.addEventListener('pointermove', (event) => {
      last = event;
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        handler(last, element.getBoundingClientRect());
      });
    }, { passive: true });
  }

  function initSpotlight() {
    if (!allowPointerFx) return;
    $$('[data-spot]').forEach((card) => {
      onPointerFrame(card, (event, rect) => {
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    });
  }

  function initTilt() {
    if (!allowPointerFx || lowPower) return;
    const MAX_DEG = 5;
    $$('[data-tilt]').forEach((element) => {
      onPointerFrame(element, (event, rect) => {
        const px = (event.clientX - rect.left) / rect.width  - 0.5;
        const py = (event.clientY - rect.top)  / rect.height - 0.5;
        element.classList.add('is-tilting');
        element.style.setProperty('--ry', `${(px * MAX_DEG * 2).toFixed(2)}deg`);
        element.style.setProperty('--rx', `${(-py * MAX_DEG * 2).toFixed(2)}deg`);
      });
      element.addEventListener('pointerleave', () => {
        // aguarda o frame pendente antes de voltar ao repouso
        requestAnimationFrame(() => requestAnimationFrame(() => {
          element.classList.remove('is-tilting');
          element.style.setProperty('--rx', '0deg');
          element.style.setProperty('--ry', '0deg');
        }));
      });
    });
  }

  function initMagnetic() {
    if (!allowPointerFx) return;
    const STRENGTH = 0.28;
    $$('[data-magnetic]').forEach((button) => {
      onPointerFrame(button, (event, rect) => {
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        button.style.transform = `translate(${(dx * STRENGTH).toFixed(1)}px, ${(dy * STRENGTH).toFixed(1)}px)`;
      });
      button.addEventListener('pointerleave', () => {
        requestAnimationFrame(() => requestAnimationFrame(() => { button.style.transform = ''; }));
      });
    });
  }

  // ---------- timeline: progresso ligado à rolagem ----------
  function initTimeline() {
    const timeline = $('#timeline');
    const progress = $('#timeline-progress');
    if (!timeline || !progress) return;
    const items = $$('.timeline__item', timeline);

    if (reducedMotion) {
      progress.style.setProperty('--p', 1);
      items.forEach((item) => item.classList.add('is-reached'));
      return;
    }

    scrollTasks.push(({ vh }) => {
      const rect = timeline.getBoundingClientRect();
      if (rect.top > vh || rect.bottom < 0) return;
      const trigger = vh * 0.62;      // linha de leitura
      progress.style.setProperty('--p', clamp((trigger - rect.top) / rect.height, 0, 1).toFixed(3));
      items.forEach((item) => {
        item.classList.toggle('is-reached', item.getBoundingClientRect().top + 30 < trigger);
      });
    });
  }

  // ---------- expansão de conteúdo ----------
  function initCollapsibles() {
    $$('[data-collapse]').forEach((button) => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      const label = $('span', button);
      if (!panel) return;

      const setExpanded = (expanded) => {
        panel.classList.toggle('is-collapsed', !expanded);
        button.setAttribute('aria-expanded', String(expanded));
        if (label) label.textContent = expanded ? button.dataset.labelOpen : button.dataset.labelClosed;
      };
      setExpanded(false);             // com JS começa recolhido; sem JS fica aberto
      button.addEventListener('click', () => setExpanded(button.getAttribute('aria-expanded') !== 'true'));
    });
  }

  // ---------- vídeo: poster + modal cinematográfico ----------
  // O arquivo só começa a ser baixado quando o visitante pede a reprodução.
  // Sem JS (ou sem <dialog>), o poster continua sendo um link direto para o MP4.
  function initVideo() {
    const players = $$('[data-video]');
    if (!players.length || typeof HTMLDialogElement === 'undefined') return;

    let modal = null, video = null, title = null;

    const build = () => {
      modal = document.createElement('dialog');
      modal.className = 'video-modal';
      modal.setAttribute('aria-label', 'reprodutor de vídeo');
      modal.innerHTML = `
        <div class="video-modal__bar">
          <p class="video-modal__title"></p>
          <button class="video-modal__close" type="button" aria-label="fechar vídeo"><i class="fas fa-xmark" aria-hidden="true"></i></button>
        </div>
        <video controls playsinline preload="none"></video>`;
      document.body.append(modal);
      video = $('video', modal);
      title = $('.video-modal__title', modal);

      $('.video-modal__close', modal).addEventListener('click', () => modal.close());
      // clique fora do conteúdo (no backdrop) fecha
      modal.addEventListener('click', (event) => { if (event.target === modal) modal.close(); });
      modal.addEventListener('close', () => {
        video.pause();
        document.body.classList.remove('is-locked');
      });
    };

    const open = (player, startAt) => {
      if (!modal) build();
      const source = player.dataset.src;
      if (video.getAttribute('src') !== source) {
        video.setAttribute('src', source);
        video.setAttribute('poster', $('img', player)?.currentSrc || '');
      }
      title.textContent = player.dataset.title || '';
      document.body.classList.add('is-locked');
      if (!modal.open) modal.showModal();

      const play = () => {
        if (Number.isFinite(startAt)) video.currentTime = startAt;
        video.play().catch(() => {});   // se o navegador bloquear, os controles continuam disponíveis
      };
      if (video.readyState >= 1) play();
      else { video.addEventListener('loadedmetadata', play, { once: true }); video.load(); }
    };

    players.forEach((player) => {
      $('.video__trigger', player)?.addEventListener('click', (event) => { event.preventDefault(); open(player); });
    });
    // capítulos: abrem o mesmo vídeo no instante indicado
    $$('[data-video-seek]').forEach((button) => {
      button.addEventListener('click', () => {
        const player = document.getElementById(button.dataset.videoTarget) || players[0];
        open(player, Number(button.dataset.videoSeek));
      });
    });
  }

  // ---------- abas (diagramas do estudo de caso) ----------
  function initTabs() {
    $$('[data-tabs]').forEach((group) => {
      const tabs   = $$('[role="tab"]', group);
      const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
      if (!tabs.length) return;

      const select = (index, focus) => {
        tabs.forEach((tab, i) => {
          const active = i === index;
          tab.setAttribute('aria-selected', String(active));
          tab.tabIndex = active ? 0 : -1;
          if (panels[i]) panels[i].hidden = !active;
        });
        if (focus) tabs[index].focus();
      };

      tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(i));
        tab.addEventListener('keydown', (event) => {
          const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
          if (move) { event.preventDefault(); select((i + move + tabs.length) % tabs.length, true); }
          if (event.key === 'Home') { event.preventDefault(); select(0, true); }
          if (event.key === 'End')  { event.preventDefault(); select(tabs.length - 1, true); }
        });
      });
      group.classList.add('is-enhanced');
      select(0);
    });
  }

  // ---------- índice lateral do estudo de caso ----------
  function initToc() {
    const links = $$('.toc__link');
    if (!links.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    links.forEach((link) => {
      const section = document.getElementById(link.getAttribute('href').slice(1));
      if (section) observer.observe(section);
    });
  }

  // ---------- player dos cenários da saga (estudo de caso do saga commerce) ----------
  // Cada <li> descreve um passo: data-actor (serviço ativo), data-event (evento no Kafka) e
  // os estados de pedido, reserva e pagamento (data-order, data-reservation, data-payment),
  // cada um com o tom opcional data-*-tone. Sem JS a lista continua legível por inteiro.
  function initSagaPlayer() {
    const STEP_MS = 2200;
    $$('[data-saga-player]').forEach((player) => {
      const steps = $$('.sp-steps > li', player);
      if (!steps.length) return;
      const nodes  = $$('[data-node]', player);
      const states = { order: $('[data-state="order"]', player), reservation: $('[data-state="reservation"]', player), payment: $('[data-state="payment"]', player) };
      const bus    = $('.sp-bus__event', player);
      const count  = $('.sp-count', player);
      const play   = $('[data-sp="play"]', player);
      let index = 0, timer = null, touched = false;

      const stateAt = (key, upTo) => {
        for (let k = upTo; k >= 0; k -= 1) {
          const value = steps[k].dataset[key];
          if (value) return { value, tone: steps[k].dataset[`${key}Tone`] || '' };
        }
        return { value: '—', tone: '' };
      };

      const show = (i) => {
        index = clamp(i, 0, steps.length - 1);
        const step = steps[index];
        steps.forEach((s, k) => { s.classList.toggle('is-active', k === index); s.classList.toggle('is-done', k < index); });
        nodes.forEach((n) => n.classList.toggle('is-active', n.dataset.node === step.dataset.actor));
        Object.entries(states).forEach(([key, el]) => {
          if (!el) return;
          const { value, tone } = stateAt(key, index);
          if (el.textContent !== value) {
            el.textContent = value;
            el.classList.remove('is-changed'); void el.offsetWidth; el.classList.add('is-changed');
          }
          if (tone) el.dataset.tone = tone; else delete el.dataset.tone;
        });
        if (bus) {
          bus.textContent = step.dataset.event || '';
          bus.dataset.tone = step.dataset.eventTone || 'ok';
          bus.classList.remove('is-moving');
          if (step.dataset.event && !reducedMotion) {
            bus.style.setProperty('--w', `${bus.offsetWidth}px`);
            void bus.offsetWidth; bus.classList.add('is-moving');
          }
        }
        if (count) count.textContent = `passo ${index + 1} de ${steps.length}`;
      };

      const setPlaying = (on) => {
        clearInterval(timer); timer = null;
        if (on) {
          if (index >= steps.length - 1) show(0);
          timer = setInterval(() => { if (index >= steps.length - 1) setPlaying(false); else show(index + 1); }, STEP_MS);
        }
        if (play) {
          play.setAttribute('aria-pressed', String(on));
          $('span', play).textContent = on ? 'pausar' : 'reproduzir';
          $('i', play).className = on ? 'fas fa-pause' : 'fas fa-play';
        }
      };

      // qualquer interação manual desliga a reprodução automática deste player
      const manual = (fn) => () => { touched = true; setPlaying(false); fn(); };
      steps.forEach((step, k) => $('button', step)?.addEventListener('click', manual(() => show(k))));
      $('[data-sp="prev"]', player)?.addEventListener('click', manual(() => show(index - 1)));
      $('[data-sp="next"]', player)?.addEventListener('click', manual(() => show(index + 1)));
      play?.addEventListener('click', () => { const on = !timer; touched = true; setPlaying(on); });

      // reproduz sozinho enquanto está na tela e pausa quando sai (inclusive ao trocar de aba);
      // ao voltar, retoma de onde parou até o último passo, salvo se o visitante já interagiu
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting) { setPlaying(false); return; }
          if (!touched && !reducedMotion && index < steps.length - 1) setPlaying(true);
        }, { threshold: 0.2 }).observe(player);
      }

      player.classList.add('is-ready');
      show(0);
    });
  }

  // ---------- retrato: fallback caso a imagem não carregue ----------
  function initPortrait() {
    const portrait = $('.portrait');
    const image = portrait && $('img', portrait);
    if (!image) return;
    const markMissing = () => portrait.classList.add('is-missing');
    if (image.complete && image.naturalWidth === 0 && image.currentSrc) markMissing();
    image.addEventListener('error', markMissing, { once: true });
  }

  // ---------- inicialização ----------
  function init() {
    window.__portfolioReady = true;
    initTextSplit();
    initPreloader();
    initNav();
    initReveal();
    initScrollChrome();
    initHeroDepth();
    initTimeline();
    initScrollLoop();
    initRotator();
    initCounters();
    initParticles();
    initCursorGlow();
    initSpotlight();
    initTilt();
    initMagnetic();
    initCollapsibles();
    initVideo();
    initTabs();
    initToc();
    initSagaPlayer();
    initPortrait();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

