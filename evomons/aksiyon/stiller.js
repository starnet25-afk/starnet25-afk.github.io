// Yaratıkların kendi savaş tarzı: yürüyüş, zıplama, kaçış, kombo, final ve 48 yetenek. Sıra karakterler.json ile aynıdır.
// h: motor.js'teki ortak hareketlerin üstüne yazılır. at(c): vuruş anında ek parça çıkarır. yap(c): yeteneğin ne yaptığı.
// Yetenek adları, türleri, güçleri ve etkileri veri/yetenekler.json'dan gelir; burada yalnızca gerçek zamanlı davranış var.
(EM=>{const A=EM.aksiyon,W=1600;
// sık kullanılan parçalar
const izBirak=(c,n,ara,x)=>{for(let i=0;i<n;i++)c.sonra(i*ara,()=>c.z({x:c.f.x,w:42,yk:[0,90],gec:.02,sur:.9,arap:.4,gor:'alev',M:c.gucle(.16),h:{kx:30,ky:0,st:.18,agir:0},...x}))};
const yerDalga=(c,x={})=>c.p({z:34,vx:c.y*620,r:42,dal:86,om:1.5,del:1,gor:'dalga',...x,h:{kx:240,ky:-540,st:.6,agir:1,...x.h}});
const ikiYon=(c,x={})=>{for(const y of[1,-1])c.p({z:30,x:c.f.x+y*c.f.en,vx:y*600,r:38,dal:80,om:1.1,del:1,gor:'sarsinti',...x,h:{kx:200,ky:-560,st:.6,agir:1,...x.h}})};
const sutun=(c,x,gec,ek={})=>c.z({x,w:58,yk:[0,240],gec,sur:.16,gor:'sutun',...ek,h:{kx:90,ky:-620,st:.6,agir:1,...ek.h}});
A.STIL=[
{ad:'Kor avcısı',an:'Seri pençeler, ileri atılma, ateş dalgası. Dördüncü vuruşu ateş savurur, uzun kombo rakibi yakar.',govde:'yele',denge:1.02,mesafe:120,carpan:{on:.88,son:.85,il:1.15},kac:{sn:.24,v:960},
h:{v3:{poz:'dal',il:640,me:120},v4:{poz:'takla',at:c=>c.p({z:c.f.boy*.42,vx:c.y*760,r:34,om:.42,gor:'hilal',M:c.gucle(.55),h:{kx:420,ky:-240}})},kosu:{il:920,g:15},dalis:{g:18}},
isabet(s,X,D,m,h,d){if(D.kombo>0&&D.kombo%6===0)A.etki(s,D,'yanma')},cakis:(s,f,c)=>ikiYon(c,{gor:'alevYer',om:.35,M:c.gucle(.3)}),
final:{ad2:'Pençe yağmuru'},finalYap(c){finalPence(c,9)}},
{ad:'Yaşayan kale',an:'Yavaş ama ağır darbeler. Son iki vuruşunda sarsılmaz, önden gelen hasarın bir kısmını kabuğu keser. Kabuğuna çekilip yuvarlanır.',govde:'kaya',denge:0.82,mesafe:120,kabuk:1,rit:1,zipG:.88,en:1.12,carpan:{on:1.3,son:1.15,g:1.38,st:1.1},kac:{sn:.4,v:640,tip:'yuvarlan'},
h:{v1:{poz:'kafa',kx:160},v2:{poz:'kafa',kx:160,sonra:'v3'},v3:{poz:'ez',me:135,zirh:1,ky:-200,at:c=>ikiYon(c,{om:.28,M:c.gucle(.35)})},v4:{poz:'don',me:140,genis:1,cok:3,ak:.24,zirh:1,il:460},h3:{poz:'ez',ky:560},dalis:{poz:'don',g:24},yukari:{poz:'kafa',g:17}},
alinan:(s,D,h)=>h.yon===-D.yon?.86:1,cakis:(s,f,c)=>ikiYon(c,{om:.7}),final:{ad2:'Dağ çöküşü'},finalYap(c){finalCokus(c,'kaya')}},
{ad:'Gök avcısı',an:'Üç kez zıplar, çubuk yukarıdayken süzülür. Üçüncü vuruşu kıvılcım atar, dalışı düştüğü yere yıldırım indirir.',govde:'kanat',denge:1.32,mesafe:230,zip:3,suzul:1,hafif:.8,boy:.98,carpan:{on:.85,son:.8,g:.95},kac:{sn:.22,v:1060,sic:240},
h:{v1:{poz:'kanat'},v2:{poz:'kanat2'},v3:{poz:'kanat',at:c=>c.p({vx:c.y*980,r:18,om:.5,gor:'ok',M:c.gucle(.6),nisan:1,h:{kx:160,ky:-120}})},v4:{poz:'dal',il:900,me:120,gecer:1,sic:180},h3:{poz:'kanat',at:c=>c.p({vx:c.y*700,vz:-420,r:20,om:.7,gor:'ok',M:c.gucle(.6)})},dalis:{g:20,poz:'dalis'}},
cakis:(s,f,c)=>c.z({x:f.x,w:92,yk:[0,260],gec:.01,sur:.1,gor:'yildirim',M:c.gucle(.5)}),final:{ad2:'Bin yıldırım'},finalYap(c){finalYagmur(c,'yildirim',11)}},
{ad:'Akıntı dansçısı',an:'Taklalarla dövüşür: kuyruk savurur, kaçışı havaya sıçrar. Kaçıştan sonraki ilk vuruşu daha serttir. Son vuruşu dalga yollar.',govde:'yilan',denge:1.45,mesafe:130,carpan:{on:.95,son:.9},kac:{sn:.28,v:860,sic:430,tip:'takla'},
h:{v1:{poz:'kuyruk'},v2:{poz:'takla',sic:150},v3:{poz:'don',genis:1,me:125},v4:{poz:'kuyruk',at:c=>yerDalga(c,{om:.55,vx:c.y*560,M:c.gucle(.45),h:{ky:-300}})},yukari:{poz:'takla',sic:520,g:14},h3:{poz:'don',genis:1}},
isabet(s,X){if(X.kosT>0){X.kosT=0}},adim(s,f,D,n){if(f.kosT>0){f.kosT-=n;if(f.gucT<=0){f.guc=1.3;f.gucT=.5}}},cakis:(s,f,c)=>ikiYon(c,{gor:'dalga',om:.5}),final:{ad2:'Büyük akıntı'},finalYap(c){finalDalga(c)}},
{ad:'Rüya dokuyan',an:'Uzaktan dövüşür: ilk iki vuruşu psişik küre atar. Kaçınca kaybolup başka yerde belirir. Yakına geleni boynuz ve halka iter.',govde:'yele',denge:1.14,mesafe:330,suzul:1,carpan:{on:1.05},kac:{sn:.2,v:1200,tip:'isin'},
h:{v1:{poz:'buyu',bos:1,il:0,at:c=>c.p({vx:c.y*780,r:20,om:.55,nisan:1,gor:'kure',M:c.gucle(.95,{kategori:'ozel'}),h:{kx:90,ky:0,st:.3}}),son:.14},v2:{poz:'buyu',bos:1,il:0,at:c=>c.p({vx:c.y*780,r:20,om:.55,nisan:1,gor:'kure',M:c.gucle(.95,{kategori:'ozel'}),h:{kx:90,ky:0,st:.3}}),son:.15},v3:{poz:'kafa',me:125,kat:'ozel'},v4:{poz:'yukari',genis:1,me:150,kat:'ozel',at:c=>c.z({x:c.f.x,w:150,yk:[0,220],gec:0,sur:.14,gor:'halka',bos:1})}},
cakis:(s,f,c)=>c.z({x:f.x,w:130,yk:[0,200],gec:.01,sur:.14,gor:'halka',M:c.gucle(.4)}),final:{ad2:'Sonsuz rüya'},finalYap(c){finalTutulma(c,.35)}},
{ad:'Gölge biçen',an:'Üçüncü vuruşu rakibin içinden geçer, dördüncüsü çevresinde karanlık patlatır. Vuruşları az can çalar. Kaçınca gölgeye karışır.',govde:'kanat',denge:.99,mesafe:140,suzul:1,carpan:{g:1.05},kac:{sn:.24,v:1150,tip:'isin'},
h:{v3:{poz:'dal',gecer:1,il:1050,me:90},v4:{poz:'savur',genis:1,me:150,at:c=>c.z({x:c.f.x,w:150,yk:[0,230],gec:0,sur:.14,gor:'patlar',bos:1})},kosu:{poz:'dal',gecer:1,il:1100}},
isabet(s,X,D,m,h,d){if(h.yakin)X.hp=Math.min(X.max,X.hp+d*.07)},cakis:(s,f,c)=>c.z({x:f.x,w:130,yk:[0,200],gec:.01,sur:.12,gor:'patlar',M:c.gucle(.45)}),final:{ad2:'Karanlık tutulma'},finalYap(c){finalTutulma(c,0)}},
{ad:'Ayaz pençesi',an:'Her pençesi iki kez keser. Son vuruşu yerden buz dikitleri çıkarır. Uzun kombosu rakibi yavaşlatır.',govde:'yele',denge:1.18,mesafe:120,carpan:{on:.88,son:.88},kac:{sn:.25,v:980},
h:{v1:{cok:2,ak:.1},v2:{cok:2,ak:.1},v3:{poz:'takla',sic:120},v4:{poz:'ez',at:c=>dikitYolu(c,3,.05,{M:c.gucle(.28)})},h1:{cok:2,ak:.11},h2:{cok:2,ak:.11}},
isabet(s,X,D){if(D.kombo>0&&D.kombo%5===0)A.etki(s,D,'yavaslama')},cakis:(s,f,c)=>dikitYolu(c,2,.03,{M:c.gucle(.3)}),final:{ad2:'Buzul çağı'},finalYap(c){finalYagmur(c,'buz',13)}},
{ad:'Magma yumruğu',an:'Ağır yumruklar, sarsılmaz üçüncü ve dördüncü vuruş. Dördüncüsü yerden lav fışkırtır.',govde:'kaya',denge:0.72,mesafe:120,kabuk:1,zipG:.9,en:1.1,carpan:{on:1.22,son:1.12,g:1.3},kac:{sn:.3,v:760},
h:{v1:{poz:'kafa'},v2:{poz:'savur'},v3:{poz:'ez',zirh:1,at:c=>ikiYon(c,{gor:'alevYer',om:.3,M:c.gucle(.3)})},v4:{poz:'ez',zirh:1,at:c=>{for(let i=1;i<3;i++)sutun(c,c.f.x+c.y*(110+i*85),.1+i*.09,{gor:'lav',M:c.gucle(.35)})}},dalis:{poz:'ez',g:23},h3:{poz:'ez'}},
cakis:(s,f,c)=>{for(const y of[1,-1])sutun(c,f.x+y*120,.08,{gor:'lav',M:c.gucle(.45)})},final:{ad2:'Yanardağ öfkesi'},finalYap(c){finalCokus(c,'lav')}},
{ad:'Işık kırbacı',an:'Uzun gövdesiyle uzaktan kırbaçlar. Üçüncü vuruşu ışık oku atar. Üç kez zıplar ve süzülür.',govde:'yilan',denge:1.36,mesafe:210,zip:3,suzul:1,hafif:.82,carpan:{on:.9,son:.85,me:1.45,g:.95},kac:{sn:.22,v:1040,sic:160},
h:{v1:{poz:'kirbac'},v2:{poz:'kirbac2'},v3:{poz:'buyu',at:c=>c.p({vx:c.y*1150,r:16,om:.5,gor:'ok',nisan:1,M:c.gucle(.7,{kategori:'ozel'}),h:{kx:200,ky:-150}})},v4:{poz:'don',genis:1,cok:3,ak:.2,me:165},h3:{poz:'don',genis:1}},
cakis:(s,f,c)=>c.z({x:f.x,w:110,yk:[0,300],gec:.01,sur:.12,gor:'isikSutun',M:c.gucle(.5)}),final:{ad2:'Güneş mızrağı'},finalYap(c){finalIsin(c)}},
{ad:'Kök bekçisi',an:'Uzun dallarıyla savurur, yere vurunca rakibin altından kök çıkar. Dövülmediği sürece yavaşça can yeniler.',govde:'agac',denge:0.77,mesafe:150,kabuk:1,zipG:.86,en:1.15,carpan:{on:1.3,son:1.15,g:1.3,me:1.3},kac:{sn:.32,v:680},
h:{v1:{poz:'savur'},v2:{poz:'kirbac'},v3:{poz:'ez',zirh:1},v4:{poz:'ez',zirh:1,at:c=>sutun(c,c.D.x,.16,{gor:'kok',M:c.gucle(.5)})},dalis:{poz:'ez',g:23}},
adim(s,f,D,n){if(f.st!=='sersem'&&f.st!=='yatis'&&!(f.kombo>0))f.hp=Math.min(f.max,f.hp+f.max*.003*n)},cakis:(s,f,c)=>{for(const y of[1,-1])sutun(c,f.x+y*130,.1,{gor:'kok',M:c.gucle(.4)})},final:{ad2:'Ormanın gazabı'},finalYap(c){finalCokus(c,'kok')}},
{ad:'Derinlerin efendisi',an:'Geniş kuyruk darbeleriyle iki yanı birden süpürür. Üçüncü vuruşu su fışkırtır, sonuncusu dalga yollar.',govde:'yilan',denge:1.07,mesafe:190,en:1.05,carpan:{on:1.15,son:1.05,g:1.18,me:1.2},kac:{sn:.28,v:820},
h:{v1:{poz:'kuyruk',genis:1},v2:{poz:'kafa'},v3:{poz:'yukari',ky:-240,at:c=>sutun(c,c.f.x+c.y*170,.06,{gor:'su',M:c.gucle(.35)})},v4:{poz:'don',genis:1,me:165,at:c=>yerDalga(c,{om:.7,M:c.gucle(.4)})}},
cakis:(s,f,c)=>ikiYon(c,{gor:'dalga',om:.6}),final:{ad2:'Okyanus hükmü'},finalYap(c){finalDalga(c,1)}},
{ad:'Fırtına koşucusu',an:'Dörtnala dalar, boynuzuyla kaldırır, son vuruşunda gökten yıldırım iner. Tam anında kaçınca karşılık yıldırımı düşer.',govde:'kanat',denge:1.08,mesafe:150,zip:3,suzul:1,hafif:.86,carpan:{on:.92,son:.85,il:1.25},kac:{sn:.24,v:1040},
h:{v1:{poz:'dal'},v2:{poz:'kafa'},v3:{poz:'yukari',ky:-260},v4:{poz:'dal',at:c=>c.z({w:62,yk:[0,420],gec:.12,sur:.09,takip:1,gor:'yildirim',M:c.gucle(.55)})},yukari:{poz:'kafa',g:15}},
kusursuz(s,f,D){s.Z.push({k:f.k,x:D.x,w:64,yk:[0,420],gec:.18,sur:.09,t:0,tik:0,gor:'yildirim',takip:1,M:{guc:12,tur:'Elektrik',kategori:'ozel',efekt:'simsek'},h:{kx:120,ky:-300,st:.6,agir:1}})},cakis:(s,f,c)=>c.z({x:f.x,w:110,yk:[0,300],gec:.01,sur:.1,gor:'yildirim',M:c.gucle(.5)}),final:{ad2:'Göğün öfkesi'},finalYap(c){finalYagmur(c,'yildirim',10)}},
{ad:'Volkanların hükümdarı',an:'Zırhını kır: su saldırıları iki kat aşındırır. Zırhı kırılınca kalbi açığa çıkar.',govde:'kaya',denge:1,can:560,hiz:150},
{ad:'Fırtınaların hükümdarı',an:'Havada uçar. Büyük yıldırımından sonra yorgun düşüp yere iner, o an saldır.',govde:'kanat',denge:1,can:520,hiz:260,uc:1},
{ad:'Küçük lider',an:'Kısa boylu ama yumrukları ağır. Dördüncü vuruşu yere altın halka açar. Takımdayken herkesin canı yavaşça yenilenir.',govde:'insan',denge:1.06,mesafe:130,boy:.96,carpan:{on:.95,son:.95},kac:{sn:.26,v:900,tip:'takla'},
h:{v1:{poz:'pence'},v2:{poz:'kafa'},v3:{poz:'savur'},v4:{poz:'ez',at:c=>c.z({x:c.f.x+c.y*90,w:110,yk:[0,170],gec:0,sur:.14,gor:'halka',M:c.gucle(.3),h:{kx:520,ky:-340}})},yukari:{poz:'yukari'},dalis:{poz:'ez'}},
cakis:(s,f,c)=>c.z({x:f.x,w:130,yk:[0,200],gec:.01,sur:.14,gor:'halka',M:c.gucle(.45)}),final:{ad2:'Aslan ruhu'},finalYap(c){finalAslan(c)}}];
// --- finaller ---
function finalPence(c,n){const{s,f}=c;f.dok=n*.07+.4;c.isinlan(c.D.x-c.y*(c.D.en+f.en+20));for(let i=0;i<n;i++)c.sonra(.05+i*.07,()=>{f.x=A.sik(c.D.x+(i%2?1:-1)*(c.D.en+f.en*.6),s.sol,s.sag);f.z=Math.max(0,c.D.z+(i%3-1)*30);f.vz=60;f.yon=c.D.x>f.x?1:-1;A.ev(s,'savur',{k:f.k,ha:'v1',h:A.hareket(f,i%2?'v2':'v3')});if(Math.abs(c.D.x-f.x)<260)c.vur(i===n-1?.5:.09,i===n-1?{kx:820,ky:-560,st:1,kir:1}:{kx:0,ky:-60,st:.4,agir:0,kir:1})})}
function finalCokus(c,tip){const{f,s}=c;f.vz=980;f.z=1;f.dok=.9;c.sonra(.42,()=>{f.x=A.sik(c.D.x,s.sol,s.sag);f.vz=-1700});c.sonra(.62,()=>{f.z=0;A.ev(s,'patla',{x:f.x,z:30,tur:f.tur[0]});c.z({x:f.x,w:260,yk:[0,420],gec:0,sur:.14,gor:'patlar',M:c.gucle(.72),h:{kx:520,ky:-760,st:.9,kir:1}});for(let i=1;i<6;i++)for(const y of[1,-1])sutun(c,f.x+y*(150+i*100),i*.07,{gor:tip,w:70,M:c.gucle(.38)})})}
function finalYagmur(c,gor,n){c.f.dok=.8;for(let i=0;i<n;i++)c.sonra(i*.085,()=>c.z({x:A.sik(c.D.x+(i%4?(c.zar()-.5)*260:0),40,W-40),w:60,yk:[0,460],gec:.26,sur:.09,gor,M:c.gucle(i===n-1?.42:.12),h:{kx:20,ky:i===n-1?-700:-180,st:i===n-1?.9:.42,agir:i===n-1,kir:1}}))}
// altın aslan başı sahaya dalar, sonunda kükreyip patlar
function finalAslan(c){const{f}=c;f.dok=1.1;f.ySonra=1;c.p({z:Math.max(120,A.orta(f)+20),vx:c.y*640,r:110,yuk:150,om:2.2,del:1,cok:.13,tk:6,gor:'aslan',M:c.gucle(.085),h:{kx:260,ky:-90,st:.45,agir:0,kir:1}});c.sonra(.95,()=>c.z({x:c.D.x,w:230,yk:[0,460],gec:.12,sur:.16,gor:'patlar',M:c.gucle(.5),h:{kx:760,ky:-620,st:.95,kir:1}}))}
function finalDalga(c,ejder){for(let i=0;i<3;i++)c.sonra(i*.24,()=>c.p({z:80+i*8,vx:c.y*(720+i*60),r:78,yuk:110+i*30,om:2.2,del:1,gor:'tsunami',olcek:1+i*.3,M:c.gucle(i===2?.45:.27),h:{kx:i===2?820:120,ky:i===2?-620:-300,st:.9,agir:1,kir:1}}));if(ejder)c.sonra(.7,()=>c.z({w:90,yk:[0,420],gec:.3,sur:.5,arap:.16,takip:1,gor:'hortum',M:c.gucle(.1),h:{kx:0,ky:-260,st:.4}}))}
function finalIsin(c){const{f}=c;f.dok=.6;f.ySonra=1;c.z({x:c.f.x+c.y*800,w:800,yk:[f.z+f.boy*.05,f.z+f.boy*1.05],gec:0,sur:.75,arap:.12,gor:'isin',isin:c.y,bx:f.x+c.y*f.en,bz:A.orta(f),kalin:1.9,M:c.gucle(.17),h:{kx:220,ky:-60,st:.4,agir:1,kir:1,yon:c.y}})}
function finalTutulma(c,can){const{f}=c;f.dok=.7;const x=c.D.x;c.z({x,w:300,yk:[0,480],gec:.12,sur:1.05,arap:.15,cek:5,gor:'tutulma',M:c.gucle(.095,{emme:can?0:.35}),h:{kx:0,ky:-150,st:.4,agir:0,kir:1}});c.z({x,w:300,yk:[0,480],gec:1.2,sur:.14,gor:'patlar',M:c.gucle(.42),h:{kx:640,ky:-640,st:.95,kir:1}});if(can)c.can(.12)}
function dikitYolu(c,n,ara,x={}){for(let i=0;i<n;i++)c.sonra(i*ara,()=>c.z({x:c.f.x+c.y*(110+i*82),w:46,yk:[0,130],gec:.03,sur:.3,gor:'dikit',...x,h:{kx:100,ky:-380,st:.5,...x.h}}))}
// --- yetenekler: kisa düğme adı, si simge, sn bekleme, an açıklama ---
A.YET={
// Alevkurdu
'kor-alevi':{kisa:'Ateş topu',si:'mermi',sn:3.6,on:.14,an:'Patlayan ateş topu atar, düştüğü yeri yakar.',yap(c){c.p({r:28,vx:c.y*900,nisan:1,gor:'ates',biter:p=>c.z({x:p.x,w:78,yk:[0,200],gec:.01,sur:1.4,arap:.45,gor:'alev',M:c.gucle(.1),h:{kx:20,ky:0,st:.16,agir:0}})})}},
'kivilcim-atilimi':{kisa:'Atılım',si:'pence',sn:3.2,on:.06,son:.12,an:'Rakibin içinden geçer, arkasında ateş izi bırakır.',yap(c){c.dash(1350,.24,1,{ky:-380});izBirak(c,5,.045)}},
'alev-cemberi':{kisa:'Çember',si:'sarmal',sn:7,on:.16,an:'Rakibin çevresinde daralan ateş çemberi, sonunda patlar.',yap(c){c.z({w:120,yk:[0,260],gec:.18,sur:.95,arap:.2,yapis:'d',gor:'cember',M:c.gucle(.16),h:{kx:0,ky:-60,st:.24,agir:0}});c.z({w:130,yk:[0,300],gec:1.14,sur:.12,yapis:'d',gor:'patlar',M:c.gucle(.4),h:{kx:260,ky:-560}})}},
'son-kivilcim':{kisa:'Ateş dalgası',si:'dalga',sn:8.5,on:.22,zirh:1,an:'Yeri tutuşturan ateş dalgası. Canın azken çok daha sert vurur.',yap(c){yerDalga(c,{vx:c.y*760,r:60,dal:120,om:1.5,gor:'alevDalga',h:{kx:460,ky:-620,st:.7}});izBirak(c,1,0)}},
// Kayakaplumbağa
'kaya-kabugu':{kisa:'Kabuk',si:'kalkan',sn:9,on:.05,son:.08,an:'Dikenli kabuk: yakından vuran hasar alır ve geri itilir.',yap(c){c.kal(3,.35,'diken')}},
'kok-sarmali':{kisa:'Kök bağı',si:'sarmal',sn:6.5,on:.18,an:'Rakibi yerden tutan kökler çıkarır, bir an koşamaz.',yap(c){c.z({w:78,yk:[0,130],gec:.34,sur:.6,arap:.2,takip:1,gor:'kok',M:c.gucle(.34),h:{kx:0,ky:0,st:.34,agir:0,kok:1.3}})}},
'yerkure-darbesi':{kisa:'Yere vur',si:'patlama',sn:7.5,on:.12,son:.3,zirh:1,an:'Sıçrayıp yere çakılır, iki yana sarsıntı yollar.',yap(c){c.dal(Math.min(520,c.uz*1.5),620);c.f.zirh=.7;c.adimli(.22,()=>c.f.vz=-1500);c.adimli(.36,()=>{c.f.z=0;c.f.vx=0;A.ev(c.s,'toz',{x:c.f.x,buyuk:1});c.z({x:c.f.x,w:120,yk:[0,170],gec:0,sur:.1,M:c.gucle(.62),h:{kx:300,ky:-680}});ikiYon(c,{M:c.gucle(.42)})})}},
'doganin-siperligi':{kisa:'Siper',si:'kalkan',sn:12,on:.08,an:'Uzun süren yaprak siperi: hasarı azaltır ve yavaşça can verir.',yap(c){c.kal(4.5,.6,'');c.f.yenT=4.5;c.f.yenO=.02}},
// Yıldırkanat
'simsek-oku':{kisa:'Şimşek',si:'isin',sn:4.4,on:.22,an:'Bütün hattı bir anda delen yıldırım ışını.',yap(c){isin(c,{sur:.16,kalin:.8,h:{kx:460,ky:-240}})}},
'zincir-yildirim':{kisa:'Zincir',si:'simsek',sn:7,on:.16,an:'Önünden rakibe doğru yürüyen dört yıldırım.',yap(c){for(let i=0;i<4;i++)c.sonra(i*.12,()=>c.z({x:c.f.x+(c.D.x-c.f.x)*Math.min(1,(i+1)/3.2)+(i>2?c.y*40:0),w:56,yk:[0,480],gec:.15,sur:.09,gor:'yildirim',M:c.gucle(.6),h:{kx:80,ky:i===3?-520:-200,st:.45}}))}},
'ruzgar-kesiti':{kisa:'Gidip gel',si:'pence',sn:4.2,on:.08,an:'Rakibin içinden geçer, dönüp bir daha keser.',yap(c){c.dash(1400,.22,.5,{ky:-320});c.adimli(.3,()=>{A.yonel(c.s,c.f);c.y=c.f.yon;c.f.st='yet';c.f.t=c.f.yOn;c.dash(1400,.24,.5,{ky:-420})})}},
'yuk-bosaltimi':{kisa:'Yüklen',si:'guclen',sn:10,on:.14,son:.06,an:'Beş saniye daha hızlı ve güçlü olur, çevresine kıvılcım saçar.',yap(c){c.guclen(1.45,5,1);aura(c,'kivilcim',5,.55,8)}},
// Dalgasansar
'su-bicagi':{kisa:'Su bıçağı',si:'hilal',sn:3,on:.08,son:.14,an:'Sıçrayarak keser ve ileri su hilali yollar.',yap(c){c.dal(420,300);c.z({yapis:'a',kay:60,w:90,yk:[0,260],gec:0,sur:.12,bos:0,gor:'yok',M:c.gucle(.5),h:{kx:80,ky:-420}});c.p({r:34,vx:c.y*900,om:.8,gor:'hilal',nisan:1,M:c.gucle(.6)})}},
'dalga-sicrayisi':{kisa:'Dalgaya bin',si:'dalga',sn:6,on:.1,an:'Dalganın üstünde ileri kayar, bu sırada vurulamaz.',yap(c){yerDalga(c,{vx:c.y*880,r:56,om:.62,del:1,h:{kx:520,ky:-560}});c.f.vx=c.y*860;c.f.at=.5;c.f.atH={M:c.gucle(.2),h:{kx:200,ky:-300,st:.4}};c.f.ck=1;c.f.vz=300;c.f.z=1;c.f.dok=.5}},
'girdap':{kisa:'Girdap',si:'sarmal',sn:6.5,on:.16,an:'İlerleyen girdap rakibi içine çeker ve döndürür.',yap(c){c.z({x:c.f.x+c.y*110,ku:c.y*300,w:92,yk:[0,260],gec:.04,sur:1.15,arap:.2,cek:5,gor:'hortum',M:c.gucle(.24),h:{kx:0,ky:-150,st:.3,agir:0}})}},
'arinma-dalgasi':{kisa:'Arınma',si:'iyilesme',sn:13,on:.3,an:'Can verir, kötü etkileri siler, çevresindekini iter.',yap(c){c.temizle();c.can(.16);c.z({x:c.f.x,w:170,yk:[0,220],gec:0,sur:.14,gor:'halka',M:{guc:6,tur:'Su',kategori:'ozel',efekt:'dalga'},h:{kx:620,ky:-260}})}},
// Rüyageyik
'zihin-dalgasi':{kisa:'Işın',si:'isin',sn:5,on:.24,son:.36,an:'Rakibe dönük, birkaç kez vuran psişik ışın.',yap(c){isin(c,{sur:.46,arap:.13,surer:1,M:c.gucle(.3),h:{kx:130,ky:-60,st:.3}})}},
'sifa-isigi':{kisa:'Şifa',si:'iyilesme',sn:15,on:.42,an:'Canının beşte birini yeniler. Vurulursan bozulur.',yap(c){c.can(.2)}},
'serap-perdesi':{kisa:'Perde',si:'alan',sn:10,on:.08,son:.08,an:'Mermileri silen koruyucu alan, içine gireni iter.',yap(c){c.kal(3.6,.5,'alan');aura(c,'perde',3.6,.7,7,{kx:420,ky:-160})}},
'ruya-muhru':{kisa:'Mühür',si:'muhur',sn:7,on:.14,an:'Rakibe mühür yapıştırır: patlar ve yeteneklerini geciktirir.',yap(c){const D=c.D;c.z({w:96,yk:[0,480],gec:.75,sur:.12,yapis:'d',gor:'muhur',M:c.gucle(1.15),h:{kx:120,ky:-640,st:.7},ac(){for(let i=0;i<4;i++)D.cd[i]=Math.max(D.cd[i],0)+1.8}})}},
// Gölgedrake
'golge-pencesi':{kisa:'Gölge adımı',si:'pence',sn:3.8,on:.1,son:.14,an:'Kaybolup rakibin arkasında belirir ve pençeler.',yap(c){if(c.uz<720)c.isinlan(c.D.x+Math.sign(c.D.x-c.f.x)*(c.D.en+c.f.en+14));A.ev(c.s,'savur',{k:c.f.k,ha:'v4',h:A.hareket(c.f,'v4')});c.y=c.f.yon;if(Math.abs(c.D.x-c.f.x)<220&&Math.abs(c.D.z-c.f.z)<220){c.f.z=Math.max(0,c.D.z);c.vur(1,{kx:180,ky:-480,st:.6})}}},
'hayalet-alevi':{kisa:'Hayaletler',si:'seri',sn:5.5,on:.16,an:'Rakibi izleyen dört hayalet alevi.',yap(c){for(let i=0;i<4;i++)c.p({vx:c.y*(300+i*60),vz:(i-1.2)*300,r:18,iz:560,om:2.2,gor:'hayalet',M:c.gucle(.3),h:{kx:80,ky:-60,st:.3}})}},
'karanlik-zirh':{kisa:'Pusu',si:'kalkan',sn:9,on:.04,son:.06,an:'Karşı duruş: vurulursan rakibin arkasına geçip karşılık verirsin.',yap(c){c.kal(1.7,.35,'karsi')}},
'ruh-emici':{kisa:'Karanlık alan',si:'patlama',sn:9,on:.24,zirh:1,an:'Çevresinde büyüyen karanlık alan: çeker, vurur, can çalar.',yap(c){c.z({x:c.f.x,yapis:'a',w:230,yk:[0,330],gec:.02,sur:.72,arap:.16,cek:3.5,gor:'tutulma',M:c.gucle(.25),h:{kx:0,ky:-100,st:.3,agir:0}});c.sonra(.72,()=>c.z({x:c.f.x,w:210,yk:[0,300],gec:0,sur:.1,M:c.gucle(.3),h:{kx:480,ky:-520}}));c.f.ySon=.7}},
// Buzpençe
'buz-firtinasi':{kisa:'Tipi',si:'yagmur',sn:8.5,on:.2,an:'Rakibin üstüne bir süre buz parçaları yağar.',yap(c){for(let i=0;i<8;i++)c.sonra(i*.13,()=>c.z({x:c.D.x+(c.zar()-.5)*200,w:46,yk:[0,260],gec:.3,sur:.09,gor:'buz',M:c.gucle(.24),h:{kx:20,ky:-160,st:.32,agir:0}}))}},
'kristal-pence':{kisa:'Üçlü pençe',si:'pence',sn:3.4,on:.06,son:.12,an:'Art arda üç kristal pençe, sonuncusu fırlatır.',yap(c){for(let i=0;i<3;i++)c.adimli(i*.085,()=>{c.f.st='yet';c.f.t=c.f.yOn;c.f.vx=c.y*Math.min(620,Math.max(0,c.uz-90)*5);if(c.f.z>0||c.D.z>60)c.f.vz=A.sik((c.D.z-c.f.z)*7,-1300,900);A.ev(c.s,'savur',{k:c.f.k,ha:'v1',h:A.hareket(c.f,['v1','v2','v4'][i])});if(Math.abs(c.D.x-c.f.x)<c.D.en+150&&Math.abs(c.D.z-c.f.z)<150)c.vur(i===2?.6:.35,i===2?{kx:420,ky:-460}:{kx:90,ky:-60,agir:0})})}},
'keskin-esinti':{kisa:'Çift esinti',si:'halkalar',sn:4.5,on:.12,an:'Biri alçak biri yüksek iki rüzgâr bıçağı.',yap(c){c.p({z:40,r:30,vx:c.y*820,gor:'hilal',del:1,M:c.gucle(.6),h:{ky:-320}});c.sonra(.14,()=>c.p({z:190,r:34,vx:c.y*760,gor:'hilal',del:1,M:c.gucle(.6),h:{ky:-120}}))}},
'donmus-iz':{kisa:'Dikitler',si:'dikit',sn:6,on:.16,an:'Yerden sırayla fırlayan buz dikitleri.',yap(c){dikitYolu(c,6,.07,{M:c.gucle(.62)})}},
// Lavkaya
'magma-patlamasi':{kisa:'Lav fışkır',si:'patlama',sn:8,on:.3,zirh:1,an:'İki yana doğru sırayla lav sütunları fışkırır.',yap(c){c.z({x:c.f.x,w:110,yk:[0,200],gec:0,sur:.1,M:c.gucle(.5)});for(let i=1;i<5;i++)for(const y of[1,-1])sutun(c,c.f.x+y*(60+i*92),i*.1,{gor:'lav',M:c.gucle(.55)})}},
'lav-zirhi':{kisa:'Lav zırhı',si:'kalkan',sn:11,on:.08,an:'Hasarı azaltan zırh, yanına geleni yakar.',yap(c){c.kal(4,.55,'');aura(c,'alevler',4,.5,6)}},
'kizgin-kaya':{kisa:'Kaya at',si:'kaya',sn:3.6,on:.16,an:'Sekerek giden kızgın kaya.',yap(c){c.p({r:34,vx:c.y*560,vz:c.f.z>60?-160:420,yc:1500,sek:2,om:2.4,gor:'kaya',h:{kx:360,ky:-320,st:.5,agir:1}})}},
'volkan-sarsintisi':{kisa:'Sarsıntı',si:'dalga',sn:6,on:.24,zirh:1,an:'Yerden iki yana giden sarsıntı, zıplayan kaçar.',yap(c){ikiYon(c,{om:1.4,vx:c.y*640});c.sonra(.2,()=>ikiYon(c,{om:1.4,M:c.gucle(.5)}))}},
// Işıkyılan
'isik-mizragi':{kisa:'Mızrak',si:'ok',sn:4,on:.18,an:'Kalkan delen çok hızlı ışık mızrağı.',yap(c){c.p({r:24,vx:c.y*1700,om:1,del:1,nisan:1,gor:'mizrak',h:{kx:420,ky:-240,kir:1,agir:1}})}},
'prizma-kalkani':{kisa:'Prizma',si:'alan',sn:9,on:.06,son:.06,an:'Gelen mermileri geri yollayan prizma.',yap(c){c.kal(3,.45,'yansit')}},
'gun-isigi':{kisa:'Işık sütunu',si:'yagmur',sn:7,on:.22,an:'Rakibe doğru ilerleyen ışık sütunları.',yap(c){for(let i=0;i<5;i++)c.sonra(i*.13,()=>c.z({x:A.sik(c.f.x+c.y*(150+i*120),40,1560),w:54,yk:[0,520],gec:.2,sur:.14,gor:'isikSutun',M:c.gucle(.5),h:{kx:60,ky:-420,st:.5}}))}},
'isik-hizi':{kisa:'Işık hızı',si:'guclen',sn:10,on:.06,son:.05,an:'Rakibin yanında belirir, altı saniye çok hızlanır.',yap(c){if(c.uz>200)c.isinlan(c.D.x-c.y*(c.D.en+c.f.en+30));c.guclen(1.4,6,1)}},
// Baro Başkan
'baskan-darbesi':{kisa:'Darbe',si:'vur',sn:4,on:.12,son:.16,an:'İleri atılıp ağır bir yumruk indirir, sersemletebilir.',yap(c){c.dash(1250,.3,.62,{kx:520,ky:-360,st:.6})}},
'aslan-korumasi':{kisa:'Koruma',si:'kalkan',sn:8,on:.08,an:'Altı saniye bütün takımın savunması %30 artar, ilk iki saniye sarsılmazsın.',yap(c){c.kal(2,.7,'');c.s.T[c.f.k].kor=6}},
'enerji-patlamasi':{kisa:'Patlama',si:'patlama',sn:9,on:.26,zirh:1,an:'Çevresinde büyük ışık patlaması, rakibi uzağa savurur.',yap(c){c.z({x:c.f.x,w:310,yk:[0,320],gec:0,sur:.16,gor:'patlar',M:c.gucle(.66),h:{kx:880,ky:-420,st:.65}});c.z({x:c.f.x,w:330,yk:[0,260],gec:.05,sur:.2,gor:'halka',bos:1})}},
'liderlik-aurasi':{kisa:'Liderlik',si:'guclen',sn:12,on:.14,son:.08,an:'Altı saniye bütün takım %20 daha sert vurur.',yap(c){c.s.T[c.f.k].lid=6;A.ev(c.s,'guclen',{k:c.f.k,tur:'Işık'})} /* kendi güç artışına dokunmaz, üstüne eklenir */},
// Kayaçınar
'kok-duvari':{kisa:'Kök duvarı',si:'duvar',sn:9.5,on:.14,an:'Önünde mermi durduran kök duvarı yükselir ve iter.',yap(c){c.kal(2.6,.6,'alan');c.z({x:c.f.x+c.y*130,w:70,yk:[0,240],gec:.02,sur:.5,gor:'kok',M:{guc:12,tur:'Bitki',kategori:'fiziksel',efekt:'patlama'},h:{kx:620,ky:-300,yon:c.y}})}},
'cinar-darbesi':{kisa:'Çınar darbesi',si:'vur',sn:4.6,on:.24,zirh:1,an:'Tepeden inen ağır dal, havadakini yere çakar.',yap(c){c.f.vx=c.y*Math.min(700,Math.max(0,c.uz-120)*3);A.ev(c.s,'savur',{k:c.f.k,ha:'dolu',h:A.hareket(c.f,'dolu')});c.z({yapis:'a',kay:110,w:120,yk:[0,330],gec:0,sur:.14,gor:'yok',h:{kx:320,ky:c.D.z>40?700:-260,st:.7,cak:1}})}},
'tas-yagmuru':{kisa:'Taş yağmuru',si:'yagmur',sn:7.5,on:.2,an:'Üç büyük kaya rakibin üstüne düşer.',yap(c){for(let i=0;i<3;i++)c.sonra(i*.26,()=>c.z({w:66,yk:[0,300],gec:.42,sur:.1,takip:1,gor:'dusenKaya',M:c.gucle(1.25),h:{kx:120,ky:i===2?-520:-120,st:.5}}))}},
'yasam-halkasi':{kisa:'Yaşam',si:'iyilesme',sn:15,on:.2,an:'Altı saniye boyunca can yeniler.',yap(c){c.f.yenT=6;c.f.yenO=.034;A.ev(c.s,'can',{k:c.f.k,h:0,tur:'Bitki'})}},
// Denizkıran
'tsunami':{kisa:'Tsunami',si:'dalga',sn:9,on:.34,zirh:1,an:'Dev dalga. Üstünden aşmak için iki kez zıplamak gerekir.',yap(c){c.p({z:80,vx:c.y*560,r:70,yuk:105,om:2.4,del:1,gor:'tsunami',h:{kx:620,ky:-460,st:.7,agir:1}})}},
'derinlik-basinci':{kisa:'Basınç',si:'ez',sn:7,on:.2,an:'Üstten çöken su, havadakini yere çakar.',yap(c){c.z({w:110,yk:[0,520],gec:.42,sur:.4,arap:.14,takip:1,gor:'su',M:c.gucle(.42),h:{kx:0,ky:760,st:.36,cak:0}})}},
'akinti-kalkani':{kisa:'Su halkası',si:'kalkan',sn:10,on:.06,an:'Çevresinde dönen su halkası korur ve vurur.',yap(c){c.kal(3.4,.55,'');aura(c,'su',3.4,.5,7,{kx:240,ky:-120})}},
'ejderha-dalgasi':{kisa:'Ejder nefesi',si:'isin',sn:5.4,on:.24,son:.4,an:'Uzun süren ejderha ışını.',yap(c){isin(c,{sur:.5,arap:.13,surer:1,kalin:1.2,M:c.gucle(.32),h:{kx:200,ky:-60,st:.3}})}},
// Fırtınalyr
'firtina-oku':{kisa:'Üç ok',si:'seri',sn:4,on:.14,an:'Yelpaze gibi açılan üç yıldırım oku.',yap(c){for(let i=-1;i<2;i++)c.p({vx:c.y*980,vz:i*210,nisan:i?0:1,r:20,om:1,gor:'ok',M:c.gucle(.55),h:{kx:220,ky:-140}})}},
'kasirga-kanadi':{kisa:'Kasırga',si:'sarmal',sn:6,on:.16,an:'İlerleyen kasırga rakibi havaya kaldırır.',yap(c){c.z({x:c.f.x+c.y*100,ku:c.y*430,w:78,yk:[0,360],gec:.03,sur:1.1,arap:.26,cek:3,gor:'hortum',M:c.gucle(.36),h:{kx:60,ky:-430,st:.45,agir:0}})}},
'yuksek-gerilim':{kisa:'Gerilim',si:'guclen',sn:10,on:.12,son:.06,an:'Güçlenir, çevresine sürekli çarpar.',yap(c){c.guclen(1.4,5,0);aura(c,'kivilcim',5,.45,9)}},
'gok-gurultusu':{kisa:'Gök gürültüsü',si:'simsek',sn:8,on:.2,an:'Kısa bekleyişten sonra düşen dev yıldırım, sersemletebilir.',yap(c){c.z({w:104,yk:[0,560],gec:.55,kil:.28,sur:.13,takip:1,gor:'yildirim',buyuk:1,h:{kx:140,ky:-660,st:.8}})}}};
function isin(c,x){const{f,D}=c,bz=A.orta(f);c.z({yar:46*(x.kalin||1),eg:A.sik((A.orta(D)-bz)/Math.max(60,Math.abs(D.x-f.x)-f.en),-.75,.75),x:f.x+c.y*800,w:800,yk:[A.orta(f)-46,A.orta(f)+46],gec:0,gor:'isin',isin:c.y,bx:f.x+c.y*f.en,bz:A.orta(f),kalin:1,...x,h:{agir:!x.arap,yon:c.y,...x.h}})}
// gövdenin çevresinde süren etki
function aura(c,gor,sn,ara,guc,h={}){for(let i=0;i<Math.floor(sn/ara);i++)c.sonra(.1+i*ara,()=>c.z({x:c.f.x,yapis:'a',w:c.f.en+66,yk:[0,230],gec:0,sur:ara*.5,gor:'aura',tip:gor,M:{guc:guc*.55,tur:c.m.tur,kategori:'ozel',efekt:'patlama'},h:{kx:90,ky:0,st:.2,agir:0,...h}}))}
A.parca={yerDalga,ikiYon,sutun,isin,dikitYolu};
})(globalThis.EM=globalThis.EM||{});
