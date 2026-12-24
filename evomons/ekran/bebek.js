// Baro Başkan'ın sesi (kullanıcı kararı, 4.7): vuruşlar öbür yaratıklarınki gibi kodla çalar, kendi sesi aslan kükremesidir.
// Söz yalnız finali rakibe değince gelir: "Başkan geldi!". Eski bebek sesleri karakter-kaynak/baro-sesler/ içinde durur.
(EM=>{const YOL=a=>`karakter/ses/baro-${a}.mp3`,SOZ='Başkan geldi!',GECER=4;let bekleyen={};
const kodAslan=A=>{A.hisir(700,160,1.1,.9,0,'bandpass');A.ton(105,48,1.1,.6,'sawtooth');A.ton(140,62,.9,.35,'square',.05)};
// Dosyayı bir kez indirir, çözülmüş sesi saklar
function getir(A,a){const T=A.tampon,u=YOL(a);return T[u]=T[u]||fetch(EM.dosya?EM.dosya(u):u).then(r=>{if(!r.ok&&r.status)throw Error(u);return r.arrayBuffer()}).then(b=>A.x.decodeAudioData(b)).catch(e=>{delete T[u];throw e})}
function cal(a,guc,yedek){const A=EM.ses.araclar();if(!A)return;getir(A,a).then(b=>{const n=A.x.createBufferSource(),g=A.x.createGain();n.buffer=b;g.gain.value=guc;n.connect(g);g.connect(A.ana);n.start()}).catch(()=>yedek?.(A))}
const kar=()=>cal('aslan',1.1,kodAslan),bebekMi=f=>f&&EM.yaratik.tur(f.y).bebek;
// yaz(savaşçı, söz): sözü başının üstünde gösterir. s.t: savaşın süresi
function olay(s,e,yaz){if(e.tip==='final'&&bebekMi(s.f[e.k])){bekleyen={[e.k]:s.t};const A=EM.ses.araclar();if(A)getir(A,'yet0').catch(()=>{})}
else if(e.tip==='isabet'&&e.final&&bekleyen[e.k]!=null){const gec=s.t-bekleyen[e.k],f=s.f[e.k];delete bekleyen[e.k];if(gec>=0&&gec<GECER&&bebekMi(f)){cal('yet0',1.7);yaz(f,SOZ)}}}
EM.bebek={olay,kar,SOZ}})(globalThis.EM=globalThis.EM||{});
