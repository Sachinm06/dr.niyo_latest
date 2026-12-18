/* Dr NIYO: behaviour for inner service pages (same look as home) */
(function () {
  "use strict";
  var PHONE = "918129368559";
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.AOS) AOS.init({ duration: reduce ? 0 : 800, easing: "ease-out-cubic", once: true, offset: 80, disable: reduce });
  $$("[data-wa]").forEach(function (a) {
    a.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(a.dataset.wa);
    a.target = "_blank"; a.rel = "noopener";
  });
  var nav = $("#nav"), burger = $("#burger"), links = $("#links"), bar = $("#bar"), topBtn = $("#top-btn");
  function menu(o) { burger.setAttribute("aria-expanded", o); links.classList.toggle("open", o); }
  burger.addEventListener("click", function () { menu(burger.getAttribute("aria-expanded") !== "true"); });
  links.addEventListener("click", function (e) { if (e.target.tagName === "A") menu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });
  function onScroll() {
    var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 30);
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    topBtn.classList.toggle("show", y > 700);
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  topBtn.addEventListener("click", function () { scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  var hero = $(".hero");
  if (hero && !reduce) for (var i = 0; i < 12; i++) {
    var d = document.createElement("span"); d.className = "bubble";
    d.style.cssText = "--s:" + (6 + Math.random() * 18) + "px;--d:" + (8 + Math.random() * 12) + "s;--x:" + Math.random() * 100 + "%;animation-delay:-" + Math.random() * 12 + "s";
    hero.appendChild(d);
  }
  $$(".mag").forEach(function(){});
})();
