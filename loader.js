/* Water-drop loader (landing page only).
   Animation is driven by JavaScript (requestAnimationFrame + SVG transform attributes), not CSS-on-SVG,
   so it behaves the same in Safari (iOS), Chrome (Android), Firefox and desktop browsers.
   The drop always fills completely, holds a moment, then the loader leaves once the page is ready. */
(function () {
  window.__nlActive = true;
  var FILL = 2000, HOLD = 600, MAXWAIT = 7000;
  var DROP = "M50 6C50 6 14 52 14 84a36 36 0 0 0 72 0C86 52 50 6 50 6Z";
  var el = document.createElement("div"); el.id = "nl"; el.setAttribute("aria-hidden", "true");
  el.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%;z-index:2147483000;background:#04283e;background:radial-gradient(circle at 50% 40%,#0b4a6e,#04283e 70%);display:-webkit-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;opacity:1;-webkit-transition:opacity .45s ease;transition:opacity .45s ease;-webkit-touch-callout:none;touch-action:none";
  el.innerHTML = '<svg viewBox="0 0 100 130" width="92" height="120" style="overflow:visible;display:block"><defs><clipPath id="nlc"><path d="' + DROP + '"/></clipPath><linearGradient id="nlg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fe0f7"/><stop offset="1" stop-color="#0b8fc8"/></linearGradient></defs>' +
    '<g clip-path="url(#nlc)"><g id="nlw" transform="translate(0 125)"><g id="nlv" transform="translate(0 0)"><path fill="url(#nlg)" d="M0 8Q12.5 0 25 8T50 8T75 8T100 8T125 8T150 8V150H0Z"/></g></g></g>' +
    '<path d="' + DROP + '" fill="none" stroke="#8de3f7" stroke-width="3" stroke-linejoin="round"/>' +
    '<path id="nls" d="M33 78c0-10 5-20 11-28" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/></svg>' +
    '<div id="nlt" style="margin-top:22px;padding-left:.28em;font:800 17px/1 \'Bricolage Grotesque\',-apple-system,BlinkMacSystemFont,\'Helvetica Neue\',Arial,sans-serif;letter-spacing:.28em;color:#cfeefa">DR NIYO</div>';
  var root = document.documentElement, prevOverflow = "";
  var mounted = false;
  function mount() {
    if (mounted || !document.body) return; mounted = true;
    document.body.insertBefore(el, document.body.firstChild);
    prevOverflow = root.style.overflow; root.style.overflow = "hidden";
  }
  mount(); if (!mounted) document.addEventListener("DOMContentLoaded", mount);

  var vt = 0, last = 0, started = 0, ready = document.readyState === "complete", done = false, doneAt = 0;
  function onReady() { ready = true }
  if (!ready) window.addEventListener("load", onReady);
  function finish() {
    if (done) return; done = true;
    el.style.opacity = "0";
    /* let the banner animation start as the loader fades */
    setTimeout(function () { window.__nlDone = true; try { window.dispatchEvent(new Event("nl:done")) } catch (x) { var ev = document.createEvent("Event"); ev.initEvent("nl:done", true, true); window.dispatchEvent(ev) } }, 200);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); root.style.overflow = prevOverflow }, 520);
  }
  /* page restored from the back/forward cache: no loader needed */
  window.addEventListener("pageshow", function (e) { if (e.persisted) finish() });

  var w, v, s, t;
  function ease(x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2 }
  function frame() {
    if (done) return;
    mount();
    w = w || document.getElementById("nlw"); v = v || document.getElementById("nlv"); s = s || document.getElementById("nls"); t = t || document.getElementById("nlt");
    /* the clock starts at the first frame actually shown, and a stalled frame never skips the animation */
    var now = Date.now(); if (!started) { started = now; last = now }
    var dt = Math.min(now - last, 250); last = now; vt += dt;
    var e = vt, p = Math.min(1, e / FILL);
    if (w) {
      w.setAttribute("transform", "translate(0 " + (125 - 101 * ease(p)).toFixed(2) + ")");
      v.setAttribute("transform", "translate(" + (-((e / 1100) % 1) * 50).toFixed(2) + " 0)");
      s.setAttribute("opacity", (.55 + .4 * Math.sin(e / 260)).toFixed(2));
      t.style.opacity = (.7 + .3 * Math.sin(e / 300)).toFixed(2);
    }
    if (p >= 1 && !doneAt) doneAt = vt;
    if ((ready && doneAt && vt - doneAt >= HOLD) || now - started >= MAXWAIT) { finish(); return }
    (window.requestAnimationFrame || function (f) { return setTimeout(f, 16) })(frame);
  }
  frame();
  /* safety net in case animation frames are paused (background tab) */
  setTimeout(function () { if (!done) finish() }, MAXWAIT + 800);
})();
