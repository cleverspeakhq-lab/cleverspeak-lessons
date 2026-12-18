/* =================== SHARED DATA (Unit 8: The Toy Store) =================== */
// All Unit 8 drawings live here (not in shared/objects.js) so units built in parallel never edit the same file.
// Temporary flat art in the house style (logged in FUTURE-ASSETS.md). U8.svg('teddy') returns an <svg>; U8.box(k) gives its [width,height].
// Toys face front; vehicles are side views facing right.
const U8=(function(){
  const O='#1A1A1A',st='stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',s3='stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const eye=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r||6}" fill="${O}"/><circle cx="${x+1.6}" cy="${y-1.6}" r="${(r||6)/3}" fill="#fff"/>`;
  const wheel=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#2B2B2B" ${st}/><circle cx="${x}" cy="${y}" r="${r*.42}" fill="#C9CBD3" ${s3}/>`;
  const carBody=(col)=>`<path d="M18 132q0-26 28-30l24-30q8-9 20-9h40q13 0 22 10l22 29q26 3 28 30v12q0 8-8 8H26q-8 0-8-8z" fill="${col}" ${st}/>`+
      `<path d="M78 78h22v26H58zM110 78h22q6 0 10 6l14 20h-46z" fill="#BFE2FF" ${s3}/><path d="M104 104v36" ${s3} fill="none"/><path d="M90 116h8" ${s3}/>`+
      `<rect x="168" y="114" width="12" height="10" rx="3" fill="#FFE27A" ${s3}/><rect x="18" y="116" width="10" height="9" rx="3" fill="#E53935" ${s3}/>`+wheel(58,150,20)+wheel(150,150,20);
  const A={
    teddy:`<circle cx="60" cy="44" r="20" fill="#A8703F" ${st}/><circle cx="140" cy="44" r="20" fill="#A8703F" ${st}/><circle cx="60" cy="44" r="9" fill="#E8C39A"/><circle cx="140" cy="44" r="9" fill="#E8C39A"/>`+
      `<ellipse cx="44" cy="128" rx="17" ry="26" transform="rotate(25 44 128)" fill="#A8703F" ${st}/><ellipse cx="156" cy="128" rx="17" ry="26" transform="rotate(-25 156 128)" fill="#A8703F" ${st}/>`+
      `<ellipse cx="100" cy="138" rx="50" ry="48" fill="#A8703F" ${st}/><ellipse cx="100" cy="146" rx="28" ry="26" fill="#E8C39A"/>`+
      `<ellipse cx="64" cy="178" rx="24" ry="17" fill="#A8703F" ${st}/><ellipse cx="136" cy="178" rx="24" ry="17" fill="#A8703F" ${st}/><ellipse cx="64" cy="180" rx="12" ry="9" fill="#E8C39A"/><ellipse cx="136" cy="180" rx="12" ry="9" fill="#E8C39A"/>`+
      `<circle cx="100" cy="74" r="42" fill="#A8703F" ${st}/><ellipse cx="100" cy="90" rx="20" ry="15" fill="#E8C39A" ${s3}/><ellipse cx="100" cy="83" rx="7" ry="5" fill="${O}"/>`+eye(84,66,5)+eye(116,66,5)+
      `<path d="M93 95q7 6 14 0" fill="none" ${s3}/><path d="M84 114l16 7 16-7-3 14-13-5-13 5z" fill="#E53935" ${s3}/>`,
    ball:`<circle cx="100" cy="110" r="72" fill="#fff"/><path d="M100 38Q60 110 100 182A72 72 0 0 1 100 38z" fill="#E53935"/><path d="M100 38Q140 110 100 182A72 72 0 0 0 100 38z" fill="#1E6FD9"/>`+
      `<path d="M100 38Q76 110 100 182Q124 110 100 38z" fill="#FFD21F"/><path d="M100 38Q60 110 100 182M100 38Q140 110 100 182M100 38Q76 110 100 182M100 38Q124 110 100 182" fill="none" ${s3}/>`+
      `<circle cx="100" cy="110" r="72" fill="none" ${st}/><path d="M52 82q8-20 26-30" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".75"/>`,
    doll:`<path d="M58 66q-8 62 8 84h68q16-22 8-84z" fill="#FFC83D" ${st}/>`+
      `<path d="M84 104l-26 30M116 104l26 30" stroke="${O}" stroke-width="14" stroke-linecap="round"/><path d="M84 104l-26 30M116 104l26 30" stroke="#F6C9A0" stroke-width="7" stroke-linecap="round"/>`+
      `<rect x="80" y="160" width="14" height="26" fill="#F6C9A0" ${s3}/><rect x="106" y="160" width="14" height="26" fill="#F6C9A0" ${s3}/><path d="M74 186h22v8H74zM104 186h22v8h-22z" fill="#E53935" ${s3}/>`+
      `<path d="M76 104h48l24 62H52z" fill="#2EA44F" ${st}/><circle cx="82" cy="140" r="5" fill="#fff"/><circle cx="104" cy="128" r="5" fill="#fff"/><circle cx="118" cy="150" r="5" fill="#fff"/><circle cx="96" cy="154" r="5" fill="#fff"/>`+
      `<path d="M84 104q16 14 32 0" fill="#fff" ${s3}/>`+
      `<circle cx="100" cy="66" r="36" fill="#F6C9A0" ${st}/><path d="M64 62q4-36 36-36t36 36q-18-10-36-8q-18-2-36 8z" fill="#FFC83D" ${st}/>`+
      eye(88,70,5)+eye(112,70,5)+`<path d="M92 84q8 6 16 0" fill="none" ${s3}/><circle cx="78" cy="80" r="5" fill="#FF8FB8" opacity=".7"/><circle cx="122" cy="80" r="5" fill="#FF8FB8" opacity=".7"/>`+
      `<path d="M124 34l14-10 2 16z" fill="#E53935" ${s3}/>`,
    robot:`<path d="M100 34V16" ${st}/><circle cx="100" cy="14" r="8" fill="#E53935" ${s3}/>`+
      `<rect x="30" y="106" width="20" height="54" rx="9" fill="#9AA5B4" ${st}/><rect x="150" y="106" width="20" height="54" rx="9" fill="#9AA5B4" ${st}/>`+
      `<rect x="66" y="166" width="24" height="24" rx="5" fill="#8C97A6" ${st}/><rect x="110" y="166" width="24" height="24" rx="5" fill="#8C97A6" ${st}/>`+
      `<rect x="50" y="100" width="100" height="70" rx="14" fill="#B9C2CE" ${st}/><rect x="72" y="114" width="56" height="34" rx="6" fill="#fff" ${s3}/>`+
      `<circle cx="86" cy="131" r="7" fill="#E53935"/><circle cx="100" cy="131" r="7" fill="#FFD21F"/><circle cx="114" cy="131" r="7" fill="#2EA44F"/>`+
      `<rect x="58" y="34" width="84" height="62" rx="14" fill="#B9C2CE" ${st}/><rect x="70" y="46" width="60" height="28" rx="10" fill="#5FD3F3" ${s3}/>`+
      `<circle cx="86" cy="60" r="6" fill="${O}"/><circle cx="114" cy="60" r="6" fill="${O}"/><path d="M84 84h32" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`,
    car:carBody('#E53935'),car_b:carBody('#1E6FD9'),car_g:carBody('#2EA44F'),car_y:carBody('#FFC83D'),car_p:carBody('#8E44AD'),
    kite:`<path d="M100 150q-14 16 0 26t0 22" fill="none" stroke="${O}" stroke-width="4"/><path d="M92 166l16-8v16zM92 186l16-8v16z" fill="#E53935" ${s3}/>`+
      `<path d="M100 12l52 66-52 76-52-76z" fill="#FFC83D" ${st}/><path d="M100 12l52 66H100zM100 154l-52-76h52z" fill="#1E6FD9"/><path d="M100 12l52 66-52 76-52-76zM100 12v142M48 78h104" fill="none" ${st}/>`,
    block:`<path d="M40 72l28-30h102l-28 30z" fill="#FFE27A" ${st}/><path d="M142 72l28-30v100l-28 30z" fill="#E0A800" ${st}/><rect x="40" y="72" width="102" height="100" fill="#FFC83D" ${st}/>`+
      `<path d="M91 92l9 18 20 3-15 13 4 20-18-10-18 10 4-20-15-13 20-3z" fill="#E53935" ${s3}/>`,
    drum:`<path d="M58 22l50 52M146 18l-46 56" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="M58 22l50 52M146 18l-46 56" stroke="#E1A86A" stroke-width="5" stroke-linecap="round"/><circle cx="56" cy="20" r="8" fill="#FDF1EA" ${s3}/><circle cx="148" cy="16" r="8" fill="#FDF1EA" ${s3}/>`+
      `<path d="M34 96v64q0 22 66 22t66-22V96z" fill="#E53935" ${st}/><path d="M40 108l20 64 20-70 20 76 20-76 20 70 20-64" fill="none" stroke="#FFC83D" stroke-width="5" stroke-linejoin="round"/>`+
      `<ellipse cx="100" cy="96" rx="66" ry="22" fill="#FDF1EA" ${st}/>`,
    book:`<path d="M100 60q-40-22-84-10v110q44-12 84 10q40-22 84-10V50q-44-12-84 10z" fill="#fff" ${st}/><path d="M100 60v110" ${st}/>`+
      `<path d="M32 76q30-8 56 4M32 98q30-8 56 4M32 120q30-8 56 4M112 80q26-12 56-4M112 102q26-12 56-4M112 124q26-12 56-4" fill="none" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>`+
      `<path d="M16 160q44-12 84 10q40-22 84-10v10q-44-10-84 12q-40-22-84-12z" fill="#1E6FD9" ${s3}/>`,
    // Real vehicles (side views facing right). Boxes in BOX below.
    bus:`<rect x="12" y="24" width="270" height="96" rx="16" fill="#FFC83D" ${st}/><rect x="12" y="92" width="270" height="12" fill="#1A1A1A" opacity=".85"/>`+
      `<rect x="28" y="38" width="40" height="34" rx="5" fill="#BFE2FF" ${s3}/><rect x="80" y="38" width="40" height="34" rx="5" fill="#BFE2FF" ${s3}/><rect x="132" y="38" width="40" height="34" rx="5" fill="#BFE2FF" ${s3}/><rect x="184" y="38" width="40" height="34" rx="5" fill="#BFE2FF" ${s3}/>`+
      `<path d="M236 38h28q12 0 14 14v20h-42z" fill="#BFE2FF" ${s3}/><rect x="238" y="78" width="10" height="38" fill="#E0A800" ${s3}/><rect x="270" y="96" width="14" height="10" rx="3" fill="#FFE27A" ${s3}/>`+wheel(66,122,20)+wheel(230,122,20),
    truck:`<rect x="10" y="20" width="170" height="92" rx="8" fill="#fff" ${st}/><path d="M26 40h138M26 92h138" stroke="#1E6FD9" stroke-width="10"/>`+
      `<path d="M184 46h44q10 0 16 10l22 30v26q0 6-6 6h-76z" fill="#E53935" ${st}/><path d="M196 56h30l18 26h-48z" fill="#BFE2FF" ${s3}/><rect x="256" y="96" width="12" height="10" rx="3" fill="#FFE27A" ${s3}/>`+
      `<rect x="10" y="112" width="262" height="10" fill="#555" ${s3}/>`+wheel(54,124,20)+wheel(112,124,20)+wheel(230,124,20),
    boat:`<path d="M128 40V8" ${st}/><path d="M128 8l34 10-34 10z" fill="#E53935" ${s3}/>`+
      `<rect x="70" y="40" width="110" height="52" rx="8" fill="#fff" ${st}/><rect x="84" y="52" width="26" height="22" rx="4" fill="#BFE2FF" ${s3}/><rect x="122" y="52" width="26" height="22" rx="4" fill="#BFE2FF" ${s3}/><rect x="158" y="52" width="14" height="22" rx="4" fill="#BFE2FF" ${s3}/>`+
      `<path d="M10 92h224l-26 50H40z" fill="#1E6FD9" ${st}/><path d="M18 106h208" stroke="#fff" stroke-width="8"/>`+
      `<circle cx="70" cy="122" r="7" fill="#fff" ${s3}/><circle cx="110" cy="122" r="7" fill="#fff" ${s3}/><circle cx="150" cy="122" r="7" fill="#fff" ${s3}/>`+
      `<path d="M0 150q20-12 40 0t40 0 40 0 40 0 40 0 40 0" fill="none" stroke="#5FA8E6" stroke-width="7" stroke-linecap="round"/>`,
    // Icons and gestures
    g_please:`<path d="M84 186V98q0-34 16-64q16 30 16 64v88z" fill="#F6C9A0" ${st}/><path d="M100 40v146" ${s3}/><path d="M60 186h80" ${st}/><path d="M52 60q-14 8-16 24M148 60q14 8 16 24" fill="none" stroke="#EF8A68" stroke-width="7" stroke-linecap="round"/>`,
    g_quiet:`<path d="M44 120q56-34 112 0q-56 46-112 0z" fill="#E86A7E" ${st}/><path d="M44 120h112" ${s3}/><rect x="88" y="36" width="26" height="130" rx="13" fill="#F6C9A0" ${st}/><path d="M92 58q9 6 18 0" fill="none" ${s3}/>`,
    g_ok:`<path d="M48 96h30l20-50q4-12 16-8q10 4 8 18l-6 40h40q16 0 14 16l-10 52q-2 12-16 12H78l-30-4z" fill="#F6C9A0" ${st}/><rect x="22" y="92" width="34" height="90" rx="8" fill="#5FA8E6" ${st}/>`,
    g_sorry:`<path d="M100 176q-74-42-74-94q0-36 36-36q26 0 38 26q12-26 38-26q36 0 36 36q0 52-74 94z" fill="#FF8FB8" ${st}/><path d="M60 78q2-14 16-16" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
    g_thanks:`<path d="M100 92q-38-22-38-48q0-20 20-20q12 0 18 12q6-12 18-12q20 0 20 20q0 26-38 48z" fill="#E53935" ${st}/><path d="M14 150q30-6 56-22q14-8 26 0l40 0q14 0 14 12t-14 12h-30q40 0 56-10q14-6 20 4q4 10-8 16l-40 22q-12 6-26 6H14z" fill="#F6C9A0" ${st}/><path d="M36 50l8 10M164 50l-8 10M100 0v12" stroke="#FFC83D" stroke-width="7" stroke-linecap="round"/>`,
    snd_noisy:`<path d="M24 76h30l40-32v112l-40-32H24z" fill="#16223F" ${st}/><path d="M116 72q16 28 0 56M138 54q30 46 0 92M160 36q44 64 0 128" fill="none" stroke="#EF8A68" stroke-width="10" stroke-linecap="round"/>`,
    snd_quiet:`<path d="M24 76h30l40-32v112l-40-32H24z" fill="#16223F" ${st}/><path d="M118 88q8 12 0 24" fill="none" stroke="#5FA8E6" stroke-width="8" stroke-linecap="round"/><path d="M146 66h26l-26 30h26M150 112h18l-18 20h18" fill="none" stroke="#5FA8E6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
    hand:`<path d="M20 120q40 0 70-14h66q16 0 16 12t-16 12h-32q44 0 52 10q4 14-12 16H92q-40 0-72-10z" fill="#F6C9A0" ${st}/><path d="M124 130h-30" ${s3}/>`,
    point:`<path d="M20 90h46q8-18 30-18h80q14 0 14 12t-14 12h-62l-4 4q20 0 20 12t-14 12q10 2 10 12t-12 12H66q-26 0-46-10z" fill="#F6C9A0" ${st}/>`,
    baby:`<path d="M30 110h140v40q0 26-26 26H56q-26 0-26-26z" fill="#BFE2FF" ${st}/><path d="M24 110h152" ${st}/><rect x="40" y="96" width="120" height="18" rx="9" fill="#FFF3D6" ${s3}/>`+
      `<circle cx="72" cy="88" r="30" fill="#F6C9A0" ${st}/><path d="M58 86q6 5 12 0M78 86q6 5 12 0" fill="none" ${s3}/><circle cx="74" cy="100" r="3" fill="${O}"/><path d="M50 70q20-20 44-6" fill="none" stroke="#8B5A2B" stroke-width="6" stroke-linecap="round"/>`+
      `<path d="M120 40h22l-22 26h22M150 14h16l-16 18h16" fill="none" stroke="#5FA8E6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`+wheel(60,182,12)+wheel(140,182,12),
    flag:`<path d="M40 190V20" stroke="${O}" stroke-width="9" stroke-linecap="round"/><rect x="44" y="24" width="130" height="90" fill="#fff" ${st}/>`+
      [0,1,2].map(r=>[0,1,2,3].map(c=>(r+c)%2?'':`<rect x="${44+c*32.5}" y="${24+r*30}" width="32.5" height="30" fill="${O}"/>`).join('')).join('')+`<rect x="44" y="24" width="130" height="90" fill="none" ${st}/>`,
    books:`<rect x="20" y="40" width="30" height="140" fill="#E53935" ${st}/><rect x="50" y="60" width="26" height="120" fill="#1E6FD9" ${st}/><rect x="76" y="30" width="34" height="150" fill="#2EA44F" ${st}/><rect x="110" y="56" width="26" height="124" fill="#FFC83D" ${st}/><path d="M140 74l26-8 20 110-26 8z" fill="#8E44AD" ${st}/><path d="M10 182h180" ${st}/>`,
    party:`<path d="M60 120q10 40-10 76M120 110q-6 40 10 86" fill="none" stroke="${O}" stroke-width="3"/><ellipse cx="60" cy="74" rx="38" ry="46" fill="#E53935" ${st}/><ellipse cx="124" cy="66" rx="38" ry="46" fill="#1E6FD9" ${st}/><path d="M54 118l6 6 6-6zM118 110l6 6 6-6z" fill="${O}"/><path d="M44 52q6-14 18-18M108 44q6-14 18-18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`,
    store:`<rect x="30" y="70" width="140" height="116" fill="#FFF3D6" ${st}/><path d="M18 70l14-40h136l14 40z" fill="#EF8A68" ${st}/><path d="M18 70q14 22 27 0q14 22 27 0q14 22 27 0q14 22 27 0q14 22 27 0q14 22 27 0" fill="#fff" ${s3}/>`+
      `<rect x="44" y="104" width="52" height="46" fill="#BFE2FF" ${s3}/><rect x="112" y="110" width="42" height="76" fill="#C98B4E" ${s3}/><circle cx="70" cy="128" r="11" fill="#FFC83D" ${s3}/>`,
    zoo:`<path d="M20 186V96M60 186V96M100 186V96M140 186V96M180 186V96" stroke="#8B5A2B" stroke-width="12" stroke-linecap="round"/><path d="M14 118h172M14 164h172" stroke="#A86B34" stroke-width="10"/>`+
      `<path d="M100 22l9 12 13-6 1 14 14 2-7 12 11 9-13 7 5 14-14-1-2 14-12-7-9 12-9-12-12 7-2-14-14 1 5-14-13-7 11-9-7-12 14-2 1-14 13 6z" fill="#8B4A1E" ${st}/><circle cx="100" cy="66" r="24" fill="#E0A84E" ${st}/><path d="M92 64q4 4 8 0M100 64q4 4 8 0" fill="none" ${s3}/><path d="M96 76h8l-4 4z" fill="${O}" ${s3}/>`,
    park:`<rect x="58" y="110" width="22" height="76" rx="5" fill="#8B5A2B" ${st}/><path d="M68 18q36 0 42 32q26 8 20 40q-8 22-42 20H50q-38 2-40-24q-2-28 22-34q6-34 36-34z" fill="#3FA34D" ${st}/>`+
      `<path d="M150 30l26 32-26 36-26-36z" fill="#FF8FB8" ${st}/><path d="M150 98q-10 30 8 50t-8 38" fill="none" stroke="${O}" stroke-width="3"/><path d="M10 186h180" stroke="#3FA34D" stroke-width="10" stroke-linecap="round"/>`,
    yes:`<circle cx="100" cy="100" r="80" fill="#29965C" ${st}/><path d="M60 102l28 28 54-60" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`,
    no:`<circle cx="100" cy="100" r="80" fill="#E5533A" ${st}/><path d="M66 66l68 68M134 66l-68 68" stroke="#fff" stroke-width="18" stroke-linecap="round"/>`,
  };
  const BOX={bus:[296,146],truck:[280,148],boat:[240,160]};
  // Trains: an engine plus n cars (n=1 short, n=4 long). Pencils: len = body length.
  function train(n,col){const cols=['#E53935','#FFC83D','#2EA44F','#8E44AD','#FF8C1A'];let s='';
    for(let i=0;i<n;i++){const x=16+i*86;s+=`<rect x="${x+72}" y="96" width="18" height="8" fill="#555" ${s3}/><rect x="${x}" y="58" width="76" height="46" rx="7" fill="${cols[(i+(col||0))%cols.length]}" ${st}/><rect x="${x+12}" y="68" width="52" height="16" rx="4" fill="#fff" opacity=".55"/>`+wheel(x+18,110,12)+wheel(x+58,110,12);}
    const e=16+n*86;
    s+=`<rect x="${e}" y="34" width="46" height="74" rx="6" fill="#1E6FD9" ${st}/><rect x="${e-4}" y="26" width="54" height="12" rx="4" fill="#16223F" ${st}/><rect x="${e+10}" y="46" width="26" height="22" rx="4" fill="#BFE2FF" ${s3}/>`+
      `<rect x="${e+44}" y="58" width="60" height="50" rx="12" fill="#1E6FD9" ${st}/><rect x="${e+70}" y="30" width="18" height="30" rx="3" fill="#16223F" ${st}/><path d="M${e+104} 104l12 8h-16z" fill="#555" ${s3}/>`+
      `<circle cx="${e+100}" cy="74" r="6" fill="#FFE27A" ${s3}/>`+wheel(e+22,108,16)+wheel(e+66,112,12)+wheel(e+92,112,12);
    return {w:e+124,h:132,s};}
  function pencil(len){return {w:len+70,h:80,s:`<rect x="4" y="22" width="22" height="36" rx="8" fill="#FF8FB8" ${st}/><rect x="22" y="20" width="18" height="40" fill="#C9CBD3" ${st}/>`+
    `<rect x="40" y="20" width="${len}" height="40" fill="#FFC83D" ${st}/><path d="M40 34h${len}M40 46h${len}" stroke="#E0A800" stroke-width="4"/>`+
    `<path d="M${40+len} 20l26 20-26 20z" fill="#F2D9A6" ${st}/><path d="M${58+len} 34l8 6-8 6z" fill="${O}"/>`};}
  // Where a patch goes on an old toy (its own drawing units).
  const PATCH={teddy:[124,150],ball:[78,128],doll:[116,148],robot:[126,152],car:[110,124],kite:[78,80],block:[108,140],drum:[72,148],train:[40,82],pencil:[70,40],bus:[120,96],truck:[100,70],boat:[60,112]};
  function patch(x,y){return `<g transform="translate(${x} ${y}) rotate(-10)"><rect x="-17" y="-14" width="34" height="28" rx="5" fill="#D9C3A0" stroke="#1A1A1A" stroke-width="3"/><path d="M-17 -7h-5M-17 6h-5M17 -7h5M17 6h5M-8 -14v-5M7 -14v-5M-8 14v5M7 14v5" stroke="#1A1A1A" stroke-width="2.5"/></g>`;}
  function get(k,o){o=o||{};let vb,body;const base=k.split('_')[0];
    if(k==='train'||k==='trainL'||k==='trainS'){const t=train(o.cars||(k==='trainL'?4:k==='trainS'?1:3),o.col);vb=[t.w,t.h];body=t.s;}
    else if(k==='pencil'||k==='pencilL'||k==='pencilS'){const p=pencil(o.len||(k==='pencilL'?300:k==='pencilS'?50:160));vb=[p.w,p.h];body=p.s;}
    else{vb=BOX[k]||[200,200];body=A[k]||'';}
    if(o.old){const pk=PATCH[base.replace(/[LS]$/,'')]||[100,100];body+=patch(pk[0],pk[1])+`<path d="M${pk[0]-50} ${pk[1]-40}l12 10-6 6 10 8" fill="none" stroke="#1A1A1A" stroke-width="3" opacity=".55"/>`;}
    return {vb,body};}
  return {
    svg:(k,o)=>{const g=get(k,o);return `<svg viewBox="0 0 ${g.vb[0]} ${g.vb[1]}" aria-hidden="true" preserveAspectRatio="xMidYMax meet">${g.body}</svg>`;},
    box:(k,o)=>get(k,o).vb,has:k=>!!A[k]||/^(train|pencil)/.test(k)};
})();
const STAR='<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 14l25 54 59 7-44 40 12 58-52-30-52 30 12-58-44-40 59-7z" fill="#FFC83D" stroke="#1A1A1A" stroke-width="8" stroke-linejoin="round"/></svg>';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const CAPW=s=>s.charAt(0).toUpperCase()+s.slice(1);
const AA=w=>(/^[aeiou]/i.test(w)?'an ':'a ')+w; // "an old car"
// A toy (or vehicle) on the stage. w = width in stage px; height follows the drawing.
// o: n (how many, shown side by side), old, nw (new: sparkles), hl, ok, dim, hide, sil, id, attr, z, cls, pop, flip, lab, scale (big/small inside the same box).
function toy(k,x,y,w,o){o=o||{};const n=o.n||1,vb=U8.box(k,o),one=w/(n>1?n*.78+.22:1),h=Math.round(one*vb[1]/vb[0]);let inner='';
  for(let i=0;i<n;i++)inner+=`<div class="tw" style="left:${i*one*.78}px;width:${one}px;height:${h}px">${U8.svg(k,o)}</div>`;
  const sp=o.nw?`<i class="spk1" style="left:-4%;top:6%"></i><i class="spk1" style="right:-2%;top:-6%;animation-delay:.5s"></i><i class="spk1" style="right:12%;bottom:4%;animation-delay:1s"></i>`:'';
  return `<div class="toy${o.old?' old':''}${o.hl?' hl':''}${o.ok?' ok':''}${o.dim?' dim':''}${o.hide?' hide':''}${o.sil?' sil':''}${o.flip?' flip':''}${o.cls?' '+o.cls:''}${o.pop&&fresh(o.pop)?' pop':''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px${o.z?';z-index:'+o.z:''}"${o.attr?' '+o.attr:''}>${inner}${sp}${o.lab?`<span class="lab">${T(o.lab)}</span>`:''}</div>`;}
