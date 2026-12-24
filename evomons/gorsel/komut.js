// Ortak animasyon komutları: savaş motorunun durumunu "hangi hareket, neresinde, hangi yüz" bilgisine çevirir. Yalnız okur, hiçbir şeyi değiştirmez.
// Hareketlerin içindeki an 0..1'dir; vuruşlarda .42 rakibe değdiği, .62 vuruşun bittiği andır. Böylece görüntü motorun süresine uyar, süre görüntüye göre değişmez.
(EM=>{EM.gorsel=EM.gorsel||{};const sik=(x,a,b)=>Math.max(a,Math.min(b,x)),kal=x=>x-Math.floor(x);
const AD=['Idle','Walk','Run','Jump','Dodge','Attack','Combo','SpecialAttack','Hurt','Defeat','Victory'],EK=['AttackLeft','HeadButt','Hook','Slam','Kick','Dash','Dive','Cast','Guard','Charge','Launched','Dizzy'];
// modelde olmayan ek hareketin yerine geçen ana hareket
const YEDEK={AttackLeft:'Attack',HeadButt:'Attack',Hook:'Attack',Slam:'Attack',Kick:'Attack',Dash:'Attack',Dive:'Attack',Cast:'SpecialAttack',Guard:'Idle',Charge:'Idle',Launched:'Hurt',Dizzy:'Idle',Combo:'Attack',Run:'Walk',Walk:'Idle',Victory:'Idle',Jump:'Idle',Dodge:'Run',Attack:'Idle',SpecialAttack:'Attack',Hurt:'Idle',Defeat:'Hurt'};
const POZ={pence:'Attack',pence2:'AttackLeft',savur:'Hook',son:'Slam',yukari:'Kick',dal:'Dash',takla:'Kick',dalis:'Dive',kafa:'HeadButt',ez:'Slam',don:'Hook',kanat:'Attack',kanat2:'AttackLeft',kuyruk:'Kick',kirbac:'Attack',kirbac2:'AttackLeft',buyu:'Cast',hucum:'Dash',nefes:'Cast',kukre:'SpecialAttack'};
const an=(t,on,ak,son)=>t<on?t/on*.42:t<on+ak?.42+(t-on)/ak*.2:.62+sik((t-on-ak)/Math.max(.01,son),0,1)*.38;
// f: savaşçı, s: savaş, T: görüntü saati, adim: bir yürüme ve koşma turunun dünyadaki boyu
function komut(f,s,T,adim={}){const c=(a,u,yuz=0,don=0)=>({a,u,yuz,don});
switch(f.st){
case'hamle':{const h=f.h,u=an(f.t,h.on,h.ak,h.son),i=['v1','v2','v3','v4'].indexOf(f.ha);return i>=0&&!f.boss?c('Combo',(i+Math.min(.999,u))/4,1):c(POZ[h.poz]||'Attack',u,1)}
case'bh':return c(POZ[f.bm?.poz]||'SpecialAttack',an(f.t,.5,(f.bm?.sn||1)*.4,(f.bm?.sn||1)*.4),1);
case'yet':{const m=f.ym,u=an(f.t,f.yOn,Math.max(.12,f.ySon*.6),f.ySon*.4);if(f.at>0)return c('Dash',.52,1);return c(m.final||m.si==='patlama'||m.si==='guclen'?'SpecialAttack':m.si==='kalkan'?'Guard':m.si==='vur'||m.si==='ez'?'Slam':'Cast',u,1)}
case'dolum':return c('Charge',kal(T*2),1,1);
case'kac':{const u=sik(f.t/f.kacS,0,1);return c('Dodge',f.kacY===f.yon?u:1-u)}
case'sersem':return f.z>0?c('Launched',kal(T*1.6),2,1):c('Hurt',.18+.82*sik(f.t/(f.sure||.4),0,1),2);
case'yatis':return c('Defeat',Math.min(1,.5+f.t*1.8),f.hp>0?2:3);
case'olum':return c('Defeat',Math.min(1,.12+f.t*1.5),3);
case'kirik':return c('Dizzy',kal(T/1.4),2,1);
case'faz':return c('SpecialAttack',.42+.3*kal(T),1)}
if(s&&s.bitti===f.k&&f.z<=0&&Math.abs(f.vx)<60)return c('Victory',kal(T/1.8),0,1);
if(f.z>0)return c('Jump',sik(.12+(620-f.vz)/1500,.06,1));
const v=Math.abs(f.vx),geri=f.vx*f.yon<0;if(v>40){const a=v>230?'Run':'Walk',u=f.kos/(adim[a]||(a==='Run'?170:95));return c(a,kal(geri?-u:u),0,1)}
return c('Idle',kal(T/1.6+(f.k==='b'?.4:0)),T%3.6<.13?3:0,1)}
EM.gorsel.komut=komut;EM.gorsel.HAREKET=AD;EM.gorsel.EKHAREKET=EK;EM.gorsel.YEDEK=YEDEK})(globalThis.EM=globalThis.EM||{});
