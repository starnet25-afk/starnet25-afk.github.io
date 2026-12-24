// 3B savaşçı: 2B kuklayla (aksiyon/kukla.js) aynı dört işlevi sunar (hazirla, don, durus, ciz). Böylece savaş çizimi hangisiyle çalıştığını bilmez, 2B ve 3B savaşçı aynı maçta dövüşebilir.
(EM=>{const G=EM.gorsel=EM.gorsel||{},RAD=Math.PI/180,sik=(x,a,b)=>Math.max(a,Math.min(b,x)),L=t=>EM.efekt.RENK[t]||EM.efekt.RENK.Ateş;
const modelAdi=y=>{const id=EM.veri.karakterler[y.no].id;return G.MODEL[id]?id:null};
async function hazirla(y,boy,f,s){const b=await G.beden(modelAdi(y),y.evrim),H=boy*1.12;
const k={F,b,f,s,H,W:H*.62,birim:H/b.M.boy,uc:1,ana:'ana',beyaz:'beyaz',uyari:'uyari',iz:'ana',renk:L(EM.yaratik.tur(y).tur[0])[1],govde:EM.aksiyon.STIL[y.no].govde,yonG:0,ry:null,izler:[],izT:0,simdi:null,onceki:null,gecis:1,pel:[.2,.2,.2],ph:[0,0,0],havuz:[],hs:0,yuz:0,kapat(){b.bosalt();k.havuz.length=0}};
durus(f,k,0,.02);k.ry=f.yon*b.M.aci*RAD;const r=G.ciz(b,{px:60,don:k.ry,z:0,yuz:0,boya:'ana'});if(!r)throw Error('3B çizilemedi');return k} // ilk çizim gölgelendiricileri savaştan önce derler
// yön değişince beden kameranın önünden döner
function don(k,yon,dt){const h=yon*k.b.M.aci*RAD;k.yonG=yon;if(k.ry==null)k.ry=h;k.ry+=(h-k.ry)*(1-Math.exp(-20*dt))}
const sert=new Set(['hamle','yet','kac','sersem','bh']);
function durus(f,k,T,dt){const c=G.komut(f,k.s,T,k.b.M.adim),b=k.b,ad=b.coz(c.a);k.yuz=c.yuz;
if(ad){const an=ad==='Combo'?'Combo'+Math.floor(c.u*4):ad;if(k.simdiAn!==an){if(k.simdi&&k.simdi!==ad){if(k.onceki&&k.onceki!==ad)b.H[k.onceki].enabled=false;k.onceki=k.simdi;k.gecis=0}k.simdi=ad;k.simdiAn=an}
k.gecis=Math.min(1,k.gecis+dt/(sert.has(f.st)?.055:.13));const A=b.H[ad],sn=A.getClip().duration;A.enabled=true;A.time=sik(c.u,0,.9995)*sn;A.setEffectiveWeight(k.gecis);if(k.onceki){const O=b.H[k.onceki];if(k.gecis>=1||k.onceki===ad){if(k.onceki!==ad)O.enabled=false;k.onceki=null;A.setEffectiveWeight(1)}else{O.enabled=true;O.setEffectiveWeight(1-k.gecis)}}b.mix.update(0)}
pelerin(f,k,T,dt);const p={dx:0,dy:0,rot:0,sx:1,sy:1,eg:0,don:0,ka:0,cev:0};if(f.st==='dolum'){p.sx=1+.05*f.dolu;p.sy=1-.07*f.dolu;if(f.dolu>=1)p.dx=Math.sin(T*70)*2.5}if(f.st==='olum')p.dx=Math.sin(T*70)*4*sik(1-f.t/1.2,0,1);if(f.st==='tasta')p.sx=p.sy=Math.max(.02,1-f.t/.18);return p}
// pelerin: hız ve düşüşle açılan üç halkalı yay; gövde eğilince yere doğru sarkar
let e3=null;function pelerin(f,k,T,dt){const P=k.b.M.pelerin;if(!P||!k.b.kemik[P[0]]||dt<=0)return;const U=G.U,v=f.vx*f.yon,hd=sik(14+v*.075+Math.max(0,-f.vz)*.07-Math.max(0,f.vz)*.01,4,105)+Math.sin(T*(3+Math.abs(v)*.012))*(4+Math.abs(v)*.012);e3=e3||new U.Vector3();k.b.kok.updateMatrixWorld(true);const g=k.b.kemik[k.b.M.govde];e3.setFromMatrixColumn(g.matrixWorld,1);const egim=Math.atan2(Math.hypot(e3.x,e3.z)*Math.sign(e3.x*Math.sin(k.ry||0)+e3.z*Math.cos(k.ry||0)||1),e3.y)/RAD;
const H=[sik(hd-egim,2,120),hd*.22,hd*.16];for(let i=0;i<3;i++){const h=H[i]*RAD;k.ph[i]+=((h-k.pel[i])*(150-i*35)-k.ph[i]*(15-i*2))*Math.min(dt,.033);k.pel[i]=sik(k.pel[i]+k.ph[i]*Math.min(dt,.033),-.15,2.2);const m=k.b.kemik[P[i]];if(m)m.rotation.set(k.pel[i],0,Math.sin(T*2.3+i)*.03)}}
// hız izi: o anki görüntünün renkli küçük kopyası
function iz(k){const r=k.son;if(!r||!G.sahne)return null;let t=k.havuz[k.hs=(k.hs+1)%7];if(!t){t=k.havuz[k.hs]=document.createElement('canvas')}const w=Math.ceil(r.w/2),ay=r.h*(G.KUT.ust+.03)/(G.KUT.ust-G.KUT.alt),h=Math.ceil(ay/2),g=t.getContext('2d');if(t.width!==w||t.height!==h){t.width=w;t.height=h}g.globalCompositeOperation='copy';g.drawImage(r.cv,r.sx,r.sy,r.w,ay,0,0,w,h);g.globalCompositeOperation='source-atop';g.fillStyle=k.renk;g.globalAlpha=.8;g.fillRect(0,0,w,h);g.globalAlpha=1;return t}
function ciz(g,k,im,p,x,y,yon,al,T,f,b=1){const B=k.birim*b,K=G.KUT;if(im&&im.getContext){g.save();g.globalAlpha=al;g.drawImage(im,x-K.x*B,y-K.ust*B,2*K.x*B,(K.ust+.03)*B);g.restore();return}
const m=Math.abs(g.getTransform().a)||1,r=G.ciz(k.b,{px:Math.max(40,B*m),don:k.ry,z:(f?.z||0)/k.birim,yuz:k.yuz,boya:im,sx:p.sx,sy:p.sy});if(!r)return;k.son=r;g.save();g.globalAlpha=al;g.drawImage(r.cv,r.sx,r.sy,r.w,r.h,x+p.dx-K.x*B,y-p.dy-K.ust*B,2*K.x*B,(K.ust-K.alt)*B);g.restore()}
const F=G.figur={pelerin,hazirla,don,durus,ciz,iz,modelAdi}})(globalThis.EM=globalThis.EM||{});
