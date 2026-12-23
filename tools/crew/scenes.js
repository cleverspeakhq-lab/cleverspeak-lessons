/* =================== CREW BOOKS (5-8): comic backgrounds, drawn in code ===================
   CSCENE(kind) = an 800 x 500 comic background, cropped to fill any panel. */
const CSCENE=(function(){
  const K='stroke="#111" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',k3='stroke="#111" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  const r=(x,y,w,h,f,s,rx)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${s||K}${rx?` rx="${rx}"`:''}/>`;
  const p=(d,f,s)=>`<path d="${d}" fill="${f||'none'}" ${s||K}/>`;
  const c=(x,y,q,f,s)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${s||K}/>`;
  const sky=f=>`<rect width="800" height="500" fill="${f}"/>`;
  const cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})">${p('M10 40q-24 0-22-20 4-18 24-14 10-22 34-14 14-14 32 0 26-2 26 22-2 26-28 26z','#fff')}</g>`;
  const tree=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})">${r(-9,0,18,70,'#8B5A2B')}${p('M-58 8q-26-30 6-52-2-40 38-40 28-26 52 2 34 4 26 40 24 30-10 50z','#4DA65A')}</g>`;
  const floor=(y,f)=>r(-10,y,820,510-y,f);
  const planks=y=>`<g stroke="#B77F45" stroke-width="3">${[0,1,2,3,4,5,6].map(i=>`<path d="M${i*135-20} 500L${i*110+60} ${y+4}"/>`).join('')}</g>`;
  const win=(x,y,w,h)=>r(x,y,w,h,'#BFE6FA')+p(`M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}`)+p(`M${x+12} ${y+h/2-14}l24-28M${x+26} ${y+h/2-8}l18-20`,'',k3.replace('#111','#fff'));
  const build=(x,y,w,h,f)=>{let s=r(x,y,w,h,f);for(let j=0;j<Math.floor((h-20)/60);j++)for(let i=0;i<Math.floor(w/50);i++)s+=r(x+14+i*48,y+18+j*58,28,34,(i+j)%3?'#BFE6FA':'#FFE58A',k3);return s;};
  const books=(x,y,w)=>{const C=['#E5484D','#2E86DE','#FFC83D','#29965C','#914FA8','#EF8A68'];let s='',i=0;for(let q=x;q<x+w-20;i++){const bw=14+(i*7%9),bh=44+(i*13%16);s+=r(q,y-bh,bw,bh,C[i%6],k3);q+=bw+(i%5===4?10:0);}return s;};
  const flags=(y)=>p(`M-10 ${y}q410 90 820 0`)+[0,1,2,3,4,5,6,7,8,9].map(i=>{const x=30+i*80,t=(x+10)/820,yy=y+90*2*t*(1-t)*1;return p(`M${x} ${yy}l22 38 22-36z`,['#FFD84D','#EF8A68','#7FA6DB','#B58AE6','#8ED19A'][i%5],k3);}).join('');
  const S={
   park:()=>sky('#BFE8FA')+c(690,80,42,'#FFD84D')+cloud(120,70)+cloud(430,40,.8)+p('M-10 300q200-60 420-20t400-20v250H-10z','#8ED08A')+tree(90,250,1.3)+tree(700,260,1.2)+p('M330 510q40-120 120-170l50 2q-40 60-10 168z','#F0D9A8')+r(560,330,130,14,'#C98B4E')+r(560,300,130,14,'#C98B4E')+p('M575 344v34M675 344v34'),
   class:()=>sky('#FFEFC9')+floor(380,'#E0AE73')+planks(380)+r(190,60,420,210,'#2F6B52')+r(190,270,420,14,'#C98B4E')+`<g stroke="#fff" stroke-width="5" fill="none" opacity=".85" stroke-linecap="round"><path d="M225 110h150M225 150h210M225 190h110M500 110l30 60h-60z"/></g>`+win(40,80,110,160)+win(650,80,110,160)+r(60,350,170,20,'#C98B4E')+p('M80 370v80M210 370v80')+r(570,350,170,20,'#C98B4E')+p('M590 370v80M720 370v80'),
   hall:()=>sky('#FCE6D2')+floor(390,'#CFD8E8')+[0,1,2,3,4,5,6,7].map(i=>r(20+i*96,110,88,280,i%2?'#5B8FD0':'#6FA3E0')+p(`M${40+i*96} 140h48M${40+i*96} 156h48`,'',k3)+c(92+i*96,255,5,'#FFD84D',k3)).join('')+r(-10,60,820,24,'#EF8A68'),
   club:()=>sky('#E6DDF6')+floor(385,'#E0AE73')+planks(385)+r(250,60,300,190,'#D9A066')+r(275,85,90,60,'#fff',k3)+r(385,80,70,90,'#FFF3B8',k3)+r(475,95,55,55,'#D8E5F7',k3)+r(285,165,80,60,'#FDE3EE',k3)+r(395,185,120,40,'#D9F2DD',k3)+c(320,88,5,'#E5484D',k3)+c(420,84,5,'#2E86DE',k3)+win(60,80,130,150)+r(600,120,160,16,'#C98B4E')+books(610,120,150)+r(600,220,160,16,'#C98B4E')+books(610,220,140)+p('M560 400q0-60 60-60h110q60 0 60 60v70H560z','#EF8A68'),
   cafe:()=>sky('#FFE3C2')+floor(390,'#B9794A')+planks(390)+r(40,60,330,170,'#26364F')+`<g stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M70 100h120M70 135h160M70 170h100M270 100h60M270 135h60M270 170h60"/></g>`+win(560,70,190,190)+p('M540 70h230l-20-44H560z','#E5484D')+p('M600 26l-8 44M650 26v44M700 26l8 44','',k3)+r(-10,300,480,100,'#D98F4F')+r(-10,284,500,20,'#8B5A2B')+c(420,60,24,'#FFD84D')+p('M420 0v36'),
   street:()=>sky('#BFE8FA')+cloud(300,40)+build(-20,90,170,300,'#E2836A')+build(150,150,130,240,'#F2C36B')+build(500,120,140,270,'#8FB6E3')+build(640,70,180,320,'#C79BD8')+r(-10,385,820,36,'#D7DCE6')+r(-10,420,820,100,'#7B8499')+`<path d="M0 465h800" stroke="#fff" stroke-width="10" stroke-dasharray="60 40"/>`+tree(390,320,.9),
   rain:()=>sky('#9FB4CC')+cloud(60,40,1.6)+cloud(400,30,1.5)+build(-20,130,170,260,'#A98B9B')+build(640,110,180,280,'#8A8FB5')+r(-10,385,820,130,'#7B8499')+`<g stroke="#D9F0FF" stroke-width="6" stroke-linecap="round">${Array.from({length:42},(_,i)=>`<path d="M${(i*137)%800} ${(i*83)%440}l-14 34"/>`).join('')}</g>`+`<ellipse cx="420" cy="455" rx="120" ry="16" fill="#BFE6FA" ${K}/>`,
   home:()=>sky('#D9F0E4')+floor(385,'#E0AE73')+planks(385)+win(80,70,170,170)+p('M66 60h198M80 62q-10 90-24 180h46q8-100 4-180zM250 62q10 90 24 180h-46q-8-100-4-180z','#EF8A68')+r(430,90,90,70,'#FFF3B8')+r(550,70,70,90,'#D8E5F7')+p('M440 400v-90q0-40 40-40h220q40 0 40 40v90z','#7FA6DB')+r(410,330,60,90,'#6A93CB','',14)+r(710,330,60,90,'#6A93CB','',14),
   store:()=>sky('#E3F1FB')+floor(400,'#D7DCE6')+[90,190,290].map((y,j)=>r(40,y,720,16,'#C98B4E')+Array.from({length:12},(_,i)=>{const x=60+i*58,h=36+((i*5+j*7)%3)*10,f=['#E5484D','#FFC83D','#2E86DE','#29965C','#914FA8','#EF8A68'][(i+j)%6];return (i+j)%3?r(x,y-h,38,h,f,k3):c(x+19,y-20,18,f,k3);}).join('')).join('')+p('M40 20v380M760 20v380')+r(-10,0,820,26,'#EF8A68'),
   library:()=>sky('#F6E3C5')+floor(405,'#B9794A')+planks(405)+[110,210,310].map(y=>r(20,y,760,14,'#8B5A2B')+books(34,y,230)+books(290,y,230)+books(545,y,225)).join('')+p('M20 20v390M275 20v390M530 20v390M780 20v390')+r(10,8,780,18,'#8B5A2B'),
   beach:()=>sky('#A9E1F7')+c(660,80,46,'#FFD84D')+cloud(150,50)+r(-10,240,820,110,'#3FA3D9')+p('M-10 262q50-20 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0','',k3.replace('#111','#fff'))+p('M-10 340q200-30 420 0t400-6v180H-10z','#F7DDA0')+p('M120 420V230','')+p('M20 250q100-120 200 0z','#EF6A6A')+p('M80 196l40-26 40 26-6 54H86z','#fff',k3),
   stage:()=>sky('#2B2358')+p('M120 0l-90 420h260z','#5B4BA0','stroke="none" opacity=".55"')+p('M680 0l90 420H510z','#5B4BA0','stroke="none" opacity=".55"')+r(230,60,340,230,'#F4F7FF')+r(-10,370,820,140,'#C98B4E')+r(-10,370,820,22,'#8B5A2B')+p('M-10-10h110q10 200-40 390H-10z','#D43D4B')+p('M810-10H700q-10 200 40 390h70z','#D43D4B')+p('M30 0q16 190-10 370M66 0q10 190-20 370M770 0q-16 190 10 370M734 0q-10 190 20 370','',k3)+flags(4),
   fair:()=>sky('#BFE8FA')+cloud(90,90,.8)+p('M-10 370h820v140H-10z','#9AD27C')+flags(20)+[60,310,560].map((x,i)=>r(x,190,180,190,'#fff')+r(x,280,180,100,['#FFD84D','#7FA6DB','#F7A8C8'][i])+p(`M${x-16} 190l24-60h164l24 60z`,['#E5484D','#29965C','#914FA8'][i])+p(`M${x+44} 130l-10 60M${x+90} 130v60M${x+136} 130l10 60`,'',k3)).join(''),
   station:()=>sky('#D9E8F5')+r(-10,40,820,40,'#5B6785')+p('M100 80v300M700 80v300')+p('M120 380V190q0-40 50-40h460q50 0 50 40v190z','#2E86DE')+r(150,190,100,80,'#BFE6FA')+r(280,190,100,80,'#BFE6FA')+r(420,180,100,200,'#D8E5F7')+r(550,190,100,80,'#BFE6FA')+r(120,310,560,18,'#FFD84D',k3)+r(-10,380,820,130,'#C9CFDB')+r(-10,380,820,16,'#FFD84D',k3),
   museum:()=>sky('#F3EBDD')+floor(390,'#D9C6A3')+[60,300,540].map((x,i)=>r(x,80,200,160,'#C98B4E')+r(x+18,98,164,124,['#BFE8FA','#FFE3C2','#E6DDF6'][i],k3)).join('')+p('M90 210l40-60 30 40 24-24 40 44z','#4DA65A',k3)+c(400,160,34,'#EF8A68',k3)+p('M590 200q50-90 100 0z','#7FA6DB',k3)+p('M200 470v-60h400v60','#fff'),
   garden:()=>sky('#BFE8FA')+c(700,70,36,'#FFD84D')+cloud(200,50)+build(-20,120,150,200,'#E2836A')+p('M-10 310h820v200H-10z','#8ED08A')+[0,1,2,3,4,5,6,7,8,9].map(i=>r(20+i*80,240,34,90,'#E6B980')).join('')+r(-10,265,820,14,'#C98B4E',k3)+r(80,390,280,70,'#8B5A2B')+r(440,390,280,70,'#8B5A2B')+[120,190,260,320,480,550,620,690].map((x,i)=>p(`M${x} 392v-34M${x} 372q-20-2-20-20 20 0 20 20 0-20 20-20 0 18-20 20z`,'#4DA65A',k3)+(i%2?c(x,350,10,'#FFD84D',k3):'')).join(''),
   online:()=>sky('#D9D4F5')+[0,1,2,3,4,5].map(i=>c(80+i*140,90+(i%2)*90,30,['#FFD84D','#EF8A68','#7FA6DB'][i%3],k3)).join('')+p('M-10 380q200-50 400 0t420-20v150H-10z','#B58AE6')+`<g stroke="#fff" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"><path d="M80 90L220 180L360 90L500 180L640 90L780 180"/></g>`,
   plain:()=>sky('#FFF3B8'),
  };
  S.room=S.club;S.table=S.club;
  return kind=>`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%">${(S[kind]||S.club)()}<rect width="800" height="500" fill="url(#csdots)" opacity=".5"/></svg>`;
})();
// Things the picture set does not have, drawn by hand (100 x 100).
const CSART=(function(){const K='stroke="#111" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',k3='stroke="#111" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const w=s=>`<svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
  return {
   tape:w(`<circle cx="46" cy="46" r="34" fill="#FFD84D" ${K}/><circle cx="46" cy="46" r="17" fill="#fff" ${K}/><path d="M46 80h42v-14H72" fill="#FFE88F" ${K}/>`),
   glue:w(`<path d="M42 8h16l4 20H38z" fill="#EF8A68" ${K}/><rect x="28" y="28" width="44" height="64" rx="10" fill="#fff" ${K}/><rect x="28" y="46" width="44" height="26" fill="#2E86DE" ${K}/>`),
   markers:w(`${[['#E5484D',14],['#29965C',40],['#2E86DE',66]].map(([c,x])=>`<path d="M${x+6} 20l4-12h2l4 12z" fill="${c}" ${k3}/><rect x="${x}" y="20" width="22" height="70" rx="5" fill="#fff" ${K}/><rect x="${x}" y="36" width="22" height="54" rx="5" fill="${c}" ${K}/>`).join('')}`),
   paper:w(`<path d="M22 8h44l14 14v70H22z" fill="#fff" ${K}/><path d="M66 8v14h14" fill="#D8E5F7" ${K}/>`),
   fold:w(`<path d="M18 14h64v74H18z" fill="#fff" ${K}/><path d="M50 14v74" stroke="#2E86DE" stroke-width="4" stroke-dasharray="7 7"/><path d="M28 60q20-22 44-2M72 58l-3-13M72 58l-13 2" fill="none" stroke="#EF8A68" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`),
   fold2:w(`<path d="M50 10l34 34v46H16V44z" fill="#fff" ${K}/><path d="M50 10v80M16 44h68" fill="none" stroke="#2E86DE" stroke-width="4" stroke-dasharray="7 7"/><path d="M50 10l34 34H50zM50 10L16 44h34z" fill="#D8E5F7" ${K}/>`),
   plane:w(`<path d="M6 52L94 12 62 88 44 64z" fill="#fff" ${K}/><path d="M94 12L44 64v24l12-14" fill="#D8E5F7" ${K}/>`),
   throw:w(`<path d="M26 46L94 12 72 74 56 56z" fill="#fff" ${K}/><path d="M94 12L56 56v18l9-9" fill="#D8E5F7" ${K}/><path d="M8 70h26M4 84h34M14 56h12" stroke="#2E86DE" stroke-width="6" stroke-linecap="round"/>`),
   window:w(`<path d="M6 60L94 20 66 88 46 70z" fill="#fff" ${K}/><rect x="52" y="44" width="14" height="14" fill="#7FC8F0" ${k3} transform="rotate(-24 59 51)"/><path d="M20 24l22 18" stroke="#EF8A68" stroke-width="9" stroke-linecap="round"/>`),
   boat:w(`<path d="M50 14l30 46H20z" fill="#fff" ${K}/><path d="M50 14v46" ${k3}/><path d="M4 58h92L76 86H24z" fill="#D8E5F7" ${K}/>`),
   openup:w(`<path d="M10 40l40-22 40 22-40 22z" fill="#fff" ${K}/><path d="M10 40v28l40 22V62zM90 40v28L50 90V62z" fill="#D8E5F7" ${K}/><path d="M34 14L20 4M66 14L80 4" stroke="#EF8A68" stroke-width="6" stroke-linecap="round"/>`),
   badge:w(`<circle cx="50" cy="50" r="40" fill="#7FA6DB" ${K}/><path d="M50 24l8 17 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2z" fill="#FFD84D" ${K}/>`),
   star:w(`<path d="M18 10h64v80H18z" fill="#fff" ${K}/><path d="M50 26l7 15 17 2-12 12 3 17-15-9-15 9 3-17-12-12 17-2z" fill="none" ${K}/>`),
   colorstar:w(`<path d="M18 10h64v80H18z" fill="#fff" ${K}/><path d="M50 26l7 15 17 2-12 12 3 17-15-9-15 9 3-17-12-12 17-2z" fill="#2E86DE" ${K}/>`),
   poster:w(`<rect x="16" y="8" width="68" height="84" fill="#FFF3B8" ${K}/><path d="M28 24h44M28 38h30" stroke="#111" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="66" r="15" fill="#EF8A68" ${k3}/>`),
   poster2:w(`<rect x="16" y="8" width="68" height="84" fill="#D8E5F7" ${K}/><path d="M50 18l8 17 19 2-14 13 4 18-17-9-17 9 4-18-14-13 19-2z" fill="#FFD84D" ${k3}/><path d="M28 80h44" stroke="#111" stroke-width="6" stroke-linecap="round"/>`),
   fallen:w(`<g transform="rotate(24 50 60)"><rect x="22" y="22" width="56" height="66" fill="#FFF3B8" ${K}/><path d="M32 36h36M32 48h24" stroke="#111" stroke-width="5" stroke-linecap="round"/></g><path d="M14 8v22M30 4v14" stroke="#EF8A68" stroke-width="6" stroke-linecap="round"/>`),
   tiny:w(`<rect x="36" y="34" width="28" height="36" fill="#FFF3B8" ${K}/><path d="M42 44h16M42 54h10" stroke="#111" stroke-width="3"/><path d="M8 52h18M92 52H74M18 44l8 8-8 8M82 44l-8 8 8 8" fill="none" stroke="#EF8A68" stroke-width="6" stroke-linecap="round"/>`),
   booth:w(`<path d="M14 40v50M86 40v50" ${K}/><rect x="10" y="58" width="80" height="32" fill="#FFD84D" ${K}/><path d="M6 38l10-26h68l10 26z" fill="#E5484D" ${K}/><path d="M34 12l-4 26M50 12v26M66 12l4 26" stroke="#fff" stroke-width="6"/><path d="M6 38l10-26h68l10 26z" fill="none" ${K}/>`),
   goal:w(`<path d="M10 82V22h80v60" fill="none" ${K}/><path d="M22 22v56M36 22v56M50 22v56M64 22v56M78 22v56M12 38h76M12 54h76M12 70h76" stroke="#8a93a8" stroke-width="2.5"/>`),
   left:w(`<path d="M40 14L8 46l32 32V60q34-4 34 30h16q2-54-50-56z" fill="#FFD84D" ${K}/>`),
   right:w(`<path d="M60 14l32 32-32 32V60q-34-4-34 30H10q-2-54 50-56z" fill="#FFD84D" ${K}/>`),
   straight:w(`<path d="M50 6l36 38H64v48H36V44H14z" fill="#FFD84D" ${K}/>`),
   corner:w(`<path d="M8 8h26v58h58v26H8z" fill="#7B8499" ${K}/><path d="M21 14v66h66" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="9 8"/><circle cx="21" cy="79" r="12" fill="#EF8A68" ${k3}/>`),
   crosswalk:w(`<rect x="4" y="22" width="92" height="56" fill="#7B8499" ${K}/>${[14,32,50,68].map(x=>`<rect x="${x}" y="28" width="11" height="44" fill="#fff"/>`).join('')}`),
   nextto:w(`<rect x="6" y="36" width="40" height="50" fill="#EF8A68" ${K}/><rect x="52" y="24" width="42" height="62" fill="#7FA6DB" ${K}/><path d="M26 22h48M66 12l10 10-10 10" fill="none" stroke="#29965C" stroke-width="6" stroke-linecap="round"/>`),
   across:w(`<rect x="30" y="4" width="40" height="28" fill="#EF8A68" ${K}/><rect x="4" y="38" width="92" height="24" fill="#7B8499" ${K}/><path d="M10 50h80" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/><rect x="30" y="68" width="40" height="28" fill="#7FA6DB" ${K}/>`),
   near:w(`<circle cx="32" cy="56" r="18" fill="#EF8A68" ${K}/><circle cx="68" cy="56" r="18" fill="#7FA6DB" ${K}/>`),
   far:w(`<circle cx="14" cy="56" r="11" fill="#EF8A68" ${K}/><circle cx="86" cy="56" r="11" fill="#7FA6DB" ${K}/><path d="M30 56h40" stroke="#111" stroke-width="5" stroke-dasharray="3 10" stroke-linecap="round"/>`),
   both:w(`<circle cx="36" cy="50" r="28" fill="#FFD84D" ${K}/><circle cx="64" cy="50" r="28" fill="#7FA6DB" fill-opacity=".75" ${K}/>`),
   same:w(`<rect x="10" y="28" width="34" height="44" rx="6" fill="#7FA6DB" ${K}/><rect x="56" y="28" width="34" height="44" rx="6" fill="#7FA6DB" ${K}/>`),
   different:w(`<rect x="8" y="28" width="36" height="44" rx="6" fill="#7FA6DB" ${K}/><path d="M74 24l22 48H52z" fill="#EF8A68" ${K}/>`),
   blank:w(`<rect x="8" y="8" width="84" height="84" rx="10" fill="#fff" ${K}/>`),
   list:w(`<rect x="18" y="8" width="64" height="84" rx="6" fill="#fff" ${K}/>${[28,50,72].map((y,i)=>`<path d="M28 ${y}l5 6 9-12" fill="none" stroke="#29965C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 ${y}h22" stroke="#111" stroke-width="5" stroke-linecap="round"/>`).join('')}`),
   carry:w(`<rect x="22" y="44" width="56" height="42" fill="#D9A066" ${K}/><path d="M22 58h56M50 44v42" ${k3}/><path d="M50 34V8M38 20L50 8l12 12" fill="none" stroke="#EF8A68" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`),
   heavy:w(`<path d="M34 34a16 16 0 1 1 32 0" fill="none" ${K}/><path d="M26 34h48l14 54H12z" fill="#7B8499" ${K}/><text x="50" y="74" font-family="Bangers,Impact" font-size="30" text-anchor="middle" fill="#fff">KG</text>`),
   turn:w(`<path d="M16 44a35 35 0 0 1 62-14M84 56a35 35 0 0 1-62 14" fill="none" stroke="#111" stroke-width="16" stroke-linecap="round"/><path d="M16 44a35 35 0 0 1 62-14M84 56a35 35 0 0 1-62 14" fill="none" stroke="#FFD84D" stroke-width="8" stroke-linecap="round"/><path d="M84 12v24H60zM16 88V64h24z" fill="#FFD84D" ${K}/>`),
   seq1:w(`<circle cx="50" cy="50" r="40" fill="#FFD84D" ${K}/><text x="50" y="70" font-family="Bangers,Impact" font-size="58" text-anchor="middle">1</text>`),
   seq2:w(`<circle cx="50" cy="50" r="40" fill="#EF8A68" ${K}/><text x="50" y="70" font-family="Bangers,Impact" font-size="58" text-anchor="middle">2</text>`),
   seq3:w(`<circle cx="50" cy="50" r="40" fill="#7FA6DB" ${K}/><text x="50" y="70" font-family="Bangers,Impact" font-size="58" text-anchor="middle">3</text>`),
   seqend:w(`<circle cx="50" cy="50" r="40" fill="#8ED19A" ${K}/><path d="M36 78V26l34 14-32 14" fill="#fff" ${K}/>`),
   phone404:w(`<rect x="26" y="6" width="48" height="88" rx="10" fill="#16223F" ${K}/><rect x="33" y="18" width="34" height="58" fill="#D8E5F7" ${k3}/><path d="M42 38l16 18M58 38L42 56" stroke="#E5484D" stroke-width="7" stroke-linecap="round"/>`)
  };})();
