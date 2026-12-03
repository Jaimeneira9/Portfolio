(() => {
  'use strict';

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hasGsap = typeof window.gsap !== 'undefined';
  const hasScrollTrigger = hasGsap && typeof window.ScrollTrigger !== 'undefined';
  const hasFlip = hasGsap && typeof window.Flip !== 'undefined';

  if (hasGsap) {
    if (hasScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    if (hasFlip) window.gsap.registerPlugin(window.Flip);
  }

  /* ========================================================================
     1. TOAST NOTIFICATIONS & EMAIL COPY
     ======================================================================== */
  const toastRegion = document.getElementById('toast-region');

  function showToast(kicker, message) {
    if (!toastRegion) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.innerHTML = `
      <div>
        <div class="toast__kicker"></div>
        <div class="toast__msg"></div>
      </div>
      <button type="button" aria-label="Cerrar notificación">✕</button>
    `;
    el.querySelector('.toast__kicker').textContent = kicker;
    el.querySelector('.toast__msg').textContent = message;

    const dismiss = () => {
      if (el.isConnected) el.remove();
    };
    el.querySelector('button').addEventListener('click', dismiss);
    toastRegion.appendChild(el);
    window.setTimeout(dismiss, 3200);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    const defaultLabel = btn.textContent.trim();
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email') || 'jaimeneiraazor@gmail.com';
      try {
        await copyText(email);
        btn.textContent = 'Email copiado ✓';
        showToast('PORTAPAPELES', `${email} copiado correctamente.`);
        window.setTimeout(() => {
          btn.textContent = defaultLabel;
        }, 2200);
      } catch {
        showToast('EMAIL DIRECTO', email);
      }
    });
  });

  /* ========================================================================
     2. FLOATING EDITORIAL NAV, ADAPTIVE TONE & MOBILE DRAWER
     ======================================================================== */
  const masthead = document.getElementById('masthead');
  const scrollProgressEl = document.getElementById('scroll-progress');
  const navIndicator = document.getElementById('nav-indicator');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-nav]'));
  const sections = Array.from(document.querySelectorAll('section[data-section]'));
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');

  let activeSectionId = 'agentica';

  if (mobileToggle && mobileDrawer) {
    const setDrawer = (open) => {
      mobileDrawer.hidden = !open;
      mobileToggle.setAttribute('aria-expanded', String(open));
      mobileToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    };
    mobileToggle.addEventListener('click', () => {
      setDrawer(mobileDrawer.hidden);
    });
    mobileDrawer.querySelectorAll('[data-mobile-link]').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileDrawer.hidden) setDrawer(false);
    });
  }

  function applyHeaderTone(tone) {
    const isIce = tone === 'ice';
    if (masthead) masthead.classList.toggle('is-on-ice', isIce);
    document.body.classList.toggle('nav-on-ice', isIce);
  }

  function moveNavIndicator(targetLink, instant = false) {
    if (!navIndicator || !targetLink) return;
    const left = targetLink.offsetLeft;
    const width = targetLink.offsetWidth;
    if (!width) return;

    if (!hasGsap || instant || prefersReducedMotion()) {
      navIndicator.style.transform = `translateX(${left}px)`;
      navIndicator.style.width = `${width}px`;
    } else {
      window.gsap.to(navIndicator, {
        x: left,
        width,
        duration: 0.38,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  }

  function setActiveNav(id, instant = false) {
    if (!id) return;
    const secEl = sections.find((s) => s.dataset.section === id);
    if (secEl && secEl.dataset.themeTone) {
      applyHeaderTone(secEl.dataset.themeTone);
    }

    const mappedId = id === 'inicio' ? 'agentica' : id;
    activeSectionId = mappedId;
    let activeEl = null;
    navLinks.forEach((link) => {
      const match = link.dataset.nav === mappedId;
      link.classList.toggle('is-active', match);
      if (match) activeEl = link;
    });
    if (activeEl) moveNavIndicator(activeEl, instant);
  }

  function updateScrollProgress() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    if (scrollProgressEl) {
      scrollProgressEl.style.transform = `scaleX(${ratio})`;
    }
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', () => {
    updateScrollProgress();
    setActiveNav(activeSectionId, true);
  });

  updateScrollProgress();
  window.requestAnimationFrame(() => setActiveNav('inicio', true));

  /* ========================================================================
     3. CHAPTER 01 · AGENTIC ENGINEERING DRAFTING MACHINE (PIN + RACE-FREE)
     ======================================================================== */
  const agenticSection = document.getElementById('agentica');
  const agenticStage = document.getElementById('agentic-stage');
  const agenticPlates = Array.from(document.querySelectorAll('.agentic-plate[data-plate]'));
  const agenticTabs = Array.from(document.querySelectorAll('.agentic-tab[data-agentic-tab]'));
  const schematicSvgs = Array.from(document.querySelectorAll('.schematic-svg[data-schematic]'));
  const allSvgWires = Array.from(document.querySelectorAll('.schematic-svg .svg-wire'));
  const agenticCounterNum = document.getElementById('agentic-current-num');
  const agenticProgressFill = document.getElementById('agentic-progress-fill');
  const schematicCode = document.getElementById('schematic-code');
  const schematicTag = document.getElementById('schematic-tag');
  const schematicCmd = document.getElementById('schematic-cmd');

  const SCHEMATIC_META = [
    {
      code: 'DWG-01 // AGENTIC_RUNTIME.SYS',
      tag: 'PRODUCCIÓN DIARIA',
      cmd: '$ agent.run --spec=verified --mode=production',
    },
    {
      code: 'DWG-02 // SDD_PIPELINE + ENGRAM',
      tag: 'FUENTE DE VERDAD',
      cmd: '$ sdd.cycle explore→propose→spec→design→tasks→apply→verify && engram.save()',
    },
    {
      code: 'DWG-03 // MCP_SERVER_TOPOLOGY',
      tag: 'MODEL CONTEXT PROTOCOL',
      cmd: '$ mcp.connect --transport=stdio,sse --tools=postgres,github,engram,custom',
    },
    {
      code: 'DWG-04 // AGENT_SKILLS_REGISTRY',
      tag: 'WORKFLOWS EJECUTABLES',
      cmd: '$ skills.load SKILL.md --rules=security,testing,deploy --drift=0',
    },
    {
      code: 'DWG-05 // MULTI_HARNESS_MATRIX',
      tag: 'SUBAGENTES AISLADOS',
      cmd: '$ harness.switch [claude-code | opencode | antigravity | t3-code] --isolate',
    },
    {
      code: 'DWG-06 // AGENT_LOOP_EVALUATOR',
      tag: 'LLM-AS-A-JUDGE + GATE',
      cmd: '$ loop.verify --tests=pass --judge=rubric --human-gate=required',
    },
    {
      code: 'DWG-07 // AGENTIC_CICD_PIPELINE',
      tag: 'GITHUB ACTIONS → VPS',
      cmd: '$ gh.pr --security-review --run-tests && deploy docker/vps/nginx',
    },
  ];

  let activePillar = -1;
  let agenticScrollTrigger = null;
  let tabScrollLock = false;
  let tabLockTimer = null;
  let smoothScrollTween = null;

  function cancelSmoothScroll() {
    if (smoothScrollTween) {
      smoothScrollTween.kill();
      smoothScrollTween = null;
    }
    tabScrollLock = false;
    if (tabLockTimer) {
      window.clearTimeout(tabLockTimer);
      tabLockTimer = null;
    }
  }

  window.addEventListener('wheel', cancelSmoothScroll, { passive: true });
  window.addEventListener('touchstart', cancelSmoothScroll, { passive: true });

  function smoothScrollToY(targetY, duration = 0.55, onDone) {
    cancelSmoothScroll();
    const clampedY = Math.max(0, Math.min(targetY, document.documentElement.scrollHeight - window.innerHeight));
    if (!hasGsap || prefersReducedMotion() || duration <= 0) {
      window.scrollTo(0, Math.round(clampedY));
      if (onDone) onDone();
      return;
    }
    const proxy = { y: window.scrollY };
    smoothScrollTween = window.gsap.to(proxy, {
      y: clampedY,
      duration,
      ease: 'power2.out',
      onUpdate: () => window.scrollTo(0, proxy.y),
      onComplete: () => {
        smoothScrollTween = null;
        if (onDone) onDone();
      },
    });
  }

  // Smooth anchor links (replacing CSS scroll-behavior: smooth which conflicts with ScrollTrigger pin)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetEl = document.querySelector(href);
      if (!targetEl) return;
      e.preventDefault();
      let destY = targetEl.getBoundingClientRect().top + window.scrollY;
      if (href === '#agentica' && agenticScrollTrigger) {
        destY = agenticScrollTrigger.start;
      } else if (href !== '#inicio') {
        destY = Math.max(0, destY - 12);
      }
      smoothScrollToY(destY, 0.6);
    });
  });

  function setProgressScale(ratio, animate = false) {
    if (!agenticProgressFill) return;
    const clamped = Math.max(1 / SCHEMATIC_META.length, Math.min(1, ratio));
    if (animate && hasGsap && !prefersReducedMotion()) {
      window.gsap.to(agenticProgressFill, {
        scaleX: clamped,
        duration: 0.24,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    } else {
      if (hasGsap) window.gsap.killTweensOf(agenticProgressFill);
      agenticProgressFill.style.transform = `scaleX(${clamped})`;
    }
  }

  function animateSvgWires(svgEl) {
    if (!hasGsap || prefersReducedMotion() || !svgEl) return;
    window.gsap.killTweensOf(allSvgWires);
    allSvgWires.forEach((p) => {
      p.style.strokeDasharray = '';
      p.style.strokeDashoffset = '';
    });
    const wires = svgEl.querySelectorAll('.svg-wire');
    wires.forEach((path) => {
      if (typeof path.getTotalLength !== 'function') return;
      const len = path.getTotalLength();
      window.gsap.fromTo(
        path,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out', overwrite: 'auto', clearProps: 'strokeDasharray,strokeDashoffset' }
      );
    });
  }

  function setAgenticPillar(index, animate = true) {
    const clamped = Math.max(0, Math.min(SCHEMATIC_META.length - 1, index));
    if (clamped === activePillar) return;
    activePillar = clamped;

    const meta = SCHEMATIC_META[clamped];
    if (agenticCounterNum) agenticCounterNum.textContent = String(clamped + 1).padStart(2, '0');
    if (schematicCode) schematicCode.textContent = meta.code;
    if (schematicTag) schematicTag.textContent = meta.tag;
    if (schematicCmd) schematicCmd.textContent = meta.cmd;

    if (hasGsap) {
      window.gsap.killTweensOf(agenticPlates);
    }

    agenticPlates.forEach((plate, i) => {
      const isMatch = i === clamped;
      plate.classList.toggle('is-active', isMatch);
      if (!isMatch) {
        plate.style.opacity = '';
        plate.style.transform = '';
      } else if (animate && hasGsap && !prefersReducedMotion() && agenticSection?.classList.contains('is-pinned-ready')) {
        window.gsap.fromTo(
          plate,
          { y: 12, opacity: 0.45 },
          { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform,opacity' }
        );
      }
    });

    schematicSvgs.forEach((svg, i) => {
      const isMatch = i === clamped;
      svg.classList.toggle('is-active', isMatch);
      if (isMatch && animate) {
        animateSvgWires(svg);
      }
    });

    agenticTabs.forEach((tab, i) => {
      const isMatch = i === clamped;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });
  }

  agenticTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.agenticTab);
      if (agenticScrollTrigger && agenticSection?.classList.contains('is-pinned-ready')) {
        const span = agenticScrollTrigger.end - agenticScrollTrigger.start;
        const targetY = agenticScrollTrigger.start + ((idx + 0.5) / SCHEMATIC_META.length) * span;
        const currentlyInsidePin =
          window.scrollY >= agenticScrollTrigger.start - 40 &&
          window.scrollY <= agenticScrollTrigger.end + 40;

        cancelSmoothScroll();
        tabScrollLock = true;
        setAgenticPillar(idx, true);
        setProgressScale((idx + 1) / SCHEMATIC_META.length, true);

        if (currentlyInsidePin) {
          // Already pinned on screen: sync scroll position immediately with zero intermediate scroll-fight
          window.scrollTo(0, Math.round(targetY));
          tabLockTimer = window.setTimeout(() => {
            tabScrollLock = false;
            tabLockTimer = null;
          }, 90);
        } else {
          smoothScrollToY(targetY, 0.45, () => {
            tabScrollLock = false;
          });
        }
      } else {
        setAgenticPillar(idx, true);
        setProgressScale((idx + 1) / SCHEMATIC_META.length, true);
        const plate = agenticPlates[idx];
        if (plate && window.innerWidth < 1024) {
          plate.scrollIntoView({ behavior: 'auto', block: 'nearest' });
        }
      }
    });
  });

  setAgenticPillar(0, false);
  setProgressScale(1 / SCHEMATIC_META.length, false);

  /* ========================================================================
     4. GSAP SCROLLTRIGGER VANISH-OUT & SCENE MATERIALIZE CHOREOGRAPHY
     ======================================================================== */
  if (hasGsap && hasScrollTrigger && !prefersReducedMotion()) {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    // Hero kinetic entrance
    gsap.from('[data-hero-line]', {
      yPercent: 105,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power4.out',
      clearProps: 'transform',
    });

    gsap.from('[data-hero-anim]', {
      y: 18,
      duration: 0.72,
      stagger: 0.08,
      delay: 0.12,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    // HERO VANISH-OUT as user scrolls away into Chapter 01
    const heroFrame = document.querySelector('[data-vanish-hero]');
    if (heroFrame) {
      gsap.to(heroFrame, {
        y: -58,
        scale: 0.94,
        opacity: 0.08,
        filter: 'blur(7px)',
        ease: 'none',
        immediateRender: false,
        scrollTrigger: {
          trigger: '#inicio',
          start: 'top top',
          end: 'bottom 18%',
          scrub: 0.7,
        },
      });
    }

    // Horizontal scrub parallax ribbon below hero
    const heroRibbon = document.getElementById('hero-ribbon');
    if (heroRibbon) {
      gsap.to(heroRibbon, {
        xPercent: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: '#inicio',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }

    // Responsive matchMedia for Pinned Agentic Drafting Machine on desktop
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      if (!agenticSection || !agenticStage) return () => {};
      agenticSection.classList.add('is-pinned-ready');

      agenticScrollTrigger = ScrollTrigger.create({
        trigger: agenticStage,
        start: 'top top',
        end: '+=3100',
        pin: true,
        anticipatePin: 1,
        fastScrollEnd: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (tabScrollLock) return;
          const p = self.progress;
          setProgressScale(p, false);
          const idx = Math.min(SCHEMATIC_META.length - 1, Math.floor(p * SCHEMATIC_META.length));
          if (idx !== activePillar) {
            setAgenticPillar(idx, true);
          }
        },
      });

      // Agentic stage vanish-out smoothly after unpinning
      const agenticFrame = document.querySelector('[data-vanish-agentic]');
      let exitTween = null;
      if (agenticFrame) {
        exitTween = gsap.to(agenticFrame, {
          y: -48,
          scale: 0.95,
          opacity: 0.1,
          filter: 'blur(5px)',
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            trigger: agenticSection,
            start: 'bottom 78%',
            end: 'bottom 10%',
            scrub: 0.35,
          },
        });
      }

      return () => {
        if (exitTween) exitTween.kill();
        if (agenticScrollTrigger) {
          agenticScrollTrigger.kill();
          agenticScrollTrigger = null;
        }
        agenticSection.classList.remove('is-pinned-ready');
      };
    });

    // CHAPTER MATERIALIZE-IN & VANISH-OUT ON SCROLL BETWEEN SECTIONS
    document.querySelectorAll('[data-vanish-scene]').forEach((frame) => {
      const section = frame.closest('section');
      if (!section) return;

      // Materialize smoothly as section enters from bottom (reaches full opacity: 1 well before top)
      gsap.fromTo(
        frame,
        { y: 42, scale: 0.975, opacity: 0.25, filter: 'blur(5px)' },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 96%',
            end: 'top 46%',
            scrub: 0.65,
          },
        }
      );

      // Vanish out gracefully as section leaves upward out of the viewport
      gsap.to(frame, {
        y: -48,
        scale: 0.955,
        opacity: 0.1,
        filter: 'blur(6px)',
        ease: 'none',
        immediateRender: false,
        scrollTrigger: {
          trigger: section,
          start: 'bottom 58%',
          end: 'bottom 4%',
          scrub: 0.7,
        },
      });
    });

    // Final Contact Monolith: materialize smoothly into full focus and stay solid at page end
    const finalFrame = document.querySelector('[data-vanish-final]');
    if (finalFrame) {
      gsap.fromTo(
        finalFrame,
        { y: 46, scale: 0.965, opacity: 0.2, filter: 'blur(6px)' },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: '#contacto',
            start: 'top 96%',
            end: 'top 40%',
            scrub: 0.65,
          },
        }
      );
    }

    // ScrollTrigger clip-path curtain choreography on project stages
    document.querySelectorAll('[data-curtain]').forEach((stage) => {
      gsap.fromTo(
        stage,
        { clipPath: 'inset(9% 0% 0% 0%)', y: 22 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top 92%',
            end: 'top 48%',
            scrub: 0.65,
          },
        }
      );
    });

    // Active nav & adaptive header tone tracking across sections
    sections.forEach((sec) => {
      const id = sec.dataset.section;
      if (!id) return;
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 35%',
        end: 'bottom 35%',
        onEnter: () => setActiveNav(id),
        onEnterBack: () => setActiveNav(id),
      });
    });

    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
    });
  } else if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.dataset.section, true);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );
    sections.forEach((sec) => obs.observe(sec));
  }

  /* ========================================================================
     5. GSAP FLIP FILTERS (PROJECTS & STACK MATRIX)
     ======================================================================== */
  function wireFlipFilter({ buttonSelector, itemSelector, attrName, isMultiTag }) {
    const buttons = Array.from(document.querySelectorAll(buttonSelector));
    const items = Array.from(document.querySelectorAll(itemSelector));
    if (!buttons.length || !items.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filterVal = btn.getAttribute(attrName);
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        const state = hasFlip && !prefersReducedMotion() ? window.Flip.getState(items) : null;

        items.forEach((item) => {
          const raw = item.dataset[isMultiTag ? 'tags' : 'cat'] || '';
          const match = filterVal === 'all' || (isMultiTag ? raw.split(' ').includes(filterVal) : raw === filterVal);
          item.classList.toggle('is-hidden', !match);
        });

        if (state && hasFlip) {
          window.Flip.from(state, {
            duration: 0.42,
            ease: 'power2.inOut',
            stagger: 0.02,
            absolute: false,
            onComplete: () => {
              if (hasScrollTrigger) window.ScrollTrigger.refresh();
            },
          });
        } else if (hasScrollTrigger) {
          window.ScrollTrigger.refresh();
        }
      });
    });
  }

  wireFlipFilter({
    buttonSelector: '[data-project-filter]',
    itemSelector: '[data-project-card]',
    attrName: 'data-project-filter',
    isMultiTag: true,
  });

  wireFlipFilter({
    buttonSelector: '[data-stack-filter]',
    itemSelector: '[data-stack-item]',
    attrName: 'data-stack-filter',
    isMultiTag: false,
  });

  /* ========================================================================
     6. SUMMONER'S FANTASY — INTERACTIVE 4-LAYER ARCHITECTURE INSPECTOR
     ======================================================================== */
  const archNodes = Array.from(document.querySelectorAll('[data-arch-step]'));
  const archKicker = document.getElementById('arch-detail-kicker');
  const archText = document.getElementById('arch-detail-text');
  const archCode = document.getElementById('arch-detail-code');

  const ARCH_LAYERS = [
    {
      kicker: '01 · PIPELINE DE INGESTA HORARIA',
      text: 'Cada hora, el job series_ingest consulta las partidas recientes de la LEC mediante Cloudflare Browser Rendering API (endpoint Markdown), normaliza estadísticas por mapa (BO3/BO5) y evita duplicados con upserts idempotentes.',
      code: 'CRON 0 * * * * → series_ingest.py → upsert(series, player_game_stats)',
    },
    {
      kicker: '02 · BACKEND FASTAPI & APSCHEDULER EN VPS',
      text: 'API REST asíncrona en Python contenerizada con Docker sobre VPS Linux con Nginx, systemd y SSL. Ejecuta el motor de scoring ponderado por rol (Top/Jgl/Mid/ADC/Sup/Coach) y resuelve pujas ciegas rotativas cada hora.',
      code: 'FastAPI (Uvicorn) + APScheduler [series_ingest, market_refresh, split_reset]',
    },
    {
      kicker: '03 · SUPABASE POSTGRESQL CON ROW-LEVEL SECURITY',
      text: 'Esquema relacional con políticas RLS estrictas en todas las tablas (ligas, rosters, pujas, trades y activity_log), garantizando aislamiento real entre ligas privadas.',
      code: 'Postgres + RLS policies + JWT Supabase Auth (SSR-compatible)',
    },
    {
      kicker: '04 · NEXT.JS 14 & CI/CD AGÉNTICO EN GITHUB ACTIONS',
      text: 'Frontend en Next.js 14 (App Router + TypeScript) con CI/CD en GitHub Actions: tests y revisión de seguridad en cada PR, deploy automático tras merge y desarrollo asistido por Claude Code, Engram, SDD y subagentes.',
      code: 'PR (Claude Code + SDD) → security review + pytest → merge → Docker deploy VPS',
    },
  ];

  archNodes.forEach((node) => {
    node.addEventListener('click', () => {
      const idx = Number(node.getAttribute('data-arch-step'));
      const data = ARCH_LAYERS[idx];
      if (!data) return;

      archNodes.forEach((n, i) => {
        const active = i === idx;
        n.classList.toggle('is-active', active);
        n.setAttribute('aria-selected', String(active));
      });

      if (archKicker) archKicker.textContent = data.kicker;
      if (archText) archText.textContent = data.text;
      if (archCode) archCode.textContent = data.code;
    });
  });

  /* ========================================================================
     7. WOD LOG — INLINE PREVIEW SWITCHER (VIEW + DARK/LIGHT)
     ======================================================================== */
  const wodPreviewImg = document.getElementById('wod-preview-img');
  const wodPreviewUrl = document.getElementById('wod-preview-url');
  const wodPreviewCaption = document.getElementById('wod-preview-caption');
  const wodViewBtns = Array.from(document.querySelectorAll('[data-wod-view]'));
  const wodThemeBtns = Array.from(document.querySelectorAll('[data-wod-theme]'));

  let currentWodView = 'dashboard';
  let currentWodTheme = 'dark';

  const WOD_PREVIEWS = {
    dashboard: {
      dark: 'assets/wodlog/dashboard-desktop-dark.png',
      light: 'assets/wodlog/dashboard-desktop-light.png',
      url: 'wod-log / panel-semanal',
      caption: 'Volumen de 8 semanas, récords 1RM y sincronización nube',
    },
    rm: {
      dark: 'assets/wodlog/rm-result-desktop-dark.png',
      light: 'assets/wodlog/rm-result-desktop-light.png',
      url: 'wod-log / calculadora-1rm',
      caption: 'Fórmulas Epley/Brzycki/Lombardi + cargador cinético de barra IWF',
    },
    editor: {
      dark: 'assets/wodlog/editor-desktop-light.png',
      light: 'assets/wodlog/editor-desktop-light.png',
      url: 'wod-log / editor-sesion',
      caption: 'Editor de series con cronómetro de descanso integrado y 97 tests Vitest',
    },
  };

  function updateWodPreview() {
    const spec = WOD_PREVIEWS[currentWodView];
    if (!spec || !wodPreviewImg) return;
    const nextSrc = spec[currentWodTheme] || spec.light;
    if (wodPreviewUrl) wodPreviewUrl.textContent = spec.url;
    if (wodPreviewCaption) wodPreviewCaption.textContent = spec.caption;
    if (wodPreviewImg.getAttribute('src') !== nextSrc) {
      wodPreviewImg.setAttribute('src', nextSrc);
    }
  }

  wodViewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentWodView = btn.dataset.wodView;
      wodViewBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      updateWodPreview();
    });
  });

  wodThemeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentWodTheme = btn.dataset.wodTheme;
      wodThemeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      updateWodPreview();
    });
  });

  /* ========================================================================
     8. ACCESSIBLE MODAL ENGINE (LEGENDARIUM 6 SCREENS + WOD LOG GALLERY)
     ======================================================================== */
  let activeModal = null;
  let lastTrigger = null;

  function openModal(modalEl, triggerEl) {
    if (!modalEl) return;
    lastTrigger = triggerEl || document.activeElement;
    activeModal = modalEl;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modalEl.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus();
  }

  function closeActiveModal() {
    if (!activeModal) return;
    activeModal.hidden = true;
    activeModal = null;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeActiveModal();
    });
    backdrop.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeActiveModal);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModal) {
      closeActiveModal();
    }
  });

  /* ── Legendarium 6-Screen Interactive Walkthrough ── */
  const legModal = document.getElementById('leg-modal');
  const openLegBtn = document.getElementById('open-leg-modal');
  const legTrack = document.getElementById('leg-track');
  const legVTrack = document.getElementById('leg-v-track');
  const legVControls = document.getElementById('leg-v-controls');
  const legPrev = document.getElementById('leg-prev');
  const legNext = document.getElementById('leg-next');
  const legVPrev = document.getElementById('leg-v-prev');
  const legVNext = document.getElementById('leg-v-next');
  const legCounter = document.getElementById('leg-counter');
  const legTitle = document.getElementById('leg-title');
  const legDesc = document.getElementById('leg-desc');
  const legBullets = document.getElementById('leg-bullets');
  const legTabs = Array.from(document.querySelectorAll('[data-leg-tab]'));

  const LEG_SLIDES = [
    {
      label: '01 / 06',
      title: 'Login & Auth PKCE',
      desc: 'Acceso con email/contraseña o Google OAuth en un tap, con sesión persistente y renovación transparente de tokens.',
      bullets: [
        'Supabase Auth emitiendo JWT en el header Authorization hacia el backend FastAPI.',
        'Google OAuth con flujo PKCE: el cliente nunca almacena secretos.',
        'Interceptor HTTP que refresca tokens caducados en segundo plano sin cortes.',
      ],
    },
    {
      label: '02 / 06',
      title: 'Hoy — Hábitos y rachas',
      desc: 'Vista diaria de rutinas con avatares propios y recálculo inmediato de rachas de constancia.',
      bullets: [
        'Cada tap ejecuta un INSERT optimista: la UI responde al instante y revierte si falla la red.',
        'Cálculo de rachas en PostgreSQL sobre el historial consolidado.',
        'Imágenes en Supabase Storage con caché local en el dispositivo.',
      ],
    },
    {
      label: '03 / 06',
      title: 'Biblioteca — Google Books API',
      desc: 'Estantería conectada a Google Books API para importar portadas, autores y progreso de lectura.',
      bullets: [
        'Debounce de 400 ms en el buscador para evitar ráfagas contra Google Books API.',
        'Caché local de búsquedas previas para respuesta instantánea y ahorro de cuota.',
        'Progreso de páginas sincronizado en Supabase entre dispositivos.',
      ],
    },
    {
      label: '04 / 06',
      title: 'Cartelera — TMDB API',
      desc: 'Catálogo personal de películas y series enriquecido con pósters, sinopsis y géneros oficiales de TMDB.',
      bullets: [
        'Consultas a /search/movie y /search/tv con credenciales protegidas en backend.',
        'Capa de repositorio que decide entre caché local y refresco contra TMDB.',
        'Caché en disco de pósters descargados para scroll nativo fluido.',
      ],
    },
    {
      label: '05 / 06',
      title: 'Finanzas — Webhook Gmail API',
      desc: 'Registro automático de gastos bancarios al recibir notificaciones por correo, sin entrada manual.',
      bullets: [
        'Gmail API dispara un webhook ante nuevos correos bancarios (arquitectura orientada a eventos).',
        'Parser de correo en FastAPI que extrae importe, comercio y fecha.',
        'Categorización automática por reglas y palabras clave (Alimentación, Suscripciones, Ocio).',
      ],
    },
  ];

  const LEG_STATS_SUB = [
    {
      label: '06 / 06 · 1/4',
      title: 'Perfil unificado',
      desc: 'Resumen global del usuario con contadores consolidados de hábitos, biblioteca y cartelera.',
      bullets: [
        'Carga inicial en una sola lectura contra Supabase con avatar en Storage.',
        'Totales agregados mediante consultas COUNT agrupadas por user_id.',
      ],
    },
    {
      label: '06 / 06 · 2/4',
      title: 'Metas anuales',
      desc: 'Seguimiento visual del progreso anual en libros leídos, películas vistas y rachas.',
      bullets: [
        'Agregaciones SQL filtradas por año en curso en PostgreSQL.',
        'Actualización en tiempo real al completar cualquier ítem desde otro módulo.',
      ],
    },
    {
      label: '06 / 06 · 3/4',
      title: 'Actividad reciente',
      desc: 'Línea temporal unificada combinando eventos de hábitos, lecturas, estrenos y gastos.',
      bullets: [
        'Vista unificada ordenada por timestamp descendente desde FastAPI.',
        'Paginación ligera para mantener el rendimiento móvil.',
      ],
    },
    {
      label: '06 / 06 · 4/4',
      title: 'Géneros favoritos',
      desc: 'Distribución automática de géneros consumidos cruzando metadatos de Google Books y TMDB.',
      bullets: [
        'Normalización de etiquetas de género en el backend para estadísticas coherentes.',
        'Cálculo incremental sin recargar catálogos completos.',
      ],
    },
  ];

  let legIdx = 0;
  let legSubIdx = 0;

  function renderLegSlide() {
    if (legTrack) legTrack.style.transform = `translateX(-${legIdx * 100}%)`;
    if (legVTrack) legVTrack.style.transform = `translateY(-${legSubIdx * 100}%)`;
    if (legVControls) legVControls.hidden = legIdx !== 5;

    const info = legIdx === 5 ? LEG_STATS_SUB[legSubIdx] : LEG_SLIDES[legIdx];
    if (info) {
      if (legCounter) legCounter.textContent = info.label;
      if (legTitle) legTitle.textContent = info.title;
      if (legDesc) legDesc.textContent = info.desc;
      if (legBullets) {
        legBullets.innerHTML = info.bullets.map((b) => `<li>${b}</li>`).join('');
      }
    }

    legTabs.forEach((t, i) => t.classList.toggle('is-active', i === legIdx));
  }

  if (openLegBtn && legModal) {
    openLegBtn.addEventListener('click', () => {
      legIdx = 0;
      legSubIdx = 0;
      renderLegSlide();
      openModal(legModal, openLegBtn);
    });
  }

  document.querySelectorAll('[data-open-leg-slide]').forEach((btn) => {
    btn.addEventListener('click', () => {
      legIdx = Number(btn.getAttribute('data-open-leg-slide')) || 0;
      legSubIdx = 0;
      renderLegSlide();
      openModal(legModal, btn);
    });
  });

  if (legPrev) {
    legPrev.addEventListener('click', () => {
      legIdx = (legIdx + 5) % 6;
      renderLegSlide();
    });
  }
  if (legNext) {
    legNext.addEventListener('click', () => {
      legIdx = (legIdx + 1) % 6;
      renderLegSlide();
    });
  }
  if (legVPrev) {
    legVPrev.addEventListener('click', () => {
      legSubIdx = (legSubIdx + LEG_STATS_SUB.length - 1) % LEG_STATS_SUB.length;
      renderLegSlide();
    });
  }
  if (legVNext) {
    legVNext.addEventListener('click', () => {
      legSubIdx = (legSubIdx + 1) % LEG_STATS_SUB.length;
      renderLegSlide();
    });
  }
  legTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      legIdx = Number(tab.dataset.legTab) || 0;
      renderLegSlide();
    });
  });

  renderLegSlide();

  /* ── WOD Log Modal Showcase ── */
  const wodModal = document.getElementById('wod-modal');
  const openWodBtn = document.getElementById('open-wod-modal');
  const wodModalImg = document.getElementById('wod-modal-img');
  const wodModalCapTitle = document.getElementById('wod-modal-cap-title');
  const wodModalCapText = document.getElementById('wod-modal-cap-text');
  const wodModalBtns = Array.from(document.querySelectorAll('[data-wod-modal-screen]'));

  const WOD_MODAL_SCREENS = {
    'dashboard-dark': {
      src: 'assets/wodlog/dashboard-desktop-dark.png',
      title: 'Panel semanal (Oscuro):',
      text: 'Volumen de 8 semanas, récords 1RM y sincronización en Supabase con contraste WCAG verificado.',
    },
    'dashboard-light': {
      src: 'assets/wodlog/dashboard-desktop-light.png',
      title: 'Panel semanal (Claro):',
      text: 'Sistema de tokens dual claro/oscuro con gráficas SVG responsivas.',
    },
    'rm-light': {
      src: 'assets/wodlog/rm-result-desktop-light.png',
      title: 'Calculadora 1RM + Cargador de barra IWF (Claro):',
      text: 'Fórmulas Epley, Brzycki y Lombardi con desglose exacto de discos olímpicos por lado.',
    },
    'rm-dark': {
      src: 'assets/wodlog/rm-result-desktop-dark.png',
      title: 'Calculadora 1RM + Cargador de barra IWF (Oscuro):',
      text: 'Visualización cinética de carga en barra con transiciones GSAP.',
    },
    editor: {
      src: 'assets/wodlog/editor-desktop-light.png',
      title: 'Editor de sesión + Cronómetro:',
      text: 'Registro ágil de series, repeticiones y pesos con temporizador de descanso integrado.',
    },
    exercises: {
      src: 'assets/wodlog/exercises-desktop-light.png',
      title: 'Catálogo de ejercicios con GSAP Flip:',
      text: 'Filtrado y reordenación fluida con Flip y 97 tests unitarios en Vitest.',
    },
  };

  if (openWodBtn && wodModal) {
    openWodBtn.addEventListener('click', () => openModal(wodModal, openWodBtn));
  }

  wodModalBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-wod-modal-screen');
      const data = WOD_MODAL_SCREENS[key];
      if (!data) return;
      wodModalBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (wodModalImg) wodModalImg.setAttribute('src', data.src);
      if (wodModalCapTitle) wodModalCapTitle.textContent = data.title;
      if (wodModalCapText) wodModalCapText.textContent = data.text;
    });
  });
})();
