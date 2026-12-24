// Tek resimlik yaratığı kodla canlandırır: nefes, koşu, dönüş, her vuruşa ayrı beden hareketi. Savaş çizimi ve kamera modu birlikte kullanır.
(EM=>{const TAU=Math.PI*2,L=t=>EM.efekt.RENK[t]||EM.efekt.RENK.Ateş,sik=(x,a,b)=>Math.max(a,Math.min(b,x));
const yukle=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error('Resim açılamadı'));i.src=u});
const tuval=(w,h)=>{const k=document.createElement('canvas');k.width=Math.max(1,Math.ceil(w));k.height=Math.max(1,Math.ceil(h));return k};
// boş kenarları atar, istenen boya indirir, beyaz ve renkli kopyaları hazırlar
async function hazirla(y,boy,olcek){const tr=EM.yaratik.tur(y);if(tr.kare&&y.evrim>=tr.kare.evrim)return kareli(y,boy,tr);const im=await yukle(EM.yaratik.resim(y)),k=tuval(160,160*im.height/im.width),g=k.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,k.width,k.height);const d=g.getImageData(0,0,k.width,k.height).data;let x0=1e9,x1=0,y0=1e9,y1=0;for(let y=0;y<k.height;y++)for(let x=0;x<k.width;x++)if(d[(y*k.width+x)*4+3]>60){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
const s=im.width/160,kw=(x1-x0+1)*s,kh=(y1-y0+1)*s,m=Math.min(boy*1.12/kh,boy*1.45/kw),W=kw*m,H=kh*m,ana=tuval(W*olcek,H*olcek),a=ana.getContext('2d');a.imageSmoothingQuality='high';a.drawImage(im,x0*s,y0*s,kw,kh,0,0,ana.width,ana.height);
const t=EM.yaratik.tur(y).tur[0],boya=(c,al=1)=>{const q=tuval(ana.width,ana.height),h=q.getContext('2d');h.drawImage(ana,0,0);h.globalCompositeOperation='source-atop';h.globalAlpha=al;h.fillStyle=c;h.fillRect(0,0,q.width,q.height);return q};
return{W,H,ana,beyaz:boya('#ffffff',.88),iz:boya(L(t)[1]),uyari:boya('#ff3b30',.5),govde:EM.aksiyon.STIL[y.no].govde,p:duz(),yonG:0,kn:0,izler:[],izT:0}}
// Kare kare çizilmiş yaratık (karakterler.json `kare`): her durum kendi karelerini oynatır. Bellekte yalnız gösterilen kare durur, beyaz ve renkli kopyası istenince boyanır
async function kareli(y,boy,tr){const R=tr.kare,yol=u=>EM.dosya?EM.dosya(u):u,tacli=y.evrim>=R.tacEvrim,[im,tac]=await Promise.all([yukle(yol(R.resim)),tacli?yukle(yol(R.tacResim)):null]),UST=70,H=boy*1.12,m=H/R.dur,ana=tuval(R.en,R.boy+UST),a=ana.getContext('2d'),C={beyaz:['#ffffff',.88],iz:[L(tr.tur[0])[1],1],uyari:['#ff3b30',.5]},B={};
const k={W:H*.7,H,cW:R.en*m,cH:(R.boy+UST)*m,ana,kare:R,no:-1,govde:EM.aksiyon.STIL[y.no].govde,p:duz(),yonG:0,kn:0,izler:[],izT:0,
sec(n){if(n===k.no)return;k.no=n;for(const c in B)B[c].eski=1;a.clearRect(0,0,ana.width,ana.height);if(tacli){a.shadowColor='#ffb91f';a.shadowBlur=14}a.drawImage(im,n%R.st*R.en,Math.floor(n/R.st)*R.boy,R.en,R.boy,0,UST,R.en,R.boy);a.shadowBlur=0;const t=R.tac[n];if(tac&&t){const w=122,h=w*tac.height/tac.width;a.drawImage(tac,t[0]-w/2,UST+t[1]+16-h,w,h)}}};
for(const c in C)Object.defineProperty(k,c,{get(){const b=B[c]=B[c]||{t:tuval(ana.width,ana.height),eski:1};if(b.eski){b.eski=0;const h=b.t.getContext('2d');h.globalCompositeOperation='copy';h.globalAlpha=1;h.drawImage(ana,0,0);h.globalCompositeOperation='source-atop';h.globalAlpha=C[c][1];h.fillStyle=C[c][0];h.fillRect(0,0,b.t.width,b.t.height)}return b.t}});
k.sec(0);return k}
// duruma göre gösterilecek kare
const TEKME=new Set(['yukari','dal','takla','kuyruk','don','dalis']);
function kareNo(f,k,T){const[H,t]=[k.kare.hal,f.t],h=(a,i)=>H[a][0]+sik(Math.floor(i),0,H[a][1]-1),don=(a,i)=>H[a][0]+Math.floor(i)%H[a][1];
switch(f.st){
case'dolum':return h('vur',0);
case'hamle':{const v=f.h,P=v.poz||'';if(t<v.on)return TEKME.has(P)?h('kac',0):h('vur',0);if(t<v.on+v.ak)return TEKME.has(P)?h('kac',P==='takla'||P==='dalis'?1:2):h('vur',v.agir?3:P==='pence2'||P==='kirbac2'?4:P==='pence'?1:2);return h('vur',5)}
case'yet':return t<f.yOn?h('ozel',t/f.yOn*3):f.ym.final?h('ozel',2):f.at>0||t<f.yOn+f.ySon*.6?h('vur',3):h('vur',5);
case'kac':return h('kac',f.t/f.kacS*5);
case'sersem':return f.z>0?h('yenil',1):h('hasar',t/.09);
case'yatis':return f.hp>0&&t>.34?h('yenil',2):h('yenil',3+t/.12);
case'olum':return h('yenil',1+t/.16);
case'kirik':return h('hasar',3);
case'faz':return h('ozel',2);
case'tasta':return h('dur',0)}
if(f.z>0)return h('zip',f.vz>420?0:f.vz>120?2:f.vz>-160?3:f.vz>-420?4:5);
const v=Math.abs(f.vx);return v>230?don('kos',f.kos/24):v>40?don('yuru',f.kos/19):don('dur',T*7)}
const duz=()=>({dx:0,dy:0,rot:0,sx:1,sy:1,eg:0,don:0,ka:0});
// her vuruşun bedeni: h hazırlık, v vuruş. don: tam tur, ka: kanat açısı
const POZ={
pence:{h:{dx:-14,rot:.15,sx:.93,eg:-.12},v:{dx:36,rot:-.2,sx:1.17,sy:.92,eg:.22}},pence2:{h:{dx:-10,rot:-.12,sy:1.06},v:{dx:36,rot:.17,sx:1.15,sy:.95,eg:-.16}},
savur:{h:{dx:-20,rot:.26,eg:-.22},v:{dx:42,rot:-.36,sx:1.2,eg:.34}},son:{h:{dx:-30,rot:.24,sx:.88,sy:1.06,eg:-.2},v:{dx:56,rot:-.38,sx:1.28,sy:.85,eg:.26}},
yukari:{h:{sy:.8,sx:1.14,rot:-.12},v:{dy:26,rot:.44,sy:1.22,sx:.86}},dal:{h:{dx:-22,sx:.84,sy:1.08,rot:.1},v:{dx:52,sx:1.38,sy:.78,rot:-.1}},
takla:{h:{sy:.84,sx:1.1},v:{dx:26,dy:22,don:1}},dalis:{h:{rot:.3,dy:12},v:{rot:-.8,sy:1.14,sx:.88}},kafa:{h:{dx:-24,rot:.3,sx:.9},v:{dx:50,rot:-.34,sx:1.14,sy:.94}},
ez:{h:{dy:44,rot:.24,sy:1.16,sx:.9},v:{dx:20,dy:-4,rot:-.16,sy:.72,sx:1.28}},don:{h:{rot:.1,sx:.9},v:{dx:18,cev:1}},
kanat:{h:{rot:.16,ka:-.5},v:{dx:26,rot:-.14,ka:.75,sy:1.05}},kanat2:{h:{rot:-.1,ka:.5},v:{dx:26,rot:.16,ka:-.75}},
kuyruk:{h:{cevY:.4,rot:-.1},v:{dx:30,cevY:1,rot:.3,sx:1.14}},kirbac:{h:{dx:-16,rot:.2,eg:-.5},v:{dx:44,rot:-.12,eg:.7,sx:1.12}},kirbac2:{h:{eg:.5},v:{dx:40,eg:-.6,rot:.2,sx:1.12}},
buyu:{h:{dy:10,rot:.12,sy:1.06},v:{dy:12,dx:-10,rot:-.12,sx:1.08}},hucum:{h:{dx:-34,rot:.16,sx:.86,sy:1.06,tit:4},v:{dx:40,sx:1.26,sy:.84,rot:-.14}},nefes:{h:{dx:-26,rot:.24,sx:.94,sy:1.05,tit:2},v:{dx:18,rot:-.2,sx:1.1,tit:3}},kukre:{h:{sy:.88,sx:1.08},v:{sy:1.12,rot:.16,tit:5}}};
const oran=(P,u)=>{const q=duz();for(const a in P)if(a in q&&a!=='don')q[a]=a==='sx'||a==='sy'?1+(P[a]-1)*u:P[a]*u;return q};
// hedef duruş; yayla yumuşatılır, vuruşlarda neredeyse anında geçer
function durus(f,k,T,dt){let q=duz(),sert=16,cev=0,tur=0;const G=k.govde,A=EM.aksiyon,h=f.h,tit=n=>q.dx+=Math.sin(T*70)*n;k.kn+=dt*(f.z>0?17:f.st==='bos'&&Math.abs(f.vx)>40?13:7);
if(f.st==='bos'||f.st==='giris'){const n=Math.sin(T*(f.gucT>0?6:f.hp/f.max<.25?5:3.1)+(f.k==='a'?0:1.7));if(f.ucar){q.rot=sik(-f.vx*f.yon/1800,-.2,.2);q.ka=Math.sin(k.kn*.8)*.5;q.sy=1+n*.02}else if(f.z>0){q.rot=sik(f.vz/2600,-.2,.26);q.sy=1+sik(Math.abs(f.vz)/5200,0,.14);q.sx=1/q.sy;q.eg=-f.vz/9000;q.ka=Math.sin(k.kn)*.6;if(f.zip>1&&f.vz>250&&G!=='kaya'&&G!=='agac')tur=sik((770-f.vz)/520,0,1)}
else if(Math.abs(f.vx)>40){const a=f.kos/(G==='kaya'||G==='agac'?46:34),hz=sik(Math.abs(f.vx)/300,0,1.2),il=Math.sign(f.vx)===f.yon?1:-.7,ag=G==='kaya'||G==='agac';q.dy=Math.abs(Math.sin(a))*(ag?7:12)*hz;q.rot=(-.07*il+Math.sin(a*(ag?1:2))*(ag?.08:.045))*hz;q.eg=.12*hz*il;q.sy=1+Math.sin(a*2+1)*.05*hz;q.sx=2-q.sy;q.ka=Math.sin(a*2)*.35*hz;sert=26}
else{q.sy=1+n*.026;q.sx=1-n*.016;q.eg=n*.035;q.rot=Math.sin(T*1.3)*.02;q.dy=G==='kanat'?4+n*4:0;q.ka=n*.22}}
else if(f.st==='dolum'){const u=f.dolu;q.sx=1+.12*u;q.sy=1-.16*u;q.dx=-14*u;q.rot=.1*u;if(u>=1)tit(2.5)}
else if(f.st==='hamle'||f.st==='yet'||f.st==='bh'){sert=48;let P,t=f.t,on,ak,son;if(f.st==='hamle'){P=POZ[h.poz]||POZ.pence;on=h.on;ak=h.ak;son=h.son;if(h.agir&&f.ha==='dolu')P={h:P.h,v:{...P.v,dx:70}}}else if(f.st==='bh'){P=POZ[f.bm.poz]||POZ.kukre;on=.5;ak=f.bm.sn*.4;son=f.bm.sn*.4}else{const m=f.ym,e=m.si;P=POZ[f.at>0?'dal':e==='pence'||e==='hilal'?'savur':e==='patlama'||e==='dikit'||e==='ez'?'ez':e==='dalga'?'son':e==='vur'?'ez':e==='seri'||e==='halkalar'?'kanat':e==='isin'?'nefes':m.final?'kukre':'buyu'];on=f.yOn;ak=Math.max(.12,f.ySon*.6);son=f.ySon*.4;if(m.final&&!f.vurdu)tit(3);if(f.at>0)t=on+.01}
if(t<on){const u=t/on;q=oran(P.h,u);if(P.h.tit)tit(P.h.tit*u)}else if(t<on+ak){const u=(t-on)/ak;q=oran(P.v,1);if(P.v.tit)tit(P.v.tit);if(P.v.don)tur=Math.min(1,u*1.15);if(P.v.cev)cev=u*(h?.cok?1.5:1);if(P.v.cevY)cev=.5*Math.sin(Math.min(1,u*1.2)*Math.PI)}else{const u=sik(1-(t-on-ak)/son,0,1);q=oran(P.v,u*.45);sert=20}if(G==='kanat'&&!q.ka)q.ka=Math.sin(k.kn)*.3}
else if(f.st==='kac'){const y=f.kacY===f.yon?1:-1,tip=A.STIL[f.no].kac?.tip;q.sx=1.26;q.sy=.8;q.rot=-.16*y;q.eg=.24*y;sert=50;if(tip==='yuvarlan'||tip==='takla'){tur=y*sik(f.t/f.kacS,0,1);q.sx=q.sy=tip==='takla'?.92:.86;q.eg=0}}
else if(f.st==='sersem'){sert=44;const u=sik(1-f.t/(f.sure||.4),0,1);if(f.z>0){q.rot=f.dus?.5:.38+Math.sin(T*9)*.1;q.sx=.96;q.eg=.12}else{q.rot=.28*u;q.dx=-12*u;q.eg=-.34*u;q.sx=1-.1*u;q.sy=1+.03*u}if(f.mus>4.9)tit(3)}
else if(f.st==='yatis'){const kalk=f.hp>0?sik((f.t-.26)/.14,0,1):0;q.sy=.58+.3*kalk;q.sx=1.12-.08*kalk;q.rot=.1*(1-kalk);q.eg=-.16*(1-kalk);sert=30} // yana döndürülmez: geniş gövdeli yaratık kuyruğunun üstünde dikiliyormuş gibi görünüyordu
else if(f.st==='kirik'){q.sy=.86+Math.sin(T*5)*.02;q.sx=1.06;q.rot=-.22;q.eg=.12;sert=12}
else if(f.st==='faz'){q.sy=1.12;q.rot=.18;tit(5)}
else if(f.st==='olum'){const u=sik(f.t/1.6,0,1);tit(6*(1-u));q.rot=-.5*u;q.sy=1-.35*u;q.dy=-20*u;sert=8}
else if(f.st==='tasta'){const u=sik(f.t/.18,0,1);q.sx=q.sy=Math.max(.02,1-u);sert=60}
if(k.kare){k.sec(kareNo(f,k,T));const y=f.st==='yatis'||f.st==='olum'||f.st==='sersem'&&f.z>0;q.rot=y?0:q.rot*.35;q.sx=1+(q.sx-1)*(y?0:.5);q.sy=1+(q.sy-1)*(y?0:.5);q.eg*=.25;if(y&&f.st!=='sersem')q.dy=0;if(f.st==='kac')tur=0;if(f.st==='bos'&&f.z<=0&&Math.abs(f.vx)>40)q.dy*=.3}
const ho=1-Math.exp(-sert*dt),p=k.p;for(const a in q)if(a!=='don')p[a]+=(q[a]-p[a])*ho;p.don=tur;p.cev=cev;return p}
// gövdeyi şeritlerle çizer: sütunlar kanat ve dörtnala, satırlar bükülme
function serit(g,im,k,p,T,f){const W=k.cW||k.W,H=k.cH||k.H,G=k.govde,kos=f&&f.st==='bos'&&f.z<=0&&Math.abs(f.vx)>40;
if(Math.abs(p.eg)<.19&&(Math.abs(p.ka)>.03&&G==='kanat'||kos&&G==='yele')){const n=14;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,dy=G==='kanat'?-p.ka*H*.2*Math.pow(Math.abs(u),1.7):Math.sin(f.kos/17+u*2.2)*H*.035;g.drawImage(im,Math.floor(i/n*im.width),0,Math.ceil(im.width/n)+(i<n-1?1:0),im.height,-W/2+i/n*W,-H+dy,W/n+(i<n-1?.9:0),H)}return}
const yl=G==='yilan',dl=yl?H*.032:G==='agac'?H*.01:0,n=Math.abs(p.eg)>.015||dl?14:1;for(let i=0;i<n;i++){const u=1-(i+.5)/n,y=i/n,dx=p.eg*H*u*u+(dl?Math.sin(T*(kos?11:3.4)+u*(yl?6:2))*dl*(kos?1.7:1)*(yl?1:u):0);g.drawImage(im,0,Math.floor(y*im.height),im.width,Math.ceil(im.height/n)+(i<n-1?1:0),-W/2+dx,-H+y*H,W,H/n+(i<n-1?.9:0))}}
// x,y: ayakların ekrandaki yeri; b: ölçek
function ciz(g,k,im,p,x,y,yon,al,T,f,b=1){g.save();g.globalAlpha=al;g.translate(x,y);g.scale((k.yonG||yon)*b,b);g.translate(p.dx,-p.dy);const m=k.H*.45;g.translate(0,-m);g.rotate(-p.rot-(p.don||0)*TAU*-1);g.translate(0,m);const c=p.cev?Math.cos(p.cev*TAU):1;g.scale(p.sx*(Math.abs(c)<.12?.12*Math.sign(c||1):c),p.sy);serit(g,im,k,p,T,f);g.restore()}
// yön değişince resim bir anda dönmez, kısa bir dönüş yapar
const don=(k,yon,dt)=>{k.yonG=k.yonG||yon;k.yonG+=(yon-k.yonG)*(1-Math.exp(-26*dt));if(Math.abs(k.yonG)<.15)k.yonG=.15*yon;if(Math.abs(k.yonG-yon)<.02)k.yonG=yon};
EM.kukla={hazirla,durus,ciz,don,yukle,tuval}})(globalThis.EM=globalThis.EM||{});