function toyH(k,w,o){const vb=U8.box(k,o||{}),n=(o&&o.n)||1;return Math.round(w/(n>1?n*.78+.22:1)*vb[1]/vb[0]);}
// A picture card. The word under it is hidden while the child must listen (o.nolab).
function icard(k,x,y,w,h,o){o=o||{};return `<div class="pcard${o.hl?' hl':''}${o.ok?' ok':''}${o.dim?' dim':''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:${o.fs||40}px"${o.attr?' '+o.attr:''}><div class="cpic">${o.html||U8.svg(k,o.so)}</div>${o.nolab?'<span style="visibility:hidden">·</span>':`<span>${T(o.t||k)}</span>`}</div>`;}
function cFrame(html,y,o){o=o||{};return `<div class="cf" style="top:${y}px${o.left!=null?';justify-content:flex-start;padding-left:'+o.left+'px':''}${o.w?';width:'+o.w+'px;right:auto':''}"><div class="frame${o.q?' q':''}${o.a?' a':''}" style="position:relative${o.fs?';font-size:'+o.fs+'px':''}">${html}</div></div>`;}
function starsRow(n,x,y,o){o=o||{};let s='';for(let i=0;i<(o.of||n);i++)s+=`<i class="${i<n?'on':''}">${STAR}</i>`;return `<div class="stars" style="left:${x}px;top:${y}px">${s}</div>`;}
function faceImg(c,e){return EXPR_DIR+c+'_'+(e||'happy')+'.png';}
function faceDot(c,x,y,s,e){return `<div class="fdot" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px"><img src="${faceImg(c,e)}" alt=""></div>`;}
function recapBadges(add){RECAP.forEach((b,i)=>{const on=S.badges.includes(i);add(`<div class="obj ocard${on?' hl pop':' dim'}" style="left:1380px;top:${160+i*200}px;width:120px;height:120px">${U8.has(b.k)?U8.svg(b.k):CSObj.svg(b.k)}</div>`);if(on)add(`<div class="idea" style="left:1300px;top:${292+i*200}px;font-size:22px;width:280px;text-align:center;white-space:normal;padding:2px 8px">${T(b.t)}</div>`);});}
// Backdrops (no words). Toy store: shelves, bunting, checked floor.
function bgSvg(inner){return `<div class="room"><svg class="roomsvg" viewBox="0 0 1600 816" preserveAspectRatio="none" aria-hidden="true">${inner}</svg></div>`;}
const unwrap=s=>s.replace(/<\/?svg[^>]*>/g,'');
function shelfUnit(x,toys){let s=`<rect x="${x}" y="150" width="230" height="470" fill="#C98B4E" stroke="#1A1A1A" stroke-width="5"/><rect x="${x+14}" y="164" width="202" height="442" fill="#F6D7B0"/>`;
  [300,450,600].forEach(y=>s+=`<rect x="${x}" y="${y}" width="230" height="18" fill="#A86B34" stroke="#1A1A1A" stroke-width="4"/>`);
  (toys||[]).forEach((k,i)=>{const r=Math.floor(i/2),c=i%2;s+=`<g transform="translate(${x+20+c*100} ${190+r*150}) scale(.5)" opacity=".9">${unwrap(U8.svg(k))}</g>`;});return s;}
