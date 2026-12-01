(function () {
  var doc = document.documentElement;
  doc.classList.add("js");
  var STORE_KEY = "regfar-lang";
  var current = "es";

  /* ---------- Idioma / Language ---------- */
  function t(lang, key) {
    var dict = window.I18N[lang] || {};
    return dict[key] != null ? dict[key] : (window.I18N.es[key] || "");
  }

  function setLang(lang) {
    if (!window.I18N[lang]) lang = "es";
    current = lang;
    doc.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(lang, el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(lang, el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var parts = el.getAttribute("data-i18n-attr").split(":");
      el.setAttribute(parts[0], t(lang, parts[1]));
    });
    document.querySelectorAll(".lang__btn").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    updateBurgerLabel();
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }

  document.querySelectorAll(".lang__btn").forEach(function (btn) {
    btn.addEventListener("click", function () { setLang(btn.dataset.lang); });
  });

  var saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
  var urlLang = new URLSearchParams(location.search).get("lang");
  setLang(urlLang || saved || "es");

  /* ---------- Menú móvil ---------- */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");

  function updateBurgerLabel() {
    if (!burger) return;
    var open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-label", t(current, open ? "nav.close" : "nav.open"));
  }
  function closeMenu() {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    updateBurgerLabel();
  }
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    updateBurgerLabel();
  });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* ---------- Submenú Servicios ---------- */
  var drop = document.querySelector(".nav__drop");
  var dropBtn = drop.querySelector(".nav__drop-btn");
  dropBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = drop.classList.toggle("open");
    dropBtn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", function (e) {
    if (!drop.contains(e.target)) { drop.classList.remove("open"); dropBtn.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- Año del footer ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Animación suave al hacer scroll (nunca oculta el hero) ---------- */
  if ("IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".card, .mini, .about__media, .about__body, .mission__media, .section__head");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }
})();
