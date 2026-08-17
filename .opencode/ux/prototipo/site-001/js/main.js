/* ============================================================
   VERSO TELECOM · SITE-001 · main.js
   Interações de validação (spec §4/§5 + decisões 10/11).
   Vanilla, local. Sem analytics, fetch nem frameworks.
   Produção: injetar GA4 só após aceite do cookie banner.
    ============================================================ */
'use strict';

document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header: sombra ao rolar ---------- */
const header = document.querySelector('.header');
if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 4);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- Menu mobile ---------- */
const hamburger = document.querySelector('.header__hamburger');
const panel = document.getElementById('menu-mobile');

function setMenu(open) {
  if (!hamburger || !panel) return;
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  panel.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
}

if (hamburger && panel && header) {
  hamburger.addEventListener('click', () => setMenu(!panel.classList.contains('is-open')));
  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (e) => {
    if (panel.classList.contains('is-open') && !header.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) {
      setMenu(false);
      hamburger.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && panel.classList.contains('is-open')) setMenu(false);
  });
}

/* ---------- Âncoras internas (ex.: #portfolio) ---------- */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  const id = a.getAttribute('href');
  if (!id || id.length < 2) return;
  const target = document.querySelector(id);
  if (!target) return;
  a.addEventListener('click', (e) => {
    e.preventDefault();
    setMenu(false);
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    if (typeof target.focus === 'function') {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });
});

/* ---------- Reveal on scroll (decisão 11) ----------
   Stagger de 80ms entre filhos de [data-reveal-group]. Sem IO = tudo visível. */
if ('IntersectionObserver' in window) {
  const groups = document.querySelectorAll('[data-reveal-group]');
  groups.forEach((group) => {
    group.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.setProperty('--reveal-delay', (i * 80) + 'ms');
    });
  });
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* ---------- Modal LGPD ---------- */
const modal = document.getElementById('modal-privacy');
const panelEl = modal ? modal.querySelector('.modal__panel') : null;
let lastFocus = null;
function openModal(trigger) {
  if (!modal) return;
  lastFocus = trigger || document.activeElement;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal--open');
  const closeBtn = modal.querySelector('.modal__close');
  if (closeBtn) closeBtn.focus();
}
function closeModal() {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal--open');
  if (lastFocus) lastFocus.focus();
}
if (modal) {
  document.querySelectorAll('[data-open-privacy]').forEach((btn) =>
    btn.addEventListener('click', () => openModal(btn)));
  const closeBtn = modal.querySelector('.modal__close');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key === 'Tab' && panelEl) {
      const focusables = panelEl.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

/* ---------- Banner de cookies (spec §5) ---------- */
const KEY = 'verso.cookieConsent';
const banner = document.querySelector('.cookie-banner');
function hideBanner() {
  if (!banner) return;
  banner.classList.add('is-hidden');
  document.body.classList.remove('cookie-banner--visible');
}
if (banner) {
  if (localStorage.getItem(KEY) === 'accepted') {
    hideBanner();
  } else {
    document.body.classList.add('cookie-banner--visible');
  }
  const accept = banner.querySelector('[data-accept]');
  if (accept) {
    accept.addEventListener('click', () => {
      localStorage.setItem(KEY, 'accepted');
      hideBanner();
    });
  }
}
