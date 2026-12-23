// Arena etkileri (ArenaManager). Etkiler veri/arenalar.json'da, hepsi küçük tutulur.
(EM=>{const A=i=>EM.veri.arenalar[i]||EM.veri.arenalar[0],ortak=(a,b)=>a.some(x=>b.includes(x));
const guc=(i,tur)=>A(i).guc[tur]||1,hiz=(i,turler)=>{const k=A(i).kaygan;return k&&!ortak(turler,k.haric)?k.hiz:1},isabet=(i,turler)=>{const k=A(i).isabet;return k&&!ortak(turler,k.haric)?k.oran:1},iyilesme=i=>A(i).iyilesme||1;
const sicaklik=(i,tur,f)=>{const k=A(i).sicaklik;return k&&tur%k.her===0&&!ortak(f.tur,k.haric)&&!f.boss?Math.max(1,Math.round(f.max*k.can)):0};
// karşılaşmaya uyan arena
function sec(no,sv){const t=EM.veri.karakterler[no],L=EM.veri.arenalar;if(t.boss)return L.findIndex(a=>a.boss);if(sv<8)return 0;for(const x of t.tur){let i=-1;L.forEach((a,n)=>{if(a.guc[x]>=1.08)i=n});if(i>0)return i}return L.findIndex(a=>a.id==='tapinak')}
EM.arena={A,guc,hiz,isabet,iyilesme,sicaklik,sec}})(globalThis.EM=globalThis.EM||{});
