// İnternetten maç: 5 haneli oda kodu ve davet linki (Son Siper'deki düzen). Önce telefonlar doğrudan bağlanır (PeerJS), olmazsa aynı aktarma sunucusu kullanılır.
// Savaşı iki telefon da kendisi hesaplar; yalnız düğme basışları gider gelir. İki taraf da aynı anda aynı girdiyi uygular, kimse önde olmaz.
(EM=>{const{esc}=EM.ui,Y=EM.yaratik,SITE='https://starnet25-afk.github.io/evomons/',PROTO=2,ON='evomons-v1-';
const Q=new URLSearchParams(location.search),yerel=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),WSU=yerel&&Q.get('ws')||'wss://dronavcisi.51bolge.workers.dev',PJ_KAPALI=yerel&&Q.get('pj')==='0';
class Em{constructor(){this.h={}}on(e,f){(this.h[e]=this.h[e]||[]).push(f);return this}emit(e,...a){(this.h[e]||[]).forEach(f=>{try{f(...a)}catch(x){console.error(x)}})}}
class WConn extends Em{constructor(p,id){super();this.p=p;this.id=id;this.open=false}send(m){this.p.yolla(this.id,m)}close(){this.p.birak(this.id)}}
// aktarma sunucusu; oda numarasının başındaki 9, Son Siper odalarıyla karışmasını önler
class WSPeer extends Em{constructor(kod,ev){super();this.c={};this.ev=ev;this.id=ev?'host':'c'+Math.random().toString(36).slice(2,10);let ok=false;const ws=this.ws=new WebSocket(`${WSU}/ws?room=9${kod}&role=${ev?'host':'client'}&id=${this.id}`);
ws.onmessage=e=>{let o;try{o=JSON.parse(e.data)}catch(x){return}
if(o.k==='open'){ok=true;if(ev)this.emit('open');else{const c=this.c.host=new WConn(this,'host');c.open=true;this.emit('baglandi',c)}}
else if(o.k==='err'){this.red=true;this.emit('error',{type:o.type})}
else if(o.k==='conn'){const c=this.c[o.id]=new WConn(this,o.id);c.open=true;this.emit('connection',c)}
else if(o.k==='d'){const c=ev?this.c[o.from]:this.c.host;c&&c.emit('data',o.m)}
else if(o.k==='gone'){const c=this.c[o.id];if(c){c.open=false;delete this.c[o.id];c.emit('close')}}};
ws.onclose=()=>{clearInterval(this.pi);if(this.bitik||this.red)return;if(!ok){this.emit('error',{type:'network'});return}for(const k in this.c){this.c[k].open=false;this.c[k].emit('close')}this.c={};this.emit('koptu')};
this.pi=setInterval(()=>ws.readyState===1&&ws.send('{"k":"ping"}'),20000)}
yolla(to,m){if(this.ws.readyState===1)this.ws.send(JSON.stringify(this.ev?{k:'d',to,m}:{k:'d',m}))}birak(id){if(this.ev){if(this.ws.readyState===1)this.ws.send(JSON.stringify({k:'kick',to:id}));delete this.c[id]}else this.destroy()}
destroy(){this.bitik=true;clearInterval(this.pi);try{this.ws.close()}catch(e){}}}
let pjs=null;const pjYukle=()=>pjs||(pjs=PJ_KAPALI?Promise.resolve(null):new Promise(ok=>{if(window.peerjs)return ok(window.peerjs.Peer);const s=document.createElement('script');s.src='peerjs.js';s.onload=()=>ok(window.peerjs?.Peer||null);s.onerror=()=>{pjs=null;ok(null)};document.head.append(s)}));
const pjAyar=()=>({debug:0,...(yerel&&Q.get('ph')?{host:'localhost',port:+Q.get('ph'),path:'/',secure:false}:{}),config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]}});
const hataYaz=e=>({'peer-unavailable':'Bu kodla açık oda yok. Kodu kontrol et.',network:'Sunucuya ulaşılamadı, internetini kontrol et.'})[e.type]||'Bağlantı kurulamadı, tekrar dene.';
// karşıdan gelen takım: yalnız geçerli sayılar alınır, iki telefonda da aynı sonucu verir
const say=(v,a,b)=>Math.max(a,Math.min(b,Math.floor(+v)||0)),MAC=3;
function temiz(L,k){if(!Array.isArray(L))return[];return L.filter(y=>y&&EM.veri.karakterler[y.no]&&!EM.veri.karakterler[y.no].boss).slice(0,MAC).map((y,i)=>{const no=say(y.no,0,99),z={id:k+i,uid:k+i,no,sv:say(y.sv,1,100),xp:0,z:0,evrim:0};z.evrim=Math.min(say(y.evrim,0,2),Y.sonEvrim(z));const ad=String(y.ad||'').trim().slice(0,14);if(ad)z.ad=ad;
if(y.gel&&typeof y.gel==='object'){z.gel={};for(const d of Y.DG)if(+y.gel[d])z.gel[d]=say(y.gel[d],0,EM.veri.gelisim.deger.enCok)}if(Array.isArray(y.yts))z.yts=[0,1,2,3].map(j=>say(y.yts[j],0,EM.veri.gelisim.yetenek.enCok-1));if(Array.isArray(y.agac))z.agac=[...new Set(y.agac.filter(a=>/^[0-2]:[0-2]$/.test(a)))].slice(0,EM.veri.gelisim.agac.enCok);return z})}
const esitle=L=>L.map(({gel,yts,agac,...y})=>({...y,sv:50,evrim:Y.sonEvrim(y)}));
// --- eş zamanlı savaş: girdiler GEC kare sonra iki telefonda birden uygulanır ---
const kisalt=g=>[Math.round(g.x*100),Math.round(g.y*100),(g.zip?1:0)|(g.vur?2:0)|(g.kac?4:0)|(g.fin?8:0),Math.min(300,Math.round(g.basili*100)),g.yet,g.deg],
ac_=l=>({x:say(l[0],-100,100)/100,y:say(l[1],-100,100)/100,zip:l[2]&1,vur:l[2]>>1&1,kac:l[2]>>2&1,fin:l[2]>>3&1,basili:say(l[3],0,300)/100,yet:say(l[4],-1,3),deg:say(l[5],-1,5),esya:null});
const ozet=s=>['a','b'].map(k=>{const f=s.f[k];return[Math.round(f.hp),Math.round(f.x),Math.round(f.z),f.st,s.T[k].i].join()}).join('|');
function esZaman(ben,GEC,yolla,koptu){const ote=ben==='a'?'b':'a',B=new Map(),O=new Map(),oz=new Map(),hoz=new Map();let n=0,al=0,cik=[],cikN=GEC,bek=0,farkli=0;const bos=[0,0,0,0,-1,-1];
const gonder=()=>{if(!cik.length)return;yolla({t:'i',n:cikN,l:cik});cikN+=cik.length;cik=[]},kars=k=>{if(oz.has(k)&&hoz.has(k)){if(oz.get(k)!==hoz.get(k)){farkli=1;koptu('Savaş iki telefonda farklı ilerledi, bu maç sayılmadı')}oz.delete(k);hoz.delete(k)}};
return{ben,get farkli(){return farkli},kare(ornek){if(al<=n){const l=kisalt(ornek());B.set(n+GEC,l);cik.push(l);al=n+1;if(cik.length>1)gonder()}
const h=n<GEC?bos:O.get(n);if(!h){gonder();const t=performance.now();if(!bek)bek=t;if(t-bek>(n<=GEC?60000:12000))koptu('Arkadaşından yanıt gelmiyor');return null}bek=0;const b=n<GEC?bos:B.get(n);B.delete(n);O.delete(n);n++;return{[ben]:ac_(b),[ote]:ac_(h)}},
bitti(s){if(s.bitti)gonder();if(n%120===0||s.bitti){oz.set(n,ozet(s));yolla({t:'oz',n,h:oz.get(n)});kars(n)}},
gelen(m){if(m.t==='i'&&Array.isArray(m.l))m.l.forEach((l,i)=>Array.isArray(l)&&O.set(m.n+i,l));else if(m.t==='oz'){hoz.set(m.n,m.h);kars(m.n)}}}}
// X: {D,S,save,secici(),takim(),baslat(p),koptu(yazi),bosta()}
EM.davet=X=>{const{D,S}=X,$=i=>document.getElementById(i);let N=null,tok=0,bekleyen=null;const sh=EM.sohbet({yolla:m=>N?.kars&&N.con?(put({t:'msj',m}),true):false,savasta:X.savasta});
const ad=()=>{if(!(S.oyuncu.ad||'').trim()){S.oyuncu.ad='Oyuncu'+(10+Math.floor(Math.random()*90));X.save()}return S.oyuncu.ad.slice(0,14)},benT=()=>X.takim().filter(y=>!EM.veri.karakterler[y.no].boss).slice(0,MAC).map(({no,sv,evrim,ad,gel,yts,agac})=>({no,sv,evrim,ad,gel,yts,agac}));
const put=m=>{const c=N?.con;if(c&&c.open!==false)try{c.send(m)}catch(e){}};
function cik(sessiz){tok++;const E=N;N=null;if(!E)return;sh.temizle();if(E.con&&!sessiz)try{E.con.send({t:'bye'})}catch(e){}clearInterval(E.pi);clearTimeout(E.to);setTimeout(()=>E.P.forEach(p=>{try{p.destroy()}catch(e){}}),250)}
const kutu=(h,a)=>{D.classList.remove('gen');D.innerHTML=h;D.dataset.oda=a?1:'';if(!D.open)D.showModal()};
// oda kutusu: solda oda, sağda sohbet. Yalnız sol yan yeniden çizilir, yazılan mesaj ve klavye bozulmaz
const odaKutu=h=>{if(!D.open||!D.querySelector('.od-s')){D.innerHTML='<div class="od2"><div class="od-s"></div></div>';D.firstChild.append(sh.kur());D.classList.add('gen')}D.querySelector('.od-s').innerHTML=h;D.dataset.oda=1;if(!D.open)D.showModal()};
D.addEventListener('close',()=>{D.classList.remove('gen');if(D.dataset.oda&&!X.savasta()){cik()}D.dataset.oda=''});
function menu(yazi=''){kutu(`<h2>Rekabet modu</h2><p>İki telefon, 3'e 3 maç. 3 maçın 2'sini alan, rakibin ortaya koyduğu yaratığın sahibi olur. Oda kur, daveti arkadaşına gönder.</p><div class="row"><button class="go" data-a="odaKur">Oda kur</button></div><label for="okod" style="margin-top:14px">Arkadaşının kodu</label><div class="row" style="margin-top:6px"><input id="okod" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="5 hane" style="width:140px"><button data-a="odaGir">Katıl</button><button data-a="kapat">Kapat</button></div><p id="ohata" role="status">${esc(yazi)}</p>`,1)}
const yaz=t=>{const e=$('ohata');if(e)e.textContent=t};
const mini=L=>`<span class="odt">${L.map(y=>`<img src="${Y.resim(y)}" alt="${esc(Y.ad(y))}">`).join('')}</span>`;
function lobi(){if(!N||!N.acik)return menu();const h=N.ev,k=N.kars,t=D.scrollTop,L=temiz(benT(),'a'),ol=olur(),kz=(y,a)=>`<div>${y?`<img src="${Y.resim(y)}" alt=""><b>${esc(Y.ad(y))}</b>`:'<b>?</b>'}<small>${a}</small></div>`;odaKutu(`<div class="oda"><div><small>Oda kodu</small><b class="okd">${N.kod}</b>${h&&!k?'<button class="go" data-a="odaPay">Davet gönder</button>':''}</div><div class="odp"><p><b>${esc(ad())}</b> (sen) ${mini(L)}</p><p>${k?`<b>${esc(k.ad)}</b> ${mini(k.L)}`:'Arkadaşın bekleniyor'}</p><p id="ohata" role="status">${k?!ol?'Yaratık ödüllü maç için ikinizin de en az 2 yaratığı olmalı. Oda sahibi dostluk maçı seçebilir.':h?N.haz?'Arkadaşın hazır, başlatabilirsin.':'Arkadaşının onayı bekleniyor.':N.haz?'Hazırsın, oda sahibi başlatınca maç açılır.':'Aşağıdan onayla.':'Arkadaşın linke dokunur ya da kodu yazıp katılır.'}</p></div></div>
${N.dost?'<p><b>Dostluk maçı:</b> 3 maçın 2\'sini alan kazanır, kimse yaratık kaybetmez.</p>':`<div class="ort">${kz(L[0],'senin ortaya koyduğun')}<strong>3 maçın 2'sini alan ikisinin de sahibi olur</strong>${kz(k?.L[0],k?esc(k.ad)+' koyuyor':'arkadaşın')}</div><p>Ortaya sıradaki ilk yaratığın konur. Kaybedersen geri gelmez.</p>`}
${h?`<label class="oes"><input type="checkbox" data-a="odaDost" ${N.dost?'checked':''}> Dostluk maçı: yaratık alınmaz</label><label class="oes"><input type="checkbox" data-a="odaEsit" ${N.esit?'checked':''}> Eşit güç: herkes 50. seviye ve son evrim</label>`:N.esit?'<p>Oda sahibi eşit güç seçti: herkes 50. seviye.</p>':''}${X.secici()}<p>Maça sıradaki ilk 3 yaratık girer. Bosslar bu maça giremez.</p><div class="row alt">${h?`<button class="go" data-a="odaBas" ${ol&&N.haz?'':'disabled'}>Maçı başlat</button>`:`<button class="go" data-a="odaHaz" ${ol&&!N.haz?'':'disabled'}>${N.haz?'Onayladın':'Kabul ediyorum'}</button>`}<button data-a="kapat">Odadan çık</button></div>`);D.scrollTop=t}
function mesaj(m){if(!m||typeof m!=='object')return;const E=N;E.son=Date.now();
if(m.t==='pi')put({t:'po',i:m.i});else if(m.t==='po'){const r=performance.now()-m.i;E.rtt=E.rtt?E.rtt*.7+r*.3:r}
else if(m.t==='i'||m.t==='oz')E.es?.gelen(m);
else if(m.t==='msj'){if(E.kars)sh.gelen(E.kars.ad,m.m)}else if(m.t==='k'){if(!E.kars)sh.bagla(true);E.kars={ad:String(m.ad||'Oyuncu').slice(0,14),L:temiz(m.L,'b'),c:m.c?1:0};E.haz=0;if(!E.ev){E.esit=m.e?1:0;E.dost=m.d?1:0}ciz()}
else if(m.t==='haz'&&E.ev){E.haz=m.i===imza()?1:0;EM.ses.cal('gir');ciz()}else if(m.t==='son'){E.oSon=1;sonraki()}
else if(m.t==='bas'&&!E.ev)baslat(m);else if(m.t==='no'){cik(1);menu(String(m.why).slice(0,120))}else if(m.t==='bye')gitti()}
const cokMu=()=>S.Y.filter(y=>!y.fr).length>1,kendim=()=>{N.haz=0;put({t:'k',ad:ad(),L:benT(),e:N.esit,d:N.dost,c:cokMu()?1:0})};
// ortaya konan: herkesin sıradaki ilk yaratığı. Onay, tam bu iki yaratık için geçerlidir; biri değişirse onay düşer
const ilki=L=>L[0]?[L[0].no,L[0].sv,L[0].evrim].join():'',imza=()=>{const b=ilki(temiz(benT(),'a')),k=ilki(N.kars?.L||[]);return[...(N.ev?[b,k]:[k,b]),N.dost?1:0,N.esit?1:0].join('/')},olur=()=>!!N?.kars&&benT().length>0&&N.kars.L.length>0&&(N.dost||cokMu()&&N.kars.c);const ciz=()=>{if(!X.savasta()&&D.dataset.oda)lobi()};
function gitti(){const E=N;if(!E)return;const s=E.es,ada=E.kars?.ad||'Arkadaşın';E.es=null;E.kars=null;sh.bagla(false);sh.bilgi(ada+' ayrıldı.');try{E.con?.close()}catch(e){}E.con=null;clearInterval(E.pi);const ara=E.seri&&!E.seri.bitti;E.seri=null;if(s||ara)X.koptu(ada+' ayrıldı');if(!E.ev){cik(1);if(!s&&!X.savasta())menu(ada+' odayı kapattı.')}else ciz()}
function bagla(c){N.con=c;const t=tok;c.on('data',m=>{if(t===tok&&N?.con===c)mesaj(m)});c.on('close',()=>{if(t===tok&&N?.con===c)gitti()});N.pi=setInterval(()=>put({t:'pi',i:performance.now()}),1500);put({t:'pi',i:performance.now()})}
async function kur(){cik();ad();const t=tok;yaz('Oda kuruluyor');const kod=String(10000+Math.floor(Math.random()*80000));N={ev:1,kod,P:[],con:null,kars:null,esit:0,acik:0};const PJ=await pjYukle();if(t!==tok)return;let bad=0,cakis=0;const top=PJ?2:1;
const acildi=()=>{if(t!==tok||N.acik)return;N.acik=1;lobi()},hata=e=>{if(t!==tok||e.type==='peer-unavailable'||N.acik)return;if(e.type==='unavailable-id'){if(!cakis++)kur();return}if(++bad>=top){cik(1);yaz(hataYaz(e))}};
const gelen=c=>{let basta=1;const kabul=m=>{if(t!==tok||!basta||!m||m.t!=='gir')return;basta=0;if(m.p!==PROTO){c.send({t:'no',why:'İki telefondaki sürüm farklı. Profil sayfasından güncelleyin.'});return}if(N.con){c.send({t:'no',why:'Oda dolu.'});return}bagla(c);N.kars={ad:String(m.ad||'Oyuncu').slice(0,14),L:temiz(m.L,'b'),c:m.c?1:0};sh.bagla(true);sh.bilgi(N.kars.ad+' odaya girdi.');kendim();EM.ses.cal('gir');ciz()};c.on('data',kabul)};
if(PJ){const p=new PJ(ON+kod,pjAyar());N.P.push(p);p.on('open',acildi);p.on('connection',gelen);p.on('error',hata);p.on('disconnected',()=>{try{if(t===tok&&!p.destroyed)p.reconnect()}catch(e){}})}
const sun=()=>{const p=new WSPeer(kod,1);N.P.push(p);p.on('open',acildi);p.on('connection',gelen);p.on('error',hata);p.on('koptu',()=>{if(t===tok)setTimeout(()=>{if(t===tok)sun()},1500)})};sun()}
async function katil(kod,dene=0){kod=String(kod||'').replace(/\D/g,'');if(kod.length!==5){yaz('5 haneli kodu yaz.');return}cik();ad();const t=tok;yaz('Bağlanılıyor');N={ev:0,kod,P:[],con:null,kars:null,esit:0,acik:0};const PJ=await pjYukle();if(t!==tok)return;let ws=0;
const tamam=c=>{if(t!==tok||N.con){try{c.close()}catch(e){}return}clearTimeout(N.to);bagla(c);N.acik=1;put({t:'gir',p:PROTO,ad:ad(),L:benT(),c:cokMu()?1:0});lobi()};
const olmadi=e=>{if(t!==tok||N.con)return;cik(1);if(dene>0){yaz('Oda sahibi bekleniyor');const u=tok;setTimeout(()=>{if(u===tok&&D.open&&D.dataset.oda)katil(kod,dene-1)},3000)}else yaz(hataYaz(e))};
const sun=()=>{if(t!==tok||ws||N.con)return;ws=1;const p=new WSPeer(kod,0);N.P.push(p);p.on('baglandi',tamam);p.on('error',olmadi)};
if(PJ){N.to=setTimeout(sun,5000);const p=new PJ(undefined,pjAyar());N.P.push(p);p.on('open',()=>{if(t!==tok||ws)return;const c=p.connect(ON+kod,{reliable:true});c.on('open',()=>tamam(c))});p.on('error',sun)}else sun()}
function pay(){const t=`Evo Mons'ta bana karşı savaş! Linke dokun, odama gir:\n${SITE}?k=${N.kod}\n(Kod: ${N.kod})`,kop=async()=>{try{await navigator.clipboard.writeText(t);yaz('Davet kopyalandı, istediğin yere yapıştır.')}catch(e){yaz('Kopyalanamadı. Arkadaşına kodu söyle: '+N.kod)}};
if(window.Android?.share)window.Android.share(t);else if(navigator.share)navigator.share({text:t}).catch(e=>e.name!=='AbortError'&&kop());else kop()}
function hostBas(){if(!olur()||!N.haz)return;N.seri=null;const a=temiz(benT(),'a'),b=N.kars.L,e=N.esit;if(!a.length||!b.length)return;baslat({t:'bas',yeni:1,a:e?esitle(a):a,b:e?esitle(b):b,...rastgele()},1)}
const rastgele=()=>({ar:Math.floor(Math.random()*9),tohum:Math.floor(Math.random()*2**31),g:Math.max(5,Math.min(15,Math.ceil(((N.rtt||120)/2+55)/16.7)))});
// serinin sonraki maçı: ikisi de hazır deyince oda sahibi başlatır
function sonraki(){const E=N;if(!E?.ev||!E.seri||E.seri.bitti||!E.oSon||!E.bSon)return;baslat({t:'bas',a:E.seri.a,b:E.seri.b,...rastgele()},1)}
function baslat(m,yolla){if(yolla)put(m);const ben=N.ev?'a':'b',a=temiz(m.a,'a'),b=temiz(m.b,'b');if(!a.length||!b.length)return;const E=N;if(m.yeni)E.seri={a,b,s:{a:0,b:0},dost:E.dost,verilen:E.dost?null:X.takim().find(y=>!EM.veri.karakterler[y.no].boss)?.id,alinan:E.dost?null:E.kars.L[0],bitti:0};if(!E.seri)return;E.bSon=E.oSon=0;E.haz=0;const es=E.es=esZaman(ben,say(m.g,3,20),put,w=>{if(E.es!==es)return;E.es=null;X.koptu(w)});es.ad=ben==='a'?{a:ad(),b:E.kars.ad}:{a:E.kars.ad,b:ad()};D.dataset.oda='';if(D.open)D.close();X.baslat({a,b,ar:say(m.ar,0,8),tohum:say(m.tohum,0,2**31),ag:es})}
return{sohbet:sh,menu,lobi:()=>N?lobi():menu(),kur,pay,basla:hostBas,cik,katil:()=>katil($('okod').value),esit(v){N.esit=v?1:0;kendim();lobi()},dost(v){N.dost=v?1:0;kendim();lobi()},haz(){if(!olur())return;N.haz=1;put({t:'haz',i:imza()});lobi()},sonraki(){if(!N)return;N.bSon=1;put({t:'son'});sonraki()},degisti(){kendim();lobi()},guncel(){if(N?.con)kendim()},acikMi:()=>!!N?.acik,// maç bitti: seri durumunu döndürür. bitti olursa kazanan bellidir
bitti(k){const E=N;if(!E?.seri)return null;E.es=null;const s=E.seri;s.s[k]++;if(s.s[k]>1)s.bitti=1;const ben=E.ev?'a':'b';return{...s,ben,benim:s.s[ben],onun:s.s[ben==='a'?'b':'a'],kazandim:k===ben}},get N(){return N},
link(k){if(!/^\d{5}$/.test(k))return;bekleyen=k;this.bak()},bak(){if(!bekleyen||!X.bosta())return;const k=bekleyen;bekleyen=null;X.gir();menu();$('okod').value=k;katil(k,10)}}};
})(globalThis.EM=globalThis.EM||{});
