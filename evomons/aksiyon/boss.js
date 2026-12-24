// Gerçek zamanlı boss savaşı: her büyük saldırı önce yerde işaretini gösterir, savunması kırılınca zayıf noktası açılır.
// f.siper 1 → 0: savunma çubuğu. f.faz 0-2: aşama. f.st: bos, bh (hamle), kirik, faz, olum
(EM=>{const A=EM.aksiyon,{sik,orta,ev}=A,N=A.ADIM;
const G=(f,g,x)=>({guc:g,tur:f.tur[0],kategori:'ozel',efekt:'patlama',...x});
const kur=(s,f)=>{const c=A.araclar(s,f,{guc:0,tur:f.tur[0],kategori:'ozel',efekt:'patlama'}),D=c.D,y=f.yon;
// işaretli alan: gec saniye boyunca yerde görünür, sonra vurur
c.isa=(x,w,gec,g,ek={})=>c.z({x,w,yk:[0,200],gec,sur:.12,gor:'patlar',isaret:1,...ek,M:G(f,g,ek.M),h:{kx:380,ky:-460,st:.55,agir:1,...ek.h}});
c.X=x=>sik(x,60,1540);return c};
const sirali=(c,n,ara,fn)=>{for(let i=0;i<n;i++)c.sonra(i*ara,()=>fn(i))};
// --- hamleler: w ağırlık, faz: en erken aşama, uz: [en az, en çok] uzaklık, sn: toplam süre ---
const VOLKADRAN=[
{ad:'Kırık Kalkan',poz:'savur',w:5,uz:[0,340],sn:1.75,yap(s,f,c){f.vx=f.yon*120;const v=(i,gec)=>c.isa(c.X(f.x+f.yon*190),150,gec,i===2?26:15,{yk:[0,250],gor:'pence',h:i===2?{kx:620,ky:-420}:{kx:120,ky:0,st:.42,agir:0}});v(0,.5);c.sonra(.42,()=>v(1,.42));c.sonra(.85,()=>v(2,.5))}},
{ad:'Lav hücumu',poz:'hucum',w:3,uz:[320,1500],sn:1.9,yap(s,f,c){const x=c.X(f.x+f.yon*620);c.z({x:(f.x+x)/2,w:Math.abs(x-f.x)/2+60,yk:[0,1],gec:.75,sur:.01,bos:1,isaret:1,gor:'yok'});c.sonra(.75,()=>{f.vx=f.yon*1500;f.surt=.45;c.z({hucum:1,yapis:'a',kay:60,w:120,yk:[0,170],gec:0,sur:.42,gor:'yok',M:G(f,30),h:{kx:760,ky:-560,st:.7}})});sirali(c,5,.09,i=>c.sonra(.75,()=>c.z({x:f.x,w:50,yk:[0,90],gec:.05,sur:1.1,arap:.45,gor:'alev',M:G(f,4),h:{kx:40,ky:0,st:.2,agir:0}})))}},
{ad:'Volkan Nefesi',poz:'nefes',w:4,uz:[180,1500],sn:2.2,yap(s,f,c){const y=f.yon;c.z({x:f.x+y*800,w:800,yk:[30,165],gec:.85,sur:.75,arap:.2,gor:'isin',isin:y,bx:f.x+y*90,bz:100,kalin:1.6,serit:1,isaret:1,M:G(f,9,{etki:[{durum:'yanma',ihtimal:.4}]}),h:{kx:260,ky:-80,st:.36,yon:y}})}},
{ad:'Magma Yağmuru',poz:'kukre',w:4,uz:[0,1500],sn:1.9,yap(s,f,c){sirali(c,6+f.faz*2,.13,i=>c.isa(c.X(i%2?c.D.x+(c.zar()-.5)*180:80+c.zar()*1440),62,.75,15,{yk:[0,230],gor:'dusenKaya',M:{etki:[{durum:'yanma',ihtimal:.3}]}}))}},
{ad:'Yer sarsıntısı',poz:'ez',w:3,uz:[0,900],sn:1.8,yap(s,f,c){c.isa(f.x,210,.7,22);c.sonra(.7,()=>{A.parca.ikiYon(c,{om:2,M:G(f,16)});ev(s,'toz',{x:f.x,buyuk:1})});if(f.faz)c.sonra(1.15,()=>A.parca.ikiYon(c,{om:2,M:G(f,16)}))}},
{ad:'Yürüyen lav',poz:'ez',w:3,faz:1,uz:[150,1500],sn:1.9,yap(s,f,c){const y=f.yon,x=f.x;for(let i=0;i<9;i++)c.isa(c.X(x+y*(150+i*110)),58,.55+i*.11,17,{yk:[0,260],gor:'lav',h:{kx:80,ky:-640}})}},
{ad:'Lav Çağı',poz:'kukre',buyuk:1,w:0,sn:3.3,yap(s,f,c){const n=f.faz>1?1:2,L=[];for(let i=0;i<n;i++){let m;do m=130+c.zar()*(Math.max(f.x,920)-330);while(L.some(([p,q])=>Math.abs((p+q)/2-m)<250));L.push([m-85,m+85])}c.z({x:800,w:800,yk:[0,700],gec:2,sur:.35,gor:'arena',guvenli:L,isaret:1,M:G(f,88,{etki:[{durum:'yanma',ihtimal:.6}]}),h:{kx:260,ky:-680,st:.9}})}}];
const GOKFIRTINA=[
{ad:'Kanat darbesi',poz:'savur',w:5,uz:[0,360],sn:1.5,yap(s,f,c){f.hz=30;for(let i=0;i<3;i++)c.sonra(i*.34,()=>c.isa(c.X(f.x+f.yon*170),150,.42,i===2?24:14,{yk:[0,300],gor:'pence',h:i===2?{kx:640,ky:-440}:{kx:140,ky:0,st:.4,agir:0}}))}},
{ad:'Gök dalışı',poz:'hucum',w:4,uz:[0,1500],sn:2,yap(s,f,c){f.hz=420;const h=c.D.x;c.isa(c.X(h),135,.95,30,{yk:[0,260],h:{kx:560,ky:-620}});c.sonra(.68,()=>{f.x=c.X(h-f.yon*120);f.hz=0;f.hizZ=14});c.sonra(.98,()=>{ev(s,'toz',{x:f.x,buyuk:1});A.parca.ikiYon(c,{om:.8,M:G(f,12),gor:'dalga'})});c.sonra(1.5,()=>{f.hz=null;f.hizZ=0})}},
{ad:'Fırtına Dalgası',poz:'kanat',w:4,uz:[200,1500],sn:1.6,yap(s,f,c){sirali(c,3+f.faz,.24,i=>c.sonra(.4,()=>c.p({x:f.x+f.yon*90,z:i%2?190:44,vx:f.yon*620,r:36,om:2.4,gor:'hilal',M:G(f,14,{tur:'Rüzgâr',etki:[{durum:'yavaslama',ihtimal:.3}]}),h:{kx:320,ky:-240}})))}},
{ad:'Gök Gürültüsü',poz:'kukre',w:4,uz:[0,1500],sn:1.9,yap(s,f,c){sirali(c,4+f.faz*2,.22,i=>c.isa(c.X(c.D.x+c.D.vx*.2),66,.6,18,{yk:[0,600],gor:'yildirim',h:{kx:120,ky:-420,st:.6}}))}},
{ad:'İkiz hortum',poz:'kanat',w:3,faz:1,uz:[0,1500],sn:1.7,yap(s,f,c){for(const y of[1,-1])c.z({x:f.x+y*150,ku:y*300,w:80,yk:[0,330],gec:.6,sur:1.9,arap:.4,cek:1.5,gor:'hortum',isaret:1,M:G(f,9,{tur:'Rüzgâr'}),h:{kx:80,ky:-460,st:.5,agir:0}})}},
{ad:'Yüksek Voltaj',poz:'kukre',w:2,faz:1,uz:[0,1500],sn:1.5,yap(s,f,c){f.gucT=7;f.guc=1.2;ev(s,'guclen',{k:f.k,tur:'Elektrik'});for(let i=0;i<4;i++)c.sonra(.3+i*.2,()=>{for(const y of[1,-1])c.isa(c.X(f.x+y*(110+i*150)),64,.42,14,{yk:[0,500],gor:'yildirim'})})}},
{ad:'Zincir Yıldırım',poz:'kukre',buyuk:1,w:0,sn:3.5,yap(s,f,c){f.hz=330;const L=[],k=c.zar()<.5?0:1;for(let i=0;i<6;i++)if(i%2===k)L.push([i*267+20,i*267+247]);c.z({x:800,w:800,yk:[0,700],gec:1.8,sur:.2,gor:'arena',guvenli:L,isaret:1,M:G(f,74,{etki:[{durum:'sersem',ihtimal:.3}]}),h:{kx:200,ky:-620,st:.9}});
if(f.faz>1)c.sonra(1.1,()=>c.z({x:800,w:800,yk:[0,700],gec:1.8,sur:.2,gor:'arena',guvenli:Array.from({length:6},(_,i)=>i).filter(i=>i%2!==k).map(i=>[i*267+20,i*267+247]),isaret:1,M:G(f,60),h:{kx:200,ky:-620,st:.9}}))},bit(s,f){f.yorgun=1}}];
const H={12:VOLKADRAN,13:GOKFIRTINA};
function basla(s,f,m){f.st='bh';f.t=0;f.bm=m;A.yonel(s,f);f.vx=0;ev(s,'bossHamle',{k:f.k,ad:m.ad,buyuk:m.buyuk?1:0});m.yap(s,f,kur(s,f))}
function sec(s,f){const D=s.f[A.obur(f.k)],uz=Math.abs(D.x-f.x);if(f.buyukT<=0){f.buyukT=[24,19,15][f.faz];return H[f.no].find(m=>m.buyuk)}
const L=H[f.no].filter(m=>!m.buyuk&&(m.faz||0)<=f.faz&&uz>=m.uz[0]&&uz<=m.uz[1]&&m!==f.son);let r=A.zar(s)*L.reduce((a,m)=>a+m.w,0);for(const m of L)if((r-=m.w)<=0){f.son=m;return m}return L[0]}
function kir(s,f){f.siper=0;f.st='kirik';f.t=0;f.vx=0;f.hz=null;f.ucar=0;f.gucT=0;s.Z=s.Z.filter(z=>z.k!==f.k);s.G=s.G.filter(g=>g.k!==f.k);ev(s,'zirhKirildi',{k:f.k,x:f.x,z:orta(f)})}
function vuruldu(s,X,f,m,h,d){if(f.hp<=0){f.st='olum';f.t=0;f.vx=0;f.ucar=0;f.vz=0;s.Z=s.Z.filter(z=>z.k!==f.k);s.G=s.G.filter(g=>g.k!==f.k);s.P=[];return}
if(f.st==='kirik'||f.st==='faz')return;const z=EM.veri.karakterler[f.no].zayif,su=z.mekanik==='zirh'&&m.tur===z.tur?2:1;
f.siper-=d/f.max*(s.zorluk==='zor'?6.4:7.5)*(h.sip||(h.agir?1.35:1))*su;if(su>1&&!f.sudu){f.sudu=1;ev(s,'yazi',{k:f.k,t:z.ipucu})}if(f.siper<=0)kir(s,f)}
function adim(s,f){if(f.hp<=0)return;const D=s.f[A.obur(f.k)],n=N,uc=A.STIL[f.no].uc;f.buyukT=(f.buyukT??13)-n;f.bekle=(f.bekle??1)-n;
const faz=f.hp/f.max>.66?0:f.hp/f.max>.33?1:2;if(faz>(f.faz=f.faz||0)&&f.st!=='kirik'&&f.st!=='bh'){f.faz=faz;f.st='faz';f.t=0;f.vx=0;f.dok=1.1;f.siper=1;f.buyukT=Math.min(f.buyukT,3);ev(s,'faz',{k:f.k,faz,x:f.x,z:orta(f)});const c=kur(s,f);c.z({x:f.x,w:330,yk:[0,360],gec:.45,sur:.12,gor:'halka',isaret:1,M:G(f,8),h:{kx:900,ky:-420,st:.6}});return}
// uçan boss yerden yükseklik tutar
if(uc&&f.st!=='kirik'){f.ucar=1;const h=f.hz??(72+Math.sin(s.t*2.2)*14);f.z+=(h-f.z)*Math.min(1,n*(f.hizZ||6));f.vz=0;if(f.yorgun&&f.st==='bos'){f.yorgun=0;kir(s,f);ev(s,'yazi',{k:f.k,t:EM.veri.karakterler[f.no].zayif.ipucu});return}}
if(f.st==='faz'){if(f.t>1.1)f.st='bos',f.bekle=.3;return}
if(f.st==='kirik'){if(f.t>3.4){f.st='bos';f.siper=1;f.bekle=.25;f.dok=.3}return}
// büyük saldırıda sağa çekilir: güvenli yerler hep oyuncunun ulaşabileceği tarafta kalır
if(f.st==='bh'){if(f.surt>0)f.surt-=n;else f.vx*=.8;if(f.bm.buyuk&&f.x<920)f.x+=Math.min(920-f.x,n*700);if(f.t>=f.bm.sn*[1,.92,.84][f.faz]){f.bm.bit?.(s,f);f.st='bos';f.t=0;f.hz=null;f.bekle=[.75,.55,.38][f.faz]*(s.zorluk==='zor'?.85:1.1)}return}
if(D.hp<=0||D.st==='giris'){f.vx*=.8;return}
A.yonel(s,f);const uz=Math.abs(D.x-f.x),hedef=uz>270?f.yon:uz<150?-f.yon*.4:0;f.vx+=sik(hedef*f.hiz*(1+f.faz*.18)-f.vx,-1500*n,1500*n);if(f.bekle<=0)basla(s,f,sec(s,f))}
A.boss={adim,vuruldu,HAMLE:H}})(globalThis.EM=globalThis.EM||{});
