# WebÇizim · EVARNİVA Gayrimenkul Web Sitesi

Özgün tasarımlı, tek sayfalı ve müşteri bazında düzenlenebilir emlak ofisi tanıtım sitesi.

## Site bölümleri
1. Şeffaf başlayıp kaydırmada laciverte dönüşen sabit menü
2. Üç görselli, otomatik geçişli sinematik hero
3. Bilgi / güven şeridi
4. Marka tanıtımı ve görsel kolaj
5. Dört hizmet kartı: konut alım-satım, kiralama, arsa-arazi, ticari gayrimenkul
6. Yatay kaydırılabilir müşteri yorumları
7. Doğrulanmış veriler için animasyonlu istatistik sayaçları
8. Cam efekti Web3Forms iletişim alanı
9. Ayrı ikon kartlarıyla Instagram, Facebook ve LinkedIn sosyal medya alanı ile WebÇizim imzalı footer

## Bilerek bulunmayan özellikler
Bu bir tanıtım sitesidir. İlan listesi, ilan detayları, portföy yönetimi, arama/filtreleme, kullanıcı girişi, admin paneli, veritabanı veya ilan ekleme/düzenleme ekranı yoktur.

## Yeni müşteriye uyarlama
İçeriğin büyük bölümü config.js içindedir. Yeni bir müşteri için önce bu dosyayı düzenleyin:
- brand: marka adı, amblem harfi, slogan, hero slaytları, bölüm metinleri ve görsel URL'leri
- theme: lacivert, altın ve açık zemin renkleri (HEX)
- trustItems: hero altındaki üç bilgi başlığı
- services: hizmet kartlarının başlıkları, kısa açıklamaları ve görselleri
- testimonials: mevcut DEMO yorumlarını gerçek ve izin alınmış yorumlarla değiştirin; dizi boşsa bölüm gizlenir
- stats: mevcut DEMO rakamlarını doğrulanmış verilerle değiştirin; dizi boşsa bölüm gizlenir
- contact: telefon, telefon görünümü, WhatsApp, e-posta, adres, saatler, Instagram/Facebook/LinkedIn profil URL'leri ve KVKK aydınlatma metni bağlantısı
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

## Demo önizlemesi ve gerçek müşteri yayını
- `demo: true` iken yorumlar, sayaçlar, iletişim bilgileri ve sosyal medya etiketleri tasarım önizlemesi için görünür; gerçek bilgi gibi değerlendirilmemelidir.
- Müşteriye özel yayın öncesinde tüm DEMO içeriklerini gerçek ve onaylanmış bilgilerle değiştirin, ardından `demo: false` yapın.
- Örnek telefon ve WhatsApp bilgileri tıklanabilir bağlantı değildir; yanlışlıkla gerçek kişilere yönlendirme yapmaz.

## Gerçek içerik yapılandırması
- Demo yorumlarını yalnızca gerçek içerik ve yayın izni sağlandığında gerçek yorumlarla değiştirin.
- Demo istatistiklerini müşterinin doğrulanmış değerleriyle değiştirin.
- Yapılandırılmamış iletişim alanları kullanıcıya placeholder olarak gösterilmez; demo modunda örnek metinler kullanılır.
- Form anahtarı yapılandırılmamışsa gönderim başlamaz ve kullanıcıya açıklayıcı durum mesajı gösterilir.
- KVKK/aydınlatma metni ve açık rıza gereksinimleri, müşterinin gerçek veri işleme faaliyetlerine göre ayrıca hukukî kontrolden geçirilmelidir.

## Dosyalar
- index.html: SEO meta etiketleri, fontlar ve dosya bağlantıları
- config.js: müşteri tarafından düzenlenecek içerik/marka ayarları
- site.js: HTML üretimi, menü, hero slider ve dokunmatik kaydırma, sayaçlar, parallax, yorum kaydırma ve Web3Forms
- style.css: tüm görünüm, hareket ve responsive kurallar
- CNAME: WebÇizim alan adı eşlemesi

Derleme sistemi veya veritabanı gerekmez. VS Code Live Server ile önizleyebilir ve GitHub Pages gibi statik hosting ortamında yayınlayabilirsiniz.