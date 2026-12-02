/*
 * WEBÇİZİM — EMLAK SİTESİ MÜŞTERİ AYARLARI
 * Her yeni müşteri için öncelikle bu dosyayı düzenleyin.
 * İlanları eklemek/değiştirmek için listings dizisini kullanın.
 * Bu dosyada yalnızca herkese açık site bilgileri bulunmalıdır.
 */
window.SITE_CONFIG = {
  demo: true,
  brand: {
    name: "MİRA GAYRİMENKUL",
    shortName: "MİRA",
    descriptor: "SEÇKİN GAYRİMENKUL DANIŞMANLIĞI",
    tagline: "İyi yaşam, doğru adresle başlar.",
    logoText: "M",
    heroKicker: "İSTANBUL · SEÇKİN PORTFÖY",
    heroTitle: "İyi yaşam, doğru <em>adresle</em> başlar.",
    heroText: "Her mülkün bir hikâyesi, her kararın bir değeri var. Size yalnızca bir adres değil, yeni bir yaşamın kapısını aralıyoruz.",
    heroImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90",
    aboutTitle: "Bir mülkten fazlası. <em>Yeni bir başlangıç.</em>",
    aboutText: "Gayrimenkul kararlarının yalnızca metrekarelerden ibaret olmadığını biliyoruz. İhtiyacınızı dinliyor, seçenekleri özenle değerlendiriyor ve doğru karara giden yolda yanınızda oluyoruz."
  },
  theme: {
    ink: "#18231f",
    inkSoft: "#26352f",
    paper: "#f4f1e9",
    paperLight: "#fbfaf6",
    accent: "#b58a5a",
    muted: "#777a70"
  },
  form: {
    // Her müşteri kendi Web3Forms hesabından aldığı Access Key'i buraya eklemelidir.
    // Access Key herkese açık form anahtarıdır; gizli API şifresi değildir.
    web3formsAccessKey: "7cb7be5d-e741-45ca-917a-0f67a70d7f1f"
  },
  contact: {
    phone: "",
    whatsapp: "",
    email: "",
    address: "Nişantaşı, Şişli / İstanbul",
    mapQuery: "Nişantaşı, Şişli, İstanbul",
    hours: "Pazartesi – Cumartesi · 09.00 – 18.00",
    instagram: "",
    facebook: ""
  },
  areas: [
    { name: "Nişantaşı", note: "Şehirli ve zamansız", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85" },
    { name: "Boğaz Hattı", note: "Manzara ve ayrıcalık", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85" },
    { name: "Ege Kıyıları", note: "Sakin ve doğal yaşam", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85" }
  ],
  listings: [
    {
      id: "urla-villa",
      code: "MR-001",
      title: "Zeytin ağaçları arasında çağdaş villa",
      deal: "sale",
      type: "Villa",
      city: "İzmir",
      district: "Urla",
      neighborhood: "Demircili",
      price: 24500000,
      area: 280,
      rooms: "5+1",
      baths: 3,
      floor: "Müstakil",
      featured: true,
      cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=88",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=88",
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=88"
      ],
      description: "Bu alan örnek portföy içeriğidir. Gerçek mülk bilgileri, görseller ve açıklama müşteri tesliminde güncellenmelidir."
    },
    {
      id: "nisantasi-residence",
      code: "MR-002",
      title: "Şehrin merkezinde dingin bir rezidans",
      deal: "sale",
      type: "Daire",
      city: "İstanbul",
      district: "Şişli",
      neighborhood: "Nişantaşı",
      price: 18900000,
      area: 165,
      rooms: "3+1",
      baths: 2,
      floor: "7 / 12",
      featured: true,
      cover: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=88",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=88"
      ],
      description: "Bu alan örnek portföy içeriğidir. Gerçek mülk bilgileri, görseller ve açıklama müşteri tesliminde güncellenmelidir."
    },
    {
      id: "bodrum-house",
      code: "MR-003",
      title: "Ege ışığını içine alan yalın yaşam",
      deal: "sale",
      type: "Villa",
      city: "Muğla",
      district: "Bodrum",
      neighborhood: "Gümüşlük",
      price: 32750000,
      area: 340,
      rooms: "5+2",
      baths: 4,
      floor: "Müstakil",
      featured: true,
      cover: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=88",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=88"
      ],
      description: "Bu alan örnek portföy içeriğidir. Gerçek mülk bilgileri, görseller ve açıklama müşteri tesliminde güncellenmelidir."
    },
    {
      id: "kadikoy-apartment",
      code: "MR-004",
      title: "Işık alan ferah şehir dairesi",
      deal: "rent",
      type: "Daire",
      city: "İstanbul",
      district: "Kadıköy",
      neighborhood: "Caddebostan",
      price: 68000,
      area: 145,
      rooms: "3+1",
      baths: 2,
      floor: "4 / 8",
      featured: false,
      cover: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=88",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=88"
      ],
      description: "Bu alan örnek portföy içeriğidir. Gerçek mülk bilgileri, görseller ve açıklama müşteri tesliminde güncellenmelidir."
    },
    {
      id: "besiktas-loft",
      code: "MR-005",
      title: "Modern detaylarla tasarlanmış loft",
      deal: "rent",
      type: "Loft",
      city: "İstanbul",
      district: "Beşiktaş",
      neighborhood: "Akatlar",
      price: 92000,
      area: 118,
      rooms: "2+1",
      baths: 2,
      floor: "5 / 9",
      featured: false,
      cover: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=88",
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=88"
      ],
      description: "Bu alan örnek portföy içeriğidir. Gerçek mülk bilgileri, görseller ve açıklama müşteri tesliminde güncellenmelidir."
    },
    {
      id: "cesme-land",
      code: "MR-006",
      title: "Doğayla iç içe yatırım arazisi",
      deal: "sale",
      type: "Arsa",
      city: "İzmir",
      district: "Çeşme",
      neighborhood: "Reisdere",
      price: 11750000,
      area: 920,
      rooms: "",
      baths: 0,
      floor: "—",
      featured: false,
      cover: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=88"
      ],
      description: "Bu alan örnek portföy içeriğidir. Gerçek mülk bilgileri, görseller ve açıklama müşteri tesliminde güncellenmelidir."
    }
  ]
};
