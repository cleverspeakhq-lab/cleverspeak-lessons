/* =================== BOOK 3 ART (Units 2 to 4, 2026-12-19) =================== */
// Temporary flat drawings in the house style (logged in FUTURE-ASSETS.md "Book 3 Units 2 to 4"): town places, town
// actions, directions, workers, job actions, shop items with price tags, doctor visit, extended family, tableware in
// owner colours, tools, flags. B2.svg('library') returns an <svg> (viewBox 200 x 200). Signs use pictures, not words.
const B3={};
(function(){
  const O='#1A1A1A',st='stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',s3='stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const F='font-family="Fredoka,system-ui,sans-serif" font-weight="700"';
  const g=(x,y,s,inner,r)=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:''} scale(${s})">${inner}</g>`;
  const raw=k=>B2.svg(k).replace(/^<svg[^>]*>|<\/svg>$/g,'');
  /* ---------- small icons (about 100 x 100, centred on 0,0) ---------- */
  const I={
    book:`<path d="M0 -24q-24-14-50-8v62q26-6 50 8q24-14 50-8v-62q-26-6-50 8z" fill="#fff" ${s3}/><path d="M0 -24v62" ${s3}/><path d="M-50 30v8q26-6 50 8q24-14 50-8v-8" fill="#1E6FD9" ${s3}/>`,
    books:`<rect x="-46" y="10" width="92" height="20" rx="4" fill="#E53935" ${s3}/><rect x="-40" y="-12" width="84" height="22" rx="4" fill="#1E6FD9" ${s3}/><rect x="-44" y="-34" width="80" height="22" rx="4" fill="#2EA44F" ${s3}/><path d="M28 -34v22M34 -12v22M36 10v20" stroke="#fff" stroke-width="4"/>`,
    letter:`<rect x="-46" y="-30" width="92" height="62" rx="6" fill="#fff" ${s3}/><path d="M-46 -30l46 36 46-36" fill="none" ${s3}/><rect x="22" y="-24" width="16" height="18" fill="#E53935" ${s3}/>`,
    cart:`<path d="M-50 -34h14l12 46h56l10-34h-74" fill="none" stroke="#1A1A1A" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M-28 -22h66l-8 24h-50z" fill="#7CCB5A" ${s3}/><circle cx="-18" cy="26" r="8" fill="#fff" ${s3}/><circle cx="26" cy="26" r="8" fill="#fff" ${s3}/>`,
    film:`<rect x="-44" y="-30" width="88" height="62" rx="8" fill="#2C3E50" ${s3}/><path d="M-12 -14l28 15-28 15z" fill="#FFC83D" ${s3}/>${[-34,-18,-2,14,30].map(x=>`<rect x="${x}" y="-26" width="8" height="6" fill="#fff"/><rect x="${x}" y="22" width="8" height="6" fill="#fff"/>`).join('')}`,
    shirt:`<path d="M-16 -36l-30 14 10 22 12-4v40h48V-4l12 4 10-22-30-14q-6 10-16 10t-16-10z" fill="#FF8FB8" ${s3}/>`,
    tree:`<rect x="-8" y="0" width="16" height="40" fill="#8B5A2B" ${s3}/><circle cx="0" cy="-16" r="34" fill="#2EA44F" ${s3}/><circle cx="-14" cy="-24" r="8" fill="#7CCB5A"/>`,
    forkknife:`<path d="M-20 -40v26q0 10 8 12v42M-28 -40v22M-12 -40v22" fill="none" stroke="#1A1A1A" stroke-width="6" stroke-linecap="round"/><path d="M18 40v-80q18 10 14 44h-14" fill="#D7DEE8" ${s3}/>`,
    paw:`<ellipse cx="0" cy="14" rx="22" ry="18" fill="#8B5A2B" ${s3}/>${[[-26,-12],[-10,-26],[10,-26],[26,-12]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="11" fill="#8B5A2B" ${s3}/>`).join('')}`,
    cross:`<path d="M-12 -40h24v28h28v24h-28v28h-24v-28h-28v-24h28z" fill="#E53935" ${s3}/>`,
    bag:`<path d="M-34 -18h68l8 58h-84z" fill="#EF8A68" ${s3}/><path d="M-16 -18q0-26 16-26t16 26" fill="none" stroke="#1A1A1A" stroke-width="6"/>`,
    grocery:`<path d="M-36 -10h72l-6 54h-60z" fill="#E3B27A" ${s3}/><path d="M-20 -10q-10-30 6-36q8 14 2 36" fill="#2EA44F" ${s3}/><circle cx="6" cy="-16" r="14" fill="#E53935" ${s3}/><rect x="16" y="-40" width="16" height="34" rx="4" fill="#fff" ${s3}/>`,
    mailbox:`<rect x="-6" y="10" width="12" height="40" fill="#8C97A6" ${s3}/><path d="M-36 14v-30q0-24 36-24t36 24v30z" fill="#1E6FD9" ${s3}/><path d="M-20 -14h40" stroke="#1A1A1A" stroke-width="5"/>`,
    screen:`<rect x="-48" y="-34" width="96" height="60" rx="6" fill="#8EC5F0" ${s3}/><path d="M-8 -14l22 10-22 10z" fill="#fff" ${s3}/>`,
    plane:`<path d="M-50 4l30-4 30-26h12l-14 26 30 -2 10-12h8l-4 18 4 18h-8l-10-12-30-2 14 26h-12l-30-26-30-4z" fill="#fff" ${s3}/>`,
    bus:`<rect x="-50" y="-32" width="100" height="58" rx="10" fill="#FFC83D" ${s3}/><rect x="-40" y="-22" width="22" height="20" rx="3" fill="#8EC5F0" ${s3}/><rect x="-12" y="-22" width="22" height="20" rx="3" fill="#8EC5F0" ${s3}/><rect x="16" y="-22" width="24" height="20" rx="3" fill="#8EC5F0" ${s3}/><circle cx="-28" cy="28" r="10" fill="#3A3A3A" ${s3}/><circle cx="28" cy="28" r="10" fill="#3A3A3A" ${s3}/>`,
    fire:`<path d="M0 40q-38 0-38-30q0-24 20-40q0 18 12 20q-6-26 16-44q4 22 18 34q10 10 10 30q0 30-38 30z" fill="#FF8C1A" ${s3}/><path d="M0 40q-18 0-18-16q0-12 10-20q4 12 10 12q2-12 8-18q10 12 10 26q0 16-20 16z" fill="#FFD63D"/>`,
    pan:`<ellipse cx="-6" cy="6" rx="38" ry="12" fill="#5F6B7A" ${s3}/><path d="M30 4h30" stroke="#1A1A1A" stroke-width="10" stroke-linecap="round"/><circle cx="-14" cy="2" r="9" fill="#fff" ${s3}/><circle cx="-14" cy="2" r="4" fill="#FFC83D"/><circle cx="6" cy="4" r="8" fill="#FFC83D" ${s3}/>${'<path d="M-26 -14q-6-10 0-18M-6 -14q-6-10 0-18" fill="none" stroke="#B9C3D1" stroke-width="4" stroke-linecap="round"/>'}`,
    tag:`<path d="M-30 -20h44l20 20-20 20h-44z" fill="#FFE07A" ${s3}/><circle cx="20" cy="0" r="5" fill="#fff" ${s3}/>`,
    dog:`<ellipse cx="0" cy="16" rx="34" ry="22" fill="#E1A04A" ${s3}/><circle cx="24" cy="-14" r="20" fill="#E1A04A" ${s3}/><path d="M12 -30q-10 0-10 20" fill="#8B5A2B" ${s3}/><circle cx="30" cy="-16" r="3" fill="#1A1A1A"/><circle cx="42" cy="-10" r="4" fill="#1A1A1A"/><path d="M-34 10q-14-8-10-20" fill="none" stroke="#1A1A1A" stroke-width="5" stroke-linecap="round"/>`,
    heart:`<path d="M0 30q-44-30-30-56q12-18 30 0q18-18 30 0q14 26-30 56z" fill="#FF6B9A" ${s3}/>`,
  };
  /* ---------- town places: a building with a picture sign ---------- */
  const bld=(wall,roof,icon,o)=>{o=o||{};return `<rect x="22" y="${o.tall?36:60}" width="156" height="${o.tall?150:126}" fill="${wall}" ${st}/><path d="M14 ${o.tall?40:64}h172l-12 -26H26z" fill="${roof}" ${st}/>`+
    `<rect x="44" y="${o.tall?60:80}" width="112" height="52" rx="10" fill="#fff" ${st}/>${g(100,o.tall?86:106,.46,icon)}`+
    (o.tall?`<rect x="36" y="124" width="28" height="22" fill="#8EC5F0" ${s3}/><rect x="136" y="124" width="28" height="22" fill="#8EC5F0" ${s3}/>`:'')+
    `<rect x="82" y="${o.tall?150:146}" width="36" height="${o.tall?36:40}" fill="#8B5A2B" ${s3}/><rect x="36" y="148" width="30" height="24" fill="#8EC5F0" ${s3}/><rect x="134" y="148" width="30" height="24" fill="#8EC5F0" ${s3}/>`;};
  const X={
    park:`<rect x="10" y="120" width="180" height="66" rx="14" fill="#8FD16A" ${st}/>`+g(56,84,1.1,I.tree)+g(146,96,.8,I.tree)+`<rect x="88" y="140" width="60" height="10" rx="4" fill="#C98B4E" ${s3}/><path d="M94 150v14M142 150v14" ${s3}/>`,
    'movie theater':bld('#8E44AD','#5B2C83',I.film),
    supermarket:bld('#7CCB5A','#2E7D32',I.cart),
    'post office':bld('#5FA8E6','#1E6FD9',I.letter),
    'department store':bld('#FFB25C','#E07B00',I.shirt,{tall:1}),
    library:bld('#E9C98A','#B5703C',I.book),
    restaurant:bld('#FFD1E0','#E06A98',I.forkknife),
    'animal hospital':bld('#E3F6E8','#29965C',I.paw),
  };
  /* ---------- town actions (U2L2 / U2L4): a bigger picture of what the person is doing ---------- */
  Object.assign(X,{
    a_shop:g(64,110,1,I.bag)+g(132,96,1.15,I.bag.replace('#EF8A68','#8E44AD'))+g(150,46,.5,I.shirt),
    a_movie:g(100,64,1.4,I.screen)+`<svg x="14" y="104" width="90" height="90" viewBox="0 0 200 200">${raw('popcorn')}</svg><g fill="#2C3E50" ${s3}><rect x="110" y="140" width="34" height="44" rx="8"/><rect x="152" y="140" width="34" height="44" rx="8"/></g>`,
    a_borrow:g(100,100,1.6,I.books)+`<rect x="120" y="120" width="56" height="38" rx="6" fill="#FFE07A" ${s3} transform="rotate(-12 148 139)"/><circle cx="136" cy="136" r="7" fill="#fff" ${s3}/>`,
    a_mail:g(130,110,1.5,I.mailbox)+g(60,70,.8,I.letter,-14),
    a_groceries:g(100,110,1.7,I.grocery),
  });
  /* ---------- directions (U2L3): one arrow per word, plus a T-junction route picture ---------- */
  const arrow=(d)=>d==='straight'?`<path d="M100 186V60" stroke="#2C4A85" stroke-width="26" stroke-linecap="round"/><path d="M52 84l48-60 48 60z" fill="#2C4A85" ${s3}/>`:
    `<g transform="${d==='left'?'':'translate(200 0) scale(-1 1)'}"><path d="M130 186v-80q0-20-20-20H70" fill="none" stroke="#EF8A68" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 38l-60 48 60 48z" fill="#EF8A68" ${s3}/></g>`;
  X['go straight']=arrow('straight');X['turn left']=arrow('left');X['turn right']=arrow('right');
  // T-junction: start at the bottom (pin), the road goes up and splits left / right. Places sit at the left end, the top
  // and the right end. route = 'L' | 'S' | 'R' draws the path (or none). P = [left, top, right] place keys.
  B3.tmap=(P,route,o)=>{o=o||{};const road='#B9C3D1',pl=(k,x,y,s)=>`<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 200 200">${raw(k)}</svg>`;
    const path=route==='L'?'M100 190V96H40':route==='R'?'M100 190V96H160':route==='S'?'M100 190V40':'';
    return `<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="0" y="0" width="200" height="200" fill="#E3F6E8"/><path d="M100 200V30M20 96H180" stroke="${road}" stroke-width="34"/><path d="M100 200V30M20 96H180" stroke="#fff" stroke-width="3" stroke-dasharray="8 8"/>`+
      pl(P[0],0,40,56)+pl(P[1],72,0,56)+pl(P[2],144,40,56)+
      (path?`<path d="${path}" fill="none" stroke="#EF8A68" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 14"/>`:'')+
      `<path d="M100 196q-14-14-14-24a14 14 0 0 1 28 0q0 10-14 24z" fill="#EF8A68" ${s3}/><circle cx="100" cy="172" r="5" fill="#fff"/>`+
      (o.q!=null?`<circle cx="${[28,100,172][o.q]}" cy="${[68,28,68][o.q]}" r="30" fill="none" stroke="#FFC83D" stroke-width="7"/>`:'')+`</svg>`;};
  /* ---------- people: simple head-and-shoulders adults and kids (not the Cleverspeak characters) ---------- */
  function person(o){const sk=o.skin||'#E8A86E',hr=o.hair||'#2A1A12',sh=o.shirt||'#2467C9';let s='';
    if(o.long)s+=`<path d="M48 96q-8 62 12 82h80q20-20 12-82z" fill="${hr}" ${st}/>`;
    if(o.bun)s+=`<circle cx="100" cy="34" r="20" fill="${hr}" ${st}/>`;
    s+=`<path d="M26 200v-14q0-40 44-46h60q44 6 44 46v14z" fill="${sh}" ${st}/><path d="M84 140l16 18 16-18" fill="${o.collar||'#FDF1EA'}" ${st}/><rect x="88" y="118" width="24" height="26" fill="${sk}" ${st}/>`;
    s+=`<ellipse cx="100" cy="86" rx="${o.kid?40:42}" ry="${o.kid?44:48}" fill="${sk}" ${st}/><circle cx="58" cy="90" r="9" fill="${sk}" ${st}/><circle cx="142" cy="90" r="9" fill="${sk}" ${st}/>`;
    s+=`<path d="${o.top||'M58 78q2-42 42-44q40 2 42 44q-10-18-30-20q-20 10-54 20z'}" fill="${hr}" ${st}/>`;
    const ey=o.kid?90:88;
    s+=`<circle cx="84" cy="${ey}" r="5.5" fill="${O}"/><circle cx="116" cy="${ey}" r="5.5" fill="${O}"/><path d="M76 ${ey-13}q8-5 16 0M108 ${ey-13}q8-5 16 0" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    s+=`<path d="M98 ${ey+6}q3 8-3 10" stroke="#B7703F" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    s+=o.sick?`<path d="M88 ${ey+26}q12-8 24 0" stroke="${O}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`:`<path d="M86 ${ey+22}q14 13 28 0" stroke="${O}" stroke-width="4.5" fill="#fff" stroke-linecap="round" stroke-linejoin="round"/>`;
    s+=`<circle cx="72" cy="${ey+16}" r="7" fill="#F28C8C" opacity=".45"/><circle cx="128" cy="${ey+16}" r="7" fill="#F28C8C" opacity=".45"/>`;
    if(o.glasses)s+=`<circle cx="84" cy="${ey}" r="14" fill="#fff" fill-opacity=".25" stroke="${o.glasses}" stroke-width="5"/><circle cx="116" cy="${ey}" r="14" fill="#fff" fill-opacity=".25" stroke="${o.glasses}" stroke-width="5"/><path d="M98 ${ey}h4" stroke="${o.glasses}" stroke-width="5"/>`;
    if(o.beard)s+=`<path d="M62 100q4 42 38 42t38-42q-10 18-38 18t-38-18z" fill="${o.beard}" ${st}/><path d="M86 ${ey+22}q14 10 28 0" stroke="${O}" stroke-width="4.5" fill="#fff" stroke-linecap="round"/>`;
    if(o.hat)s+=o.hat;
    if(o.badge)s+=`<rect x="124" y="162" width="30" height="20" rx="4" fill="#fff" ${s3}/>`;
    if(o.extra)s+=o.extra;
    return s;}
  const HM='M58 84q-4-50 42-52q46 2 42 52q-14-28-42-28q-14 12-42 28z',HK='M60 80q-2-44 40-46q42 2 40 46l-10-14-10 10-8-14-12 12-10-14-10 12-10-10z';
  const cap=(c,brim)=>`<path d="M56 56q4-34 44-34t44 34z" fill="${c}" ${st}/><path d="M50 56h${brim||100}" stroke="#1A1A1A" stroke-width="9" stroke-linecap="round"/><path d="M50 56h${brim||100}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
  const W={// workers: person + a small tool in the corner
    cashier:{shirt:'#2EA44F',collar:'#7CCB5A',long:1,top:HM,hair:'#3B2418',badge:1,tool:I.cart},
    librarian:{shirt:'#8E44AD',collar:'#E8CFEF',bun:1,top:HM,hair:'#6B3E1E',glasses:'#2C4A85',tool:I.books},
    'postal worker':{shirt:'#1E6FD9',hat:cap('#1E6FD9'),tool:I.letter},
    salesperson:{shirt:'#FF8C1A',collar:'#fff',hair:'#2A1A12',badge:1,tool:I.shirt},
    server:{shirt:'#2C3E50',collar:'#fff',long:1,top:HM,hair:'#1A1A1A',tool:I.forkknife},
    vet:{shirt:'#fff',collar:'#8EC5F0',hair:'#6B3E1E',top:HM,long:1,extra:`<path d="M70 150q-4 30 20 36M130 150q4 30-20 36" fill="none" stroke="#3A3A3A" stroke-width="5"/><circle cx="100" cy="186" r="8" fill="#8C97A6" ${s3}/>`,tool:I.paw},
    cook:{shirt:'#fff',collar:'#E53935',hat:`<path d="M60 54q-20-14-6-34q14-16 30-4q14-18 32 0q18-12 30 4q14 20-6 34z" fill="#fff" ${st}/><rect x="62" y="44" width="76" height="16" fill="#fff" ${st}/>`,tool:I.pan},
    'bus driver':{shirt:'#2C4A85',collar:'#FFC83D',hat:cap('#2C4A85'),tool:I.bus},
    pilot:{shirt:'#fff',collar:'#2C4A85',hat:cap('#16223F')+`<path d="M86 36h28" stroke="#FFC83D" stroke-width="5" stroke-linecap="round"/>`,extra:`<path d="M40 168h24M136 168h24" stroke="#FFC83D" stroke-width="6"/>`,tool:I.plane},
    firefighter:{shirt:'#E53935',collar:'#FFC83D',hat:`<path d="M50 60q0-44 50-44t50 44z" fill="#E53935" ${st}/><path d="M40 60h120" stroke="#1A1A1A" stroke-width="12" stroke-linecap="round"/><path d="M40 60h120" stroke="#E53935" stroke-width="6" stroke-linecap="round"/><rect x="88" y="26" width="24" height="22" rx="4" fill="#FFC83D" ${s3}/>`,extra:`<path d="M30 176h140" stroke="#FFC83D" stroke-width="8"/>`,tool:I.fire},
    doctor:{shirt:'#fff',collar:'#8EC5F0',hair:'#3A3A3A',glasses:'#3A3A3A',extra:`<path d="M70 150q-4 30 20 36M130 150q4 30-20 36" fill="none" stroke="#3A3A3A" stroke-width="5"/><circle cx="100" cy="186" r="8" fill="#8C97A6" ${s3}/>`,tool:I.cross},
  };
  Object.keys(W).forEach(k=>{const w=W[k];X[k]=g(0,10,.95,person(w))+`<circle cx="160" cy="42" r="36" fill="#fff" ${st}/>`+g(160,42,.5,w.tool);X[k+'_p']=person(w);});
  // job actions (U3L2): the worker's tool, big
  Object.assign(X,{'make food':g(100,104,1.8,I.pan),'drive a bus':g(100,104,1.7,I.bus),'fly a plane':`<path d="M10 160q60-30 180-120" stroke="#CDEBFF" stroke-width="40" stroke-linecap="round"/>`+g(100,96,1.6,I.plane,-20),
    'fight fires':g(110,110,1.7,I.fire)+`<path d="M10 40q50-10 70 40" fill="none" stroke="#5FA8E6" stroke-width="14" stroke-linecap="round" stroke-dasharray="4 14"/>`,'sell things':g(70,96,1,I.shirt)+g(132,120,1.1,I.tag)+g(70,150,.8,I.bag),'help animals':g(90,120,1.7,I.dog)+g(156,50,.7,I.heart)});
  /* ---------- extended family (U4L1) ---------- */
  const FAM3={aunt:{shirt:'#E06A98',collar:'#FFD1E0',long:1,top:HM,hair:'#6B3E1E',extra:`<circle cx="58" cy="104" r="5" fill="#FFC83D" ${s3}/><circle cx="142" cy="104" r="5" fill="#FFC83D" ${s3}/>`},
    uncle:{shirt:'#2C8C99',collar:'#FDF1EA',hair:'#3B2418',beard:'#3B2418'},
    cousin:{shirt:'#FFC83D',collar:'#fff',kid:1,top:HK,hair:'#3B2418'},
    cousin2:{shirt:'#7CCB5A',collar:'#fff',kid:1,top:'M60 84q0-48 40-50q40 2 40 50q-20-26-40-24q-20-2-40 24z',hair:'#6B3E1E',extra:`<circle cx="44" cy="110" r="16" fill="#6B3E1E" ${st}/><circle cx="156" cy="110" r="16" fill="#6B3E1E" ${st}/>`}};
  Object.keys(FAM3).forEach(k=>X[k]=person(FAM3[k]));
  X.cousins=g(0,30,.62,person(FAM3.cousin))+g(76,30,.62,person(FAM3.cousin2));
  ['mother','father','grandmother','grandfather'].forEach(k=>{if(window.CSObj)X[k]=CSObj.svg(k).replace(/^<svg[^>]*>|<\/svg>$/g,'');});
  /* ---------- shop items with price tags (U3L3) ---------- */
  const tagN=(n,x,y,s)=>g(x,y,s||1,`<path d="M-44 -26h62l26 26-26 26h-62z" fill="#FFE07A" ${st}/><circle cx="26" cy="0" r="6" fill="#fff" ${s3}/><text x="-12" y="14" text-anchor="middle" ${F} font-size="40" fill="#16223F">$${n}</text>`);
  Object.assign(X,{
    umbrella:`<path d="M20 100q0-70 80-70t80 70q-14-12-27 0q-13-12-27 0q-13-12-26 0q-13-12-27 0q-13-12-27 0q-13-12-26 0z" fill="#E53935" ${st}/><path d="M100 30v-10" ${st}/><path d="M100 100v64q0 16 16 16t16-16" fill="none" stroke="#1A1A1A" stroke-width="9" stroke-linecap="round"/><path d="M60 100q20-60 40-70M140 100q-20-60-40-70" fill="none" ${s3}/>`,
    cap:`<path d="M40 120q0-70 64-70t60 66z" fill="#1E6FD9" ${st}/><path d="M36 120q60-16 150 6q-10 18-40 16q-60-10-110-22z" fill="#16223F" ${st}/><circle cx="104" cy="50" r="7" fill="#1E6FD9" ${s3}/><path d="M90 66q-20 20-22 52" fill="none" stroke="#5FA8E6" stroke-width="5" stroke-linecap="round"/>`,
    watch:`<rect x="78" y="14" width="44" height="172" rx="14" fill="#8E44AD" ${st}/><circle cx="100" cy="100" r="48" fill="#fff" ${st}/><circle cx="100" cy="100" r="38" fill="#FFF8E1" ${s3}/><path d="M100 100V72M100 100l18 10" stroke="#1A1A1A" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="100" r="5" fill="#1A1A1A"/>`,
    wallet:`<rect x="26" y="56" width="148" height="100" rx="14" fill="#B5703C" ${st}/><path d="M26 78h148" ${s3}/><rect x="120" y="92" width="54" height="34" rx="8" fill="#8B5A2B" ${st}/><circle cx="138" cy="109" r="6" fill="#FFC83D" ${s3}/><rect x="40" y="42" width="60" height="24" rx="4" fill="#7CCB5A" ${s3}/>`,
  });
  B3.priced=(k,n)=>`<svg viewBox="0 0 200 200" aria-hidden="true"><svg x="0" y="0" width="160" height="160" viewBox="0 0 200 200">${raw(k)}</svg>${n==null?'':tagN(n,138,160,.95)}</svg>`;
  for(let n=1;n<=20;n++)X['$'+n]=tagN(n,100,100,2);
  X['$?']=g(100,100,2,`<path d="M-44 -26h62l26 26-26 26h-62z" fill="#FFE07A" ${st}/><circle cx="26" cy="0" r="6" fill="#fff" ${s3}/><text x="-12" y="14" text-anchor="middle" ${F} font-size="40" fill="#16223F">?</text>`);
  /* ---------- health (U3L4): a sick kid with a sign of the problem ---------- */
  const kid={shirt:'#5FA8E6',collar:'#fff',kid:1,top:HK,hair:'#3B2418',sick:1};
  const ouch=(x,y,s)=>g(x,y,s,`<g stroke="#E53935" stroke-width="7" stroke-linecap="round"><path d="M0 -40v14M0 26v14M-40 0h14M26 0h14M-28 -28l10 10M18 18l10 10M28 -28l-10 10M-18 18l-10 10"/></g>`);
  Object.assign(X,{
    headache:person(kid)+ouch(100,40,1)+`<path d="M60 62l-8-6M140 62l8-6" stroke="#E53935" stroke-width="6" stroke-linecap="round"/>`,
    stomachache:person(kid)+`<circle cx="100" cy="182" r="22" fill="#E53935" opacity=".3"/>`+ouch(100,182,.8)+`<path d="M60 182q20-14 40 0" fill="none" stroke="#FDB26B" stroke-width="14" stroke-linecap="round"/>`,
    fever:person(Object.assign({},kid,{skin:'#F7A07A'}))+`<g transform="translate(150 120) rotate(30)"><rect x="-8" y="-60" width="16" height="80" rx="8" fill="#fff" ${s3}/><rect x="-3" y="-30" width="6" height="40" fill="#E53935"/><circle cx="0" cy="26" r="12" fill="#E53935" ${s3}/></g><path d="M58 40q4 10 0 16M150 40q4 10 0 16" stroke="#5FA8E6" stroke-width="5" stroke-linecap="round"/>`,
    cough:person(kid)+`<g fill="none" stroke="#8C97A6" stroke-width="6" stroke-linecap="round"><path d="M140 120q20-4 30 6M146 134q24 0 34 12M140 146q16 8 22 20"/></g><circle cx="172" cy="104" r="6" fill="#B9C3D1"/>`,
  });
  /* ---------- tableware in owner colours (U4L2) + tools (U4L3) ---------- */
  const OWN={isla:'#FF6B9A',alex:'#1E6FD9',leo:'#29965C',zoe:'#914FA8',you:'#FF8C1A'};
  const tw={cup:c=>`<path d="M44 60h100l-10 110q-2 12-14 12H68q-12 0-14-12z" fill="${c}" ${st}/><path d="M144 80q36 0 32 34t-36 30" fill="none" ${st} stroke-width="12"/><path d="M144 80q36 0 32 34t-36 30" fill="none" stroke="${c}" stroke-width="5"/><path d="M70 80v70" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/>`,
    plate:c=>`<ellipse cx="100" cy="112" rx="92" ry="54" fill="${c}" ${st}/><ellipse cx="100" cy="108" rx="62" ry="32" fill="#fff" ${st}/>`,
    bowl:c=>`<path d="M18 86h164q-6 84-82 90q-76-6-82-90z" fill="${c}" ${st}/><ellipse cx="100" cy="86" rx="82" ry="18" fill="#fff" ${st}/><path d="M80 176h40" ${st} stroke-width="8"/>`,
    fork:c=>`<g transform="rotate(20 100 100)"><path d="M76 20v44q0 18 24 22q24-4 24-22V20M100 20v40" fill="none" stroke="#1A1A1A" stroke-width="13" stroke-linecap="round"/><path d="M76 20v44q0 18 24 22q24-4 24-22V20M100 20v40" fill="none" stroke="#D7DEE8" stroke-width="6" stroke-linecap="round"/><rect x="90" y="84" width="20" height="100" rx="10" fill="${c}" ${st}/></g>`,
    spoon:c=>`<g transform="rotate(20 100 100)"><ellipse cx="100" cy="50" rx="30" ry="38" fill="#D7DEE8" ${st}/><rect x="90" y="84" width="20" height="100" rx="10" fill="${c}" ${st}/></g>`};
  Object.keys(tw).forEach(k=>{Object.keys(OWN).forEach(o=>X[k+'_'+o]=tw[k](OWN[o]));X[k+'_q']=tw[k]('#D7DEE8');});
  B3.OWN=OWN;
  Object.assign(X,{
    chopsticks:`<path d="M60 20l60 170M90 16l50 172" stroke="#1A1A1A" stroke-width="14" stroke-linecap="round"/><path d="M60 20l60 170M90 16l50 172" stroke="#C98B4E" stroke-width="8" stroke-linecap="round"/><path d="M62 26l6 18M92 22l5 18" stroke="#E53935" stroke-width="8"/>`,
    scissors:`<g transform="rotate(-30 100 100)"><path d="M100 100L60 20M100 100l40-80" stroke="#1A1A1A" stroke-width="16" stroke-linecap="round"/><path d="M100 100L60 20M100 100l40-80" stroke="#D7DEE8" stroke-width="9" stroke-linecap="round"/><circle cx="74" cy="152" r="26" fill="none" stroke="#1A1A1A" stroke-width="16"/><circle cx="74" cy="152" r="26" fill="none" stroke="#E53935" stroke-width="9"/><circle cx="126" cy="152" r="26" fill="none" stroke="#1A1A1A" stroke-width="16"/><circle cx="126" cy="152" r="26" fill="none" stroke="#E53935" stroke-width="9"/><path d="M100 100l-14 26M100 100l14 26" stroke="#1A1A1A" stroke-width="10" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="#fff" ${s3}/></g>`,
    computer:`<rect x="34" y="30" width="132" height="92" rx="8" fill="#2C3E50" ${st}/><rect x="46" y="42" width="108" height="68" rx="4" fill="#8EC5F0"/><path d="M14 150l20-28h132l20 28z" fill="#B9C3D1" ${st}/><path d="M14 150h172v10H14z" fill="#8C97A6" ${st}/>${[0,1,2].map(r=>[0,1,2,3,4,5].map(c=>`<rect x="${46+c*18+r*3}" y="${128+r*7}" width="12" height="4" fill="#5F6B7A"/>`).join('')).join('')}`,
    paper:`<rect x="40" y="24" width="120" height="156" rx="6" fill="#fff" ${st}/><path d="M60 60h80M60 84h80M60 108h56" stroke="#B9C3D1" stroke-width="6" stroke-linecap="round"/>`,
    ruler3:`<g transform="rotate(-30 100 100)"><rect x="10" y="76" width="180" height="48" rx="6" fill="#FFC83D" ${st}/>${Array.from({length:11},(_,i)=>`<path d="M${24+i*15} 76v${i%2?12:22}" stroke="#1A1A1A" stroke-width="3"/>`).join('')}</g>`,
  });
  // "using it" pictures: the tool + what it does
  Object.assign(X,{
    'eat noodles':`<svg x="-10" y="20" width="200" height="180" viewBox="0 0 200 200">${raw('noodles')}</svg>`+`<path d="M110 10l-30 120M140 14l-50 118" stroke="#1A1A1A" stroke-width="11" stroke-linecap="round"/><path d="M110 10l-30 120M140 14l-50 118" stroke="#C98B4E" stroke-width="5" stroke-linecap="round"/><path d="M84 120q-6 30 4 40M92 122q0 30 10 36" fill="none" stroke="#E8B53A" stroke-width="5" stroke-linecap="round"/>`,
    'cut paper':`<rect x="20" y="40" width="90" height="130" rx="4" fill="#fff" ${st} transform="rotate(-8 65 105)"/><path d="M30 104l60-8" stroke="#8C97A6" stroke-width="4" stroke-dasharray="8 6"/><rect x="104" y="36" width="70" height="90" rx="4" fill="#FFF3C4" ${st} transform="rotate(14 139 81)"/>`+g(150,150,.45,`<g transform="translate(-100 -100)">${''}</g>`)+`<svg x="100" y="96" width="100" height="100" viewBox="0 0 200 200">${''}</svg>`,
    'draw a line':`<rect x="14" y="40" width="172" height="130" rx="6" fill="#fff" ${st}/><path d="M36 140L164 70" stroke="#E53935" stroke-width="7" stroke-linecap="round"/><g transform="translate(0 -26)"><g transform="rotate(-28.7 100 120)"><rect x="20" y="106" width="160" height="34" rx="5" fill="#FFC83D" ${st}/>${Array.from({length:10},(_,i)=>`<path d="M${32+i*15} 106v${i%2?10:16}" stroke="#1A1A1A" stroke-width="3"/>`).join('')}</g></g>`,
    'type words':`<svg x="0" y="0" width="200" height="200" viewBox="0 0 200 200"></svg>`,
  });
  // fill the two pictures that reuse other drawings (now that X has them)
  X['cut paper']=`<rect x="20" y="40" width="96" height="130" rx="4" fill="#fff" ${st} transform="rotate(-8 68 105)"/><path d="M26 108l84-12" stroke="#8C97A6" stroke-width="4" stroke-dasharray="8 6"/><rect x="108" y="20" width="70" height="80" rx="4" fill="#FFF3C4" ${st} transform="rotate(14 143 60)"/><svg x="84" y="80" width="120" height="120" viewBox="0 0 200 200">${X.scissors}</svg>`;
  X['type words']=X.computer.replace('<rect x="46" y="42" width="108" height="68" rx="4" fill="#8EC5F0"/>',`<rect x="46" y="42" width="108" height="68" rx="4" fill="#fff"/><text x="56" y="84" ${F} font-size="26" fill="#16223F">Hello!</text><path d="M142 64v26" stroke="#1E6FD9" stroke-width="4"/>`);
  /* ---------- flags (U4L4): simplified but respectful temporary drawings, 3:2 on a pole ---------- */
  const fl=(inner)=>`<rect x="26" y="14" width="8" height="180" rx="3" fill="#8C97A6" ${s3}/><circle cx="30" cy="12" r="8" fill="#FFC83D" ${s3}/><svg x="34" y="22" width="150" height="100" viewBox="0 0 150 100">${inner}<rect x="0" y="0" width="150" height="100" fill="none" stroke="#1A1A1A" stroke-width="5"/></svg>`;
  const tri=(x,y,r,bars)=>`<g transform="translate(${x} ${y}) rotate(${r})">${bars.map((b,i)=>b?`<rect x="-9" y="${-9+i*6}" width="18" height="3.6" fill="#1A1A1A"/>`:`<rect x="-9" y="${-9+i*6}" width="7.6" height="3.6" fill="#1A1A1A"/><rect x="1.4" y="${-9+i*6}" width="7.6" height="3.6" fill="#1A1A1A"/>`).join('')}</g>`;
  const FL={
    Japan:`<rect width="150" height="100" fill="#fff"/><circle cx="75" cy="50" r="30" fill="#BC002D"/>`,
    'South Korea':`<rect width="150" height="100" fill="#fff"/><g transform="translate(75 50) rotate(33.7)"><path d="M-25 0a25 25 0 0 1 50 0z" fill="#CD2E3A"/><path d="M-25 0a25 25 0 0 0 50 0z" fill="#0047A0"/><circle cx="-12.5" cy="0" r="12.5" fill="#CD2E3A"/><circle cx="12.5" cy="0" r="12.5" fill="#0047A0"/></g>`+tri(30,20,-56.3,[1,1,1])+tri(120,80,-56.3,[0,0,0])+tri(120,20,56.3,[1,0,1])+tri(30,80,56.3,[0,1,0]),
    Vietnam:`<rect width="150" height="100" fill="#DA251D"/><path d="M75 22l8.2 25.3h26.6l-21.5 15.6 8.2 25.3L75 72.6 53.5 88.2l8.2-25.3-21.5-15.6h26.6z" fill="#FFCD00"/>`,
    Mexico:`<rect width="50" height="100" fill="#006847"/><rect x="50" width="50" height="100" fill="#fff"/><rect x="100" width="50" height="100" fill="#CE1126"/><ellipse cx="75" cy="54" rx="13" ry="15" fill="#8B5A2B"/><path d="M62 62q13 14 26 0" fill="none" stroke="#2E7D32" stroke-width="4"/>`,
    Brazil:`<rect width="150" height="100" fill="#009C3B"/><path d="M75 10l62 40-62 40-62-40z" fill="#FFDF00"/><circle cx="75" cy="50" r="22" fill="#002776"/><path d="M53 46q22-8 44 6" fill="none" stroke="#fff" stroke-width="5"/>`,
  };
  Object.keys(FL).forEach(k=>{X[k]=fl(FL[k]);X['f_'+k]=`<svg x="10" y="35" width="180" height="120" viewBox="0 0 150 100">${FL[k]}<rect x="0" y="0" width="150" height="100" fill="none" stroke="#1A1A1A" stroke-width="5"/></svg>`;});
  X.flag=fl(`<rect width="150" height="100" fill="#8EC5F0"/><circle cx="75" cy="50" r="22" fill="#fff"/>`);
  X.country=`<circle cx="100" cy="100" r="84" fill="#5FA8E6" ${st}/><path d="M50 60q20-20 40-6t30 0 20 30-20 20-10 30-30 10-20-30-10-24z" fill="#7CCB5A" ${s3}/><path d="M130 120q14-6 20 6t-10 22-14-10z" fill="#7CCB5A" ${s3}/>`;
  // a team board: flag on a coloured board (ours = orange team, theirs = blue team)
  B3.TEAM={ours:'#FF8C1A',theirs:'#1E6FD9'};
  const svg0=B2.svg,has0=B2.has;
  B2.svg=(k,o)=>X[k]?`<svg viewBox="0 0 200 200" aria-hidden="true"${o&&o.style?` style="${o.style}"`:''}>${X[k]}</svg>`:svg0(k,o);
  B2.has=k=>!!X[k]||has0(k);
})();
// Town map (U2L1): a street across the middle, three places on top and three below. hl = a place to ring.
// Top row (left to right): library, post office, supermarket. Bottom row: park, movie theater, department store.
const MAP_TOP=['library','post office','supermarket'],MAP_BOT=['park','movie theater','department store'];
function townMap(W,H,o){o=o||{};const bw=Math.min(W/3.7,H*.42-24),gx=(W-10-3*bw)/4;let h=`<div style="position:relative;flex:none;box-sizing:border-box;width:${W}px;height:${H}px;background:#E3F6E8;border-radius:16px;border:5px solid #1A1A1A;overflow:hidden">`+
  `<div style="position:absolute;left:0;right:0;top:${H/2-H*.08}px;height:${H*.16}px;background:#B9C3D1;border-top:4px solid #1A1A1A;border-bottom:4px solid #1A1A1A"><div style="position:absolute;left:0;right:0;top:50%;border-top:4px dashed #fff"></div></div>`;
  const place=(k,i,top)=>{const x=gx+i*(bw+gx),y=top?H/2-H*.08-bw-12:H/2+H*.08+8,on=(o.hl||[]).includes(k),q=(o.q||[]).includes(k);
    return `<div style="position:absolute;left:${x}px;top:${y}px;width:${bw}px;height:${bw}px;${on?'box-shadow:0 0 0 7px #EF8A68;border-radius:16px;background:#FFF3C4;':''}">${q?`<div style="position:absolute;inset:0;background:#fff;border:5px dashed #8C97A6;border-radius:16px;display:flex;align-items:center;justify-content:center;font:700 ${bw*.5}px Fredoka,system-ui;color:#2C4A85">?</div>`:B2.svg(k)}</div>`;};
  MAP_TOP.forEach((k,i)=>h+=place(k,i,1));MAP_BOT.forEach((k,i)=>h+=place(k,i,0));
  return h+'</div>';}
