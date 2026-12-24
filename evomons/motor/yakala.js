// Yakalama (CaptureManager)
(EM=>{const N=y=>EM.yaratik.tur(y).nadir;
function ihtimal(f,arac){const K=EM.veri.kurallar.yakala,tas=EM.veri.esyalar[arac];if(!tas)return 0;if(f.boss){if(!tas.bossYakala)return 0;return f.hp/f.max>.25?0:Math.min(.8,K.nadir.Boss+(1-f.hp/f.max/.25)*.6)}
if(!tas.yakala)return 0;// kahraman: ancak canı %25 altındayken ve düşük ihtimalle
if(EM.yaratik.tur(f).kahraman){const h=f.hp/f.max/.25;return h>1?0:Math.min(.3,(.04+.08*(1-h))*tas.yakala)}
const p=K.nadir[N(f)]*(1.35-1.15*f.hp/f.max)*tas.yakala*(Object.keys(f.d).length?K.durum:1);return Math.max(K.enAz,Math.min(K.enCok,p))}
// kamerada mühür tutmayınca kaçma ihtimali
const kacma=y=>.16+(1-EM.veri.kurallar.yakala.nadir[N(y)])*.35;
EM.yakala={ihtimal,kacma}})(globalThis.EM=globalThis.EM||{});
