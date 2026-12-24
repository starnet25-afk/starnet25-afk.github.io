// Baro Başkan'ın bebek sesleri: savaşta her hamlesine bir sesle karışır. Kural bilmez, savaş olaylarını dinler.
// Sesler karakter/ses/baro-*.mp3 dosyalarından gelir; dosya açılamazsa aynı ses kodla üretilir. Aynı ses art arda gelmez, sesler üst üste binmez.
(EM=>{const YOL=a=>`karakter/ses/baro-${a}.mp3`,DOSYA={'vur':['vur1','vur2','vur3','vur4'],'agir':['agir1','agir2'],'zip':['zip1','zip2'],'kac':['kac'],'uf':['uf1','uf2'],'yet0':['yet0'],'yet1':['yet1'],'yet2':['yet2'],'yet3':['yet3'],'giris':['giris'],'kazan':['kazan','kahkaha'],'bayil':['bayil']};
// u: ünlü sırası, f: perde (Hz), s: hece süresi, n: başındaki nefes
const KOD={vur:[{t:'Hıya!',h:[['i',430,520,.09,1],['a',560,400,.2]]},{t:'Da!',h:[['a',500,360,.2]]},{t:'Heyya!',h:[['e',460,540,.12,1],['a',580,420,.2]]},{t:'Bam!',h:[['a',420,300,.24]]}],
agir:[{t:'Haayt!',h:[['a',380,640,.3,1],['i',640,520,.1]]},{t:'Al sana!',h:[['a',440,500,.13],['a',500,430,.1],['a',560,380,.24]]}],
zip:[{t:'Hop!',h:[['o',420,680,.14,1]]},{t:'Hoppa!',h:[['o',440,560,.1,1],['a',600,520,.14]]}],
kac:[{t:'Hihi!',h:[['i',620,560,.08,1],['i',660,540,.1,1]]}],
uf:[{t:'Uf!',h:[['u',460,300,.16,1]]},{t:'Aa!',h:[['a',520,380,.16]]}],
yet0:[{t:'Başkan geldi!',h:[['a',440,470,.11],['a',470,440,.11],['e',520,540,.12],['i',560,420,.18]]}],yet1:[{t:'Agu!',h:[['a',420,460,.14],['u',500,380,.24]]}],yet2:[{t:'Büüüm!',h:[['u',620,260,.42]]}],yet3:[{t:'Hadi hadi!',h:[['a',440,500,.1],['i',560,520,.1],['a',470,530,.1],['i',600,480,.16]]}],
giris:[{t:'Ben geldim!',h:[['e',440,480,.11],['e',500,520,.11],['i',580,440,.2]]}],kazan:[{t:'Yaşasın!',h:[['a',460,540,.12],['a',580,600,.14],['i',680,560,.3],['i',620,560,.1,1],['i',660,560,.12,1]]},{t:'Hahaha!',h:[['a',560,480,.1,1],['a',620,500,.1,1],['a',660,520,.1,1],['a',620,460,.1,1],['a',560,400,.16,1]]}],bayil:[{t:'Uykum geldi',h:[['u',400,360,.2],['u',360,300,.22],['e',320,240,.35]]}]};
const ARA={vur:.5,agir:.35,zip:.7,kac:.6,uf:.9},SURE={agir:.6,yet0:1.5,yet1:.6,yet2:.8,yet3:1.1,giris:1.1,kazan:1.2,bayil:1.5},ONEM={kazan:3,giris:2,bayil:3,yet0:2,yet1:2,yet2:2,yet3:2,agir:1};
const FM={a:[1150,1950],e:[780,2900],i:[430,3400],o:[720,1350],u:[470,1100]};let son={},bitis=0,onem=0;
// tek hece: testere dişi ses iki süzgeçten geçer, ünlüyü süzgeçlerin yeri belirler
function hece(A,[u,f1,f2,s,n],t){const{x,ana}=A,o=x.createOscillator(),v=x.createOscillator(),vg=x.createGain(),g=x.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f1,t);o.frequency.linearRampToValueAtTime(f2,t+s);v.frequency.value=7;vg.gain.value=12;v.connect(vg);vg.connect(o.frequency);
g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+.02);g.gain.setValueAtTime(1,t+s*.6);g.gain.linearRampToValueAtTime(.0001,t+s);FM[u].forEach((F,i)=>{const q=x.createBiquadFilter(),k=x.createGain();q.type='bandpass';q.frequency.value=F;q.Q.value=5;k.gain.value=i?.9:1.5;o.connect(q);q.connect(k);k.connect(g)});g.connect(ana);o.start(t);v.start(t);o.stop(t+s+.02);v.stop(t+s+.02);if(n)A.hisir(2600,1400,.07,.16,Math.max(0,t-x.currentTime-.03),'bandpass')}
const aslan=A=>{A.hisir(700,160,1.1,.9,0,'bandpass');A.ton(105,48,1.1,.6,'sawtooth');A.ton(140,62,.9,.35,'square',.05)};
// Final: aslan kükrer, ardından kullanıcının verdiği orijinal kayıt (baro-orijinal.mp3) olduğu gibi çalar
// Dosyayı bir kez indirir, çözülmüş sesi saklar
function getir(A,a){const T=A.tampon,u=YOL(a);return T[u]=T[u]||fetch(EM.dosya?EM.dosya(u):u).then(r=>{if(!r.ok&&r.status)throw Error(u);return r.arrayBuffer()}).then(b=>A.x.decodeAudioData(b)).catch(e=>{delete T[u];throw e})}
function cal(A,a,yedek){getir(A,a).then(b=>{const n=A.x.createBufferSource(),g=A.x.createGain();n.buffer=b;g.gain.value=1.5;n.connect(g);g.connect(A.ana);n.start()}).catch(yedek)}
let hazir=0;const hazirla=A=>{if(hazir)return;hazir=1;for(const a of[...Object.values(DOSYA).flat(),'aslan','orijinal'])getir(A,a).catch(()=>{})};
// tur: KOD'daki ad. Çalınca ekranda yazacak sözü döndürür, çalmazsa null
function de(tur){const simdi=performance.now()/1000,o=ONEM[tur]||0,L=KOD[tur];if(!L||simdi<(son[tur]?.z??-9)+(ARA[tur]||0)||simdi<bitis&&o<=onem)return null;let i=Math.floor(Math.random()*L.length);if(L.length>1&&i===son[tur]?.i)i=(i+1)%L.length;son[tur]={z:simdi,i};onem=o;
const c=L[i],s=c.h.reduce((t,h)=>t+h[3]+.03,0),A=EM.ses.araclar();bitis=simdi+Math.max(s,SURE[tur]||.45);if(A)cal(A,DOSYA[tur][i],()=>{let q=A.x.currentTime+.01;for(const h of c.h){hece(A,h,q);q+=h[3]+.03}});return c.t}
const bebekMi=f=>f&&EM.yaratik.tur(f.y).bebek;
// yaz(savaşçı, söz): sözü başının üstünde gösterir
function olay(s,e,yaz){if(!['savur','zip','kac','yetenek','final','isabet','degis','bitti','bayildi'].includes(e.tip))return;{const A=EM.ses.araclar();if(A&&['a','b'].some(k=>bebekMi(s.f[k])))hazirla(A)}const f=s.f[e.tip==='isabet'?e.to:e.k];if(!bebekMi(f))return;
let t=null;if(e.tip==='savur')t=f.st==='yet'?null:de(e.h.agir?'agir':'vur');else if(e.tip==='isabet')t=f.hp>0&&(e.agir||Math.random()<.35)?de('uf'):null;else if(e.tip==='yetenek')t=de('yet'+f.yt.indexOf(e.m));else if(e.tip==='final'){const A=EM.ses.araclar();if(A)cal(A,'aslan',()=>aslan(A));setTimeout(()=>{const A=EM.ses.araclar();if(A)cal(A,'orijinal',()=>{})},700);onem=3;bitis=performance.now()/1000+5}else t=de({zip:'zip',kac:'kac',degis:'giris',bitti:'kazan',bayildi:'bayil'}[e.tip]);
if(t)yaz(f,t)}
EM.bebek={olay,de,kar:()=>de('giris'),DOSYA,KOD}})(globalThis.EM=globalThis.EM||{});