function storeBg(add,o){o=o||{};add(bgSvg(`<rect width="1600" height="816" fill="#FFF1E0"/>${Array.from({length:20},(_,i)=>`<rect x="${i*80}" width="40" height="600" fill="#FBE6CF"/>`).join('')}
  ${o.plain?'':`<path d="M0 40q200 50 400 0t400 0 400 0 400 0" fill="none" stroke="#1A1A1A" stroke-width="3"/>`}
  ${o.plain?'':Array.from({length:16},(_,i)=>{const x=i*100+30,y=40+Math.sin((i%4)/4*Math.PI)*0+((i%4===1||i%4===2)?22:8);return `<path d="M${x} ${y}l40 0-20 40z" fill="${['#EF8A68','#5FA8E6','#FFC83D','#2EA44F'][i%4]}" stroke="#1A1A1A" stroke-width="3" stroke-linejoin="round"/>`;}).join('')}
  ${o.noShelves?'':shelfUnit(-40,['block','ball','kite','robot','car','doll'])+shelfUnit(1410,['ball','teddy','block','drum','doll','car'])}
  <rect y="600" width="1600" height="216" fill="#F6D7B0"/>${Array.from({length:16},(_,i)=>Array.from({length:3},(_,j)=>(i+j)%2?'':`<rect x="${i*100}" y="${600+j*72}" width="100" height="72" fill="#EFC897"/>`).join('')).join('')}
  <path d="M0 600h1600" stroke="#1A1A1A" stroke-width="5" opacity=".35"/>`));}
