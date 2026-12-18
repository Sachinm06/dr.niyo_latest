/* Rising water drops below the hero banner */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var hero = document.querySelector(".hero, .ihero"); if (!hero) return;
  var cv = document.createElement("canvas"); cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:0;transition:opacity .6s";
  document.body.insertBefore(cv, document.body.firstChild);
  var x = cv.getContext("2d"), W, H, P = [], dpr = Math.min(devicePixelRatio || 1, 2), N = innerWidth < 700 ? 16 : 30, on = false;
  function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0) }
  function mk(i) { return { x: Math.random() * W, y: i ? Math.random() * H : H + 20, r: 3 + Math.random() * 6, v: .25 + Math.random() * .6, s: Math.random() * 6.28, a: .5 + Math.random() * .4 } }
  size(); for (var i = 0; i < N; i++) P.push(mk(true)); addEventListener("resize", size);
  function chk() { var show = hero.getBoundingClientRect().bottom < innerHeight * .35; if (show !== on) { on = show; cv.style.opacity = show ? 1 : 0 } }
  addEventListener("scroll", chk, { passive: true }); chk();
  (function loop() {
    if (on || cv.style.opacity !== "0") {
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < N; i++) {
        var p = P[i]; p.y -= p.v; p.s += .02; p.x += Math.sin(p.s) * .35; if (p.y < -20) P[i] = mk(false);
        x.beginPath(); x.moveTo(p.x, p.y - p.r * 1.7);
        x.quadraticCurveTo(p.x + p.r * 1.1, p.y, p.x, p.y + p.r);
        x.quadraticCurveTo(p.x - p.r * 1.1, p.y, p.x, p.y - p.r * 1.7);
        x.fillStyle = "rgba(11,110,168," + p.a * .55 + ")"; x.fill();
        x.strokeStyle = "rgba(255,255,255," + p.a + ")"; x.lineWidth = .8; x.stroke();
      }
    }
    requestAnimationFrame(loop);
  })();
})();
