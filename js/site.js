(function () {
  var A = window.AYAR, D = document;
  window.waLink = function (m) { return "https://wa.me/" + A.whatsapp + (m ? "?text=" + encodeURIComponent(m) : ""); };
  window.kopyala = function (metin, durum, tamam) {
    function yedek() {
      var t = D.createElement("textarea"); t.value = metin; t.setAttribute("readonly", ""); t.className = "gizli";
      D.body.appendChild(t); t.select(); var ok = false; try { ok = D.execCommand("copy"); } catch (e) {} t.remove();
      durum.textContent = ok ? tamam : "Kopyalanamadı. Metni elle seçip kopyalayabilirsiniz.";
    }
    if (navigator.clipboard) navigator.clipboard.writeText(metin).then(function () { durum.textContent = tamam; }, yedek); else yedek();
  };
  function hepsi(s, f) { Array.prototype.forEach.call(D.querySelectorAll(s), f); }
  function dis(a, u) { a.href = u; a.target = "_blank"; a.rel = "noopener"; }
  hepsi("[data-wa]", function (a) { dis(a, waLink(a.dataset.wa || "Merhaba, ön görüşme hakkında bilgi almak istiyorum.")); });
  hepsi("[data-tel]", function (a) { a.href = "tel:" + A[a.dataset.tel].ara; if (!a.hasAttribute("data-sade")) a.textContent = A[a.dataset.tel].yazi; });
  hepsi("[data-git]", function (a) { dis(a, A[a.dataset.git]); });

  var ol = D.getElementById("saatler");
  if (ol) {
    var ad = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"], grup = [];
    [1, 2, 3, 4, 5, 6, 0].forEach(function (g) {
      var s = A.saatler[g] ? A.saatler[g].join("–") : "Kapalı", o = grup[grup.length - 1];
      if (o && o.s === s) o.b = g; else grup.push({ a: g, b: g, s: s });
    });
    grup.forEach(function (g) {
      var t = D.createElement("dt"), d = D.createElement("dd");
      t.textContent = g.a === g.b ? ad[g.a] : ad[g.a] + " – " + ad[g.b]; d.textContent = g.s; ol.append(t, d);
    });
  }
  var hb = D.getElementById("harita-ac");
  if (hb) hb.addEventListener("click", function () {
    var f = D.createElement("iframe"); f.src = A.harita; f.title = "Naturel Hair konumu, Google Haritalar"; f.setAttribute("allowfullscreen", "");
    hb.parentNode.replaceChildren(f); f.focus();
  });
  var sabit = D.getElementById("sabit");
  if (sabit && window.IntersectionObserver) {
    var g = {}, hd = [D.querySelector(".acilis"), D.getElementById("randevu"), D.getElementById("rehber"), D.querySelector("footer")];
    var io = new IntersectionObserver(function (l) {
      l.forEach(function (e) { g[hd.indexOf(e.target)] = e.isIntersecting; });
      sabit.classList.toggle("sakli", !!(g[0] || g[1] || g[2] || g[3]));
    });
    hd.forEach(function (e) { if (e) io.observe(e); });
  }
})();
