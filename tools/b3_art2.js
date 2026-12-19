/* =================== BOOK 3 ART, UNITS 5 TO 8 (2026-12-19) =================== */
// Temporary flat drawings in the house style (logged in FUTURE-ASSETS.md "Book 3 Units 5 to 8"): full-body park people
// (tall/short/old/young/strong/weak), the friends' own things (bow, headband, glasses, backpack), hard/soft/heavy/light,
// chores, how-often strips, play-date pictures, places (beach, aquarium, pool, shops), half-hour clocks, weather,
// classroom things, spelling words. B2.svg('beach') returns an <svg> (viewBox 200 x 200).
const B3B={};
(function(){
  const O='#1A1A1A',st='stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',s3='stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const F='font-family="Fredoka,system-ui,sans-serif" font-weight="700"';
  const g=(x,y,s,inner,r)=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:''} scale(${s})">${inner}</g>`;
  // sub() leaves a marker that is filled in when the picture is drawn, because some drawings it uses (sofa, table,
  // pillow...) are only added later by tools/b2x_art.js.
  const fill=s=>s.indexOf('@@')<0?s:s.replace(/@@S\|([^|]*)\|([^@]*)@@/g,(m,k,a)=>{const [x,y,w,h]=a.split(',');return `<svg x="${x}" y="${y}" width="${w}" height="${h||w}" viewBox="0 0 200 200">${raw(k)}</svg>`;});
  const raw=k=>Y[k]?fill(Y[k]):B2.svg(k).replace(/^<svg[^>]*>|<\/svg>$/g,'');
  const sub=(k,x,y,w,h)=>`@@S|${k}|${x},${y},${w},${h||w}@@`;
  const Y={};
  // Book 1 drawings that live in CSObj (shared/objects.js), so Book 3 pictures can use them too.
  ['car','marble','balloon','plate','desk','marker','crayon','kite','eraser','pen','glue','ball'].forEach(k=>{if(!B2.has(k)&&window.CSObj){const s=CSObj.svg(k);if(s&&s.length>60)Y[k]=s.replace(/^<svg[^>]*>|<\/svg>$/g,'');}});

  /* ---------- full-body people (U5): feet at `foot`, height h ---------- */
  function fb(o){const H=o.h||170,cx=o.x==null?100:o.x,foot=o.foot||192,kid=o.kid,r=H*(kid?.15:.11),hy=foot-H+r,ny=hy+r*.95,
      hip=foot-H*(kid?.38:.45),tw=H*(kid?.15:.13)*(o.wide||1),sk=o.skin||'#E8A86E',hr=o.hair||'#2A1A12',sh=o.shirt||'#2467C9',pn=o.pants||'#3F699E',
      lw=Math.max(7,H*.06),sy=ny+r*.25;let s='';
    const line=(x1,y1,x2,y2,c,w)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${O}" stroke-width="${w+6}" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    if(o.hs==='long')s+=`<rect x="${cx-r*1.15}" y="${hy-r*.6}" width="${r*2.3}" height="${r*2.6}" rx="${r}" fill="${hr}" ${s3}/>`;
    // legs + shoes
    const lg=tw*.5,shoe=(x)=>`<ellipse cx="${x}" cy="${foot-3}" rx="${lg*.9+3}" ry="${Math.max(5,H*.03)}" fill="${o.shoes||'#3A3A3A'}" ${s3}/>`;
    if(o.skirt){s+=line(cx-lg,hip+H*.1,cx-lg,foot-6,sk,lw*.9)+line(cx+lg,hip+H*.1,cx+lg,foot-6,sk,lw*.9);
      s+=`<path d="M${cx-tw} ${hip-4}h${tw*2}l${tw*.45} ${H*.2}h-${tw*2.9}z" fill="${o.skirt}" ${s3}/>`;}
    else{s+=`<path d="M${cx-tw} ${hip-4}h${tw*2}l${-tw*.08} ${foot-hip-2}h-${tw*.84}l${-tw*.08} ${-(foot-hip-2)*.8}l${-tw*.08} ${(foot-hip-2)*.8}h-${tw*.84}z" fill="${pn}" ${s3}/>`;}
    s+=shoe(cx-lg)+shoe(cx+lg);
    // arms
    const arm=(d)=>{const x0=cx+d*tw*.92;let x1,y1;
      if(o.arms==='up'){x1=cx+d*tw*1.15;y1=hy-r*1.5;}else if(o.arms==='low'){x1=cx+d*tw*.9;y1=foot-H*.12;}else if(o.arms==='run'){x1=cx+d*tw*2;y1=d<0?sy+H*.05:hip-H*.02;}else{x1=cx+d*(tw+H*.05);y1=hip+H*.02;}
      return line(x0,sy+lw*.4,x1,y1,sh,lw*.85)+`<circle cx="${x1}" cy="${y1}" r="${lw*.55}" fill="${sk}" ${s3}/>`;};
    if(o.arms!=='up')s+=arm(-1)+arm(1);
    // body
    s+=`<rect x="${cx-r*.35}" y="${ny-4}" width="${r*.7}" height="${r*.5+6}" fill="${sk}" ${s3}/>`;
    s+=`<path d="M${cx-tw} ${hip}V${sy+r*.3}q0-${r*.45} ${r*.45}-${r*.45}h${tw*2-r*.9}q${r*.45} 0 ${r*.45} ${r*.45}V${hip}z" fill="${sh}" ${s3}/>`;
    if(o.dress)s+=`<path d="M${cx-tw} ${hip-2}h${tw*2}l${tw*.5} ${H*.2}h-${tw*3}z" fill="${sh}" ${s3}/>`;
    if(o.arms==='up')s+=arm(-1)+arm(1);
    // head
    if(o.hs==='bun')s+=`<circle cx="${cx}" cy="${hy-r*1.05}" r="${r*.5}" fill="${hr}" ${s3}/>`;
    if(o.hs==='pony')s+=`<path d="M${cx+r*.8} ${hy-r*.5}q${r*1.1} ${r*.2} ${r*.7} ${r*1.6}q-${r*.3}-${r*.7}-${r*.8}-${r*.9}z" fill="${hr}" ${s3}/>`;
    s+=`<circle cx="${cx}" cy="${hy}" r="${r}" fill="${sk}" ${s3}/>`;
    if(o.hs==='bald')s+=`<path d="M${cx-r*.98} ${hy}q0-${r*.5} ${r*.25}-${r*.6}M${cx+r*.98} ${hy}q0-${r*.5}-${r*.25}-${r*.6}" stroke="${hr}" stroke-width="${r*.3}" fill="none" stroke-linecap="round"/>`;
    else s+=`<path d="M${cx-r*1.04} ${hy+r*.1}A${r*1.04} ${r*1.04} 0 0 1 ${cx+r*1.04} ${hy+r*.1}Q${cx+r*.3} ${hy-r*.55} ${cx-r*1.04} ${hy+r*.1}z" fill="${hr}" ${s3}/>`;
    const e=r*.12;s+=`<circle cx="${cx-r*.35}" cy="${hy+r*.12}" r="${e}" fill="${O}"/><circle cx="${cx+r*.35}" cy="${hy+r*.12}" r="${e}" fill="${O}"/>`;
    if(o.glasses)s+=`<circle cx="${cx-r*.35}" cy="${hy+r*.12}" r="${r*.26}" fill="none" stroke="${o.glasses}" stroke-width="${Math.max(2,r*.09)}"/><circle cx="${cx+r*.35}" cy="${hy+r*.12}" r="${r*.26}" fill="none" stroke="${o.glasses}" stroke-width="${Math.max(2,r*.09)}"/>`;
    if(o.beard)s+=`<path d="M${cx-r*.8} ${hy+r*.35}q${r*.1} ${r*.95} ${r*.8} ${r*.95}t${r*.8}-${r*.95}q-${r*.4} ${r*.25}-${r*.8} ${r*.25}t-${r*.8}-${r*.25}z" fill="${o.beard}" ${s3}/>`;
    s+=o.sad?`<path d="M${cx-r*.3} ${hy+r*.62}q${r*.3}-${r*.25} ${r*.6} 0" stroke="${O}" stroke-width="${Math.max(2.5,r*.1)}" fill="none" stroke-linecap="round"/>`:`<path d="M${cx-r*.32} ${hy+r*.45}q${r*.32} ${r*.35} ${r*.64} 0" stroke="${O}" stroke-width="${Math.max(2.5,r*.1)}" fill="none" stroke-linecap="round"/>`;
    s+=`<circle cx="${cx-r*.62}" cy="${hy+r*.42}" r="${r*.17}" fill="#F28C8C" opacity=".45"/><circle cx="${cx+r*.62}" cy="${hy+r*.42}" r="${r*.17}" fill="#F28C8C" opacity=".45"/>`;
    if(o.cane)s+=`<path d="M${cx+tw+H*.07} ${hip+H*.02}V${foot}" stroke="#8B5A2B" stroke-width="${lw*.6}" stroke-linecap="round"/><path d="M${cx+tw+H*.07} ${hip+H*.02}q0-${H*.06}-${H*.05}-${H*.05}" stroke="#8B5A2B" stroke-width="${lw*.6}" fill="none" stroke-linecap="round"/>`;
    if(o.bar==='up'){const by=hy-r*1.5;s+=`<path d="M${cx-tw*3.2} ${by}H${cx+tw*3.2}" stroke="#5F6B7A" stroke-width="${lw*.6}" stroke-linecap="round"/>`+[-1,1].map(d=>`<rect x="${cx+d*tw*2.6-r*.35}" y="${by-r*.9}" width="${r*.7}" height="${r*1.8}" rx="4" fill="#3A3A3A" ${s3}/>`).join('');}
    if(o.bar==='low'){const by=foot-H*.12;s+=`<path d="M${cx-tw*3} ${by}H${cx+tw*3}" stroke="#5F6B7A" stroke-width="${lw*.6}" stroke-linecap="round"/>`+[-1,1].map(d=>`<rect x="${cx+d*tw*2.5-r*.4}" y="${by-r}" width="${r*.8}" height="${r*2}" rx="4" fill="#3A3A3A" ${s3}/>`).join('')+
      `<path d="M${cx+r*1.2} ${hy-r*.2}q${r*.3} ${r*.4} 0 ${r*.6}q-${r*.3}-${r*.2} 0-${r*.6}z" fill="#8EC5F0" ${s3}/><path d="M${cx-r*1.4} ${hy+r*.1}q${r*.3} ${r*.4} 0 ${r*.6}q-${r*.3}-${r*.2} 0-${r*.6}z" fill="#8EC5F0" ${s3}/>`;}
    if(o.arms==='run')s+=`<path d="M${cx-tw*2.6} ${hy+r*.2}h-${r}M${cx-tw*2.6} ${hy+r*1.2}h-${r*1.4}M${cx-tw*2.6} ${hip}h-${r}" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>`;
    return s;}
  B3B.fb=fb;
  // the park people (fictional): name -> look. h = height in a 200 box.
  const PPL={Mark:{h:184,shirt:'#2467C9',pants:'#3F3F5A'},June:{h:122,hs:'bun',hair:'#2A1A12',shirt:'#FF8C1A',pants:'#2C4A85'},
    Lucy:{h:126,hs:'long',hair:'#6B3E1E',shirt:'#E06A98',skirt:'#8E44AD'},Amy:{h:182,hs:'long',hair:'#3B2418',shirt:'#FFC83D',skirt:'#2C8C99'},
    Tom:{h:128,shirt:'#29965C',pants:'#5F6B7A',hair:'#6B3E1E',beard:'#6B3E1E'},Ben:{h:174,shirt:'#E53935',pants:'#3F699E',hair:'#1A1A1A',glasses:'#3A3A3A'},
    Sam:{kid:1,h:98,shirt:'#7CCB5A',pants:'#3F699E',hair:'#3B2418'},Kim:{kid:1,h:118,hs:'pony',hair:'#1A1A1A',shirt:'#8E44AD',skirt:'#FFC83D'}};
  B3B.PPL=PPL;
  const lab=(t,x,y,fs)=>`<text x="${x}" y="${y}" text-anchor="middle" ${F} font-size="${fs||22}" fill="#16223F">${t}</text>`;
  // single person with a name under the feet
  Object.keys(PPL).forEach(n=>{Y['p_'+n]=fb(Object.assign({},PPL[n],{h:PPL[n].h*.95+(PPL[n].kid?30:0)}));Y['n_'+n]=fb(Object.assign({},PPL[n],{h:PPL[n].h*.88,foot:174}))+lab(n,100,198,24);});
  const harrow=(x,y1,y2)=>`<path d="M${x} ${y1}V${y2}" stroke="#EF8A68" stroke-width="7"/><path d="M${x-12} ${y1+14}l12-14 12 14M${x-12} ${y2-14}l12 14 12-14" fill="none" stroke="#EF8A68" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  Object.assign(Y,{
    tall:fb({h:186,x:86,shirt:'#2467C9',pants:'#3F3F5A'})+harrow(170,8,192),
    short:fb({h:104,x:86,hs:'bun',shirt:'#FF8C1A',pants:'#2C4A85'})+harrow(170,90,192),
    old:fb({h:176,x:92,hs:'bald',hair:'#D9D9D9',shirt:'#8E6E53',pants:'#5F6B7A',glasses:'#3A3A3A',beard:'#EDEDED',cane:1}),
    young:fb({kid:1,h:118,x:100,shirt:'#7CCB5A',pants:'#3F699E',hair:'#3B2418'})+`<circle cx="160" cy="60" r="22" fill="#FF6B9A" ${s3}/><path d="M160 82q-4 40 6 100" fill="none" stroke="#1A1A1A" stroke-width="3"/>`,
    strong:fb({h:170,arms:'up',bar:'up',shirt:'#E53935',pants:'#3F3F5A',hair:'#1A1A1A'}),
    weak:fb({h:170,arms:'low',bar:'low',sad:1,shirt:'#5FA8E6',pants:'#5F6B7A',hair:'#6B3E1E'}),
    man:fb({h:184,shirt:'#29965C',pants:'#3F3F5A',hair:'#3B2418',beard:'#3B2418'}),
    woman:fb({h:180,hs:'long',hair:'#6B3E1E',shirt:'#E06A98',skirt:'#8E44AD'}),
    boy:fb({kid:1,h:150,shirt:'#FFC83D',pants:'#3F699E',hair:'#1A1A1A'}),
    girl:fb({kid:1,h:150,hs:'pony',hair:'#3B2418',shirt:'#8E44AD',skirt:'#FF8FB8'}),
  });
  /* ---------- the friends' own things (U5L3), drawn big in their approved colours ---------- */
  Object.assign(Y,{
    bow:`<path d="M100 100L28 50q-18 50 0 100z" fill="#FD648A" ${st}/><path d="M100 100l72-50q18 50 0 100z" fill="#FD648A" ${st}/><path d="M40 70q10 30 0 60M160 70q-10 30 0 60" stroke="#FFC0D2" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="84" y="80" width="32" height="40" rx="12" fill="#FD3E6F" ${st}/>`,
    headband:`<path d="M30 150q0-110 70-110t70 110" fill="none" stroke="#1A1A1A" stroke-width="30" stroke-linecap="round"/><path d="M30 150q0-110 70-110t70 110" fill="none" stroke="#914FA8" stroke-width="20" stroke-linecap="round"/>`+
      [0,72,144,216,288].map(a=>`<ellipse cx="142" cy="58" rx="13" ry="22" fill="#FFC83D" ${s3} transform="rotate(${a} 142 78)"/>`).join('')+`<circle cx="142" cy="78" r="11" fill="#FF8C1A" ${s3}/>`,
    glasses:`<circle cx="58" cy="104" r="40" fill="#EAF4FF" ${st}/><circle cx="142" cy="104" r="40" fill="#EAF4FF" ${st}/><circle cx="58" cy="104" r="40" fill="none" stroke="#2467C9" stroke-width="12"/><circle cx="142" cy="104" r="40" fill="none" stroke="#2467C9" stroke-width="12"/><path d="M90 100q10-12 20 0" fill="none" stroke="#2467C9" stroke-width="10" stroke-linecap="round"/><path d="M18 96L4 70M182 96l14-26" stroke="#2467C9" stroke-width="10" stroke-linecap="round"/><path d="M40 86q10-8 22-6M124 86q10-8 22-6" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    backpack:`<path d="M70 44q0-26 30-26t30 26" fill="none" stroke="#1A1A1A" stroke-width="10"/><rect x="40" y="40" width="120" height="146" rx="34" fill="#FDBF1C" ${st}/><rect x="60" y="112" width="80" height="58" rx="14" fill="#F0A800" ${st}/><path d="M60 132h80" ${s3}/><rect x="92" y="124" width="16" height="12" rx="3" fill="#0C57C8" ${s3}/><path d="M56 70q44-20 88 0" fill="none" stroke="#0C57C8" stroke-width="8" stroke-linecap="round"/>`,
    nice:`<path d="M60 186V96h-30v90zM70 96l40-70q20 0 16 30l-6 30h50q18 0 14 18l-12 64q-4 18-22 18H70z" fill="#FDB26B" ${st}/><path d="M30 96h30v90H30z" fill="#1E6FD9" ${st}/>`,
  });
  /* ---------- hard, soft, heavy, light (U5L4) ---------- */
  const knock=`<path d="M150 40l14-14M164 62h20M150 84l14 14" stroke="#EF8A68" stroke-width="8" stroke-linecap="round"/>`;
  Object.assign(Y,{
    rock:`<path d="M24 160q-10-50 30-80q30-30 70-20q46 12 54 60q6 40-30 52H46q-18 0-22-12z" fill="#9AA5B1" ${st}/><path d="M70 100q20-10 36 0M120 140q16-6 30 4" fill="none" ${s3}/>`,
    hard:sub('marble',10,40,140)+knock,
    soft:sub('pillow',10,30,180)+`<path d="M80 92q20 26 40 0" fill="none" stroke="#1A1A1A" stroke-width="5" stroke-linecap="round"/><path d="M96 18v30M84 34l12 14 12-14" fill="none" stroke="#EF8A68" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
    heavy:sub('sofa',0,50,170)+`<path d="M178 30v120M164 136l14 16 14-16" fill="none" stroke="#EF8A68" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 196h150" stroke="#8C97A6" stroke-width="6" stroke-linecap="round" stroke-dasharray="14 10"/>`,
    light:sub('balloon',20,0,160)+`<path d="M176 170V40M162 56l14-16 14 16" fill="none" stroke="#EF8A68" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
    'big box':`<rect x="20" y="66" width="160" height="120" rx="6" fill="#C98B4E" ${st}/><path d="M20 96h160M100 66v30" ${st}/>`+`<rect x="40" y="20" width="120" height="22" rx="4" fill="#1E6FD9" ${s3}/><rect x="34" y="42" width="132" height="24" rx="4" fill="#E53935" ${s3}/>`,
  });
  /* ---------- chores (U6): a small scene for each ---------- */
  const drop=(x,y,s)=>`<path d="M${x} ${y}q${8*s} ${12*s} 0 ${18*s}q-${8*s}-${6*s} 0-${18*s}z" fill="#5FA8E6" ${s3}/>`;
  const bub=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#EAF4FF" stroke="#5FA8E6" stroke-width="3"/>`;
  const spark=(x,y,s)=>`<path d="M${x} ${y-14*s}l${4*s} ${10*s} ${10*s} ${4*s}-${10*s} ${4*s}-${4*s} ${10*s}-${4*s}-${10*s}-${10*s}-${4*s} ${10*s}-${4*s}z" fill="#FFC83D" ${s3}/>`;
  const dog=`<ellipse cx="0" cy="16" rx="34" ry="22" fill="#E1A04A" ${s3}/><circle cx="24" cy="-14" r="20" fill="#E1A04A" ${s3}/><path d="M12 -30q-10 0-10 20" fill="#8B5A2B" ${s3}/><circle cx="30" cy="-16" r="3" fill="#1A1A1A"/><circle cx="42" cy="-10" r="4" fill="#1A1A1A"/><path d="M-34 10q-14-8-10-20" fill="none" stroke="#1A1A1A" stroke-width="5" stroke-linecap="round"/><path d="M-20 36v10M14 36v10" stroke="#1A1A1A" stroke-width="6" stroke-linecap="round"/>`;
  const plant=(x,y,s)=>g(x,y,s,`<path d="M-24 0h48l-8 40h-32z" fill="#C9673F" ${s3}/><path d="M0 0q-4-30-30-40q20 30 30 40zM0 0q4-34 30-44q-16 30-30 44zM0 0v-50" fill="#2EA44F" ${s3}/>`);
  const can=(x,y,s)=>g(x,y,s,`<path d="M-30 -24h52v54h-52z" fill="#5FA8E6" ${s3}/><path d="M22 -14l38-26" stroke="#1A1A1A" stroke-width="12" stroke-linecap="round"/><path d="M22 -14l38-26" stroke="#5FA8E6" stroke-width="6" stroke-linecap="round"/><path d="M-30 -14q-20 0-20 16t20 16" fill="none" stroke="#1A1A1A" stroke-width="6"/>`);
  const bin=(x,y,s)=>g(x,y,s,`<path d="M-34 -30h68l-8 78h-52z" fill="#5F6B7A" ${s3}/><rect x="-40" y="-42" width="80" height="14" rx="5" fill="#3A3A3A" ${s3}/><path d="M-14 -20v54M0 -20v54M14 -20v54" stroke="#8C97A6" stroke-width="4"/>`);
  const broom=`<path d="M150 14L86 126" stroke="#1A1A1A" stroke-width="12" stroke-linecap="round"/><path d="M150 14L86 126" stroke="#C98B4E" stroke-width="6" stroke-linecap="round"/><path d="M74 118l34 20-26 50-48-28z" fill="#FFC83D" ${st}/><path d="M60 168l10-20M72 176l12-22M48 160l10-18" ${s3}/>`;
  Object.assign(Y,{
    'make my bed':sub('bed',0,20,200)+spark(40,40,1.2)+spark(168,50,1),
    'clean my room':`<rect x="96" y="100" width="96" height="86" rx="8" fill="#FF8C1A" ${st}/><path d="M96 124h96" ${s3}/>`+sub('teddy bear',4,70,100)+sub('ball',64,10,70)+`<path d="M110 50q40-20 50 40M150 80l10 12 10-14" fill="none" stroke="#EF8A68" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
    'do laundry':`<rect x="30" y="20" width="130" height="164" rx="14" fill="#fff" ${st}/><path d="M30 54h130" ${s3}/><circle cx="56" cy="38" r="6" fill="#E53935" ${s3}/><circle cx="76" cy="38" r="6" fill="#7CCB5A" ${s3}/><circle cx="95" cy="118" r="44" fill="#8EC5F0" ${st}/><path d="M66 118q14-20 30 0t30 0" fill="none" stroke="#E06A98" stroke-width="9" stroke-linecap="round"/><path d="M70 136q14-14 26 0t24 0" fill="none" stroke="#FFC83D" stroke-width="8" stroke-linecap="round"/>`+bub(150,40,9)+bub(170,62,6),
    'walk the dog':g(120,138,1.5,dog)+`<path d="M24 24q30 40 96 66" fill="none" stroke="#E53935" stroke-width="6" stroke-linecap="round"/><circle cx="24" cy="24" r="14" fill="#FDB26B" ${s3}/><path d="M30 190l10-6M60 192l10-6" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>`,
    'set the table':sub('table',0,60,200)+sub('plate',60,24,80)+sub('fork',22,24,70)+sub('spoon',116,26,70)+sub('cup',150,10,56),
    'wash the dishes':`<path d="M14 90h172l-14 80q-2 16-18 16H46q-16 0-18-16z" fill="#B9C3D1" ${st}/><path d="M150 90V44q0-16-16-16h-20" fill="none" stroke="#1A1A1A" stroke-width="10" stroke-linecap="round"/><path d="M150 90V44q0-16-16-16h-20" fill="none" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>`+drop(114,40,1)+sub('plate',40,54,90)+bub(46,82,12)+bub(70,74,9)+bub(140,80,12)+bub(120,70,7)+bub(160,74,8),
    'sweep the floor':broom+`<path d="M120 182q12-14 24-6q14-10 22 2q12-4 18 8z" fill="#C9B79C" ${s3}/><path d="M10 192h180" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>`,
    'take out the garbage':bin(140,120,1.4)+`<path d="M24 120q-6-40 20-50q24-6 30 20q6 34-20 40q-24 4-30-10z" fill="#3A3A3A" ${s3}/><path d="M44 70l-4-14 12 4" fill="none" stroke="#1A1A1A" stroke-width="5" stroke-linecap="round"/><path d="M76 110h30M96 98l12 12-12 12" fill="none" stroke="#EF8A68" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
    'water the plants':plant(150,140,1.3)+can(60,80,1.1)+drop(128,70,.9)+drop(142,90,.9)+drop(118,98,.9),
    'wash the car':sub('car',0,50,190)+bub(40,60,12)+bub(70,46,9)+bub(150,58,12)+bub(120,40,8)+`<rect x="150" y="10" width="40" height="28" rx="8" fill="#FFC83D" ${s3}/>`+drop(160,100,1)+drop(40,110,1),
    'clean up':`<rect x="96" y="100" width="96" height="86" rx="8" fill="#FF8C1A" ${st}/><path d="M96 124h96" ${s3}/>`+sub('ball',20,110,74)+sub('kite',10,10,90)+spark(150,50,1.2),
  });
  // how often: Monday to Friday, ticked or crossed (always / sometimes / never)
  const week=(on)=>{let s=`<rect x="6" y="56" width="188" height="88" rx="14" fill="#fff" ${st}/>`;['M','T','W','T','F'].forEach((d,i)=>{const x=26+i*37,t=on[i];
      s+=`<text x="${x}" y="84" text-anchor="middle" ${F} font-size="20" fill="#16223F">${d}</text><circle cx="${x}" cy="112" r="15" fill="${t?'#7CCB5A':'#FFE1E1'}" ${s3}/>`+(t?`<path d="M${x-7} ${112}l5 6 10-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M${x-6} 106l12 12M${x+6} 106l-12 12" stroke="#E53935" stroke-width="5" stroke-linecap="round"/>`);});return s;};
  Object.assign(Y,{always:week([1,1,1,1,1]),sometimes:week([1,0,1,0,0]),never:week([0,0,0,0,0])});
  /* ---------- school day + play date (U6L1, U6L3, U6L4) ---------- */
  const school=(x,y,s)=>g(x,y,s,`<rect x="-60" y="-30" width="120" height="76" fill="#F6D48F" ${st}/><path d="M-70 -28L0 -70l70 42z" fill="#E53935" ${st}/><rect x="-14" y="10" width="28" height="36" fill="#8B5A2B" ${s3}/><rect x="-46" y="-10" width="22" height="20" fill="#8EC5F0" ${s3}/><rect x="24" y="-10" width="22" height="20" fill="#8EC5F0" ${s3}/><circle cx="0" cy="-36" r="10" fill="#FFC83D" ${s3}/><path d="M0 -64v-34" stroke="#1A1A1A" stroke-width="4"/><path d="M0 -98h28l-6 8 6 8H0z" fill="#1E6FD9" ${s3}/><rect x="-30" y="-24" width="60" height="14" rx="3" fill="#fff" ${s3}/><text x="0" y="-13" text-anchor="middle" ${F} font-size="12" fill="#16223F">SCHOOL</text>`);
  const house=(x,y,s,open)=>g(x,y,s,`<rect x="-50" y="-20" width="100" height="70" fill="#FFE1C4" ${st}/><path d="M-62 -18L0 -64l62 46z" fill="#1E6FD9" ${st}/><rect x="-16" y="10" width="32" height="40" fill="${open?'#3A2A1A':'#8B5A2B'}" ${s3}/>${open?`<path d="M16 10l16 8v38l-16-6z" fill="#8B5A2B" ${s3}/>`:''}<rect x="-42" y="-4" width="20" height="18" fill="#8EC5F0" ${s3}/><rect x="22" y="-4" width="20" height="18" fill="#8EC5F0" ${s3}/>`);
  const sun=(x,y,r,c)=>`<g>${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<path d="M${x+Math.cos(a)*r*1.3} ${y+Math.sin(a)*r*1.3}L${x+Math.cos(a)*r*1.7} ${y+Math.sin(a)*r*1.7}" stroke="${c||'#FFC83D'}" stroke-width="6" stroke-linecap="round"/>`;}).join('')}<circle cx="${x}" cy="${y}" r="${r}" fill="${c||'#FFC83D'}" ${s3}/></g>`;
  Object.assign(Y,{
    'before school':`<rect x="0" y="0" width="200" height="200" rx="20" fill="#FFF3D6"/>`+sun(40,50,18,'#FFB25C')+school(128,124,.85)+`<path d="M20 160h60M66 148l14 12-14 12" fill="none" stroke="#EF8A68" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
    'after school':`<rect x="0" y="0" width="200" height="200" rx="20" fill="#E3F2FF"/>`+sun(160,46,16,'#FFC83D')+school(64,124,.85)+`<path d="M118 160h64M168 148l14 12-14 12" fill="none" stroke="#EF8A68" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
    'come over':house(100,108,1.4,1)+`<path d="M60 188h80" stroke="#E53935" stroke-width="10" stroke-linecap="round"/>`+g(160,40,.5,`<path d="M0 30q-44-30-30-56q12-18 30 0q18-18 30 0q14 26-30 56z" fill="#FF6B9A" ${s3}/>`),
    'on Saturday':`<rect x="24" y="30" width="152" height="150" rx="14" fill="#fff" ${st}/><rect x="24" y="30" width="152" height="44" rx="14" fill="#E53935" ${st}/><path d="M60 18v24M140 18v24" stroke="#1A1A1A" stroke-width="9" stroke-linecap="round"/><text x="100" y="64" text-anchor="middle" ${F} font-size="28" fill="#fff">SAT</text>`+spark(100,128,3),
    "don't run":fb({kid:1,h:150,x:100,arms:'run',shirt:'#FFC83D',pants:'#3F699E',hair:'#1A1A1A',foot:186})+`<circle cx="100" cy="100" r="88" fill="none" stroke="#E53935" stroke-width="12"/><path d="M38 38l124 124" stroke="#E53935" stroke-width="12" stroke-linecap="round"/>`,
    "don't jump":sub('sofa',10,110,180,90)+fb({kid:1,h:118,x:100,arms:'up',shirt:'#E06A98',skirt:'#8E44AD',hs:'pony',hair:'#3B2418',foot:120})+`<path d="M70 132q30 10 60 0" fill="none" stroke="#8C97A6" stroke-width="5" stroke-dasharray="6 8"/><circle cx="100" cy="100" r="88" fill="none" stroke="#E53935" stroke-width="12"/><path d="M38 38l124 124" stroke="#E53935" stroke-width="12" stroke-linecap="round"/>`,
    no:`<circle cx="100" cy="100" r="80" fill="#E53935" ${st}/><path d="M66 66l68 68M134 66l-68 68" stroke="#fff" stroke-width="18" stroke-linecap="round"/>`,
    ready:`<circle cx="100" cy="100" r="80" fill="#7CCB5A" ${st}/><path d="M60 102l28 28 54-60" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`,
    'not yet':`<circle cx="100" cy="100" r="80" fill="#FFC83D" ${st}/><path d="M100 50v54l32 20" fill="none" stroke="#1A1A1A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`,
  });
  /* ---------- places (U7) ---------- */
  const bld=(wall,roof,icon)=>`<rect x="22" y="60" width="156" height="126" fill="${wall}" ${st}/><path d="M14 64h172l-12 -26H26z" fill="${roof}" ${st}/><rect x="44" y="80" width="112" height="52" rx="10" fill="#fff" ${st}/>${g(100,106,.46,icon)}<rect x="82" y="146" width="36" height="40" fill="#8B5A2B" ${s3}/><rect x="36" y="148" width="30" height="24" fill="#8EC5F0" ${s3}/><rect x="134" y="148" width="30" height="24" fill="#8EC5F0" ${s3}/>`;
  const fish=(c)=>`<path d="M-30 0q20-26 50-6l16-14v40l-16-14q-30 20-50-6z" fill="${c}" ${s3}/><circle cx="-16" cy="-4" r="4" fill="#1A1A1A"/>`;
  const IC={
    book:`<path d="M0 -24q-24-14-50-8v62q26-6 50 8q24-14 50-8v-62q-26-6-50 8z" fill="#fff" ${s3}/><path d="M0 -24v62" ${s3}/><path d="M-50 30v8q26-6 50 8q24-14 50-8v-8" fill="#1E6FD9" ${s3}/>`,
    med:`<rect x="-30" y="-30" width="60" height="78" rx="10" fill="#fff" ${s3}/><rect x="-34" y="-46" width="68" height="20" rx="6" fill="#2EA44F" ${s3}/><path d="M-8 -6h16v14h14v16h-14v14h-16v-14h-14v-16h14z" fill="#2EA44F" ${s3}/>`,
    bread:`<path d="M-56 10q0-40 56-40t56 40q0 26-24 26h-64q-24 0-24-26z" fill="#E3A857" ${s3}/><path d="M-26 -12l-8 26M0 -18v28M26 -12l8 26" stroke="#B5703C" stroke-width="6" stroke-linecap="round"/>`,
    hair:`<circle cx="-30" cy="22" r="13" fill="none" stroke="#1A1A1A" stroke-width="7"/><circle cx="-4" cy="30" r="13" fill="none" stroke="#1A1A1A" stroke-width="7"/><path d="M-22 12l40-50M-10 18l-8-56" stroke="#8C97A6" stroke-width="9" stroke-linecap="round"/><rect x="22" y="-40" width="18" height="76" rx="4" fill="#E06A98" ${s3}/><path d="M40 -32h12M40 -20h12M40 -8h12M40 4h12M40 16h12" stroke="#1A1A1A" stroke-width="4"/>`,
    coffee:`<path d="M-36 -20h60v34q0 26-30 26t-30-26z" fill="#fff" ${s3}/><path d="M24 -10q24 0 22 18t-26 16" fill="none" stroke="#1A1A1A" stroke-width="6"/><path d="M-30 -14h48v8h-48z" fill="#8B5A2B"/><path d="M-20 -32q-6-10 0-20M-2 -32q-6-10 0-20" fill="none" stroke="#B9C3D1" stroke-width="5" stroke-linecap="round"/>`,
    flower:[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-24" rx="14" ry="22" fill="#FF6B9A" ${s3} transform="rotate(${a})"/>`).join('')+`<circle cx="0" cy="0" r="14" fill="#FFC83D" ${s3}/><path d="M0 14v34" stroke="#2EA44F" stroke-width="7"/>`,
  };
  Object.assign(Y,{
    beach:`<rect x="4" y="4" width="192" height="192" rx="20" fill="#CDEBFF" ${st}/><path d="M4 110q48-14 96 0t96 0v40H4z" fill="#3E8EDB"/><path d="M4 140q60-20 192 0v36q0 20-20 20H24q-20 0-20-20z" fill="#F6D48F" ${s3}/>`+sun(156,46,18)+`<path d="M60 170L80 70" stroke="#1A1A1A" stroke-width="6"/><path d="M30 84q50-50 100-4z" fill="#E53935" ${s3}/><path d="M56 70q10-20 24-24" fill="none" stroke="#fff" stroke-width="5"/><path d="M130 176l10-20h24l10 20z" fill="#FFC83D" ${s3}/>`,
    aquarium:`<rect x="10" y="30" width="180" height="150" rx="16" fill="#5FA8E6" ${st}/><rect x="22" y="42" width="156" height="126" rx="10" fill="#9FD3F5"/>`+g(70,86,.9,fish('#FF8C1A'))+g(140,128,.7,fish('#FFC83D'))+g(130,70,.5,fish('#E06A98'))+`<path d="M40 168q-6-30 6-50M56 168q8-26-4-44M160 168q-8-24 4-40" fill="none" stroke="#2EA44F" stroke-width="7" stroke-linecap="round"/><circle cx="96" cy="60" r="5" fill="none" stroke="#fff" stroke-width="3"/><circle cx="104" cy="48" r="4" fill="none" stroke="#fff" stroke-width="3"/>`,
    pool:`<rect x="4" y="40" width="192" height="140" rx="10" fill="#fff" ${st}/><rect x="20" y="56" width="160" height="108" rx="6" fill="#5FC6F0" ${s3}/><path d="M20 92h160M20 128h160" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/><path d="M150 30v54M172 30v54M150 46h22M150 66h22" stroke="#8C97A6" stroke-width="7" stroke-linecap="round"/><circle cx="64" cy="112" r="24" fill="none" stroke="#1A1A1A" stroke-width="18"/><circle cx="64" cy="112" r="24" fill="none" stroke="#E53935" stroke-width="12" stroke-dasharray="19 19"/>`,
    bookstore:bld('#9AD0F5','#1E6FD9',IC.book),
    pharmacy:bld('#E3F6E8','#2EA44F',IC.med),
    bakery:bld('#FFE1C4','#C9673F',IC.bread),
    'hair salon':bld('#FFD1E0','#E06A98',IC.hair),
    'coffee shop':bld('#E9C98A','#8B5A2B',IC.coffee),
    'flower shop':bld('#FFF3C4','#7CCB5A',IC.flower),
  });
  // things a group carries home (U7L2 clues)
  Object.assign(Y,{'c_bookstore':g(100,100,1.8,IC.book),'c_pharmacy':g(100,100,1.6,IC.med),'c_bakery':g(100,100,1.6,IC.bread),'c_hair salon':g(100,100,1.6,IC.hair),'c_coffee shop':g(100,100,1.7,IC.coffee),'c_flower shop':g(100,100,1.6,IC.flower),
    'c_beach':`<path d="M60 186l16-60h48l16 60z" fill="#FFC83D" ${st}/><path d="M80 126q20-40 40 0" fill="none" stroke="#1A1A1A" stroke-width="7"/><path d="M130 30l-30 96" stroke="#1A1A1A" stroke-width="8" stroke-linecap="round"/><path d="M120 24l28 8-6 20-28-8z" fill="#E53935" ${s3}/>`,
    'c_aquarium':g(100,100,2.3,fish('#FF8C1A')),'c_pool':`<circle cx="100" cy="100" r="62" fill="none" stroke="#1A1A1A" stroke-width="42"/><circle cx="100" cy="100" r="62" fill="none" stroke="#E53935" stroke-width="34" stroke-dasharray="48.7 48.7"/><circle cx="100" cy="100" r="62" fill="none" stroke="#fff" stroke-width="34" stroke-dasharray="48.7 48.7" stroke-dashoffset="48.7"/>`});
  /* ---------- clocks with half hours (U7L3) ---------- */
  const clk=(h,m)=>{const ha=((h%12)+m/60)*30*Math.PI/180,ma=m*6*Math.PI/180;let s=`<circle cx="100" cy="92" r="76" fill="#fff" ${st}/>`;
    for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=`<path d="M${100+Math.sin(a)*64} ${92-Math.cos(a)*64}L${100+Math.sin(a)*(i%3?58:52)} ${92-Math.cos(a)*(i%3?58:52)}" stroke="#1A1A1A" stroke-width="${i%3?3:6}" stroke-linecap="round"/>`;}
    s+=`<path d="M100 92L${100+Math.sin(ha)*36} ${92-Math.cos(ha)*36}" stroke="#E53935" stroke-width="10" stroke-linecap="round"/><path d="M100 92L${100+Math.sin(ma)*56} ${92-Math.cos(ma)*56}" stroke="#1E6FD9" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="92" r="7" fill="#1A1A1A"/>`;
    return s+`<rect x="56" y="164" width="88" height="34" rx="10" fill="#16223F"/><text x="100" y="190" text-anchor="middle" ${F} font-size="26" fill="#fff">${h}:${m<10?'0'+m:m}</text>`;};
  B3B.clk=clk;
  Object.assign(Y,{"five o'clock":clk(5,0),'four thirty':clk(4,30),'twelve thirty':clk(12,30),'two thirty':clk(2,30),"three o'clock":clk(3,0),'six thirty':clk(6,30)});
  /* ---------- weather (U7L4): sunny / rainy / snowy are Book 2 drawings ---------- */
  const cloud=(x,y,s,c)=>g(x,y,s,`<path d="M-60 20q-20 0-20-20t24-22q4-30 36-30q28 0 36 24q30-6 38 18q20 2 20 16t-22 14z" fill="${c||'#fff'}" ${st}/>`);
  Object.assign(Y,{
    cloudy:`<rect x="4" y="4" width="192" height="192" rx="20" fill="#DCE6F0"/>`+cloud(70,70,.9,'#fff')+cloud(120,120,1.1,'#C9D3DE'),
    windy:`<rect x="4" y="4" width="192" height="192" rx="20" fill="#E3F2FF"/><path d="M60 186q0-60 10-90" stroke="#8B5A2B" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M70 96q30-40 76-30q-20 30-76 30zM70 110q40-6 70 20q-40 10-70-20z" fill="#2EA44F" ${s3}/><path d="M20 40h80q20 0 16-16M16 70h110q22 0 20 20M110 150h70q16 0 14-16" fill="none" stroke="#5FA8E6" stroke-width="7" stroke-linecap="round"/>`,
    stormy:`<rect x="4" y="4" width="192" height="192" rx="20" fill="#5F6B7A"/>`+cloud(104,70,1.2,'#8C97A6')+`<path d="M104 96l-22 40h22l-14 44 40-58h-24l16-26z" fill="#FFC83D" ${s3}/>`+[[40,130],[60,160],[150,130],[166,164]].map(([x,y])=>`<path d="M${x} ${y}l-6 14" stroke="#9FD3F5" stroke-width="6" stroke-linecap="round"/>`).join(''),
  });
  /* ---------- things we use (U8) ---------- */
  Object.assign(Y,{
    dictionary:`<rect x="40" y="16" width="120" height="170" rx="8" fill="#E53935" ${st}/><rect x="52" y="16" width="16" height="170" fill="#B71C1C" ${s3}/><rect x="80" y="46" width="66" height="44" rx="6" fill="#FFC83D" ${s3}/><text x="113" y="78" text-anchor="middle" ${F} font-size="26" fill="#16223F">ABC</text><path d="M160 26h10v150h-10" fill="#fff" ${s3}/>`,
    calculator:`<rect x="40" y="14" width="120" height="172" rx="14" fill="#5F6B7A" ${st}/><rect x="54" y="28" width="92" height="38" rx="6" fill="#CDEBD2" ${s3}/><text x="138" y="58" text-anchor="end" ${F} font-size="26" fill="#16223F">123</text>`+Array.from({length:12},(_,i)=>`<rect x="${56+(i%3)*30}" y="${78+Math.floor(i/3)*26}" width="24" height="20" rx="5" fill="${i===11?'#FF8C1A':'#fff'}" ${s3}/>`).join(''),
    stapler:`<path d="M20 150h160v20H20z" fill="#3A3A3A" ${st}/><path d="M24 146q0-50 40-54h110q10 0 10 12v18q0 10-10 10H40z" fill="#E53935" ${st}/><path d="M150 152v-10" ${s3}/><circle cx="40" cy="152" r="8" fill="#8C97A6" ${s3}/>`,
    globe:`<path d="M60 186h80M100 186v-20" stroke="#1A1A1A" stroke-width="10" stroke-linecap="round"/><path d="M100 166v0" /><path d="M36 100a70 70 0 0 0 128 30" fill="none" stroke="#C98B4E" stroke-width="10" stroke-linecap="round"/><circle cx="100" cy="88" r="64" fill="#5FA8E6" ${st}/><path d="M60 60q20-20 40-6t30 0 10 30-20 20-10 30-30 0-14-30-14-20z" fill="#7CCB5A" ${s3}/><path d="M130 110q14-6 20 6t-10 20-14-10z" fill="#7CCB5A" ${s3}/>`,
    tablet:`<rect x="30" y="20" width="140" height="170" rx="18" fill="#3A3A3A" ${st}/><rect x="42" y="34" width="116" height="134" rx="6" fill="#8EC5F0"/>`+sun(76,74,12)+`<path d="M42 168l40-44 30 30 20-20 26 34z" fill="#7CCB5A"/><circle cx="100" cy="178" r="5" fill="#fff"/>`,
    folder:`<path d="M20 50h56l12 14h92v116H20z" fill="#FFB25C" ${st}/><path d="M20 80h160v100H20z" fill="#FFC83D" ${st}/>`,
    bookshelf:`<rect x="30" y="10" width="140" height="184" rx="6" fill="#B5703C" ${st}/><rect x="42" y="22" width="116" height="160" fill="#8B5A2B"/><path d="M42 74h116M42 128h116" stroke="#1A1A1A" stroke-width="6"/>`+[[46,'#E53935'],[62,'#1E6FD9'],[78,'#2EA44F'],[96,'#FFC83D']].map(([x,c])=>`<rect x="${x}" y="32" width="14" height="40" rx="2" fill="${c}" ${s3}/>`).join('')+[[100,'#8E44AD'],[116,'#FF8C1A'],[134,'#5FA8E6']].map(([x,c])=>`<rect x="${x}" y="86" width="14" height="40" rx="2" fill="${c}" ${s3}/>`).join('')+[[50,'#2EA44F'],[66,'#E06A98']].map(([x,c])=>`<rect x="${x}" y="140" width="14" height="40" rx="2" fill="${c}" ${s3}/>`).join(''),
    poster:`<rect x="30" y="16" width="140" height="170" rx="4" fill="#fff" ${st}/><circle cx="30" cy="16" r="6" fill="#E53935" ${s3}/><circle cx="170" cy="16" r="6" fill="#E53935" ${s3}/>`+sun(70,64,16)+`<path d="M40 176l46-60 30 34 20-22 24 48z" fill="#7CCB5A" ${s3}/>`,
    paintbrush:`<g transform="rotate(35 100 100)"><rect x="92" y="10" width="16" height="110" rx="8" fill="#C98B4E" ${st}/><rect x="88" y="116" width="24" height="24" fill="#B9C3D1" ${st}/><path d="M88 140q0 34 12 50q12-16 12-50z" fill="#1E6FD9" ${st}/></g>`,
    'glue stick':`<rect x="66" y="70" width="68" height="120" rx="12" fill="#8E44AD" ${st}/><rect x="72" y="40" width="56" height="34" rx="8" fill="#fff" ${st}/><rect x="66" y="10" width="68" height="34" rx="12" fill="#E8CFEF" ${st}/><rect x="80" y="110" width="40" height="40" rx="6" fill="#fff" ${s3}/>`,
    sharpener:`<rect x="44" y="60" width="112" height="90" rx="14" fill="#2EA44F" ${st}/><circle cx="84" cy="104" r="22" fill="#1A5E36" ${s3}/><path d="M110 82l34 0v40h-34" fill="#B9C3D1" ${s3}/><path d="M10 104h52" stroke="#1A1A1A" stroke-width="20" stroke-linecap="round"/><path d="M14 104h48" stroke="#FFC83D" stroke-width="12"/>`,
    magazine:`<rect x="44" y="20" width="120" height="164" rx="6" fill="#FF6B9A" ${st}/><rect x="58" y="36" width="92" height="22" rx="4" fill="#fff" ${s3}/>`+`<circle cx="104" cy="114" r="34" fill="#FFC83D" ${s3}/><path d="M60 170h88" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
    cat:`<path d="M50 190q-10-70 50-76q60 6 50 76z" fill="#FF9F43" ${st}/><circle cx="100" cy="86" r="52" fill="#FF9F43" ${st}/><path d="M54 62L50 16l40 30zM146 62l4-46-40 30z" fill="#FF9F43" ${st}/><circle cx="82" cy="82" r="6" fill="#1A1A1A"/><circle cx="118" cy="82" r="6" fill="#1A1A1A"/><path d="M94 100l6 6 6-6z" fill="#E06A98" ${s3}/><path d="M60 100h-30M60 110l-28 8M140 100h30M140 110l28 8" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>`,
    bus:g(100,100,1.7,`<rect x="-50" y="-32" width="100" height="58" rx="10" fill="#FFC83D" ${s3}/><rect x="-40" y="-22" width="22" height="20" rx="3" fill="#8EC5F0" ${s3}/><rect x="-12" y="-22" width="22" height="20" rx="3" fill="#8EC5F0" ${s3}/><rect x="16" y="-22" width="24" height="20" rx="3" fill="#8EC5F0" ${s3}/><circle cx="-28" cy="28" r="10" fill="#3A3A3A" ${s3}/><circle cx="28" cy="28" r="10" fill="#3A3A3A" ${s3}/>`),
    sun:sun(100,100,44),
  });
  // many of a thing (plural pictures): 3 copies fanned out
  B3B.many=(k,n)=>{n=n||3;const w=n>3?90:110;return Array.from({length:n},(_,i)=>sub(k,(i*(200-w))/(n-1),i%2?70:40,w)).join('');};
  ['paintbrush','glue stick','sharpener','magazine','poster','marker','pen','book','ruler','pencil','crayon','eraser','dictionary','calculator','folder'].forEach(k=>{Y[k+'s']=Y[k+'s']||null;});
  Object.assign(Y,{paintbrushes:B3B.many('paintbrush'),'glue sticks':B3B.many('glue stick'),sharpeners:B3B.many('sharpener'),magazines:B3B.many('magazine'),posters:B3B.many('poster'),
    markers:B3B.many('marker'),pens:B3B.many('pen'),books:null,rulers:B3B.many('ruler'),crayons:null,erasers:B3B.many('eraser'),dictionaries:B3B.many('dictionary'),calculators:B3B.many('calculator')});
  Object.keys(Y).forEach(k=>{if(Y[k]==null||Y[k]==='')delete Y[k];});
  /* ---------- extra pieces: wall, today / yesterday, spelling tiles, "on the ___" pictures ---------- */
  Object.assign(Y,{
    wall:`<rect x="4" y="10" width="192" height="170" fill="#FFF4E6" ${st}/><path d="M4 160h192" stroke="#C98B4E" stroke-width="12"/>`,
    today:`<rect x="24" y="30" width="152" height="150" rx="14" fill="#fff" ${st}/><rect x="24" y="30" width="152" height="44" rx="14" fill="#1E6FD9" ${st}/><path d="M60 18v24M140 18v24" stroke="#1A1A1A" stroke-width="9" stroke-linecap="round"/>`+spark(100,128,3),
    yesterday:`<rect x="24" y="30" width="152" height="150" rx="14" fill="#fff" ${st}/><rect x="24" y="30" width="152" height="44" rx="14" fill="#8C97A6" ${st}/><path d="M60 18v24M140 18v24" stroke="#1A1A1A" stroke-width="9" stroke-linecap="round"/><path d="M140 126H62M88 98l-28 28 28 28" fill="none" stroke="#EF8A68" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`,
  });
  // a picture with letter tiles under it; show = fill the letters in, else blank tiles
  B3B.spell=(k,show)=>{const L=k.toUpperCase().split(''),n=L.length,w=Math.min(52,180/n-6),x0=100-(n*w+(n-1)*6)/2;
    return fill(`<svg viewBox="0 0 200 200" aria-hidden="true">${sub(k,45,0,110)}${L.map((c,i)=>`<rect x="${x0+i*(w+6)}" y="${136}" width="${w}" height="${w}" rx="8" fill="${show?'#FFE07A':'#fff'}" ${s3}/>`+(show?`<text x="${x0+i*(w+6)+w/2}" y="${136+w*.76}" text-anchor="middle" ${F} font-size="${w*.72}" fill="#16223F">${c}</text>`:`<path d="M${x0+i*(w+6)+w*.25} ${136+w*.78}h${w*.5}" stroke="#8C97A6" stroke-width="4" stroke-linecap="round"/>`)).join('')}</svg>`);};
  // a thing on a piece of furniture (or on the wall): one picture
  B3B.on=(loc,obj,o)=>{o=o||{};const L={table:[0,70,200,130,40,0,120],desk:[0,60,200,140,40,0,120],chair:[30,60,140,140,55,10,90],bookshelf:[30,74,140,126,52,0,96],wall:[0,0,200,200,40,30,120]}[loc]||[0,60,200,140,40,0,120];
    return fill(`<svg viewBox="0 0 200 200" aria-hidden="true">${sub(loc,L[0],L[1],L[2],L[3])}${o.no?`<g opacity=".3">${sub(obj,L[4],L[5],L[6])}</g>`:sub(obj,L[4],L[5],L[6])}${o.no?`<circle cx="170" cy="30" r="24" fill="#fff" stroke="#E53935" stroke-width="6"/><path d="M158 18l24 24M182 18l-24 24" stroke="#E53935" stroke-width="6" stroke-linecap="round"/>`:''}</svg>`);};
  // a pair of park people, with an optional star over one of them (s = 'a' or 'b')
  B3B.pair=(a,b,s)=>`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M6 172h188" stroke="#A8DC84" stroke-width="8" stroke-linecap="round"/>${fb(Object.assign({},PPL[a],{x:58,h:PPL[a].h*.86,foot:170}))}${fb(Object.assign({},PPL[b],{x:142,h:PPL[b].h*.86,foot:170}))}${lab(a,58,197)}${lab(b,142,197)}${s?spark(s==='a'?58:142,s==='a'?170-PPL[a].h*.86-16:170-PPL[b].h*.86-16,1.1):''}</svg>`;
  const svg0=B2.svg,has0=B2.has;
  B2.svg=(k,o)=>Y[k]?`<svg viewBox="0 0 200 200" aria-hidden="true"${o&&o.style?` style="${o.style}"`:''}>${raw(k)}</svg>`:svg0(k,o);
  B2.has=k=>!!Y[k]||has0(k);
  B3B.raw=raw;
})();
