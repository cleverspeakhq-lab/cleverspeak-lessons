/* =================== SHARED DATA (Unit 7: Science Day) =================== */
// Unit 7 drawings live here (not in shared/objects.js) so Unit 7 and Unit 8 never edit the same file.
// Temporary flat art in the house style (FUTURE-ASSETS.md).
const SK='#FDB26B',OL='#1A1A1A',HAIR7='#6B3E26',SHIRT7='#5FA8E6',SHORTS7='#2C4A85',CORAL7='#EF8A68';
let _gid7=0;
// The body poster: a friendly child figure, barefoot, front view (viewBox 0 0 400 740).
// o.hl: words or part ids that glow. o.mv: a word whose part moves once. o.vb: view box (crop). o.show: face parts on/off (Funny Face Fix).
const PARTS={arm:['armR'],arms:['armL','armR'],hand:['handR'],hands:['handL','handR'],finger:['fR1'],fingers:['fingersL','fingersR'],
  leg:['legR'],legs:['legL','legR'],foot:['footR'],feet:['footL','footR'],toe:['tR0'],toes:['toesL','toesR'],
  eye:['eyeR'],eyes:['eyeL','eyeR'],ear:['earR'],ears:['earL','earR'],nose:['nose'],mouth:['mouth']};
const MVTYPE={arm:'arm',arms:'arm',hand:'hand',hands:'hand',finger:'fing',fingers:'fing',leg:'leg',legs:'leg',foot:'foot',feet:'foot',toe:'toe',toes:'toe',
  eye:'eye',eyes:'eye',ear:'ear',ears:'ear',nose:'nose',mouth:'mouth'};
