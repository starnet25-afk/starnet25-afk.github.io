// Gerçek konumla keşif: ilin sokak verisini (saha/<il>.js) açar, oyuncunun çevresini dogma.js'in bölge biçimine çevirir.
// Konum yalnız burada, bellekte kullanılır: kaydedilmez, gönderilmez. Bütün ilin verisi telefondadır, çevre internetten sorulmaz.
// Güvenlik: noktalar hazırla.py'de elenmiştir, burada her yaratık için dogma.kontrol yeniden çalışır. Sunucu denetimi ve sahte konum tespiti YOKTUR.
(EM=>{const D=EM.dogma,BR=5e-6,YARI=650,MY=111132.95,G=1000; // G: arama karesinin kenarı (tam sayı birim)
const coz=(s,{n1,e})=>{const b=atob(s);let p=0;const v=()=>{let n=0,k=1,c;do{c=b.charCodeAt(p++);n+=(c&127)*k;k*=128}while(c&128);return n%2?-(n+1)/2:n/2};let x=0,y=0;const top=v(),L=[];for(let i=0;i<top;i++){const t=e?v():0,u=n1?1:v(),c=new Int32Array(u*2);for(let j=0;j<u;j++){c[2*j]=x+=v();c[2*j+1]=y+=v()}L.push({t,c})}return L};
const dizin=L=>{const M=new Map();for(const o of L){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<o.c.length;i+=2){a=Math.min(a,o.c[i]);c=Math.max(c,o.c[i]);b=Math.min(b,o.c[i+1]);d=Math.max(d,o.c[i+1])}for(let i=Math.floor(a/G);i<=Math.floor(c/G);i++)for(let j=Math.floor(b/G);j<=Math.floor(d/G);j++){const k=i+','+j;M.has(k)?M.get(k).push(o):M.set(k,[o])}}return M};
function ac(V){const S={ad:V.ad,surum:V.surum,o:V.o};for(const[k,a]of[['ana',{e:1}],['sokak',{e:1}],['kapali',{e:1}],['park',{e:1}],['nokta',{n1:1}]])S[k]=dizin(coz(V[k],a));return S}
// düzlem: başlangıç noktasına göre metre. x doğu, y güney (ekran yönü)
function duzlem(S,lat,lon){const mx=111412.84*Math.cos(lat*Math.PI/180)-93.5*Math.cos(3*lat*Math.PI/180);return{lat,lon,mx,m:(la,lo)=>({x:(lo-lon)*mx,y:(lat-la)*MY}),b:(i,j)=>[(S.o[0]+i*BR-lon)*mx,(lat-S.o[1]-j*BR)*MY],t:(x,y)=>[Math.round((lon+x/mx-S.o[0])/BR),Math.round((lat-y/MY-S.o[1])/BR)]}}
const topla=(M,[i0,j0],[i1,j1])=>{const s=new Set();for(let i=Math.floor(i0/G);i<=Math.floor(i1/G);i++)for(let j=Math.floor(j0/G);j<=Math.floor(j1/G);j++)for(const o of M.get(i+','+j)||[])s.add(o);return[...s]};
const serit=([a,b],[c,d],w)=>{const L=Math.hypot(c-a,d-b)||1,u=(c-a)/L*w,v=(d-b)/L*w;return[[a-u-v,b-v+u],[c+u-v,d+v+u],[c+u+v,d+v-u],[a-u+v,b-v-u]]};
const YOL_Y=2.5,ANA_Y=4;
// oyuncunun çevresi: dogma.kontrol'ün beklediği {izinli, yasak, cevre} ve çizim için çizgiler
function cevre(S,dz,x,y,Y=YARI){const a=dz.t(x-Y,y+Y),b=dz.t(x+Y,y-Y),al=k=>topla(S[k],a,b).map(o=>{const p=[];for(let i=0;i<o.c.length;i+=2)p.push(dz.b(o.c[i],o.c[i+1]));return{t:o.t,p,o}}),yak=p=>p.some(q=>Math.abs(q[0]-x)<Y&&Math.abs(q[1]-y)<Y);
const ana=al('ana'),sokak=al('sokak'),kapali=al('kapali'),park=al('park'),nokta=al('nokta').filter(o=>yak(o.p)),yasak=kapali.map(z=>({tur:'kapali',ad:'Kapalı bölge',p:z.p,tampon:3}));
const bol=(L,w,f)=>{for(const l of L)for(let i=1;i<l.p.length;i++){const s=[l.p[i-1],l.p[i]];if(Math.max(s[0][0],s[1][0])<x-Y||Math.min(s[0][0],s[1][0])>x+Y||Math.max(s[0][1],s[1][1])<y-Y||Math.min(s[0][1],s[1][1])>y+Y)continue;yasak.push({...f(l),p:serit(...s,w)})}};
bol(ana,ANA_Y,l=>({tur:'anacadde',ad:l.t===35?'Demiryolu':'Ana cadde',tampon:l.t-ANA_Y}));bol(sokak,YOL_Y,()=>({tur:'tasit',ad:'Taşıt yolu',tampon:0}));
// Kullanıcının kararı (2026-12-24): ana caddeler dışındaki sokaklar açık. Açık veride kaldırım bilgisi yok; bu yüzden nokta eksenden 5 m dışarıdadır ve yaratığa 40 m'den ulaşılır, noktanın üstüne gidilmez.
const izinli=nokta.map(o=>{const[a,b]=o.p[0];return{tur:'sokak',ad:'Ara sokak',yaya:1,kaldirim:1,trafik:'düşük',i:o.o.c[0],j:o.o.c[1],p:[[a-1,b-1],[a+1,b-1],[a+1,b+1],[a-1,b+1]]}});
return{x,y,surum:S.surum,ad:S.ad,dogrulukEnCok:20,izinli,yasak,cevre:park.map(z=>({tur:'orman',ad:'Park',p:z.p})),ciz:{ana,sokak,kapali,park},bos:!ana.length&&!sokak.length}}
// Her 300 metrelik karede her 20 dakikada en çok dört yaratık. Kare numarasından türetilir: aynı yerde herkes aynısını görür, oyuncunun yeri sonucu değiştirmez.
const KX=700,KY=540,ADET=4,karma=(...a)=>{let h=2166136261;for(const n of a){h=Math.imul(h^(n&65535),16777619);h=Math.imul(h^(n>>>16),16777619)}return h>>>3};
function dogur(S,dz,B,{zaman,saat,sv,kahraman=[]}){const K=new Map(),out=[],dl=Math.floor(zaman/(EM.veri.dogma.dilim*6e4)),ic=Math.min(420,YARI-230);for(const z of B.izinli){const k=Math.floor(z.i/KX)+','+Math.floor(z.j/KY);K.has(k)?K.get(k).push(z):K.set(k,[z])}
for(const[k,L]of K){const[i,j]=k.split(',').map(Number),[mx,my]=dz.b((i+.5)*KX,(j+.5)*KY);if(Math.hypot(mx-B.x,my-B.y)>ic)continue; // karenin tamamı çevrenin içinde olmalı, yoksa sonuç oyuncuya göre değişirdi
L.sort((a,b)=>a.i-b.i||a.j-b.j);const yk=z=>z.p.some(q=>Math.abs(q[0]-mx)<330&&Math.abs(q[1]-my)<330)||D.uzak(z.p,mx,my)<330,A={...B,izinli:L,yasak:B.yasak.filter(yk),cevre:B.cevre.filter(yk)};
for(const y of D.dogur({zaman,saat,sv,B:A,kahraman,tohum:karma(i,j),adet:Math.min(ADET,Math.ceil(L.length/2)),kahSans:EM.veri.dogma.kahraman.sans/3}).liste){y.id=k+'/'+y.id;y.yx=y.x;y.yy=y.y;y.yer='Gerçek keşif';if(D.kontrol({x:y.x,y:y.y,dogruluk:5},B).ok)out.push(y)}}return{liste:out,dilim:dl}}
const IL={erzurum:'Erzurum'};let yuk=null;
const yukle=(il='erzurum')=>yuk||(yuk=new Promise((ok,no)=>{const bit=()=>{try{const S=ac(EM.sahaVeri[il]);delete EM.sahaVeri[il];ok(S)}catch(e){yuk=null;no(e)}};if(EM.sahaVeri?.[il])return bit();const e=document.createElement('script'),f=`saha/${il}.js`;e.src=EM.dosya?EM.dosya(f):f;e.onload=bit;e.onerror=()=>{yuk=null;e.remove();no(Error('Sokak verisi açılamadı'))};document.head.append(e)}));
EM.saha={IL,YARI,ac,duzlem,cevre,dogur,yukle,acik:0,al:new Set()}})(globalThis.EM=globalThis.EM||{});
