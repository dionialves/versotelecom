// main.js — SITE-001 · protótipo (home)
// Só o dinamismo da spec: menu mobile, modal LGPD, banner de cookies, sombra do header.
// Vanilla, sem fetch, sem frameworks.

(function () {
  "use strict";

  /* ---------- Menu mobile (spec §4.0) ---------- */
  var hamburger = document.querySelector(".header__hamburger");
  var mobileMenu = document.querySelector(".header__mobile");

  function setMenu(open) {
    hamburger.setAttribute("aria-expanded", open ? "true" : "false");
    hamburger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    mobileMenu.classList.toggle("is-open", open);
  }

  hamburger.addEventListener("click", function () {
    setMenu(hamburger.getAttribute("aria-expanded") !== "true");
  });

  // Fecha ao clicar em qualquer link do painel
  mobileMenu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });

  // Escape fecha e devolve o foco ao hambúrguer
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && hamburger.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      hamburger.focus();
    }
  });

  // Clique fora do header fecha o painel
  document.addEventListener("click", function (e) {
    if (hamburger.getAttribute("aria-expanded") !== "true") return;
    if (!e.target.closest(".header")) setMenu(false);
  });

  /* ---------- Header ganha shadow-sm ao rolar ---------- */
  var header = document.querySelector(".header");
  window.addEventListener("scroll", function () {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }, { passive: true });

  /* ---------- Banner de cookies (spec §4.0) ----------
     Exibido só sem consentimento. "Aceitar" grava no localStorage,
     oculta o banner e injeta o GA4 NAQUELE MOMENTO (nunca antes). */
  var banner = document.querySelector(".cookie-banner");
  var CONSENT_KEY = "verso.cookieConsent";

  function hideBanner() {
    if (banner) banner.remove();
    document.body.classList.remove("has-cookie-banner");
    // GA4: injetar script aqui — measurement ID [PENDENTE] (spec §7)
  }

  if (banner) {
    if (!localStorage.getItem(CONSENT_KEY)) {
      document.body.classList.add("has-cookie-banner");
      banner.querySelector(".cookie-banner__accept").addEventListener("click", function () {
        localStorage.setItem(CONSENT_KEY, "accepted");
        hideBanner();
      });
    } else {
      banner.remove();
    }
  }

  /* ---------- Modal LGPD (spec §4.0) ---------- */
  var modal = document.getElementById("modal-lgpd");
  var closeBtn = modal.querySelector(".modal__close");
  var lastFocused = null;

  function openModal() {
    lastFocused = document.activeElement;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll(".js-open-lgpd").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      openModal();
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.querySelector(".modal__overlay").addEventListener("click", closeModal);

  // Escape fecha; Tab cicla dentro do painel (focus trap)
  document.addEventListener("keydown", function (e) {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      closeModal();
      return;
    }
    if (e.key === "Tab") {
      var focusables = modal.querySelectorAll("button, a[href]");
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- Reveal on scroll (spec §8 decisão 11) ----------
     Elementos .reveal aparecem (fade + slide) ao entrar na viewport.
     Filhos de [data-reveal-group] ganham stagger de 80ms.
     Sem IntersectionObserver → tudo visível (fallback). */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealEls.length) {
    document.querySelectorAll("[data-reveal-group]").forEach(function (group) {
      group.querySelectorAll(".reveal").forEach(function (el, i) {
        el.style.transitionDelay = (i * 80) + "ms";
      });
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
