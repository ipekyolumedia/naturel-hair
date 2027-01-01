/* Fotoğraf rehberi. Kareler yalnızca bu sekmenin belleğinde durur; ağ isteği ve kayıt yoktur. */
(function () {
  var D = document, $ = function (i) { return D.getElementById(i); }, kok = $("rehber"); if (!kok) return;
  var ACI = {
    on: { ad: "Ön", ipucu: "Telefonu alnınızın hizasında tutun, baş dik, gözler karşıda. Saçınız alnınıza düşüyorsa geriye alın." },
    tepe: { ad: "Tepe", ipucu: "Başınızı öne eğin; telefon tepenizin tam üstünde, yere paralel olsun. Bu karede bir yakınınızdan yardım isteyin." },
    sag: { ad: "Sağ yan", ipucu: "Karşıya bakın, sağ kulağınız karenin ortasında olsun. Şakak ve ense aynı karede görünsün." },
    sol: { ad: "Sol yan", ipucu: "Karşıya bakın, sol kulağınız karenin ortasında olsun. Sağ yanla aynı mesafeden çekin." },
    arka: { ad: "Arka", ipucu: "Baş dik; iki kulağın arkası ve ense çizgisi görünsün. Bu karede bir yakınınızdan yardım isteyin." }
  };
  var KONU = {
    sac: { ad: "saç", acilar: ["on", "tepe", "sag", "sol", "arka"] },
    sakal: { ad: "sakal", acilar: ["on", "sag", "sol"], ipucu: { on: "Çeneniz hafif yukarıda, ağzınız kapalı; iki yanak da karede olsun.", sag: "Karşıya bakın; sağ favoriden çene ucuna kadar görünsün.", sol: "Karşıya bakın; sol favoriden çene ucuna kadar görünsün." } },
    kas: { ad: "kaş", acilar: ["on", "sag", "sol"], ipucu: { on: "İki kaş da karede, alın rahat, gözler açık. Kaş makyajını silin.", sag: "Başınızı hafif sola çevirin; sağ kaşın tamamı görünsün.", sol: "Başınızı hafif sağa çevirin; sol kaşın tamamı görünsün." } }
  };
  var konu = "sac", aci = "on", kare = {}, sira = 0;

  /* --- Çizimler --- */
  function teller(f, n) { var s = ""; for (var i = 0; i < n; i++) s += f(i / (n - 1), i); return '<path class="tel" d="' + s + '"/>'; }
  function cizim(a, k) {
    var s = "", bolge = "", PI = Math.PI;
    if (a === "on") {
      s = '<path d="M62 138C58 66 182 66 178 138c2 58-20 108-58 112-38-4-60-54-58-112z"/><path d="M62 146c-14-6-15 28 3 34M178 146c14-6 15 28-3 34M96 246v30M144 246v30"/>' +
        '<path class="ince" d="M120 158v30q0 6-7 6M104 214q16 8 32 0M84 150q10-7 20 0M136 150q10-7 20 0"/>' +
        '<path class="kas" d="M80 138q12-9 27-3M133 135q15-6 27 3"/>' +
        teller(function (u, i) { var q = PI * (1.04 + .92 * u), b = 1 - .25 * (i % 3), x = 120 + 55 * Math.cos(q), y = 120 + 28 * Math.sin(q); return "M" + x + " " + y + "q" + (-2 + 8 * u) + " " + (-18 * b) + " " + (14 + 8 * u) + " " + (-30 * b + 12 * u * u); }, 34);
      bolge = k === "sac" ? "M64 126C64 62 176 62 176 126Q120 78 64 126z" : k === "sakal" ? "M64 168q10 22 30 24 26-10 52 0 20-2 30-24-4 78-56 82-52-4-56-82z" : "M74 126h94v22H74z";
    } else if (a === "sag" || a === "sol") {
      s = '<path d="M176 128c2-44-28-66-64-64-42 2-66 34-62 78 3 30 14 42 12 62l-6 46M176 128l4 20 14 24-13 6 1 16-5 6 1 18c-2 12-18 14-38 10l-4 38"/>' +
        '<path d="M112 150c12-12 26 4 14 20-6 10-12 12-15 4"/><path class="ince" d="M158 150q8-5 14 0M168 206h10"/><path class="kas" d="M152 136q10-8 22-3"/>' +
        teller(function (u) { var q = PI * (.86 + 1.02 * u); return "M" + (110 + 40 * Math.cos(q)) + " " + (128 + 38 * Math.sin(q)) + "q" + 10 * Math.cos(q - .5) + " " + 10 * Math.sin(q - .5) + " " + 20 * Math.cos(q) + " " + 22 * Math.sin(q); }, 24);
      bolge = k === "sac" ? "M170 104C156 54 50 50 50 142c2 22 8 32 10 44l44-26 10-22 26-4z" : k === "sakal" ? "M130 168l10 20 42 6-4 30c-4 10-20 10-38 6l-16-30z" : "M146 124h34v20h-34z";
      if (a === "sol") return '<g transform="matrix(-1 0 0 1 240 0)">' + '<path class="bolge" d="' + bolge + '"/>' + s + "</g>";
    } else if (a === "tepe") {
      s = '<ellipse cx="120" cy="158" rx="64" ry="82"/><path d="M110 77l10-13 10 13M57 142c-13-2-13 32 0 32M183 142c13-2 13 32 0 32"/>' +
        teller(function (u, i) { var q = i * 2.4, r = 8 + 50 * Math.sqrt(u); return "M" + (124 + r * .78 * Math.cos(q)) + " " + (176 + r * (Math.sin(q) < 0 ? 1.05 : .8) * Math.sin(q)) + "q" + 8 * Math.cos(q + .4) + " " + 8 * Math.sin(q + .4) + " " + 13 * Math.cos(q + 1) + " " + 13 * Math.sin(q + 1); }, 52);
      bolge = "M120 82c34 0 58 34 58 76s-24 76-58 76-58-34-58-76 24-76 58-76z";
    } else {
      s = '<path d="M62 142C58 64 182 64 178 142c0 34-8 60-26 74v60M62 142c0 34 8 60 26 74v60M62 148c-14-6-15 28 4 34M178 148c14-6 15 28-4 34"/>' +
        teller(function (u, i) { var st = Math.floor(i / 11), v = (i % 11) / 10; return "M" + (st > 2 ? 86 + 68 * v : 72 + 96 * v) + " " + (100 + st * 32 - 14 * Math.sin(PI * v)) + "q" + (v - .5) * 4 + " 12 " + (.5 - v) * 10 + " 24"; }, 44);
      bolge = "M62 142C58 64 182 64 178 142c0 34-8 54-22 66q-36 14-72 0c-14-12-22-32-22-66z";
    }
    return '<path class="bolge" d="' + bolge + '"/>' + s;
  }
  function svg(a, k) { return '<svg viewBox="30 48 180 232" aria-hidden="true" focusable="false">' + cizim(a, k) + "</svg>"; }

  function eksik() { return KONU[konu].acilar.filter(function (a) { return !kare[a]; }); }
  function dolu() { return KONU[konu].acilar.filter(function (a) { return kare[a]; }); }
  function adlar(l) { return l.map(function (a) { return ACI[a].ad.toLocaleLowerCase("tr"); }).join(", "); }
  function boyut(b) { return b > 1048576 ? (b / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(b / 1024)) + " KB"; }

  function ciz() {
    var l = KONU[konu].acilar, k = kare[aci], i = l.indexOf(aci);
    $("f-serit").replaceChildren.apply($("f-serit"), l.map(function (a) {
      var li = D.createElement("li"), b = D.createElement("button"), r = D.createElement("span"), t = D.createElement("span");
      b.type = "button"; b.dataset.aci = a; b.setAttribute("aria-pressed", String(a === aci)); r.className = "kucuk";
      if (kare[a]) { var im = D.createElement("img"); im.src = kare[a].url; im.alt = ""; r.append(im); } else r.innerHTML = svg(a, konu);
      t.textContent = ACI[a].ad; var d = D.createElement("small"); d.textContent = kare[a] ? "Hazır" : "Eksik"; t.append(d);
      if (kare[a]) b.classList.add("hazir");
      b.append(r, t); li.append(b); return li;
    }));
    var v = $("f-vizor");
    if (k) { var g = D.createElement("img"); g.src = k.url; g.alt = ACI[aci].ad + " açıdan seçtiğiniz fotoğraf"; v.replaceChildren(g); } else v.innerHTML = svg(aci, konu);
    $("f-baslik").textContent = ACI[aci].ad + " (" + (i + 1) + "/" + l.length + ")";
    $("f-ipucu").textContent = (KONU[konu].ipucu || {})[aci] || ACI[aci].ipucu;
    $("f-sec-yazi").textContent = k ? "Yeniden çek ya da seç" : "Fotoğraf çek ya da seç";
    $("f-bilgi").textContent = k ? boyut(k.eski) + " → " + boyut(k.blob.size) + ". Konum ve cihaz bilgisi silindi." : "";
    $("f-isik").textContent = k ? k.uyari : ""; $("f-sil").hidden = !k;
    var e = eksik(), d = dolu();
    $("f-gonder").hidden = !d.length;
    $("f-eksik").textContent = e.length ? "Eksik açı: " + adlar(e) + ". Tamamlarsanız klinik sizden yeniden fotoğraf istemek zorunda kalmaz." : "Bütün açılar tamam.";
    $("f-eksik").classList.toggle("tamam", !e.length);
  }
  function sec(a, odak) { aci = a; ciz(); if (odak) { var b = kok.querySelector('[data-aci="' + a + '"]'); if (b) b.focus({ preventScroll: true }); } }
  function goster() { var v = $("f-vizor"); if (v.getBoundingClientRect().top < 0) v.scrollIntoView({ block: "start" }); }
  function sil(a) { if (kare[a]) { URL.revokeObjectURL(kare[a].url); delete kare[a]; } }

  function isikOlc(c) {
    var k = D.createElement("canvas"); k.width = k.height = 32; var x = k.getContext("2d", { willReadFrequently: true });
    x.drawImage(c, 0, 0, 32, 32); var p = x.getImageData(0, 0, 32, 32).data, t = 0;
    for (var i = 0; i < p.length; i += 4) t += .3 * p[i] + .59 * p[i + 1] + .11 * p[i + 2];
    t /= 1024; return t < 60 ? "Kare karanlık görünüyor. Pencereye dönüp yeniden deneyin." : t > 225 ? "Kare fazla parlak görünüyor. Flaşı kapatıp yeniden deneyin." : "";
  }
  async function ac(f) {
    if (window.createImageBitmap) try { return await createImageBitmap(f, { imageOrientation: "from-image" }); } catch (e) {}
    var u = URL.createObjectURL(f), i = new Image(); i.src = u; try { await i.decode(); } finally { URL.revokeObjectURL(u); } return i;
  }
  $("f-dosya").addEventListener("change", async function () {
    var f = this.files[0], a = aci, benim = ++sira; this.value = ""; if (!f) return;
    $("f-durum").textContent = "Fotoğraf cihazınızda hazırlanıyor…";
    try {
      var r = await ac(f), w = r.naturalWidth || r.width, h = r.naturalHeight || r.height, o = Math.min(1, 1600 / Math.max(w, h));
      var c = D.createElement("canvas"); c.width = Math.round(w * o); c.height = Math.round(h * o);
      // Tuvale çizip yeniden kodlamak EXIF bilgisini (konum, cihaz, tarih) tamamen atar.
      c.getContext("2d").drawImage(r, 0, 0, c.width, c.height); if (r.close) r.close();
      var b = await new Promise(function (t) { c.toBlob(t, "image/jpeg", .85); }); if (!b) throw 0;
      if (benim !== sira) return;
      sil(a);
      kare[a] = { blob: b, url: URL.createObjectURL(b), eski: f.size, uyari: isikOlc(c) || (Math.min(w, h) < 600 ? "Fotoğrafın çözünürlüğü düşük. Mümkünse telefonun kamerasıyla yeniden çekin." : "") };
      $("f-onay").checked = false;
      var e = eksik(); $("f-durum").textContent = ACI[a].ad + " karesi hazır." + (e.length ? "" : " Bütün açılar tamam.");
      ciz();
    } catch (x) { $("f-durum").textContent = "Bu dosya açılamadı. JPG ya da PNG bir fotoğraf deneyin."; }
  });
  $("f-serit").addEventListener("click", function (e) { var b = e.target.closest("[data-aci]"); if (b) { $("f-durum").textContent = ""; sec(b.dataset.aci, true); goster(); } });
  $("f-sonraki").addEventListener("click", function () {
    var l = KONU[konu].acilar, i = l.indexOf(aci), n = l.slice(i + 1).concat(l.slice(0, i)), e = n.filter(function (a) { return !kare[a]; });
    $("f-durum").textContent = ""; sec(e[0] || n[0]);  goster();
  });
  $("f-sil").addEventListener("click", function () { sil(aci); ciz(); $("f-durum").textContent = ACI[aci].ad + " karesi silindi."; $("f-dosya").focus(); });
  $("f-hepsi").addEventListener("click", function () { sira++; Object.keys(kare).forEach(sil); $("f-onay").checked = false; sec(KONU[konu].acilar[0]); $("f-durum").textContent = "Bütün kareler bu sayfadan silindi."; $("f-dosya").focus(); });
  kok.querySelectorAll("[name=f-konu]").forEach(function (r) {
    r.addEventListener("change", function () { sira++; Object.keys(kare).forEach(sil); $("f-onay").checked = false; konu = r.value; aci = "on"; $("f-durum").textContent = ""; ciz(); });
  });

  function dosyalar() { return dolu().map(function (a) { return new File([kare[a].blob], "naturel-hair-" + KONU[konu].acilar.indexOf(a) + "-" + a + ".jpg", { type: "image/jpeg" }); }); }
  function metin() { var e = eksik(); return "Merhaba, ön görüşme için " + KONU[konu].ad + " bölgesi fotoğraflarımı paylaşıyorum. Açılar: " + adlar(dolu()) + "." + (e.length ? " Eksik: " + adlar(e) + "." : ""); }
  function onay() {
    var o = $("f-onay").checked; $("f-hata").textContent = o ? "" : "Fotoğrafları paylaşmak için önce onay kutusunu işaretleyin.";
    if (!o) $("f-onay").focus(); return o;
  }
  $("f-onay").addEventListener("change", function () { $("f-hata").textContent = ""; });
  var paylasir = false;
  try { paylasir = !!(navigator.canShare && navigator.canShare({ files: [new File(["x"], "x.jpg", { type: "image/jpeg" })] })); } catch (e) {}
  $("f-paylas").hidden = !paylasir; $("f-nasil").textContent = paylasir
    ? "Önce sohbeti açıp hazır mesajı gönderin. Sonra buraya dönüp “Fotoğrafları paylaş”a dokunun ve listeden WhatsApp'ta aynı sohbeti seçin."
    : "Temizlenmiş kareleri indirin, sohbeti açıp hazır mesajı gönderin ve fotoğrafları sohbete ekleyin.";
  $("f-sohbet").addEventListener("click", function () { if (onay()) window.open(waLink(metin()), "_blank", "noopener"); });
  $("f-paylas").addEventListener("click", async function () {
    if (!onay()) return;
    try { await navigator.share({ files: dosyalar(), text: metin() }); $("f-durum2").textContent = "Paylaşım ekranı kapandı. Fotoğrafların sohbete ulaştığını kontrol edin."; }
    catch (e) { if (e.name !== "AbortError") $("f-durum2").textContent = "Paylaşım açılamadı. Kareleri indirip sohbete ekleyebilirsiniz."; }
  });
  $("f-indir").addEventListener("click", function () {
    if (!onay()) return;
    dosyalar().forEach(function (f, i) { setTimeout(function () { var a = D.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); }, i * 350); });
    $("f-durum2").textContent = "Kareler cihazınıza indiriliyor. Ortak bir bilgisayardaysanız işiniz bitince silin.";
  });
  ciz();
})();
