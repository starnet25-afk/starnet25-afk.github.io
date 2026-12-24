// Farklı tarayıcılarda son hanesi değişebilen işlemler yuvarlanır: internetten maçta iki telefon aynı savaşı hesaplar.
(EM=>{EM.hes={};for(const a of['pow','sin','cos','atan2'])EM.hes[a]=(x,y)=>Math.fround(Math[a](x,y))})(globalThis.EM=globalThis.EM||{});
// Tür tablosu (TypeEffectivenessManager). Tablo veri/turler.json'da; yeni tür eklemek için yalnızca o dosya değişir.
(EM=>{const H=()=>EM.veri.kurallar.hasar;
function carpan(saldiran,hedefler){const s=EM.veri.turler[saldiran],h=H();if(!s)return 1;let m=1;for(const t of hedefler)m*=s.guclu.includes(t)?h.avantaj:s.direncli.includes(t)?h.dezavantaj:1;return m===1?1:Math.max(h.enAz,Math.min(h.enCok,m))}
const zayif=turler=>Object.keys(EM.veri.turler).filter(t=>carpan(t,turler)>1),direnc=turler=>Object.keys(EM.veri.turler).filter(t=>carpan(t,turler)<1);
const guclu=turler=>[...new Set(turler.flatMap(t=>EM.veri.turler[t].guclu))];
EM.tur={carpan,zayif,direnc,guclu}})(globalThis.EM=globalThis.EM||{});
