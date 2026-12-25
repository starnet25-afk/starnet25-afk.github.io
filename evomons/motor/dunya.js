// Kurmaca keşif dünyası (Evo Adası): bölgeler, kara ve engel denetimi, yürüme, sandıklar, keşfedilen bölgeler. Ekranı bilmez.
// Dünyanın verisi veri/bolgeler.json, üreten betik test/dunya-uret.js. Gerçek konumla ilgisi yoktur (o motor/saha.js).
(EM=>{const D=EM.dogma,W=()=>EM.veri.bolgeler;
const kar=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
// yumuşak gürültü, 0-1
const gur=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,s=u*u*(3-2*u),t=v*v*(3-2*v);return(kar(a,b)*(1-s)+kar(a+1,b)*s)*(1-t)+(kar(a,b+1)*(1-s)+kar(a+1,b+1)*s)*t};
// noktanın bölgesi: en yakın bölge merkezi, sınırlar dalgalı
function bolgeNo(x,y){const B=W(),a=x+(gur(x/170,y/170)-.5)*330+(gur(x/45+9,y/45)-.5)*60,b=y+(gur(x/170+40,y/170+7)-.5)*330+(gur(x/45,y/45+31)-.5)*60;let n=0,m=1e12;B.bolge.forEach((z,i)=>{const d=((a-z.x)**2+(b-z.y)**2)/(z.k||1);if(d<m){m=d;n=i}});return n}
const karada=(x,y)=>D.icinde(W().kiyi,x,y),engel=(x,y)=>!karada(x,y)||W().yasak.some(z=>D.icinde(z.p,x,y));
// K hedefe doğru ilerler; önü kapalıysa kenardan kayar. Dönen: 1 yürüyor, 0 vardı, -1 yol kapalı
function yuru(K,h,L){const dx=h.x-K.x,dy=h.y-K.y,u=Math.hypot(dx,dy);if(u<=L){if(engel(h.x,h.y))return-1;K.x=h.x;K.y=h.y;return 0}const a=Math.atan2(dy,dx);for(const s of[0,.4,-.4,.8,-.8,1.25,-1.25]){const x=K.x+Math.cos(a+s)*L,y=K.y+Math.sin(a+s)*L;if(!engel(x,y)&&!engel(K.x+Math.cos(a+s)*L*4,K.y+Math.sin(a+s)*L*4)){K.x=x;K.y=y;return 1}}return-1}
const varis=i=>({x:W().bolge[i].x,y:W().bolge[i].y+44});
// kayıttaki yer ve listeler; eski mahalle haritasından gelen oyuncu köyde başlar
function hazirla(S){const B=W(),K=S.kesif,L=a=>Array.isArray(a)?a:[];if(K.d!==B.dunya||!isFinite(K.x)||!isFinite(K.y)||engel(+K.x,+K.y)){Object.assign(K,varis(0));K.d=B.dunya}K.al=L(K.al);K.bol=[...new Set([0,...L(K.bol)])].filter(i=>Number.isInteger(i)&&B.bolge[i]);K.san=L(K.san).filter(Number.isInteger);return K}
// ilk kez girilen bölge bir kez ödül verir
function kesfet(S,i){const K=S.kesif;if(K.bol.includes(i))return null;K.bol.push(i);const o=W().kesifOdul;S.para+=o.para;S.elmas+=o.elmas;return o}
// sandıklar her dilimde yer değiştirir, herkeste aynıdır
function sandiklar(dl){const B=W(),r=EM.dogma.rast(dl*6151+13),L=[];for(let i=0;L.length<B.sandik.adet&&i<400;i++){const z=B.izinli[Math.floor(r()*B.izinli.length)],[a,,c]=z.p,x=a[0]+r()*(c[0]-a[0]),y=a[1]+r()*(c[1]-a[1]),q=r();if(L.some(o=>Math.hypot(o.x-x,o.y-y)<260))continue;let k=q;const o=B.sandik.odul.find(o=>(k-=o.w)<0)||B.sandik.odul[0];L.push({i:L.length,x,y,o})}return L}
function sandikAc(S,s){const K=S.kesif;if(K.san.includes(s.i))return null;K.san.push(s.i);const o=s.o;S.para+=o.para||0;S.elmas+=o.elmas||0;for(const k in o.ic||{})S.esya[k]=(S.esya[k]||0)+o.ic[k];return o}
EM.dunya={kar,gur,bolgeNo,karada,engel,yuru,varis,hazirla,kesfet,sandiklar,sandikAc}})(globalThis.EM=globalThis.EM||{});