// Reading corner / library: book shelves and a rug.
function readBg(add){const cols=['#E53935','#1E6FD9','#2EA44F','#FFC83D','#8E44AD','#FF8C1A'];let books='';
  [[60,140],[60,300],[1240,140],[1240,300]].forEach(([x,y],j)=>{let bx=x+10;for(let i=0;bx<x+290;i++){const w=22+((i*7+j*3)%4)*6,h=90+((i*5+j)%3)*16;books+=`<rect x="${bx}" y="${y+130-h}" width="${w}" height="${h}" fill="${cols[(i+j)%6]}" stroke="#1A1A1A" stroke-width="3"/>`;bx+=w+3;}});
  add(bgSvg(`<rect width="1600" height="816" fill="#EAF3FB"/><rect x="40" y="110" width="340" height="490" fill="#C98B4E" stroke="#1A1A1A" stroke-width="5"/><rect x="1220" y="110" width="340" height="490" fill="#C98B4E" stroke="#1A1A1A" stroke-width="5"/>
  ${[270,430,590].map(y=>`<rect x="40" y="${y}" width="340" height="16" fill="#A86B34" stroke="#1A1A1A" stroke-width="4"/><rect x="1220" y="${y}" width="340" height="16" fill="#A86B34" stroke="#1A1A1A" stroke-width="4"/>`).join('')}${books}
  <rect y="600" width="1600" height="216" fill="#D9E6C5"/><path d="M0 600h1600" stroke="#1A1A1A" stroke-width="5" opacity=".35"/><ellipse cx="800" cy="720" rx="560" ry="80" fill="#BFE2FF" stroke="#1A1A1A" stroke-width="4"/>`));}
