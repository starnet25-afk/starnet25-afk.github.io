// Sabit taraf denemesi: a hep solda, b hep sağda kalır. node test/taraf.js
const EM=require('../motor/yukle.js'),Q=EM.aksiyon,Y=EM.yaratik;let kotu=0,adim=0,enAz=1e9;const kim=new Set();
const bak=(s,not)=>{const{a,b}=s.f;adim++;if(b.st==='tasta')return;const d=b.x-a.x;enAz=Math.min(enAz,d);if(d<=(a.en+b.en)*.4||a.yon!==1||b.yon!==-1||a.x<s.sol-1||b.x>s.sag+1){kotu++;kim.add(`${not} ${a.ad}/${a.st} ${b.ad}/${b.st} ara ${d.toFixed(0)} yon ${a.yon},${b.yon} x ${a.x|0},${b.x|0}`)}};
let tz=7;const r=()=>(tz=(tz*16807)%2147483647)/2147483647;
const sac=()=>({...Q.bos(),x:r()<.3?0:r()<.5?-1:1,y:r()<.7?0:r()<.5?-1:1,vur:r()<.12?1:0,zip:r()<.05?1:0,kac:r()<.06?1:0,basili:r()<.1?.5:0,yet:r()<.05?Math.floor(r()*4):-1,fin:r()<.05?1:0,deg:r()<.004?Math.floor(r()*3):-1});
const N=15;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const s=Q.basla({takim:[Y.yeni(i,40),Y.yeni((i+4)%12,40),Y.yeni((i+7)%12,40)]},j===12||j===13?{takim:[Y.yeni(j,40)]}:{takim:[Y.yeni(j,40),Y.yeni((j+2)%12,40)]},{tohum:i*31+j+1,ar:9});if(i===12||i===13)continue;for(let n=0;n<60*40&&!s.bitti;n++){for(const k of'ab')if(n%300===0)s.f[k].of=100;Q.adim(s,{a:sac(),b:s.f.b.boss?Q.bos():sac()});s.ev.length=0;bak(s,i+'-'+j)}}
console.log(kotu?'✗':'✓','Taraflar hiç değişmez',`${adim} adım, en az ara ${enAz.toFixed(0)}`,[...kim].slice(0,8).join(' | '));process.exit(kotu?1:0);
