// Bütün oyunu tek HTML dosyasında toplar: node test/tek-dosya.js <çıktı.html>
// Önce okunabilir kod gelir, resim, ses ve yazı verileri dosyanın sonundadır. Kameralı masa (masa.html) girmez.
const fs=require('fs'),P=require('path'),R=P.join(__dirname,'..')+'/',oku=f=>fs.readFileSync(R+f,'utf8'),b64=f=>fs.readFileSync(R+f).toString('base64');
let h=oku('index.html');const deg=(s,a,b)=>{if(!s.includes(a))throw Error('Bulunamadı: '+a);return s.split(a).join(b)};
const YAMA={'ses.js':s=>deg(s,'fetch(u)','fetch(EM.dosya(u))'),'ekran/ana.js':s=>deg(s,'src="arena/${i+1}.webp"','src="${EM.dosya(`arena/${i+1}.webp`)}"'),
'ekran/qr.js':s=>deg(s,'const yukle=(u,n)=>','const yukle=(u,n)=>window[n]?Promise.resolve(window[n]):')};
const kod=(f,s=oku(f))=>`<script>\n// ===== ${f} =====\n${(YAMA[f]?YAMA[f](s):s).replace(/<\/script/gi,'<\\/script')}\n</script>\n`;
const yazi=s=>s.replace(/url\((yazi\d\.woff2)\)/g,(_,f)=>`url(data:font/woff2;base64,${b64(f)})`);
h=h.replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>/g,'').replace(/<link rel="stylesheet" href="yazi\.css">/,'').replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,f)=>`<style>\n/* ===== ${f} ===== */\n${oku(f)}\n</style>\n`);
const S=[...h.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);h=h.replace(/<script src="[^"]+"><\/script>/g,'');
const L=['arena','karakter','karakter/ses','gorsel'].flatMap(d=>fs.readdirSync(R+d).filter(f=>/\.(webp|mp3|glb)$/.test(f)).map(f=>d+'/'+f)).concat('gorsel/three.js','saha/erzurum.js');
const harita=`// Gömülü dosyaları adıyla bulur\n(EM=>{const U={};EM.dosya=f=>{if(U[f])return U[f];const e=document.getElementById('d:'+f);if(!e)return f;const b=atob(e.textContent.trim()),d=new Uint8Array(b.length);for(let i=0;i<b.length;i++)d[i]=b.charCodeAt(i);e.remove();return U[f]=URL.createObjectURL(new Blob([d],{type:/mp3$/.test(f)?'audio/mpeg':/js$/.test(f)?'text/javascript':/glb$/.test(f)?'model/gltf-binary':'image/webp'}))}})(globalThis.EM=globalThis.EM||{});`;
const resim=`// Karakter resimleri dosyanın içinden gelir\n(EM=>{const r=EM.yaratik.resim;EM.yaratik.resim=(...a)=>EM.dosya(r(...a))})(globalThis.EM);`;
const veri=L.map(f=>`<script type="text/plain" id="d:${f}">${b64(f)}</script>`).join('\n');
// ana.js en son, verilerden sonra çalışır
const son=S.pop();const govde=S.map(f=>kod(f)+(f==='motor/yaratik.js'?kod('tek dosya: resimler',resim):'')).join('');
h=h.replace(/\s*<\/body>\s*<\/html>\s*$/,()=>'\n'+kod('tek dosya: gömülü veriler',harita)+govde+kod(son).replace('<script>','<script type="text/plain" id="ana-kod">')+`<!-- ===== kütüphaneler: QR okuma ve çizme ===== -->\n`+kod('jsQR.js')+kod('qrcode.js')+`<!-- ===== resimler, sesler, yazılar ===== -->\n${veri}\n<style>${yazi(oku('yazi.css'))}</style>\n<script>{const e=document.createElement('script');e.textContent=document.getElementById('ana-kod').textContent;document.body.append(e)}</script>\n</body></html>\n`);
fs.writeFileSync(process.argv[2],h);console.log(process.argv[2],(h.length/1e6).toFixed(1)+' MB',L.length+' gömülü dosya');