// Toy store window: town outside (far), counter inside (near). Lanes for far vehicles: rail y≈250, road y≈370, river y≈470.
function windowBg(add){add(bgSvg(`<rect width="1600" height="816" fill="#FFF1E0"/>
  <rect x="40" y="96" width="1520" height="470" rx="14" fill="#CFEAFB" stroke="#1A1A1A" stroke-width="6"/>
  <circle cx="1420" cy="170" r="44" fill="#FFE27A"/><path d="M160 160q26-26 60-6q26-12 44 8h-104zM900 140q26-26 60-6q26-12 44 8h-104z" fill="#fff"/>
  <path d="M44 300q300-90 640-10t860-20v300H44z" fill="#A8D98C"/>
  <path d="M44 262h1512" stroke="#8B5A2B" stroke-width="10"/><path d="M44 280h1512" stroke="#8B5A2B" stroke-width="6" stroke-dasharray="6 22"/>
  <rect x="44" y="340" width="1512" height="70" fill="#9AA5B4"/><path d="M44 375h1512" stroke="#fff" stroke-width="5" stroke-dasharray="40 30"/>
  <rect x="44" y="440" width="1512" height="122" fill="#8EC5F0"/><path d="M120 480q20-10 40 0M520 520q20-10 40 0M980 486q20-10 40 0M1320 530q20-10 40 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <path d="M800 96v470" stroke="#1A1A1A" stroke-width="10"/><rect x="40" y="96" width="1520" height="470" rx="14" fill="none" stroke="#C98B4E" stroke-width="18"/>
  <rect y="600" width="1600" height="216" fill="#F6D7B0"/><rect x="0" y="620" width="1600" height="40" fill="#C98B4E" stroke="#1A1A1A" stroke-width="5"/><rect x="0" y="660" width="1600" height="156" fill="#E1A86A"/>`));}
