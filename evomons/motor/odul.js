// Rakipler ve savaş ödülleri: para, XP, eşya, mühür, yakalama kaydı, lig.
(EM=>{const Y=EM.yaratik,O=()=>EM.veri.kurallar.odul;
const NORMAL=()=>EM.veri.karakterler.map((t,i)=>i).filter(i=>!EM.veri.karakterler[i].boss&&!EM.veri.karakterler[i].kahraman),BOSS=()=>EM.veri.karakterler.map((t,i)=>i).filter(i=>EM.veri.karakterler[i].boss);
// n. rakip: baş yaratığı n numaralı karakter; seviye ve takım büyüklüğü ligle artar
function rakip(n,lig=1){const N=NORMAL(),t=EM.veri.karakterler[n];if(t.boss){const L=EM.veri.kurallar.boss.seviyeler,sv=L[Math.min(L.length-1,lig-1)];return{id:'r'+(n+1),no:n,boss:1,sv,zorluk:'boss',takim:[Y.yeni(n,sv,{id:'r'+(n+1),uid:'r'+(n+1)})]}}
const sv=Math.min(98,4+n*2+(lig-1)*22),adet=Math.min(6,1+Math.floor(n/4)+(lig-1)),L=[];for(let i=0;i<adet;i++)L.push(Y.yeni(N[(n+i*5)%N.length],Math.max(2,sv-(i?1:0)),{id:`r${n+1}-${i}`,uid:`r${n+1}-${i}`}));L[0].id=L[0].uid='r'+(n+1);
return{id:'r'+(n+1),no:n,sv,zorluk:lig>1||n>=8?'zor':n>=4?'orta':'kolay',takim:L.reverse()}}
const rakipler=lig=>[...NORMAL(),...BOSS()].map(n=>rakip(n,lig));
const YW={Sıradan:5,Nadir:4,Özel:2.5,Efsanevi:1},yw=n=>YW[EM.veri.karakterler[n].nadir]||1,yabaniSans=n=>NORMAL().includes(n)?yw(n)/NORMAL().reduce((a,i)=>a+yw(i),0):0;
const yabani=(sv,zar=Math.random)=>{const L=NORMAL(),w=L.map(yw);let r=zar()*w.reduce((a,b)=>a+b),i=0;while((r-=w[i])>0)i++;const x=Math.max(2,Math.min(95,sv-3+Math.floor(zar()*6)));return Y.yeni(L[i],x)};
// yakalanan yaratık kayda girer: tarih, yer ve nasıl yakalandığıyla birlikte
function yakaladi(S,b,nasil,yer){const y={...b,id:'y'+Y.uid(),uid:Y.uid(),xp:0,z:0,tarih:Date.now(),nasil,...(yer?{yer}:{})};S.Y.push(y);if(S.takim.length<EM.veri.kurallar.takim)S.takim.push(y.id);if(!S.gorulen.includes(y.no))S.gorulen.push(y.no);if(nasil==='Savaşta'||nasil==='Kamerayla')EM.market.olay(S,'yakala');return y}
const birakToz=y=>5+Math.floor(y.sv/5)+(y.agac||[]).length*3;
// Satış. Son yaratık satılmaz; Baro (kahraman) yalnız Rekabet maçında el değiştirir. Fiyat bilerek düşüktür: savaşmak satmaktan kârlı kalır.
const SAT={Sıradan:10,Nadir:18,Özel:45,Efsanevi:120,Boss:200},fiyat=y=>Math.round((SAT[EM.veri.karakterler[y.no].nadir]||10)*(1+y.sv/40)*(1+y.evrim*.4)+(y.agac||[]).length*6);
const benim=S=>S.Y.filter(y=>!y.fr),satilir=(S,y)=>!!y&&!y.fr&&!EM.veri.karakterler[y.no].kahraman&&benim(S).length>1;
// markete: olmayan, satılamayan ve son yaratık atlanır. Son satış geri alınabilsin diye saklanır
function sat(S,idler){const L=[];let f=0;const takim=S.takim.slice();for(const id of new Set(idler)){const y=S.Y.find(y=>y.id===id);if(!satilir(S,y))continue;f+=fiyat(y);L.push(y);S.Y=S.Y.filter(x=>x!==y)}if(!L.length)return null;S.para+=f;S.sonSatis={Y:L,f,takim};EM.kayit.duzelt(S);return{n:L.length,f}}
function satGeri(S){const g=S.sonSatis;if(!g||S.para<g.f)return false;S.para-=g.f;S.Y.push(...g.Y.filter(y=>!S.Y.some(x=>x.id===y.id)));S.takim=g.takim;delete S.sonSatis;EM.kayit.duzelt(S);return true}
// aynı türden fazlalar: her türün en iyisi ve takımdakiler kalır
function fazla(S){const en={};for(const y of benim(S)){const e=en[y.no];if(!e||y.sv+y.evrim*100>e.sv+e.evrim*100)en[y.no]=y}return benim(S).filter(y=>en[y.no]!==y&&!S.takim.includes(y.id)&&!EM.veri.karakterler[y.no].kahraman)}
// oyuncuya: fiyatı iki oyuncu belirler. Bosslar internet maçına giremediği için satılmaz
const oyuncuyaSatilir=(S,y)=>satilir(S,y)&&!EM.veri.karakterler[y.no].boss;
function oyuncuyaSat(S,id,f){const y=S.Y.find(y=>y.id===id);if(!oyuncuyaSatilir(S,y)||!(f>0))return null;S.Y=S.Y.filter(x=>x!==y);S.para+=f;EM.kayit.duzelt(S);return y}
function oyuncudanAl(S,b,f,kimden){if(!(f>0)||S.para<f)return null;S.para-=f;return yakaladi(S,b,'Satın alındı',kimden)}
const KES_TAS=6,tasKalan=S=>KES_TAS-Math.min(KES_TAS-1,+S.oyuncu.evt||0);
// biten savaşın ödülünü kayda işler, gösterilecek satırları döndürür
function isle(S,s,o={}){const k=s.bitti==='a',D=s.t.b.L,top=D.reduce((a,f)=>a+Y.xpOdul(f.sv,f.boss),0),en=Math.max(...D.map(f=>f.sv)),bossMu=D.some(f=>f.boss),L=[],sat=[];EM.market.gunle(S);const gb=EM.market.gorevler(S).filter(g=>g.bitti).map(g=>g.id);
const ilk=o.rakip&&k&&!S.won.includes(o.rakip);let para=Math.round((O().paraTaban+O().paraSeviye*en)*(bossMu?O().boss:1)*(k?1:O().kayip)*(ilk?O().ilk:1));const p2=k&&S.esya.para2>0,x2=k&&S.esya.xp2>0;if(p2){para*=2;S.esya.para2--}if(x2)S.esya.xp2--;S.para+=para;const toz=k?2+Math.floor(en/12)+(bossMu?10:0)+(ilk?2:0):1;S.esya.toz=(S.esya.toz||0)+toz;sat.push(`${para} para ve ${toz} gelişim tozu kazandın${p2?' (2 kat para)':''}`);if(x2)sat.push('2 kat XP çalıştı');
const xp=Math.round(top*(k?1:O().kayip));for(const f of s.t.a.L){const y=S.Y.find(y=>y.id===f.id&&!y.fr);if(!y)continue;const n=Math.round(xp*(x2?2:1)*(f.girdi?1:O().yedek)),a=Y.xpEkle(y,n);if(k&&f.girdi)y.z++;L.push({y,xp:n,atladi:a,evrilir:Y.evrilir(y)})}
S.oyuncu.xp+=xp;while(S.oyuncu.xp>=S.oyuncu.sv*100){S.oyuncu.xp-=S.oyuncu.sv*100;S.oyuncu.sv++;S.esya.tas++;sat.push(`Oyuncu seviyen ${S.oyuncu.sv} oldu, 1 yakalama mührü`)}
for(const f of D)if(!S.gorulen.includes(f.no))S.gorulen.push(f.no);if(!S.arena.includes(s.ar))S.arena.push(s.ar);
if(s.neden==='yakala'){const f=D[s.yakalanan],y=yakaladi(S,f.y,'Savaşta',o.yer);sat.push(`${f.ad} artık senin`)}
// Evrim taşı: her boss zaferi 1, ligde her 4 yeni rakip 1, keşif ve yabani savaşta her KES_TAS zafer 1
const tasVer=()=>{S.esya.evrimtasi=(S.esya.evrimtasi||0)+1;sat.push('1 evrim taşı kazandın')};
if(k&&bossMu)tasVer();else if(k&&(o.kesif||o.yabani)){const n=(+S.oyuncu.evt||0)+1;if(n>=KES_TAS){S.oyuncu.evt=0;tasVer()}else{S.oyuncu.evt=n;sat.push(`Evrim taşına ${KES_TAS-n} keşif zaferi kaldı`)}}
if(k&&o.rakip){if(ilk)S.won.push(o.rakip);if(bossMu){S.boss[o.rakip]=(S.boss[o.rakip]||0)+1;if(S.esya.muhur<1&&!S.Y.some(y=>y.no===D[0].no&&!y.fr)){S.esya.muhur++;sat.push('Boss mührü: bir dahaki savaşta canı %25 altındayken yakalayabilirsin')}}else if(ilk&&S.won.length%4===0)tasVer()
if(rakipler(1).every(r=>S.won.includes(r.id))){S.lig++;S.won=[];sat.push(`${S.lig}. lige çıktın, rakipler güçlendi`)}}
EM.market.olay(S,'oyna',...(k?['kazan']:[]),...(k&&o.kesif?['kesif']:[]));for(const g of EM.market.gorevler(S))if(g.bitti&&!gb.includes(g.id))sat.push(`Görev tamam: ${g.ad}. Ödülü Market bölümünde`);
return{kazandi:k,satirlar:sat,yaratiklar:L,para}}
EM.odul={tasKalan,fiyat,satilir,sat,satGeri,fazla,oyuncuyaSatilir,oyuncuyaSat,oyuncudanAl,rakip,rakipler,yabani,yabaniSans,isle,yakaladi,birakToz,agirlik:yw}})(globalThis.EM=globalThis.EM||{});
