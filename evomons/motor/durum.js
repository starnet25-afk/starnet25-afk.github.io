// Durum etkileri (StatusEffectManager). Kurallar veri/durumlar.json'da. f.d[durum]={n: kalan tur, s: kaç tur işledi}
(EM=>{const V=()=>EM.veri.durumlar;
// Aynı durum üst üste binmez, süresi yenilenir. Donma ve sersemleme birbirini de engeller, bitince bağışıklık başlar.
function uygula(f,ad,sure){const k=V()[ad];if(!k||f.hp<=0)return false;if(k.hareketsiz&&(f.bagisik>0||hareketsiz(f)))return false;if(f.boss&&k.hareketsiz&&f.bossDirenc)return false;const n=sure||k.sure;f.d[ad]={n:Math.max(n,f.d[ad]?.n||0),s:f.d[ad]?.s||0,yeni:1};return true}
const hareketsiz=f=>Object.keys(f.d).find(d=>V()[d].hareketsiz)||null;
const carp=(f,alan)=>Object.keys(f.d).reduce((m,d)=>m*(V()[d][alan]??1),1);
function temizle(f,yol){const s=[];for(const d of Object.keys(f.d))if(V()[d].temizle.includes(yol)){delete f.d[d];s.push(d)}return s}
// Tur sonu: can kaybı olaylarını döndürür, süreleri azaltır.
function turSonu(f){const L=[];for(const d of Object.keys(f.d)){const k=V()[d],x=f.d[d];if(k.can){const oran=k.can+(k.artis||0)*x.s,h=Math.min(f.hp,Math.max(1,Math.round(f.max*oran*(f.boss?.25:1))));f.hp-=h;x.s++;L.push({durum:d,d:h,hp:f.hp})}}return L}
function azalt(f){if(f.bagisik>0)f.bagisik--;for(const d of Object.keys(f.d)){const x=f.d[d];if(V()[d].hareketsiz){if(!x.islendi)continue;delete f.d[d];f.bagisik=EM.veri.kurallar.kontrolBagisik;continue}if(--x.n<=0)delete f.d[d]}}
EM.durum={uygula,hareketsiz,carp,temizle,turSonu,azalt}})(globalThis.EM=globalThis.EM||{});
