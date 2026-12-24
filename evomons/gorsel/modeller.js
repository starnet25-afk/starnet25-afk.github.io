// 3B modeli olan yaratıklar. Burada adı olmayan yaratık 2B çizilir; yeni model eklemek için bir satır yeter (bkz. BENIOKU, "2.5D").
// glb: iskeletli model, hareket adları komut.js'teki adlarla aynı olmalı. boy: modelin baş üstü yüksekliği (tacı saymadan). aci: oyuncuya dönüklük (90 tam yandan)
// parca[evrim]: o evrimde görünen ağların ad önekleri. yuz: 2x2 ifade resmi (normal, vuruş, canı yandı, göz kapalı) ve hangi ağa takılacağı. ad: modeldeki hareket adı farklıysa eşlemesi
(EM=>{EM.gorsel=EM.gorsel||{};EM.gorsel.MODEL={
baro:{glb:'gorsel/baro.glb',boy:1.97,aci:50,parca:[['ortak','e0'],['ortak','e12'],['ortak','e12','e2']],yuz:{resim:'gorsel/baro-yuz.webp',ag:'yuz'},pelerin:['pelerin1','pelerin2','pelerin3'],govde:'gogus',adim:{Walk:96,Run:176}}
}})(globalThis.EM=globalThis.EM||{});
