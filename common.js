const C=window.CONFIG||{},live=!!(C.SUPABASE_URL&&C.SUPABASE_ANON_KEY&&window.supabase);
const sb=live?supabase.createClient(C.SUPABASE_URL,C.SUPABASE_ANON_KEY):null;
const DEF={name:'[EMLAK OFİSİ ADI]',phone:'[TELEFON NUMARASI]',whatsapp:'[WHATSAPP NUMARASI]',email:'[E-POSTA ADRESİ]',address:'[İŞLETME ADRESİ]',instagram:'[INSTAGRAM ADRESİ]',facebook:'',advisors:''};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tl=n=>new Intl.NumberFormat('tr-TR').format(n)+' ₺';
const real=s=>!!s&&!/^\[.*\]$/.test(s);
const wa=n=>{let d=String(n||'').replace(/\D/g,'');if(d.startsWith('00'))d=d.slice(2);else if(d.startsWith('0'))d='90'+d.slice(1);else if(d.length===10)d='90'+d;return d};
function art(n=0){n=Number(n)||0;const h=[210,260,170,240][n%4];let w='';
 for(let y=0;y<5;y++)for(let x=0;x<3;x++)w+=`<rect x="${268+x*46}" y="${490-h+20+y*38}" width="26" height="22"/>`;
 const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#0B1626"/><g fill="none" stroke="#B8975A" stroke-width="1.5" opacity=".8"><path d="M0 490H800M60 520H740" opacity=".5"/><rect x="250" y="${490-h}" width="170" height="${h}"/><rect x="420" y="${490-h*.7}" width="140" height="${h*.7}"/><rect x="140" y="${490-h*.55}" width="110" height="${h*.55}"/>${w}<path d="M600 490V400M640 490V380M680 490V420" opacity=".45"/></g></svg>`;
 return 'data:image/svg+xml,'+encodeURIComponent(s)}
const SAMPLE=[1,2,3,4].map(i=>({id:i,no:'ÖRNEK-'+i,title:['Örnek Deniz Manzaralı Daire','Örnek Bahçeli Villa','Örnek Kiralık Rezidans','Örnek Ticari Alan'][i-1],price:[6500000,14900000,38000,52000][i-1],deal:i%2?'satilik':'kiralik',type:['Daire','Villa','Daire','İş Yeri'][i-1],city:'Örnek Şehir',district:'Örnek İlçe',hood:'Örnek Mah.',area:[135,320,110,90][i-1],rooms:['3+1','5+2','2+1','–'][i-1],baths:[2,4,1,1][i-1],floor:['5/8','Zemin+2','12/20','Zemin'][i-1],descr:'Bu bir örnek ilandır. Yönetim panelinden gerçek ilan ekleyin; bu kayıtlar Supabase bağlanınca otomatik kalkar.',photos:[],featured:i<4,published:true}));
async function getSettings(){if(!live)return{...DEF};const{data}=await sb.from('settings').select('*').eq('id',1).maybeSingle();return{...DEF,...Object.fromEntries(Object.entries(data||{}).filter(([,v])=>v))}}
async function getListings(){if(!live)return SAMPLE;const{data}=await sb.from('listings').select('*').eq('published',true).order('created_at',{ascending:false});return data||[]}
