// Kayıt (SaveManager). Anahtar aynı kalır (kapisma1); biçim v:3. Eski kayıtlar (v1 insan kartları, v2 dört güçlü kartlar) çevrilir, çevirmeden önce yedeklenir.
(EM=>{const KEY='kapisma1',YEDEK='kapisma1-yedek',YEDEK31='kapisma1-yedek31';
const bos=()=>({v:3,oyuncu:{xp:0,sv:1},Y:[],takim:[],yildiz:null,para:60,esya:{iksir:2,ilac:1,tas:3,parlaktas:0,muhur:0,evrimtasi:0,toz:12},won:[],lig:1,gorulen:[],arena:[0],boss:{},odul:[],mod:'pc',mac:[null,null],tab:'kart',ayar:{},kesif:{x:330,y:226,al:[]},sur:4,elmas:0,market:EM.market.bos()});
const eskiSev=c=>1+(c.ek||[]).reduce((a,b)=>a+b,0);
// evrim aşaması korunur: eski 1-4 -> 5-14, 5-9 -> 16-32, 10 ve üstü -> 36-70
const sevCevir=e=>e<5?5+(e-1)*3:e<10?16+(e-5)*4:Math.min(70,36+(e-10)*2);
function kartCevir(c,ben){const n=14;let no=c.yz?(c.yz[0]+5*c.yz[1])%n:0;const e=eskiSev(c),b=EM.veri.karakterler[no].boss,sv=b?20:sevCevir(e),t=EM.veri.karakterler[no];
const y=EM.yaratik.yeni(no,sv,{uid:c.uid||EM.yaratik.uid(),z:c.w||0});y.id=c.id||'y'+y.uid;y.evrim=b?0:e>=10?2:e>=5?1:0;const ad=(c.ad||'').trim();if(ad&&ad!=='Sen'&&ad!==t.ad&&!t.evrimler.includes(ad)&&(ben||c.fr))y.ad=ad;if(c.fr)y.fr=true;return y}
function cevir(S){if(!S||typeof S!=='object')return bos();if(S.v===3){const b=bos(),o={...b,...S,sur:4,kesif:{...b.kesif,...S.kesif},oyuncu:{...b.oyuncu,...S.oyuncu},esya:{...b.esya,...S.esya},ayar:{...b.ayar,...S.ayar}};o.Y=(o.Y||[]).filter(y=>EM.veri.karakterler[y.no]);return duzelt(o)}
if(!S.me)return bos();const N=bos();
if(!S.v)for(const c of S.deck||[]){const m=/^r(\d+)$/.exec(c.id);if(m&&!c.fr)c.yz=[(m[1]-1)%5,Math.floor((m[1]-1)/5),0,0,0]} // v1: insan kartının sırası yaratığa döner
N.Y=[kartCevir({...S.me,id:'ben'},true),...(S.deck||[]).map(c=>kartCevir(c))];
N.para=Math.max(0,S.para|0);N.won=(S.won||[]).slice();N.lig=S.lig||1;N.odul=S.odul||[];N.boss=Object.fromEntries((S.muhur||[]).map(x=>[x,1]));N.esya.muhur=(S.muhur||[]).length;N.mac=S.mac||N.mac;N.esya.evrimtasi=1;N.cevrildi=1;
const p=S.pick&&N.Y.find(y=>y.id===S.pick);N.takim=[...(p?[p.id]:[]),...N.Y.filter(y=>y!==p&&!y.fr).sort((a,b)=>b.sv-a.sv).map(y=>y.id)].slice(0,6);return duzelt(N)}
// dışarıdan gelen kayıt: yazılardan HTML işaretleri atılır, sayı beklenen yere yazı konsa da sayfada çalışmaz
const arit=x=>typeof x==='string'?x.replace(/[<>"'`]/g,'').slice(0,200):Array.isArray(x)?x.map(arit):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).filter(([k])=>k!=='__proto__').map(([k,v])=>[arit(k),arit(v)])):x;
function duzelt(S){const v=new Set(S.Y.map(y=>y.id));S.takim=[...new Set(S.takim)].filter(i=>v.has(i)&&!S.Y.find(y=>y.id===i).fr).slice(0,EM.veri.kurallar.takim);const b=S.Y.find(y=>!y.fr);if(!S.takim.length&&b)S.takim=[b.id];for(const y of S.Y)if(!S.gorulen.includes(y.no))S.gorulen.push(y.no);return EM.market.duzelt(S)}
function yukle(dep=localStorage){let h=null;try{h=dep.getItem(KEY)}catch(e){}if(!h)return bos();let S;try{S=JSON.parse(h)}catch(e){try{dep.setItem(YEDEK,h)}catch(_){}return bos()}if(S.v===3&&S.sur!==4)try{if(!dep.getItem(YEDEK31))dep.setItem(YEDEK31,h)}catch(e){}/* 4.0'dan önceki kayıt bir kez saklanır */if(S.v!==3)try{if(!dep.getItem(YEDEK))dep.setItem(YEDEK,h)}catch(e){}return cevir(S)}
const kaydet=(S,dep=localStorage)=>{try{dep.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}};
EM.kayit={KEY,YEDEK,YEDEK31,bos,cevir,kartCevir,yukle,kaydet,sevCevir,duzelt,arit}})(globalThis.EM=globalThis.EM||{});
