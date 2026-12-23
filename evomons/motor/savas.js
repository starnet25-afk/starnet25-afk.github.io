// Savaşçı kaydı: bir yaratığın savaşa giren hali. Gerçek zamanlı kurallar aksiyon/ klasöründe.
// 3.1'deki sıra tabanlı motor arsiv/3.1-sira-tabanli/ içinde duruyor.
(EM=>{const savasci=y=>{const t=EM.yaratik.tur(y),dg=EM.yaratik.degerler(y);return{y:{...y},no:y.no,id:y.id,ad:EM.yaratik.ad(y),sv:y.sv,evrim:y.evrim,tur:t.tur,boss:t.boss||0,yt:t.yetenekler,dg,hp:dg.can,max:dg.can,d:{},guclu:0,acik:null,girdi:0}};
EM.savas={savasci}})(globalThis.EM=globalThis.EM||{});
