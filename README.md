# WebÇizim · Premium Emlak Vitrin Sitesi

Bu proje, WebÇizim'in emlak ofislerine özelleştirerek teslim edebileceği statik web sitesi demosudur.

## Özellikler

- Premium, responsive emlak vitrini
- Satılık / kiralık portföy filtreleri
- Gayrimenkul detay sayfası ve fotoğraf galerisi
- WhatsApp ve telefon bağlantıları
- Ofis konumu haritası
- İletişim talebi formu (e-posta uygulaması veya WhatsApp üzerinden taslak açar; sunucuya veri kaydetmez)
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
5. `listings` ve `areas` dizilerini gerçek portföye ve hizmet bölgelerine göre güncelleyin.
6. `index.html` içindeki sayfa başlığı, açıklama ve OG görselini müşteriye göre değiştirin.

Telefon ve WhatsApp numaralarını ülke koduyla yazmanız önerilir (ör. +90...).

## Yerel önizleme

Proje statik HTML/CSS/JS'dir. Herhangi bir build aracı veya veritabanı gerektirmez. Klasörü VS Code ile açıp Live Server üzerinden önizleyebilirsiniz.

## Yayınlama

GitHub Pages veya statik site barındırma servisine bağlayabilirsiniz. Özel alan adı kullanırken `CNAME` kaydını müşteri alan adına göre değiştirin ve DNS kayıtlarını hosting sağlayıcınızın talimatlarına göre yapılandırın.

## Önemli notlar

- Demo portföyündeki tüm gayrimenkul kayıtları ve metinler örnektir; gerçek müşteri bilgileriyle değiştirilmeden yayına alınmamalıdır.
- İletişim formu şu an doğrudan sunucuya veri göndermez. E-posta uygulamasında veya WhatsApp'ta kullanıcının onaylayıp göndereceği bir mesaj taslağı açar. Sunucu taraflı form gönderimi istenirse güvenilir bir form servisi / API ayrıca yapılandırılmalıdır.
- Gizlilik / KVKK metinleri gerçek veri sorumlusu bilgileriyle hazırlanmalı ve hukuki kontrol edilmelidir.
- Harita gömme için Google Maps arama iframe'i kullanılır; işletme adresi müşteri ayarlarından gelir.
- Bu sitede admin paneli, kullanıcı girişi, ilan ekleme paneli veya veritabanı bağlantısı bulunmaz.
