// Market kuralları: günlük vitrin, eşya, harita, görünüm, yaratık, elmas, günlük görev ve deneme reklamı. Ekranı bilmez (ekran/market.js).
// Elmas yalnız görünüm ve harita alır, savaş gücü almaz. Paralı harita ve görünümler elmasla da alınır (kod sonuna :e, kur market.json elmasKur). Gerçek para yoktur: elmas paketleri denemedir.
(EM=>{const Y=EM.yaratik,M=()=>EM.veri.market,say=v=>Math.max(0,Math.floor(+v)||0),obje=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
const bos=()=>({gun:0,al:{},yar:[],gorev:{},alinan:[],reklam:0,hediye:{gun:0,n:0},harita:null,haritalar:[0],sahip:[],sec:{},deneme:0});
// kayıttan gelen bozuk ya da yabancı alanları atar
function duzelt(S){const m={...bos(),...obje(S.market)},V=EM.veri,sayilar=o=>Object.fromEntries(Object.entries(obje(o)).filter(([k])=>/^[\w:-]{1,24}$/.test(k)).map(([k,v])=>[k,say(v)]));
m.gun=say(m.gun);m.reklam=say(m.reklam);m.deneme=say(m.deneme);m.al=sayilar(m.al);m.gorev=sayilar(m.gorev);m.alinan=(Array.isArray(m.alinan)?m.alinan:[]).filter(g=>M().gorevler[g]||g==='hepsi');m.hediye={gun:say(obje(m.hediye).gun),n:say(obje(m.hediye).n)};
m.yar=(Array.isArray(m.yar)?m.yar:[]).filter(y=>y&&satilik().includes(y.no)).map(y=>({no:y.no,sv:Math.min(95,Math.max(1,say(y.sv))),ind:Math.min(.5,Math.max(0,+y.ind||0)),al:y.al?1:0}));
m.haritalar=[...new Set([0,...(Array.isArray(m.haritalar)?m.haritalar:[])])].filter(i=>Number.isInteger(i)&&V.arenalar[i]);if(!m.haritalar.includes(m.harita))m.harita=null;
m.sahip=[...new Set(Array.isArray(m.sahip)?m.sahip:[])].filter(g=>M().gorunum[g]);const s=obje(m.sec);m.sec={};for(const t of['vurus','cerceve','unvan'])if(m.sahip.includes(s[t])&&M().gorunum[s[t]].tip===t)m.sec[t]=s[t];
S.elmas=say(S.elmas);S.market=m;return S}
// --- gün ---
const bugun=(z=Date.now())=>Math.floor((z-new Date(z).getTimezoneOffset()*6e4)/864e5);
const zar=t=>()=>{t=t+0x6D2B79F5|0;let x=Math.imul(t^t>>>15,1|t);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
const satilik=()=>EM.veri.karakterler.map((k,i)=>i).filter(i=>!EM.veri.karakterler[i].boss&&!EM.veri.karakterler[i].kahraman);
// Yeni günde günlük sayılar sıfırlanır. Saat biraz geri alınırsa gün değişmez; çok gerideyse (saat yanlış kurulmuştu) bugüne dönülür.
function gunle(S,g=bugun()){const m=S.market;if(g===m.gun||g<m.gun&&m.gun-g<3)return false;Object.assign(m,{gun:g,al:{},gorev:{},alinan:[],reklam:0});if(m.hediye.gun>g)m.hediye.gun=0;
const r=zar(g*7919),L=satilik(),a=M().yaratik,bas=S.Y.find(y=>y.id===S.takim[0])||S.Y[0],sv=bas?bas.sv:5,yar=[];
while(yar.length<Math.min(a.adet,L.length)){const w=L.map(EM.odul.agirlik);let x=r()*w.reduce((p,q)=>p+q,0),i=0;while((x-=w[i])>0&&i<L.length-1)i++;const no=L.splice(i,1)[0];yar.push({no,sv:Math.max(3,Math.min(60,Math.round(sv*(.6+r()*.3)))),ind:yar.length?0:.25,al:0})}m.yar=yar;return true}
// günün indirimli eşya ve paketleri: herkeste aynı gün aynı
function indirimler(S){const r=zar(S.market.gun*104729),L=[...Object.entries(EM.veri.esyalar).filter(([,e])=>e.fiyat).map(([i])=>'i:'+i),...Object.keys(M().paketler).map(i=>'p:'+i)],o=[];while(o.length<M().indirim.adet)o.push({kod:L.splice(Math.floor(r()*L.length),1)[0],ind:[.2,.3,.4][Math.floor(r()*3)]});return o}
// --- satın alma. kod: i:eşya, p:paket, y:sıra, h:harita, g:görünüm ---
const yaratik=y=>Y.yeni(y.no,y.sv,{evrim:Y.uygunEvrim(y.no,y.sv)});
function urun(S,kod){const[t,v,e]=String(kod).split(':'),m=S.market,V=EM.veri,has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);let u=null;
if(t==='i'&&has(V.esyalar,v)&&V.esyalar[v].fiyat){const e=V.esyalar[v];u={ad:e.ad,an:e.an,para:e.fiyat,ic:{[v]:e.savas||1}}}
if(t==='p'&&has(M().paketler,v))u={...M().paketler[v]};
if(t==='y'&&m.yar[v]){const y=m.yar[v];u={ad:V.karakterler[y.no].ad,para:Math.max(1,Math.round(EM.odul.fiyat(yaratik(y))*M().yaratik.kat)),ind:y.ind,var:y.al?'Alındı':''}}
if(t==='h'&&V.arenalar[v]&&M().haritalar[v])u={ad:V.arenalar[v].ad,an:V.arenalar[v].an,...M().haritalar[v],var:m.haritalar.includes(+v)?'Sende var':''};
if(t==='g'&&has(M().gorunum,v))u={...M().gorunum[v],var:m.sahip.includes(v)?'Sende var':''};
if(e!=null){if(e!=='e'||!u||t!=='h'&&t!=='g'||!u.para)return null;u.elmas=Math.ceil(u.para/M().elmasKur);delete u.para}
if(!u)return null;u.kod=kod;const d=(t==='i'||t==='p')&&indirimler(S).find(d=>d.kod===kod);if(d){u.hak=Math.max(0,M().indirim.hak-(m.al[kod]||0));if(u.hak)u.ind=d.ind}
if(u.ind){u.ilk=u.para;u.para=Math.max(1,Math.round(u.para*(1-u.ind)))}
u.engel=u.var||(u.elmas?S.elmas<u.elmas?'Elmas yetmiyor':'':S.para<u.para?'Para yetmiyor':'');return u}
// elmasla alınabilen, henüz alınmamış her şey, ucuzdan pahalıya
const elmaslik=S=>[...M().haritalar.map((_,i)=>'h:'+i),...Object.keys(M().gorunum).map(i=>'g:'+i)].map(k=>{const u=urun(S,k);return u.elmas?u:urun(S,k+':e')}).filter(u=>u&&!u.var).sort((a,b)=>a.elmas-b.elmas);
function ver(S,o){S.para+=o.para||0;S.elmas+=o.elmas||0;for(const k in o.ic||{})S.esya[k]=(S.esya[k]||0)+o.ic[k]}
function al(S,kod){const u=urun(S,kod);if(!u||u.engel)return null;const[t,v]=kod.split(':'),m=S.market;if(u.elmas)S.elmas-=u.elmas;else S.para-=u.para;
if(t==='i'||t==='p'){ver(S,{ic:u.ic});m.al[kod]=(m.al[kod]||0)+1}
if(t==='y'){u.y=EM.odul.yakaladi(S,yaratik(m.yar[v]),'Satın alındı','Marketten');m.yar[v].al=1}
if(t==='h')m.haritalar.push(+v);if(t==='g'){m.sahip.push(v);m.sec[u.tip]=v}return u}
// --- harita ve görünüm seçimi ---
const harita=S=>S.market.haritalar.includes(S.market.harita)?S.market.harita:null;
function haritaSec(S,i){S.market.harita=S.market.haritalar.includes(i)?i:null}
function gorSec(S,tip,id){if(id&&S.market.sahip.includes(id)&&M().gorunum[id].tip===tip)S.market.sec[tip]=id;else delete S.market.sec[tip]}
const gorunum=(S,tip)=>M().gorunum[S.market.sec[tip]]||null;
// --- hediye: 7 adımlık sıra, gün kaçırmak sırayı bozmaz ---
const hediye=S=>{const h=S.market.hediye;return{n:h.n%M().hediye.length,var:h.gun<S.market.gun}};
function hediyeAl(S){const h=hediye(S);if(!h.var)return null;const o=M().hediye[h.n];ver(S,o);S.market.hediye={gun:S.market.gun,n:h.n+1};return o}
// --- günlük görevler ---
const gorevler=S=>{const D=M().donen;return[...M().sabit,D[S.market.gun%D.length]].map(id=>{const g=M().gorevler[id],n=Math.min(g.n,S.market.gorev[id]||0);return{id,...g,yap:n,hedef:g.n,bitti:n>=g.n,alindi:S.market.alinan.includes(id)}})};
// biten görevleri döndürür
function olay(S,...adlar){if(!S.market)return[];gunle(S);const o=gorevler(S).filter(g=>!g.bitti).map(g=>g.id);for(const a of adlar)S.market.gorev[a]=(S.market.gorev[a]||0)+1;return gorevler(S).filter(g=>g.bitti&&o.includes(g.id))}
const hepsi=S=>({elmas:M().hepsi,hazir:gorevler(S).every(g=>g.alindi),alindi:S.market.alinan.includes('hepsi')});
function gorevAl(S,id){if(id==='hepsi'){const h=hepsi(S);if(!h.hazir||h.alindi)return null;S.market.alinan.push(id);ver(S,{elmas:h.elmas,ic:{evrimtasi:1}});return{para:0,elmas:h.elmas,tas:1}}const g=gorevler(S).find(g=>g.id===id);if(!g||!g.bitti||g.alindi)return null;S.market.alinan.push(id);ver(S,{para:g.para,elmas:g.elmas});return g}
// --- deneme satın alma ve deneme reklamı ---
const paketHak=(S,id)=>!S.market.al['e:'+id];
function paketAl(S,id){const p=Object.prototype.hasOwnProperty.call(M().elmasPaketi,id)&&M().elmasPaketi[id];if(!p||!paketHak(S,id))return null;S.market.al['e:'+id]=1;S.market.deneme+=p.elmas;ver(S,{elmas:p.elmas});return p}
const reklamHak=S=>Math.max(0,M().reklam.gunluk-S.market.reklam);
function reklamOdul(S,id){const o=Object.prototype.hasOwnProperty.call(M().reklam.oduller,id)&&M().reklam.oduller[id];if(!o||!reklamHak(S))return null;S.market.reklam++;ver(S,o);return o}
const bekleyen=S=>{const h=hepsi(S);return hediye(S).var||gorevler(S).some(g=>g.bitti&&!g.alindi)||h.hazir&&!h.alindi};
EM.market={bos,duzelt,bugun,gunle,indirimler,urun,elmaslik,al,yaratik,harita,haritaSec,gorSec,gorunum,hediye,hediyeAl,gorevler,olay,hepsi,gorevAl,paketHak,paketAl,reklamHak,reklamOdul,bekleyen}})(globalThis.EM=globalThis.EM||{});
