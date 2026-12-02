# WebÇizim · Premium Emlak Vitrin Sitesi

Bu proje, WebÇizim'in emlak ofislerine özelleştirerek teslim edebileceği statik web sitesi demosudur.

## Özellikler

- Premium, responsive emlak vitrini
- Satılık / kiralık portföy filtreleri
- Gayrimenkul detay sayfası ve fotoğraf galerisi
- WhatsApp ve telefon bağlantıları
- Ofis konumu haritası
- Web3Forms üzerinden e-posta ile iletişim talebi gönderimi (sunucu veya veritabanı kurmadan)
- Marka ve ilan bilgilerinin merkezi `config.js` dosyasından yönetilmesi
- Scroll reveal ve görsel geçiş animasyonları
- Temel SEO ve Open Graph meta etiketleri
- Reduced-motion erişilebilirlik desteği

## Müşteriye uyarlama

Yeni bir müşteri için öncelikle `config.js` dosyasını düzenleyin:

1. `demo: false` yapın.
2. `brand` alanında işletme adı, logo harfi, slogan, başlık, metin ve kapak görselini değiştirin.
3. `theme` renklerini müşterinin marka kimliğine göre düzenleyin.
4. `contact` alanına gerçek telefon, WhatsApp, e-posta, adres, harita sorgusu ve sosyal medya bağlantılarını girin.
5. `form.web3formsAccessKey` alanına müşterinin kendi Web3Forms hesabından aldığı Access Key'i ekleyin. Böylece form mesajları müşterinin hesabına bağlı alıcı e-postaya gider.
6. `listings` ve `areas` dizilerini gerçek portföye ve hizmet bölgelerine göre güncelleyin.
7. `index.html` içindeki sayfa başlığı, açıklama ve OG görselini müşteriye göre değiştirin.

Telefon ve WhatsApp numaralarını ülke koduyla yazmanız önerilir (ör. +90...).

## Yerel önizleme

Proje statik HTML/CSS/JS'dir. Herhangi bir build aracı veya veritabanı gerektirmez. Klasörü VS Code ile açıp Live Server üzerinden önizleyebilirsiniz.

## Yayınlama

GitHub Pages veya statik site barındırma servisine bağlayabilirsiniz. Özel alan adı kullanırken `CNAME` kaydını müşteri alan adına göre değiştirin ve DNS kayıtlarını hosting sağlayıcınızın talimatlarına göre yapılandırın.

## Önemli notlar

- Demo portföyündeki tüm gayrimenkul kayıtları ve metinler örnektir; gerçek müşteri bilgileriyle değiştirilmeden yayına alınmamalıdır.
- İletişim formu, tarayıcıdan Web3Forms API'sine gönderim yapar. Her müşteri kendi Access Key'ini kullanmalıdır; Access Key `config.js` içinde herkese açık olabilir. Form verileri Web3Forms hizmetine iletilir ve o anahtara bağlı alıcı e-postaya gönderilir. Gerçek müşteriye geçmeden önce Web3Forms hesabında e-posta doğrulaması ve izin verilen alan adı ayarlarını kontrol edin.
- Gizlilik / KVKK metinleri gerçek veri sorumlusu bilgileriyle hazırlanmalı ve hukuki kontrol edilmelidir.
- Harita gömme için Google Maps arama iframe'i kullanılır; işletme adresi müşteri ayarlarından gelir.
- Bu sitede admin paneli, kullanıcı girişi, ilan ekleme paneli veya veritabanı bağlantısı bulunmaz.
