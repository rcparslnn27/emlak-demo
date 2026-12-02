-- Supabase > SQL Editor'de bir kez çalıştırın.
create sequence if not exists listing_no_seq start 1001;
create table if not exists admins(user_id uuid primary key references auth.users(id) on delete cascade);
create table if not exists settings(id int primary key default 1 check(id=1),
 name text,phone text,whatsapp text,email text,address text,instagram text,facebook text,
 logo_url text,hero_url text,advisors text default '');
insert into settings(id,name,phone,whatsapp,email,address,instagram) values
 (1,'[EMLAK OFİSİ ADI]','[TELEFON NUMARASI]','[WHATSAPP NUMARASI]','[E-POSTA ADRESİ]','[İŞLETME ADRESİ]','[INSTAGRAM ADRESİ]') on conflict do nothing;
create table if not exists listings(id bigint generated always as identity primary key,
 no text unique default ('EO-'||nextval('listing_no_seq')),
 title text not null,price numeric not null,deal text not null check(deal in('satilik','kiralik')),
 type text not null,city text,district text,hood text,area int,rooms text,baths int,floor text,
 descr text,photos text[] default '{}',featured boolean default false,published boolean default true,
 created_at timestamptz default now());
create or replace function is_admin() returns boolean language sql security definer stable set search_path=public as
$$ select exists(select 1 from admins where user_id=auth.uid()) $$;
alter table admins enable row level security;
alter table settings enable row level security;
alter table listings enable row level security;
create policy "settings okuma" on settings for select using(true);
create policy "settings yazma" on settings for all using(is_admin()) with check(is_admin());
create policy "ilan okuma" on listings for select using(published or is_admin());
create policy "ilan yazma" on listings for all using(is_admin()) with check(is_admin());
insert into storage.buckets(id,name,public) values('photos','photos',true) on conflict do nothing;
create policy "foto okuma" on storage.objects for select using(bucket_id='photos');
create policy "foto yazma" on storage.objects for all using(bucket_id='photos' and is_admin()) with check(bucket_id='photos' and is_admin());
-- Auth > Users'dan yönetici kullanıcıyı oluşturduktan sonra (Sign-ups'ı kapatın):
-- insert into admins select id from auth.users where email='YONETICI@EPOSTA';
