/**
 * script.js — лёгкая логика без библиотек.
 *
 * ЧТО ЗДЕСЬ ДЕЛАЕТСЯ:
 * 1) Плавное появление блоков с классом .reveal (Intersection Observer).
 * 2) Тень у шапки при прокрутке.
 * 3) Мобильное меню: кнопка .header__burger и ссылки .nav a закрывают меню.
 *
 * Расширять маркетплейс-логикой (корзина, фильтры) не нужно — по задумке это галерея.
 */

(function () {
  "use strict";

  var header = document.querySelector(".header");
  var burger = document.querySelector(".header__burger");
  var nav = document.querySelector(".nav");
  var reveals = document.querySelectorAll(".reveal");

  /* ─── Появление секций при скролле ─── */
  if (reveals.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ─── Шапка: лёгкая тень после прокрутки ─── */
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 12) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ─── Бургер-меню ─── */
  function setMenuOpen(open) {
    if (!burger || !nav) return;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var expanded = burger.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    });
  }
})();
