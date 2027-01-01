/* NATUREL HAIR: TEK AYAR DOSYASI
   Telefon, WhatsApp, saatler ve tatiller yalnızca buradan değişir. */
window.AYAR = {
  // Google'daki düğme 0554 345 36 30'a (İzmir ofisi) gidiyor; klinik teyit edince yalnızca bu satırı değiştirin.
  whatsapp: "905057764280",
  telefon: { ara: "+905057764280", yazi: "0505 776 42 80" },
  sabit: { ara: "+903122124242", yazi: "0312 212 42 42" },
  instagram: "https://www.instagram.com/naturelhairturkey/",
  yolTarifi: "https://www.google.com/maps/dir/?api=1&destination=39.9208026,32.8264259",
  googleYorum: "https://maps.app.goo.gl/sF5XMpjRKZ9dh41j9",
  harita: "https://www.google.com/maps?q=Sa%C3%A7+Ekimi+Naturel+Hair,+A%C5%9Fkabat+Cd.+No:42,+%C3%87ankaya&ll=39.9208026,32.8264259&z=17&hl=tr&output=embed",
  adres: "Yukarı Bahçelievler Mah., Aşkabat Cd. No:42, 06490 Çankaya, Ankara",

  // 0 Pazar … 6 Cumartesi. Kaynak: Google Haritalar, 2027-01-01. null = kapalı
  saatler: {
    0: null,
    1: ["09:00", "18:30"], 2: ["09:00", "18:30"], 3: ["09:00", "18:30"],
    4: ["09:00", "18:30"], 5: ["09:00", "18:30"], 6: ["09:00", "18:30"]
  },
  aralikDk: 30,       // saat seçenekleri arası
  gorusmeDk: 30,      // takvim dosyasındaki süre
  enErkenSaat: 2,     // bugün için en az kaç saat sonrası
  kacGun: 60,         // kaç gün ileriye randevu istenebilir

  // Resmî tatiller: takvimde seçilemez, telefonla sorulur.
  tatiller: [
    "2027-01-01", "2027-03-10", "2027-03-11", "2027-03-12", "2027-04-23", "2027-05-01",
    "2027-05-16", "2027-05-17", "2027-05-18", "2027-05-19", "2027-07-15", "2027-08-30", "2027-10-29", "2028-01-01"
  ]
};