const PLURAL={arm:'arms',hand:'hands',finger:'fingers',leg:'legs',foot:'feet',toe:'toes',eye:'eyes',ear:'ears',nose:'nose',mouth:'mouth'};
const SING={};Object.keys(PLURAL).forEach(k=>{SING[k]=k;SING[PLURAL[k]]=k;});
const isPl=w=>w!==SING[w];
function bodySvg(o){
  o=o||{};const g='glw7_'+(++_gid7);const hl=new Set();(o.hl||[]).forEach(w=>(PARTS[w]||[w]).forEach(id=>hl.add(id)));
  const mv=new Set(o.mv?PARTS[o.mv]||[]:[]),mt=o.mv?MVTYPE[o.mv]:'';const sh=Object.assign({eyes:1,nose:1,mouth:1,ears:1},o.show||{});
  const H=id=>hl.has(id)?` filter="url(#${g})"`:'';const M=id=>mv.has(id)?` class="bm bm-${mt}${o.mvk?' k'+o.mvk%2:''}"`:'';
  const st=`stroke="${OL}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const limb=(d,w)=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="${w+10}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${SK}" stroke-width="${w}" stroke-linecap="round"/>`;
  const slot=(shape)=>`<g fill="#fff" fill-opacity=".6" stroke="#2C4A85" stroke-width="4" stroke-dasharray="9 7">${shape}</g>`;
  const side=s=>{const fin=[[116,398,132,414],[110,418,114,447],[102,422,102,453],[93,420,89,449],[85,412,76,434]];
    const toes=[[178,700,9],[165,704,7.5],[153,705,6.8],[142,703,6],[133,698,5.2]];
    const leg=`<g id="leg${s}"${M('leg'+s)}><g${H('leg'+s)}>${limb('M170 496Q173 582 166 668',38)}</g>`+
      `<g${M('foot'+s)}><g${H('foot'+s)}><ellipse cx="160" cy="686" rx="31" ry="20" fill="${SK}" ${st}/></g>`+
      `<g${M('toes'+s)}${H('toes'+s)}>${toes.map((t,i)=>`<circle cx="${t[0]}" cy="${t[1]}" r="${t[2]}" fill="${SK}" ${st}${H('t'+s+i)}/>`).join('')}</g></g></g>`;
    const arm=`<g${M('arm'+s)}><g${H('arm'+s)}>${limb('M142 236Q116 306 104 384',30)}<path d="M162 222L120 236Q110 262 118 288L158 278Z" fill="${SHIRT7}" ${st}/></g>`+
      `<g${M('hand'+s)}><g${H('hand'+s)}><g${M('fingers'+s)}${H('fingers'+s)}>${fin.map((f,i)=>`<g${H('f'+s+i)}${M('f'+s+i)}>${limb(`M${f[0]} ${f[1]}L${f[2]} ${f[3]}`,9).replace(/stroke-width="19"/,'stroke-width="17"')}</g>`).join('')}</g>`+
      `<ellipse cx="102" cy="404" rx="23" ry="25" fill="${SK}" ${st}/></g></g></g>`;
    const ear=sh.ears?`<g${M('ear'+s)}><g${H('ear'+s)}><ellipse cx="122" cy="130" rx="17" ry="23" fill="${SK}" ${st}/><path d="M127 119q-9 11 0 22" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/></g></g>`:slot(`<ellipse cx="122" cy="130" rx="17" ry="23"/>`);
    const eye=sh.eyes?`<g${M('eye'+s)}><g${H('eye'+s)}><ellipse cx="170" cy="124" rx="14" ry="16" fill="#fff" ${st}/><circle cx="171" cy="127" r="8.5" fill="${OL}"/><circle cx="174" cy="123" r="3" fill="#fff"/></g></g><path d="M155 99q15-9 30 0" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`:slot(`<ellipse cx="170" cy="124" rx="16" ry="18"/>`);
    return {leg,arm,ear,eye};};
  const L=side('L'),R=side('R'),mir=h=>`<g transform="matrix(-1 0 0 1 400 0)">${h}</g>`;
  const head=`<g${M('ears')}>${L.ear}${mir(R.ear)}</g><circle cx="200" cy="122" r="80" fill="${SK}" ${st}/>`+
    `<path d="M120 124Q112 42 200 36Q288 42 280 124Q270 88 238 78Q214 98 168 90Q134 94 120 124Z" fill="${HAIR7}" ${st}/>`+
    L.eye+mir(R.eye)+`<circle cx="148" cy="156" r="10" fill="#FF8FB8" opacity=".45"/><circle cx="252" cy="156" r="10" fill="#FF8FB8" opacity=".45"/>`+
    (sh.nose?`<g${M('nose')}><g${H('nose')}><path d="M200 132q13 16 1 23q-8 3-12-2" fill="${SK}" ${st}/></g></g>`:slot(`<circle cx="198" cy="145" r="14"/>`))+
    (sh.mouth?`<g${M('mouth')}><g${H('mouth')}><path d="M174 168Q200 198 226 168Z" fill="#B5364A" ${st}/><path d="M188 182q12 7 24 0" fill="none" stroke="#FF8FB8" stroke-width="6" stroke-linecap="round"/></g></g>`:slot(`<rect x="172" y="164" width="56" height="28" rx="14"/>`));
  const body=L.leg+mir(R.leg)+L.arm+mir(R.arm)+
    `<path d="M126 410H274L286 520H212L200 470L188 520H114Z" fill="${SHORTS7}" ${st}/>`+
    `<rect x="185" y="186" width="30" height="44" fill="${SK}" ${st}/>`+
    `<path d="M136 226Q200 208 264 226L276 424Q200 436 124 424Z" fill="${SHIRT7}" ${st}/><path d="M178 217Q200 240 222 217" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`+
    `<path d="M186 300l14-26 14 26-14 26z" fill="#FFC83D" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
  return `<svg viewBox="${o.vb||'0 0 400 740'}" aria-hidden="true"${o.extra?' '+o.extra:''}><defs><filter id="${g}" filterUnits="userSpaceOnUse" x="-100" y="-100" width="600" height="940"><feMorphology in="SourceAlpha" operator="dilate" radius="${o.gr||6}"/><feGaussianBlur stdDeviation="3"/><feComponentTransfer result="d"><feFuncA type="linear" slope="3"/></feComponentTransfer><feFlood flood-color="${CORAL7}"/><feComposite operator="in" in2="d" result="c"/><feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${o.face?'':body}${head}</svg>`;
}
// Card crops of the poster for each word (singular words glow one part).
const FVB='88 28 224 200';
const VB={arm:'190 196 190 260',hand:'246 366 108 100',finger:'246 366 108 100',leg:'150 466 170 262',foot:'192 652 100 70',toe:'192 652 100 70',
  eye:FVB,nose:FVB,mouth:FVB,ear:FVB};
function partSvg(w,o){o=o||{};const s=SING[w]||w;return bodySvg({hl:o.nohl?[]:[w],vb:isPl(w)?(['eye','ear','nose','mouth'].includes(s)?FVB:'0 20 400 720'):VB[s],mv:o.mv,mvk:o.mvk,gr:['eye','ear','nose','mouth'].includes(s)?8:isPl(w)?9:5,face:['eye','ear','nose','mouth'].includes(s)});}
// A body poster on the wall. vb crops it. Returns html.
function poster(x,y,w,h,o){o=Object.assign({gr:10},o||{});return `<div class="poster${o.cls?' '+o.cls:''}" ${o.id?`id="${o.id}" `:''}style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.attr?' '+o.attr:''}>${bodySvg(o)}</div>`;}
// Loose face parts for Funny Face Fix (viewBox 0 0 200 200).
const LOOSE={
  eyes:`<ellipse cx="62" cy="100" rx="32" ry="36" fill="#fff" stroke="${OL}" stroke-width="7"/><circle cx="64" cy="106" r="19" fill="${OL}"/><circle cx="71" cy="97" r="7" fill="#fff"/><ellipse cx="138" cy="100" rx="32" ry="36" fill="#fff" stroke="${OL}" stroke-width="7"/><circle cx="140" cy="106" r="19" fill="${OL}"/><circle cx="147" cy="97" r="7" fill="#fff"/>`,
  nose:`<path d="M96 46q48 58 6 92q-26 12-40-8" fill="${SK}" stroke="${OL}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`,
  mouth:`<path d="M30 70Q100 170 170 70Z" fill="#B5364A" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M70 112q30 18 60 0" fill="none" stroke="#FF8FB8" stroke-width="14" stroke-linecap="round"/>`,
  ears:`<ellipse cx="44" cy="100" rx="30" ry="44" fill="${SK}" stroke="${OL}" stroke-width="7"/><path d="M54 80q-16 20 0 40" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><ellipse cx="156" cy="100" rx="30" ry="44" fill="${SK}" stroke="${OL}" stroke-width="7"/><path d="M146 80q16 20 0 40" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`,
  ear:`<ellipse cx="100" cy="100" rx="40" ry="60" fill="${SK}" stroke="${OL}" stroke-width="8"/><path d="M114 72q-22 28 0 56" fill="none" stroke="${OL}" stroke-width="7" stroke-linecap="round"/>`,
  eye:`<ellipse cx="100" cy="100" rx="46" ry="52" fill="#fff" stroke="${OL}" stroke-width="8"/><circle cx="103" cy="108" r="27" fill="${OL}"/><circle cx="112" cy="96" r="9" fill="#fff"/>`,
};
const loose=k=>`<svg viewBox="0 0 200 200" aria-hidden="true">${LOOSE[k]||''}</svg>`;
// Other Unit 7 drawings: SCI.svg('soap') returns a 200 x 200 <svg>.
const SCI=(function(){
  const O=OL,st=`stroke="${O}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`,s4=`stroke="${O}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
  const head=(cx,cy,r,closed)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${SK}" ${st}/><path d="M${cx-r} ${cy-4}Q${cx-r-6} ${cy-r-8} ${cx} ${cy-r-4}Q${cx+r+6} ${cy-r-8} ${cx+r} ${cy-4}Q${cx+r*.6} ${cy-r*.55} ${cx} ${cy-r*.62}Q${cx-r*.6} ${cy-r*.55} ${cx-r} ${cy-4}Z" fill="${HAIR7}" ${st}/>`+
    (closed?`<path d="M${cx-r*.5} ${cy+2}q${r*.17} ${r*.14} ${r*.34} 0M${cx+r*.16} ${cy+2}q${r*.17} ${r*.14} ${r*.34} 0" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`
      :`<ellipse cx="${cx-r*.34}" cy="${cy+2}" rx="${r*.12}" ry="${r*.15}" fill="${O}"/><ellipse cx="${cx+r*.34}" cy="${cy+2}" rx="${r*.12}" ry="${r*.15}" fill="${O}"/>`);
  const bub=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#5FA8E6" stroke-width="4"/><path d="M${x-r*.4} ${y-r*.2}q${r*.2}-${r*.4} ${r*.5}-${r*.4}" stroke="#BFE2FF" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const hand=(x,y,rot,fl)=>`<g transform="translate(${x} ${y}) rotate(${rot})${fl?' scale(-1 1)':''}"><path d="M-20 30V-8q0-8 7-8t7 8v-22q0-8 7-8t7 8v20-24q0-8 7-8t7 8v26-18q0-8 7-8t7 8v40q0 26-26 26h-6q-24 0-24-26z" fill="${SK}" ${s4}/></g>`;
  const A={
    wash_hands:`<path d="M60 20h70q14 0 14 14v14h-24v-6H60z" fill="#C9CBD3" ${st}/><path d="M120 50v40" stroke="#5FA8E6" stroke-width="14" stroke-linecap="round" opacity=".8"/>`+
      hand(78,128,-14)+hand(122,128,14,1)+bub(50,96,12)+bub(150,92,14)+bub(100,170,10)+bub(160,150,9)+bub(40,150,8),
    wash_face:head(100,108,62,1)+`<path d="M82 136q18 12 36 0" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`+
      bub(52,140,12)+bub(150,136,13)+bub(70,70,9)+bub(140,64,8)+`<path d="M24 60q-8 12 0 18q8-6 0-18zM178 96q-8 12 0 18q8-6 0-18zM30 170q-8 12 0 18q8-6 0-18zM170 170q-8 12 0 18q8-6 0-18z" fill="#5FA8E6" ${s4}/>`,
    brush_teeth:head(92,104,64)+`<path d="M62 132q30 30 60 0z" fill="#fff" ${s4}/><path d="M74 134v10M90 136v12M106 134v10" stroke="${O}" stroke-width="3"/>`+
      `<g transform="rotate(-18 150 150)"><rect x="96" y="136" width="100" height="18" rx="9" fill="#29965C" ${s4}/><rect x="96" y="118" width="26" height="20" rx="4" fill="#fff" ${s4}/><path d="M102 120v16M108 120v16M114 120v16" stroke="#5FA8E6" stroke-width="3"/></g>`+bub(140,98,8)+bub(156,114,6),
    brush_hair:head(96,116,62)+`<path d="M72 146q24 16 48 0" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`+
      `<g transform="rotate(-30 140 50)"><rect x="132" y="56" width="18" height="90" rx="9" fill="#EF8A68" ${s4}/><rect x="104" y="14" width="74" height="48" rx="22" fill="#EF8A68" ${s4}/><path d="M114 62v12M126 62v14M138 62v14M150 62v14M162 62v14M172 62v10" stroke="${O}" stroke-width="4" stroke-linecap="round"/></g>`+
      `<path d="M40 50q10-12 22-8M34 72q6-10 16-10" fill="none" stroke="#FFC83D" stroke-width="5" stroke-linecap="round"/>`,
    soap:`<rect x="40" y="90" width="120" height="70" rx="30" fill="#FF8FB8" ${st}/><path d="M64 112q20-10 40 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`+bub(70,66,14)+bub(110,52,18)+bub(148,72,11),
    towel:`<rect x="30" y="30" width="140" height="18" rx="9" fill="#C9CBD3" ${st}/><path d="M48 40h104v126q0 8-8 8H56q-8 0-8-8z" fill="#5FA8E6" ${st}/><path d="M48 136h104M48 150h104" stroke="#fff" stroke-width="6"/>`,
    toothbrush:`<g transform="rotate(-35 100 100)"><rect x="20" y="92" width="150" height="22" rx="11" fill="#29965C" ${st}/><rect x="126" y="62" width="40" height="32" rx="6" fill="#fff" ${st}/><path d="M134 66v24M142 66v24M150 66v24M158 66v24" stroke="#5FA8E6" stroke-width="4"/></g>`,
    hairbrush:`<g transform="rotate(-30 100 100)"><rect x="90" y="96" width="24" height="96" rx="12" fill="#EF8A68" ${st}/><rect x="52" y="18" width="100" height="82" rx="40" fill="#EF8A68" ${st}/><path d="M72 40v40M88 34v52M104 32v56M120 34v52M136 40v40" stroke="#FDF1EA" stroke-width="6" stroke-linecap="round"/></g>`,
    sun:`<g stroke="${O}" stroke-width="6" stroke-linecap="round">${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<path d="M${100+62*Math.cos(a)} ${100+62*Math.sin(a)}L${100+86*Math.cos(a)} ${100+86*Math.sin(a)}"/>`;}).join('')}</g><circle cx="100" cy="100" r="48" fill="#FFC83D" ${st}/>`,
    moon:`<path d="M126 26a78 78 0 1 0 50 120a62 62 0 1 1-50-120z" fill="#FFE27A" ${st}/><path d="M40 40l6 12 12 6-12 6-6 12-6-12-12-6 12-6zM160 40l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="#fff" ${s4}/>`,
    // Lesson 3 phrases
    g_excuse:`<g transform="rotate(-12 100 120)"><path d="M60 186V96q0-8 8-8t8 8v-46q0-10 10-10t10 10v40-56q0-10 10-10t10 10v56-44q0-10 10-10t10 10v54-30q0-10 10-10t10 10v76q0 50-50 50z" fill="${SK}" ${st}/></g><path d="M150 40q16 6 20 22M160 18q26 10 32 38M40 60q-14 10-14 26" fill="none" stroke="${CORAL7}" stroke-width="7" stroke-linecap="round"/>`,
    g_cantsee:`<ellipse cx="78" cy="92" rx="64" ry="40" fill="#fff" ${st}/><circle cx="78" cy="92" r="24" fill="#5FA8E6" ${st}/><circle cx="78" cy="92" r="10" fill="${O}"/>`+
      `<rect x="104" y="40" width="80" height="126" rx="8" fill="#E1A86A" ${st}/><path d="M104 80h80M104 120h80" stroke="#A86B34" stroke-width="5"/><circle cx="160" cy="176" r="0"/>`,
    g_sure:`<path d="M48 96h30l20-50q4-12 16-8q10 4 8 18l-6 40h40q16 0 14 16l-10 52q-2 12-16 12H78l-30-4z" fill="${SK}" ${st}/><rect x="22" y="92" width="34" height="90" rx="8" fill="#5FA8E6" ${st}/>`,
    g_thanks:`<path d="M100 176q-74-42-74-94q0-36 36-36q26 0 38 26q12-26 38-26q36 0 36 36q0 52-74 94z" fill="#FF8FB8" ${st}/><path d="M60 78q2-14 16-16" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
    // Things that get in the way (Lesson 3)
    plant:`<path d="M60 196h80l10-60H50z" fill="#E1A86A" ${st}/><path d="M100 140V40" stroke="#2C7A37" stroke-width="8"/>`+
      `<path d="M100 120q-50-10-60-50q40 0 60 40zM100 100q50-10 60-50q-40 0-60 40zM100 70q-34-14-36-50q30 6 36 40zM100 60q30-20 30-52q-26 10-30 44zM100 140q-46 4-70-24q36-10 70 14zM100 132q44 6 70-20q-34-12-70 10z" fill="#3FA34D" ${st}/>`,
    bigbox:`<path d="M20 60h160v136H20z" fill="#E1A86A" ${st}/><path d="M20 60l24-34h112l24 34" fill="#C98B4E" ${st}/><path d="M100 60v136" stroke="#A86B34" stroke-width="6"/><path d="M20 60h160v136H20z" fill="none" ${st}/>`,
    easel:`<path d="M60 196l30-150M140 196l-30-150M100 196V60" stroke="#8B5A2B" stroke-width="10" stroke-linecap="round"/><rect x="34" y="20" width="132" height="120" rx="8" fill="#fff" ${st}/><path d="M56 56h88M56 80h70M56 104h80" stroke="#BFE2FF" stroke-width="8" stroke-linecap="round"/>`,
    hat:`<ellipse cx="100" cy="160" rx="90" ry="22" fill="#8E44AD" ${st}/><path d="M50 156q0-120 50-140q50 20 50 140z" fill="#8E44AD" ${st}/><path d="M56 132q44 14 88 0" fill="none" stroke="#FFC83D" stroke-width="12"/><path d="M92 60l8-16 8 16-16-10h16z" fill="#FFC83D"/>`,
    // The science show (Lesson 3)
    flask:`<path d="M82 20h36v54l46 96q6 16-12 16H48q-18 0-12-16l46-96z" fill="#fff" fill-opacity=".85" ${st}/><path d="M60 120h80l22 50q4 10-8 10H46q-12 0-8-10z" fill="#8E44AD" opacity=".85"/><path d="M76 20h48" ${st}/>`,
    magnifier:`<path d="M126 126l52 52" stroke="${O}" stroke-width="24" stroke-linecap="round"/><path d="M126 126l52 52" stroke="#8B5A2B" stroke-width="12" stroke-linecap="round"/><circle cx="86" cy="86" r="58" fill="#BFE2FF" fill-opacity=".7" ${st}/><path d="M56 70q10-22 34-26" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`,
    ask:`<circle cx="100" cy="100" r="80" fill="#FFC83D" ${st}/><path d="M74 78q0-30 28-30t28 26q0 20-24 28v16" fill="none" stroke="${O}" stroke-width="14" stroke-linecap="round"/><circle cx="106" cy="150" r="9" fill="${O}"/>`,
    yes:`<circle cx="100" cy="100" r="80" fill="#29965C" ${st}/><path d="M60 102l28 28 54-60" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`,
    no:`<circle cx="100" cy="100" r="80" fill="#E5533A" ${st}/><path d="M66 66l68 68M134 66l-68 68" stroke="#fff" stroke-width="18" stroke-linecap="round"/>`,
    move:`<path d="M30 100h140M140 70l30 30-30 30M60 70l-30 30 30 30" fill="none" stroke="${O}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 100h140M140 70l30 30-30 30M60 70l-30 30 30 30" fill="none" stroke="${CORAL7}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  };
  return {svg:(k,extra)=>`<svg viewBox="0 0 200 200" aria-hidden="true"${extra?' '+extra:''}>${A[k]||''}</svg>`,has:k=>!!A[k]};
})();
const STAR='<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 14l25 54 59 7-44 40 12 58-52-30-52 30 12-58-44-40 59-7z" fill="#FFC83D" stroke="#1A1A1A" stroke-width="8" stroke-linejoin="round"/></svg>';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const CAPW=s=>s.charAt(0).toUpperCase()+s.slice(1);
// "This is my arm." / "These are my arms."
const thisIs=w=>isPl(w)?`These are my ${w}.`:`This is my ${w}.`;
const whatQ=w=>isPl(w)?'What are these?':"What's this?";
const isQ=w=>isPl(w)?`Are these my ${w}?`:`Is this my ${w}?`;
const yesA=w=>isPl(w)?'Yes, they are.':'Yes, it is.';
const noA=w=>isPl(w)?"No, they aren't.":"No, it isn't.";
// Science Day classroom: the approved classroom backdrop + a science table with a flask and a plant. No words, no faces.
function sciBg(add,o){o=o||{};add(`<div class="room">${CSObj.room()}</div>`);
  if(o.table!==false)add(`<div class="stable" style="left:${o.tx||40}px;top:${o.ty||560}px;width:${o.tw||330}px"></div><div class="sciobj" style="left:${(o.tx||40)+20}px;top:${(o.ty||560)-130}px;width:130px;height:130px">${SCI.svg('flask')}</div><div class="sciobj" style="left:${(o.tx||40)+170}px;top:${(o.ty||560)-130}px;width:130px;height:130px">${SCI.svg('magnifier')}</div>`);}
