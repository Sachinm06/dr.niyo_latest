/* Dr NIYO: water-theme effects (ambient bubbles, water-level gauge, ripples, card glow) */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  var body = document.body;

  /* ambient light + canvas bubbles */
  var c = document.createElement("div");
  c.className = "caustic";
  c.setAttribute("aria-hidden", "true");
  body.insertBefore(c, body.firstChild);

  if (!reduce) {
    var cv = document.createElement("canvas");
    cv.id = "fx";
    cv.setAttribute("aria-hidden", "true");
    body.insertBefore(cv, body.firstChild);
    var x = cv.getContext("2d"), W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2), P = [], run = true;
    var N = innerWidth < 700 ? 18 : 34;
    function size() {
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function mk(init) {
      return { x: Math.random() * W, y: init ? Math.random() * H : H + 20, r: 1.5 + Math.random() * 5, v: 0.15 + Math.random() * 0.5, s: Math.random() * 6.28, a: 0.15 + Math.random() * 0.35 };
    }
    size();
    for (var i = 0; i < N; i++) P.push(mk(true));
    addEventListener("resize", size);
    document.addEventListener("visibilitychange", function () { run = !document.hidden; if (run) loop(); });
    function loop() {
      if (!run) return;
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.y -= p.v; p.s += 0.015; p.x += Math.sin(p.s) * 0.35;
        if (p.y < -20) P[i] = mk(false);
        var g = x.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.3, 0, p.x, p.y, p.r);
        g.addColorStop(0, "rgba(255,255,255," + p.a + ")");
        g.addColorStop(1, "rgba(34,225,255," + p.a * 0.15 + ")");
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.fillStyle = g; x.fill();
        x.strokeStyle = "rgba(154,244,255," + p.a * 0.6 + ")"; x.lineWidth = 0.6; x.stroke();
      }
      requestAnimationFrame(loop);
    }
    loop();
  }

  /* water-level scroll gauge */
  var lv = document.createElement("div");
  lv.className = "level"; lv.setAttribute("aria-hidden", "true");
  lv.innerHTML = "<i></i>";
  body.appendChild(lv);
  var fill = lv.firstChild;
  function lvl() {
    var h = document.documentElement.scrollHeight - innerHeight;
    fill.style.height = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  }
  addEventListener("scroll", lvl, { passive: true }); lvl();

  /* water ripple on click/tap */
  if (!reduce) document.addEventListener("pointerdown", function (e) {
    var r = document.createElement("span");
    r.className = "rip"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
    body.appendChild(r);
    setTimeout(function () { r.remove(); }, 850);
  });

  /* cursor-follow glow on glass cards */
  if (fine) document.addEventListener("mousemove", function (e) {
    var t = e.target.closest && e.target.closest(".card");
    if (!t) return;
    var b = t.getBoundingClientRect();
    t.style.setProperty("--mx", e.clientX - b.left + "px");
    t.style.setProperty("--my", e.clientY - b.top + "px");
  }, { passive: true });
})();
