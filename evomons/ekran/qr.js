// QR çizme ve okuma: canlı kamera, olmazsa fotoğraf
(EM=>{const $=i=>document.getElementById(i),{bekle}=EM.ui,lib={};
const yukle=(u,n)=>lib[n]||(lib[n]=new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=()=>ok(window[n]);e.onerror=()=>{delete lib[n];no(Error(n))};document.head.append(e)}));
async function ciz(el,t){try{const Q=await yukle('qrcode.js','qrcode'),q=Q(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+4} ${y+4}h1v1h-1z`;el.innerHTML=`<svg class="qr" viewBox="0 0 ${n+8} ${n+8}" shape-rendering="crispEdges" role="img" aria-label="QR kod"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}catch(e){el.textContent='QR çizilemedi. İnternetini kontrol edip tekrar dene.'}}
let kare=0,akis=null,okundu=null;const dur=()=>{akis?.getTracks().forEach(t=>t.stop());akis=null};
async function coz(src,w,h){const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});let Q=null;try{Q=await yukle('jsQR.js','jsQR')}catch(e){}
for(const m of src instanceof HTMLVideoElement?[[960,640,1280][kare++%3]]:[900,1600,500]){const k=Math.min(1,m/Math.max(w,h));c.width=w*k;c.height=h*k;g.drawImage(src,0,0,c.width,c.height);
if(window.BarcodeDetector)try{const r=await new BarcodeDetector({formats:['qr_code']}).detect(c);if(r[0])return r[0].rawValue}catch(e){}
if(Q){const i=g.getImageData(0,0,c.width,c.height),r=Q(i.data,c.width,c.height);if(r?.data)return r.data}}
if(!Q&&!window.BarcodeDetector)throw Error('lib');return null}
// okundu(metin) true dönerse tarama biter
async function tara(D,fn,uyg){okundu=fn;D.innerHTML=`<h2>QR okut</h2><video id="vid" playsinline muted hidden></video><p id="qmsg" role="status">Kamera açılıyor…</p><div class="row">${uyg?'':'<button data-a="foto" data-v="qrcam" style="background:var(--red);color:#fff">Fotoğrafını çek</button>'}<button data-a="foto" data-v="qrgal">Galeriden seç</button><button data-a="kapat">Kapat</button></div>`;if(!D.open)D.showModal();
try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}});if(!D.open||!$('vid')||akis){s.getTracks().forEach(t=>t.stop());return}
akis=s;const V=$('vid');V.hidden=false;V.srcObject=s;await V.play();$('qmsg').textContent='QR kodu kareye getir, kendiliğinden okunur.';
while(akis===s&&V.isConnected){if(V.videoWidth){const t=await coz(V,V.videoWidth,V.videoHeight).catch(()=>null);if(t&&akis===s){if(okundu(t))return}}await bekle(180)}}
catch(e){if($('qmsg'))$('qmsg').textContent=uyg?'Kamera açılamadı. Telefon ayarlarından Evo Mons için kamera iznini aç ya da galeriden seç.':'Canlı kamera burada açılamıyor. QR kodun fotoğrafını çek, hemen okurum.'}}
function foto(f){if(!f||!$('qmsg'))return;const u=URL.createObjectURL(f),im=new Image(),yaz=t=>{if($('qmsg'))$('qmsg').textContent=t};yaz('Okunuyor…');
im.onload=async()=>{try{const t=await coz(im,im.width,im.height);if(t)okundu(t);else yaz('Fotoğrafta QR bulamadım. Biraz yaklaş, ışığı iyi al ve tekrar çek.')}catch(e){yaz('QR okuyucu yüklenemedi. İnternetini kontrol edip tekrar dene.')}URL.revokeObjectURL(u)};im.onerror=()=>yaz('Bu dosya açılamadı, başka bir fotoğraf dene.');im.src=u}
EM.qr={ciz,tara,foto,dur}})(globalThis.EM=globalThis.EM||{});
