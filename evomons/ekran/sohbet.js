// Rekabet sohbeti: odada ve maç aralarında yazışma, savaş sırasında hazır sözler. Mesajlar yalnız iki telefon arasında gider, kaydedilmez.
(EM=>{const{esc}=EM.ui,HAZIR=['Selam!','Hadi bakalım!','İyi vuruş!','Az kaldı!','Şanslıydın!','İyi maçtı!'],EN=120,COK=60;
// X: {yolla(yazi) -> bool, savasta()}
EM.sohbet=X=>{let L=[],bagli=false,son=0,gelenT=0,bal=0;const hepsi=f=>document.querySelectorAll('.sh').forEach(f);
const satir=m=>m.kim==='bilgi'?`<p class="bl">${esc(m.y)}</p>`:`<p class="${m.kim}"><b>${esc(m.ad)}</b> ${esc(m.y)}</p>`;
const yaz=()=>hepsi(e=>{const l=e.querySelector('.sh-l'),i=e.querySelector('input'),b=e.querySelector('button');l.innerHTML=L.length?L.map(satir).join(''):`<p class="bl">${bagli?'İlk mesajı sen yaz.':'Arkadaşın odaya girince buradan yazışırsınız.'}</p>`;l.scrollTop=1e6;i.disabled=b.disabled=!bagli});
const ekle=(kim,ad,y)=>{L.push({kim,ad,y});if(L.length>COK)L.shift();yaz()};
function kur(){const e=document.createElement('section');e.className='sh';e.setAttribute('aria-label','Sohbet');e.innerHTML=`<div class="sh-l" role="log" aria-live="polite"></div><form><input maxlength="${EN}" autocomplete="off" enterkeyhint="send" aria-label="Mesajın" placeholder="Mesaj yaz"><button>Gönder</button></form>`;
const f=e.querySelector('form'),i=e.querySelector('input');f.addEventListener('submit',v=>{v.preventDefault();if(gonder(i.value))i.value=''});
// düğmeye basınca klavye kapanmaz; yazarken kutu ekranın üstüne çıkar, klavye onu örtmez
f.querySelector('button').addEventListener('mousedown',v=>v.preventDefault());i.addEventListener('focus',()=>{e.classList.add('yaz');yaz()});i.addEventListener('blur',()=>setTimeout(()=>{e.classList.remove('yaz');yaz()},120));
setTimeout(yaz);return e}
function gonder(y){y=String(y||'').replace(/\s+/g,' ').trim().slice(0,EN);const t=Date.now();if(!y||!bagli||t-son<400||!X.yolla(y))return false;son=t;ekle('ben','Sen',y);return true}
function balon(y){const k=document.getElementById('dovus');if(!k||k.querySelector('.dv-son'))return;k.querySelector('.sh-b')?.remove();const b=document.createElement('div');b.className='sh-b';b.setAttribute('role','status');b.textContent=y;k.append(b);clearTimeout(bal);bal=setTimeout(()=>b.remove(),3800)}
return{kur,gonder,
gelen(ad,y){const t=Date.now();if(typeof y!=='string'||t-gelenT<150)return;y=y.replace(/\s+/g,' ').trim().slice(0,EN);if(!y)return;gelenT=t;ekle('o',ad,y);EM.ses.cal('gir');if(X.savasta())balon(ad+': '+y)},
bagla(v){bagli=v;yaz()},bilgi(y){ekle('bilgi','',y)},temizle(){L=[];bagli=false;yaz()},
// savaş ekranı: konuşma düğmesi ve hazır sözler
dugme(k){const b=document.createElement('button');b.className='sh-d';b.dataset.a='shAc';b.setAttribute('aria-label','Hazır söz gönder');b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-6 5v-5H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>';k.append(b)},
ac(){const k=document.getElementById('dovus'),v=k?.querySelector('.sh-h');if(!k)return;if(v)return v.remove();const e=document.createElement('div');e.className='sh-h';e.innerHTML=HAZIR.map((y,i)=>`<button data-a="shHiz" data-v="${i}">${y}</button>`).join('');k.append(e)},
hiz(i){gonder(HAZIR[i]);document.querySelector('.sh-h')?.remove()},get L(){return L}}}})(globalThis.EM=globalThis.EM||{});
