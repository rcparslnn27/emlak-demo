/* ============================================================
   OFİS BİLGİLERİ — Her müşteri için yalnızca bu dosyayı düzenleyin.
   ============================================================ */
const OFIS = {
  ad: "Demo Emlak",
  sehir: "İstanbul",
  pafta: "24-B",
  slogan: "Gayrimenkul danışmanlığı",
  tel: "+90 212 000 00 00",
  wa: "905320000000",            // başında + olmadan, ülke koduyla
  adres: "Örnek Mah. Deneme Cad. No: 12, Kadıköy / İstanbul",
  saat: "Pzt–Cmt 09.00–19.00",
  vurgu: null                    // örn. "#b8472a" — boş bırakırsanız varsayılan renk
};

/* tip: satilik | kiralik — fiyat TL (kiralıkta aylık) */
const ILANLAR = [
  { id: 1, tip: "satilik", tur: "Daire",  baslik: "Deniz manzaralı 3+1 daire",     konum: "Caddebostan",  m2: 145, oda: "3+1", fiyat: 14500000, ada: 124, parsel: 7,  not: "Asansörlü, kapalı otoparklı, 2018 yapımı." },
  { id: 2, tip: "kiralik", tur: "Daire",  baslik: "Metroya yakın 2+1 eşyalı daire", konum: "Acıbadem",     m2: 90,  oda: "2+1", fiyat: 48000,    ada: 301, parsel: 12, not: "Eşyalı, aidat dahil değildir." },
  { id: 3, tip: "satilik", tur: "Villa",  baslik: "Bahçeli müstakil villa",        konum: "Çengelköy",    m2: 320, oda: "5+2", fiyat: 62000000, ada: 88,  parsel: 3,  not: "Havuzlu, 600 m² arsa içinde." },
  { id: 4, tip: "satilik", tur: "Arsa",   baslik: "İmarlı köşe parsel",            konum: "Şile",         m2: 780, oda: "—",   fiyat: 9800000,  ada: 15,  parsel: 21, not: "Konut imarlı, yola cepheli." },
  { id: 5, tip: "kiralik", tur: "İşyeri", baslik: "Cadde üzeri dükkân",            konum: "Bağdat Cad.",  m2: 110, oda: "—",   fiyat: 120000,   ada: 410, parsel: 5,  not: "Giriş + asma kat, vitrinli." },
  { id: 6, tip: "satilik", tur: "Daire",  baslik: "Yatırımlık 1+1 daire",          konum: "Kozyatağı",    m2: 55,  oda: "1+1", fiyat: 5200000,  ada: 267, parsel: 9,  not: "Kiracılı, güncel kira 28.000 ₺." },
  { id: 7, tip: "kiralik", tur: "Daire",  baslik: "Bahçe katı 3+1 aile dairesi",   konum: "Göztepe",      m2: 130, oda: "3+1", fiyat: 65000,    ada: 199, parsel: 14, not: "Site içinde, çocuk parkı mevcut." },
  { id: 8, tip: "satilik", tur: "İşyeri", baslik: "Plaza katı ofis",               konum: "Maltepe",      m2: 240, oda: "—",   fiyat: 21000000, ada: 52,  parsel: 2,  not: "Otopark ve güvenlik dahil." }
];
