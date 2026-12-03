(() => {
  "use strict";

  const C = window.SITE_CONFIG || {};
  const brand = C.brand || {};
  const contact = C.contact || {};
  const app = document.getElementById("app");
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = value => String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const digits = value => String(value || "").replace(/\D/g, "");
  const isPhoneNumber = value => {
    const number = digits(value);
    return number.length >= 10 && number.length <= 15 && !/[xX]/.test(String(value || ""));
  };
  const normalizePhone = value => {
    let number = digits(value);
    if (number.startsWith("00")) number = number.slice(2);
    if (number.startsWith("0")) number = "90" + number.slice(1);
    if (number.length === 10) number = "90" + number;
    return number;
  };
  const phoneHref = value => isPhoneNumber(value) ? "tel:+" + normalizePhone(value) : "";
  const whatsappHref = value => isPhoneNumber(value) ? "https://wa.me/" + normalizePhone(value) : "";
  const safeExternalUrl = value => {
    const raw = String(value || "").trim();
    if (!raw) return "";
    try {
      const parsed = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw);
      return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : "";
    } catch (_) { return ""; }
  };
  const image = (src, alt, className, eager) => {
    const url = safeExternalUrl(src);
    if (!url) return '<div class="image-fallback" role="img" aria-label="Görsel alanı"></div>';
    return '<img class="' + esc(className || "") + '" src="' + esc(url) + '" alt="' + esc(alt || "") + '" ' +
      (eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"') + ' decoding="async">';
  };

  function header() {
    const call = phoneHref(contact.phone);
    return [
      '<div class="topbar"><div class="container topbar-inner">',
        '<span class="topbar-note"><i></i>' + esc(brand.descriptor || "NİZİP · GAZİANTEP") + '</span>',
        '<div class="topbar-links">',
          '<span><b aria-hidden="true">⌖</b>' + esc(contact.address || "Nizip / Gaziantep") + '</span>',
          call ? '<a href="' + esc(call) + '"><b aria-hidden="true">↗</b>' + esc(contact.phone) + '</a>' :
            '<span><b aria-hidden="true">◷</b>' + esc(contact.hours || "Size yardımcı olmaya hazırız") + '</span>',
        '</div>',
      '</div></div>',
      '<header class="site-header" id="top"><div class="container header-inner">',
        '<a class="brand" href="#anasayfa" aria-label="Sabır Emlak ana sayfa">',
          '<span class="brand-mark">' + esc(brand.logoText || "S") + '</span>',
          '<span class="brand-copy"><strong>' + esc(brand.name || "SABIR EMLAK") + '</strong><small>GAYRİMENKUL DANIŞMANLIĞI</small></span>',
        '</a>',
        '<button class="menu-toggle" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span></button>',
        '<nav class="primary-nav" id="primary-nav" aria-label="Ana menü">',
          '<a href="#anasayfa">Ana Sayfa</a><a href="#hakkimizda">Hakkımızda</a><a href="#hizmetler">Hizmetler</a><a href="#yaklasim">Yaklaşımımız</a><a class="nav-cta" href="#iletisim">İletişim <span>↗</span></a>',
        '</nav>',
      '</div></header>'
    ].join("");
  }

  function hero() {
    const slides = Array.isArray(brand.heroSlides) ? brand.heroSlides : [];
    return [
      '<section class="hero" id="anasayfa" aria-label="Sabır Emlak tanıtım görselleri">',
        '<div class="hero-slides">',
          slides.map((slide, index) => [
            '<article class="hero-slide' + (index === 0 ? ' is-active' : '') + '" data-hero-slide="' + index + '" aria-hidden="' + (index === 0 ? 'false' : 'true') + '">',
              '<div class="hero-image">' + image(slide.image, slide.alt, "", index === 0) + '</div>',
              '<div class="hero-overlay"></div>',
              '<div class="container hero-content">',
                '<p class="hero-eyebrow"><span></span>' + esc(slide.eyebrow || "SABIR EMLAK · GAZİANTEP") + '</p>',
                '<h1>' + (slide.title || "") + '</h1>',
                '<p class="hero-copy">' + esc(slide.text || "") + '</p>',
                '<div class="hero-actions"><a class="button button-copper" href="#hizmetler">Hizmetlerimizi keşfedin <span>↘</span></a><a class="hero-text-link" href="#iletisim">Bizimle iletişime geç <span>↗</span></a></div>',
              '</div>',
            '</article>'
          ].join("")).join(""),
        '</div>',
        '<div class="container hero-bottom">',
          '<div class="hero-caption"><span>YERİNDE GÖRÜŞME · AÇIK İLETİŞİM</span><span>NİZİP / GAZİANTEP</span></div>',
          '<div class="hero-controls"><span class="hero-counter"><strong data-hero-current>01</strong><i></i><span>' + String(slides.length).padStart(2, "0") + '</span></span>',
            '<div class="hero-dots" role="group" aria-label="Tanıtım görseli seçin">' + slides.map((slide, index) =>
              '<button type="button" data-hero-to="' + index + '" class="' + (index === 0 ? 'is-active' : '') + '" aria-label="' + (index + 1) + '. görsel" aria-pressed="' + (index === 0 ? 'true' : 'false') + '"></button>'
            ).join("") + '</div>',
            '<div class="hero-arrows"><button type="button" data-hero-prev aria-label="Önceki görsel">←</button><button type="button" data-hero-next aria-label="Sonraki görsel">→</button></div>',
          '</div>',
        '</div>',
        '<a class="hero-scroll" href="#hakkimizda"><span>KEŞFETMEYE BAŞLAYIN</span><i></i></a>',
      '</section>'
    ].join("");
  }

  function trustStrip() {
    return [
      '<section class="trust-strip" aria-label="Çalışma alanımız"><div class="container trust-grid">',
        '<div class="trust-item"><span class="trust-icon">⌖</span><div><small>OFİSİMİZ</small><strong>Nizip / Gaziantep</strong></div></div>',
        '<div class="trust-item"><span class="trust-icon">⌂</span><div><small>ÇALIŞMA ALANIMIZ</small><strong>Gaziantep geneli</strong></div></div>',
        '<div class="trust-item"><span class="trust-icon">✳</span><div><small>ÇALIŞMA ANLAYIŞIMIZ</small><strong>Yerinde ve şeffaf</strong></div></div>',
      '</div></section>'
    ].join("");
  }

  function about() {
    const values = Array.isArray(C.values) ? C.values : [];
    return [
      '<section class="about-section section-space" id="hakkimizda">',
        '<div class="container">',
          '<div class="section-kicker"><span>01</span><i></i><span>HAKKIMIZDA</span></div>',
          '<div class="about-grid">',
            '<div class="about-gallery reveal">',
              '<div class="about-photo-main">' + image(brand.aboutImage, brand.aboutImageAlt || "Sabır Emlak konut danışmanlığı", "", false) + '</div>',
              '<div class="about-photo-small">' + image(brand.secondaryImage, brand.secondaryImageAlt || "Konut mimarisi", "", false) + '</div>',
              '<div class="gallery-stamp"><strong>S</strong><span>GÜVENLE<br>İLERLEYİN</span></div>',
            '</div>',
            '<div class="about-copy reveal">',
              '<p class="eyebrow">YEREL BİLGİ, İNSAN ODAKLI HİZMET</p>',
              '<h2>' + (brand.aboutTitle || "İlanın başından <em>anahtar teslimine</em> kadar.") + '</h2>',
              '<p class="about-lead">' + esc(brand.aboutText || "") + '</p>',
              '<p>Fotoğrafın anlattığıyla yerinde gördüğünüzün aynı olmasına önem veririz. Bilgiyi netleştirir, sorularınızı dinler, sonraki adımları birlikte planlarız.</p>',
              '<a class="underlined-link" href="#iletisim">Bizi daha yakından tanıyın <span>↗</span></a>',
            '</div>',
          '</div>',
          '<div class="values-grid">' + values.map(value => [
            '<article class="value-card reveal"><span>' + esc(value.number) + '</span><h3>' + esc(value.title) + '</h3><p>' + esc(value.text) + '</p></article>'
          ].join("")).join("") + '</div>',
        '</div>',
      '</section>'
    ].join("");
  }

  function services() {
    const servicesList = Array.isArray(C.services) ? C.services : [];
    return [
      '<section class="services-section section-space" id="hizmetler">',
        '<div class="container">',
          '<div class="section-kicker section-kicker-light"><span>02</span><i></i><span>HİZMETLERİMİZ</span></div>',
          '<div class="services-heading reveal"><div><p class="eyebrow eyebrow-light">İHTİYACINIZA UYGUN DESTEK</p><h2>Gayrimenkul sürecinizde <em>yanınızdayız.</em></h2></div><p>Satın alma, kiralama veya ticari gayrimenkul… Her süreci doğru sorularla ve yerinde değerlendirmeyle ele alıyoruz.</p></div>',
          '<div class="service-grid">' + servicesList.map(service => [
            '<article class="service-card reveal">',
              '<div class="service-photo">' + image(service.image, service.alt || service.title, "", false) + '<span>' + esc(service.number) + '</span></div>',
              '<div class="service-card-copy"><h3>' + esc(service.title) + '</h3><p>' + esc(service.text) + '</p><a href="#iletisim" aria-label="' + esc(service.title) + ' hakkında iletişime geçin">Detaylı bilgi <span>↗</span></a></div>',
            '</article>'
          ].join("")).join("") + '</div>',
        '</div>',
      '</section>'
    ].join("");
  }

  function approach() {
    return [
      '<section class="approach-section section-space" id="yaklasim">',
        '<div class="container">',
          '<div class="section-kicker"><span>03</span><i></i><span>ÇALIŞMA YAKLAŞIMIMIZ</span></div>',
          '<div class="approach-heading reveal"><p class="eyebrow">KARARIN HER ADIMINDA</p><h2>Önce dinler, sonra <em>birlikte değerlendiririz.</em></h2></div>',
          '<div class="steps-grid">',
            '<article class="step-card reveal"><span>01</span><div><h3>İhtiyacınızı dinleriz</h3><p>Beklentinizi, bütçenizi ve gayrimenkulden ne istediğinizi anlamaya odaklanırız.</p></div></article>',
            '<article class="step-card reveal"><span>02</span><div><h3>Yerinde inceleriz</h3><p>Konumu, çevreyi, taşınmazın özelliklerini ve önemli koşulları birlikte gözden geçiririz.</p></div></article>',
            '<article class="step-card reveal"><span>03</span><div><h3>Şeffafça ilerleriz</h3><p>Fiyatı, belgeleri ve sonraki adımları açıkça konuşarak süreci planlarız.</p></div></article>',
          '</div>',
          '<div class="quote-band reveal"><span>“</span><p>İyi bir gayrimenkul kararı, doğru soruları sormakla başlar.</p><small>SABIR EMLAK · NİZİP</small></div>',
        '</div>',
      '</section>'
    ].join("");
  }

  function contactSection() {
    const phone = phoneHref(contact.phone);
    const wa = whatsappHref(contact.whatsapp || contact.phone);
    const mail = contact.email ? "mailto:" + contact.email : "";
    const mapQuery = contact.mapQuery || contact.address || "Nizip, Gaziantep, Türkiye";
    const mapLink = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery);
    const mapEmbed = "https://www.google.com/maps?q=" + encodeURIComponent(mapQuery) + "&output=embed";
    return [
      '<section class="contact-section section-space" id="iletisim">',
        '<div class="container">',
          '<div class="section-kicker"><span>04</span><i></i><span>İLETİŞİM</span></div>',
          '<div class="contact-grid">',
            '<div class="contact-copy reveal"><p class="eyebrow">BİR MERHABA YETER</p><h2>Birlikte doğru <em>adımı</em> atalım.</h2>',
              '<p class="contact-lead">Gayrimenkul, bölge veya çalışma sürecimiz hakkında bilgi almak için bize ulaşın. Sorularınızı dinlemekten memnuniyet duyarız.</p>',
              '<div class="contact-list">',
                '<div class="contact-line"><span>TELEFON</span>' + (phone ? '<a href="' + esc(phone) + '">' + esc(contact.phoneDisplay || contact.phone) + ' ↗</a>' : '<strong>' + esc(contact.phoneDisplay || "İşletme telefonu eklenecek") + '</strong>') + '</div>',
                '<div class="contact-line"><span>E-POSTA</span>' + (mail ? '<a href="' + esc(mail) + '">' + esc(contact.email) + ' ↗</a>' : '<strong>E-posta bilgisi eklenecek</strong>') + '</div>',
                '<div class="contact-line"><span>OFİS</span><strong>' + esc(contact.address || "Nizip / Gaziantep") + '</strong></div>',
              '</div>',
              '<div class="contact-buttons">' + (phone ? '<a class="button button-dark" href="' + esc(phone) + '">Hemen arayın <span>↗</span></a>' : '') +
                (wa ? '<a class="button button-outline" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">WhatsApp <span>↗</span></a>' : '') + '</div>',
              '<p class="contact-hours">Çalışma saatleri: ' + esc(contact.hours || "Görüşme için iletişime geçin") + '</p>',
            '</div>',
            '<div class="contact-form-card reveal"><div class="form-heading"><span>İLETİŞİM FORMU</span><h3>Sizi dinliyoruz.</h3><p>Mesajınızı bırakın, sizinle iletişime geçelim.</p></div>',
              '<form id="contact-form" class="contact-form">',
                '<label>Adınız soyadınız<input name="name" required autocomplete="name" maxlength="90" placeholder="Adınız soyadınız"></label>',
                '<div class="form-two"><label>Telefon<input name="phone" required autocomplete="tel" maxlength="30" placeholder="05xx xxx xx xx"></label><label>E-posta <small>(isteğe bağlı)</small><input name="email" type="email" autocomplete="email" maxlength="120" placeholder="ornek@mail.com"></label></div>',
                '<label>Mesajınız<textarea name="message" rows="4" maxlength="1200" required placeholder="Size nasıl yardımcı olabiliriz?"></textarea></label>',
                '<button class="button button-copper form-submit" type="submit">Mesajı hazırla <span>↗</span></button>',
                '<p class="form-note" id="form-note" role="status" aria-live="polite">' + (C.demo ? 'Demo sürümünde form gönderimi kapalıdır; gerçek iletişim bilgileri eklenince etkinleştirilir.' : 'Form, e-posta uygulamanızda yeni bir ileti hazırlar.') + '</p>',
              '</form>',
            '</div>',
          '</div>',
          '<div class="map-wrap reveal"><iframe title="Nizip, Gaziantep haritası" src="' + esc(mapEmbed) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><a href="' + esc(mapLink) + '" target="_blank" rel="noopener noreferrer">Haritada görüntüle ↗</a></div>',
        '</div>',
      '</section>'
    ].join("");
  }

  function footer() {
    const phone = phoneHref(contact.phone);
    const mail = contact.email ? "mailto:" + contact.email : "";
    return [
      '<footer class="site-footer"><div class="container">',
        '<div class="footer-main">',
          '<div class="footer-brand"><a class="brand brand-light" href="#anasayfa"><span class="brand-mark">' + esc(brand.logoText || "S") + '</span><span class="brand-copy"><strong>' + esc(brand.name || "SABIR EMLAK") + '</strong><small>GAYRİMENKUL DANIŞMANLIĞI</small></span></a><p>Doğru karar, yerinde bilgiyle başlar.</p></div>',
          '<div class="footer-col"><span>KEŞFEDİN</span><a href="#hakkimizda">Hakkımızda</a><a href="#hizmetler">Hizmetler</a><a href="#yaklasim">Çalışma yaklaşımımız</a><a href="#iletisim">İletişim</a></div>',
          '<div class="footer-col"><span>HİZMET ALANLARI</span><a href="#hizmetler">Konut alım ve satımı</a><a href="#hizmetler">Kiralama danışmanlığı</a><a href="#hizmetler">Arsa ve arazi</a><a href="#hizmetler">Ticari gayrimenkul</a></div>',
          '<div class="footer-col footer-contact"><span>BİZE ULAŞIN</span><p>' + esc(contact.address || "Nizip / Gaziantep") + '</p>' +
            (phone ? '<a href="' + esc(phone) + '">' + esc(contact.phoneDisplay || contact.phone) + '</a>' : '<p>' + esc(contact.phoneDisplay || "Telefon bilgisi eklenecek") + '</p>') +
            (mail ? '<a href="' + esc(mail) + '">' + esc(contact.email) + '</a>' : '') + '</div>',
        '</div>',
        '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' ' + esc(brand.name || "Sabır Emlak") + '. Tüm hakları saklıdır.</span>' +
          (C.demo ? '<span class="demo-note">DEMO TASARIMI · ÖRNEK İLETİŞİM BİLGİLERİ</span>' : '') +
          '<span>Web sitesi <a href="https://webcizim.com" target="_blank" rel="noopener noreferrer">WebÇizim</a> tarafından tasarlanmıştır.</span></div>',
      '</div></footer>'
    ].join("");
  }

  function render() {
    if (!app) return;
    document.title = (brand.name || "Sabır Emlak") + " | Nizip'ten Gaziantep Geneline";
    app.innerHTML = header() + '<main id="main-content">' + hero() + trustStrip() + about() + services() + approach() + contactSection() + '</main>' + footer();
    bindMenu();
    bindHero();
    bindScroll();
    bindReveals();
    bindContactForm();
  }

  function bindMenu() {
    const toggle = $(".menu-toggle");
    const nav = $("#primary-nav");
    if (!toggle || !nav) return;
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
    document.addEventListener("keydown", event => { if (event.key === "Escape") close(); });
    document.addEventListener("click", event => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) close();
    });
  }

  function bindHero() {
    const slides = $$("[data-hero-slide]");
    const dots = $$("[data-hero-to]");
    const counter = $("[data-hero-current]");
    const heroSection = $(".hero");
    if (slides.length < 2) return;
    let current = 0;
    let timer = null;
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const show = index => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });
      dots.forEach((dot, i) => {
        const active = i === current;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-pressed", String(active));
      });
      if (counter) counter.textContent = String(current + 1).padStart(2, "0");
    };
    const stop = () => { if (timer) window.clearInterval(timer); timer = null; };
    const start = () => {
      stop();
      if (!reduceMotion && !document.hidden) timer = window.setInterval(() => show(current + 1), 6500);
    };
    dots.forEach(dot => dot.addEventListener("click", () => { show(Number(dot.dataset.heroTo)); start(); }));
    $("[data-hero-prev]")?.addEventListener("click", () => { show(current - 1); start(); });
    $("[data-hero-next]")?.addEventListener("click", () => { show(current + 1); start(); });
    heroSection?.addEventListener("mouseenter", stop);
    heroSection?.addEventListener("mouseleave", start);
    heroSection?.addEventListener("focusin", stop);
    heroSection?.addEventListener("focusout", start);
    document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
    start();
  }

  function bindScroll() {
    const headerEl = $(".site-header");
    const update = () => {
      if (headerEl) headerEl.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    $$('a[href^="#"]').forEach(link => {
      link.addEventListener("click", event => {
        const id = link.getAttribute("href").slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        const offset = headerEl ? headerEl.getBoundingClientRect().height : 0;
        const top = window.scrollY + target.getBoundingClientRect().top - offset - 12;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        if (history.replaceState) history.replaceState(null, "", "#" + id);
      });
    });
  }

  function bindReveals() {
    const items = $(".reveal");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach(item => item.classList.add("is-visible"));
      return;
    }
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    items.forEach(item => observer.observe(item));
  }

  function bindContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    const note = $("#form-note");
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (C.demo) {
        if (note) note.textContent = "Bu bir demo sayfasıdır. Form gönderimi kapalıdır; gerçek işletme bilgileri ve form servisi eklendiğinde etkinleştirilebilir.";
        return;
      }
      if (!contact.email) {
        if (note) note.textContent = "İletişim e-posta adresi henüz tanımlanmamış.";
        return;
      }
      const data = new FormData(form);
      const subject = "Web sitesi iletişim talebi";
      const body = [
        "Ad soyad: " + data.get("name"),
        "Telefon: " + data.get("phone"),
        "E-posta: " + (data.get("email") || "-"),
        "",
        "Mesaj:",
        data.get("message")
      ].join("\n");
      window.location.href = "mailto:" + encodeURIComponent(contact.email) + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      if (note) note.textContent = "E-posta uygulamanızda mesaj taslağı açıldı.";
    });
  }

  render();
})();
