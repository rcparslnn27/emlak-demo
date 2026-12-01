const sb=supabase.createClient(CFG.url,CFG.key),$=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let rows=[],photos=[];
async function up(file){const p=crypto.randomUUID()+'-'+file.name.replace(/[^\w.]/g,'_');const r=await sb.storage.from('photos').upload(p,file);if(r.error)throw r.error;return sb.storage.from('photos').getPublicUrl(p).data.publicUrl}
async function gate(){const{data:{session}}=await sb.auth.getSession();if(!session){$('#login').hidden=false;$('#app').hidden=true;return}
 const a=await sb.from('admins').select('user_id').eq('user_id',session.user.id);
 if(!a.data?.length){await sb.auth.signOut();$('#er').textContent='Bu hesabın yönetici yetkisi yok.';$('#login').hidden=false;return}
 $('#login').hidden=true;$('#app').hidden=false;load()}
async function load(){rows=(await sb.from('listings').select('*').order('created_at',{ascending:false})).data||[];
 $('#tb').innerHTML=rows.map(l=>`<tr><td>${l.no}</td><td>${esc(l.title)}</td><td>${l.status}</td><td><button class="btn o" onclick="edit('${l.id}')">Düzenle</button> <button class="btn o" onclick="del('${l.id}')">Sil</button></td></tr>`).join('');
 const s=(await sb.from('site_settings').select('*').single()).data||{};for(const k in s){const e=$('#sf').elements[k];if(e&&e.type!='file')e.value=s[k]||''}}
function show(l){const f=$('#f');f.hidden=false;photos=[...(l?.photos||[])];$('#ft').textContent=l?'İlanı düzenle':'Yeni ilan';
 for(const e of f.elements){if(!e.name)continue;if(e.type=='checkbox')e.checked=l?l.published:true;else e.value=l?.[e.name]??''}pv();f.scrollIntoView()}
function pv(){$('#pv').innerHTML=photos.map((u,i)=>`<img src="${esc(u)}" alt="" style="height:70px;display:inline-block;margin:4px;cursor:pointer" data-i="${i}" title="Kaldırmak için tıkla">`).join('');
 $('#pv').querySelectorAll('img').forEach(im=>im.onclick=()=>{photos.splice(+im.dataset.i,1);pv()})}
window.edit=id=>show(rows.find(r=>r.id==id));window.del=async id=>{if(confirm('İlan silinsin mi?')){await sb.from('listings').delete().eq('id',id);load()}};
$('#new').onclick=()=>show();
$('#in').onclick=async()=>{const r=await sb.auth.signInWithPassword({email:$('#em').value,password:$('#pw').value});if(r.error)$('#er').textContent='E-posta veya şifre hatalı.';else gate()};
$('#out').onclick=async()=>{await sb.auth.signOut();gate()};
$('#f').onsubmit=async e=>{e.preventDefault();try{const f=e.target,d={};for(const x of f.elements){if(!x.name||x.name=='id')continue;d[x.name]=x.type=='checkbox'?x.checked:(x.type=='number'?(x.value===''?null:+x.value):x.value)}
 for(const file of $('#fp').files)photos.push(await up(file));d.photos=photos;const id=f.elements.id.value;
 const r=id?await sb.from('listings').update(d).eq('id',id):await sb.from('listings').insert(d);if(r.error)throw r.error;f.hidden=true;$('#fp').value='';load()}catch(x){alert('Kaydedilemedi: '+x.message)}};
$('#sf').onsubmit=async e=>{e.preventDefault();try{const d={};for(const x of e.target.elements)if(x.name)d[x.name]=x.value;const lg=$('#lg').files[0];if(lg)d.logo=await up(lg);
 const r=await sb.from('site_settings').update(d).eq('id',1);if(r.error)throw r.error;alert('Kaydedildi')}catch(x){alert('Kaydedilemedi: '+x.message)}};
gate();