// Bathroom backdrop for Lesson 4: tiles, window (sun or moon), plain mirror, sink, towel. No words, no faces.
function bathBg(add,night){add(`<div class="room"><svg class="roomsvg" viewBox="0 0 1600 816" preserveAspectRatio="none" aria-hidden="true">
  <rect width="1600" height="816" fill="${night?'#C9D6EE':'#E6F4FB'}"/>
  ${Array.from({length:16},(_,i)=>`<path d="M${i*100} 0v600" stroke="#fff" stroke-width="4"/>`).join('')}${Array.from({length:6},(_,i)=>`<path d="M0 ${i*100}h1600" stroke="#fff" stroke-width="4"/>`).join('')}
  <rect y="600" width="1600" height="216" fill="${night?'#9FB4D8':'#BFE2FF'}"/><path d="M0 600h1600" stroke="#1A1A1A" stroke-width="5" opacity=".4"/>
  <rect x="1200" y="60" width="300" height="240" rx="14" fill="${night?'#24366E':'#BFE2FF'}" stroke="#1A1A1A" stroke-width="6"/><path d="M1350 60v240M1200 180h300" stroke="#FDF1EA" stroke-width="12"/>
  <g transform="translate(1230 80) scale(.45)">${SCI.svg(night?'moon':'sun').replace(/<\/?svg[^>]*>/g,'')}</g>
  <rect x="560" y="70" width="380" height="270" rx="30" fill="#DDEFF8" stroke="#1A1A1A" stroke-width="6"/><path d="M600 120l60-40M610 170l110-80" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
  <rect x="520" y="420" width="460" height="60" rx="14" fill="#fff" stroke="#1A1A1A" stroke-width="6"/><path d="M600 480h300l-30 160H630z" fill="#fff" stroke="#1A1A1A" stroke-width="6" stroke-linejoin="round"/>
  <path d="M740 420v-50q0-14 14-14h40" fill="none" stroke="#1A1A1A" stroke-width="18" stroke-linecap="round"/><path d="M740 420v-50q0-14 14-14h40" fill="none" stroke="#C9CBD3" stroke-width="9" stroke-linecap="round"/>
  <rect x="90" y="170" width="250" height="16" rx="8" fill="#C9CBD3" stroke="#1A1A1A" stroke-width="4"/><path d="M120 178h190v200q0 10-10 10H130q-10 0-10-10z" fill="#FF8FB8" stroke="#1A1A1A" stroke-width="5"/><path d="M120 330h190M120 350h190" stroke="#fff" stroke-width="7"/>
  </svg></div>`);}
