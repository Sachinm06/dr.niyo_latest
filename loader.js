/* Water-drop page loader: shows on first load and on every internal navigation */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var css = "#nl{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:radial-gradient(circle at 50% 40%,#0b4a6e,#04283e 70%);opacity:1;visibility:visible;transition:opacity .4s ease,visibility .4s}#nl.fast{transition-duration:.2s}#nl.nn b{display:none}#nl.nn{gap:0}" +
    "#nl.out{opacity:0;visibility:hidden;pointer-events:none}" +
    "#nl svg{width:92px;height:auto;overflow:visible;filter:drop-shadow(0 0 22px rgba(31,194,230,.45))}" +
    "#nl .w{animation:nlfill 1.9s cubic-bezier(.45,.05,.35,1) infinite}" +
    "#nl .wv{animation:nlwave 1.1s linear infinite}" +
    "#nl .rp{transform-origin:50px 124px;animation:nlrip 1.9s ease-out infinite;opacity:0}" +
    "#nl .sh{animation:nlsh 1.9s ease-in-out infinite}" +
    "#nl b{font:800 1.05rem/1 'Bricolage Grotesque',system-ui,sans-serif;letter-spacing:.28em;color:#cfeefa;text-indent:.28em;animation:nlt 1.9s ease-in-out infinite}" +
    "@keyframes nlfill{0%{transform:translateY(125px)}65%,100%{transform:translateY(24px)}}" +
    "@keyframes nlwave{to{transform:translateX(-50px)}}" +
    "@keyframes nlrip{0%,62%{opacity:0;transform:scale(.2,.12)}70%{opacity:.8}100%{opacity:0;transform:scale(2.4,.6)}}" +
    "@keyframes nlsh{0%,100%{opacity:.5}60%{opacity:1}}" +
    "@keyframes nlt{0%,100%{opacity:.55}60%{opacity:1}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var el = document.createElement("div"); el.id = "nl"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<svg viewBox="0 0 100 130"><defs><clipPath id="nlc"><path d="M50 6C50 6 14 52 14 84a36 36 0 0 0 72 0C86 52 50 6 50 6Z"/></clipPath><linearGradient id="nlg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fe0f7"/><stop offset="1" stop-color="#0b8fc8"/></linearGradient></defs>' +
    '<g clip-path="url(#nlc)"><g class="w"><g class="wv"><path fill="url(#nlg)" d="M0 8Q12.5 0 25 8T50 8T75 8T100 8T125 8T150 8V150H0Z"/></g></g></g>' +
    '<path d="M50 6C50 6 14 52 14 84a36 36 0 0 0 72 0C86 52 50 6 50 6Z" fill="none" stroke="#8de3f7" stroke-width="3" stroke-linejoin="round"/>' +
    '<path class="sh" d="M33 78c0-10 5-20 11-28" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>' +
    '<ellipse class="rp" cx="50" cy="124" rx="30" ry="6" fill="none" stroke="#8de3f7" stroke-width="2"/></svg><b>DR NIYO</b>';
  var shown = performance.now(), home = location.pathname === "/" || location.pathname === "/index.html";
  el.classList.toggle("nn", !home); el.classList.toggle("fast", !home);
  function add() { document.body.insertBefore(el, document.body.firstChild) }
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
  function hide() { var wait = home ? Math.max(0, 1100 - (performance.now() - shown)) : 0; setTimeout(function () { el.classList.add("out") }, wait) }
  function show(toHome) { shown = performance.now(); el.classList.add("fast"); el.classList.add("nn"); el.classList.remove("out") }
  if (document.readyState === "complete") hide(); else addEventListener("load", hide);
  addEventListener("pageshow", function (e) { if (e.persisted) el.classList.add("out") });
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]"); if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    var u; try { u = new URL(a.href, location.href) } catch (x) { return }
    if (u.origin !== location.origin) return;
    if (u.pathname === location.pathname && u.search === location.search) return; /* same-page anchors */
    show();   /* quick, logo only: the next page is already on its way */
  });
  window.__nl = { show: show, hide: hide };
})();
