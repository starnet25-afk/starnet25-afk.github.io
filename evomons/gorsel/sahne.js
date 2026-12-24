// Three.js katmanı: tek WebGL yüzeyi, ışık, gölge ve modeller. Savaş kuralı bilmez; istenen karakteri istenen duruşta çizer, savaş tuvali sonucu resim gibi alır.
(EM=>{EM.gorsel=EM.gorsel||{};const yol=u=>EM.dosya?EM.dosya(u):u,KUT={x:1.75,alt:-.42,ust:2.78};let U=null,S=null,kurulum=null;const modeller=new Map();
const betik=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=yol(u);e.onload=ok;e.onerror=()=>no(Error('3B kitaplığı açılamadı'));document.head.append(e)});
// WebGL 2 var mı, yazılımla taklit mi ediliyor (three r163'ten beri WebGL 1 yok)
const vr={};const varMi=()=>{const zor=!!EM.gorsel.zorla||EM.gorsel.mod?.()==='3b';if(vr[zor]===undefined)try{const c=document.createElement('canvas'),g=c.getContext('webgl2',{failIfMajorPerformanceCaveat:!zor});vr[zor]=!!g;g?.getExtension('WEBGL_lose_context')?.loseContext()}catch(e){vr[zor]=false}return vr[zor]};
function sahneKur(){const cv=document.createElement('canvas'),r=new U.WebGLRenderer({canvas:cv,alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'});r.setPixelRatio(1);r.setClearColor(0,0);r.shadowMap.enabled=true;r.shadowMap.type=U.PCFSoftShadowMap;
const ort=new U.Scene(),top_=(rk,y,x,z,b)=>{const m=new U.Mesh(new U.SphereGeometry(y,14,10),new U.MeshBasicMaterial({color:rk,side:b?U.BackSide:0}));m.position.set(x,b?0:y>3.5?-9:7,z);ort.add(m);return m};top_('#93a0ba',10,0,0,1);top_(new U.Color(6,5.6,5),3,3,4);top_('#54402e',4,0,0);
const pm=new U.PMREMGenerator(r),et=pm.fromScene(ort,.04).texture;pm.dispose();ort.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});
const sc=new U.Scene();sc.environment=et;sc.environmentIntensity=.95;sc.add(new U.HemisphereLight('#ffffff','#c9a890',1.1));
const gun=new U.DirectionalLight('#fff3dd',2.75);gun.position.set(1.6,4.6,3);gun.castShadow=true;gun.shadow.mapSize.set(512,512);Object.assign(gun.shadow.camera,{left:-1.9,right:1.9,top:2.4,bottom:-1.4,near:.5,far:11});gun.shadow.normalBias=.035;gun.shadow.radius=4;sc.add(gun);
const kenar=new U.DirectionalLight('#ffcf7a',1.7);kenar.position.set(-3,2.5,-3);sc.add(kenar);
const zemin=new U.Mesh(new U.PlaneGeometry(8,5),new U.ShadowMaterial({opacity:.42}));zemin.rotation.x=-Math.PI/2;zemin.receiveShadow=true;sc.add(zemin);
const kam=new U.OrthographicCamera(-KUT.x,KUT.x,KUT.ust,KUT.alt,.1,30);kam.position.set(0,.8,8);kam.rotation.x=-.1;kam.position.y=8*Math.tan(.1); // kamera ayağın bastığı noktaya bakar, hafifçe yukarıdan
S={cv,r,sc,gun,kenar,zemin,kam,w:0,h:0,dustu:false,dinle:new Set(),seviye:0};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();dus('ekran kartı bağlantısı koptu')});return S}
function dus(neden){const s=S;if(!s||s.dustu)return;s.dustu=true;s.neden=neden;S=null;modeller.clear();kurulum=null;for(const f of[...s.dinle])try{f(neden)}catch(e){console.error(e)}try{s.r.dispose()}catch(e){}}
// kitaplığı ve yüzeyi hazırlar; olmuyorsa hata verir, çağıran 2B'ye döner
const hazirla=()=>kurulum=kurulum||(async()=>{if(!varMi())throw Error('WebGL 2 yok');if(!globalThis.EM3)await betik('gorsel/three.js');U=globalThis.EM3;if(!U)throw Error('3B kitaplığı açılamadı');return sahneKur()})().catch(e=>{kurulum=null;throw e});
const resim=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error('Yüz resmi açılamadı'));i.src=yol(u)});
// model bir kez açılır; her savaşçı aynı ağları kullanan kendi iskeletini alır
function modelAc(ad){const M=EM.gorsel.MODEL[ad];if(!modeller.has(ad))modeller.set(ad,(async()=>{const[b,yz]=await Promise.all([fetch(yol(M.glb)).then(r=>{if(!r.ok&&r.status)throw Error('Model açılamadı');return r.arrayBuffer()}),M.yuz?resim(M.yuz.resim):null]),g=await new Promise((ok,no)=>new U.GLTFLoader().parse(b,'',ok,no));
const D=yz&&new U.Texture(yz);if(D){D.flipY=false;D.colorSpace=U.SRGBColorSpace;D.repeat.set(.5,.5);D.needsUpdate=true}
g.scene.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;const y=M.yuz&&o.name.includes(M.yuz.ag);o.castShadow=!y;o.receiveShadow=!y;if(y){o.material.map=D;o.material.vertexColors=false;o.material.transparent=true;o.material.depthWrite=false;o.renderOrder=2}o.material.userData.em=o.material.emissive?.getHex()||0});
return{M,sahne:g.scene,klip:g.animations,D}})().catch(e=>{modeller.delete(ad);throw e}));return modeller.get(ad)}
// bir savaşçının 3B bedeni
async function beden(ad,evrim){await hazirla();const m=await modelAc(ad),{M}=m,kok=U.clone(m.sahne),mix=new U.AnimationMixer(kok),H={},kemik={},ag=[];kok.traverse(o=>{if(o.isBone)kemik[o.name]=o;if(o.isMesh){ag.push(o);o.visible=(M.parca[Math.min(evrim,M.parca.length-1)]||[]).some(p=>o.name===p||o.name.startsWith(p+'_'))}});
for(const k of m.klip){const a=mix.clipAction(k);a.play();a.paused=true;a.enabled=false;H[k.name]=a}
const mal=[...new Set(ag.map(o=>o.material))],coz=a=>{let i=0;const ters=M.ad||{};while(!H[ters[a]||a]&&EM.gorsel.YEDEK[a]&&i++<6)a=EM.gorsel.YEDEK[a];return H[ters[a]||a]?ters[a]||a:null};
return{M,kok,mix,H,kemik,mal,D:m.D,coz,bosalt(){mix.stopAllAction();mix.uncacheRoot(kok);kok.traverse(o=>o.isSkinnedMesh&&o.skeleton.dispose())}}}
const BOYA={ana:null,beyaz:['#ffffff',.8],uyari:['#ff2a1c',.6]};
// bedeni px/birim ölçekte çizer; dönen kutu savaş tuvaline resim olarak basılır
function ciz(b,o){const s=S;if(!s)return null;const w=Math.ceil(Math.min(900,2*KUT.x*o.px)),h=Math.ceil(w*(KUT.ust-KUT.alt)/(2*KUT.x));if(s.w<w||s.h<h||s.w>w*1.7){s.w=Math.ceil(w*1.08);s.h=Math.ceil(h*1.08);s.r.setSize(s.w,s.h,false)}
const golge=o.golge!==false&&s.seviye<2;s.r.shadowMap.enabled=golge;s.gun.castShadow=golge;s.zemin.visible=golge&&o.z<.34;s.zemin.position.y=-(o.z||0);b.kok.rotation.y=o.don;b.kok.scale.set((o.don<0&&!o.duz?-1:1)*(o.sx||1),o.sy||1,o.sx||1);
const B=BOYA[o.boya];for(const m of b.mal){if(!m.emissive)continue;if(B){m.emissive.set(B[0]);m.emissiveIntensity=B[1]}else{m.emissive.setHex(m.userData.em);m.emissiveIntensity=1}}if(b.D)b.D.offset.set(o.yuz%2*.5,(o.yuz>>1)*.5);
s.sc.add(b.kok);s.r.setViewport(0,0,w,h);s.r.setScissor(0,0,w,h);s.r.setScissorTest(true);s.r.render(s.sc,s.kam);s.sc.remove(b.kok);if(s.r.getContext().isContextLost()){dus('ekran kartı bağlantısı koptu');return null}return{cv:s.cv,sx:0,sy:s.h-h,w,h}}
Object.defineProperties(EM.gorsel,Object.getOwnPropertyDescriptors({varMi,hazirla,beden,ciz,KUT,dus,get sahne(){return S},get U(){return U},seviye(n){if(S)S.seviye=n}}))})(globalThis.EM=globalThis.EM||{});
