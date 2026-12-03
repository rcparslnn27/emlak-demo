# WebÇizim · Sabır Emlak Tanıtım Sitesi Demo

Bu depo, WebÇizim'in emlak ofislerine sunabileceği tek sayfalı kurumsal tanıtım sitesi örneğidir. Tasarım, Sabır Emlak'ın herkese açık web sitesindeki görsel akıştan esinlenerek yeniden düzenlenmiştir.

## İçerik

- Büyük görselli ve üç slaytlı tanıtım alanı
- Sabit gezinme menüsü ve mobil menü
- Hakkımızda ve çalışma ilkeleri
- Konut, kiralama, arsa ve ticari gayrimenkul hizmet kartları
- Çalışma yaklaşımı
- İletişim alanı, örnek form ve Nizip haritası
- Mobil uyumlu düzen ve erişilebilir gezinme

## Kapsam dışı

Bu demo yalnızca tanıtım sayfasıdır. İlan listeleme, ilan detayları, portföy veritabanı, blog, arama/filtreleme, kullanıcı girişi, yönetim paneli veya ilan ekleme/düzenleme sistemi içermez.

## İşletmeye uyarlama

1. config.js içindeki demo değerini gerçek teslimatta false yapın.
2. Marka adı, logo harfi, hero metinleri ve görselleri güncelleyin.
3. theme alanında renkleri işletmenin kurumsal kimliğine göre değiştirin.
4. Telefon, WhatsApp, e-posta, adres ve harita sorgusunu gerçek işletme bilgileriyle doldurun.
5. Hizmet ve çalışma ilkeleri metinlerini işletmenin gerçek hizmetlerine göre düzenleyin.
6. Demo form gönderimi kapalıdır. Gerçek teslimatta güvenli bir form servisine bağlayın veya formun e-posta taslağı davranışını kullanın.
7. Sayfa başlığı, meta açıklaması ve sosyal paylaşım görselini index.html içinde kontrol edin.

Varsayılan iletişim bilgileri örnektir. Yayına alınmadan önce değiştirilmelidir.

## Teknik yapı

Statik HTML, CSS ve JavaScript kullanır. Derleme aracı veya veritabanı gerektirmez. VS Code Live Server ya da GitHub Pages gibi statik hosting ortamlarında çalıştırılabilir.

Özel alan adı yönlendirmesi için depodaki CNAME dosyası korunmuştur.
