/* Water-drop loaders.
   Home page: full-screen drop loader, gone the moment the page has loaded.
   Any internal link click: a small animated drop appears right where you clicked, until the next page takes over. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var home = location.pathname === "/" || location.pathname === "/index.html";
  var DROP = "M50 6C50 6 14 52 14 84a36 36 0 0 0 72 0C86 52 50 6 50 6Z";
  function svg(id) {
    return '<svg viewBox="0 0 100 130"><defs><clipPath id="c' + id + '"><path d="' + DROP + '"/></clipPath><linearGradient id="g' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fe0f7"/><stop offset="1" stop-color="#0b8fc8"/></linearGradient></defs>' +
      '<g clip-path="url(#c' + id + ')"><g class="w"><g class="wv"><path fill="url(#g' + id + ')" d="M0 8Q12.5 0 25 8T50 8T75 8T100 8T125 8T150 8V150H0Z"/></g></g></g>' +
      '<path d="' + DROP + '" fill="none" stroke="#8de3f7" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="sh" d="M33 78c0-10 5-20 11-28" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/></svg>';
  }
  var css = "#nl{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:radial-gradient(circle at 50% 40%,#0b4a6e,#04283e 70%);opacity:1;visibility:visible;transition:opacity .35s ease,visibility .35s}" +
    "#nl.out{opacity:0;visibility:hidden;pointer-events:none}" +
    "#nl svg{width:92px;height:auto;overflow:visible;filter:drop-shadow(0 0 22px rgba(31,194,230,.45))}" +
    "#nl b{font:800 1.05rem/1 'Bricolage Grotesque',system-ui,sans-serif;letter-spacing:.28em;color:#cfeefa;text-indent:.28em;animation:nlt 1.9s ease-in-out infinite}" +
    ".nlk{position:fixed;z-index:99998;width:62px;height:62px;margin:-31px 0 0 -31px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#0b4a6e,#04283e);box-shadow:0 8px 28px rgba(4,40,62,.45),0 0 0 3px rgba(141,227,247,.35);display:grid;place-items:center;pointer-events:none;animation:nlpop .22s cubic-bezier(.2,1.4,.4,1) both}" +
    ".nlk svg{width:26px;height:auto;overflow:visible}" +
    "#nl .w,.nlk .w{animation:nlfill 1.5s cubic-bezier(.45,.05,.35,1) infinite}" +
    "#nl .wv,.nlk .wv{animation:nlwave 1.1s linear infinite}" +
    "#nl .sh,.nlk .sh{animation:nlsh 1.5s ease-in-out infinite}" +
    "#nl .w{animation:nlfill1 1.4s cubic-bezier(.45,.05,.35,1) both}" +
    "@keyframes nlfill1{from{transform:translateY(125px)}to{transform:translateY(24px)}}" +
    "@keyframes nlpop{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}" +
    "@keyframes nlfill{0%{transform:translateY(125px)}65%,100%{transform:translateY(24px)}}" +
    "@keyframes nlwave{to{transform:translateX(-50px)}}" +
    "@keyframes nlsh{0%,100%{opacity:.5}60%{opacity:1}}" +
    "@keyframes nlt{0%,100%{opacity:.55}60%{opacity:1}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var el = null;
  if (home) {
    el = document.createElement("div"); el.id = "nl"; el.setAttribute("aria-hidden", "true");
    el.innerHTML = svg("a") + "<b>DR NIYO</b>";
    var add = function () { document.body.insertBefore(el, document.body.firstChild) };
    if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
    /* the drop fills completely first (1.4s), then the loader leaves once the page is ready */
    var t0 = performance.now(), ready = false, hide = function () { setTimeout(function () { el.classList.add("out") }, Math.max(0, 1650 - (performance.now() - t0))) };
    if (document.readyState === "complete") hide(); else addEventListener("load", hide);
  }

  var chip = null;
  function drop(x, y) {
    if (chip) chip.remove();
    chip = document.createElement("div"); chip.className = "nlk"; chip.setAttribute("aria-hidden", "true"); chip.innerHTML = svg("b");
    x = Math.min(Math.max(x, 36), innerWidth - 36); y = Math.min(Math.max(y, 36), innerHeight - 36);
    chip.style.left = x + "px"; chip.style.top = y + "px";
    document.body.appendChild(chip);
    setTimeout(clear, 12000);
  }
  function clear() { if (chip) { chip.remove(); chip = null } }
  addEventListener("pageshow", function (e) { if (e.persisted) { clear(); if (el) el.classList.add("out") } });
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]"); if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    var u; try { u = new URL(a.href, location.href) } catch (x) { return }
    if (u.origin !== location.origin) return;
    if (u.pathname === location.pathname && u.search === location.search) return; /* same-page anchors */
    var x = e.clientX, y = e.clientY;
    if (!x && !y) { var r = a.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2 }
    drop(x, y);
  });
})();
