// Yaratık, seviye, XP ve evrim (CreatureManager, EvolutionManager).
// Yaratık kaydı: {id, uid, no (karakterler.json sırası), sv, xp, evrim (0-2), ad?, z (kazandığı savaş)}
(EM=>{const V=()=>EM.veri,K=()=>V().kurallar.seviye,DG=['can','saldiri','savunma','ozelSaldiri','ozelSavunma','hiz'];
const tur=y=>V().karakterler[y.no],sonEvrim=y=>tur(y).evrimler.length-1;
const uid=()=>Array.from({length:7},()=>'0123456789abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random()*36)]).join('');
const buyume=sv=>1+K().buyume*(sv-1);
// seviyesine uyan evrim (rakip ve yabani yaratıklar için)
const uygunEvrim=(no,sv)=>Math.min(V().karakterler[no].evrimler.length-1,(V().karakterler[no].evrimSv||K().evrim).filter(e=>sv>=e).length);
const yeni=(no,sv=5,x)=>{const u=uid();return{id:'y'+u,uid:u,no,sv,xp:0,evrim:uygunEvrim(no,sv),z:0,...x}};
const evrimAdi=y=>tur(y).evrimler[Math.min(y.evrim,sonEvrim(y))],ad=y=>y.ad||evrimAdi(y),resim=y=>tur(y).resim[Math.min(y.evrim,sonEvrim(y))];
function degerler(y){const t=tur(y),o={};
if(t.boss){const g=buyume(y.sv)/buyume(100),a=V().kurallar.boss.canAlt;for(const d of DG)o[d]=Math.max(1,Math.round(t.deger[d]*g));o.can=Math.max(1,Math.round(t.deger.can*g*(a+(1-a)*y.sv/100)));for(const d of DG)o[d]=Math.round(o[d]*(1+(y.gel?.[d]||0)*V().gelisim.deger.artis));return o}
// denge: toplamı yüksek yaratıklar biraz törpülenir, can farkı daraltılır (kurallar.json seviye.denge)
const n=K().denge,top=DG.reduce((a,d)=>a+t.deger[d],0),c=K().evrimCarpan[Math.min(y.evrim,2)]*EM.hes.pow(n.ortalama/top,n.us)*buyume(y.sv);
const gl=d=>1+(y.gel?.[d]||0)*V().gelisim.deger.artis;for(const d of DG){const x=d==='can'?n.can*EM.hes.pow(t.deger.can/n.can,n.canUs):t.deger[d];o[d]=Math.max(1,Math.round(x*c*gl(d)))}return o}
const guc=y=>{const d=degerler(y);return DG.reduce((a,k)=>a+d[k],0)};
// --- XP ---
const xpGerek=sv=>Math.round((20+6*sv)*(.5+.05*sv));
const xpOdul=(sv,boss)=>{const o=V().kurallar.odul;return Math.round((o.xpTaban+o.xpSeviye*sv)*(boss?o.boss:1))};
function xpEkle(y,n){const once=y.sv;if(tur(y).boss||y.sv>=K().enCok)return 0;y.xp+=Math.max(0,Math.round(n));while(y.sv<K().enCok&&y.xp>=xpGerek(y.sv)){y.xp-=xpGerek(y.sv);y.sv++}if(y.sv>=K().enCok)y.xp=0;return y.sv-once}
// --- evrim ---
const evrimSeviye=y=>y.evrim<sonEvrim(y)?(tur(y).evrimSv||K().evrim)[y.evrim]:null;
const evrilir=y=>{const e=evrimSeviye(y);return e!=null&&y.sv>=e};
function evril(y,esya){if(!evrilir(y)||!(esya.evrimtasi>0))return false;esya.evrimtasi--;y.evrim++;return true}
EM.yaratik={DG,tur,ad,evrimAdi,resim,uid,yeni,uygunEvrim,degerler,guc,buyume,xpGerek,xpOdul,xpEkle,evrimSeviye,evrilir,evril,sonEvrim}})(globalThis.EM=globalThis.EM||{});
