const sb=supabase.createClient(CFG.url,CFG.key),$=s=>document.querySelector(s);
const TL=n=>new Intl.NumberFormat('tr-TR').format(n)+' ₺',esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const tel=n=>String(n||'').replace(/[^\d]/g,'');
let ALL=[],S={},mode='satilik';
const card=l=>`<a class="card" href="#ilan-${l.no}"><div class="ph">${l.photos?.[0]?`<img src="${esc(l.photos[0])}" alt="${esc(l.title)}" loading="lazy">`:''}<span class="badge">${l.status=='satilik'?'Satılık':'Kiralık'}</span></div><h3>${esc(l.title)}</h3><div class="meta">${esc([l.hood,l.district,l.city].filter(Boolean).join(', '))} · ${l.area||'-'} m² · ${esc(l.rooms||'-')}</div><div class="price">${TL(l.price)}${l.status=='kiralik'?' / ay':''}</div></a>`;
function render(){const q=$('#q').value.toLowerCase(),t=$('#t').value;
 const f=ALL.filter(l=>l.status==mode&&(!t||l.type==t)&&(!q||[l.title,l.city,l.district,l.hood,l.no].join(' ').toLowerCase().includes(q)));
 $('#list').innerHTML=f.length?f.map(card).join(''):'<div class="empty">Bu filtreyle eşleşen ilan yok. Filtreleri değiştirin ya da bizi arayın.</div>';
 $('#lt').textContent=mode=='satilik'?'Satılık gayrimenkuller':'Kiralık gayrimenkuller';}
function openL(no){const l=ALL.find(x=>x.no==no);if(!l)return;const p=l.photos||[];
 $('#m').innerHTML=`<div class="top"><b>İlan No: ${l.no}</b><a class="btn o" href="#ilanlar">Kapat</a></div><div class="wrap"><div class="gal" style="margin-top:24px"><img id="big" src="${esc(p[0]||'')}" alt="${esc(l.title)}"><div class="thumbs">${p.map(u=>`<img src="${esc(u)}" alt="" onclick="big.src=this.src">`).join('')}</div></div>
 <div class="det"><div><h2 style="margin:0">${esc(l.title)}</h2><div class="price" style="font-size:36px">${TL(l.price)}${l.status=='kiralik'?' / ay':''}</div>
 <div class="specs"><div><b>${l.area||'-'}</b>m²</div><div><b>${esc(l.rooms||'-')}</b>Oda</div><div><b>${l.baths??'-'}</b>Banyo</div><div><b>${esc(l.floor||'-')}</b>Kat</div><div><b>${esc(l.type)}</b>Tür</div></div>
 <p class="meta">${esc([l.hood,l.district,l.city].filter(Boolean).join(', '))}</p><p style="white-space:pre-line;margin-top:14px;max-width:68ch">${esc(l.description)}</p></div>
 <aside><h3>Bilgi alın</h3><a class="btn" href="tel:+${tel(S.phone)}">Ara</a><a class="btn o" target="_blank" rel="noopener" href="https://wa.me/${tel(S.whatsapp)}?text=${encodeURIComponent('Merhaba, '+l.no+' numaralı ilan hakkında bilgi almak istiyorum.')}">WhatsApp</a><a class="btn o" href="mailto:${esc(S.email)}?subject=${encodeURIComponent('İlan '+l.no)}">E-posta</a></aside></div></div>`;
 $('#m').classList.add('on');document.body.style.overflow='hidden';$('#m').scrollTop=0}
function route(){const m=location.hash.match(/^#ilan-(\d+)/);if(m)openL(m[1]);else{$('#m').classList.remove('on');document.body.style.overflow=''}}
async function init(){
 const [a,b]=await Promise.all([sb.from('listings').select('*').order('created_at',{ascending:false}),sb.from('site_settings').select('*').single()]);
 ALL=a.data||[];S=b.data||{};
 document.title=(S.name||'Emlak')+' | Satılık ve Kiralık Gayrimenkul';
 $('.logo').innerHTML=S.logo?`<img src="${esc(S.logo)}" alt="${esc(S.name)}">`:esc(S.name);
 $('#fn').textContent='© '+new Date().getFullYear()+' '+S.name;
 $('#cp').href='tel:+'+tel(S.phone);$('#cp').textContent=S.phone;
 $('#cw').href='https://wa.me/'+tel(S.whatsapp);$('#cw').textContent='WhatsApp: '+S.whatsapp;
 $('#ce').href='mailto:'+S.email;$('#ce').textContent=S.email;$('#ca').textContent=S.address;
 /^https?:/.test(S.instagram||'')?$('#ci').href=S.instagram:$('#ci').removeAttribute('href');
 $('#map').src='https://maps.google.com/maps?q='+encodeURIComponent(S.map_query||S.address||'')+'&output=embed';
 $('#feat').innerHTML=ALL.slice(0,3).map(card).join('')||'<div class="empty">İlanlar yönetim panelinden eklendiğinde burada görünür.</div>';
 $('#t').innerHTML='<option value="">Tüm türler</option>'+[...new Set(ALL.map(l=>l.type))].map(t=>`<option>${esc(t)}</option>`).join('');
 render();route()}
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{mode=b.dataset.m;document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x==b));render()});
 $('#q').oninput=$('#t').onchange=render;$('#go').onclick=()=>$('#ilanlar').scrollIntoView();
 $('.burger').onclick=()=>$('nav').classList.toggle('on');document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>$('nav').classList.remove('on'));
 addEventListener('scroll',()=>$('header').classList.toggle('s',scrollY>60),{passive:true});addEventListener('hashchange',route);init()});