// Trip map (Lesson 4 challenge): land, river, island.
function mapBg(add){add(bgSvg(`<rect width="1600" height="816" fill="#A8D98C"/><path d="M820 0q-80 200 20 420t-40 396h300q100-200 0-420t60-396z" fill="#8EC5F0" stroke="#1A1A1A" stroke-width="5"/>
  <path d="M200 520q200-40 360-200t260-80" fill="none" stroke="#9AA5B4" stroke-width="40" stroke-linecap="round"/><path d="M200 640q260 0 420-80" fill="none" stroke="#8B5A2B" stroke-width="10" stroke-dasharray="4 18"/>
  <path d="M1150 300q160-40 300 40" fill="none" stroke="#9AA5B4" stroke-width="40" stroke-linecap="round"/>`));}
// Sound effects (the student screen plays them; the teacher triggers them with fx(k)). Prompts, never answers.
let AC8=null,lastFx=null;
function ac8(){if(!AC8){try{AC8=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC8&&AC8.state==='suspended')AC8.resume();return AC8;}
function tone(type,f0,f1,t0,dur,vol){const a=ac8();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.05);}
function noise(t0,dur,vol,freq,q){const a=ac8();if(!a)return;const n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime+t0;s.buffer=b;f.type='bandpass';f.frequency.value=freq||800;f.Q.value=q||1;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t);}
const SFX={
  drum:()=>[0,.32,.64,.82,1.1].forEach(t=>{tone('sine',150,50,t,.28,.8);noise(t,.12,.5,300,1);}),
  horn:()=>[0,.32].forEach(t=>{tone('square',440,0,t,.24,.16);tone('square',554,0,t,.24,.1);}),
  roar:()=>{tone('sawtooth',70,150,0,1.3,.22);tone('sawtooth',95,60,1.2,.6,.18);noise(0,1.7,.3,420,.7);},
  hum:()=>tone('sine',120,130,0,1.4,.05),
  whoosh:()=>{noise(0,.7,.6,1400,.6);tone('sine',300,900,0,.6,.05);},
  putput:()=>{for(let i=0;i<6;i++){noise(i*.4,.1,.35,220,2);tone('sine',90,70,i*.4,.12,.25);}},
  beep:()=>[0,.18,.36,.6].forEach((t,i)=>tone('square',[880,660,990,520][i],0,t,.14,.1)),
  la:()=>[523,587,659,698,659,587].forEach((f,i)=>tone('triangle',f,0,i*.26,.24,.22)),
  choo:()=>{noise(0,.22,.5,1500,.8);noise(.32,.22,.5,1500,.8);tone('sine',700,0,.7,.7,.14);tone('sine',880,0,.7,.7,.1);},
  boat:()=>{tone('sawtooth',110,0,0,1.2,.1);tone('sine',112,0,0,1.2,.22);},
  bus:()=>{tone('sawtooth',80,96,0,1,.13);noise(.9,.35,.3,2500,1);},
  truck:()=>{tone('sawtooth',55,75,0,1.2,.2);tone('square',330,0,1.1,.3,.1);},
  ding:()=>{tone('sine',1320,0,0,.5,.14);tone('sine',1760,0,.08,.5,.1);},
};
function fx(k){set({fx:{k,id:uid(),t:Date.now()}});}
function playFx(){const f=S.fx;if(!f||f.id===lastFx)return;lastFx=f.id;if(Date.now()-f.t<4000&&SFX[f.k]&&activated)try{SFX[f.k]();}catch(e){}}
// Every activity slide offers the teacher natural reactions (respond to what the child actually says).
const REACT=['great','cool','wow','metoo'];
function stepsFor(n,c,N){const s=stepsFor0(n,c,N);if(n>0&&s.length&&!s.some(x=>x.row&&x.row.some(k=>REACT.includes(k))))s.push({l:`${N} reacts to what the child said`,row:REACT.filter(k=>LINES[k])});return s;}

