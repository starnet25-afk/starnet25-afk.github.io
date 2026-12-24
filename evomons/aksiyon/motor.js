// Gerçek zamanlı savaş motoru (4.0). Ekranı bilmez: sabit adımla (1/60 sn) ilerler, olanları s.ev kuyruğuna yazar.
// Girdi: {x,y:-1..1, zip,vur,kac,fin: bu karede basıldı, basili: Vur kaç saniyedir basılı, yet:0..3|-1, deg: takım sırası|-1, esya: ad|null}
// Yaratığa özel her şey stiller.js'te, bosslar boss.js'te. Birimler: dünya 1600 geniş, z yukarı, süreler saniye.
(EM=>{
const ADIM=1/60,YERCEKIM=2500,CAN=9.2,KAT=5;
// Ortak hareket kalıbı. on: hazırlık, ak: vuruş anı, son: toparlanma, me: menzil, g: güç, kx/ky: savurma, st: sersemletme, il: ileri atılma
const H={
v1:{on:.055,ak:.07,son:.12,me:95,g:8,kx:110,ky:0,st:.3,il:340,sonra:'v2',poz:'pence'},
v2:{on:.055,ak:.07,son:.13,me:100,g:8,kx:110,ky:0,st:.3,il:340,sonra:'v3',poz:'pence2'},
v3:{on:.08,ak:.08,son:.16,me:115,g:11,kx:140,ky:0,st:.36,il:420,sonra:'v4',poz:'savur'},
v4:{on:.12,ak:.09,son:.26,me:130,g:18,kx:640,ky:-330,st:.58,il:540,agir:1,poz:'son'},
yukari:{on:.085,ak:.1,son:.22,me:105,g:13,kx:50,ky:-840,st:.75,il:260,agir:1,ust:1,poz:'yukari'},
kosu:{on:.03,ak:.14,son:.2,me:110,g:13,kx:330,ky:-260,st:.45,il:760,poz:'dal',sonra:'v3'},
agir:{on:.05,ak:.1,son:.26,me:140,g:21,kx:520,ky:-380,st:.6,il:640,agir:1,sip:1.6,poz:'son'},
dolu:{on:.05,ak:.12,son:.3,me:160,g:36,kx:860,ky:-420,st:.8,il:960,agir:1,kir:1,sip:3,poz:'son'},
h1:{on:.045,ak:.09,son:.09,me:110,g:8,kx:80,ky:-260,st:.42,il:230,hava:1,sonra:'h2',poz:'pence'},
h2:{on:.045,ak:.09,son:.09,me:110,g:8,kx:80,ky:-260,st:.42,il:230,hava:1,sonra:'h3',poz:'pence2'},
h3:{on:.08,ak:.1,son:.2,me:120,g:15,kx:540,ky:300,st:.6,il:260,hava:1,agir:1,poz:'takla'},
dalis:{on:.08,ak:.9,son:.2,me:100,g:17,kx:280,ky:-440,st:.55,il:0,hava:1,agir:1,dal:1,poz:'dalis'}};
const zar=s=>{let t=s.tohum=(s.tohum+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,1|t);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const o=k=>k==='a'?'b':'a',ev=(s,tip,x)=>s.ev.push({tip,...x}),yerde=f=>f.z<=0,orta=f=>f.z+f.boy*.5,sik=(x,a,b)=>Math.max(a,Math.min(b,x)),ST=f=>EM.aksiyon.STIL[f.no];
// ortak kalıp × yaratığın çarpanları + yaratığa özel değişiklik
function hareket(f,ad){if(f.h_[ad])return f.h_[ad];const S=ST(f),x={...H[ad]};for(const a in S.carpan||{})if(x[a])x[a]*=S.carpan[a];const h={...x,...S.h?.[ad]},gm=f.gm;h.g*=ad==='v4'||ad==='agir'||ad==='dolu'?gm.kombo:h.hava?gm.hava:1;if(gm.iz&&ad==='v4'){const at=h.at;h.at=c=>{at?.(c);iz(c,gm.iz)}}return f.h_[ad]=h}
// gelişim ağacından gelen ek parça
function iz(c,gor){const yer=['dalga','alevDalga','sarsinti'].includes(gor);c.p({gor,M:c.gucle(.4),nisan:yer?0:1,om:.8,...(yer?{z:32,vx:c.y*600,r:38,dal:80,del:1}:{vx:c.y*820,r:22,iz:gor==='kure'||gor==='hayalet'?620:0}),h:{kx:200,ky:-260,st:.42}})}
// --- kurulum ---
function dovuscu(y,k,ai){const t=EM.yaratik.tur(y),S=EM.aksiyon.STIL[y.no],b=t.boss,sv=EM.savas.savasci(y),G=EM.yaratik.buyume(y.sv),ev_=b?1:EM.veri.kurallar.seviye.evrimCarpan[Math.min(2,y.evrim)],c=(v,u,m)=>EM.hes.pow(v,u)*EM.hes.pow(m,1-u)*ev_,gm=EM.gelisim.etkiler(y),gl=k=>EM.gelisim.carp(y,k);
// karakterler.json değerleri dövüş için yumuşatılır; seviye farkı canda ve hasarda aynı oranda büyür
sv.dg=b?{saldiri:104,ozelSaldiri:104,savunma:96,ozelSavunma:96,hiz:100}:{saldiri:c(t.deger.saldiri,.45,92),ozelSaldiri:c(t.deger.ozelSaldiri,.45,92),savunma:c(t.deger.savunma,.45,84),ozelSavunma:c(t.deger.ozelSavunma,.45,84),hiz:t.deger.hiz};
for(const k in sv.dg)sv.dg[k]*=gl(k);const max=Math.round((b?S.can:c(t.deger.can,.5,95))*CAN*G*gl('can')),hz=sv.dg.hiz;
return{k,y,no:y.no,id:y.id,sv:y.sv,ad:sv.ad,tur:sv.tur,boss:b?1:0,sav:sv,ai:ai?1:0,lider:t.lider?1:0,d:{},gm,yt:t.yetenekler.map((id,i)=>{const m={...EM.veri.yetenekler[id],id,...EM.aksiyon.YET[id]};if(m.guc)m.guc*=gm.guc[i];if(m.sn)m.sn*=gm.bekleme[i];return m}),hp:max,max,girdi:0,h_:{},guc0:S.denge||1,rit:b?1:sik(1+(hz-88)*.0035,.86,1.13)*(S.rit||1),hiz:b?S.hiz:(250+(hz-60)*2.2)*gm.hiz,boy:(b?300:[128,152,182][y.evrim]*(S.boy||1)),en:b?92:[44,52,60][y.evrim]*(S.en||1),cd:[0,0,0,0],of:0,...taze(k,k==='a'?560:1040)}}
const taze=(k,x)=>({x,z:0,vx:0,vz:0,yon:k==='a'?1:-1,st:'bos',t:0,ha:null,h:null,vurdu:0,isabet:0,kacHak:2,kacDol:0,dok:0,zip:0,tam:null,tamT:0,dolu:0,kal:0,kalOran:1,kalTip:'',guc:1,gucT:0,hizli:0,yavas:0,yanma:0,yanT:0,kok:0,yenT:0,yenO:0,kombo:0,komboT:0,mus:0,mukem:0,beyaz:0,kos:0,zirh:0,at:0,atH:null,gid:0,siper:1,uyari:0,sure:0,dus:0});
// a, b: {takim:[yaratık], esya}; o: {ar, tohum, zorluk, ikili, yakala, alan:[sol,sag]}
function basla(a,b,x={}){const L=(T,k)=>T.takim.slice(0,EM.veri.kurallar.takim).map(y=>dovuscu(y,k,k==='b'&&!x.ikili));const s={t:0,sure:0,tohum:(x.tohum??Math.random()*2**31)|0,ar:x.ar||0,sol:x.alan?.[0]??130,sag:x.alan?.[1]??1470,T:{a:{L:L(a,'a'),i:0,deg:0,kor:0,lid:0,esya:a.esya||{}},b:{L:L(b,'b'),i:0,deg:0,kor:0,lid:0,esya:b.esya||{}}},f:{},P:[],Z:[],G:[],ev:[],dur:0,agir:0,bitti:null,neden:'',bas:1,zorluk:x.zorluk||'orta',ikili:x.ikili?1:0,yakala:x.yakala?1:0,esyaCd:0,tasat:null,ist:{a:{hasar:0,enKombo:0,kusursuz:0},b:{hasar:0,enKombo:0,kusursuz:0}},akil:{}};
for(const k of'ab'){s.f[k]=s.T[k].L[0];s.f[k].girdi=1}
const n=Math.max(s.T.a.L.length,s.T.b.L.length);if(n>1&&!s.f.b.boss)for(const k of'ab')for(const f of s.T[k].L){f.max=Math.round(f.max*(n>3?.62:.78));f.hp=f.max}
return s}
// takımın ortak etkileri. kor: savunma +%30, lid: saldırı +%20 (kalan saniye). Doğal Lider ayaktayken takım can yeniler, kritik +%10
const liderVar=(s,k)=>s.T[k].L.some(f=>f.lider&&f.hp>0);
function takimAdim(s,k){const T=s.T[k];if(T.kor>0)T.kor-=ADIM;if(T.lid>0)T.lid-=ADIM;if(liderVar(s,k))for(const f of T.L)if(f.hp>0&&f.hp<f.max)f.hp=Math.min(f.max,f.hp+f.max*.005*ADIM)}
// --- hasar ve isabet ---
// m: {guc,tur,kategori,efekt,etki,emme,final}  h: {kx,ky,st,agir,yon,kir,sip,kok}
function vur(s,A,D,m,h){if(D.hp<=0||s.bitti)return 0;
if(D.dok>0){if(D.st==='kac'&&D.t<.2&&!D.mukem&&h.yakin!==0){D.mukem=1;if(D.k==='a'||s.ikili)s.agir=.1;D.of=Math.min(100,D.of+14);D.gucT=Math.max(D.gucT,1.8);D.guc=Math.max(D.guc,1.35);D.kacHak=Math.min(2,D.kacHak+1);s.ist[D.k].kusursuz++;ev(s,'kusursuz',{k:D.k,x:D.x,z:orta(D)});ST(D).kusursuz?.(s,D,A);if(D.gm.karsi)iz(araclar(s,D,{guc:32,tur:D.tur[0],kategori:'ozel',efekt:'mermi'}),'hayalet')}return 0}
// karşı duruş: vurulunca kaybolup rakibin dibinde belirir
if(D.kal>0&&D.kalTip==='karsi'&&!m.final&&!h.kir){D.kal=0;D.kalTip='';D.x=sik(A.x+A.yon*(A.en+D.en+10),s.sol,s.sag);D.dok=.35;yonel(s,D);ev(s,'kaybol',{k:D.k,x:D.x,z:orta(D)});vur(s,D,A,{guc:16,tur:D.tur[0],kategori:'fiziksel',efekt:'pence'},{kx:260,ky:-420,st:.6,agir:1,yon:D.yon});return 0}
const kr=zar(s)<.1+A.gm.kritik+(liderVar(s,A.k)?.1:0),et=EM.tur.carpan(m.tur,D.tur),r=EM.hasar.hesapla(A.sav,D.sav,{isabet:100,...m,guc:m.guc*10,deler:1},{arena:s.ar,kritik:kr,zar:.95+zar(s)*.1});
let d=r.d/10*KAT/Math.sqrt(et)*A.guc0*(A.gucT>0?A.guc:1)*EM.hes.pow(m.final?.985:.935,Math.min(12,D.kombo)),kal=0;if(A.boss)d/=EM.veri.kurallar.boss.hasar;if(D.boss)d/=EM.veri.kurallar.boss.alinan;
if(D.kal>0&&!h.kir&&!m.final){d*=D.kalOran;kal=1}if(s.T[D.k].kor>0&&!m.final)d/=1.3;if(s.T[A.k].lid>0)d*=1.2;if(D.st==='kirik')d*=1.55;if(D.st==='dolum'&&ST(D).kabuk)d*=.5;
if(m.azCan&&A.hp/A.max<.4)d*=1.4;if(m.karsi&&m.karsi.turler.some(t=>D.tur.includes(t)))d*=m.karsi.oran;d*=(ST(D).alinan?.(s,D,h)??1)*D.gm.zirh;
d=Math.max(1,Math.round(d));D.hp=Math.max(0,D.hp-d);D.kombo++;D.komboT=1.1;D.beyaz=D.hp<=0?.02:.075;const I=s.ist[A.k];I.hasar+=d;I.enKombo=Math.max(I.enKombo,D.kombo);
A.of=Math.min(100,A.of+(m.final?0:d/D.max*(D.boss?420:165))*A.gm.ofke);if(A.gm.kan)A.hp=Math.min(A.max,A.hp+d*A.gm.kan);D.of=Math.min(100,D.of+d/D.max*(D.boss?0:120));if(m.emme)A.hp=Math.min(A.max,A.hp+d*m.emme);
// vuruş anında kısa donma. Art arda gelen vuruşlarda iyice kısalır: seri vuruş takılıyormuş gibi görünmesin
{const ard=s.t-(s.durT??-9)<.3;s.durT=s.t;s.dur=Math.max(s.dur,(m.final?.08:h.agir?.06:.03)*(ard?.4:1))}const x=Math.abs(D.x-A.x)>190+D.en?D.x-Math.sign(D.x-A.x)*D.en*.5:(D.x*2+A.x)/3;
if(D.hp<=0)s.agir=.22;ev(s,'isabet',{k:A.k,to:D.k,x,z:Math.max(30,Math.min(orta(D),D.boss?orta(A)+40:1e9)),d,tur:m.tur,efekt:m.efekt,agir:h.agir?1:0,kr:kr?1:0,et,kal,kombo:D.kombo,son:D.hp<=0?1:0,yon:h.yon,final:m.final?1:0});
if(D.boss){EM.aksiyon.boss.vuruldu(s,A,D,m,h,d)}
else{const zirh=(D.kal>0&&!h.kir&&!m.final)||(D.zirh>0&&!m.final&&!h.kir);
if(D.kal>0&&h.kir){D.kal=0;ev(s,'kirildi',{k:D.k,x:D.x,z:orta(D)})}
if(kal&&D.kalTip==='diken'&&h.yakin&&A.hp>0){A.hp=Math.max(1,A.hp-Math.round(d*1.2));A.vx=-h.yon*420;A.beyaz=.07;ev(s,'diken',{k:D.k,x:(A.x+D.x)/2,z:orta(D),d:Math.round(d*1.2),to:A.k})}
if(!zirh||D.hp<=0){D.st='sersem';D.t=0;D.ha=D.h=null;D.dolu=0;D.at=0;D.sure=h.st*EM.hes.pow(.95,Math.min(10,D.kombo));D.vx=h.yon*h.kx;D.dus=0;if(h.ky||D.z>0){D.vz=-(h.ky||-190);D.z=Math.max(D.z,1)}if(D.kombo>=14&&!m.final||D.hp<=0){D.dus=1;if(D.hp>0)D.dok=.8; /* 14 vuruştan sonra kombo kopar: kimse köşede bitmeyen komboya sıkışmaz */D.vz=Math.max(D.vz,430);D.vx=h.yon*Math.max(300,h.kx)}if(h.agir&&h.kx>400||h.cak)D.dus=1;if(h.kok){D.kok=h.kok}}}
if(D.hp>0)for(const e of m.etki||[]){if(zar(s)>=e.ihtimal)continue;etki(s,D,e.durum)}
ST(A).isabet?.(s,A,D,m,h,d);if(A.gm.etki&&D.hp>0&&D.kombo>0&&D.kombo%5===0)etki(s,D,A.gm.etki);return d}
function etki(s,D,ad){if(D.hp<=0)return;if(ad==='yanma'||ad==='zehir'){D.yanma=3;D.d.yanma=1}else if(ad==='yavaslama'||ad==='kirilma'||ad==='korku'){D.yavas=ad==='korku'?1.6:3;D.d.yavaslama=1}else if(ad==='donma'||ad==='sersem'){if(D.boss||D.mus>0)return;D.st='sersem';D.t=0;D.sure=.85;D.mus=6;D.ha=D.h=null}else return;ev(s,'durum',{k:D.k,durum:ad})}
// Taraflar sabittir: a hep solda, b hep sağda. Bu yüzden herkes hep rakibine bakar
const yonel=(s,f)=>{f.yon=f.k==='a'?1:-1};
// Hiçbir hareket (zıplama, kaçış, atılma, ışınlanma, çekilme) rakibin öbür yanına geçiremez. İleri kaçan, dibindeki rakibi iter: köşeden böyle çıkılır.
function taraf(s){const{a,b}=s.f;if(b.st==='tasta'||a.st==='tasta')return;const ar=(a.en+b.en)*.5,ov=ar-(b.x-a.x);if(ov>0){if(b.surt>0){b.surt=0;b.vx*=.2}
const da=Math.max(0,a.x-(a.ox??a.x)),db=Math.max(0,(b.ox??b.x)-b.x);let u=da+db>0?da/(da+db):.5;if(b.boss)u=1;else if(a.st==='kac'&&b.st!=='kac')u=0;else if(b.st==='kac'&&a.st!=='kac')u=1;
a.x-=ov*u;b.x+=ov*(1-u);if(b.x>s.sag){b.x=s.sag;a.x=Math.min(a.x,b.x-ar)}if(a.x<s.sol){a.x=s.sol;b.x=Math.max(b.x,a.x+ar)}}a.x=sik(a.x,s.sol,s.sag);b.x=sik(b.x,s.sol,s.sag);a.ox=a.x;b.ox=b.x}
// --- hareketler ---
function hamle(s,f,ad){const h=hareket(f,ad),d=s.f[o(f.k)],uz=Math.abs(d.x-f.x);f.st='hamle';f.t=0;f.ha=ad;f.h=h;f.vurdu=0;f.vs=0;f.isabet=0;if(h.zirh)f.zirh=h.on+h.ak;
// yakındaki hedefe döner ve gerektiği kadar atılır: parmakla oynarken vuruşlar boşa gitmesin
if(uz<420)yonel(s,f);if(h.dal){f.vx=f.yon*Math.min(460,uz*1.7);f.vz=160}else{const ac=uz-(h.me*.7+d.en*.6);f.vx=uz<420&&!h.gecer?f.yon*Math.max(0,Math.min(h.il,ac/(h.on+h.ak*.5))):f.yon*h.il*(h.gecer?1:.6);if(h.hava)f.vz=Math.max(f.vz,d.z>f.z+30?300:90);if(h.sic&&f.z<=0){f.vz=h.sic;f.z=1}}
ev(s,'savur',{k:f.k,ha:ad,h})}
const yetGuc=m=>(m.guc||0)*.42;
function yetenek(s,f,i){const m=i<0?{...EM.hasar.yetenek({no:f.no,tur:f.tur,dg:f.sav.dg},'f'),guc:210,...ST(f).final}:f.yt[i];yonel(s,f);f.st='yet';f.t=0;f.ym=m;f.vurdu=0;f.ck=0;f.vx*=.35;f.yOn=(m.on??.18)*(i<0?1:1)*(f.ai&&i>=0?Math.max(1,.3/(m.on??.18)):1);f.ySon=m.son??.2;if(f.z>0)f.vz=Math.max(f.vz,150);f.zirh=m.zirh||m.final?f.yOn+.12:0;if(i<0){f.of=0;f.dok=.35;s.agir=Math.max(s.agir,.2)}else f.cd[i]=m.sn*(m.kisalt&&f.gucT>0?.8:1);ev(s,m.final?'final':'yetenek',{k:f.k,m,on:f.yOn,x:f.x,z:orta(f)})}
// yeteneklerin kurduğu parçalar. gor: çizim.js'in seçeceği görünüm
function araclar(s,f,m){const D=s.f[o(f.k)],y=f.yon,g=yetGuc(m)*(m.final?.42/.42:1),M={guc:g,tur:m.tur,kategori:m.kategori,efekt:m.efekt,etki:m.etki,azCan:m.azCan,karsi:m.karsi,emme:m.emme,final:m.final};
return{s,f,D,y,m,g,M,zar:()=>zar(s),uz:Math.abs(D.x-f.x),
gucle:(k,x)=>({...M,guc:g*k,...x}),
p(x={}){const q={k:f.k,x:f.x+y*f.en,z:orta(f),vx:y*860,vz:0,r:24,om:1.6,M,gor:'kure',...x,h:{kx:280,ky:-170,st:.42,yon:Math.sign(x.vx||y)||y,...x.h}};
if(x.nisan){const a=EM.hes.atan2(orta(D)-q.z,Math.max(60,Math.abs(D.x-q.x))),b=sik(a,-1.1,1.1),v=Math.abs(q.vx);q.vx=Math.sign(q.vx)*EM.hes.cos(b)*v;q.vz=EM.hes.sin(b)*v}s.P.push(q);return q},
z(x={}){const q={k:f.k,x:D.x,w:80,yk:[0,190],gec:.35,sur:.12,t:0,tik:0,M,gor:'patlar',...x,h:{kx:160,ky:-420,st:.5,agir:1,...x.h}};s.Z.push(q);return q},
dash(v,sn,k=1,h={}){f.vx=y*v;f.at=sn;f.atH={M:{...M,guc:g*k},h:{kx:200,ky:-300,st:.5,agir:1,...h},k:0};f.dok=Math.max(f.dok,sn*.8);f.ck=0;if(f.z>0||D.z>60){f.z=Math.max(f.z,1);f.vz=sik((D.z-f.z)/sn*1.3,-1500,1100)}},
kal(sn,oran,tip=''){f.kal=sn;f.kalOran=oran;f.kalTip=tip;ev(s,'kalkan',{k:f.k,tur:m.tur})},
can(oran){const h=Math.round(Math.min(f.max-f.hp,f.max*oran*EM.arena.iyilesme(s.ar)));f.hp+=h;ev(s,'can',{k:f.k,h,tur:m.tur})},
temizle(){f.yanma=f.yavas=f.kok=0;f.d={}},guclen(c,sn,hizli=0){f.guc=c;f.gucT=sn;f.hizli=hizli?sn:0;ev(s,'guclen',{k:f.k,tur:m.tur})},
isinlan(x){ev(s,'kaybol',{k:f.k,x:f.x,z:orta(f)});f.x=sik(x,s.sol,s.sag);yonel(s,f);f.dok=Math.max(f.dok,.15);ev(s,'kaybol',{k:f.k,x:f.x,z:orta(f)})},
vur:(k=1,h={})=>vur(s,f,D,{...M,guc:g*k},{kx:220,ky:-300,st:.5,yon:f.yon,agir:1,yakin:1,...h}),
sonra(sn,fn){s.G.push({t:sn,fn,k:f.k,f})},adimli(sn,fn){s.G.push({t:sn,k:f.k,f,fn(){if(f.st!=='sersem'&&f.st!=='yatis')fn()}})} /* adimli: sarsılırsa devamı gelmez */,dal(vx,vz){f.vx=y*vx;f.vz=vz;f.z=Math.max(f.z,1)}}}
function salla(s,f){const m=f.ym;(m.yap||m.final&&ST(f).finalYap||(()=>{}))(araclar(s,f,m));ev(s,'salla',{k:f.k,m,x:f.x+f.yon*f.en,z:orta(f),yon:f.yon})}
const bitir=f=>{f.st='bos';f.t=0;f.ha=f.h=null};
// --- kontrol ---
const OY=['fin','yet','kac','deg'];
function tampon(f,g,uz=1){if(g.fin)f.tam='fin',f.tamT=.3*uz;else if(g.yet>=0)f.tam='y'+g.yet,f.tamT=.3*uz;else if(g.kac)f.tam='kac',f.tamT=.22*uz;else if(g.vur)f.tam='vur',f.tamT=.26*uz,f.tamY=g.y;else if(g.zip)f.tam='zip',f.tamT=.18*uz}
function kontrol(s,f,g){const n=ADIM,S=ST(f);f.tamT-=n;tampon(f,g);const T=f.tamT>0?f.tam:null,al=()=>{f.tamT=0};
if(f.hp<=0)return;
if(g.deg>=0&&degis(s,f.k,g.deg))return;
// yerden erken kalkma ve havada toparlanma: Kaç
if(T==='kac'&&f.kacHak>=1&&(f.st==='yatis'&&f.t>.12||f.st==='sersem'&&f.z>40&&f.t>.38)){al();f.kacHak--;bitir(f);f.dok=.35;f.kombo=0;f.dus=0;f.vx=(Math.abs(g.x)>.25?Math.sign(g.x):-f.yon)*420;if(f.z>0)f.vz=260;ev(s,'kac',{k:f.k,x:f.x,z:f.z});return}
if(f.st==='sersem'||f.st==='yatis'||f.st==='giris')return;
const h=f.h,vurusBitti=f.st==='hamle'&&f.t>h.on+h.ak*.6;
const iptal=f.st==='bos'||f.st==='dolum'||vurusBitti||(f.st==='hamle'&&f.t<.05)||(f.st==='yet'&&f.t>f.yOn+.05&&!(f.at>0)&&!f.ym.kilit);
if(T==='kac'&&iptal&&f.kacHak>=1){al();f.kacHak--;f.st='kac';f.t=0;f.mukem=0;f.dolu=0;const K=S.kac||{},y=Math.abs(g.x)>.25?Math.sign(g.x):-f.yon;f.kacY=y;f.kacS=K.sn||.26;f.dok=f.kacS+.01;f.vx=y*(K.v||880);if(K.tip==='isin'){ev(s,'kaybol',{k:f.k,x:f.x,z:orta(f)});f.vx=y*1300}if(K.sic&&f.z<=0){f.vz=K.sic;f.z=1}else if(f.z>0)f.vz=Math.max(0,f.vz*.3);ev(s,'kac',{k:f.k,x:f.x,z:f.z});return}
// kaçıştan çıkan koşu vuruşu
if(f.st==='kac'&&T==='vur'&&f.t>.1){al();f.dok=Math.min(f.dok,.06);return hamle(s,f,f.z>30?'h1':'kosu')}
const kes=f.st==='bos'||f.st==='dolum'||(f.st==='hamle'&&(f.isabet?f.t>h.on+h.ak*.4:f.t>h.on+h.ak)); // isabet eden vuruş yetenek, final ya da zıplamayla kesilir
if(T==='fin'&&kes&&f.of>=100){al();return yetenek(s,f,-1)}
if(T&&T[0]==='y'&&kes&&f.cd[+T[1]]<=0){al();return yetenek(s,f,+T[1])}
if(T==='zip'&&kes&&f.zip<(S.zip||2)+f.gm.zip&&!(f.kok>0)){al();f.zip++;const p=S.zipG||1;bitir(f);f.vz=(f.zip>1?770:880)*p;f.z=Math.max(f.z,1);f.isabet=0;ev(s,'zip',{k:f.k,x:f.x,z:f.z,iki:f.zip>1})}
if(f.st==='hamle'){if(T==='vur'&&h.sonra&&f.t>h.on+h.ak*.85){al();return hamle(s,f,f.tamY<-.55&&!h.hava?'yukari':h.hava&&f.tamY>.55?'dalis':h.sonra)}
if(yerde(f)&&Math.abs(g.x)>.3&&f.t>h.on+h.ak+h.son*.55&&!h.agir)bitir(f);else return}
if(f.st==='bos'){if(T==='vur'){al();if(f.z>4)return hamle(s,f,f.tamY>.55?'dalis':'h1');return hamle(s,f,f.tamY<-.55?'yukari':'v1')}
if(g.basili>.24&&yerde(f)){f.st='dolum';f.t=0;f.dolu=0;f.parladi=0;return}
const hz=f.hiz*(f.yavas>0?.62:1)*(f.hizli>0?1.35:1)*(f.kok>0?0:1)*EM.arena.hiz(s.ar,f.tur),hedef=(Math.abs(g.x)<.15?0:g.x)*hz,iv=yerde(f)?3800:1900;f.vx+=sik(hedef-f.vx,-iv*n,iv*n);yonel(s,f);
if(g.y>.6&&f.z>30&&f.vz<200)f.vz-=2800*n;if(S.suzul&&f.vz<0&&g.y<-.4)f.vz=Math.max(f.vz,-170)}
else if(f.st==='dolum'){f.vx=f.vx*.86+(Math.abs(g.x)>.2?g.x*18:0);f.dolu=Math.min(1,f.t*f.gm.dolum/.62);yonel(s,f);if(S.kabuk)f.zirh=.05;if(f.dolu>=1&&!f.parladi){f.parladi=1;ev(s,'doldu',{k:f.k})}if(!g.basili){if(f.dolu>.18)hamle(s,f,f.dolu>=1?'dolu':'agir');else bitir(f);f.dolu=0}}}
// --- takım ---
function degis(s,k,i,zorla){const T=s.T[k],f=s.f[k],y=T.L[i];if(!y||y===f||y.hp<=0||s.bitti||(!zorla&&(T.deg>0||f.hp<=0||f.st==='sersem'||f.st==='yatis'||f.st==='yet')))return false;
const D=s.f[o(k)],x=zorla?sik(D.x+(k==='a'?-1:1)*420,s.sol,s.sag):f.x;const ko=f.kombo;Object.assign(y,taze(k,x));y.kombo=0;T.i=i;T.deg=5;s.f[k]=y;y.girdi=1;y.z=zorla?340:260;y.vz=-500;y.dok=.7;y.st='giris';if(!zorla){y.cak=1;y.kombo=0}yonel(s,y);ev(s,'degis',{k,x:y.x,z:y.z,ad:y.ad});return true}
const canli=(s,k)=>s.T[k].L.map((f,i)=>i).filter(i=>s.T[k].L[i].hp>0);
// --- eşya ve yakalama (a oyuncusu) ---
function esya(s,id){const T=s.T.a,f=s.f.a,e=EM.veri.esyalar[id];if(!e||!(T.esya[id]>0)||s.bitti||s.bas>0)return false;
if(e.iyiles){if(s.esyaCd>0||f.hp<=0||f.hp>=f.max)return false;T.esya[id]--;s.esyaCd=8;const h=Math.round(Math.min(f.max-f.hp,f.max*e.iyiles));f.hp+=h;ev(s,'can',{k:'a',h,tur:'Peri'});return true}
if(e.temizle){if(!(f.yanma>0||f.yavas>0||f.kok>0))return false;T.esya[id]--;f.yanma=f.yavas=f.kok=0;f.d={};ev(s,'can',{k:'a',h:0,tur:'Peri'});return true}
if(e.yakala||e.bossYakala){const p=sans(s,id);if(p<=0||s.tasat)return false;T.esya[id]--;s.tasat={t:0,id,p,x0:f.x,z0:orta(f),ok:zar(s)<p,vur:0};ev(s,'tas',{x:f.x,z:orta(f)});return true}return false}
function sans(s,id){const D=s.f.b;if(!s.yakala||D.hp<=0)return 0;const d={};if(D.yanma>0)d.yanma=1;if(D.yavas>0||D.st==='sersem')d.yavaslama=1;return EM.yakala.ihtimal({y:D.y,no:D.no,boss:D.boss,hp:D.hp,max:D.max,d},id)}
function tasAdim(s){const q=s.tasat,D=s.f.b;q.t+=ADIM;if(q.t<.35){const u=q.t/.35;q.x=q.x0+(D.x-q.x0)*u;q.z=q.z0+(orta(D)-q.z0)*u+EM.hes.sin(u*Math.PI)*120;return}
if(!q.vur){if(D.hp<=0){s.tasat=null;return}q.vur=1;q.x=D.x;D.st='tasta';D.t=0;D.vx=0;D.at=0;D.dok=9;ev(s,'tasGir',{x:D.x,z:orta(D)})}
q.z=Math.max(26,q.z-600*ADIM);D.vx=0;if(q.t>1.45){D.dok=.2;if(q.ok){s.bitti='a';s.neden='yakala';s.yakalanan=s.T.b.i;ev(s,'yakalandi',{x:q.x,z:q.z})}else{bitir(D);D.vz=420;D.z=1;ev(s,'kurtuldu',{x:q.x,z:q.z,k:'b'});s.tasat=null}}}
// --- ilerleme ---
function ilerle(s,f){const n=ADIM,D=s.f[o(f.k)],S=ST(f);f.t+=n*(f.st==='hamle'||f.st==='yet'&&!f.vurdu?f.rit*(f.hizli>0?1.2:1):1);
for(const a of['dok','kal','gucT','hizli','yavas','mus','beyaz','zirh','kok','uyari'])if(f[a]>0)f[a]-=n;if(!(f.yavas>0))delete f.d.yavaslama;if(!(f.yanma>0))delete f.d.yanma;for(let i=0;i<4;i++)if(f.cd[i]>0)f.cd[i]-=n;if(f.kacHak<2&&(f.kacDol+=n*f.gm.kac)>(S.kac?.dol||1.35)){f.kacDol=0;f.kacHak++}
if(f.kombo&&f.st!=='sersem'&&f.st!=='yatis'&&(f.komboT-=n)<=0)f.kombo=0;
if(f.yanma>0&&f.hp>1&&(f.yanT+=n)>.5){f.yanT=0;const d=Math.min(f.hp-1,Math.round(f.max*(f.boss?.002:.008)));if(d>0){f.hp-=d;ev(s,'yan',{k:f.k,d})}}
if(f.yenT>0&&f.hp>0){f.yenT-=n;f.hp=Math.min(f.max,f.hp+f.max*f.yenO*n)}
if(f.hp>0){S.adim?.(s,f,D,n);if(f.gm.yen&&!(f.kombo>0))f.hp=Math.min(f.max,f.hp+f.max*f.gm.yen*n)}
if(f.st==='hamle'){const h=f.h;if(h.dal&&f.t>h.on&&f.z>0)f.vz=-1250;const ic=f.t>h.on&&f.t<h.on+h.ak;
if(ic&&!f.at_){f.at_=1;if(h.at)h.at(araclar(s,f,{guc:h.g/.42,tur:h.tur||f.tur[0],kategori:h.kat||'fiziksel',efekt:'mermi',etki:h.etki}))}if(!ic)f.at_=0;
if(ic&&!h.bos&&(!f.vurdu||h.cok&&f.vurdu<h.cok&&f.t-f.vs>h.ak/h.cok)){const dx=(D.x-f.x)*f.yon,dz=orta(D)-orta(f);if((h.genis?Math.abs(dx)<h.me+D.en:dx>-50&&dx<h.me+D.en+14)&&Math.abs(dz)<(h.ust?210:D.boss?260:125)){f.vurdu++;f.vs=f.t;const son=!h.cok||f.vurdu>=h.cok;
if(vur(s,f,D,{guc:h.g/(h.cok||1),tur:h.tur||f.tur[0],kategori:h.kat||'fiziksel',efekt:'pence',etki:h.etki},{kx:h.kx*(son?1:.2),ky:son?h.ky:D.z>0?-200:0,st:h.st,agir:son&&h.agir,kir:h.kir,sip:h.sip,yakin:1,yon:h.gecer?Math.sign(D.x-f.x)||f.yon:h.genis?Math.sign(dx)*f.yon||f.yon:f.yon})){f.isabet=1;if(!h.agir&&!h.gecer)f.vx*=.35}else f.isabet=f.isabet||0;if(h.dal)f.vz=430}}
if(h.dal&&f.z<=0&&f.t>h.on&&f.t<h.on+h.ak){f.t=h.on+h.ak;ev(s,'toz',{x:f.x,buyuk:1});S.cakis?.(s,f,araclar(s,f,{guc:26,tur:f.tur[0],kategori:'ozel',efekt:'patlama'}))}
if(f.t>=h.on+h.ak&&yerde(f))f.vx*=h.gecer?.7:.8;if(f.t>=h.on+h.ak+h.son&&f.st==='hamle')bitir(f)}
else if(f.st==='yet'){if(!(f.at>0)&&!f.ym.surer)f.vx*=.88;if(!f.vurdu&&f.t>=f.yOn){f.vurdu=1;f.t=f.yOn;salla(s,f)}
if(f.at>0){f.at-=n;f.dok=Math.max(f.dok,.04);const a=f.atH;if(!f.ck&&Math.abs(D.x-f.x)<D.en+64&&Math.abs(D.z-f.z)<(D.boss?260:140)){f.ck=1;vur(s,f,D,a.M,{...a.h,yon:Math.sign(f.vx)||f.yon,yakin:1})}if(f.at<=0){f.vx*=.2;a.h.bit?.()}}
if(f.vurdu&&f.t>=f.yOn+f.ySon&&!(f.at>0)){bitir(f);if(yerde(f))yonel(s,f)}}
else if(f.st==='kac'){if(f.t>f.kacS*.75)f.vx*=.72;if(f.t>f.kacS){bitir(f);f.kosT=.2}}
else if(f.st==='sersem'){if(yerde(f))f.vx*=.9;if(f.dus&&yerde(f)&&f.t>.08&&f.vz<=0){f.dus=0;f.st='yatis';f.t=0;f.vx*=.4;ev(s,'yat',{k:f.k,x:f.x})}else if(f.t>f.sure&&f.hp>0&&!f.dus)bitir(f)}
else if(f.st==='yatis'){f.vx*=.88;f.dok=.08;if(f.t>.4&&f.hp>0){bitir(f);f.dok=.4;f.kombo=0}}
else if(f.st==='giris'){if(f.z<=0){bitir(f);ev(s,'toz',{x:f.x,buyuk:1});if(f.cak){f.cak=0;if(Math.abs(D.x-f.x)<230)vur(s,f,D,{guc:11,tur:f.tur[0],kategori:'fiziksel',efekt:'patlama'},{kx:320,ky:-420,st:.55,agir:1,yon:Math.sign(D.x-f.x)||f.yon})}}}
// yer çekimi ve sınırlar
if(!f.ucar&&(f.z>0||f.vz>0)){const as=f.st==='sersem'&&f.kombo<9?.78:1;f.vz-=YERCEKIM*as*(f.st==='hamle'&&!f.h?.dal?.5:f.st==='yet'?.45:S.hafif||1)*n;f.z+=f.vz*n;if(f.z<=0){if(f.vz<-420)ev(s,'toz',{x:f.x});f.z=0;f.vz=0;f.zip=0;if(f.st==='hamle'&&f.h.hava&&!f.h.dal)bitir(f)}}else if(f.z<=0)f.zip=0;
f.x+=f.vx*n;if(f.x<s.sol||f.x>s.sag){if(f.st==='sersem'&&Math.abs(f.vx)>450){f.vx*=-.45;f.vz=Math.max(f.vz,320);f.z=Math.max(f.z,1);ev(s,'duvar',{k:f.k,x:f.x,z:orta(f)})}f.x=sik(f.x,s.sol,s.sag)}
if(yerde(f)&&f.st==='bos')f.kos+=Math.abs(f.vx)*n}
function nesneler(s){const n=ADIM;for(const g of s.G)g.t-=n;const hazir=s.G.filter(g=>g.t<=0);if(hazir.length){s.G=s.G.filter(g=>g.t>0);for(const g of hazir)if(g.f.hp>0&&!s.bitti&&s.f[g.k]===g.f)g.fn()}
for(const p of s.P){const D=s.f[o(p.k)],A=s.f[p.k];p.om-=n;if(p.iz){const a=EM.hes.atan2(orta(D)-p.z,D.x-p.x),v=p.iz>1?p.iz:660;p.vx+=(EM.hes.cos(a)*v-p.vx)*n*4.4;p.vz+=(EM.hes.sin(a)*v-p.vz)*n*4.4}if(p.yc){p.vz-=p.yc*n;if(p.z<p.r&&p.vz<0){if(p.sek>0){p.sek--;p.vz*=-.62;p.z=p.r;ev(s,'toz',{x:p.x});p.bit=0}else{p.om=0;p.z=p.r}}}if(p.buyu)p.r=Math.min(p.enR||78,p.r+p.buyu*n);p.x+=p.vx*n;p.z+=p.vz*n;
// koruyucu alan mermiyi siler, prizma geri yollar
if(D.kal>0&&!p.M.final&&!p.ge&&Math.abs(D.x-p.x)<D.en+p.r+46&&Math.abs(orta(D)-p.z)<D.boy*.9){if(D.kalTip==='yansit'){p.k=D.k;p.vx*=-1.1;p.vz*=-1;p.h={...p.h,yon:Math.sign(p.vx)};p.bit=0;p.om=Math.max(p.om,1);ev(s,'yansidi',{k:D.k,x:p.x,z:p.z});continue}if(D.kalTip==='alan'){p.om=0;ev(s,'yansidi',{k:D.k,x:p.x,z:p.z});continue}}
if((p.cok?p.t0===undefined||s.t-p.t0>p.cok:!p.bit)&&Math.abs(D.x-p.x)<p.r+D.en*.8&&Math.abs(orta(D)-p.z)<(p.yuk||p.r)+D.boy*.42&&!(p.dal&&D.z>p.dal)){const d=D.dok>0;vur(s,A,D,p.M,{...p.h,yon:p.cok?Math.sign(p.vx)||p.h.yon:p.h.yon});p.t0=s.t;if(p.cek&&!D.boss&&!d)D.x+=(p.x-D.x)*.5;p.bit=1;if(!p.del&&!p.cok&&!d){p.om=0;p.carp=1}if(p.cok&&!--p.tk)p.om=0}
if(p.x<20||p.x>1580)p.om=0;if(p.om<=0&&p.biter&&!p.b_){p.b_=1;p.biter(p)}}
s.P=s.P.filter(p=>p.om>0);
for(const z of s.Z){const A=s.f[z.k],D=s.f[o(z.k)];z.t+=n;if(z.takip&&z.t<z.gec-(z.kil||.22))z.x=D.x;if(z.eg!=null){const m=z.bz+z.eg*Math.max(0,(D.x-z.bx)*z.isin);z.yk=[m-z.yar,m+z.yar]}if(z.yapis)z.x=z.yapis==='d'?D.x:A.x+(z.kay||0)*A.yon;if(z.ku)z.x+=z.ku*n;if(z.surer&&A.st!=='yet'||z.hucum&&z.t>z.gec&&!(A.surt>0)){z.sur=0;continue}if(z.t<z.gec)continue;if(!z.acti){z.acti=1;ev(s,'alan',{z,x:z.x,tur:z.M.tur});z.ac?.(z)}
if(z.cek&&D.dok<=0&&!D.boss&&Math.abs(D.x-z.x)<z.w*1.8&&D.z<z.yk[1]+40)D.x+=(z.x-D.x)*n*z.cek;
const ic=z.guvenli?!z.guvenli.some(([a,b])=>D.x>a&&D.x<b):Math.abs(D.x-z.x)<z.w+D.en*.6;if(!z.bos&&ic&&D.z<z.yk[1]&&D.z+D.boy>z.yk[0]){if(z.arap?z.t-z.gec>=z.tik*z.arap:!z.tik){z.tik++;vur(s,A,D,z.M,{...z.h,yon:z.h.yon||(z.cek?Math.sign(z.x-D.x)||1:Math.sign(D.x-(z.guvenli?800:A.x))||1)})}}else if(z.arap)z.tik=Math.max(z.tik,Math.floor((z.t-z.gec)/z.arap))}
s.Z=s.Z.filter(z=>z.t<z.gec+z.sur)}
// bir adım; g: {a,b} girdileri
function adim(s,g){if(s.bas>0){s.bas-=ADIM;return true}if(s.dur>0){s.dur-=ADIM;for(const k of'ab')tampon(s.f[k],g[k],1.2);return false}
if(s.agir>0)s.agir-=ADIM;s.t+=ADIM;if(s.esyaCd>0)s.esyaCd-=ADIM;for(const k of'ab'){if(s.T[k].deg>0)s.T[k].deg-=ADIM;takimAdim(s,k)}
if(g.a.esya)esya(s,g.a.esya);if(!s.bitti)for(const k of'ab'){const f=s.f[k];if(f.st==='tasta')continue;if(f.boss)EM.aksiyon.boss.adim(s,f);else kontrol(s,f,g[k])}
ilerle(s,s.f.a);ilerle(s,s.f.b);nesneler(s);if(s.tasat)tasAdim(s);const{a,b}=s.f;
// iç içe geçmesinler
const dx=b.x-a.x,mn=(a.en+b.en)*(b.boss?.8:.98);if(Math.abs(dx)<mn&&Math.abs(a.z-b.z)<(b.boss?200:90)&&a.hp>0&&b.hp>0&&a.st!=='kac'&&b.st!=='kac'&&b.st!=='tasta'){const i=Math.min(5,(mn-Math.abs(dx))*(b.boss?.5:.225));
// temasta birbirine doğru koşmaya devam etmezler: itme ile koşu çekişip titremesin
if(!b.boss&&a.st!=='sersem'&&b.st!=='sersem'){if(a.vx>0&&!(a.at>0)&&a.st!=='hamle')a.vx*=.6;if(b.vx<0&&!(b.at>0)&&b.st!=='hamle')b.vx*=.6}
a.x=sik(a.x-i,s.sol,s.sag);if(!b.boss)b.x=sik(b.x+i,s.sol,s.sag)}
taraf(s);
// bayılan yerine sıradaki girer
if(!s.bitti)for(const k of'ab'){const f=s.f[k];if(f.hp>0)continue;const L=canli(s,k);if(!L.length){s.bitti=o(k);s.neden='yenildi';ev(s,'bitti',{k:o(k)});break}if(!f.oldu){f.oldu=s.t;ev(s,'bayildi',{k,ad:f.ad})}if(s.t-f.oldu>1.05){const i=L.find(i=>i>s.T[k].i)??L[0];degis(s,k,i,1)}}
s.sure=s.t;return true}
const bos=()=>({x:0,y:0,zip:0,vur:0,basili:0,kac:0,yet:-1,fin:0,deg:-1,esya:null});
// odul.js'in beklediği biçim
const sonuc=s=>({bitti:s.bitti,neden:s.neden,yakalanan:s.yakalanan,ar:s.ar,t:{a:{L:s.T.a.L},b:{L:s.T.b.L}}});
EM.aksiyon={ADIM,H,basla,adim,bos,zar,orta,sik,sans,esya,degis,canli,vur,etki,hareket,araclar,yonel,ev,obur:o,sonuc,taze,STIL:[],YET:{}}})(globalThis.EM=globalThis.EM||{});
