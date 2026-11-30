(function(){
  "use strict";
  var $ = function(s){return document.querySelector(s)};
  var TL = new Intl.NumberFormat("tr-TR");
  var durum = {tip:"hepsi", tur:"", sira:"yeni", q:""};
  var favoriler = [];
  try{ favoriler = JSON.parse(localStorage.getItem("fav")||"[]"); }catch(e){}
  function kaydetFav(){ try{ localStorage.setItem("fav", JSON.stringify(favoriler)); }catch(e){} }
  function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}); }
  function fiyatYaz(i){ return TL.format(i.fiyat)+" ₺"+(i.tip==="kiralik"?" <small>/ay</small>":""); }
  function wa(metin){ return "https://wa.me/"+OFIS.wa+"?text="+encodeURIComponent(metin); }

  /* ---- Ofis bilgileri ---- */
  document.title = OFIS.ad+" – "+OFIS.slogan;
  ["#ofisAd","#altAd"].forEach(function(s){ $(s).textContent = OFIS.ad; });
  $("#heroEtiket").textContent = OFIS.slogan;
  $("#paftaNo").textContent = OFIS.pafta;
  $("#paftaSehir").textContent = OFIS.sehir.toLocaleUpperCase("tr-TR");
  $("#araBtn").href = "tel:"+OFIS.tel.replace(/\s/g,"");
  $("#bTel").textContent = OFIS.tel; $("#bAdres").textContent = OFIS.adres; $("#bSaat").textContent = OFIS.saat;
  $("#yil").textContent = new Date().getFullYear();
  if(OFIS.vurgu) document.documentElement.style.setProperty("--vurgu", OFIS.vurgu);

  /* ---- Tema: otomatik → açık → koyu ---- */
  var temalar = ["auto","light","dark"], etiket = {auto:"Otomatik", light:"Açık", dark:"Koyu"};
  var tema = "auto";
  try{ tema = localStorage.getItem("tema") || "auto"; }catch(e){}
  function temaUygula(){
    var t = tema==="light" ? "light" : tema;
    document.documentElement.setAttribute("data-tema", tema==="light" ? "light" : tema);
    $("#temaEtiket").textContent = etiket[tema];
    $("#temaBtn").setAttribute("aria-label","Tema: "+etiket[tema].toLowerCase()+". Değiştirmek için basın.");
  }
  $("#temaBtn").addEventListener("click", function(){
    tema = temalar[(temalar.indexOf(tema)+1)%3];
    try{ localStorage.setItem("tema", tema); }catch(e){}
    temaUygula();
  });
  temaUygula();

  /* ---- Parsel haritası (öne çıkan 6 ilan) ---- */
  var POLY = [
    "40,50 215,40 205,170 50,175","225,40 395,55 385,170 215,170","405,55 565,45 560,175 395,170",
    "50,225 190,215 200,385 60,375","205,215 380,225 375,380 212,385","395,225 560,215 555,375 390,380"
  ];
  var NS = "http://www.w3.org/2000/svg";
  var harita = $("#harita");
  function merkez(p){ var n=p.split(" ").map(function(a){return a.split(",").map(Number)}); var x=0,y=0; n.forEach(function(c){x+=c[0];y+=c[1]}); return [x/n.length,y/n.length]; }
  function el(ad,att,txt){ var e=document.createElementNS(NS,ad); for(var k in att) e.setAttribute(k,att[k]); if(txt) e.textContent=txt; return e; }
  var oneCikan = ILANLAR.slice(0,6);
  harita.appendChild(el("path",{d:"M0 198 H600",class:"yol"}));
  harita.appendChild(el("text",{x:230,y:202,class:"yol-yazi"},"SOKAK"));
  oneCikan.forEach(function(i,k){
    var g = el("g",{}); var c = merkez(POLY[k]);
    var pl = el("polygon",{points:POLY[k],class:"parsel",tabindex:"0",role:"button","aria-label":i.baslik+", "+i.konum+", "+TL.format(i.fiyat)+" lira","data-id":i.id});
    pl.addEventListener("click",function(){ sec(i.id); });
    pl.addEventListener("keydown",function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); sec(i.id); } });
    pl.addEventListener("mouseenter",function(){ sec(i.id); });
    g.appendChild(pl);
    g.appendChild(el("text",{x:c[0],y:c[1]-8,"text-anchor":"middle",class:"p-no"},"ADA "+i.ada+" / "+i.parsel));
    g.appendChild(el("text",{x:c[0],y:c[1]+12,"text-anchor":"middle",class:"p-fiyat"}, i.m2+" m²"));
    harita.appendChild(g);
  });
  function sec(id){
    var i = ILANLAR.filter(function(x){return x.id===id})[0];
    Array.prototype.forEach.call(harita.querySelectorAll(".parsel"),function(p){
      var on = +p.getAttribute("data-id")===id;
      p.classList.toggle("aktif",on);
      var t = p.parentNode.querySelector(".p-fiyat"); if(t) t.style.fill = on ? "var(--vurgu-ustu)" : "";
    });
    $("#secili").innerHTML = '<div><h3>'+esc(i.baslik)+'</h3><p>'+esc(i.konum)+' · '+i.m2+' m² · '+fiyatYaz(i).replace(/<[^>]+>/g,"")+'</p></div><button class="btn kucuk" type="button">İncele</button>';
    $("#secili button").addEventListener("click",function(){ detay(id); });
  }
  sec(oneCikan[0].id);

  /* ---- Liste ve filtreler ---- */
  var turler = ILANLAR.map(function(i){return i.tur}).filter(function(v,k,a){return a.indexOf(v)===k});
  turler.forEach(function(t){ var o=document.createElement("option"); o.value=t; o.textContent=t; $("#tur").appendChild(o); });

  function liste(){
    var r = ILANLAR.filter(function(i){
      var q = durum.q.toLocaleLowerCase("tr-TR");
      return (durum.tip==="hepsi"||i.tip===durum.tip) && (!durum.tur||i.tur===durum.tur) &&
        (!q || (i.baslik+" "+i.konum).toLocaleLowerCase("tr-TR").indexOf(q)>-1);
    });
    if(durum.sira==="ucuz") r.sort(function(a,b){return a.fiyat-b.fiyat});
    if(durum.sira==="pahali") r.sort(function(a,b){return b.fiyat-a.fiyat});
    if(durum.sira==="m2") r.sort(function(a,b){return b.m2-a.m2});
    $("#sayi").textContent = r.length+" ilan listeleniyor";
    $("#liste").innerHTML = r.length ? r.map(function(i){
      var f = favoriler.indexOf(i.id)>-1;
      return '<li class="satir"><span class="damga '+(i.tip==="kiralik"?"kira":"")+'">'+(i.tip==="kiralik"?"Kiralık":"Satılık")+'<br>'+esc(i.tur)+'</span>'+
        '<div><h3><button type="button" data-d="'+i.id+'">'+esc(i.baslik)+'</button></h3><p class="konum">'+esc(i.konum)+' · Ada '+i.ada+' / Parsel '+i.parsel+'</p></div>'+
        '<span class="olcu">'+i.m2+' m²'+(i.oda!=="—"?' · '+esc(i.oda):'')+'</span><span class="fiyat">'+fiyatYaz(i)+'</span>'+
        '<button type="button" class="fav" data-f="'+i.id+'" aria-pressed="'+f+'" aria-label="'+esc(i.baslik)+' favorilere ekle">'+(f?"♥":"♡")+'</button></li>';
    }).join("") : '<li class="bos">Bu ölçütlere uyan ilan bulunamadı.</li>';
  }
  $("#liste").addEventListener("click",function(e){
    var d = e.target.closest("[data-d]"), f = e.target.closest("[data-f]");
    if(d) detay(+d.getAttribute("data-d"));
    if(f){ var id=+f.getAttribute("data-f"), k=favoriler.indexOf(id); if(k>-1) favoriler.splice(k,1); else favoriler.push(id); kaydetFav(); liste(); }
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-tip]"),function(b){
    b.addEventListener("click",function(){
      durum.tip = b.getAttribute("data-tip");
      Array.prototype.forEach.call(document.querySelectorAll("[data-tip]"),function(x){ x.setAttribute("aria-pressed", x===b); });
      liste();
    });
  });
  $("#tur").addEventListener("change",function(e){ durum.tur=e.target.value; liste(); });
  $("#sira").addEventListener("change",function(e){ durum.sira=e.target.value; liste(); });
  $("#q").addEventListener("input",function(e){ durum.q=e.target.value; liste(); });
  $("#filtre").addEventListener("submit",function(e){ e.preventDefault(); });
  liste();

  /* ---- Detay penceresi ---- */
  var dlg = $("#detay");
  function detay(id){
    var i = ILANLAR.filter(function(x){return x.id===id})[0];
    $("#detayIc").innerHTML = '<span class="damga '+(i.tip==="kiralik"?"kira":"")+'" style="display:inline-block">'+(i.tip==="kiralik"?"Kiralık":"Satılık")+' · '+esc(i.tur)+'</span>'+
      '<h3 id="dBaslik">'+esc(i.baslik)+'</h3><p class="konum">'+esc(i.konum)+' · Ada '+i.ada+' / Parsel '+i.parsel+'</p>'+
      '<dl class="d-liste"><div><dt>Fiyat</dt><dd>'+fiyatYaz(i)+'</dd></div><div><dt>Alan</dt><dd>'+i.m2+' m²</dd></div><div><dt>Oda</dt><dd>'+esc(i.oda)+'</dd></div></dl>'+
      '<p>'+esc(i.not)+'</p><p style="margin-top:1.4rem"><a class="btn" href="'+wa("Merhaba, “"+i.baslik+"” (Ada "+i.ada+" / Parsel "+i.parsel+") ilanı hakkında bilgi almak istiyorum.")+'" target="_blank" rel="noopener">WhatsApp’tan sor</a></p>';
    if(dlg.showModal) dlg.showModal(); else dlg.setAttribute("open","");
  }
  dlg.addEventListener("click",function(e){ if(e.target===dlg) dlg.close(); });

  /* ---- İletişim formu → WhatsApp ---- */
  $("#iletisimForm").addEventListener("submit",function(e){
    e.preventDefault();
    var f = e.target, m = "Merhaba, ben "+f.ad.value+(f.tel.value?" ("+f.tel.value+")":"")+".\n"+f.mesaj.value;
    window.open(wa(m),"_blank","noopener");
  });
})();
