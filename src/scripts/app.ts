import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { AGENTIC_LAYERS } from '../data/agentic';
import {
  LEG_SLIDES,
  LEG_STATS_SUB,
  SUMMONERS_ARCH_LAYERS,
  WOD_MODAL_SCREENS,
  WOD_PREVIEWS,
  type WodModalScreenKey,
  type WodThemeKey,
  type WodViewKey,
} from '../data/projects';

gsap.registerPlugin(ScrollTrigger, Flip);

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ========================================================================
   1. TOAST NOTIFICATIONS & EMAIL COPY
   ======================================================================== */
const toastRegion = document.getElementById('toast-region');

function showToast(kicker: string, message: string): void {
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
  const kickerEl = el.querySelector<HTMLElement>('.toast__kicker');
  const msgEl = el.querySelector<HTMLElement>('.toast__msg');
  if (kickerEl) kickerEl.textContent = kicker;
  if (msgEl) msgEl.textContent = message;

  const dismiss = () => {
    if (el.isConnected) el.remove();
  };
  el.querySelector('button')?.addEventListener('click', dismiss);
  toastRegion.appendChild(el);
  window.setTimeout(dismiss, 3200);
}

async function copyText(text: string): Promise<boolean> {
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
  const execCommand = Reflect.get(document, 'execCommand') as
    | ((commandId: string) => boolean)
    | undefined;
  const ok = typeof execCommand === 'function' ? execCommand.call(document, 'copy') : false;
  ta.remove();
  return ok;
}

document.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((btn) => {
  const defaultLabel = (btn.textContent ?? '').trim();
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
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-link[data-nav]'));
const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-section]'));
const mobileToggle = document.getElementById('mobile-nav-toggle');
const mobileDrawer = document.getElementById('mobile-nav-drawer');

let activeSectionId = 'agentica';

if (mobileToggle && mobileDrawer) {
  const setDrawer = (open: boolean) => {
    mobileDrawer.hidden = !open;
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute(
      'aria-label',
      open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
  };
  mobileToggle.addEventListener('click', () => {
    setDrawer(Boolean(mobileDrawer.hidden));
  });
  mobileDrawer.querySelectorAll<HTMLAnchorElement>('[data-mobile-link]').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });
  window.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape' && !mobileDrawer.hidden) setDrawer(false);
  });
}

function applyHeaderTone(tone: string): void {
  const isIce = tone === 'ice';
  if (masthead) masthead.classList.toggle('is-on-ice', isIce);
  document.body.classList.toggle('nav-on-ice', isIce);
}

