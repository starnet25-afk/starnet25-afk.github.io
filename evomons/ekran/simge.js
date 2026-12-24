// Tür simgeleri ve ortak küçük parçalar
(EM=>{const P={
İnsan:'M12 2a4 4 0 1 0 .1 0zM12 11c-5 0-8 3-8 8v3h16v-3c0-5-3-8-8-8z',Ateş:'M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z',Su:'M12 2c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z',Bitki:'M4 20C3 9 10 4 21 3c0 11-5 17-14 16l6-8-9 9z',Elektrik:'M14 1L4 14h6l-2 9 11-14h-7l2-8z',
Buz:'M11 1h2v4l3-2 1 2-4 3v3l3-2 0-5 2 0v4l3-2 1 2-3 2 4 1-1 2-5-1-3 2 3 2 5-1 1 2-4 1 3 2-1 2-3-2v4h-2v-5l-3-2v3l4 3-1 2-3-2v4h-2v-4l-3 2-1-2 4-3v-3l-3 2v5H6v-4l-3 2-1-2 3-2-4-1 1-2 5 1 3-2-3-2-5 1-1-2 4-1-3-2 1-2 3 2V4h2v5l3 2V8L7 5l1-2 3 2z',
Toprak:'M2 20l6-12 4 6 3-4 7 10z',Kaya:'M7 4h9l6 8-4 8H6l-4-7z',Uçan:'M2 6c8 0 9 4 10 7 1-5 5-8 10-8-1 8-5 13-11 14-1-3-4-4-7-3 1-2 1-3 0-4 1 0 2 0 3 1C5 11 3 9 2 6z',
Psişik:'M12 3a9 9 0 1 1-9 9h3a6 6 0 1 0 6-6 4 4 0 1 0 4 5 2 2 0 0 1-3 0 5 5 0 0 1-1 4 6 6 0 0 1 0-12z',Peri:'M12 2l2 7 8 3-8 3-2 7-2-7-8-3 8-3zM19 2l1 3 3 1-3 1-1 3-1-3-3-1 3-1z',Karanlık:'M16 2a10 10 0 1 0 6 14A9 9 0 0 1 16 2z',
Hayalet:'M4 21V11a8 8 0 0 1 16 0v10l-3-2-2 2-3-2-3 2-2-2zM9 9a1.6 1.6 0 1 0 .1 0zM15 9a1.6 1.6 0 1 0 .1 0z',Rüzgâr:'M2 8h11a3 3 0 1 0-3-3h2a1 1 0 1 1 1 1H2zM2 12h17a3 3 0 1 1-3 3h2a1 1 0 1 0 1-1H2zM2 18h8a2 2 0 1 1-2 2H6a4 4 0 1 0 4-4H2z',
Işık:'M12 7a5 5 0 1 0 .1 0zM11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4zM4 5l1-1 3 3-1 1zM16 17l1-1 3 3-1 1zM4 19l3-3 1 1-3 3zM16 7l3-3 1 1-3 3z',Ejderha:'M3 3l7 5 9-1-4 3 7 4-7 1-2 7-3-6-7 2 3-6z',Dövüş:'M6 6h3V4h3v2h3V5h3v3h2v7a6 6 0 0 1-6 6h-3a6 6 0 0 1-6-6V8h1z',
evrimtasi:'M6 3h12l4 6-10 13L2 9zM8 5L5 9h4zM10.500 5L9.800 9h4.400L13.500 5zM16 5l-1 4h4z',savun:'M12 1l9 4v7c0 6-4 9-9 11-5-2-9-5-9-11V5z',vur:'M21 3L10 14l-2-2L19 1zM3 21l4-4-2-2 2-2 6 6-2 2-2-2-4 4z',degis:'M7 3L2 8l5 5v-3h9V6H7zM17 11l5 5-5 5v-3H8v-4h9z',canta:'M8 6V4a4 4 0 0 1 8 0v2h4l1 15H3L4 6zm2 0h4V4a2 2 0 0 0-4 0z',final:'M12 1l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z',cik:'M5 3l7 7 7-7 2 2-7 7 7 7-2 2-7-7-7 7-2-2 7-7-7-7z',kilit:'M7 10V7a5 5 0 0 1 10 0v3h2v11H5V10zm3 0h4V7a2 2 0 0 0-4 0z'};
const svg=(ad,b=18)=>`<svg class="sm" viewBox="0 0 24 24" width="${b}" height="${b}" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${P[ad]||P.final}"/></svg>`;
const renk=t=>EM.veri.turler[t].renk;
const tur=(t,kisa)=>`<span class="tur" style="--t:${renk(t)}">${svg(t,14)}${kisa?'':t}</span>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),bekle=ms=>new Promise(r=>setTimeout(r,ms));
EM.ui={svg,tur,renk,esc,bekle}})(globalThis.EM=globalThis.EM||{});
