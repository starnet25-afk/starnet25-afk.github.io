// Sesler. Vuruş, düğme ve para sesleri kodla üretilir; karakter sesi dosyadan çalar (veri/karakterler.json: ses). Her türün kendi fırlatma ve çarpma sesi var.
(EM=>{EM.ses=(()=>{let x=null,ana=null,acik=true;const tampon={};try{acik=localStorage.getItem('kapisma-ses')!=='0'}catch(e){}
function hazir(){if(!acik)return null;if(!x){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;x=new A();ana=x.createDynamicsCompressor();const g=x.createGain();g.gain.value=.55;ana.connect(g);g.connect(x.destination)}if(x.state!=='running')x.resume()?.catch?.(()=>{});return x}
const zarf=(v,t,s)=>{const g=x.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+s);g.connect(ana);return g};
function ton(f1,f2,s,v=.4,tip='sine',b=0){const t=x.currentTime+b,o=x.createOscillator();o.type=tip;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+s);o.connect(zarf(v,t,s));o.start(t);o.stop(t+s+.02)}
let gur=null;function hisir(f1,f2,s,v=.4,b=0,tip='lowpass'){if(!gur){gur=x.createBuffer(1,x.sampleRate,x.sampleRate);const d=gur.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
const t=x.currentTime+b,n=x.createBufferSource(),q=x.createBiquadFilter();n.buffer=gur;q.type=tip;q.frequency.setValueAtTime(f1,t);q.frequency.exponentialRampToValueAtTime(f2,t+s);n.connect(q);q.connect(zarf(v,t,s));n.start(t,Math.random()*.4,s+.05)}
const S={dugme(){ton(620,880,.06,.16,'triangle')},vur(){hisir(2600,260,.13,.8);ton(170,55,.16,.7)},kritik(){S.vur();hisir(6000,900,.2,.45,.02,'highpass');ton(320,70,.24,.6,'square',.03)},
ozel(){ton(180,900,.28,.22,'sawtooth');hisir(500,4200,.3,.4,0,'bandpass');hisir(3200,150,.4,.9,.3);ton(130,38,.45,.8,'sine',.3)},savun(){ton(880,660,.18,.25,'triangle');ton(1320,990,.24,.14,'sine',.02);hisir(4000,1500,.07,.3,0,'highpass')},
iyi(){[523,659,784].forEach((f,i)=>ton(f,f*1.01,.28,.2,'sine',i*.08))},para(){ton(988,988,.09,.18,'square');ton(1319,1319,.28,.18,'square',.08)},
kazan(){[523,659,784,1047].forEach((f,i)=>ton(f,f,i===3?.6:.18,.25,'triangle',i*.13));ton(262,262,.7,.2,'sine',.39)},kaybet(){[392,349,294].forEach((f,i)=>ton(f,f*.97,i===2?.6:.24,.25,'triangle',i*.2))},
evrim(){ton(220,1760,.9,.2,'sawtooth');hisir(400,7000,.9,.3,0,'bandpass');[1047,1319,1568,2093].forEach((f,i)=>ton(f,f,.5,.18,'sine',.9+i*.07))},bul(){ton(660,990,.12,.25,'triangle');ton(990,1320,.2,.25,'triangle',.14)}};
Object.assign(S,{kac(){hisir(900,3600,.2,.35,0,'bandpass')},gir(){ton(160,520,.22,.25,'triangle');hisir(400,2400,.22,.3,0,'bandpass')},guc(){ton(200,820,.4,.2,'sawtooth');ton(300,1230,.4,.12,'square',.04)},kotu(){ton(520,180,.32,.22,'square')},kirik(){hisir(7000,1200,.22,.6,0,'highpass');[1900,2500,1500].forEach((f,i)=>ton(f,f*.6,.14,.16,'triangle',i*.05))},
bayil(){ton(420,70,.7,.35,'triangle');hisir(900,90,.5,.5,.35)},uyari(){for(let i=0;i<3;i++){ton(440,430,.16,.22,'square',i*.24);ton(466,455,.16,.18,'square',i*.24)}ton(50,44,1,.8,'sine')},firlat(){hisir(500,3000,.3,.35,0,'bandpass');ton(300,900,.3,.14,'sine')},salla(){ton(240,200,.09,.3,'triangle');ton(200,240,.09,.3,'triangle',.22)}});
// tür sesleri: f fırlatma (T saniye sürer), c çarpma (g: 0-1 sertlik)
const TS={
Ateş:{f:T=>{hisir(300,1500,T,.45,0,'lowpass');hisir(1800,700,T,.14,0,'bandpass')},c:g=>{hisir(1500,120,.35+g*.3,.8);ton(110,40,.35,.7)}},
Su:{f:T=>{hisir(400,1700,T,.35,0,'bandpass');for(let i=0;i<4;i++)ton(400+i*90,900+i*120,.08,.12,'sine',T*i/4)},c:g=>{hisir(3200,350,.4+g*.2,.7);ton(320,90,.25,.4)}},
Bitki:{f:T=>{for(let i=0;i<5;i++)hisir(2600,4200,.09,.25,T*i/5,'highpass')},c:g=>{hisir(2400,500,.18,.6,0,'bandpass');ton(220,90,.2,.5,'triangle')}},
Elektrik:{f:T=>{for(let i=0;i<7;i++)ton(1400+Math.random()*1800,500,.05,.13,'sawtooth',T*i/7);ton(90,130,T,.15,'sawtooth')},c:g=>{hisir(9000,1500,.16,.8,0,'highpass');for(let i=0;i<5;i++)ton(2600-i*320,240,.06,.2,'square',i*.03);hisir(400,60,.5+g*.4,.8,.04)}},
Buz:{f:T=>{hisir(5200,8500,T,.12,0,'highpass');[1568,1976,2349].forEach((f,i)=>ton(f,f*1.05,T*.6,.09,'sine',i*T/4))},c:g=>{hisir(8000,2400,.2,.6,0,'highpass');[2600,3300,2100,2900].forEach((f,i)=>ton(f,f*.8,.12,.15,'triangle',i*.035));ton(190,70,.18,.5)}},
Kaya:{f:T=>{hisir(120,320,T,.7);ton(48,62,T,.5,'triangle')},c:g=>{hisir(700,70,.4+g*.3,1);ton(95,32,.45,.9);hisir(1800,300,.12,.5,.08)}},
Rüzgâr:{f:T=>{hisir(500,2600,T*.6,.4,0,'bandpass');hisir(2400,700,T*.5,.35,T*.5,'bandpass')},c:g=>{hisir(4200,600,.22,.6,0,'bandpass');ton(260,110,.16,.4,'triangle')}},
Psişik:{f:T=>{ton(330,660,T,.16,'sine');ton(334,674,T,.16,'sine');ton(990,495,T,.07,'triangle')},c:g=>{ton(880,110,.4,.35,'sine');ton(1320,165,.4,.2,'triangle',.02);hisir(1600,300,.2,.35)}},
Karanlık:{f:T=>{ton(150,52,T,.4,'sawtooth');hisir(260,520,T,.35,0,'bandpass')},c:g=>{ton(210,28,.55,.8,'triangle');ton(233,31,.55,.4,'sawtooth');hisir(900,80,.4,.6)}},
Işık:{f:T=>{ton(520,1560,T,.13,'sine');ton(780,2340,T,.1,'triangle')},c:g=>{[1047,1568,2093].forEach((f,i)=>ton(f,f*.98,.35,.16,'sine',i*.02));hisir(7000,2500,.2,.45,0,'highpass');ton(180,60,.2,.5)}}};
Object.assign(TS,{İnsan:TS.Işık,Toprak:TS.Kaya,Uçan:TS.Rüzgâr,Peri:TS.Işık,Hayalet:TS.Karanlık,Ejderha:{f:TS.Ateş.f,c:g=>{TS.Karanlık.c(g);TS.Ateş.c(g)}},Dövüş:{f:TS.Rüzgâr.f,c:()=>S.vur()}});
const firlat=(t,T)=>{if(hazir())(TS[t]||TS.Ateş).f(T)},carp=(t,g,kr)=>{if(!hazir())return;(TS[t]||TS.Ateş).c(g);if(g>.15)ton(120,38,.2+g*.2,.5+g*.4);if(kr)hisir(6000,900,.2,.45,.02,'highpass')};
async function kar(y){if(!hazir())return;const u=EM.yaratik.tur(y).ses;if(!u){EM.bebek?.kar(y);return}try{tampon[u]=tampon[u]||fetch(u).then(r=>r.arrayBuffer()).then(b=>x.decodeAudioData(b));const b=await tampon[u],n=x.createBufferSource();n.buffer=b;n.playbackRate.value=[1.35,1.15,1][y.evrim]||1;n.connect(ana);n.start()}catch(e){delete tampon[u]}}
document.addEventListener('click',e=>{if(e.target.closest('button:not(.cd-b)'))cal('dugme')},true);
// iPhone ses kilidini yalnız parmak kalkınca, tık ya da tuşla açar; araya giren arama sonrası da burası düzeltir
for(const t of['touchend','pointerup','keydown'])document.addEventListener(t,()=>{if(!x||x.state!=='running')hazir()},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)x?.suspend();else if(acik)x?.resume()?.catch?.(()=>{})});
function cal(a){if(hazir())S[a]?.()}
// EM.bebek için: kodla ses ya da dosya
const araclar=()=>hazir()&&{x,ana,zarf,hisir,ton,tampon};
return{cal,kar,araclar,firlat,carp,get acik(){return acik},degis(){acik=!acik;try{localStorage.setItem('kapisma-ses',acik?'1':'0')}catch(e){}if(acik)cal('dugme');else x?.suspend();return acik}}})();})(globalThis.EM=globalThis.EM||{});
