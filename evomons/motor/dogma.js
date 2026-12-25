// Yaratık doğması ve güvenlik katmanı. Hiçbir yaratık kontrol() olumlu demeden oluşmaz.
// Buradaki harita KURMACADIR (veri/bolgeler.json). Gerçek sürümde EM.dogma.kaynak sunucudan gelecek ve sunucu aynı kontrolü kendisi de yapacak.
(EM=>{const V=()=>EM.veri,ADIM=['Konum alındı','Konum doğruluğu','Yol ve yaya alanı','Yasak bölge','Güvenlik tamponu','Erişim izni','Sonuç'];
const icinde=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[d,e]=P[j];if(b>y!==e>y&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
const uzak=(P,x,y)=>{if(icinde(P,x,y))return 0;let m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[j],[c,d]=P[i],L=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/L));m=Math.min(m,Math.hypot(x-a-t*(c-a),y-b-t*(d-b)))}return m};
// yedi adımlı kontrol; ilk olumsuzda durur, sonrakilere bakılmaz. n: {x,y,dogruluk} ya da null, B: bölge verisi ya da null
function kontrol(n,B){const L=[],ek=(ok,an)=>{L.push({ad:ADIM[L.length],ok,an});return ok},son=ok=>{while(L.length<6)L.push({ad:ADIM[L.length],ok:null,an:'Bakılmadı'});L.push({ad:ADIM[6],ok,an:ok?'Bütün kontroller olumlu, yaratık doğabilir':'Yaratık oluşturulmaz'});return{ok,adim:L,bolge:ok?b:null}};let b=null;
if(!ek(!!n&&isFinite(n.x)&&isFinite(n.y),n?'Konum okundu':'Konum yok'))return son(false);
const enCok=B?.dogrulukEnCok??20;if(!ek(n.dogruluk<=enCok,`±${Math.round(n.dogruluk)} m, sınır ${enCok} m`))return son(false);
if(!B){ek(false,'Bu yer için yol ve tesis verisi yok, güvenli sayılmaz');return son(false)}
const ic=B.yasak.find(z=>icinde(z.p,n.x,n.y));b=B.izinli.find(z=>icinde(z.p,n.x,n.y));
if(!ic&&!ek(!!b,b?b.ad:'Sınıflandırılamayan yer, güvenli sayılmaz'))return son(false);if(ic)ek(true,ic.ad);
if(!ek(!ic,ic?ic.ad+' yasak bölge':'Yasak bölgede değil'))return son(false);
// konum hatası da tampona eklenir
const t=B.yasak.find(z=>uzak(z.p,n.x,n.y)<z.tampon);if(!ek(!t,t?`${t.ad} çok yakın (${Math.round(uzak(t.p,n.x,n.y))} m, en az ${t.tampon} m)`:'Tamponların dışında'))return son(false);
const e=b.tur==='avm'?!b.izin?'AVM yönetiminin izni yok':!b.ortak?'Ortak alan değil':null:b.ozel?'Özel mülk':!b.yaya||!b.kaldirim?'Yaya için uygun değil':b.trafik!=='düşük'?'Araç trafiği yüksek':b.cikmaz?'Çıkmaz sokak':null;
if(!ek(!e,e||'Halka açık yaya alanı'))return son(false);return son(true)}
// oyuncu yasak alana yaklaşınca yaratıklar gizlenir
const tehlike=(x,y,B)=>B.yasak.find(z=>z.tur!=='ozel'&&z.tur!=='magaza'&&uzak(z.p,x,y)<z.tampon)||null;
const rast=t=>()=>{t=(t+0x6D2B79F5)|0;let a=Math.imul(t^t>>>15,1|t);a=a+Math.imul(a^a>>>7,61|a)^a;return((a^a>>>14)>>>0)/4294967296};
const geceMi=h=>{const[a,b]=V().dogma.gece;return h>=a||h<b},gunun=t=>{const L=V().dogma.etkinlik;return L[Math.floor(t/864e5)%L.length]};
const cevre=(x,y,B)=>B.cevre.filter(c=>uzak(c.p,x,y)<=V().dogma.cevreUzak).map(c=>c.tur);
function turSec(kat,cv,gece,gun,r){const K=V().dogma.kategori[kat],sever=[...cv.flatMap(c=>V().dogma.cevre[c]),...(gece?V().dogma.cevre.gece:[])];let L=V().karakterler.map((k,i)=>({i,k})).filter(x=>!x.k.kahraman).filter(({k})=>K.nadir.includes(k.boss?'Boss':k.nadir));if(kat==='normal')L=[...L,...V().karakterler.map((k,i)=>({i,k})).filter(x=>!x.k.kahraman).filter(({k})=>k.nadir==='Özel'&&k.tur.some(t=>sever.includes(t)))]; /* çevresine uyan özel yaratıklar o çevrede sıradanlaşır */if(kat==='etkinlik'){const E=V().karakterler.map((k,i)=>({i,k})).filter(x=>!x.k.kahraman).filter(({k})=>!k.boss&&k.tur.includes(gun));if(E.length)L=E}
const w=L.map(({k})=>k.tur.some(t=>sever.includes(t))?V().dogma.cevreKat:gece||!k.tur.some(t=>V().dogma.cevre.gece.includes(t))?1:.25);let z=r()*w.reduce((a,b)=>a+b,0);for(let i=0;i<L.length;i++)if((z-=w[i])<=0)return L[i].i;return L[0].i}
// o: {zaman (ms), saat (0-23), sv, B, kahraman (sahip olunan kahraman numaraları)}; tohum, adet, kahSans yalnız gerçek haritada (saha.js) verilir
function dogur({zaman,saat,sv,B,kahraman=[],tohum=0,adet=B.adet||V().dogma.adet,kahSans=V().dogma.kahraman.sans}){const D=V().dogma,dl=Math.floor(zaman/(D.dilim*6e4)),r=rast(dl*7919+saat+tohum),out=[],top=Object.values(D.kategori).reduce((a,k)=>a+k.w,0);let red=0;
const alan=z=>{const[a,,c]=z.p;return(c[0]-a[0])*(c[1]-a[1])},L=B.izinli,T=L.reduce((a,z)=>a+alan(z),0);
for(let d=0;out.length<adet&&d<900;d++){let q=r()*T,z=L[0];for(const k of L)if((q-=alan(k))<=0){z=k;break}const[a,,c]=z.p,x=a[0]+r()*(c[0]-a[0]),y=a[1]+r()*(c[1]-a[1]);
if(!kontrol({x,y,dogruluk:5},B).ok){red++;continue}if(out.some(o=>Math.hypot(o.x-x,o.y-y)<34))continue;
const gc=geceMi(saat);let k=r()*top,kat='normal';for(const ad in D.kategori)if((k-=D.kategori[ad].w)<=0){kat=ad;break}if(gc&&kat==='normal'&&r()<.06)kat='efsanevi';const cv=z.cevre||cevre(x,y,B),no=turSec(kat,cv,gc,gunun(zaman),r),boss=kat==='boss',s=boss?V().kurallar.boss.seviyeler.reduce((a,b)=>b<=sv+12?b:a,V().kurallar.boss.seviyeler[0]):Math.max(2,Math.min(95,sv-3+Math.floor(r()*6)+(D.kategori[kat].sv||0))),h=r()*6.28,m=r()*16;
out.push({id:dl+'-'+out.length,x,y,yx:x+Math.cos(h)*m,yy:y+Math.sin(h)*m,kat,no,sv:s,yer:z.ad,cevre:cv})}// kahraman (Baro Başkan): dokuz dilimden birinde, denetimden geçmiş bir yaratığın yerine çıkar. Zarı yalnız zamana bağlıdır, saat düğmesiyle değişmez
const KH=D.kahraman,kr=rast(dl*104729+77+tohum),no=V().karakterler.findIndex(k=>k.kahraman);if(no>=0&&out.length&&!kahraman.includes(no)&&kr()<kahSans){const i=Math.floor(kr()*out.length);out[i]={...out[i],id:'kahraman-'+dl,kat:'kahraman',no,sv:Math.max(KH.enAz,Math.min(95,sv+KH.sv))}}
return{liste:out,red,dilim:dl}}
EM.dogma={rast,ADIM,kontrol,tehlike,dogur,geceMi,gunun,icinde,uzak,kaynak:{ad:'Dosyadaki örnek veri',sunucu:0,bolge:()=>V().bolgeler,liste:o=>dogur({...o,B:V().bolgeler})}}})(globalThis.EM=globalThis.EM||{});
