# WebÇizim · Bölge Odaklı Kurumsal Emlak Sitesi

Bu proje, WebÇizim'in farklı emlak ofislerine uyarlayarak teslim edebileceği statik kurumsal web sitesi demosudur.

## Site yapısı

- Kurumsal ana sayfa ve marka anlatımı
- Uzmanlık bölgeleri ve bölgesel danışmanlık içerikleri
- Satış, kiralama, yatırım, ticari gayrimenkul ve kentsel dönüşüm danışmanlığı
- Telefon, WhatsApp, e-posta ve harita bağlantıları
- İletişim formu (Web3Forms ile yapılandırılabilir)
- Gizlilik ve kişisel veriler hakkında bilgilendirme penceresi
- Mobil uyumlu, erişilebilir ve arama motoru dostu yapı

Bu projede ilan listeleme, ilan detay sayfası, arama/filtreleme, yönetici girişi, admin paneli, ilan ekleme paneli veya veritabanı bulunmaz.

## Yeni müşteriye uyarlama

Öncelikle `config.js` dosyasını düzenleyin:

1. `demo: false` yapın.
2. `brand` alanında marka adı, logo harfi, açıklama, slogan ve görselleri değiştirin.
3. `theme` alanındaki renkleri müşterinin kurumsal kimliğine göre ayarlayın.
4. `contact` alanına işletmenin gerçek telefon, WhatsApp, e-posta, adres, harita sorgusu ve sosyal medya bilgilerini girin.
5. `areas` dizisini işletmenin gerçekten hizmet verdiği bölgeler ve uzmanlıklarıyla güncelleyin.
6. `services` dizisini işletmenin sunduğu hizmetlere göre düzenleyin.
7. Form kullanılacaksa `form.web3formsAccessKey` alanına müşteriye ait Web3Forms anahtarını girin. Anahtar tanımlı değilse form mesaj göndermez; ziyaretçiye telefon veya WhatsApp ile iletişim alternatifi gösterilir.
8. `index.html` içindeki başlık, açıklama ve sosyal paylaşım görsellerini müşteriye göre güncelleyin.
9. KVKK ve gizlilik metinlerini gerçek veri sorumlusu, veri işleme amaçları ve iletişim bilgileriyle tamamlayıp hukuki kontrolden geçirin.

İletişim alanındaki varsayılan bilgiler demo örneğidir; müşteriye teslim öncesinde mutlaka değiştirilmelidir.

## Yerel önizleme

Proje statik HTML/CSS/JavaScript kullanır. VS Code Live Server ile açılabilir; build aracı veya veritabanı gerektirmez.

## Yayınlama

GitHub Pages veya uygun bir statik hosting servisine bağlanabilir. Özel alan adı için `CNAME` dosyasını ve DNS kayıtlarını hosting sağlayıcısının talimatlarına göre düzenleyin.
