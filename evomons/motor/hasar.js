// Hasar hesabı (DamageCalculator): Güç × (Saldırı/Savunma) × Seviye × Tür × Kritik × Arena × Durum × rastgele
(EM=>{
const yetenek=(f,h)=>h==='v'?{...EM.veri.kurallar.vurus,ad:'Vuruş',tur:f.tur[0],kategori:'fiziksel',efekt:'pence',enerji:0,bekleme:0,bas:1}:h==='f'?{...EM.veri.kurallar.final,ad:EM.veri.karakterler[f.no].final,tur:f.tur[0],kategori:f.dg.saldiri>f.dg.ozelSaldiri?'fiziksel':'ozel',enerji:0,bekleme:0,efekt:'final',deler:1,final:1}:EM.veri.yetenekler[f.yt[+h[1]]];
const fizik=m=>m.kategori==='fiziksel';
// zayıf nokta ve durumla birlikte geçerli savunma
const savunma=(D,m)=>(fizik(m)?D.dg.savunma:D.dg.ozelSavunma)*EM.durum.carp(D,'savunma')*(D.acik?D.acik.savunma:1);
function kalkan(D,m,taraf){if(m.deler)return 1;let o=1;for(const k of[D.kal,taraf?.kal])if(k&&k.n>0&&(!k.kategori||k.kategori===(fizik(m)?'fiziksel':'ozel')))o=Math.min(o,k.oran);return o}
// x: {kritik, zar (0.95-1.05), zaman, arena, savun, taraf}
function hesapla(A,D,m,x={}){const H=EM.veri.kurallar.hasar,S=fizik(m)?A.dg.saldiri:A.dg.ozelSaldiri,V=Math.max(1,savunma(D,m)),tur=EM.tur.carpan(m.tur,D.tur);
let d=m.guc*H.k*EM.hes.pow(S/V,H.us)*EM.yaratik.buyume(A.sv)*tur*(x.kritik?H.kritikCarpan:1)*(x.arena!=null?EM.arena.guc(x.arena,m.tur):1)*(x.zar??1)*(x.zaman??1)*(A.boss?EM.veri.kurallar.boss.hasar:1)*(D.boss?EM.veri.kurallar.boss.alinan:1);
d*=EM.durum.carp(A,'hasar')*(A.guclu&&!m.bas?A.guclu:1)*(m.azCan&&A.hp/A.max<.4?m.azCan:1)*(m.karsi&&m.karsi.turler.some(t=>D.tur.includes(t))?m.karsi.oran:1);
d*=(x.savun&&!m.deler?H.savun:x.savun?.7:1)*kalkan(D,m,x.taraf);
return{d:Math.max(1,Math.round(d)),tur,kalkan:kalkan(D,m,x.taraf)<1}}
EM.hasar={yetenek,fizik,savunma,kalkan,hesapla}})(globalThis.EM=globalThis.EM||{});
