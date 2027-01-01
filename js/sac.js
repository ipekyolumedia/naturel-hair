/* Açılıştaki saç telleri: bir çizgiden büyür, hafifçe salınır. */
(function () {
  var c = document.getElementById("teller");
  if (!c || !c.getContext) return;
  var x = c.getContext("2d"), sakin = matchMedia("(prefers-reduced-motion: reduce)");
  var W, H, teller = [], bas = 0, gorunur = true, son = 0, hedef = 0, egim = 0, tohum;
  function r() { tohum = (tohum * 16807) % 2147483647; return tohum / 2147483647; }
  function taban(u) { return H * (0.97 - 0.10 * Math.sin(Math.PI * u) - 0.05 * u); }
  function kur() {
    var b = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    if (!b.width) return;
    W = b.width; H = b.height; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    tohum = 4271; teller = [];
    var dar = W < 800, n = dar ? 130 : 300;
    for (var i = 0; i < n; i++) {
      var u = (i + r()) / n, sag = dar ? 0.55 + 0.45 * u : Math.pow(Math.max(0, (u - 0.22) / 0.78), 1.25);
      var boy = H * (dar ? 0.21 : 0.80) * (0.10 + 0.90 * sag) * (0.55 + 0.45 * r());
      teller.push({ u: u, boy: boy, yat: (0.10 + 0.26 * r()) * boy, faz: r() * 6.28, gec: u * 0.9 + r() * 0.6,
        kal: 0.7 + r() * 1.5, ton: r(), sag: sag });
    }
  }
  function ciz(t, tam) {
    x.clearRect(0, 0, W, H); x.lineCap = "round";
    egim += (hedef - egim) * 0.05;
    for (var i = 0; i < teller.length; i++) {
      var s = teller[i], p = tam ? 1 : Math.min(1, Math.max(0, (t - s.gec) / 1.9));
      if (!p) continue;
      p = 1 - Math.pow(1 - p, 3);
      var bx = s.u * W, by = taban(s.u), sal = tam ? 0 : Math.sin(t * 0.7 + s.faz + s.u * 5) * s.boy * 0.025;
      var tx = bx + (s.yat + sal + egim * s.boy * 0.10) * p, ty = by - s.boy * p;
      x.beginPath(); x.moveTo(bx, by);
      x.bezierCurveTo(bx - s.boy * 0.07 * p, by - s.boy * 0.4 * p, bx + s.yat * 0.15 * p, by - s.boy * 0.75 * p, tx, ty);
      var a = 0.30 + 0.60 * s.sag;
      x.strokeStyle = s.ton > 0.82 ? "rgba(243,190,146," + a + ")" : s.ton > 0.42 ? "rgba(201,122,74," + a * 0.85 + ")" : "rgba(132,82,58," + a * 0.9 + ")";
      x.lineWidth = s.kal; x.stroke();
    }
    x.beginPath();
    for (var k = 0; k <= 60; k++) x.lineTo(k / 60 * W, taban(k / 60));
    x.strokeStyle = "rgba(237,160,105,.65)"; x.lineWidth = 1.2; x.stroke();
  }
  function dongu(z) {
    if (!gorunur || sakin.matches || document.hidden) { son = 0; return; }
    requestAnimationFrame(dongu);
    if (z - son < 30) return;
    if (son) bas += Math.min(0.1, (z - son) / 1000);
    son = z; ciz(bas, false);
  }
  function baslat() { if (sakin.matches) ciz(0, true); else if (!son) requestAnimationFrame(dongu); }
  kur(); baslat();
  var w0 = innerWidth;
  addEventListener("resize", function () { if (innerWidth === w0 && W < 800) return; w0 = innerWidth; kur(); if (sakin.matches) ciz(0, true); else ciz(bas, false); });
  addEventListener("pointermove", function (e) { hedef = (e.clientX / innerWidth - 0.5) * 2; }, { passive: true });
  document.addEventListener("visibilitychange", baslat);
  if (sakin.addEventListener) sakin.addEventListener("change", baslat);
  new IntersectionObserver(function (g) { gorunur = g[0].isIntersecting; if (gorunur) baslat(); }).observe(c);
})();
