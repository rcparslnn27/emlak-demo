# Emlak Sitesi (WebÇizim)
1. supabase.com'da proje açın → SQL Editor'de `sql/schema.sql` dosyasını çalıştırın.
2. Authentication > Users'tan yönetici kullanıcıyı ekleyin, Sign-ups'ı kapatın, sonra SQL Editor'de:
   `insert into admins select id from auth.users where email='YONETICI@EPOSTA';`
3. `config.js` içine Project URL ve **anon** anahtarı yazın (service_role anahtarını asla koymayın).
4. Dosyaları GitHub'a yükleyip Settings > Pages ile yayınlayın. Yönetim: `/admin.html`.
Not: Supabase bağlanmadan site örnek verilerle açılır. EİDS ve ilan yayını yükümlülüklerini ofis ayrıca doğrulamalıdır.
