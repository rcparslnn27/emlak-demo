# WebÇizim · EVARNİVA Premium Gayrimenkul Demo

Özgün tasarımlı, tek sayfalı ve müşteri bazında düzenlenebilir emlak ofisi tanıtım sitesi.

## Site bölümleri
1. Şeffaf başlayıp kaydırmada laciverte dönüşen sabit menü
2. Üç görselli, otomatik geçişli sinematik hero
3. Bilgi / güven şeridi
4. Marka tanıtımı ve görsel kolaj
5. Dört hizmet kartı: konut alım-satım, kiralama, arsa-arazi, ticari gayrimenkul
6. Yatay kaydırılabilir örnek müşteri yorumları
7. Animasyonlu demo istatistik sayaçları
8. Cam efekti Web3Forms iletişim alanı
9. Sosyal medya bağlantıları ve WebÇizim imzalı footer

## Bilerek bulunmayan özellikler
Bu bir tanıtım sitesidir. İlan listesi, ilan detayları, portföy yönetimi, arama/filtreleme, kullanıcı girişi, admin paneli, veritabanı veya ilan ekleme/düzenleme ekranı yoktur.

## Yeni müşteriye uyarlama
İçeriğin büyük bölümü config.js içindedir. Yeni bir müşteri için önce bu dosyayı düzenleyin:
- brand: marka adı, amblem harfi, slogan, hero slaytları, bölüm metinleri ve görsel URL'leri
- theme: lacivert, altın ve açık zemin renkleri (HEX)
- trustItems: hero altındaki üç bilgi başlığı
- services: hizmet kartlarının başlıkları, kısa açıklamaları ve görselleri
- testimonials: gerçek ve izin alınmış müşteri yorumları
- stats: müşterinin doğrulanmış rakamları; demo değerlerini mutlaka değiştirin
- contact: telefon, telefon görünümü, WhatsApp, e-posta, adres, saatler, sosyal medya hesapları ve KVKK aydınlatma metni bağlantısı
- form.web3formsAccessKey: ilgili müşterinin Web3Forms Access Key değeri
- form.subjectPrefix: forma gönderilecek e-postanın konu ön eki
- footer: alt bilgi metni, telif adı ve WebÇizim imzası
- seo: sayfa başlığı, açıklaması ve paylaşım görseli

### Web3Forms kurulumu
1. Müşteri adına https://web3forms.com/ üzerinden form anahtarı oluşturun.
2. Size verilen Access Key değerini config.js içindeki form.web3formsAccessKey alanına yazın.
3. contact.email alanına müşterinin görünür e-posta adresini yazın. Web3Forms anahtarı, bildirimlerin gideceği e-posta adresine bağlıdır.
4. Siteyi HTTPS üzerinden yayınlayıp gerçek bir test mesajı gönderin.
5. Form başarı, hata, bekleme ve eksik anahtar durumlarını kontrol edin.

Web3Forms Access Key, statik sitelerde istemci tarafında kullanılmak üzere tasarlanmıştır ve gizli sunucu parolası değildir. Anahtarın gönderi kabulünü kötüye kullanım ve spam açısından izleyin. Resmî belgeler: https://docs.web3forms.com/getting-started/api-reference ve https://docs.web3forms.com/how-to-guides/html-and-javascript

## Demo içeriği uyarısı
- demo: true iken footer'da demo rozeti görünür.
- Müşteri yorumları örnektir. Gerçek yorumlar ve izinler olmadan yayınlamayın; demo: false yaptığınızda örnek uyarısı gizlenir.
- İstatistik rakamları örnektir. Gerçek, doğrulanmış değerlerle değiştirin; örnek veri notları demo: false olduğunda gizlenir.
- Telefon, e-posta, adres ve sosyal medya bağlantıları boş/örnek ayarlıdır.
- Form anahtarı YOUR_WEB3FORMS_ACCESS_KEY olarak kaldığı sürece form gönderimi başlamaz.
- KVKK/aydınlatma metni ve açık rıza gereksinimleri, müşterinin gerçek veri işleme faaliyetlerine göre ayrıca hukukî kontrolden geçirilmelidir.

## Dosyalar
- index.html: SEO meta etiketleri, fontlar ve dosya bağlantıları
- config.js: müşteri tarafından düzenlenecek içerik/marka ayarları
- site.js: HTML üretimi, menü, hero slider, sayaçlar, parallax, yorum kaydırma ve Web3Forms
- style.css: tüm görünüm, hareket ve responsive kurallar
- CNAME: WebÇizim demo alan adı eşlemesi

Derleme sistemi veya veritabanı gerekmez. VS Code Live Server ile önizleyebilir ve GitHub Pages gibi statik hosting ortamında yayınlayabilirsiniz.