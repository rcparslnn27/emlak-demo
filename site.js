(() => {
  "use strict";

  const C = window.SITE_CONFIG || {};
  const U = window.SiteUtils;
  if (!U) throw new Error("Site utilities could not be loaded.");

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const e = U.esc;
  const listings = Array.isArray(C.listings) ? C.listings : [];
  const brand = C.brand || {};
  const contact = C.contact || {};
  const formConfig = C.form || {};
  const app = $("#app");
  let galleryIndex = 0;
  let revealObserver;

  const formatPrice = item => U.price(item.price, item.deal);
  const locationText = item => [item.neighborhood, item.district, item.city].filter(Boolean).join(" · ");
  const hasPhone = Boolean(contact.phone);
  const hasWhatsapp = Boolean(contact.whatsapp);
  const phoneHref = U.phoneUrl(contact.phone);
  const whatsappHref = (message = "") => U.whatsappUrl(contact.whatsapp, message);
  const image = (url, alt, extra = "") => {
    const safe = U.imageUrl(url);
    return safe
      ? `<img src="${e(safe)}" alt="${e(alt || "")}" loading="lazy" ${extra}>`
      : `<div class="image-fallback" role="img" aria-label="Görsel henüz eklenmedi"><span>Görsel eklenecek</span></div>`;
  };

  function setTheme() {
    const theme = C.theme || {};
    const root = document.documentElement;
    const vars = {
      "--ink": theme.ink, "--ink-soft": theme.inkSoft, "--paper": theme.paper,
      "--paper-light": theme.paperLight, "--accent": theme.accent, "--muted": theme.muted
    };
    Object.entries(vars).forEach(([key, value]) => {
      if (value && /^#[0-9a-f]{3,8}$/i.test(value)) root.style.setProperty(key, value);
    });
  }

  function contactLink(kind, label, value, href) {
    if (!value || !href) return "";
    return `<a class="contact-line" href="${e(href)}"><span>${e(label)}</span><strong>${e(value)}</strong><span class="line-arrow" aria-hidden="true">↗</span></a>`;
  }

  function header() {
    const socials = [
      contact.instagram ? `<a href="${e(U.safeUrl(contact.instagram))}" target="_blank" rel="noopener noreferrer">Instagram ↗</a>` : "",
      contact.facebook ? `<a href="${e(U.safeUrl(contact.facebook))}" target="_blank" rel="noopener noreferrer">Facebook ↗</a>` : ""
    ].filter(Boolean).join("");
    return `
      <div class="announcement"><span>${e(brand.descriptor || "GAYRİMENKUL DANIŞMANLIĞI")}</span><span>${e(contact.hours || "Size yardımcı olmaktan mutluluk duyarız")}</span></div>
      <header class="site-header" id="top">
        <a class="wordmark" href="#/" aria-label="${e(brand.name || "Ana sayfa")} ana sayfa">
          <span class="wordmark-symbol">${e(brand.logoText || "M")}</span>
          <span class="wordmark-copy"><strong>${e(brand.name || "Gayrimenkul")}</strong><small>REAL ESTATE</small></span>
        </a>
        <button class="menu-toggle" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span></button>
        <nav class="primary-nav" id="primary-nav" aria-label="Ana menü">
          <a href="#/ilanlar">Portföy</a><a href="#hakkimizda">Hikâyemiz</a><a href="#hizmetler">Hizmetler</a><a href="#bolgeler">Bölgeler</a>
          <a class="nav-contact" href="#iletisim">Bize ulaşın <span>↗</span></a>
        </nav>
      </header>`;
  }

  function footer() {
    const socials = [
      contact.instagram ? `<a href="${e(U.safeUrl(contact.instagram))}" target="_blank" rel="noopener noreferrer">Instagram ↗</a>` : "",
      contact.facebook ? `<a href="${e(U.safeUrl(contact.facebook))}" target="_blank" rel="noopener noreferrer">Facebook ↗</a>` : ""
    ].filter(Boolean).join("");
    return `
      <footer class="site-footer">
        <div class="footer-main">
          <div class="footer-brand"><a class="wordmark wordmark-light" href="#/"><span class="wordmark-symbol">${e(brand.logoText || "M")}</span><span class="wordmark-copy"><strong>${e(brand.name || "Gayrimenkul")}</strong><small>REAL ESTATE</small></span></a><p>Doğru karar, iyi bir rehberle başlar.</p></div>
          <div class="footer-nav"><span class="footer-label">KEŞFEDİN</span><a href="#/ilanlar">Portföy</a><a href="#hakkimizda">Hikâyemiz</a><a href="#hizmetler">Hizmetler</a></div>
          <div class="footer-nav"><span class="footer-label">İLETİŞİM</span>${contact.phone && phoneHref ? `<a href="${e(phoneHref)}">${e(contact.phone)}</a>` : ""}${contact.email ? `<a href="mailto:${e(contact.email)}">${e(contact.email)}</a>` : ""}<span>${e(contact.address || "Adres bilgisi eklenecek")}</span>${socials}</div>
        </div>
        <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${e(brand.name || "Gayrimenkul")}. Tüm hakları saklıdır.</span><span>Marka deneyimi <a href="https://webcizim.com" target="_blank" rel="noopener noreferrer">WebÇizim</a> tarafından tasarlandı.</span></div>
      </footer>`;
  }

  function shell() {
    app.innerHTML = `
      ${header()}
      <main id="main" tabindex="-1"></main>
      ${footer()}
      ${hasWhatsapp ? `<a class="whatsapp-float" href="${e(whatsappHref())}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp üzerinden iletişime geç"> <span class="wa-icon">✳</span><span>WhatsApp</span></a>` : ""}
      <button class="scroll-cue" id="scroll-cue" type="button" aria-label="Aşağı kaydır"><span aria-hidden="true">↓</span></button>
      ${C.demo ? '<div class="demo-ribbon">DEMO TASARIMI · ÖRNEK İÇERİK</div>' : ""}
      <dialog class="privacy-dialog" id="privacy-dialog" aria-labelledby="privacy-title">
        <form method="dialog"><button class="privacy-close" aria-label="Kapat">×</button></form>
        <p class="eyebrow">GİZLİLİK BİLGİLENDİRMESİ</p><h2 id="privacy-title">Kişisel verileriniz hakkında</h2>
        <p>Bu demo formu aracılığıyla paylaştığınız ad, telefon, e-posta ve mesaj bilgileri, iletişim talebinizi iletmek amacıyla Web3Forms hizmetine gönderilir ve bu demo anahtarına bağlı alıcı e-posta adresine iletilir.</p>
        <p>Bu alan demo bilgilendirmesidir. Gerçek müşteriye geçmeden önce veri sorumlusunun kimliği ve iletişim bilgileri, işleme amaçları ve hukuki sebepleri, aktarım yapılan taraflar, saklama süresi ve ilgili kişi hakları işletmeye göre tamamlanmalı ve hukuki kontrolden geçirilmelidir.</p>
        <form method="dialog"><button class="button button-dark">Anladım</button></form>
      </dialog>
    `;
    const toggle = $(".menu-toggle");
    const nav = $(".primary-nav");
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    });
    nav.addEventListener("click", event => {
      if (event.target.closest("a")) closeMenu();
    });
    const scrollCue = $("#scroll-cue");
    const updateScrollCue = () => {
      const atTop = window.scrollY < 320;
      if (!scrollCue) return;
      scrollCue.querySelector("span").textContent = atTop ? "↓" : "↑";
      scrollCue.setAttribute("aria-label", atTop ? "Aşağı kaydır" : "Sayfanın en üstüne çık");
    };
    scrollCue?.addEventListener("click", () => {
      if (window.scrollY >= 320) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const nextSection = Array.from(document.querySelectorAll("#main section"))
        .find(section => section.getBoundingClientRect().top > 80);
      if (nextSection) nextSection.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
    });
    window.addEventListener("scroll", () => {
      $(".site-header")?.classList.toggle("is-scrolled", window.scrollY > 24);
      updateScrollCue();
    }, { passive: true });
    updateScrollCue();
  }

  function closeMenu() {
    const toggle = $(".menu-toggle");
    const nav = $(".primary-nav");
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }

  function observeReveals() {
    if (revealObserver) revealObserver.disconnect();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      $$(".reveal").forEach(node => node.classList.add("is-visible"));
      return;
    }
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    $$(".reveal:not(.is-visible)").forEach(node => revealObserver.observe(node));
  }

  function listingCard(item, index = 0) {
    const deal = item.deal === "rent" ? "KİRALIK" : "SATILIK";
    return `
      <a class="property-card reveal" href="#/ilan/${encodeURIComponent(item.id)}" style="--card-index:${index}">
        <div class="property-image">
          ${image(item.cover, item.title)}
          <span class="property-badge">${deal}</span><span class="property-number">${e(item.code || "")}</span>
          <span class="property-open" aria-hidden="true">↗</span>
        </div>
        <div class="property-info">
          <div class="property-location">${e(locationText(item))}</div>
          <h3>${e(item.title)}</h3>
          <div class="property-meta"><span>${e(item.type)}</span><i></i><span>${item.area ? e(item.area) + " m²" : "Bilgi alın"}</span><i></i><span>${e(item.rooms || "—")}</span></div>
          <div class="property-bottom"><strong>${e(formatPrice(item))}</strong><span>Detayları gör&nbsp; ↗</span></div>
        </div>
      </a>`;
  }

  function home() {
    document.title = `${brand.name || "Gayrimenkul"} | ${brand.tagline || "Seçkin Gayrimenkul"}`;
    const featured = listings.filter(item => item.featured).slice(0, 3);
    const shown = featured.length ? featured : listings.slice(0, 3);
    const areas = C.areas || [];
    $("#main").innerHTML = `
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-backdrop">${image(brand.heroImage, "", 'fetchpriority="high"')}</div>
        <div class="hero-shade"></div>
        <div class="hero-content">
          <div class="hero-kicker reveal"><span class="kicker-line"></span>${e(brand.heroKicker || brand.descriptor || "")}</div>
          <h1 id="hero-title" class="reveal hero-title">${brand.heroTitle || "Yeni bir yaşamın <em>kapısını</em> aralayın."}</h1>
          <p class="hero-copy reveal">${e(brand.heroText || "")}</p>
          <div class="hero-actions reveal"><a class="button button-light" href="#/ilanlar">Portföyü keşfedin <span>↗</span></a><a class="text-link text-link-light" href="#hakkimizda">Yaklaşımımızı tanıyın <span>↓</span></a></div>
        </div>
        <div class="hero-side-note"><span>01 / 04</span><span>SPACES THAT FEEL LIKE HOME</span></div>
        <a class="hero-scroll" href="#kesfet"><span>AŞAĞI KAYDIR</span><i></i></a>
      </section>

      <section class="intro-section section-pad" id="kesfet">
        <div class="section-index reveal"><span>01</span><i></i><span>SEÇKİN PORTFÖY</span></div>
        <div class="intro-grid">
          <div class="intro-heading reveal"><p class="eyebrow">YAŞAMINIZIN YENİ ADRESİ</p><h2>Her detayında <em>size ait</em> bir şey var.</h2></div>
          <div class="intro-copy reveal"><p>Bir ev, yalnızca duvarlardan ve manzaradan ibaret değildir. Günün nasıl başladığını, akşamın nasıl bittiğini ve kendinizi nerede iyi hissettiğinizi belirler.</p><a class="underlined-link" href="#hakkimizda">Bizim yaklaşımımız <span>↗</span></a></div>
        </div>
      </section>

      <section class="featured-section section-pad">
        <div class="section-heading reveal"><div><p class="eyebrow">ÖZENLE SEÇİLDİ</p><h2>Öne çıkan <em>portföy.</em></h2></div><a class="underlined-link" href="#/ilanlar">Tüm gayrimenkuller <span>↗</span></a></div>
        <div class="featured-grid">${shown.length ? shown.map((item, index) => listingCard(item, index)).join("") : '<p class="empty-state">Portföy içerikleri yakında eklenecek.</p>'}</div>
      </section>

      <section class="manifesto-section">
        <div class="manifesto-image">${image(brand.heroImage, "Mimari detay ve yaşam alanı")}</div><div class="manifesto-shade"></div>
        <div class="manifesto-content reveal"><p class="eyebrow eyebrow-light">BİR ADRESTEN DAHA FAZLASI</p><h2>İyi hissettiren yerler, <em>iyi kararlarla</em> bulunur.</h2><a class="button button-outline-light" href="#iletisim">Birlikte keşfedelim <span>↗</span></a></div>
        <span class="manifesto-caption">MİMARİ · YAŞAM · DEĞER</span>
      </section>

      <section class="about-section section-pad" id="hakkimizda">
        <div class="section-index reveal"><span>02</span><i></i><span>YAKLAŞIMIMIZ</span></div>
        <div class="about-grid"><div class="about-title reveal"><p class="eyebrow">BİZİ TANIYIN</p><h2>${brand.aboutTitle || "Doğru evi değil, <em>doğru hissi</em> bulun."}</h2></div><div class="about-body reveal"><p>${e(brand.aboutText || "")}</p><p>Her adımda açık iletişim, özenli sunum ve ihtiyaçlarınıza göre şekillenen bir danışmanlık anlayışı.</p><a class="underlined-link" href="#iletisim">Bizi daha yakından tanıyın <span>↗</span></a></div></div>
        <div class="values-row"><div class="value-item reveal"><span>01</span><h3>Özen</h3><p>İhtiyacınızı anlamak için önce dinleriz.</p></div><div class="value-item reveal"><span>02</span><h3>Şeffaflık</h3><p>Bilgiyi açık, süreci anlaşılır paylaşırız.</p></div><div class="value-item reveal"><span>03</span><h3>Rehberlik</h3><p>Kararınızın her aşamasında yanınızdayız.</p></div></div>
      </section>

      <section class="services-section section-pad" id="hizmetler">
        <div class="services-heading reveal"><p class="eyebrow eyebrow-light">NELER YAPIYORUZ</p><h2>Gayrimenkul yolculuğunuzda <em>yanınızdayız.</em></h2><p>İhtiyacınıza göre şekillenen, başından sonuna özenle yürütülen danışmanlık.</p></div>
        <div class="service-list">
          <a class="service-row reveal" href="#iletisim"><span>01</span><strong>Satış danışmanlığı</strong><small>Mülkünüzü doğru alıcıyla buluşturmak için.</small><b>↗</b></a>
          <a class="service-row reveal" href="#iletisim"><span>02</span><strong>Kiralama danışmanlığı</strong><small>Doğru kiracı ve doğru yaşam alanı için.</small><b>↗</b></a>
          <a class="service-row reveal" href="#iletisim"><span>03</span><strong>Yatırım danışmanlığı</strong><small>Gayrimenkul kararlarınıza güvenle yaklaşın.</small><b>↗</b></a>
          <a class="service-row reveal" href="#iletisim"><span>04</span><strong>Portföy danışmanlığı</strong><small>Gayrimenkulünüzün değerini birlikte ele alalım.</small><b>↗</b></a>
        </div>
      </section>

      <section class="areas-section section-pad" id="bolgeler">
        <div class="section-heading reveal"><div><p class="eyebrow">YAŞAMIN İZİNİ SÜRÜN</p><h2>Öne çıkan <em>bölgeler.</em></h2></div><p class="section-description">Her bölgenin kendine özgü ritmi, dokusu ve yaşam biçimi var.</p></div>
        <div class="areas-grid">${areas.map((area, index) => `<a class="area-card reveal" href="#iletisim" style="--area-index:${index}">${image(area.image, area.name)}<span class="area-number">0${index + 1}</span><span class="area-bottom"><span><strong>${e(area.name)}</strong><small>${e(area.note)}</small></span><b>↗</b></span></a>`).join("")}</div>
      </section>

      ${contactSection()}
    `;
    bindContactForm();
    observeReveals();
    requestAnimationFrame(() => $(".hero")?.classList.add("hero-ready"));
  }

  function contactSection() {
    const mapQuery = contact.mapQuery || contact.address;
    const mapUrl = mapQuery ? "https://www.google.com/maps?q=" + encodeURIComponent(mapQuery) + "&output=embed" : "";
    return `
      <section class="contact-section section-pad" id="iletisim">
        <div class="section-index reveal"><span>03</span><i></i><span>İLETİŞİM</span></div>
        <div class="contact-grid">
          <div class="contact-intro reveal"><p class="eyebrow">BİR MERHABA YETER</p><h2>Bir sonraki adımınız <em>burada</em> başlayabilir.</h2><p>Merak ettiklerinizi konuşalım. Size en uygun iletişim yolunu seçin.</p>
            <div class="contact-details">
              ${contactLink("phone", "TELEFON", contact.phone, phoneHref)}
              ${contactLink("email", "E-POSTA", contact.email, contact.email ? "mailto:" + contact.email : "")}
              ${contactLink("whatsapp", "WHATSAPP", contact.whatsapp ? "Mesaj gönderin" : "", whatsappHref())}
            </div>
            <div class="contact-address"><span>OFİSİMİZ</span><p>${e(contact.address || "Adres bilgisi eklenecek")}</p><small>${e(contact.hours || "")}</small>${mapQuery ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}" target="_blank" rel="noopener noreferrer">Yol tarifi alın ↗</a>` : ""}</div>
          </div>
          <div class="contact-form-wrap reveal"><div class="form-heading"><span>MESAJINIZI İLETİN</span><p>Size geri dönüş yapabilmemiz için bilgilerinizi bırakın.</p></div>
            <form class="contact-form" id="contact-form">
              <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="display:none">
              <label>Adınız soyadınız<input name="name" autocomplete="name" required maxlength="90" placeholder="Adınız soyadınız"></label>
              <div class="form-two"><label>Telefon<input name="phone" autocomplete="tel" required maxlength="30" placeholder="05xx xxx xx xx"></label><label>E-posta <span>(isteğe bağlı)</span><input name="email" type="email" autocomplete="email" maxlength="120" placeholder="ornek@mail.com"></label></div>
              <label>İlgilendiğiniz konu<select name="subject"><option>Gayrimenkul hakkında bilgi</option><option>Satış danışmanlığı</option><option>Kiralama danışmanlığı</option><option>Yatırım danışmanlığı</option><option>Diğer</option></select></label>
              <label>Mesajınız<textarea name="message" rows="4" maxlength="1200" placeholder="Size nasıl yardımcı olabiliriz?"></textarea></label>
              <label class="privacy-check"><input type="checkbox" name="privacy" required><span>İletişim talebim için bilgilerimin işlenmesine ve Web3Forms hizmeti üzerinden iletilmesine ilişkin <button type="button" class="privacy-trigger" id="privacy-open">bilgilendirmeyi</button> okudum.</span></label>
              <button class="button button-dark" type="submit">İletişim talebi oluştur <span>↗</span></button>
              <p class="form-note" id="form-note" role="status" aria-live="polite">Demo formu Web3Forms üzerinden gönderir. Mesajlar bu demo anahtarına bağlı e-posta adresine iletilir.</p>
            </form>
          </div>
        </div>
        ${mapUrl ? `<div class="map-frame reveal"><iframe title="Ofis konumu haritası" src="${e(mapUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>` : ""}
      </section>
    `;
  }

  function bindContactForm() {
    const privacyOpen = $("#privacy-open");
    const privacyDialog = $("#privacy-dialog");
    privacyOpen?.addEventListener("click", () => privacyDialog?.showModal());

    const form = $("#contact-form");
    if (!form) return;

    form.addEventListener("submit", async event => {
      event.preventDefault();

      const data = Object.fromEntries(new FormData(form).entries());
      if (!data.privacy) return;

      const note = $("#form-note");
      const submitButton = form.querySelector('button[type="submit"]');
      const accessKey = String(formConfig.web3formsAccessKey || "").trim();

      if (!accessKey) {
        note.textContent = "İletişim formu henüz yapılandırılmamış. config.js dosyasına Web3Forms Access Key ekleyin.";
        return;
      }

      const payload = new FormData(form);
      payload.delete("privacy");
      payload.set("access_key", accessKey);
      payload.set("interest", data.subject || "Belirtilmedi");
      payload.set("subject", "Web sitesi iletişim talebi - " + (brand.name || "Gayrimenkul"));
      payload.set("from_name", brand.name || "Web sitesi iletişim formu");
      if (!String(data.email || "").trim()) payload.delete("email");

      if (submitButton) submitButton.disabled = true;
      note.textContent = "Mesajınız güvenli bağlantı üzerinden gönderiliyor...";

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: payload
        });
        const result = await response.json().catch(() => ({}));

        if (!response.ok || result.success !== true) {
          throw new Error(result.message || "Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin.");
        }

        note.textContent = "Mesajınız başarıyla gönderildi. İlginiz için teşekkür ederiz.";
        form.reset();
      } catch (error) {
        console.error("Web3Forms submission failed:", error);
        note.textContent = error.message || "Bir bağlantı hatası oluştu. Lütfen tekrar deneyin.";
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  function listingPage() {
    document.title = "Portföy | " + (brand.name || "Gayrimenkul");
    $("#main").innerHTML = `
      <section class="listing-hero"><div class="listing-hero-inner"><p class="eyebrow eyebrow-light">ÖZENLE SEÇİLMİŞ YAŞAM ALANLARI</p><h1>Yeni adresinizi <em>keşfedin.</em></h1><p>Size uygun gayrimenkulü bulun. Detayları inceleyin, danışmanımızla doğrudan iletişime geçin.</p></div><span class="listing-hero-mark">PORTFÖY / ${String(listings.length).padStart(2,"0")}</span></section>
      <section class="listing-page section-pad"><div class="listing-toolbar"><div><p class="eyebrow">GAYRİMENKULLER</p><h2>Portföy <em>seçkisi.</em></h2></div><span id="result-count" aria-live="polite"></span></div>
        <div class="filters" role="search">
          <label><span>İŞLEM TÜRÜ</span><select id="filter-deal"><option value="all">Tümü</option><option value="sale">Satılık</option><option value="rent">Kiralık</option></select></label>
          <label><span>GAYRİMENKUL TİPİ</span><select id="filter-type"><option value="all">Tüm tipler</option>${Array.from(new Set(listings.map(item => item.type))).map(type => `<option value="${e(type)}">${e(type)}</option>`).join("")}</select></label>
          <label class="filter-search"><span>BÖLGE / ANAHTAR KELİME</span><input id="filter-query" type="search" placeholder="İlçe, mahalle veya ilan adı"></label>
          <button class="filter-reset" id="filter-reset" type="button">Filtreleri sıfırla ↺</button>
        </div>
        <div class="listing-grid" id="listing-grid"></div>
      </section>
      ${contactSection()}
    `;
    const deal = $("#filter-deal"), type = $("#filter-type"), query = $("#filter-query");
    const render = () => {
      const q = query.value.trim().toLocaleLowerCase("tr-TR");
      const filtered = listings.filter(item => {
        const text = [item.title, item.city, item.district, item.neighborhood, item.type, item.code].join(" ").toLocaleLowerCase("tr-TR");
        return (deal.value === "all" || item.deal === deal.value) && (type.value === "all" || item.type === type.value) && (!q || text.includes(q));
      });
      $("#result-count").textContent = filtered.length + " gayrimenkul";
      $("#listing-grid").innerHTML = filtered.length ? filtered.map(listingCard).join("") : '<div class="empty-state">Aramanızla eşleşen bir gayrimenkul bulunamadı. Filtreleri değiştirmeyi deneyin.</div>';
      observeReveals();
    };
    [deal, type].forEach(el => el.addEventListener("change", render));
    query.addEventListener("input", render);
    $("#filter-reset").addEventListener("click", () => { deal.value = "all"; type.value = "all"; query.value = ""; render(); });
    render();
    bindContactForm();
  }

  function detailPage(id) {
    const item = listings.find(entry => String(entry.id) === decodeURIComponent(id));
    if (!item) {
      $("#main").innerHTML = '<section class="not-found"><p class="eyebrow">PORTFÖY</p><h1>Bu gayrimenkulü bulamadık.</h1><a class="button button-dark" href="#/ilanlar">Portföye dön ↗</a></section>';
      return;
    }
    document.title = item.title + " | " + (brand.name || "Gayrimenkul");
    const gallery = Array.isArray(item.gallery) && item.gallery.length ? item.gallery : [item.cover || ""];
    galleryIndex = 0;
    const specs = [
      ["İşlem", item.deal === "rent" ? "Kiralık" : "Satılık"],
      ["Gayrimenkul", item.type], ["Konum", locationText(item)],
      ["Brüt alan", item.area ? item.area + " m²" : "—"], ["Oda", item.rooms || "—"],
      ["Banyo", item.baths || "—"], ["Kat", item.floor || "—"], ["Portföy kodu", item.code || "—"]
    ];
    $("#main").innerHTML = `
      <section class="detail-top"><div class="detail-top-inner"><a class="back-link" href="#/ilanlar">← Portföye dön</a><p class="eyebrow eyebrow-light">${e(item.code || "PORTFÖY")} · ${item.deal === "rent" ? "KİRALIK" : "SATILIK"}</p><h1>${e(item.title)}</h1><p>${e(locationText(item))}</p></div></section>
      <section class="detail-page section-pad"><div class="detail-layout">
        <div class="detail-gallery"><div class="gallery-main">${image(gallery[0], item.title, 'id="gallery-image" fetchpriority="high"')}<button class="gallery-arrow gallery-prev" type="button" aria-label="Önceki fotoğraf">←</button><button class="gallery-arrow gallery-next" type="button" aria-label="Sonraki fotoğraf">→</button><span class="gallery-count" id="gallery-count">01 / ${String(gallery.length).padStart(2,"0")}</span></div><div class="gallery-thumbs">${gallery.map((src,index) => `<button type="button" data-gallery-index="${index}" aria-label="Fotoğraf ${index+1}" aria-pressed="${index === 0}">${image(src, "")}</button>`).join("")}</div>
          <div class="detail-description"><p class="eyebrow">GAYRİMENKUL HAKKINDA</p><h2>Her köşesinde <em>bir yaşam</em> ihtimali.</h2><p>${e(item.description || "Gayrimenkulün detayları için danışmanımızla iletişime geçebilirsiniz.")}</p></div>
        </div>
        <aside class="detail-aside"><div class="detail-price"><span>${item.deal === "rent" ? "AYLIK KİRA" : "SATIŞ FİYATI"}</span><strong>${e(formatPrice(item))}</strong></div><p class="detail-address">${e(locationText(item))}</p><div class="detail-specs">${specs.map(([label,value]) => `<div><span>${e(label)}</span><strong>${e(value)}</strong></div>`).join("")}</div><div class="detail-actions">${hasPhone && phoneHref ? `<a class="button button-dark" href="${e(phoneHref)}">Telefonla arayın <span>↗</span></a>` : ""}${hasWhatsapp ? `<a class="button button-outline-dark" href="${e(whatsappHref("Merhaba, " + item.code + " kodlu " + item.title + " hakkında bilgi almak istiyorum."))}" target="_blank" rel="noopener noreferrer">WhatsApp'tan bilgi alın <span>↗</span></a>` : ""}<a class="text-link" href="#iletisim">İletişim formuna geçin ↓</a></div></aside>
      </div></section>
      <section class="related-section section-pad"><div class="section-heading"><div><p class="eyebrow">BAŞKA NELER VAR?</p><h2>Diğer <em>seçkiler.</em></h2></div><a class="underlined-link" href="#/ilanlar">Tüm portföy <span>↗</span></a></div><div class="featured-grid">${listings.filter(entry => entry.id !== item.id).slice(0, 3).map(listingCard).join("")}</div></section>
      ${contactSection()}
    `;
    const show = next => {
      galleryIndex = (next + gallery.length) % gallery.length;
      const img = $("#gallery-image");
      if (img) img.src = gallery[galleryIndex];
      $("#gallery-count").textContent = String(galleryIndex+1).padStart(2,"0") + " / " + String(gallery.length).padStart(2,"0");
      $$("[data-gallery-index]").forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.galleryIndex) === galleryIndex)));
    };
    $(".gallery-prev").addEventListener("click", () => show(galleryIndex - 1));
    $(".gallery-next").addEventListener("click", () => show(galleryIndex + 1));
    $$("[data-gallery-index]").forEach(button => button.addEventListener("click", () => show(Number(button.dataset.galleryIndex))));
    bindContactForm();
    observeReveals();
  }

  function route() {
    closeMenu();
    const hash = location.hash.slice(1) || "/";
    const main = $("#main");
    if (!hash.startsWith("/")) {
      if (!main.dataset.current || main.dataset.current !== "home") {
        main.dataset.current = "home";
        home();
      }
      const target = document.getElementById(hash);
      if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
      return;
    }
    if (hash === "/ilanlar") {
      main.dataset.current = "list";
      listingPage();
    } else if (hash.startsWith("/ilan/")) {
      main.dataset.current = "detail";
      detailPage(hash.slice(6));
    } else {
      main.dataset.current = "home";
      home();
    }
    window.scrollTo(0, 0);
  }

  setTheme();
  shell();
  window.addEventListener("hashchange", route);
  route();
})();
