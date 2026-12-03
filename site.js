(() => {
  "use strict";

  const CONFIG = window.SITE_CONFIG || {};
  const BRAND = CONFIG.brand || {};
  const CONTACT = CONFIG.contact || {};
  const FORM = CONFIG.form || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const app = $("#app");

  const escapeHtml = value => String(value == null ? "" : value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const safeWebUrl = value => {
    const raw = String(value || "").trim();
    if (!raw) return "";
    try {
      const url = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch (_) {
      return "";
    }
  };

  const phoneDigits = value => String(value || "").replace(/\D/g, "");
  const isUsablePhone = value => {
    const digits = phoneDigits(value);
    return digits.length >= 10 && digits.length <= 15 && !/[xX]/.test(String(value || ""));
  };
  const normalizedPhone = value => {
    let digits = phoneDigits(value);
    if (digits.startsWith("00")) digits = digits.slice(2);
    if (digits.startsWith("0")) digits = "90" + digits.slice(1);
    if (digits.length === 10) digits = "90" + digits;
    return digits;
  };
  const telUrl = value => isUsablePhone(value) ? "tel:+" + normalizedPhone(value) : "";
  const whatsAppUrl = value => isUsablePhone(value) ? "https://wa.me/" + normalizedPhone(value) : "";

  const imageTag = (src, alt, className = "", eager = false) => {
    const url = safeWebUrl(src);
    if (!url) return '<div class="image-placeholder" role="img" aria-label="Görsel alanı"></div>';
    return '<img class="' + escapeHtml(className) + '" src="' + escapeHtml(url) + '" alt="' + escapeHtml(alt || "") + '" ' +
      (eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"') + ' decoding="async">';
  };

  const headline = (lead, accent, tail = "") =>
    escapeHtml(lead || "") + (accent ? ' <em>' + escapeHtml(accent) + '</em>' : "") + escapeHtml(tail);

  function setTheme() {
    const theme = CONFIG.theme || {};
    const cssNames = {
      navy: "--navy",
      navySoft: "--navy-soft",
      navyLight: "--navy-light",
      navyDeep: "--navy-deep",
      gold: "--gold",
      goldLight: "--gold-light",
      goldDeep: "--gold-deep",
      cream: "--cream",
      creamSoft: "--cream-soft",
      textSoft: "--text-soft",
      white: "--white",
      text: "--text",
      muted: "--muted"
    };
    Object.entries(cssNames).forEach(([key, cssName]) => {
      const value = theme[key];
      if (typeof value === "string" && /^#[0-9a-f]{3,8}$/i.test(value)) {
        document.documentElement.style.setProperty(cssName, value);
      }
    });
    const seo = CONFIG.seo || {};
    if (seo.title) document.title = seo.title;
    const description = $('meta[name="description"]');
    if (description && seo.description) description.setAttribute("content", seo.description);
    const ogTitle = $('meta[property="og:title"]');
    if (ogTitle && seo.title) ogTitle.setAttribute("content", seo.title);
    const ogDescription = $('meta[property="og:description"]');
    if (ogDescription && seo.description) ogDescription.setAttribute("content", seo.description);
    const ogImage = $('meta[property="og:image"]');
    if (ogImage && safeWebUrl(seo.image)) ogImage.setAttribute("content", safeWebUrl(seo.image));
    const themeColor = $('meta[name="theme-color"]');
    if (themeColor && theme.navy) themeColor.setAttribute("content", theme.navy);
  }

  function logoMarkup(light = false) {
    const letter = escapeHtml(BRAND.logoLetter || "E");
    const name = escapeHtml(BRAND.name || "EVARNİVA");
    return [
      '<a class="brand' + (light ? ' brand-light' : '') + '" href="#anasayfa" aria-label="' + name + ' ana sayfa">',
        '<span class="brand-symbol" aria-hidden="true">',
          '<svg viewBox="0 0 52 52" role="presentation" focusable="false"><path d="M35.5 8.5H15.2c-2.8 0-4.7 1.9-4.7 4.7v25.6c0 2.8 1.9 4.7 4.7 4.7h20.3M13 19.5h21M13 32.5h21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"/><path d="M39 8.5v35" fill="none" stroke="currentColor" stroke-width="1" opacity=".38"/></svg>',
          '<span>' + letter + '</span>',
        '</span>',
        '<span class="brand-copy"><strong>' + name + '</strong><small>GAYRİMENKUL</small></span>',
      '</a>'
    ].join("");
  }

  function renderHeader() {
    return [
      '<header class="site-header" id="site-header">',
        '<div class="container header-inner">',
          logoMarkup(false),
          '<button class="menu-toggle" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span></button>',
          '<nav class="primary-nav" id="primary-nav" aria-label="Ana menü">',
            '<a href="#anasayfa">Ana Sayfa</a>',
            '<a href="#hakkimizda">Hakkımızda</a>',
            '<a href="#hizmetler">Hizmetler</a>',
            '<a href="#yorumlar">Yorumlar</a>',
            '<a class="nav-contact" href="#iletisim">İletişim <span>↗</span></a>',
          '</nav>',
        '</div>',
      '</header>'
    ].join("");
  }

  function renderHero() {
    const slides = Array.isArray(BRAND.heroSlides) ? BRAND.heroSlides : [];
    const first = slides[0] || {};
    return [
      '<section class="hero" id="anasayfa" aria-label="', escapeHtml(BRAND.name || "Gayrimenkul"), ' tanıtım alanı">',
        '<div class="hero-backgrounds">',
          slides.map((slide, index) => [
            '<div class="hero-background' + (index === 0 ? ' is-active' : '') + '" data-hero-background="', index, '" aria-hidden="true">',
              imageTag(slide.image, "", "", index === 0),
            '</div>'
          ].join("")).join(""),
        '</div>',
        '<div class="hero-vignette"></div>',
        '<div class="hero-light-beam"></div>',
        '<div class="hero-orbit hero-orbit-one"></div><div class="hero-orbit hero-orbit-two"></div>',
        '<div class="container hero-inner">',
          '<div class="hero-copy-block">',
            '<p class="hero-eyebrow"><span></span><b data-hero-eyebrow>', escapeHtml(first.eyebrow || "YENİ BİR BAŞLANGIÇ"), '</b></p>',
            '<h1 class="hero-title"><span data-hero-lead>', escapeHtml(first.titleLead || "Mutluluğunuzun"), '</span><em data-hero-accent>', escapeHtml(first.titleAccent || "yeni adresi."), '</em></h1>',
            '<p class="hero-description" data-hero-description>', escapeHtml(first.description || BRAND.tagline || ""), '</p>',
            '<p class="hero-slogan">', escapeHtml(BRAND.tagline || ""), '</p>',
            '<div class="hero-actions">',
              '<a class="button button-gold" href="#hizmetler"><span>Hizmetlerimizi keşfedin</span><i aria-hidden="true">↘</i></a>',
              '<a class="hero-secondary-link" href="#iletisim">Hayalinizden bahsedin <span aria-hidden="true">↗</span></a>',
            '</div>',
          '</div>',
          '<div class="hero-bottom">',
            '<div class="hero-caption"><span>EVARNİVA GAYRİMENKUL</span><i></i><span>YAŞAMINIZA DEĞER KATAR</span></div>',
            '<div class="hero-slider-controls">',
              '<span class="hero-count"><b data-hero-current>01</b><i></i><span>', String(slides.length).padStart(2, "0"), '</span></span>',
              '<div class="hero-dots" role="group" aria-label="Tanıtım görselini seçin">',
                slides.map((slide, index) => '<button type="button" data-hero-to="' + index + '" class="' + (index === 0 ? 'is-active' : '') + '" aria-label="' + (index + 1) + '. görsel" aria-pressed="' + (index === 0 ? 'true' : 'false') + '"></button>').join(""),
              '</div>',
              '<div class="hero-arrows"><button type="button" data-hero-prev aria-label="Önceki görsel">←</button><button type="button" data-hero-next aria-label="Sonraki görsel">→</button></div>',
            '</div>',
          '</div>',
        '</div>',
        '<a class="hero-scroll" href="#bilgi-seridi"><span>AŞAĞI KEŞFEDİN</span><i></i></a>',
        '<span class="hero-watermark" aria-hidden="true">E</span>',
      '</section>'
    ].join("");
  }

  function renderTrustStrip() {
    const items = Array.isArray(CONFIG.trustItems) ? CONFIG.trustItems : [];
    return [
      '<section class="trust-strip" id="bilgi-seridi" aria-label="Danışmanlık yaklaşımı"><div class="container trust-grid">',
        items.map((item, index) => [
          '<article class="trust-item reveal"><span class="trust-icon" aria-hidden="true">', escapeHtml(item.icon || "✧"), '</span>',
          '<div><small>', escapeHtml(item.label || ""), '</small><strong>', escapeHtml(item.title || ""), '</strong></div>',
          '<span class="trust-index">0', index + 1, '</span></article>'
        ].join("")).join(""),
      '</div></section>'
    ].join("");
  }

  function renderAbout() {
    return [
      '<section class="about-section section-space" id="hakkimizda">',
        '<div class="container">',
          '<div class="section-topline reveal"><span>01</span><i></i><b>', escapeHtml(BRAND.introEyebrow || "BİZİ TANIYIN"), '</b></div>',
          '<div class="about-layout">',
            '<div class="about-visual reveal">',
              '<div class="about-image-main">', imageTag(BRAND.introImage, BRAND.introImageAlt || "Gayrimenkul yaşam alanı", "", false), '</div>',
              '<div class="about-image-secondary">', imageTag(BRAND.introImageSecondary, BRAND.introImageSecondaryAlt || "Modern mimari detay", "", false), '</div>',
              '<div class="about-image-index"><span>EV</span><b>01 / 04</b></div>',
              '<div class="about-seal"><span>', escapeHtml(BRAND.logoLetter || "E"), '</span><small>YENİ BİR<br>BAŞLANGIÇ</small></div>',
            '</div>',
            '<div class="about-copy reveal">',
              '<p class="eyebrow">BİR EV, BİRLİKTE KURULAN BİR HAYAT</p>',
              '<h2>', headline(BRAND.introTitleLead || "Bir evden fazlası,", BRAND.introTitleAccent || "birlikte yazılan bir hayat."), '</h2>',
              '<p class="about-description">', escapeHtml(BRAND.introText || ""), '</p>',
              '<div class="about-signature"><span class="signature-line"></span><p>', escapeHtml(BRAND.introSignature || BRAND.tagline || ""), '</p></div>',
              '<a class="text-arrow-link" href="#iletisim">Bizimle tanışın <span>↗</span></a>',
            '</div>',
          '</div>',
        '</div>',
      '</section>'
    ].join("");
  }

  function renderServices() {
    const services = Array.isArray(CONFIG.services) ? CONFIG.services : [];
    return [
      '<section class="services-section section-space" id="hizmetler">',
        '<div class="services-glow" aria-hidden="true"></div>',
        '<div class="container">',
          '<div class="section-topline section-topline-light reveal"><span>02</span><i></i><b>HİZMETLERİMİZ</b></div>',
          '<div class="services-heading reveal"><div><p class="eyebrow eyebrow-gold">İHTİYACINIZA UYGUN ÇÖZÜMLER</p><h2>Hayatınıza uygun <em>seçenekler.</em></h2></div><p>Her ihtiyaca, her yeni başlangıca ve her gayrimenkul kararına özenle yaklaşırız.</p></div>',
          '<div class="service-grid">',
            services.map((service, index) => [
              '<article class="service-card reveal" style="--service-index:', index, '">',
                '<div class="service-card-image">', imageTag(service.image, service.imageAlt || service.title, "", false),
                  '<span class="service-number">', escapeHtml(service.number || String(index + 1).padStart(2, "0")), '</span>',
                  '<span class="service-image-shine"></span>',
                '</div>',
                '<div class="service-card-copy"><h3>', escapeHtml(service.title || ""), '</h3><p>', escapeHtml(service.description || ""), '</p>',
                  '<a href="#iletisim" aria-label="', escapeHtml(service.title || "Hizmet"), ' hakkında iletişime geçin">Bilgi alın <span>↗</span></a>',
                '</div>',
              '</article>'
            ].join("")).join(""),
          '</div>',
        '</div>',
      '</section>'
    ].join("");
  }

  function renderTestimonials() {
    const testimonials = Array.isArray(CONFIG.testimonials) ? CONFIG.testimonials : [];
    return [
      '<section class="testimonials-section section-space" id="yorumlar">',
        '<div class="container">',
          '<div class="section-topline reveal"><span>03</span><i></i><b>MUTLU HİKÂYELER</b></div>',
          '<div class="testimonials-heading reveal"><div><p class="eyebrow">GÜVENLE BAŞLAYAN YENİLİKLER</p><h2>Güzel anılar <em>birlikte başlar.</em></h2></div>',
            '<div class="testimonial-controls"><button type="button" data-testimonial-prev aria-label="Önceki yorum">←</button><button type="button" data-testimonial-next aria-label="Sonraki yorum">→</button></div>',
          '</div>',
          '<div class="testimonial-viewport"><div class="testimonial-track" id="testimonial-track">',
            testimonials.map((item, index) => [
              '<article class="testimonial-card reveal" style="--testimonial-index:', index, '">',
                '<div class="testimonial-stars" aria-label="Örnek beş yıldızlı değerlendirme">★★★★★</div>',
                '<span class="quote-mark" aria-hidden="true">“</span>',
                '<blockquote>', escapeHtml(item.quote || ""), '</blockquote>',
                '<div class="testimonial-person"><span class="person-avatar">', escapeHtml((item.name || "Ö").trim().charAt(0).toLocaleUpperCase("tr")), '</span>',
                  '<div><strong>', escapeHtml(item.name || ""), '</strong><small>', escapeHtml(item.detail || ""), '</small></div>',
                  '<span class="testimonial-index">0', index + 1, '</span>',
                '</div>',
              '</article>'
            ].join("")).join(""),
          '</div></div>',
          CONFIG.demo ? '<p class="demo-disclaimer">Yorumlar bu demo tasarımında örnek içeriktir; gerçek müşteri değerlendirmeleriyle değiştirilmelidir.</p>' : '',
        '</div>',
      '</section>'
    ].join("");
  }

  function renderStats() {
    const stats = Array.isArray(CONFIG.stats) ? CONFIG.stats : [];
    return [
      '<section class="stats-section" aria-label="Örnek başarı istatistikleri"><div class="stats-backdrop"></div><div class="container stats-content">',
        '<div class="stats-heading reveal"><p class="eyebrow eyebrow-gold">BİRLİKTE BÜYÜYEN HİKÂYELER</p><h2>Her rakamın ardında <em>bir hikâye.</em></h2></div>',
        '<div class="stats-grid">',
          stats.map((item, index) => [
            '<article class="stat-item reveal" style="--stat-index:', index, '">',
              '<span class="stat-number"><b data-count="', Number(item.value) || 0, '">0</b><i>', escapeHtml(item.suffix || "+"), '</i></span>',
              '<strong>', escapeHtml(item.label || ""), '</strong>',
              (CONFIG.demo ? '<small>' + escapeHtml(item.note || "Örnek demo verisi") + '</small>' : (item.note && item.note !== "Örnek demo verisi" ? '<small>' + escapeHtml(item.note) + '</small>' : '')),
            '</article>'
          ].join("")).join(""),
        '</div>',
      '</div></section>'
    ].join("");
  }

  function contactLine(label, value, href) {
    return '<div class="contact-detail"><span>' + escapeHtml(label) + '</span>' +
      (href ? '<a href="' + escapeHtml(href) + '">' + escapeHtml(value) + ' <i>↗</i></a>' :
        '<strong>' + escapeHtml(value || "Bilgi eklenecek") + '</strong>') + '</div>';
  }

  function renderContact() {
    const phone = telUrl(CONTACT.phone);
    const whatsapp = whatsAppUrl(CONTACT.whatsapp || CONTACT.phone);
    const emailHref = CONTACT.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTACT.email) ? "mailto:" + CONTACT.email : "";
    const services = Array.isArray(CONFIG.services) ? CONFIG.services : [];
    return [
      '<section class="contact-section section-space" id="iletisim">',
        '<div class="contact-ambient contact-ambient-one" aria-hidden="true"></div><div class="contact-ambient contact-ambient-two" aria-hidden="true"></div>',
        '<div class="container">',
          '<div class="section-topline section-topline-light reveal"><span>04</span><i></i><b>İLETİŞİM</b></div>',
          '<div class="contact-heading reveal"><p class="eyebrow eyebrow-gold">YENİ BİR HİKÂYEYE BAŞLAYALIM</p><h2>Hayalinizdeki yuvayı <em>konuşalım.</em></h2></div>',
          '<div class="contact-layout">',
            '<div class="contact-info reveal">',
              '<p class="contact-lead">Aklınızdaki soruları, beklentilerinizi ve hayallerinizi bizimle paylaşın. Size ulaşmanın en kolay yolunu seçin.</p>',
              '<div class="contact-details">',
                contactLine("TELEFON", CONTACT.phoneDisplay || CONTACT.phone || "Firma telefonu eklenecek", phone),
                contactLine("WHATSAPP", whatsapp ? "WhatsApp üzerinden yazın" : "WhatsApp bilgisi eklenecek", whatsapp),
                contactLine("E-POSTA", CONTACT.emailDisplay || CONTACT.email || "Firma e-postası eklenecek", emailHref),
                contactLine("OFİS", CONTACT.address || "Firma adresi eklenecek", ""),
              '</div>',
              '<div class="contact-hours"><span class="hours-dot"></span><div><small>ÇALIŞMA SAATLERİ</small><strong>', escapeHtml(CONTACT.hours || "Firma çalışma saatleri eklenecek"), '</strong></div></div>',
            '</div>',
            '<div class="contact-form-card reveal">',
              '<div class="form-card-top"><span class="form-card-kicker">BİZE MESAJ GÖNDERİN</span><span class="form-card-icon" aria-hidden="true">✧</span></div>',
              '<h3>Sizi dinliyoruz.</h3><p class="form-intro">Formu doldurun, sizinle iletişime geçelim.</p>',
              '<form class="contact-form" id="contact-form" novalidate>',
                '<input type="hidden" name="subject" value="', escapeHtml(FORM.subjectPrefix || "Web sitesi iletişim talebi"), '">',
                '<label class="field-label">Adınız soyadınız<input name="name" type="text" autocomplete="name" maxlength="90" required placeholder="Adınızı yazın"></label>',
                '<div class="form-row">',
                  '<label class="field-label">Telefon<input name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="30" required placeholder="05xx xxx xx xx"></label>',
                  '<label class="field-label">E-posta <small>(isteğe bağlı)</small><input name="email" type="email" autocomplete="email" maxlength="120" placeholder="ornek@mail.com"></label>',
                '</div>',
                '<label class="field-label">İlgilendiğiniz hizmet<select name="service"><option value="">Seçiniz</option>',
                  services.map(service => '<option value="' + escapeHtml(service.title || "") + '">' + escapeHtml(service.title || "") + '</option>').join(""),
                '</select></label>',
                '<label class="field-label">Mesajınız<textarea name="message" rows="3" maxlength="1500" placeholder="Size nasıl yardımcı olabiliriz?"></textarea></label>',
                '<label class="consent-field"><input type="checkbox" name="consent" value="onaylandi" required><span>İletişim talebime dönüş yapılması amacıyla bilgilerimin kullanılmasına ilişkin ' + (safeWebUrl(CONTACT.privacyUrl) ? '<a href="' + escapeHtml(safeWebUrl(CONTACT.privacyUrl)) + '" target="_blank" rel="noopener noreferrer">aydınlatma metnini</a>' : 'aydınlatma metnini') + ' okudum.</span></label>',
                '<input type="text" name="botcheck" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">',
                '<button class="button button-gold form-submit" type="submit"><span>Mesajı gönder</span><i aria-hidden="true">↗</i></button>',
                '<p class="form-status" id="form-status" role="status" aria-live="polite">Demo formunu etkinleştirmek için config.js dosyasına Web3Forms Access Key ekleyin.</p>',
              '</form>',
            '</div>',
          '</div>',
        '</div>',
      '</section>'
    ].join("");
  }

  function renderFooter() {
    const socials = [
      ["Instagram", CONTACT.instagram],
      ["Facebook", CONTACT.facebook],
      ["LinkedIn", CONTACT.linkedin]
    ].map(([label, value]) => {
      const url = safeWebUrl(value);
      return url ? '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a>' : "";
    }).filter(Boolean).join("");
    const footer = CONFIG.footer || {};
    return [
      '<footer class="site-footer"><div class="footer-top-glow" aria-hidden="true"></div><div class="container">',
        '<div class="footer-main">',
          '<div class="footer-brand-block">',
            logoMarkup(true),
            '<p>', escapeHtml(footer.note || BRAND.tagline || ""), '</p>',
            '<div class="footer-socials">', socials, '</div>',
          '</div>',
          '<div class="footer-nav-column"><span>KEŞFEDİN</span><a href="#anasayfa">Ana sayfa</a><a href="#hakkimizda">Hakkımızda</a><a href="#hizmetler">Hizmetlerimiz</a><a href="#yorumlar">Müşteri yorumları</a><a href="#iletisim">İletişim</a></div>',
          '<div class="footer-contact-column"><span>BİZE ULAŞIN</span>',
            '<p>', escapeHtml(CONTACT.address || "Firma adresi eklenecek"), '</p>',
            CONTACT.phone ? '<a href="' + escapeHtml(telUrl(CONTACT.phone)) + '">' + escapeHtml(CONTACT.phoneDisplay || CONTACT.phone) + '</a>' : '<small>Telefon bilgisi eklenecek</small>',
            CONTACT.email ? '<a href="mailto:' + escapeHtml(CONTACT.email) + '">' + escapeHtml(CONTACT.email) + '</a>' : '<small>E-posta bilgisi eklenecek</small>',
          '</div>',
        '</div>',
        '<div class="footer-brand-statement" aria-hidden="true"><span>EVARNİVA</span><i></i></div>',
        '<div class="footer-bottom">',
          '<span>© ', new Date().getFullYear(), ' ', escapeHtml(footer.copyrightName || BRAND.name || "EVARNİVA"), '. Tüm hakları saklıdır.</span>',
          CONFIG.demo ? '<span class="demo-badge">DEMO TASARIMI · ÖRNEK İÇERİK</span>' : "",
          '<span>', escapeHtml(footer.creditText || "WebÇizim tarafından tasarlanmıştır."), '</span>',
        '</div>',
      '</div></footer>'
    ].join("");
  }

  function bindMenu() {
    const header = $("#site-header");
    const toggle = $(".menu-toggle");
    const nav = $("#primary-nav");
    if (!header || !toggle || !nav) return;

    const close = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Menüyü aç");
      document.body.classList.remove("menu-open");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    });
    $$("a", nav).forEach(link => link.addEventListener("click", close));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") close();
    });
    document.addEventListener("click", event => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) close();
    });
  }

  function bindHeroSlider() {
    const slides = Array.isArray(BRAND.heroSlides) ? BRAND.heroSlides : [];
    const backgrounds = $$("[data-hero-background]");
    const eyebrow = $("[data-hero-eyebrow]");
    const lead = $("[data-hero-lead]");
    const accent = $("[data-hero-accent]");
    const description = $("[data-hero-description]");
    const currentLabel = $("[data-hero-current]");
    const hero = $(".hero");
    if (!slides.length || !hero) return;

    let current = 0;
    let timer = null;
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const show = index => {
      current = (index + slides.length) % slides.length;
      const slide = slides[current];
      backgrounds.forEach((element, i) => element.classList.toggle("is-active", i === current));
      if (eyebrow) eyebrow.textContent = slide.eyebrow || "";
      if (lead) lead.textContent = slide.titleLead || "";
      if (accent) accent.textContent = slide.titleAccent || "";
      if (description) description.textContent = slide.description || "";
      if (currentLabel) currentLabel.textContent = String(current + 1).padStart(2, "0");
      $$("[data-hero-to]").forEach((button, i) => {
        button.classList.toggle("is-active", i === current);
        button.setAttribute("aria-pressed", String(i === current));
      });
    };
    const stop = () => {
      if (timer) window.clearInterval(timer);
      timer = null;
    };
    const start = () => {
      stop();
      if (!reduceMotion && !document.hidden && slides.length > 1) {
        timer = window.setInterval(() => show(current + 1), 7200);
      }
    };

    $$("[data-hero-to]").forEach(button => button.addEventListener("click", () => {
      show(Number(button.dataset.heroTo));
      start();
    }));
    $("[data-hero-prev]")?.addEventListener("click", () => { show(current - 1); start(); });
    $("[data-hero-next]")?.addEventListener("click", () => { show(current + 1); start(); });
    hero.addEventListener("mouseenter", stop);
    hero.addEventListener("mouseleave", start);
    hero.addEventListener("focusin", stop);
    hero.addEventListener("focusout", start);
    document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
    show(0);
    start();
  }

  function bindTestimonialControls() {
    const track = $("#testimonial-track");
    if (!track) return;
    const move = direction => {
      const card = $(".testimonial-card", track);
      if (!card) return;
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.columnGap || style.gap || "0") || 0;
      track.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: "smooth" });
    };
    $("[data-testimonial-prev]")?.addEventListener("click", () => move(-1));
    $("[data-testimonial-next]")?.addEventListener("click", () => move(1));
  }

  function bindStats() {
    const counters = $$("[data-count]");
    if (!counters.length) return;
    const animate = element => {
      const target = Math.max(0, Number(element.dataset.count) || 0);
      const duration = 1500;
      const started = performance.now();
      const tick = now => {
        const progress = Math.min(1, (now - started) / duration);
        const eased = 1 - Math.pow(1 - progress, 4);
        element.textContent = Math.round(target * eased).toLocaleString("tr-TR");
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      counters.forEach(element => { element.textContent = Number(element.dataset.count).toLocaleString("tr-TR"); });
      return;
    }
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(element => observer.observe(element));
  }

  function bindReveals() {
    const elements = $$(".reveal");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduceMotion) {
      elements.forEach(element => element.classList.add("is-visible"));
      return;
    }
    document.documentElement.classList.add("js-ready");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });
    elements.forEach(element => observer.observe(element));
  }

  function bindScrollEffects() {
    const header = $("#site-header");
    const hero = $(".hero");
    let scheduled = false;
    const update = () => {
      scheduled = false;
      const scrollY = window.scrollY || 0;
      header?.classList.toggle("is-scrolled", scrollY > 70);
      if (hero) {
        const offset = Math.min(100, Math.max(-80, scrollY * 0.22));
        hero.style.setProperty("--scroll-offset", offset.toFixed(1) + "px");
      }
    };
    window.addEventListener("scroll", () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();

    $$('a[href^="#"]').forEach(link => {
      link.addEventListener("click", event => {
        const id = link.getAttribute("href").slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        const top = window.scrollY + target.getBoundingClientRect().top - (header ? header.offsetHeight : 0) - 12;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        if (history.replaceState) history.replaceState(null, "", "#" + id);
      });
    });
  }

  function bindParallaxAndCursor() {
    const hero = $(".hero");
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    glow.setAttribute("aria-hidden", "true");
    document.body.appendChild(glow);

    const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    let cursorFrame = null;
    let cursorX = -500;
    let cursorY = -500;
    document.addEventListener("pointermove", event => {
      cursorX = event.clientX;
      cursorY = event.clientY;
      if (!cursorFrame) {
        cursorFrame = requestAnimationFrame(() => {
          glow.style.transform = "translate3d(" + cursorX + "px," + cursorY + "px,0)";
          cursorFrame = null;
        });
      }
    }, { passive: true });

    if (!hero) return;
    hero.addEventListener("pointermove", event => {
      if (event.pointerType === "touch") return;
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      hero.style.setProperty("--pointer-x", (x * 15).toFixed(1) + "px");
      hero.style.setProperty("--pointer-y", (y * 12).toFixed(1) + "px");
    }, { passive: true });
    hero.addEventListener("pointerleave", () => {
      hero.style.setProperty("--pointer-x", "0px");
      hero.style.setProperty("--pointer-y", "0px");
    });
  }

  function bindContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    const status = $("#form-status");
    const button = $(".form-submit", form);
    const key = String(FORM.web3formsAccessKey || "").trim();
    const keyMissing = !key || key === "YOUR_WEB3FORMS_ACCESS_KEY";

    const showStatus = (message, type) => {
      if (!status) return;
      status.textContent = message;
      status.classList.remove("is-success", "is-error", "is-info");
      status.classList.add(type || "is-info");
    };

    if (keyMissing) {
      showStatus("Demo formu hazır. Gönderimi etkinleştirmek için config.js dosyasına Web3Forms Access Key ekleyin.", "is-info");
    } else {
      showStatus("Form güvenli bağlantı üzerinden iletilir.", "is-info");
    }

    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      if (keyMissing) {
        showStatus("Web3Forms henüz etkinleştirilmedi. config.js içindeki form.web3formsAccessKey alanına müşteri anahtarını ekleyin.", "is-error");
        return;
      }

      if (form.elements.botcheck && form.elements.botcheck.value.trim()) return;

      const originalLabel = button ? button.innerHTML : "";
      if (button) {
        button.disabled = true;
        button.classList.add("is-loading");
        button.innerHTML = '<span>Gönderiliyor</span><i class="loading-spinner" aria-hidden="true"></i>';
      }
      showStatus("Mesajınız iletiliyor, lütfen bekleyin…", "is-info");

      const data = new FormData(form);
      const payload = Object.fromEntries(data.entries());
      payload.access_key = key;
      payload.subject = (FORM.subjectPrefix || "Web sitesi iletişim talebi") + " — " + (BRAND.name || "Gayrimenkul");
      payload.from_name = BRAND.name || "Gayrimenkul web sitesi";
      if (payload.email) payload.replyto = payload.email;

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(payload)
        });
        let result = {};
        try {
          result = await response.json();
        } catch (_) {
          throw new Error("Sunucudan okunabilir bir yanıt alınamadı.");
        }
        if (!response.ok || !result.success) {
          throw new Error(result.message || "Form gönderilemedi.");
        }
        form.reset();
        showStatus(FORM.successMessage || "Mesajınız bize ulaştı. İlginiz için teşekkür ederiz.", "is-success");
      } catch (error) {
        showStatus(FORM.errorMessage || error.message || "Mesajınız gönderilemedi. Lütfen daha sonra tekrar deneyin.", "is-error");
      } finally {
        if (button) {
          button.disabled = false;
          button.classList.remove("is-loading");
          button.innerHTML = originalLabel;
        }
      }
    });
  }

  function render() {
    if (!app) return;
    setTheme();
    app.innerHTML = [
      renderHeader(),
      '<main id="main-content">',
        renderHero(),
        renderTrustStrip(),
        renderAbout(),
        renderServices(),
        renderTestimonials(),
        renderStats(),
        renderContact(),
      '</main>',
      renderFooter()
    ].join("");

    bindMenu();
    bindHeroSlider();
    bindTestimonialControls();
    bindStats();
    bindReveals();
    bindScrollEffects();
    bindParallaxAndCursor();
    bindContactForm();
  }

  render();
})();