// A whole character picture (full body, a face from shared/expressions) that can move around the stage.
const EXA={alex:556/820,isla:410/712,leo:508/820,zoe:370/746};
function chImg(c,e,x,y,h,o){o=o||{};let hh=h,yy=y;if(c==='isla'){hh=h*1.16;yy=y-h*.08;}
  return `<div class="chi${o.cls?' '+o.cls:''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${yy}px;width:${hh*EXA[c]}px;height:${hh}px${o.z?';z-index:'+o.z:''}"${o.attr?' '+o.attr:''}><img src="${faceImg(c,e)}" alt=""></div>`;}
function faceImg(c,e){return EXPR_DIR+c+'_'+(e||'happy')+'.png';}
function faceDot(c,x,y,s,e){return `<div class="fdot" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px"><img src="${faceImg(c,e)}" alt=""></div>`;}
// Where the face parts are on each friend's picture (percent of the 'ok' face picture). Used for the Lesson 2 challenge.
const FM={alex:{c:[50,24.5],fw:.5,eye:[[47,22],[57,22]],nose:[54,25.3],mouth:[52,28.6],ear:[[35.5,26],[65,26]]},
  isla:{c:[57,31.5],fw:.5,eye:[[52.5,30.3],[65,30]],nose:[59.5,33.3],mouth:[59,35.7],ear:[[40.5,33]]},
  leo:{c:[55,24.5],fw:.46,eye:[[48.5,22.8],[62,22.6]],nose:[57,26],mouth:[56,29],ear:[[37,26.8],[71.5,26.2]]},
  zoe:{c:[55,26],fw:.54,eye:[[47.5,24],[66,24]],nose:[60,27],mouth:[57,30.2],ear:[[33,27.5],[77,26.5]]}};
