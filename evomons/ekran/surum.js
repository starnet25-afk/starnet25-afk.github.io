// Kendini güncelleme: uygulama yeni dosyaları GitHub'dan indirir, menüde boştayken yeni sürüme geçer. Sonuçlar Güncelle.java'dan gelir.
(EM=>{const SITE='https://starnet25-afk.github.io/evomons/',A=window.Android;let cur='',yazi='',kutu=null;
const app=!!(A&&A.version);if(app)try{cur=A.version()}catch(e){}
const goster=(t,ust)=>{yazi=t;const s=document.getElementById('srm');if(s)s.textContent=t;if(!ust)return;if(!kutu){kutu=document.createElement('div');kutu.className='srk';kutu.setAttribute('role','status');document.body.append(kutu)}kutu.textContent=t;clearTimeout(kutu.z);kutu.z=setTimeout(()=>{kutu.remove();kutu=null},6000)};
window.sonIniyor=p=>goster(`Güncelleme iniyor, %${p}`,1);
window.sonHazir=n=>{goster(`Yeni sürüm ${n} hazır`,1);let q=0;const t=setInterval(()=>{if(!EM.surum.bosta()){q=0;return}if(++q>=4){clearInterval(t);A.reload()}},500)};
window.sonHata=w=>goster('Güncellenemedi: '+String(w).slice(0,120));
window.sonGuncel=()=>goster('En yeni sürüm sende');
window.sonApk=n=>goster(`Yeni sürüm ${n} için uygulamayı yeniden indirmen gerekiyor: ${SITE}EvoMons.apk`,1);
async function denetle(){goster('Denetleniyor');if(app){A.checkNow();return}try{const j=await(await fetch('version.json?t='+Date.now(),{cache:'no-store'})).json();if(j.vn===cur)goster('En yeni sürüm sende');else location.reload()}catch(e){goster('Siteye ulaşılamadı, internetini kontrol et')}}
if(!app&&/^https?:$/.test(location.protocol))fetch('version.json').then(r=>r.json()).then(j=>{cur=j.vn}).catch(()=>{});
addEventListener('load',()=>setTimeout(()=>{try{app&&EM.surum.acildi&&A.ready()}catch(e){}},1200));
EM.surum={SITE,denetle,app,acildi:0,bosta:()=>true,get ad(){return cur},get yazi(){return yazi}}})(globalThis.EM=globalThis.EM||{});
