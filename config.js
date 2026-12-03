/*
  EVARNİVA — WebÇizim Premium Gayrimenkul Web Sitesi
  Yeni müşteriye uyarlamak için öncelikle bu dosyayı düzenleyin.
  Renk, marka, metin, fotoğraf, hizmet, yorum, sayaç, iletişim ve form ayarları buradadır.
*/
window.SITE_CONFIG = {
  demo: true,
  brand: {
    name: "EVARNİVA",
    descriptor: "GAYRİMENKUL DANIŞMANLIĞI",
    logoLetter: "E",
    tagline: "Mutluluk, ailenizle aynı çatı altında.",
    heroSlides: [
      {
        eyebrow: "YENİ BİR BAŞLANGIÇ",
        titleLead: "Mutluluğunuzun",
        titleAccent: "yeni adresi.",
        description: "Her aileye ait bir hikâye, her hikâyeye yakışan bir yuva vardır. Sizin için doğru başlangıcı birlikte bulalım.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=88",
        imageAlt: "Gün batımında modern bir aile evi"
      },
      {
        eyebrow: "AİLENİZE AİT BİR HİKÂYE",
        titleLead: "Güzel anılar",
        titleAccent: "bir yuvada başlar.",
        description: "Sadece bir ev değil; huzurla yaşayacağınız, kendinizden izler taşıyan bir mekân hayal edin.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=88",
        imageAlt: "Sıcak tonlarda ferah bir evin iç mekânı"
      },
      {
        eyebrow: "GELECEĞE GÜVENLE",
        titleLead: "Hayalinizdeki yaşama",
        titleAccent: "bir adım daha.",
        description: "Konut, arsa ve ticari gayrimenkul kararlarınızda ihtiyaçlarınızı dinleyen bir danışmanlık yaklaşımı.",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2200&q=88",
        imageAlt: "Modern detaylara sahip aydınlık konut"
      }
    ],
    introEyebrow: "EVARNİVA'YI TANIYIN",
    introTitleLead: "Bir evden fazlası,",
    introTitleAccent: "birlikte yazılan bir hayat.",
    introText: "Yeni bir eve taşınmak, bir aile kurmak ya da geleceğe yatırım yapmak… Her kararın arkasında bir hayal ve emek var. Biz, gayrimenkul yolculuğunuzun her adımında sizi dinleyen, ihtiyaçlarınızı anlayan ve doğru karara ulaşmanız için yanınızda olan bir danışmanlık anlayışını benimsiyoruz.",
    introImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    introImageAlt: "Özenle tasarlanmış geniş ve aydınlık salon",
    introImageSecondary: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    introImageSecondaryAlt: "Modern ev mimarisinde zarif bir detay",
    introSignature: "Her güzel anı, bir yuva ile başlar."
  },

  theme: {
    navy: "#101B32",
    navySoft: "#1B2B49",
    navyLight: "#263653",
    navyDeep: "#0D172B",
    gold: "#D6BC8C",
    goldLight: "#E9D8B7",
    goldDeep: "#A98754",
    cream: "#F5F1E8",
    creamSoft: "#F6F2E9",
    textSoft: "#3E4A5D",
    white: "#FFFEFA",
    text: "#18243A",
    muted: "#737B88"
  },

  trustItems: [
    { icon: "⌂", label: "YAŞAM ODAKLI", title: "Ailenize uygun çözümler" },
    { icon: "◇", label: "AÇIK İLETİŞİM", title: "Şeffaf danışmanlık" },
    { icon: "✧", label: "GÜVENLE İLERLEYİN", title: "Her adımda yanınızda" }
  ],

  services: [
    {
      number: "01",
      title: "Konut alım ve satımı",
      description: "Doğru evi, doğru kararla bulun.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85",
      imageAlt: "Modern ve ferah konut salonu"
    },
    {
      number: "02",
      title: "Kiralama danışmanlığı",
      description: "Size uygun yaşam alanını keşfedin.",
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1100&q=85",
      imageAlt: "Sıcak tonlarda ev iç mekânı"
    },
    {
      number: "03",
      title: "Arsa ve arazi",
      description: "Geleceğe yönelik doğru adımlar atın.",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85",
      imageAlt: "Ufka uzanan doğal arazi"
    },
    {
      number: "04",
      title: "Ticari gayrimenkul",
      description: "İşiniz için doğru konumu seçin.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=85",
      imageAlt: "Modern ticari bina"
    }
  ],

  // DEMO: Aşağıdaki yorumlar gerçek müşteri değerlendirmesi değildir.
  testimonials: [
    {
      quote: "İlk görüşmeden son adıma kadar süreç çok anlaşılır ilerledi. Ne zaman soru sorsak açık ve ilgili bir yanıt aldık.",
      name: "Ayşe K. · Demo",
      detail: "Konut danışmanlığı · Örnek yorum",
      rating: 5
    },
    {
      quote: "İhtiyaçlarımızı dinleyip seçenekleri birlikte değerlendirdik. Yeni yaşam alanımıza karar vermek çok daha kolay oldu.",
      name: "Mehmet T. · Demo",
      detail: "Kiralama danışmanlığı · Örnek yorum",
      rating: 5
    },
    {
      quote: "İletişim düzenliydi ve her aşamada bilgilendirildik. Baştan sona güven veren bir deneyim yaşadık.",
      name: "Zeynep A. · Demo",
      detail: "Gayrimenkul danışmanlığı · Örnek yorum",
      rating: 5
    }
  ],

  // DEMO: Bu değerler yalnızca tasarımı göstermek için kullanılan temsili rakamlardır.
  stats: [
    { value: 12, suffix: "+", label: "Yıllık deneyim", note: "Demo verisi" },
    { value: 250, suffix: "+", label: "Mutlu müşteri", note: "Demo verisi" },
    { value: 500, suffix: "+", label: "Tamamlanan işlem", note: "Demo verisi" },
    { value: 15, suffix: "+", label: "Hizmet bölgesi", note: "Demo verisi" }
  ],

  contact: {
    // DEMO: Bu alanları müşteriye sunmadan önce gerçek firma bilgileriyle değiştirin.
    phone: "",
    phoneDisplay: "0 (212) XXX XX XX · Demo",
    whatsapp: "",
    whatsappDisplay: "05XX XXX XX XX · Demo",
    email: "",
    emailDisplay: "merhaba@evarniva.example",
    address: "Levent Mahallesi, Şişli / İstanbul · Örnek adres",
    hours: "Hafta içi 09.00–18.00 · Örnek saatler",
    instagram: "",
    facebook: "",
    linkedin: "",
    privacyUrl: ""
  },

  form: {
    /*
      Web3Forms Access Key:
      https://web3forms.com/ üzerinden müşteri adına anahtar oluşturun.
      Anahtarı buraya yazın. Anahtar, statik sitede istemci tarafında kullanılabilir.
    */
    web3formsAccessKey: "7cb7be5d-e741-45ca-917a-0f67a70d7f1f",
    subjectPrefix: "Web sitesi iletişim talebi",
    successMessage: "Mesajınız bize ulaştı. İlginiz için teşekkür ederiz.",
    errorMessage: "Mesajınız şu anda gönderilemedi. Lütfen telefon veya e-posta ile bize ulaşın."
  },

  footer: {
    note: "Yeni başlangıçlar, güzel anılar ve birlikte kurulan bir gelecek.",
    copyrightName: "EVARNİVA GAYRİMENKUL",
    creditText: "WebÇizim tarafından tasarlanmıştır."
  },

  seo: {
    title: "EVARNİVA | Mutluluk, ailenizle aynı çatı altında",
    description: "EVARNİVA Gayrimenkul — Ailenize uygun yaşam alanları ve gayrimenkul danışmanlığı.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85"
  }
};