/* =================== BASIC BOOK-PAGE STYLE + TOOLBOX (Unit 8, 2026-12-18) =================== */
/* ---------- basic book-page look (student screen only) ---------- */
(function(){const css=`
.stage.bb .top,.stage.bb .title{display:none!important}
.stage.bb .turnb{left:auto;right:30px;bottom:auto;top:128px;transform:none}
.bbh{position:absolute;left:0;right:0;top:0;height:118px;background:#fff;border-bottom:6px solid #FF8C1A;display:flex;align-items:center;gap:28px;padding:0 44px;z-index:8;box-sizing:border-box}
.bbt{display:flex;align-items:center;gap:12px;color:#fff;font:700 30px Fredoka,system-ui,sans-serif;letter-spacing:1px;padding:12px 26px 12px 18px;border-radius:99px;white-space:nowrap}
.bbt svg{width:44px;height:44px}
.bbi{font:700 52px/1.05 Fredoka,system-ui,sans-serif;color:#16223F;flex:1}
.bbp{font:600 22px Nunito,system-ui,sans-serif;color:#8a93a8;text-align:right;white-space:nowrap}.bbp b{display:block;font:700 40px Fredoka,system-ui,sans-serif;color:#16223F}
.bbt.look{background:#2E86DE}.bbt.listen{background:#8E44AD}.bbt.story{background:#E0559A}.bbt.choose{background:#1FA67A}.bbt.play{background:#F39C12}.bbt.talk{background:#EF6A4C}.bbt.review{background:#2C4A85}
.bbf{position:absolute;z-index:3;pointer-events:none}.bbf img{height:100%;display:block}
.bbo{position:absolute;z-index:3}.bbo svg{width:100%;height:100%;display:block}
.bbb{position:absolute;z-index:6;background:#fff;border:5px solid #1A1A1A;border-radius:36px;padding:14px 30px;font:700 44px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap;box-shadow:0 6px 0 rgba(0,0,0,.12);transition:transform .2s,box-shadow .2s}
.bbb:after{content:"";position:absolute;width:34px;height:34px;background:#fff;border:5px solid #1A1A1A;border-top:0;border-left:0;bottom:-21px;left:var(--tx,50px);transform:rotate(45deg)}
.bbb.r:after{left:auto;right:var(--tx,50px)}
.bbb.on{border-color:#EF8A68;box-shadow:0 0 0 8px #EF8A68;transform:scale(1.06)}.bbb.on:after{border-color:#EF8A68}
.bbb.new{animation:bbpop .3s ease-out}@keyframes bbpop{from{transform:scale(.6);opacity:0}}
.bbs{position:absolute;left:50%;transform:translateX(-50%);bottom:34px;z-index:7;background:#fff;border:6px solid #16223F;border-radius:40px;padding:14px 50px;font:700 64px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap;box-shadow:0 10px 0 rgba(22,34,63,.15)}
.bbs .gap{display:inline-block;min-width:120px;height:.9em;border-bottom:6px solid #EF8A68;vertical-align:baseline;margin:0 6px}
.bbc{position:absolute;z-index:5;background:#fff;border:6px solid #1A1A1A;border-radius:34px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:18px;box-sizing:border-box;box-shadow:0 10px 0 rgba(0,0,0,.12);cursor:pointer;transition:transform .2s}
.bbc .pic{flex:1;width:100%;display:flex;align-items:center;justify-content:center;min-height:0}.bbc .pic svg{max-width:100%;max-height:100%;height:100%}
.bbc .lab{font:700 46px Fredoka,system-ui,sans-serif;color:#16223F;margin-top:10px;white-space:nowrap}.bbc .lab.hid{visibility:hidden}
.bbc .num{position:absolute;left:-18px;top:-18px;width:58px;height:58px;border-radius:50%;background:#FF8C1A;color:#fff;font:700 34px Fredoka,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;border:5px solid #1A1A1A}
.bbc.on{border-color:#EF8A68;box-shadow:0 0 0 8px #EF8A68;transform:scale(1.04)}
.bbc.ok{border-color:#29965C;box-shadow:0 0 0 8px #29965C}
.bbc .tick,.bbk{position:absolute;z-index:7;width:76px;height:76px;border-radius:50%;background:#29965C;color:#fff;font:700 50px Fredoka,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;border:5px solid #1A1A1A}
.bbc .tick{right:-20px;top:-20px}
.bbn{position:absolute;top:150px;width:740px;height:620px;border:6px solid #1A1A1A;border-radius:30px;overflow:hidden;background:#EAF3FB;z-index:2}
.bbn .room{position:absolute;inset:0}
.bbn .cap{position:absolute;left:0;right:0;bottom:0;background:#fff;border-top:5px solid #1A1A1A;font:700 34px Nunito,system-ui,sans-serif;color:#16223F;padding:14px 22px;z-index:8;text-align:center}
.bbn .cap.on{background:#FFE9DF}
.bbn .pn{position:absolute;left:16px;top:16px;z-index:9;width:62px;height:62px;border-radius:50%;background:#E0559A;color:#fff;font:700 38px Fredoka,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;border:5px solid #1A1A1A}
.bbn .bbb{font-size:34px;padding:10px 22px}
.bbspot{position:absolute;z-index:2;background:rgba(255,255,255,.85);border:5px solid #1A1A1A;border-radius:36px}
.bbspot.noisy{background:rgba(255,236,224,.95)}.bbspot.sel{border-color:#EF8A68;box-shadow:0 0 0 8px #EF8A68}
.bbspot[data-act]{cursor:pointer}
.bbstars{position:absolute;z-index:7;display:flex;gap:8px}.bbstars i{width:70px;height:70px;display:block;opacity:.25;filter:grayscale(1)}.bbstars i.on{opacity:1;filter:none}.bbstars svg{width:100%;height:100%}
.bbsay{position:absolute;left:0;right:0;bottom:0;height:150px;background:#fff;border-top:6px solid #FF8C1A;z-index:8;display:flex;align-items:center;gap:22px;padding:0 44px;font:700 34px Nunito,system-ui,sans-serif;color:#8a93a8}
.bbsay span{border:5px solid #16223F;border-radius:26px;padding:10px 26px;font:700 42px Fredoka,system-ui,sans-serif;color:#16223F}
.bbz{position:absolute;z-index:4;font:700 70px Fredoka,system-ui,sans-serif;color:#2C4A85;pointer-events:none}
.bbnote{position:absolute;z-index:4;font:700 90px Fredoka,system-ui,sans-serif;color:#EF8A68;pointer-events:none}
.shake{animation:shake .5s}
.bbcap{position:absolute;left:50%;transform:translateX(-50%);top:132px;white-space:nowrap;z-index:20;max-width:760px;display:flex;align-items:center;gap:16px;background:#fff;border:6px solid #1E9BA8;border-radius:34px;padding:12px 30px 12px 12px;font:700 48px/1.15 Fredoka,system-ui,sans-serif;color:#16223F;box-shadow:0 10px 0 rgba(0,0,0,.15);}
.bbcap i{flex:none;width:70px;height:70px;border-radius:50%;background:#1E9BA8;color:#fff;display:grid;place-items:center;font:800 46px Fredoka,system-ui,sans-serif;font-style:normal}
.bbcap.praise{border-color:#29965C}.bbcap.praise i{background:#29965C;font-size:40px}
`;try{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}catch(e){}})();
const BB_ICON={
 look:'<svg viewBox="0 0 48 48"><path d="M4 24q20-22 40 0-20 22-40 0z" fill="none" stroke="#fff" stroke-width="4"/><circle cx="24" cy="24" r="7" fill="#fff"/></svg>',
 listen:'<svg viewBox="0 0 48 48"><path d="M14 20a10 10 0 1 1 20 0c0 7-8 9-8 16a6 6 0 0 1-11 2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M20 21a4 4 0 0 1 8 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
 story:'<svg viewBox="0 0 48 48"><path d="M24 12q-9-5-19-3v28q10-2 19 3 9-5 19-3V9q-10-2-19 3zM24 12v28" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>',
 choose:'<svg viewBox="0 0 48 48"><path d="M18 6v22l-5-4q-4-3-6 1l10 14q3 4 8 4h8q7 0 8-7l2-12q0-4-4-4h-12V6q0-4-4-4t-5 4z" fill="#fff"/></svg>',
 play:'<svg viewBox="0 0 48 48"><path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="#fff"/></svg>',
 talk:'<svg viewBox="0 0 48 48"><path d="M4 8h26v16H14l-7 6v-6H4z" fill="#fff"/><path d="M34 18h10v16h-3v6l-7-6H20v-6h14z" fill="#fff" opacity=".8"/></svg>',
 review:'<svg viewBox="0 0 48 48"><path d="M8 25l10 10L40 12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
const BB_NAME={look:'LOOK',listen:'LISTEN',story:'STORY',choose:'CHOOSE',play:'GAME',talk:'TALK',review:'REVIEW'};
const BB_WAVES='<svg viewBox="0 0 110 130"><path d="M20 40q20 25 0 50" fill="none" stroke="#EF8A68" stroke-width="11" stroke-linecap="round"/><path d="M48 22q34 43 0 86" fill="none" stroke="#EF8A68" stroke-width="11" stroke-linecap="round"/><path d="M76 6q48 59 0 118" fill="none" stroke="#EF8A68" stroke-width="11" stroke-linecap="round"/></svg>';
const LEO_BOOK=A+'leo_book.png';
const face=(c,e)=>EXPR_DIR+c+'_'+e+'.png';
function bbHead(sl){return `<div class="bbh"><div class="bbt ${sl.type}">${BB_ICON[sl.type]}${BB_NAME[sl.type]}</div><div class="bbi">${T(sl.line)}</div><div class="bbp"><b>${S.slide+1}</b>of ${SLIDES.length}</div></div>`;}
const bbFig=(src,x,bot,h)=>`<div class="bbf" style="left:${x}px;top:${bot-h}px;height:${h}px"><img src="${src}" alt=""></div>`;
const bbObj=(k,x,y,w,h,o)=>`<div class="bbo${o&&o.cls?' '+o.cls:''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o&&o.act?` data-act="${o.act}"`:''}${o&&o.id?` id="${o.id}"`:''}>${U8.svg(k)}</div>`;
const bbWaves=(x,y,s)=>`<div class="waves on" style="left:${x}px;top:${y}px;width:${s*.85}px;height:${s}px">${BB_WAVES}</div>`;
// A speech bubble. key = the line it shows; it lights up while that line plays.
const bbBub=(k,x,y,o)=>{o=o||{};const t=o.t||LINES[k].t;return `<div class="bbb${o.r?' r':''}${S.hl===k?' on':''}${o.cls?' '+o.cls:''}" style="left:${x}px;top:${y}px${o.fs?';font-size:'+o.fs+'px':''}${o.tx?';--tx:'+o.tx+'px':''}">${T(t)}</div>`;};
const bbSent=t=>`<div class="bbs">${/<span/.test(t)?t:T(t)}</div>`;
const bbBg=f=>{let s='';f(x=>s+=x);return s;};
const bbStars=(n,of,x,y)=>`<div class="bbstars" style="left:${x}px;top:${y}px">${Array.from({length:of},(_,i)=>`<i class="${i<n?'on':''}">${STAR}</i>`).join('')}</div>`;
// Header, question / praise caption: every Unit 8 slide 1..last-1 (slides set type + line).
function bbAfter(n){const st=document.getElementById('stage');if(!st)return;const sl=SLIDES[S.slide];const on=n>0&&n<LAST&&!!sl.type;st.classList.toggle('bb',on);
  const ov=st.querySelector('#ov');if(!ov)return;
  if(on&&!ov.querySelector('.bbh'))ov.insertAdjacentHTML('beforeend',bbHead(sl));
  if(S.cap)ov.insertAdjacentHTML('beforeend',`<div class="bbcap ${S.cap.k}"><i>${S.cap.k==='praise'?'★':'?'}</i><span>${T(S.cap.t)}</span></div>`);}
/* ---------- Toolbox teacher panel (2026-12-18, Marc: a guide of what you CAN do, not orders) ---------- */
// ask: shows the question on the student screen (tap again to hide) and plays its recording if there is one.
// praise: shows the praise with a little sparkle. stuck: ideas only (no button). Rewards are added by the player.
const ask=(t,k)=>({t,on:!!(S.cap&&S.cap.t===t),f:()=>{if(S.cap&&S.cap.t===t){set({cap:null});return;}set({cap:{t,k:'ask'}});if(k)word(k);}});
let praiseT=null;
const praise=(t,extra)=>({t,f:()=>{clearTimeout(praiseT);set({cap:{t,k:'praise'}});fire({t:'celebrate'});if(extra)extra();praiseT=setTimeout(()=>{if(S.cap&&S.cap.k==='praise'){set({cap:null});drawTeacher();}},4000);}});
const tip=t=>({t});
const playIt=(t,f,on)=>({t,f,on});
// Toolbox made from a lesson's step list (lessons built before the Toolbox): questions -> You can ask, buttons and actions -> You can play,
// "✓" steps -> When they say it, "Not yet" -> If they're stuck. The lesson's "no answer" help and tips are added as ideas.
const BB_PRAISE=['Great job!','Well done!','Good try!'];
function autoToolbox(n,steps,o){o=o||{};const sl=SLIDES[S.slide];const g={ask:[],play:[],game:[],praise:[],stuck:[]},extra=[];
  const clean=l=>String(l).replace(/^▶\s*/,'').replace(/\s*\((?:or|frame)[^)]*\)\s*$/,'').trim();
  steps.forEach(s=>{const l=s.l||'';
    if(s.btns){if(!s.btns.length)return;const isQ=s.btns.every(b=>b.q);extra.push({g:isQ?'ask':'play',t:clean(l.replace(/\s*\(.*\)\s*$/,'')),items:s.btns.map(b=>({t:String(b.t).replace(/^▶\s*/,''),on:b.on,f:b.f}))});return;}
    if(s.row||!s.f)return;
    if(/✓/.test(l)){g.game.push({t:'✓ '+clean(l.replace(/\s*✓\s*/,': ')).replace(/:\s*$/,''),f:s.f});return;}
    if(/^Not yet/i.test(l)){g.stuck.push({t:clean(l.replace(/^Not yet:?\s*/i,'')).replace(/^./,c=>c.toUpperCase()),f:s.f});return;}
    if(s.q&&/^"/.test(l)){const t=l.replace(/^"/,'').replace(/".*$/,'');g.ask.push({t,on:!!(S.cap&&S.cap.t===t),f:()=>{if(S.cap&&S.cap.t===t){set({cap:null});return;}set({cap:{t,k:'ask'}});s.f();}});return;}
    g.play.push({t:clean(l),on:s.on,f:s.f});});
  (o.ask||[]).forEach(t=>g.ask.push(ask(t)));
  (o.praise||BB_PRAISE).forEach(t=>g.praise.push(praise(t)));
  (sl.br||[]).filter(b=>/no answer|silen/i.test(b[0])).map(b=>b[1]).concat(o.tips||[]).forEach(t=>g.stuck.push(tip(t)));
  const out=[];
  if(g.ask.length)out.push({g:'ask',items:g.ask});
  if(g.play.length)out.push({g:'play',items:g.play});
  extra.forEach(x=>out.push(x));
  if(g.game.length)out.push({g:'game',t:'When they say it',items:g.game});
  out.push({g:'praise',items:g.praise});
  if(g.stuck.length)out.push({g:'stuck',items:g.stuck});
  return out;}

