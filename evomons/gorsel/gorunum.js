// Görüntü seçimi: Renderer2D (bugünkü çizim) ve Renderer25D (3B savaşçılar) aynı işlevleri sunar. 3B açılamaz, koparsa ya da yavaş kalırsa savaş bozulmadan 2B'ye döner.
// Ayar: 'oto' (olursa 2.5D), '2b', '3b'. localStorage 'kapisma-gor'. Oyun kaydına (kapisma1) dokunmaz.
(EM=>{const G=EM.gorsel=EM.gorsel||{},oku=k=>{try{return localStorage.getItem(k)}catch(e){return null}},yaz=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const AYAR='kapisma-gor',BEKCI='kapisma-gor-acilis',YAVAS='kapisma-gor-yavas',FPS='kapisma-gor-fps';
// önceki 3B açılışı yarıda kaldıysa (uygulama kapandı) otomatik ayar 2B'de kalır
if(oku(BEKCI)){yaz(BEKCI,null);yaz(YAVAS,'kapandi')}
const mod=()=>oku(AYAR)||'oto',uygun=()=>{const m=mod();if(m==='2b')return false;if(m==='oto'&&oku(YAVAS))return false;return G.varMi()};let sonNeden='';
const Renderer2D=(cv,s)=>EM.aksiyon.cizim(cv,s);
async function Renderer25D(cv,s){yaz(BEKCI,'1');let C=null,bitti=0;const bekci=()=>yaz(BEKCI,null);
try{await G.hazirla();const S=G.sahne;
const kukla=async(y,boy,ol,f)=>{if(G.figur.modelAdi(y)&&!S.dustu&&!bitti)try{return await G.figur.hazirla(y,boy,f,s)}catch(e){console.warn('3B model açılamadı, 2B kullanılıyor:',e.message)}return EM.kukla.hazirla(y,boy,ol)};
C=await EM.aksiyon.cizim(cv,s,{hazirla:kukla,net:2});
// 3B savaşçıları 2B kuklalarla değiştirir; savaşın durumu ve kamera olduğu gibi kalır
const ikiB=neden=>{if(bitti)return;bitti=1;sonNeden=neden;S.dinle.delete(ikiB);for(const[f,k]of[...C.K])if(k.uc)EM.kukla.hazirla(f.y,f.boy,1.6).then(q=>{C.K.set(f,q);k.kapat()}).catch(()=>{})};
S.dinle.add(ikiB);let sure=0,is=0,n=0,kotu=0;const kare=C.kare;setTimeout(bekci,3000);
C.kare=(dt,oz)=>{const t0=performance.now();try{kare(dt,oz)}catch(e){if(bitti)throw e;console.error(e);ikiB('çizim hatası')}if(bitti||dt<=0||dt>=.049)return;is+=performance.now()-t0;sure+=dt;if(++n<90)return;const ort=sure/n;sure=is=n=0;
G.seviye(C.kalite<.7?2:C.kalite<1?1:0);if(C.kalite<=.56&&ort>.036){if(++kotu>=2){if(mod()==='oto')yaz(YAVAS,'yavas');ikiB('telefon yavaş kaldı')}}else kotu=0};
C.ikiB=ikiB;C.kapat=()=>{bitti=1;bekci();S.dinle.delete(ikiB);for(const k of C.K.values())k.kapat?.()};Object.defineProperty(C,'ad',{get:()=>bitti?'2D':'2.5D'});sonNeden='';return C}
catch(e){bekci();throw e}}
async function kur(cv,s){const f3=[...s.T.a.L,...s.T.b.L].some(f=>G.figur.modelAdi(f.y));if(f3&&uygun())try{return await Renderer25D(cv,s)}catch(e){sonNeden=e.message;console.warn('2.5D açılamadı, 2B kullanılıyor:',e.message)}return Renderer2D(cv,s)}
Object.defineProperties(G,Object.getOwnPropertyDescriptors({kur,Renderer2D,Renderer25D,mod,uygun,modSec(m){yaz(AYAR,m);yaz(YAVAS,null)},get neden(){return sonNeden||(oku(YAVAS)==='yavas'?'telefon yavaş kaldı':oku(YAVAS)?'önceki açılış yarıda kaldı':'')},get otuz(){return oku(FPS)==='30'},otuzSec(v){yaz(FPS,v?'30':null)}}))})(globalThis.EM=globalThis.EM||{});
