// Sürüm dosyası: node test/surum.js <klasör>   Klasördeki oyun dosyalarının özetini version.json'a yazar; uygulama yalnız değişenleri indirir.
// Yeni sürümde surum.json içindeki v bir artar. native yalnız android/ değişince artar, o zaman yeni APK gerekir.
const fs=require('fs'),P=require('path'),K=require('crypto'),k=process.argv[2],S=JSON.parse(fs.readFileSync(__dirname+'/../surum.json','utf8')),files={};
const gez=d=>{for(const f of fs.readdirSync(P.join(k,d)).sort()){const y=d?d+'/'+f:f,t=P.join(k,y);if(fs.statSync(t).isDirectory()){if(['ekran','motor','aksiyon','karakter','karakter/ses','arena','gorsel','saha'].includes(y))gez(y)}else if(y==='index.html'||/\.(js|css|woff2|webp|mp3|glb)$/.test(y)){const b=fs.readFileSync(t);files[y]=[K.createHash('sha256').update(b).digest('hex'),b.length]}}};gez('');
fs.writeFileSync(P.join(k,'version.json'),JSON.stringify({...S,files}));console.log('sürüm',S.vn,Object.keys(files).length,'dosya');
