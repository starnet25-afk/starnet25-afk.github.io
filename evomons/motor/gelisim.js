// Geliştirme: altı değer, yetenek seviyeleri ve her yaratığın kendi gelişim ağacı. Sayılar veri/gelisim.json, ağaçlar veri/agac.json.
// Yaratık kaydına eklenenler (yoksa 0 sayılır, eski kayıt bozulmaz): gel {can: 0-10, ...}, yts [0-4 ek seviye ×4], agac ['yol:düğüm'], gec [{t, m}] geçmiş
(EM=>{const V=()=>EM.veri,G=()=>V().gelisim,Y=EM.yaratik,AD={can:'Can',saldiri:'Fiziksel saldırı',savunma:'Savunma',ozelSaldiri:'Özel saldırı',ozelSavunma:'Özel savunma',hiz:'Hız'};
const sev=(y,k)=>y.gel?.[k]||0,ysev=(y,i)=>y.yts?.[i]||0,carp=(y,k)=>1+sev(y,k)*G().deger.artis,bos=y=>Y.tur(y).boss?1:0;
const mal=(K,n)=>({para:Math.round((K.para+K.paraAdim*n)/5)*5,toz:Math.round(K.toz+K.tozAdim*n)});
// seviye sınırı: yaratık büyümeden geliştirme sonuna kadar gidemez
const sinir=y=>Math.min(G().deger.enCok,Math.floor(y.sv/G().deger.seviyeAdim)+1),ySinir=y=>Math.min(G().yetenek.enCok-1,Math.floor(y.sv/G().yetenek.seviyeAdim)+1);
const parasi=(S,m)=>S.para>=m.para&&(S.esya.toz||0)>=m.toz,ode=(S,m)=>{S.para-=m.para;S.esya.toz-=m.toz};
const yaz=(y,m)=>{y.gec=[...(y.gec||[]),{t:Date.now(),m}].slice(-40)};
// neden: null ise yapılabilir
function deger(S,y,k){const n=sev(y,k),K=G().deger,m=mal(K,n),neden=y.fr?'Arkadaş kartı':n>=K.enCok?'En üst':n>=sinir(y)?`Seviye ${n*K.seviyeAdim} gerekli`:!parasi(S,m)?'Kaynak yetmiyor':null,d=Y.degerler(y)[k],z={...y,gel:{...y.gel,[k]:n+1}};return{ad:AD[k],n,enCok:K.enCok,mal:m,neden,simdi:d,yeni:n>=K.enCok?d:Y.degerler(z)[k]}}
function degerArtir(S,y,k){const b=deger(S,y,k);if(b.neden||!AD[k])return null;ode(S,b.mal);y.gel={...y.gel,[k]:b.n+1};yaz(y,`${b.ad} ${b.simdi} → ${b.yeni}`);return b}
function yetenek(S,y,i){const n=ysev(y,i),K=G().yetenek,m=mal(K,n),t=V().yetenekler[Y.tur(y).yetenekler[i]],sn=EM.aksiyon?.YET[Y.tur(y).yetenekler[i]]?.sn||0,g=a=>Math.round((t.guc||0)*(1+a*K.artis)),b=a=>+(sn*(1-a*K.bekleme)).toFixed(1);
return{ad:t.ad,tur:t.tur,n:n+1,enCok:K.enCok,mal:m,neden:y.fr?'Arkadaş kartı':n>=K.enCok-1?'En üst':n>=ySinir(y)?`Seviye ${n*K.seviyeAdim} gerekli`:!parasi(S,m)?'Kaynak yetmiyor':null,guc:[g(n),g(Math.min(K.enCok-1,n+1))],sn:[b(n),b(Math.min(K.enCok-1,n+1))]}}
function yetenekArtir(S,y,i){const b=yetenek(S,y,i);if(b.neden)return null;ode(S,b.mal);y.yts=[0,1,2,3].map(j=>ysev(y,j)+(j===i?1:0));yaz(y,`${b.ad} ${b.n+1}. seviye`);return b}
// --- ağaç ---
const agac=y=>V().agac[Y.tur(y).id]||null,puan=y=>Math.min(G().agac.enCok,Math.floor(y.sv/G().agac.seviyeAdim)),kalan=y=>puan(y)-(y.agac||[]).length,var_=(y,a,b)=>(y.agac||[]).includes(a+':'+b);
function dugum(S,y,a,b){const D=agac(y)?.[a]?.d[b];if(!D)return null;const m={para:G().agac.para*(b+1),toz:G().agac.toz*(b+1)};return{...D,mal:m,alindi:var_(y,a,b),neden:var_(y,a,b)?'Alındı':y.fr?'Arkadaş kartı':b&&!var_(y,a,b-1)?'Önce üsttekini al':kalan(y)<1?((y.agac||[]).length>=G().agac.enCok?'Puanın bitti':`Seviye ${((y.agac||[]).length+1)*G().agac.seviyeAdim} gerekli`):!parasi(S,m)?'Kaynak yetmiyor':null}}
function dugumAl(S,y,a,b){const d=dugum(S,y,a,b);if(!d||d.neden)return null;ode(S,d.mal);y.agac=[...(y.agac||[]),a+':'+b];yaz(y,`${agac(y)[a].ad}: ${d.ad}`);return d}
function sifirla(S,y){const p=G().agac.sifirla;if(!(y.agac||[]).length||S.para<p)return false;S.para-=p;S.esya.toz=(S.esya.toz||0)+y.agac.reduce((t,k)=>t+G().agac.toz*(+k.split(':')[1]+1),0);y.agac=[];yaz(y,'Gelişim ağacı sıfırlandı');return true}
// savaşta geçerli etkiler, tek nesnede toplanır
function etkiler(y){const e={guc:[1,1,1,1],bekleme:[1,1,1,1],kombo:1,hava:1,kritik:0,kan:0,zirh:1,ofke:1,hiz:1,kac:1,zip:0,dolum:1,karsi:0,yen:0,iz:null,etki:null},K=G().yetenek;for(let i=0;i<4;i++){e.guc[i]*=1+ysev(y,i)*K.artis;e.bekleme[i]*=1-ysev(y,i)*K.bekleme}
const A=agac(y);for(const k of y.agac||[]){const[a,b]=k.split(':'),x=A?.[a]?.d[b]?.et;if(!x)continue;if(x.guc)e.guc[x.guc[0]]*=1+x.guc[1]/100;if(x.bekleme)e.bekleme[x.bekleme[0]]*=1-x.bekleme[1]/100;for(const s of['kombo','hava','ofke','hiz','kac','dolum'])if(x[s])e[s]*=1+x[s]/100;if(x.kritik)e.kritik+=x.kritik/100;if(x.kan)e.kan+=x.kan/100;if(x.zirh)e.zirh*=1-x.zirh/100;if(x.zip)e.zip+=x.zip;if(x.karsi)e.karsi=1;if(x.yen)e.yen+=x.yen/1000;if(x.iz)e.iz=x.iz;if(x.etki)e.etki=x.etki}return e}
EM.gelisim={AD,sev,ysev,carp,deger,degerArtir,yetenek,yetenekArtir,agac,puan,kalan,dugum,dugumAl,sifirla,etkiler,sinir,bos}})(globalThis.EM=globalThis.EM||{});