function moveNavIndicator(targetLink: HTMLAnchorElement, instant = false): void {
  if (!navIndicator || !targetLink) return;
  const left = targetLink.offsetLeft;
  const width = targetLink.offsetWidth;
  if (!width) return;

  if (instant || prefersReducedMotion()) {
    navIndicator.style.transform = `translateX(${left}px)`;
    navIndicator.style.width = `${width}px`;
  } else {
    gsap.to(navIndicator, {
      x: left,
      width,
      duration: 0.38,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }
}

function setActiveNav(id: string | undefined, instant = false): void {
  if (!id) return;
  const secEl = sections.find((s) => s.dataset.section === id);
  if (secEl?.dataset.themeTone) {
    applyHeaderTone(secEl.dataset.themeTone);
  }

  const mappedId = id === 'inicio' ? 'agentica' : id;
  activeSectionId = mappedId;
  let activeEl: HTMLAnchorElement | null = null;
  navLinks.forEach((link) => {
    const match = link.dataset.nav === mappedId;
    link.classList.toggle('is-active', match);
    if (match) activeEl = link;
  });
  if (activeEl) moveNavIndicator(activeEl, instant);
}

function updateScrollProgress(): void {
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
const agenticPlates = Array.from(document.querySelectorAll<HTMLElement>('.agentic-plate[data-plate]'));
const agenticTabs = Array.from(
  document.querySelectorAll<HTMLButtonElement>('.agentic-tab[data-agentic-tab]')
);
const schematicSvgs = Array.from(document.querySelectorAll<SVGSVGElement>('.schematic-svg[data-schematic]'));
const allSvgWires = Array.from(document.querySelectorAll<SVGPathElement>('.schematic-svg .svg-wire'));
const agenticCounterNum = document.getElementById('agentic-current-num');
const agenticProgressFill = document.getElementById('agentic-progress-fill');
const schematicCode = document.getElementById('schematic-code');
const schematicTag = document.getElementById('schematic-tag');
const schematicCmd = document.getElementById('schematic-cmd');

const SCHEMATIC_META = AGENTIC_LAYERS.map((layer) => layer.schematic);

let activePillar = -1;
let agenticScrollTrigger: ScrollTrigger | null = null;
let tabScrollLock = false;
let tabLockTimer: number | null = null;
let smoothScrollTween: gsap.core.Tween | null = null;

function cancelSmoothScroll(): void {
  if (smoothScrollTween) {
    smoothScrollTween.kill();
    smoothScrollTween = null;
  }
  tabScrollLock = false;
  if (tabLockTimer !== null) {
    window.clearTimeout(tabLockTimer);
    tabLockTimer = null;
  }
}

window.addEventListener('wheel', cancelSmoothScroll, { passive: true });
window.addEventListener('touchstart', cancelSmoothScroll, { passive: true });

function smoothScrollToY(targetY: number, duration = 0.55, onDone?: () => void): void {
  cancelSmoothScroll();
  const clampedY = Math.max(
    0,
    Math.min(targetY, document.documentElement.scrollHeight - window.innerHeight)
  );
  if (prefersReducedMotion() || duration <= 0) {
    window.scrollTo(0, Math.round(clampedY));
    onDone?.();
    return;
  }
  const proxy = { y: window.scrollY };
  smoothScrollTween = gsap.to(proxy, {
    y: clampedY,
    duration,
    ease: 'power2.out',
    onUpdate: () => window.scrollTo(0, proxy.y),
    onComplete: () => {
      smoothScrollTween = null;
      onDone?.();
    },
  });
}

// Smooth anchor links (replacing CSS scroll-behavior: smooth which conflicts with ScrollTrigger pin)
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const targetEl = document.querySelector<HTMLElement>(href);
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

function setProgressScale(ratio: number, animate = false): void {
  if (!agenticProgressFill) return;
  const clamped = Math.max(1 / SCHEMATIC_META.length, Math.min(1, ratio));
  if (animate && !prefersReducedMotion()) {
    gsap.to(agenticProgressFill, {
      scaleX: clamped,
      duration: 0.24,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  } else {
    gsap.killTweensOf(agenticProgressFill);
    agenticProgressFill.style.transform = `scaleX(${clamped})`;
  }
}

function animateSvgWires(svgEl: SVGSVGElement | null): void {
  if (prefersReducedMotion() || !svgEl) return;
  gsap.killTweensOf(allSvgWires);
  allSvgWires.forEach((p) => {
    p.style.strokeDasharray = '';
    p.style.strokeDashoffset = '';
  });
  const wires = svgEl.querySelectorAll<SVGGeometryElement>('.svg-wire');
  wires.forEach((path) => {
    if (typeof path.getTotalLength !== 'function') return;
    const len = path.getTotalLength();
    gsap.fromTo(
      path,
      { strokeDasharray: len, strokeDashoffset: len },
      {
        strokeDashoffset: 0,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
        clearProps: 'strokeDasharray,strokeDashoffset',
      }
    );
  });
}

function setAgenticPillar(index: number, animate = true): void {
  const clamped = Math.max(0, Math.min(SCHEMATIC_META.length - 1, index));
  if (clamped === activePillar) return;
  activePillar = clamped;

  const meta = SCHEMATIC_META[clamped];
  if (agenticCounterNum) agenticCounterNum.textContent = String(clamped + 1).padStart(2, '0');
  if (schematicCode) schematicCode.textContent = meta.code;
  if (schematicTag) schematicTag.textContent = meta.tag;
  if (schematicCmd) schematicCmd.textContent = meta.cmd;

  gsap.killTweensOf(agenticPlates);

  agenticPlates.forEach((plate, i) => {
    const isMatch = i === clamped;
    plate.classList.toggle('is-active', isMatch);
    if (!isMatch) {
      plate.style.opacity = '';
      plate.style.transform = '';
    } else if (
      animate &&
      !prefersReducedMotion() &&
      agenticSection?.classList.contains('is-pinned-ready')
    ) {
      gsap.fromTo(
        plate,
        { y: 12, opacity: 0.45 },
        {
          y: 0,
          opacity: 1,
          duration: 0.28,
          ease: 'power2.out',
          overwrite: 'auto',
          clearProps: 'transform,opacity',
        }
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
if (!prefersReducedMotion()) {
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
  const heroFrame = document.querySelector<HTMLElement>('[data-vanish-hero]');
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
    const agenticFrame = document.querySelector<HTMLElement>('[data-vanish-agentic]');
    let exitTween: gsap.core.Tween | null = null;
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
  document.querySelectorAll<HTMLElement>('[data-vanish-scene]').forEach((frame) => {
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
  const finalFrame = document.querySelector<HTMLElement>('[data-vanish-final]');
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
  document.querySelectorAll<HTMLElement>('[data-curtain]').forEach((stage) => {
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
          const target = entry.target as HTMLElement;
          setActiveNav(target.dataset.section, true);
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
interface FlipFilterConfig {
  buttonSelector: string;
  itemSelector: string;
  attrName: string;
  isMultiTag: boolean;
}

function wireFlipFilter({
  buttonSelector,
  itemSelector,
  attrName,
  isMultiTag,
}: FlipFilterConfig): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>(buttonSelector));
  const items = Array.from(document.querySelectorAll<HTMLElement>(itemSelector));
  if (!buttons.length || !items.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterVal = btn.getAttribute(attrName) || 'all';
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      const state = !prefersReducedMotion() ? Flip.getState(items) : null;

      items.forEach((item) => {
        const raw = (isMultiTag ? item.dataset.tags : item.dataset.cat) || '';
        const match =
          filterVal === 'all' || (isMultiTag ? raw.split(' ').includes(filterVal) : raw === filterVal);
        item.classList.toggle('is-hidden', !match);
      });

      if (state) {
        Flip.from(state, {
          duration: 0.42,
          ease: 'power2.inOut',
          stagger: 0.02,
          absolute: false,
          onComplete: () => {
            ScrollTrigger.refresh();
          },
        });
      } else {
        ScrollTrigger.refresh();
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
const archNodes = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-arch-step]'));
const archKicker = document.getElementById('arch-detail-kicker');
const archText = document.getElementById('arch-detail-text');
const archCode = document.getElementById('arch-detail-code');

archNodes.forEach((node) => {
  node.addEventListener('click', () => {
    const idx = Number(node.getAttribute('data-arch-step'));
    const data = SUMMONERS_ARCH_LAYERS[idx];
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
const wodPreviewImg = document.getElementById('wod-preview-img') as HTMLImageElement | null;
const wodPreviewUrl = document.getElementById('wod-preview-url');
const wodPreviewCaption = document.getElementById('wod-preview-caption');
const wodViewBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-wod-view]'));
const wodThemeBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-wod-theme]'));

let currentWodView: WodViewKey = 'dashboard';
let currentWodTheme: WodThemeKey = 'dark';

function isWodViewKey(val: string | undefined): val is WodViewKey {
  return val === 'dashboard' || val === 'rm' || val === 'editor';
}

function isWodThemeKey(val: string | undefined): val is WodThemeKey {
  return val === 'dark' || val === 'light';
}

function updateWodPreview(): void {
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
    const view = btn.dataset.wodView;
    if (!isWodViewKey(view)) return;
    currentWodView = view;
    wodViewBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    updateWodPreview();
  });
});

wodThemeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const theme = btn.dataset.wodTheme;
    if (!isWodThemeKey(theme)) return;
    currentWodTheme = theme;
    wodThemeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    updateWodPreview();
  });
});

/* ========================================================================
   8. ACCESSIBLE MODAL ENGINE (LEGENDARIUM 6 SCREENS + WOD LOG GALLERY)
   ======================================================================== */
let activeModal: HTMLElement | null = null;
let lastTrigger: HTMLElement | null = null;

function openModal(modalEl: HTMLElement | null, triggerEl?: HTMLElement | null): void {
  if (!modalEl) return;
  lastTrigger = triggerEl || (document.activeElement as HTMLElement | null);
  activeModal = modalEl;
  modalEl.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeBtn = modalEl.querySelector<HTMLElement>('[data-close-modal]');
  if (closeBtn) closeBtn.focus();
}

function closeActiveModal(): void {
  if (!activeModal) return;
  activeModal.hidden = true;
  activeModal = null;
  document.body.style.overflow = '';
  if (lastTrigger && typeof lastTrigger.focus === 'function') {
    lastTrigger.focus();
    lastTrigger = null;
  }
}

document.querySelectorAll<HTMLElement>('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeActiveModal();
  });
  backdrop.querySelectorAll<HTMLElement>('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeActiveModal);
  });
});

window.addEventListener('keydown', (e: KeyboardEvent) => {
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
const legTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-leg-tab]'));

let legIdx = 0;
let legSubIdx = 0;

function renderLegSlide(): void {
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

document.querySelectorAll<HTMLElement>('[data-open-leg-slide]').forEach((btn) => {
  btn.addEventListener('click', () => {
    legIdx = Number(btn.getAttribute('data-open-leg-slide')) || 0;
    legSubIdx = 0;
    renderLegSlide();
    openModal(legModal, btn);
  });
});

legPrev?.addEventListener('click', () => {
  legIdx = (legIdx + 5) % 6;
  renderLegSlide();
});

legNext?.addEventListener('click', () => {
  legIdx = (legIdx + 1) % 6;
  renderLegSlide();
});

legVPrev?.addEventListener('click', () => {
  legSubIdx = (legSubIdx + LEG_STATS_SUB.length - 1) % LEG_STATS_SUB.length;
  renderLegSlide();
});

legVNext?.addEventListener('click', () => {
  legSubIdx = (legSubIdx + 1) % LEG_STATS_SUB.length;
  renderLegSlide();
});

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
const wodModalImg = document.getElementById('wod-modal-img') as HTMLImageElement | null;
const wodModalCapTitle = document.getElementById('wod-modal-cap-title');
const wodModalCapText = document.getElementById('wod-modal-cap-text');
const wodModalBtns = Array.from(
  document.querySelectorAll<HTMLButtonElement>('[data-wod-modal-screen]')
);

const WOD_MODAL_MAP = new Map<WodModalScreenKey, (typeof WOD_MODAL_SCREENS)[number]>(
  WOD_MODAL_SCREENS.map((screen) => [screen.key, screen])
);

if (openWodBtn && wodModal) {
  openWodBtn.addEventListener('click', () => openModal(wodModal, openWodBtn));
}

wodModalBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-wod-modal-screen') as WodModalScreenKey | null;
    if (!key) return;
    const data = WOD_MODAL_MAP.get(key);
    if (!data) return;
    wodModalBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    if (wodModalImg) wodModalImg.setAttribute('src', data.src);
    if (wodModalCapTitle) wodModalCapTitle.textContent = data.title;
    if (wodModalCapText) wodModalCapText.textContent = data.text;
  });
});

/* ========================================================================
   9. DEFERRED 3D ISOMETRIC JN LOGO (DYNAMIC IMPORT)
   ======================================================================== */
const mountHeroLogo3D = () => {
  if (!document.querySelector('[data-jn-logo-canvas]')) return;
  void import('./heroLogo3d')
    .then(({ initHeroLogo3D }) => {
      initHeroLogo3D();
    })
    .catch(() => {
      document.querySelector('[data-jn-logo-bay]')?.classList.add('is-fallback');
    });
};

if (typeof window.requestIdleCallback === 'function') {
  window.requestIdleCallback(mountHeroLogo3D, { timeout: 600 });
} else {
  globalThis.setTimeout(mountHeroLogo3D, 80);
}
