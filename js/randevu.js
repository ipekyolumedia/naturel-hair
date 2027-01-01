(function () {
  var A = window.AYAR, D = document, $ = function (i) { return D.getElementById(i); };
  var form = $("randevu-form"); if (!form) return;
  var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var adim = 1, tercih = [{}, {}], etkin = 0, ay;
  var iki = function (n) { return (n < 10 ? "0" : "") + n; };
  // Günler UTC öğlen olarak tutulur; ziyaretçinin saat dilimi takvimi kaydırmaz.
  function kod(d) { return d.getUTCFullYear() + "-" + iki(d.getUTCMonth() + 1) + "-" + iki(d.getUTCDate()); }
  function tarih(k) { return new Date(k + "T12:00:00Z"); }
  function simdi() { var t = new Date(Date.now() + 3 * 36e5); return { gun: t.toISOString().slice(0, 10), dk: t.getUTCHours() * 60 + t.getUTCMinutes() }; }
  function dk(s) { var p = s.split(":"); return p[0] * 60 + +p[1]; }
  function yaz(k) { var d = tarih(k); return d.getUTCDate() + " " + AY[d.getUTCMonth()] + " " + GUN[d.getUTCDay()]; }
  function saatler(k) {
    var s = A.saatler[tarih(k).getUTCDay()], n = simdi(), l = [];
    if (!s || A.tatiller.indexOf(k) > -1) return l;
    for (var m = dk(s[0]); m + A.gorusmeDk <= dk(s[1]); m += A.aralikDk)
      if (k !== n.gun || m >= n.dk + A.enErkenSaat * 60) l.push(iki(Math.floor(m / 60)) + ":" + iki(m % 60));
    return l;
  }
  function sinir() { var b = tarih(simdi().gun), s = new Date(b); s.setUTCDate(s.getUTCDate() + A.kacGun); return [kod(b), kod(s)]; }
  function deger(ad) { var e = form.querySelector("input[name=" + ad + "]:checked"); return e ? e.value : ""; }

  function takvim(odak) {
    var s = sinir(), ilk = new Date(Date.UTC(ay[0], ay[1], 1, 12)), bos = (ilk.getUTCDay() + 6) % 7, t = $("gunler");
    $("ay-adi").textContent = AY[ay[1]] + " " + ay[0];
    $("ay-geri").disabled = kod(ilk).slice(0, 7) <= s[0].slice(0, 7);
    $("ay-ileri").disabled = kod(ilk).slice(0, 7) >= s[1].slice(0, 7);
    t.replaceChildren();
    for (var i = 0; i < bos; i++) t.append(D.createElement("span"));
    for (var d = new Date(ilk); d.getUTCMonth() === ay[1]; d.setUTCDate(d.getUTCDate() + 1)) {
      var k = kod(d), b = D.createElement("button"), tatil = A.tatiller.indexOf(k) > -1;
      b.type = "button"; b.textContent = d.getUTCDate(); b.dataset.gun = k;
      var acik = k >= s[0] && k <= s[1] && saatler(k).length > 0;
      b.disabled = !acik; b.setAttribute("aria-label", yaz(k) + (acik ? "" : tatil ? ", resmî tatil" : ", seçilemez"));
      b.setAttribute("aria-pressed", String(tercih[etkin].gun === k));
      if (k === s[0]) b.classList.add("bugun");
      if (tercih[1 - etkin].gun === k) b.classList.add("diger");
      t.append(b);
    }
    if (odak) { var o = t.querySelector('[data-gun="' + odak + '"]'); if (o) o.focus(); }
  }
  function saatCiz(odak) {
    var k = tercih[etkin].gun, t = $("saat-liste"); t.replaceChildren();
    $("saat-baslik").textContent = k ? yaz(k) + " için saat" : "Önce takvimden gün seçin";
    if (k) saatler(k).forEach(function (s) {
      var b = D.createElement("button"); b.type = "button"; b.textContent = s; b.dataset.saat = s;
      b.setAttribute("aria-pressed", String(tercih[etkin].saat === s));
      b.disabled = tercih[1 - etkin].gun === k && tercih[1 - etkin].saat === s;
      t.append(b);
    });
    if (odak) { var o = t.querySelector('[data-saat="' + odak + '"]'); if (o) o.focus(); }
  }
  function tercihCiz() {
    [0, 1].forEach(function (i) {
      var b = $("tercih-" + i), p = tercih[i];
      b.setAttribute("aria-pressed", String(etkin === i));
      b.querySelector("span").textContent = p.saat ? yaz(p.gun) + ", " + p.saat : p.gun ? yaz(p.gun) + ", saat seçin" : i ? "İsteğe bağlı" : "Seçilmedi";
    });
    $("tercih-1").disabled = !tercih[0].saat; $("tercih-sil").hidden = !tercih[1].gun;
  }
  function ciz() { tercihCiz(); takvim(); saatCiz(); }

  function hata(m, alan) {
    $("r-hata").textContent = m || "";
    form.querySelectorAll("[aria-invalid]").forEach(function (e) { e.removeAttribute("aria-invalid"); });
    if (alan) { if (alan.matches("input[type=text],input[type=tel],input[type=checkbox]")) alan.setAttribute("aria-invalid", "true"); alan.focus(); }
    return !m;
  }
  function telTemiz() {
    var t = $("tel").value.replace(/[^\d+]/g, "");
    if (/^\+(?!90)\d{8,15}$/.test(t)) return t;
    t = t.replace(/^(\+90|0090|90(?=\d{10}$)|0)/, "");
    return /^[2-5]\d{9}$/.test(t) ? "0" + t.slice(0, 3) + " " + t.slice(3, 6) + " " + t.slice(6, 8) + " " + t.slice(8) : "";
  }
  function gecerli(n) {
    if (n === 1) {
      if (!deger("konu")) return hata("Görüşme konusunu seçin.", form.querySelector("[name=konu]"));
      if (!deger("sekil")) return hata("Yüz yüze mi, telefonla mı görüşmek istediğinizi seçin.", form.querySelector("[name=sekil]"));
    }
    if (n === 2) {
      if (!tercih[0].saat) { etkin = 0; ciz(); return hata(tercih[0].gun ? "1. tercih için bir saat seçin." : "Takvimden bir gün seçin.", $("tercih-0")); }
      if (tercih[1].gun && !tercih[1].saat) return hata("2. tercih için saat seçin ya da 2. tercihi kaldırın.", $("tercih-1"));
    }
    if (n === 3) {
      if ($("ad").value.trim().length < 3) return hata("Adınızı ve soyadınızı yazın.", $("ad"));
      if (!telTemiz()) return hata("Telefonu alan koduyla yazın. Örnek: 05xx xxx xx xx", $("tel"));
    }
    return hata("");
  }
  function satirlar() {
    var l = [["Konu", deger("konu")], ["Görüşme", deger("sekil")], ["1. tercih", yaz(tercih[0].gun) + ", " + tercih[0].saat]];
    if (tercih[1].saat) l.push(["2. tercih", yaz(tercih[1].gun) + ", " + tercih[1].saat]);
    return l.concat([["Ad soyad", $("ad").value.trim().replace(/\s+/g, " ")], ["Telefon", telTemiz()]]);
  }
  function mesaj() {
    return "Merhaba, ön görüşme randevusu istiyorum.\n\n" + satirlar().map(function (s) { return s[0] + ": " + s[1]; }).join("\n") + "\n\nUygun olan saati onaylar mısınız?";
  }
  function git(n, sessiz) {
    adim = n;
    form.querySelectorAll("fieldset[data-adim]").forEach(function (f) { f.hidden = +f.dataset.adim !== n; });
    D.querySelectorAll("#adimlar li").forEach(function (l, i) {
      l.classList.toggle("oldu", i + 1 < n);
      if (i + 1 === n) l.setAttribute("aria-current", "step"); else l.removeAttribute("aria-current");
    });
    $("geri").hidden = n === 1; $("ileri").hidden = n === 4; $("r-durum").textContent = "";
    if (n === 2) ciz();
    if (n === 4) {
      var o = $("ozet"); o.replaceChildren();
      satirlar().forEach(function (s) { var t = D.createElement("dt"), d = D.createElement("dd"); t.textContent = s[0]; d.textContent = s[1]; o.append(t, d); });
    }
    if (!sessiz) {
      form.querySelector('fieldset[data-adim="' + n + '"] legend').focus({ preventScroll: true });
      if ($("adimlar").getBoundingClientRect().top < 0) $("adimlar").scrollIntoView({ block: "start" });
    }
  }
  $("gunler").addEventListener("click", function (e) {
    var k = e.target.dataset.gun; if (!k) return;
    var p = tercih[etkin]; if (p.gun !== k) { p.gun = k; if (saatler(k).indexOf(p.saat) < 0) p.saat = ""; var q = tercih[1 - etkin]; if (q.gun === k && q.saat === p.saat) p.saat = ""; }
    hata(""); tercihCiz(); takvim(k); saatCiz();
  });
  $("saat-liste").addEventListener("click", function (e) {
    var s = e.target.dataset.saat; if (!s) return;
    tercih[etkin].saat = s; hata(""); tercihCiz(); saatCiz(s);
  });
  [0, 1].forEach(function (i) { $("tercih-" + i).addEventListener("click", function () { etkin = i; if (tercih[i].gun) ay = [+tercih[i].gun.slice(0, 4), tercih[i].gun.slice(5, 7) - 1]; ciz(); }); });
  $("tercih-sil").addEventListener("click", function () { tercih[1] = {}; etkin = 0; hata(""); ciz(); $("tercih-0").focus(); });
  function ayGit(f) { var d = new Date(Date.UTC(ay[0], ay[1] + f, 1)); ay = [d.getUTCFullYear(), d.getUTCMonth()]; takvim(); }
  $("ay-geri").addEventListener("click", function () { ayGit(-1); });
  $("ay-ileri").addEventListener("click", function () { ayGit(1); });
  $("geri").addEventListener("click", function () { hata(""); git(adim - 1); });
  form.addEventListener("submit", function (e) { e.preventDefault(); if (adim < 4 && gecerli(adim)) git(adim + 1); });
  function onay() { return $("kvkk").checked ? hata("") : hata("Devam etmek için aydınlatma metni onayını işaretleyin.", $("kvkk")); }
  $("r-wa").addEventListener("click", function () {
    if (!onay()) return;
    window.open(waLink(mesaj()), "_blank", "noopener");
    $("r-durum").textContent = "Mesajınız WhatsApp'ta hazır. Göndermeyi unutmayın; randevu, klinik onaylayınca kesinleşir.";
  });
  $("r-kopya").addEventListener("click", function () { if (onay()) kopyala(mesaj(), $("r-durum"), "Mesaj kopyalandı. WhatsApp'a ya da SMS'e yapıştırabilirsiniz."); });
  $("r-ics").addEventListener("click", function () {
    var b = new Date(tercih[0].gun + "T" + tercih[0].saat + ":00+03:00"), z = function (d) { return d.toISOString().replace(/[-:]|\.\d+/g, ""); };
    var yuz = deger("sekil") === "Yüz yüze", ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Naturel Hair//Randevu//TR", "BEGIN:VEVENT",
      "UID:" + z(b) + "@naturel-hair", "DTSTAMP:" + z(new Date()), "DTSTART:" + z(b), "DTEND:" + z(new Date(+b + A.gorusmeDk * 6e4)),
      "SUMMARY:Naturel Hair ön görüşme (teyit bekliyor)", "STATUS:TENTATIVE",
      "DESCRIPTION:Teyit bekliyor. Klinik onaylayınca kesinleşir.\\nTelefon: " + A.telefon.yazi,
      "LOCATION:" + (yuz ? A.adres.replace(/,/g, "\\,") : "Telefon görüşmesi"), "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
    var a = D.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = "naturel-hair-on-gorusme.ics"; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    $("r-durum").textContent = "Takvim dosyası “teyit bekliyor” notuyla indirildi.";
  });
  D.querySelectorAll("[data-konu]").forEach(function (a) {
    a.addEventListener("click", function () { var i = form.querySelector('[name=konu][value="' + a.dataset.konu + '"]'); if (i) i.checked = true; if (adim === 4) git(1, true); });
  });
  // İlk seçilebilir günün ayı
  var s = sinir(), g = tarih(s[0]); while (!saatler(kod(g)).length && kod(g) < s[1]) g.setUTCDate(g.getUTCDate() + 1);
  ay = [g.getUTCFullYear(), g.getUTCMonth()];
  git(1, true);
})();
