/* Фон: медленное «созвездие» точек. Уважает prefers-reduced-motion и ставится на паузу, когда вкладка скрыта. */
(function () {
  "use strict";
  var cv = document.getElementById("bg");
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext("2d");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)");
  var pts = [], W = 0, H = 0, dpr = 1, raf = null, last = 0;
  var mouse = { x: -9999, y: -9999 };
  var colLine = "rgba(10,108,140,.18)", colDot = "rgba(10,108,140,.3)";
  var LINK = 150;

  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    colLine = cs.getPropertyValue("--bg-line").trim() || colLine;
    colDot = cs.getPropertyValue("--bg-dot").trim() || colDot;
  }

  function seed() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.max(18, Math.min(80, Math.round(W * H / 24000)));
    pts = [];
    for (var i = 0; i < n; i++) {
      pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .16, vy: (Math.random() - .5) * .16 });
    }
  }

  function withAlpha(rgba, a) {
    var m = rgba.match(/rgba?\(([^)]+)\)/);
    if (!m) return rgba;
    var p = m[1].split(",").map(function (s) { return s.trim(); });
    var base = p.length > 3 ? parseFloat(p[3]) : 1;
    return "rgba(" + p[0] + "," + p[1] + "," + p[2] + "," + (base * a).toFixed(3) + ")";
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    var i, j, a, b, dx, dy, d;
    for (i = 0; i < pts.length; i++) {
      a = pts[i];
      for (j = i + 1; j < pts.length; j++) {
        b = pts[j]; dx = a.x - b.x; dy = a.y - b.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK) {
          ctx.strokeStyle = withAlpha(colLine, 1 - d / LINK);
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      dx = a.x - mouse.x; dy = a.y - mouse.y; d = Math.sqrt(dx * dx + dy * dy);
      if (d < LINK * 1.2) {
        ctx.strokeStyle = withAlpha(colLine, 1.4 * (1 - d / (LINK * 1.2)));
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.fillStyle = colDot;
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2); ctx.fill();
    }
  }

  function step(ts) {
    raf = requestAnimationFrame(step);
    if (ts - last < 33) return; // ~30 fps
    last = ts;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20;
      if (p.y < -20) p.y = H + 20; else if (p.y > H + 20) p.y = -20;
    }
    draw();
  }

  function start() {
    stop();
    if (reduce.matches || document.hidden) { draw(); return; }
    raf = requestAnimationFrame(step);
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }

  readColors(); seed(); start();
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { seed(); start(); }, 150); });
  window.addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  document.addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });
  document.addEventListener("visibilitychange", start);
  document.addEventListener("themechange", function () { readColors(); draw(); });
  if (reduce.addEventListener) reduce.addEventListener("change", start);
})();
