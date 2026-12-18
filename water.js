/* Floating realistic water droplets below the hero banner */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var hero = document.querySelector(".hero, .ihero"); if (!hero) return;
  var cv = document.createElement("canvas"); cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:0;transition:opacity .8s";
  document.body.insertBefore(cv, document.body.firstChild);
  var x = cv.getContext("2d"), W, H, P = [], dpr = Math.min(devicePixelRatio || 1, 2), N = innerWidth < 700 ? 14 : 26, on = false;

  /* one glass-like droplet sprite, drawn once, reused at any size */
  var S = 128, sp = document.createElement("canvas"); sp.width = sp.height = S;
  (function () {
    var c = sp.getContext("2d"), m = S / 2, r = S * .42, g;
    c.save(); c.shadowColor = "rgba(4,54,79,.28)"; c.shadowBlur = S * .08; c.shadowOffsetY = S * .035;
    c.beginPath(); c.arc(m, m, r, 0, 6.2832); c.fillStyle = "rgba(190,228,248,.10)"; c.fill(); c.restore();
    /* body: clear centre, tinted dense edge (refraction) */
    g = c.createRadialGradient(m, m * 1.05, r * .15, m, m, r);
    g.addColorStop(0, "rgba(255,255,255,.02)"); g.addColorStop(.62, "rgba(150,210,240,.16)");
    g.addColorStop(.88, "rgba(50,130,190,.45)"); g.addColorStop(1, "rgba(10,80,130,.75)");
    c.beginPath(); c.arc(m, m, r, 0, 6.2832); c.fillStyle = g; c.fill();
    /* inner dark ring on the lower side, light bent through the drop */
    g = c.createLinearGradient(0, m - r, 0, m + r);
    g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(.55, "rgba(4,54,79,0)"); g.addColorStop(1, "rgba(4,54,79,.22)");
    c.beginPath(); c.arc(m, m, r, 0, 6.2832); c.fillStyle = g; c.fill();
    /* bright caustic on the opposite side of the light */
    g = c.createRadialGradient(m + r * .38, m + r * .5, 0, m + r * .38, m + r * .5, r * .55);
    g.addColorStop(0, "rgba(255,255,255,.75)"); g.addColorStop(1, "rgba(255,255,255,0)");
    c.beginPath(); c.arc(m, m, r * .96, 0, 6.2832); c.fillStyle = g; c.fill();
    /* thin rim */
    c.beginPath(); c.arc(m, m, r - .5, 0, 6.2832); c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 1.8; c.stroke();
    /* window-style specular highlight and a small dot */
    c.save(); c.translate(m - r * .38, m - r * .42); c.rotate(-.7);
    c.beginPath(); c.ellipse(0, 0, r * .3, r * .15, 0, 0, 6.2832); c.fillStyle = "rgba(255,255,255,.95)"; c.fill(); c.restore();
    c.beginPath(); c.arc(m - r * .1, m - r * .62, r * .06, 0, 6.2832); c.fillStyle = "rgba(255,255,255,.8)"; c.fill();
  })();

  function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0) }
  function mk(first) {
    var d = Math.random(), far = d < .45;           /* depth: far drops are smaller, slower and fainter */
    var r = far ? 4 + Math.random() * 6 : 9 + Math.random() * 15;
    return { x: Math.random() * W, y: first ? Math.random() * H : H + r * 2, r: r, sq: .94 + Math.random() * .1,
      v: (far ? .12 : .22) + Math.random() * .3, s: Math.random() * 6.28, sw: .15 + Math.random() * .35,
      a: far ? .2 + Math.random() * .12 : .36 + Math.random() * .14 };
  }
  size(); for (var i = 0; i < N; i++) P.push(mk(true)); addEventListener("resize", size);
  function chk() { var show = hero.getBoundingClientRect().bottom < innerHeight * .35; if (show !== on) { on = show; cv.style.opacity = show ? 1 : 0 } }
  addEventListener("scroll", chk, { passive: true }); chk();
  (function loop() {
    if (on || cv.style.opacity !== "0") {
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < N; i++) {
        var p = P[i]; p.y -= p.v; p.s += .012; p.x += Math.sin(p.s) * p.sw;
        if (p.y < -p.r * 2) P[i] = mk(false);
        var d = p.r * 2.4; x.globalAlpha = p.a;
        x.drawImage(sp, p.x - d / 2, p.y - d / 2 * p.sq, d, d * p.sq);
      }
      x.globalAlpha = 1;
    }
    requestAnimationFrame(loop);
  })();
})();
