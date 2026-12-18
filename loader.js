/* Water-drop loader: landing page only. The drop fills completely, then the site appears. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var DROP = "M50 6C50 6 14 52 14 84a36 36 0 0 0 72 0C86 52 50 6 50 6Z";
  var css = "#nl{position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100vh;height:100dvh;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 40%,#0b4a6e,#04283e 70%);opacity:1;visibility:visible;-webkit-transition:opacity .35s ease,visibility .35s;transition:opacity .35s ease,visibility .35s}" +
    "#nl.out{opacity:0;visibility:hidden;pointer-events:none}" +
    "#nl svg{width:92px;height:120px;overflow:visible;-webkit-filter:drop-shadow(0 0 22px rgba(31,194,230,.45));filter:drop-shadow(0 0 22px rgba(31,194,230,.45))}" +
    "#nl b{display:block;margin-top:22px;font:800 1.05rem/1 'Bricolage Grotesque',system-ui,-apple-system,sans-serif;letter-spacing:.28em;color:#cfeefa;padding-left:.28em;-webkit-animation:nlt 1.9s ease-in-out infinite;animation:nlt 1.9s ease-in-out infinite}" +
    "#nl .w{-webkit-animation:nlfill 1.4s cubic-bezier(.45,.05,.35,1) both;animation:nlfill 1.4s cubic-bezier(.45,.05,.35,1) both}" +
    "#nl .wv{-webkit-animation:nlwave 1.1s linear infinite;animation:nlwave 1.1s linear infinite}" +
    "#nl .sh{-webkit-animation:nlsh 1.5s ease-in-out infinite;animation:nlsh 1.5s ease-in-out infinite}" +
    "@-webkit-keyframes nlfill{from{-webkit-transform:translateY(125px)}to{-webkit-transform:translateY(24px)}}@keyframes nlfill{from{transform:translateY(125px)}to{transform:translateY(24px)}}" +
    "@-webkit-keyframes nlwave{to{-webkit-transform:translateX(-50px)}}@keyframes nlwave{to{transform:translateX(-50px)}}" +
    "@-webkit-keyframes nlsh{0%,100%{opacity:.5}60%{opacity:1}}@keyframes nlsh{0%,100%{opacity:.5}60%{opacity:1}}" +
    "@-webkit-keyframes nlt{0%,100%{opacity:.55}60%{opacity:1}}@keyframes nlt{0%,100%{opacity:.55}60%{opacity:1}}" +
    "html.nlon,html.nlon body{overflow:hidden}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var el = document.createElement("div"); el.id = "nl"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<svg viewBox="0 0 100 130"><defs><clipPath id="nlc"><path d="' + DROP + '"/></clipPath><linearGradient id="nlg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fe0f7"/><stop offset="1" stop-color="#0b8fc8"/></linearGradient></defs>' +
    '<g clip-path="url(#nlc)"><g class="w"><g class="wv"><path fill="url(#nlg)" d="M0 8Q12.5 0 25 8T50 8T75 8T100 8T125 8T150 8V150H0Z"/></g></g></g>' +
    '<path d="' + DROP + '" fill="none" stroke="#8de3f7" stroke-width="3" stroke-linejoin="round"/>' +
    '<path class="sh" d="M33 78c0-10 5-20 11-28" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/></svg><b>DR NIYO</b>';
  var root = document.documentElement; root.classList.add("nlon");
  var add = function () { document.body.insertBefore(el, document.body.firstChild) };
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
  var t0 = performance.now(), gone = false;
  function leave() { if (gone) return; gone = true; setTimeout(function () { el.classList.add("out"); root.classList.remove("nlon") }, Math.max(0, 1650 - (performance.now() - t0))) }
  if (document.readyState === "complete") leave(); else addEventListener("load", leave);
  setTimeout(leave, 4500); /* never keep the visitor waiting on a slow image or script */
  addEventListener("pageshow", function (e) { if (e.persisted) { gone = true; el.classList.add("out"); root.classList.remove("nlon") } });
})();
