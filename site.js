(async()=>{
const app=$('#app');let S=await getSettings(),L=await getListings(),cur='';
document.documentElement.classList.add('js');
const TYPES=['Daire','Villa','Müstakil Ev','Arsa','İş Yeri'],DT=d=>d==='satilik'?'Satılık':'Kiralık';
const img=(l,i=0)=>l.photos?.[i]||art(l.id);
const card=l=>`<a class="card" href="#/ilan/${l.id}"><div class="ph"><img src="${esc(img(l))}" alt="${esc(l.title)}" width="800" height="600" loading="lazy"><span class="tag">${DT(l.deal)}</span></div><div class="cb"><p class="loc">${esc(l.district)}, ${esc(l.city)}</p><h3>${esc(l.title)}</h3><p class="meta">${esc(l.type)} · ${esc(l.rooms||'–')} · ${l.area||'–'} m² · ${l.baths||0} banyo</p><p class="pr">${tl(l.price)}${l.deal==='kiralik'?'<small>/ay</small>':''}</p></div></a>`;
const tel=()=>real(S.phone)?`tel:+${wa(S.phone)}`:'#iletisim',wlink=(t='')=>real(S.whatsapp)?`https://wa.me/${wa(S.whatsapp)}${t?'?text='+encodeURIComponent(t):''}`:'#iletisim';
const mail=()=>real(S.email)?`mailto:${esc(S.email)}`:'#iletisim',url=u=>real(u)?(/^https?:/.test(u)?u:'https://'+u):'';
function seo(t,d){document.title=t;$('meta[name=description]').content=d}
function shell(){
 const logo=S.logo_url?`<img src="${esc(S.logo_url)}" alt="${esc(S.name)}" height="40" style="height:40px;width:auto">`:`<span class="lg">${esc(S.name)}</span>`;
 const soc=[['Instagram',url(S.instagram)],['Facebook',url(S.facebook)]].filter(x=>x[1]).map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${x[0]}</a>`).join('');
 app.innerHTML=`<header id="nav"><div class="w nv"><a href="#/" aria-label="${esc(S.name)} ana sayfa">${logo}</a><button id="bg" aria-label="Menüyü aç" aria-expanded="false" aria-controls="menu"><i></i><i></i></button><nav id="menu" aria-label="Ana menü"><a href="#/ilanlar?tip=satilik">Satılık</a><a href="#/ilanlar?tip=kiralik">Kiralık</a><a href="#hakkimizda">Hakkımızda</a><a href="#hizmetler">Hizmetler</a><a href="#danismanlar">Danışmanlar</a><a class="btn" href="#iletisim">İletişim</a></nav></div></header><main id="main"></main><footer><div class="w"><div><strong style="color:#fff">${esc(S.name)}</strong><br>${esc(S.address)}</div><div class="f2">${soc}<a href="#/ilanlar">Tüm ilanlar</a></div><div>© ${new Date().getFullYear()} · Tasarım: WebÇizim</div></div></footer>`;
 const nav=$('#nav'),bg=$('#bg'),m=$('#menu');
 bg.onclick=()=>{const o=m.classList.toggle('on');bg.setAttribute('aria-expanded',o);nav.classList.toggle('mo',o)};
 m.onclick=e=>{if(e.target.closest('a')){m.classList.remove('on');bg.setAttribute('aria-expanded',false);nav.classList.remove('mo')}};
 addEventListener('scroll',()=>nav.classList.toggle('sc',scrollY>40),{passive:true});
}
function reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.rv:not(.in)').forEach(x=>io.observe(x))}
function contact(){const a=real(S.address);return`<section id="iletisim" class="dk"><div class="w ct-w"><div class="rv"><p class="eyebrow">İletişim</p><h2>Bize <em>ulaşın.</em></h2><div class="cl"><a href="${tel()}"><span>Telefon</span>${esc(S.phone)}</a><a href="${wlink()}" target="_blank" rel="noopener"><span>WhatsApp</span>${esc(S.whatsapp)}</a><a href="${mail()}"><span>E-posta</span>${esc(S.email)}</a><div><span>Adres</span><em style="text-align:right;font-style:normal">${esc(S.address)}</em></div></div></div><div class="map rv" role="region" aria-label="Harita">${a?`<iframe title="Ofis konumu" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(S.address)}&output=embed"></iframe>`:`<p>Harita, adres girildiğinde burada görünür.</p>`}</div></div></section>`}
function advisors(){const r=(S.advisors||'').split('\n').map(x=>x.split('|').map(s=>s.trim())).filter(x=>x[0]);
 return`<section id="danismanlar" class="lt"><div class="w"><div class="hd rv"><div><p class="eyebrow">Danışmanlar</p><h2>Sizinle <em>ilgilenecek</em> ekip</h2></div></div>${r.length?`<ul class="adv rv">${r.map(x=>`<li><h3>${esc(x[0])}</h3><p>${esc(x[1]||'Gayrimenkul Danışmanı')}</p>${x[2]?`<a href="tel:+${wa(x[2])}">${esc(x[2])}</a>`:''}</li>`).join('')}</ul>`:`<div class="advf rv"><p>Bir danışmanla görüşmek için arayın ya da yazın.</p><div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="${tel()}">Ara</a><a class="btn o" href="${wlink()}" target="_blank" rel="noopener">WhatsApp</a></div></div>`}</div></section>`}
function home(){
 const f=L.filter(l=>l.featured).slice(0,3),ff=f.length?f:L.slice(0,3),n=d=>L.filter(l=>l.deal===d).length;
 const bld=`<svg viewBox="0 0 400 300" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M0 280H400"/><rect x="120" y="60" width="110" height="220"/><rect x="230" y="130" width="90" height="150"/><rect x="40" y="170" width="80" height="110"/></svg>`;
 seo(`${S.name} | Satılık ve Kiralık Gayrimenkul`,'Satılık ve kiralık daire, villa, arsa ve iş yeri ilanları. Telefon ve WhatsApp ile doğrudan ulaşın.');
 $('#main').innerHTML=`<section class="hero"><img src="${esc(S.hero_url||art(1))}" alt="" fetchpriority="high"><div class="w"><p class="eyebrow">${esc(S.name)}</p><h1>Doğru adres, <em>doğru değerde.</em></h1><p class="sub">Satılık ve kiralık portföyümüzü net bilgilerle, ilan numarasıyla ve doğrudan iletişimle sunuyoruz.</p>
 <form class="sb" id="hs"><div class="tg" role="radiogroup" aria-label="İlan tipi"><label><input type="radio" name="tip" value="satilik" checked><span>Satılık</span></label><label><input type="radio" name="tip" value="kiralik"><span>Kiralık</span></label></div><select name="tur" aria-label="Gayrimenkul türü"><option value="">Tüm türler</option>${TYPES.map(t=>`<option>${t}</option>`).join('')}</select><input type="text" name="q" placeholder="İlçe, mahalle veya ilan no" aria-label="İlçe, mahalle veya ilan no"><button class="btn">İlanları gör</button></form></div></section>
 <section class="lt"><div class="w"><div class="hd rv"><div><p class="eyebrow">Öne çıkanlar</p><h2>Seçili <em>gayrimenkuller</em></h2></div><a class="more" href="#/ilanlar">Tüm ilanlar →</a></div>${ff.length?`<div class="feat"><div class="big rv">${card(ff[0])}</div><div class="side">${ff.slice(1).map(l=>`<div class="rv">${card(l)}</div>`).join('')}</div></div>`:`<div class="empty">İlk ilanlar çok yakında burada.</div>`}</div></section>
 <section class="cat"><a href="#/ilanlar?tip=satilik">${bld}<p class="eyebrow">Portföy</p><h2>Satılık</h2><p class="ct">${n('satilik')} ilan</p><span class="arr" aria-hidden="true">→</span></a><a href="#/ilanlar?tip=kiralik">${bld}<p class="eyebrow">Portföy</p><h2>Kiralık</h2><p class="ct">${n('kiralik')} ilan</p><span class="arr" aria-hidden="true">→</span></a></section>
 <section id="hakkimizda" class="lt"><div class="w ab"><div class="rv"><p class="eyebrow">Hakkımızda</p><h2>Sade, şeffaf, <em>takip edilebilir.</em></h2></div><div class="rv"><p>${esc(S.name)} olarak her ilanı numarasıyla, net metrekare, oda ve kat bilgisiyle yayınlarız. Merak ettiğiniz her şey için telefon ya da WhatsApp yeterlidir.</p><p>Aradığınız gayrimenkulü bulmak veya portföyünüze eklemek için bize doğrudan yazın.</p><a class="btn" href="#iletisim">İletişime geçin</a></div></div></section>
 <section id="hizmetler" class="an"><div class="w sv-w"><div class="rv"><p class="eyebrow">Hizmetlerimiz</p><h2>Süreç boyunca <em>yanınızda.</em></h2></div><ul class="sv rv">${[['Satış danışmanlığı','Satılık gayrimenkulünüz için ilan hazırlığı ve alıcı görüşmeleri.'],['Kiralama','Kiralık portföy için ilan, görüşme ve eşleştirme.'],['Portföy kabulü','Gayrimenkulünüzü ilanlarımıza ekleme ve tanıtma.'],['Süreç bilgilendirmesi','Sorularınız için telefon ve WhatsApp üzerinden doğrudan destek.']].map((x,i)=>`<li><b>0${i+1}</b><div><h3>${x[0]}</h3><p>${x[1]}</p></div></li>`).join('')}</ul></div></section>${advisors()}${contact()}`;
 $('#hs').onsubmit=e=>{e.preventDefault();const d=new URLSearchParams(new FormData(e.target));[...d].forEach(([k,v])=>!v&&d.delete(k));location.hash='#/ilanlar?'+d};
}
function list(q){
 seo(`İlanlar | ${S.name}`,'Satılık ve kiralık gayrimenkul ilanlarını türe, bölgeye ve fiyata göre filtreleyin.');
 $('#main').innerHTML=`<section class="pg lt"><div class="w"><p class="eyebrow">Portföy</p><h1>İlanlar</h1><form class="flt" id="f" role="search"><select name="tip" aria-label="İlan tipi"><option value="">Satılık + Kiralık</option><option value="satilik">Satılık</option><option value="kiralik">Kiralık</option></select><select name="tur" aria-label="Tür"><option value="">Tüm türler</option>${TYPES.map(t=>`<option>${t}</option>`).join('')}</select><input type="text" name="q" placeholder="İlçe, mahalle, no" aria-label="Ara"><input type="number" name="min" placeholder="Min ₺" aria-label="En düşük fiyat" min="0"><input type="number" name="max" placeholder="Maks ₺" aria-label="En yüksek fiyat" min="0"><select name="oda" aria-label="Oda"><option value="">Tüm odalar</option>${['1+1','2+1','3+1','4+1','5+'].map(o=>`<option>${o}</option>`).join('')}</select></form><p id="cnt" aria-live="polite"></p><div class="grid" id="gr"></div></div></section>`;
 const f=$('#f');for(const[k,v]of q)if(f.elements[k])f.elements[k].value=v;
 const run=()=>{const v=Object.fromEntries(new FormData(f)),s=(v.q||'').toLocaleLowerCase('tr');
  const r=L.filter(l=>(!v.tip||l.deal===v.tip)&&(!v.tur||l.type===v.tur)&&(!s||[l.district,l.hood,l.city,l.no,l.title].join(' ').toLocaleLowerCase('tr').includes(s))&&(!v.min||l.price>=+v.min)&&(!v.max||l.price<=+v.max)&&(!v.oda||(l.rooms||'').startsWith(v.oda.replace('+',''))&&(v.oda!=='5+'||parseInt(l.rooms)>=5)));
  $('#cnt').textContent=`${r.length} ilan bulundu`;$('#gr').innerHTML=r.length?r.map(l=>`<div class="rv">${card(l)}</div>`).join(''):`<div class="empty">Bu kriterlere uygun ilan yok. Filtreleri değiştirin ya da bize yazın.</div>`;reveal()};
 f.oninput=run;f.onsubmit=e=>e.preventDefault();run();
}
function detail(id){
 const l=L.find(x=>String(x.id)===id),m=$('#main');
 if(!l){m.innerHTML=`<section class="pg lt"><div class="w"><div class="empty">İlan bulunamadı. <a href="#/ilanlar" style="text-decoration:underline">Tüm ilanlara dön</a></div></div></section>`;return}
 seo(`${l.title} | ${S.name}`,`${DT(l.deal)} ${l.type}, ${l.district} ${l.city}, ${l.area||''} m², ${tl(l.price)}. İlan no: ${l.no}`);
 const ph=l.photos?.length?l.photos:[art(l.id)];let i=0;
 const row=(a,b)=>b||b===0?`<tr><td>${a}</td><td>${esc(b)}</td></tr>`:'';
 m.innerHTML=`<section class="pg lt"><div class="w"><p class="eyebrow"><a href="#/ilanlar">← İlanlar</a> · ${esc(l.no)}</p><h1 style="font-size:clamp(36px,5vw,64px)">${esc(l.title)}</h1><div class="dt"><div><div class="gl"><div class="mn"><img id="mi" src="${esc(ph[0])}" alt="${esc(l.title)}" width="1200" height="900"><button class="pv" aria-label="Önceki fotoğraf">←</button><button class="nx" aria-label="Sonraki fotoğraf">→</button></div>${ph.length>1?`<div class="th">${ph.map((p,k)=>`<button data-k="${k}" aria-label="Fotoğraf ${k+1}" aria-current="${!k}"><img src="${esc(p)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}</div><div class="dsc">${esc(l.descr)}</div></div>
 <aside><div class="box"><span class="tag" style="position:static;width:max-content;background:var(--g);color:var(--n)">${DT(l.deal)}</span><p class="pr">${tl(l.price)}${l.deal==='kiralik'?'<small>/ay</small>':''}</p><a class="btn" href="${tel()}">Ara</a><a class="btn o" href="${wlink(`Merhaba, ${l.no} numaralı ilan hakkında bilgi almak istiyorum.`)}" target="_blank" rel="noopener">WhatsApp ile yaz</a><a class="btn o" href="${mail()}">E-posta</a></div>
 <table class="sp"><caption class="eyebrow" style="text-align:left">Özellikler</caption>${row('İlan no',l.no)}${row('Tür',l.type)}${row('Konum',[l.hood,l.district,l.city].filter(Boolean).join(', '))}${row('Metrekare',l.area&&l.area+' m²')}${row('Oda',l.rooms)}${row('Banyo',l.baths)}${row('Kat',l.floor)}</table></aside></div></div></section>${contact()}`;
 const show=k=>{i=(k+ph.length)%ph.length;$('#mi').src=ph[i];$$('.th button').forEach((b,j)=>b.setAttribute('aria-current',j===i))};
 $('.pv').onclick=()=>show(i-1);$('.nx').onclick=()=>show(i+1);$$('.th button').forEach(b=>b.onclick=()=>show(+b.dataset.k));
 m.onkeydown=e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)};
}
function router(){
 const h=location.hash.slice(1)||'/';shell2();
 if(!h.startsWith('/')){if(cur!=='home'){cur='home';home();reveal()}$('#nav').classList.remove('op');$('#'+h)?.scrollIntoView();return}
 const[p,qs]=h.split('?'),q=new URLSearchParams(qs||'');
 if(p==='/'){cur='home';home()}else if(p==='/ilanlar'){cur='list';list(q)}else if(p.startsWith('/ilan/')){cur='d';detail(p.slice(6))}else{cur='home';home()}
 scrollTo(0,0);reveal();
 $('#nav').classList.toggle('op',cur!=='home');
}
const shell2=()=>{if(!$('#nav')){shell()}};
addEventListener('hashchange',router);router();
})();
