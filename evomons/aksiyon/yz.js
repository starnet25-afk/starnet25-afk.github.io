// Rakibin aklı. Oyuncuyla aynı girdileri üretir ve aynı kurallara uyar: hasar, hız ya da bekleme avantajı yoktur.
// Zorluk yalnızca tepki süresini, kaçışı ve kombo becerisini değiştirir. Her saldırıdan önce kısa bir uyarı duruşu verir.
(EM=>{const Q=EM.aksiyon,Z={kolay:{ara:.4,kac:.12,atak:.42,yet:.3,bag:.42,hava:.15,uyar:.44},orta:{ara:.24,kac:.34,atak:.64,yet:.5,bag:.74,hava:.5,uyar:.32},zor:{ara:.14,kac:.58,atak:.82,yet:.72,bag:.94,hava:.85,uyar:.26}};
// yeteneğin işe yaradığı uzaklık, düğme simgesine göre
const MEN={mermi:[170,900],ok:[170,1000],kaya:[170,700],seri:[150,900],isin:[120,800],dalga:[140,800],yagmur:[110,900],simsek:[110,900],patlama:[0,240],sarmal:[60,650],pence:[80,480],hilal:[60,600],halkalar:[100,700],dikit:[60,560],muhur:[60,900],ez:[60,900],vur:[0,230]};
function yz(s,k,zor=s.zorluk){const a=s.akil[k]=s.akil[k]||{t:0},c=Z[zor]||Z.orta,f=s.f[k],D=s.f[Q.obur(k)],S=Q.STIL[f.no],g=Q.bos(),r=()=>Q.zar(s),dx=D.x-f.x,uz=Math.abs(dx),y=Math.sign(dx)||1,yar=n=>[0,1,2,3].filter(i=>f.cd[i]<=0&&n(f.yt[i]));
if(a.kim!==f){a.kim=f;a.uyar=a.dol=0;a.yur=0;a.t=.35}g.x=a.yur||0;if(s.bitti||f.hp<=0||f.st==='tasta')return Q.bos();a.t-=Q.ADIM;
if(D.hp<=0||D.st==='giris'){g.x=uz<240?-y*.6:0;return g}
// dolumlu vuruş: basılı tutar, oyuncu parlamayı görür
if(a.dol>0){a.dol-=Q.ADIM;if(f.st==='sersem'||f.st==='yatis'){a.dol=0;return g}g.basili=a.dol>0?.4:0;g.x=uz>150?y*.5:0;return g}
// yerdeyken ya da havada savrulurken toparlan
if((f.st==='yatis'||f.st==='sersem'&&f.z>40&&f.t>.38)){if(r()<c.kac*.06)g.kac=1,g.x=-y;return g}
// başlamış kombo: isabet ettikçe sürdür
if(f.st==='hamle'){const h=f.h;if(f.isabet&&!a.bagli){a.bagli=1;const z=r();a.son=r()<c.bag?(D.z>90&&z<c.hava?'zip':z<.2&&f.ha==='v2'?'yukari':z<.34&&f.ha!=='v1'&&yar(m=>m.guc).length?'yet':h.agir&&!h.sonra?(yar(m=>m.guc).length&&z<c.yet?'yet':null):h.hava&&z<.3?'dalis':'vur'):null}
if(a.son&&f.t>h.on+h.ak){const q=a.son;a.son=null;a.bagli=0;if(q==='zip'){g.zip=1;g.x=y;a.havaT=.5}else if(q==='yet'){const L=yar(m=>m.guc);g.yet=L[Math.floor(r()*L.length)]??-1;if(g.yet<0)g.vur=1}else{g.vur=1;g.y=q==='yukari'?-1:q==='dalis'?1:0}}return g}a.bagli=0;
// havada takip
if(f.z>30&&f.st==='bos'){if(D.z>30&&uz<190&&Math.abs(D.z-f.z)<150&&r()<c.hava*.3)g.vur=1;else if(D.z<20&&uz<240&&r()<c.hava*.04){g.vur=1;g.y=1}g.x=uz>90?y:0;return g}
if(a.uyar>0){a.uyar-=Q.ADIM;g.x=0;if(f.st==='sersem'){a.uyar=0;return g}if(a.uyar<=0){if(a.plan==='dol'){a.dol=.95;return g}if(uz<260||S.mesafe>280){g.vur=1;if(D.z>90)g.y=-1}a.t=.1}return g}
if(a.t>0)return g;a.t=c.ara*(.75+r()*.5);a.yur=0;
// tehlike: kaç ya da zıpla
const P=s.P.find(p=>p.k!==k&&(f.x-p.x)*p.vx>0&&Math.abs(f.x-p.x)<Math.abs(p.vx)*.42),A=s.Z.find(z=>z.k!==k&&!z.bos&&z.t<z.gec+.1&&Math.abs(z.x-f.x)<z.w+50&&!z.isin),v=D.st==='hamle'&&uz<D.h.me+110&&D.t<D.h.on+.03||D.st==='yet'&&!D.vurdu&&uz<340||D.st==='dolum'&&uz<330&&D.dolu>.7;
if((P||A||v)&&r()<c.kac){const kal=yar(m=>m.si==='kalkan'||m.si==='alan');if(kal.length&&r()<.4)g.yet=kal[0];else if(P?.dal){g.zip=1;g.x=y}else if(f.kacHak>=1){g.kac=1;g.x=A?Math.sign(f.x-A.x)||1:r()<.5?-y:y}else g.zip=1;return g}
if(f.of>=100&&uz<620&&r()<.75&&D.st!=='kac'){g.fin=1;return g}
if(D.st==='yatis'||D.dok>.3){a.yur=uz<170?-y*.6:0;return g}
// kalkan açana dolumlu vuruş
if(D.kal>1&&uz<330&&zor!=='kolay'&&r()<.35){a.uyar=.12;a.plan='dol';return g}
if(r()<c.yet*.6){const L=yar(m=>{if(m.si==='iyilesme')return f.hp/f.max<.65&&uz>230;if(m.si==='kalkan'||m.si==='alan'||m.si==='duvar')return uz<330&&f.hp/f.max<.9;if(m.si==='guclen')return uz>170;const M=MEN[m.si]||[80,700];return uz>=M[0]&&uz<=M[1]});if(L.length){g.yet=L[Math.floor(r()*L.length)];return g}}
const uzak=S.mesafe>200,men=S.mesafe>280?430:uzak?250:195;
if(uz<men&&Math.abs(D.z-f.z)<140){if(r()<c.atak){a.uyar=c.uyar;a.plan=r()<.12&&zor!=='kolay'?'dol':'vur';f.uyari=c.uyar+.05;s.ev.push({tip:'uyari',k});return g}a.yur=r()<.5?-y*.8:0;if(r()<.15)g.zip=1;return g}
if(D.z>110&&uz<250&&r()<c.hava){g.zip=1;g.x=y;return g}
// mesafe: uzaktan dövüşenler aralığını korur
if(uzak&&uz<S.mesafe*.55&&r()<.6){a.yur=-y;if(r()<.2&&f.kacHak>=2){g.kac=1;g.x=-y}return g}
a.yur=r()<.88?y:-y*.5;g.x=a.yur;if(uz>330&&r()<.14&&f.kacHak>=2){g.kac=1;g.x=y}else if(uz>200&&r()<.07)g.zip=1;return g}
Q.yz=yz})(globalThis.EM=globalThis.EM||{});
