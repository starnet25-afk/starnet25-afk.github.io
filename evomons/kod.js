// QR kart kodları. KART4: yaratık (tür, seviye, evrim, kimlik, ad). Eski KART3 ve KART- kodları da okunur.
(EM=>{const HR='0123456789abcdefghijklmnopqrstuvwxyz',B32='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567',Y=EM.yaratik;
const b64=t=>btoa(String.fromCharCode(...new TextEncoder().encode(t))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const cozB=t=>new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0)));
function code(y){let b='';const w=(v,n)=>b+=v.toString(2).padStart(n,'0');w(y.no,6);w(y.sv,7);w(y.evrim,2);for(let i=0;i<7;i++)w(y.uid[i]?HR.indexOf(y.uid[i]):36,6);if(y.ad)for(const x of new TextEncoder().encode(y.ad))w(x,8);while(b.length%5)b+='0';return'KART4.'+b.match(/.{5}/g).map(x=>B32[parseInt(x,2)]).join('')}
const okuyucu=m=>{const b=[...m].map(x=>B32.indexOf(x).toString(2).padStart(5,'0')).join('');let p=0;return{r:n=>{const v=parseInt(b.slice(p,p+n),2);p+=n;return v},kalan:()=>b.length-p}};
const int=(v,lo,hi)=>{if(!Number.isInteger(v)||v<lo||v>hi)throw Error('kod');return v},adTemiz=s=>String(s).replace(/[\u0000-\u001f]/g,'').trim().slice(0,14);
function decode(s){let m=s.match(/KART4\.([A-Z2-7]{12,60})/);
if(m){const o=okuyucu(m[1]),no=int(o.r(6),0,EM.veri.karakterler.length-1),sv=int(o.r(7),1,100),t=EM.veri.karakterler[no],evrim=int(o.r(2),0,t.evrimler.length-1);if(!t.boss&&evrim>Y.uygunEvrim(no,sv)&&sv<5)throw Error('kod');let u='';for(let i=0;i<7;i++)u+=HR[o.r(6)]||'';if(!u)throw Error('kod');const by=[];while(o.kalan()>=8)by.push(o.r(8));const ad=adTemiz(new TextDecoder().decode(new Uint8Array(by)));return{id:'k'+u,uid:u,no,sv,xp:0,evrim,z:0,fr:true,...(ad?{ad}:{})}}
let a;m=s.match(/KART3\.([A-Z2-7]{18,80})/);
if(m){const{r,kalan}=okuyucu(m[1]);const is=r(3),mz=r(2),st=[0,0,0,0].map(()=>r(3)+1),yz=[3,3,3,2,2].map(r),ek=[0,0,0,0].map(()=>r(4));let u='';for(let i=0;i<7;i++)u+=HR[r(6)]||'';const by=[];while(kalan()>=8)by.push(r(8));a=[new TextDecoder().decode(new Uint8Array(by)),is,mz,st,yz,ek,u]}
else{m=s.match(/KART-([\w-]+)/);if(!m)throw Error('kod');a=JSON.parse(cozB(m[1]))}
const u=/^[a-z0-9]{1,12}$/.test(a[6])?a[6].slice(0,7):Y.uid(),y=EM.kayit.kartCevir({id:'k'+u,uid:u,ad:adTemiz(a[0]),yz:[int(a[4][0],0,4),int(a[4][1],0,6)],ek:[0,1,2,3].map(i=>int(a[5]?.[i]??0,0,15)),fr:true});return y}
EM.kod={b64,cozB,code,decode}})(globalThis.EM=globalThis.EM||{});
if(typeof module!=='undefined')module.exports=globalThis.EM.kod;
