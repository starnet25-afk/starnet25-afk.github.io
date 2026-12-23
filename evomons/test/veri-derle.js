// veri/*.json dosyalarından tarayıcının okuduğu veri.js'i üretir: node test/veri-derle.js
const fs=require('fs'),p=require('path'),K=p.join(__dirname,'..');
const o={};for(const f of fs.readdirSync(p.join(K,'veri')).filter(f=>f.endsWith('.json')).sort())o[f.slice(0,-5)]=JSON.parse(fs.readFileSync(p.join(K,'veri',f)));
const t='// Üretilen dosya, elle düzenleme. Kaynak: veri/*.json, derleme: node test/veri-derle.js\n(globalThis.EM=globalThis.EM||{}).veri='+JSON.stringify(o)+';\n';
if(process.argv[2]==='--bak')process.exit(fs.readFileSync(p.join(K,'veri.js'),'utf8')===t?0:1);fs.writeFileSync(p.join(K,'veri.js'),t);
