(() => {
  "use strict";

  const C = window.SITE_CONFIG || {};
  const brand = C.brand || {};
  const contact = C.contact || {};
  const app = document.getElementById("app");
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const digits = value => String(value || "").replace(/[^0-9]/g, "");
  const phoneUrl = value => {
    const number = digits(value);
    if (!number) return "";
    const normalized = number.startsWith("0") ? "90" + number.slice(1) : number;
    return "tel:+" + normalized;
  };
  const whatsappUrl = message => {
    const number = digits(contact.whatsapp || contact.phone);
    if (!number) return "";
    let normalized = number.startsWith("00") ? number.slice(2) : number;
    if (normalized.startsWith("0")) normalized = "90" + normalized.slice(1);
    if (normalized.length === 10) normalized = "90" + normalized;
    return "https://wa.me/" + normalized + (message ? "?text=" + encodeURIComponent(message) : "");
  };
  const safeUrl = value => {
    const raw = String(value || "").trim();
    if (!raw) return "";
    try {
      const url = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch { return ""; }
  };
  const image = (src, alt, extra = "") => {
    const url = safeUrl(src);
    return url
      ? '<img src="' + esc(url) + '" alt="' + esc(alt || "") + '" loading="lazy" ' + extra + '>'
      : '<div class="image-fallback" role="img" aria-label="Görsel alanı"><span>Görsel</span></div>';
  };

  function setTheme() {
    const theme = C.theme || {};
    const vars = {
      "--ink": theme.ink, "--ink-soft": theme.inkSoft, "--paper": theme.paper,
      "--paper-light": theme.paperLight, "--accent": theme.accent, "--muted": theme.muted
    };
    Object.entries(vars).forEach(([key, value]) => {
      if (value && /^#[0-9a-f]{3,8}$/i.test(value)) {
        document.documentElement.style.setProperty(key, value);
      }
    });
  }

  function header() {
    return `
      <div class="announcement">
        <span>${esc(brand.descriptor || "GAYRİMENKUL DANIŞMANLIĞI")}</span>
        <span>${esc(contact.hours || "Size yardımcı olmaktan mutluluk duyarız")}</span>
      </div>
      <header class="site-header" id="top">
        <a class="wordmark" href="#anasayfa" aria-label="${esc(brand.name || "Ana sayfa")} ana sayfa">
          <span class="wordmark-symbol">${esc(brand.logoText || "M")}</span>
          <span class="wordmark-copy"><strong>${esc(brand.name || "Gayrimenkul")}</strong><small>BÖLGESEL DANIŞMANLIK</small></span>
        </a>
        <button class="menu-toggle" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="primary-nav">
          <span></span><span></span>
        </button>
        <nav class="primary-nav" id="primary-nav" aria-label="Ana menü">
          <a href="#hakkimizda" data-scroll-to="hakkimizda">Hakkımızda</a>
          <a href="#bolgeler" data-scroll-to="bolgeler">Uzmanlık bölgeleri</a>
          <a href="#hizmetler" data-scroll-to="hizmetler">Hizmetler</a>
          <a class="nav-contact" href="#iletisim" data-scroll-to="iletisim">İletişim <span aria-hidden="true">↗</span></a>
        </nav>
      </header>`;
  }

  function footer() {
    const phone = phoneUrl(contact.phone);
    const wa = whatsappUrl("Merhaba, gayrimenkul danışmanlığı hakkında bilgi almak istiyorum.");
    const socials = [
      contact.instagram ? '<a href="' + esc(safeUrl(contact.instagram)) + '" target="_blank" rel="noopener noreferrer">Instagram ↗</a>' : "",
      contact.facebook ? '<a href="' + esc(safeUrl(contact.facebook)) + '" target="_blank" rel="noopener noreferrer">Facebook ↗</a>' : ""
    ].filter(Boolean).join("");
    return `
      <footer class="site-footer">
        <div class="footer-main">
          <div class="footer-brand">
            <a class="wordmark wordmark-light" href="#anasayfa">
              <span class="wordmark-symbol">${esc(brand.logoText || "M")}</span>
              <span class="wordmark-copy"><strong>${esc(brand.name || "Gayrimenkul")}</strong><small>BÖLGESEL DANIŞMANLIK</small></span>
            </a>
            <p>Doğru karar, bölgeyi tanımakla başlar.</p>
            <div class="footer-socials">${socials}</div>
          </div>
          <div class="footer-nav">
            <span class="footer-label">KEŞFEDİN</span>
            <a href="#hakkimizda">Hakkımızda</a>
            <a href="#bolgeler">Uzmanlık bölgeleri</a>
            <a href="#hizmetler">Hizmetler</a>
            <a href="#iletisim">İletişim</a>
          </div>
          <div class="footer-nav footer-contact">
            <span class="footer-label">BİZE ULAŞIN</span>
            ${contact.phone && phone ? '<a href="' + esc(phone) + '">Telefon: ' + esc(contact.phone) + '</a>' : ""}
            ${contact.email ? '<a href="mailto:' + esc(contact.email) + '">E-posta: ' + esc(contact.email) + '</a>' : ""}
            <span>${esc(contact.address || "Esenler / İstanbul")}</span>
            ${wa ? '<a href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">WhatsApp üzerinden yazın ↗</a>' : ""}
          </div>
          <div class="footer-nav footer-legal">
            <span class="footer-label">YASAL BİLGİLER</span>
            <a href="#kvkk" data-legal="kvkk">KVKK aydınlatma</a>
            <a href="#gizlilik" data-legal="gizlilik">Gizlilik politikası</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${esc(brand.name || "Gayrimenkul")}. Tüm hakları saklıdır.</span>
          ${C.demo ? '<span class="demo-label">DEMO TASARIMI · ÖRNEK İÇERİK</span>' : ""}
          <span>Marka deneyimi <a href="https://webcizim.com" target="_blank" rel="noopener noreferrer">WebÇizim</a> tarafından tasarlandı.</span>
        </div>
      </footer>`;
  }

  function contactSection() {
    const mapQuery = contact.mapQuery || contact.address || "Esenler, İstanbul";
    const mapUrl = "https://www.google.com/maps?q=" + encodeURIComponent(mapQuery) + "&output=embed";
    const phone = phoneUrl(contact.phone);
    const wa = whatsappUrl("Merhaba, gayrimenkul danışmanlığı hakkında bilgi almak istiyorum.");
    const emailHref = contact.email ? "mailto:" + contact.email : "";
    return `
      <section class="contact-section section-pad" id="iletisim" aria-labelledby="contact-title">
        <div class="section-index reveal"><span>04</span><i></i><span>İLETİŞİM</span></div>
        <div class="contact-grid">
          <div class="contact-intro reveal">
            <p class="eyebrow">BİR MERHABA YETER</p>
            <h2 id="contact-title">Gayrimenkul kararınızı <em>birlikte</em> değerlendirelim.</h2>
            <p>Bölge, mülkünüz veya yatırım hedefiniz hakkında konuşalım. Size uygun danışmanlık için bize ulaşın.</p>
            <div class="contact-details">
              ${contact.phone && phone ? '<a class="contact-line" href="' + esc(phone) + '"><span>TELEFON</span><strong>' + esc(contact.phone) + '</strong><b aria-hidden="true">↗</b></a>' : ""}
              ${contact.email && emailHref ? '<a class="contact-line" href="' + esc(emailHref) + '"><span>E-POSTA</span><strong>' + esc(contact.email) + '</strong><b aria-hidden="true">↗</b></a>' : ""}
              ${wa ? '<a class="contact-line" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer"><span>WHATSAPP</span><strong>Mesaj gönderin</strong><b aria-hidden="true">↗</b></a>' : ""}
            </div>
            <div class="contact-address">
              <span>OFİSİMİZ</span>
              <p>${esc(contact.address || "Esenler / İstanbul")}</p>
              <small>${esc(contact.hours || "")}</small>
              <a class="directions-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}" target="_blank" rel="noopener noreferrer">Yol tarifi alın ↗</a>
            </div>
            <div class="contact-actions">
              ${phone ? '<a class="button button-dark" href="' + esc(phone) + '">Telefonla arayın</a>' : ""}
              ${wa ? '<a class="button button-outline-dark" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">WhatsApp ile yazın</a>' : ""}
            </div>
          </div>
          <div class="contact-form-wrap reveal">
            <div class="form-heading"><span>MESAJINIZI İLETİN</span><h3>Sizi dinlemeye hazırız.</h3><p>İletişim bilgilerinizi bırakın, talebiniz hakkında sizinle bağlantı kuralım.</p></div>
            <form class="contact-form" id="contact-form">
              <input type="text" name="botcheck" tabindex="-1" autocomplete="off" class="honeypot" aria-hidden="true">
              <label>Adınız soyadınız<input name="name" autocomplete="name" required maxlength="90" placeholder="Adınız soyadınız"></label>
              <div class="form-two">
                <label>Telefon<input name="phone" autocomplete="tel" required maxlength="30" placeholder="05xx xxx xx xx"></label>
                <label>E-posta <span>(isteğe bağlı)</span><input name="email" type="email" autocomplete="email" maxlength="120" placeholder="ornek@mail.com"></label>
              </div>
              <label>İlgilendiğiniz konu
                <select name="interest">
                  <option>Genel danışmanlık</option>
                  <option>Satış danışmanlığı</option>
                  <option>Kiralama danışmanlığı</option>
                  <option>Yatırım danışmanlığı</option>
                  <option>Ticari gayrimenkul</option>
                  <option>Kentsel dönüşüm</option>
                </select>
              </label>
              <label>Mesajınız<textarea name="message" rows="4" maxlength="1200" placeholder="Size nasıl yardımcı olabiliriz?"></textarea></label>
              <label class="privacy-check">
                <input type="checkbox" name="privacy" required>
                <span>İletişim talebim kapsamında bilgilerimin kullanılmasına ilişkin <a href="#kvkk" data-legal="kvkk">aydınlatma metnini</a> okudum.</span>
              </label>
              <button class="button button-dark form-submit" type="submit">Mesaj gönder <span aria-hidden="true">↗</span></button>
              <p class="form-note" id="form-note" role="status" aria-live="polite">Bilgilerinizi, iletişim talebinize dönüş yapabilmek amacıyla kullanırız.</p>
            </form>
          </div>
        </div>
        <div class="map-frame reveal">
          <iframe title="Esenler ofis konumu haritası" src="${esc(mapUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          <a class="map-label" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}" target="_blank" rel="noopener noreferrer">Haritada görüntüle ↗</a>
        </div>
      </section>`;
  }

  function regionCard(area, index) {
    return `
      <article class="area-card reveal" style="--card-index:${index}">
        <div class="area-image">${image(area.image, area.name)}</div>
        <div class="area-shade"></div>
        <span class="area-number">${esc(area.number || String(index + 1).padStart(2, "0"))}</span>
        <div class="area-content">
          <p class="area-kicker">UZMANLIK BÖLGESİ</p>
          <h3>${esc(area.name)}</h3>
          <p class="area-note">${esc(area.note || "")}</p>
          <p class="area-description">${esc(area.description || "")}</p>
          <p class="area-expertise"><strong>Bölgesel yaklaşım</strong>${esc(area.experience || area.expertise || "")}</p>
          <a class="area-link" href="#iletisim">Bu bölge hakkında görüşelim <span aria-hidden="true">↗</span></a>
        </div>
      </article>`;
  }

  function home() {
    document.title = (brand.name || "Gayrimenkul") + " | Bölgesel Gayrimenkul Danışmanlığı";
    const services = Array.isArray(C.services) ? C.services : [];
    const areas = Array.isArray(C.areas) ? C.areas : [];
    const values = Array.isArray(C.values) ? C.values : [];
    $("#main").innerHTML = `
      <section class="hero" id="anasayfa" aria-labelledby="hero-title">
        <div class="hero-backdrop">${image(brand.heroImage, "İstanbul'da modern şehir ve mimari dokusu", 'fetchpriority="high"')}</div>
        <div class="hero-shade"></div>
        <div class="hero-content">
          <p class="hero-kicker reveal"><span class="kicker-line"></span>${esc(brand.heroKicker || brand.descriptor || "")}</p>
          <h1 class="hero-title reveal" id="hero-title">${brand.heroTitle || "Doğru karar, <em>doğru bölgeyi</em> tanımakla başlar."}</h1>
          <p class="hero-copy reveal">${esc(brand.heroText || "")}</p>
          <div class="hero-actions reveal">
            <a class="button button-light" href="#bolgeler">Uzmanlık bölgelerimizi keşfedin <span>↘</span></a>
            <a class="text-link text-link-light" href="#iletisim">Danışmanlık talep edin <span>↗</span></a>
          </div>
        </div>
        <div class="hero-side-note"><span>YEREL BİLGİ · GÜVENİLİR REHBERLİK</span><span>ESENLER / İSTANBUL</span></div>
        <a class="hero-scroll" href="#kesfet"><span>KEŞFETMEYE BAŞLAYIN</span><i></i></a>
      </section>

      <section class="intro-section section-pad" id="kesfet" aria-labelledby="intro-title">
        <div class="section-index reveal"><span>01</span><i></i><span>YEREL BİLGİ, DOĞRU KARAR</span></div>
        <div class="intro-grid">
          <div class="intro-heading reveal"><p class="eyebrow">BÖLGEYİ TANIYORUZ</p><h2 id="intro-title">Gayrimenkulün değerini <em>çevresiyle</em> birlikte ele alıyoruz.</h2></div>
          <div class="intro-copy reveal"><p>Bir gayrimenkulü anlamak için yalnızca fiziksel özelliklerine değil; bulunduğu mahallenin yaşamına, ulaşımına, ticari hareketliliğine ve geleceğe dair ihtiyaçlarına da bakmak gerekir.</p><a class="underlined-link" href="#hakkimizda">Danışmanlık anlayışımız <span>↗</span></a></div>
        </div>
      </section>

      <section class="manifesto-section" aria-label="Danışmanlık yaklaşımımız">
        <div class="manifesto-image">${image(brand.heroImage, "Şehir mimarisinden detay")}</div><div class="manifesto-shade"></div>
        <div class="manifesto-content reveal"><p class="eyebrow eyebrow-light">BİR ADRESTEN DAHA FAZLASI</p><h2>Doğru yer, <em>doğru bilgiyle</em> anlam kazanır.</h2><p>Her kararın arkasında ihtiyaçlarınızı ve bölgenin özelliklerini birlikte değerlendiren bir yaklaşım var.</p><a class="button button-outline-light" href="#iletisim">Birlikte değerlendirelim <span>↗</span></a></div>
        <span class="manifesto-caption">MAHALLE · YAŞAM · DEĞER</span>
      </section>

      <section class="about-section section-pad" id="hakkimizda" aria-labelledby="about-title">
        <div class="section-index reveal"><span>02</span><i></i><span>HAKKIMIZDA</span></div>
        <div class="about-grid">
          <div class="about-title reveal"><p class="eyebrow">BİZİ TANIYIN</p><h2 id="about-title">${brand.aboutTitle || "Bölgeyi tanır, <em>ihtiyacınızı dinleriz.</em>"}</h2></div>
          <div class="about-body reveal"><p>${esc(brand.aboutText || "")}</p><p>Amacımız, karmaşık görünen gayrimenkul kararlarını yerel bilgi, açık iletişim ve ihtiyaca odaklanan bir danışmanlıkla daha anlaşılır hale getirmek.</p><a class="underlined-link" href="#iletisim">Bizimle tanışın <span>↗</span></a></div>
        </div>
        <div class="values-row">${values.map(value => `<article class="value-item reveal"><span>${esc(value.number)}</span><h3>${esc(value.title)}</h3><p>${esc(value.text)}</p></article>`).join("")}</div>
      </section>

      <section class="services-section section-pad" id="hizmetler" aria-labelledby="services-title">
        <div class="services-heading reveal"><p class="eyebrow eyebrow-light">NASIL DESTEK OLUYORUZ?</p><h2 id="services-title">Gayrimenkul sürecinizde <em>yanınızdayız.</em></h2><p>İhtiyacınıza, mülk türüne ve hedefinize göre şekillenen danışmanlık hizmetleri.</p></div>
        <div class="service-list">${services.map(service => `<a class="service-row reveal" href="#iletisim"><span>${esc(service.number)}</span><strong>${esc(service.title)}</strong><small>${esc(service.detail)}</small><b aria-hidden="true">↗</b></a>`).join("")}</div>
      </section>

      <section class="areas-section section-pad" id="bolgeler" aria-labelledby="areas-title">
        <div class="section-index reveal"><span>03</span><i></i><span>YEREL UZMANLIK</span></div>
        <div class="section-heading reveal"><div><p class="eyebrow">ESENLER VE ÇEVRESİ</p><h2 id="areas-title">Uzmanlık <em>bölgelerimiz.</em></h2></div><p class="section-description">Her mahallenin kendine özgü yaşamı, yapılaşması ve gayrimenkul dinamikleri var. Bölgesel yaklaşımımızı bu farklılıklar üzerine kuruyoruz.</p></div>
        <div class="areas-grid">${areas.map(regionCard).join("")}</div>
        <div class="areas-cta reveal"><p>Çalıştığınız veya yaşadığınız bölge hakkında bilgi mi arıyorsunuz?</p><a class="underlined-link" href="#iletisim">Bölgenizi birlikte değerlendirelim <span>↗</span></a></div>
      </section>

      <section class="approach-section section-pad" aria-labelledby="approach-title">
        <div class="approach-heading reveal"><p class="eyebrow">ÇALIŞMA YAKLAŞIMIMIZ</p><h2 id="approach-title">Anlaşılır, planlı ve <em>şeffaf</em> bir süreç.</h2></div>
        <div class="approach-steps">
          <article class="approach-step reveal"><span>01</span><h3>İhtiyacı anlarız</h3><p>Önceliklerinizi, beklentilerinizi ve gayrimenkul hedefinizi dinleriz.</p></article>
          <article class="approach-step reveal"><span>02</span><h3>Bölgeyi değerlendiririz</h3><p>Konum, çevre, kullanım amacı ve bölgesel özellikleri birlikte ele alırız.</p></article>
          <article class="approach-step reveal"><span>03</span><h3>Yol haritası sunarız</h3><p>Seçenekleri anlaşılır biçimde paylaşır, karar sürecinize eşlik ederiz.</p></article>
        </div>
      </section>

      ${contactSection()}
    `;
    bindContactForm();
    observeReveals();
    requestAnimationFrame(() => $(".hero")?.classList.add("hero-ready"));
  }

  function bindContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    const note = $("#form-note");
    const submitButton = form.querySelector('button[type="submit"]');
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      if (data.botcheck) return;
      if (!data.privacy) {
        note.textContent = "Lütfen aydınlatma metnini okuyup onaylayın.";
        return;
      }
      const accessKey = String((C.form || {}).web3formsAccessKey || "").trim();
      if (!accessKey) {
        note.textContent = "Çevrimiçi mesaj gönderimi şu anda etkin değil. Bize telefon veya WhatsApp üzerinden ulaşabilirsiniz.";
        return;
      }
      const payload = new FormData(form);
      payload.delete("privacy");
      payload.delete("botcheck");
      payload.set("access_key", accessKey);
      payload.set("subject", "Web sitesi iletişim talebi - " + (brand.name || "Gayrimenkul"));
      payload.set("from_name", brand.name || "Web sitesi iletişim formu");
      if (!String(data.email || "").trim()) payload.delete("email");
      submitButton.disabled = true;
      note.textContent = "Mesajınız gönderiliyor...";
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: payload
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success !== true) {
          throw new Error("Mesajınız şu anda gönderilemedi. Lütfen telefon veya WhatsApp üzerinden bize ulaşın.");
        }
        note.textContent = "Mesajınız bize ulaştı. İlginiz için teşekkür ederiz.";
        form.reset();
      } catch (error) {
        note.textContent = error.message || "Bir bağlantı sorunu oluştu. Lütfen yeniden deneyin.";
      } finally {
        submitButton.disabled = false;
      }
    });
  }

  const legalText = {
    kvkk: {
      title: "Kişisel verilerin korunması",
      body: "Bu internet sitesi üzerinden paylaştığınız ad, telefon, e-posta ve mesaj bilgileri; iletişim talebinizin alınması, değerlendirilmesi ve size geri dönüş yapılması amacıyla kullanılabilir. Bilgiler, talebin gerektirdiği ölçüde iletişim ve form hizmeti sağlayıcılarıyla paylaşılabilir. Kişisel verilerinizle ilgili bilgi ve başvuru talepleriniz için işletmenin iletişim kanallarını kullanabilirsiniz."
    },
    gizlilik: {
      title: "Gizlilik politikası",
      body: "Bu site, ziyaretçilerin iletişim taleplerini iletebilmesi ve işletme hakkında bilgi edinebilmesi amacıyla hazırlanmıştır. İletişim formu etkinleştirildiğinde gönderdiğiniz bilgiler form hizmeti sağlayıcısı aracılığıyla işletmeye iletilir. Harita gibi gömülü üçüncü taraf hizmetleri kendi gizlilik ve çerez uygulamalarına tabi olabilir. Site üzerinden paylaştığınız bilgilerin güvenliği ve gizliliği önemsenir."
    }
  };

  function bindLegalDialog() {
    const dialog = $("#legal-dialog");
    const title = $("#legal-title");
    const body = $("#legal-body");
    document.addEventListener("click", event => {
      const trigger = event.target.closest("[data-legal]");
      if (!trigger) return;
      event.preventDefault();
      const key = trigger.dataset.legal;
      const content = legalText[key];
      if (!content) return;
      title.textContent = content.title;
      body.textContent = content.body;
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    });
  }

  function closeMenu() {
    const toggle = $(".menu-toggle");
    const nav = $(".primary-nav");
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Menüyü aç");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }

  function bindNavigation() {
    const toggle = $(".menu-toggle");
    const nav = $(".primary-nav");
    toggle?.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    });
    nav?.addEventListener("click", event => {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", event => {
      const clicked = event.target instanceof Element ? event.target : null;
      const anchor = clicked?.closest('a[href^="#"]');
      if (!anchor || anchor.hasAttribute("data-legal")) return;

      let id = anchor.dataset.scrollTo || "";
      if (!id) {
        try { id = decodeURIComponent(anchor.getAttribute("href").slice(1)); }
        catch { return; }
      }
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      event.stopPropagation();
      closeMenu();
      if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);

      const stickyHeader = $(".site-header");
      const headerHeight = stickyHeader ? stickyHeader.getBoundingClientRect().height : 0;
      const targetTop = window.scrollY + target.getBoundingClientRect().top - headerHeight - 10;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    }, true);
    const headerEl = $(".site-header");
    const updateHeader = () => headerEl?.classList.toggle("is-scrolled", window.scrollY > 24);
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }

  function bindWhatsAppPlacement() {
    const button = $(".whatsapp-float");
    if (!button) return;

    const obstructingZones = [".hero", "#iletisim", ".site-footer"];
    const setHidden = hidden => {
      button.classList.toggle("is-obstructed", hidden);
      button.setAttribute("aria-hidden", String(hidden));
      button.tabIndex = hidden ? -1 : 0;
    };

    if ("IntersectionObserver" in window) {
      const visibleZones = new Set();
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) visibleZones.add(entry.target);
          else visibleZones.delete(entry.target);
        });
        setHidden(visibleZones.size > 0);
      }, { threshold: 0 });

      obstructingZones.forEach(selector => {
        const zone = $(selector);
        if (zone) observer.observe(zone);
      });
      return;
    }

    const update = () => {
      const overlaps = obstructingZones.some(selector => {
        const zone = $(selector);
        if (!zone) return false;
        const rect = zone.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
      });
      setHidden(overlaps);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  let revealObserver;
  function observeReveals() {
    if (revealObserver) revealObserver.disconnect();
    const nodes = $$(".reveal");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(node => node.classList.add("is-visible"));
      document.documentElement.classList.remove("motion-ready");
      return;
    }
    document.documentElement.classList.add("motion-ready");
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px 80px 0px" });
    nodes.forEach(node => revealObserver.observe(node));
  }

  setTheme();
  app.innerHTML = header() + '<main id="main" tabindex="-1"></main>' + footer() + 
    (whatsappUrl("") ? '<a class="whatsapp-float" href="' + esc(whatsappUrl("Merhaba, gayrimenkul danışmanlığı hakkında bilgi almak istiyorum.")) + '" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp üzerinden iletişime geç"><span class="wa-icon" aria-hidden="true">✳</span><span>WhatsApp</span></a>' : "") +
    '<dialog class="legal-dialog" id="legal-dialog" aria-labelledby="legal-title"><form method="dialog"><button class="privacy-close" aria-label="Kapat">×</button></form><p class="eyebrow">BİLGİLENDİRME</p><h2 id="legal-title">Gizlilik</h2><p id="legal-body"></p><form method="dialog"><button class="button button-dark">Kapat</button></form></dialog>';

  /* Eski bağlantılardan gelen #/ilanlar ve #/ilan/... adreslerini ana sayfaya al. */
  if (location.hash.startsWith("#/")) history.replaceState(null, "", location.pathname + location.search);
  $("#main").innerHTML = "";
  bindNavigation();
  bindLegalDialog();
  home();
  bindWhatsAppPlacement();
})();
