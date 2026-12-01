-- Supabase SQL Editor'da çalıştırın. Auth > Providers > Email: yeni kayıt kapatılmalı.
create table admins(user_id uuid primary key references auth.users on delete cascade);
create function is_admin() returns boolean language sql security definer stable as
$$ select exists(select 1 from admins where user_id = auth.uid()) $$;
create table listings(
 id uuid primary key default gen_random_uuid(), no serial, title text not null, price numeric not null,
 status text not null check(status in('satilik','kiralik')), type text not null,
 city text, district text, hood text, area int, rooms text, baths int, floor text,
 description text, photos text[] default '{}', published boolean default true, created_at timestamptz default now());
create table site_settings(id int primary key default 1 check(id=1), name text, phone text, whatsapp text, email text, address text, instagram text, logo text, map_query text);
insert into site_settings(name,phone,whatsapp,email,address,instagram) values('[EMLAK OFİSİ ADI]','[TELEFON NUMARASI]','[WHATSAPP NUMARASI]','[E-POSTA ADRESİ]','[İŞLETME ADRESİ]','[INSTAGRAM ADRESİ]');
alter table listings enable row level security; alter table site_settings enable row level security; alter table admins enable row level security;
create policy "oku" on admins for select using(user_id=auth.uid());
create policy "oku" on listings for select using(published or is_admin());
create policy "yaz" on listings for all using(is_admin()) with check(is_admin());
create policy "oku" on site_settings for select using(true);
create policy "yaz" on site_settings for update using(is_admin()) with check(is_admin());
insert into storage.buckets(id,name,public) values('photos','photos',true);
create policy "foto oku" on storage.objects for select using(bucket_id='photos');
create policy "foto yaz" on storage.objects for all using(bucket_id='photos' and is_admin()) with check(bucket_id='photos' and is_admin());
-- Yönetici ekleme: insert into admins select id from auth.users where email='YONETICI@EPOSTA';