// A big round window on a friend's face. hot: a face word (eye, eyes, ear, ears, nose, mouth) that gets a ring. tap: data-act prefix.
function bigFace(c,x,y,s,o){o=o||{};const f=FM[c],a=EXA[c],iw=s/f.fw,ih=iw/a,l=s/2-f.c[0]/100*iw,t=s/2-f.c[1]/100*ih;
  let h=`<div class="bigface" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px"><img src="${faceImg(c,'ok')}" alt="" style="left:${l}px;top:${t}px;width:${iw}px;height:${ih}px">`;
  const ring=(p,k,on)=>`<div class="ring${on?' on':''}" style="left:${l+p[0]/100*iw}px;top:${t+p[1]/100*ih}px;width:${s*.17}px;height:${s*.17}px"${o.tap?` data-act="${o.tap}:${k}"`:''}></div>`;
  const hot=o.hot?SING[o.hot]:null,pl=o.hot&&isPl(o.hot);
  ['eye','ear'].forEach(k=>f[k].forEach((p,i)=>{h+=ring(p,k,hot===k&&(pl||i===f[k].length-1));}));
  ['nose','mouth'].forEach(k=>{h+=ring(f[k],k,hot===k);});
  return h+'</div>';}
// A word card with a picture. Label hidden while the child must listen (o.nolab).
function wCard(svg,label,x,y,w,h,o){o=o||{};return `<div class="pcard${o.hl?' hl':''}${o.ok?' ok':''}${o.dim?' dim':''}${o.cls?' '+o.cls:''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:${o.fs||40}px"${o.attr?' '+o.attr:''}>${svg}${o.nolab?'<span style="visibility:hidden">·</span>':`<span>${T(label)}</span>`}</div>`;}
// A centred sentence frame. html may contain GAP.
function cFrame(html,y,o){o=o||{};return `<div class="cf" style="top:${y}px${o.left!=null?';justify-content:flex-start;padding-left:'+o.left+'px':''}${o.w?';width:'+o.w+'px;right:auto':''}"><div class="frame${o.q?' q':''}${o.a?' a':''}" style="position:relative${o.fs?';font-size:'+o.fs+'px':''}">${html}</div></div>`;}
function starsRow(n,x,y,o){o=o||{};let s='';for(let i=0;i<(o.of||n);i++)s+=`<i class="${i<n?'on':''}">${STAR}</i>`;return `<div class="stars" style="left:${x}px;top:${y}px">${s}</div>`;}
function icon(k){return SCI.has(k)?SCI.svg(k):PARTS[k]?partSvg(k):CSObj.svg(k);}
function recapBadges(add){RECAP.forEach((b,i)=>{const on=S.badges.includes(i);add(`<div class="obj ocard${on?' hl pop':' dim'}" style="left:1380px;top:${160+i*200}px;width:120px;height:120px">${icon(b.k)}</div>`);if(on)add(`<div class="idea" style="left:1300px;top:${292+i*200}px;font-size:22px;width:280px;text-align:center;white-space:normal;padding:2px 8px">${T(b.t)}</div>`);});}
// Teacher response guidance for Unit 7: expand, recast, keep it simple, never test body facts.
const GUIDE_U7=[['"Hand!"','"Yes! This is my hand." Accept the word, expand it.'],['"This is my foots."','"Yes! These are my feet." Recast once, move on.'],['Points but says nothing','"What\'s this?" Wait. Then offer two choices.'],['"Yes." / "No."','"Yes, it is!" Accept it, model the full answer.'],['Says it in their language','"Yes! In English: nose." Smile and model.'],['Silence or unsure','Offer a choice, a gesture or a sentence starter. Give wait time.']];
// Every activity slide offers the teacher natural reactions (respond to what the child actually says).
const REACT=['great','cool','wow','metoo'];
function stepsFor(n,c,N){const s=stepsFor0(n,c,N);if(n>0&&s.length&&!s.some(x=>x.row&&x.row.some(k=>REACT.includes(k))))s.push({l:`${N} reacts to what the child said`,row:REACT.filter(k=>LINES[k])});return s;}
// Stage position of a point on a full body poster at (x,y,w,h) (padding 14, viewBox 0 0 400 740).
function ppt(x,y,w,h,sx,sy){const iw=w-28,ih=h-28,k=Math.min(iw/400,ih/740);return [x+14+(iw-400*k)/2+sx*k,y+14+(ih-740*k)/2+sy*k];}
// Where to put a sticky note or "?" for each word (poster coordinates).
const PPOS={arm:[278,300],arms:[200,300],hand:[298,420],hands:[200,420],finger:[300,440],fingers:[200,440],leg:[234,580],legs:[200,580],foot:[240,690],feet:[200,690],toe:[248,704],toes:[200,704],
  eye:[230,124],eyes:[200,124],ear:[278,130],ears:[200,130],nose:[200,146],mouth:[200,176]};
// The move that goes with each body word (Lesson 1 Simon Says and challenge). Incidental verbs, not target language.
const VERB={arm:'wave',arms:'wave',hand:'shake',hands:'shake',finger:'wiggle',fingers:'wiggle',leg:'move',legs:'move',foot:'tap',feet:'tap',toe:'wiggle',toes:'wiggle'};
// Stage position of a point on a poster at (x,y,w,h) with view box vb (padding 14).
function vpt(x,y,w,h,vb,sx,sy){const [vx,vy,vw,vh]=vb.split(' ').map(Number),iw=w-28,ih=h-28,k=Math.min(iw/vw,ih/vh);return [x+14+(iw-vw*k)/2+(sx-vx)*k,y+14+(ih-vh*k)/2+(sy-vy)*k];}
