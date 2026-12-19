/* =================== SHARED DATA (Book 3 Unit 4; copy of the Book 3 Unit 1 prelude. Book 3 town/people art is in tools/b3_art.js) =================== */
// All Book 2 Unit 1 drawings live here (not in shared/objects.js) so units built in parallel never edit the same file.
// Temporary flat art in the house style (logged in FUTURE-ASSETS.md). B2.svg('torn') returns an <svg> (viewBox 200 x 200).
// New faces (TEMPORARY, tools/expr_b2.py): worried, scared, angry, calm, cold, hot. Thirsty uses the hot face + an empty glass.
FACES.push('worried','scared','angry','calm','cold','hot');
const POSE_DIR='../shared/poses/'; // approved Isla sprites from her sheet: reading (sitting), sitting
const B2=(function(){
  const O='#1A1A1A',st='stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',s3='stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  // the child's picture: a house, a sun and a flower
  const drawing=`<rect x="70" y="88" width="56" height="44" fill="#FF8FB8" ${s3}/><path d="M64 90l34-30 34 30z" fill="#E53935" ${s3}/><rect x="90" y="108" width="14" height="24" fill="#8B5A2B" ${s3}/>`+
    `<circle cx="150" cy="58" r="15" fill="#FFC83D" ${s3}/><path d="M150 34v-6M150 88v-6M126 58h-6M180 58h-6M133 41l-4-4M167 75l4 4M167 41l4-4M133 75l-4 4" stroke="#FFC83D" stroke-width="4" stroke-linecap="round"/>`+
    `<path d="M40 150q60-12 120 0" fill="none" stroke="#2EA44F" stroke-width="6" stroke-linecap="round"/><path d="M46 132v18" stroke="#2EA44F" stroke-width="4"/><circle cx="46" cy="128" r="8" fill="#8E44AD" ${s3}/>`;
  const sheet=(extra)=>`<rect x="26" y="26" width="148" height="148" rx="6" fill="#fff" ${st}/>${extra||''}`;
  const A={
    picture:sheet(drawing),
    // torn in two, the halves pulled apart
    torn:`<g transform="rotate(-8 60 100)"><path d="M14 30h86l-10 22 12 20-12 22 10 22-12 22 10 20-10 16H14z" fill="#fff" ${st}/><clipPath id="tl"><path d="M14 30h86l-10 22 12 20-12 22 10 22-12 22 10 20-10 16H14z"/></clipPath><g clip-path="url(#tl)" transform="translate(-12 4)">${drawing}</g></g>`+
      `<g transform="rotate(9 140 100)"><path d="M114 30h72v144h-80l10-16-10-20 12-22-10-22 12-22-12-20z" fill="#fff" ${st}/><clipPath id="tr"><path d="M114 30h72v144h-80l10-16-10-20 12-22-10-22 12-22-12-20z"/></clipPath><g clip-path="url(#tr)" transform="translate(12 4)">${drawing}</g></g>`,
    // fixed with tape
    fixed:sheet(drawing+`<path d="M100 26l-8 22 10 20-10 22 8 22-10 22 8 20-8 20" fill="none" stroke="#8C97A6" stroke-width="3" stroke-dasharray="6 5"/>`+
      `<rect x="80" y="40" width="44" height="18" rx="3" fill="#FFF3B0" opacity=".85" ${s3} transform="rotate(-8 102 49)"/><rect x="78" y="98" width="44" height="18" rx="3" fill="#FFF3B0" opacity=".85" ${s3} transform="rotate(6 100 107)"/><rect x="80" y="146" width="44" height="18" rx="3" fill="#FFF3B0" opacity=".85" ${s3} transform="rotate(-5 102 155)"/>`),
    tape:`<rect x="78" y="60" width="112" height="28" fill="#FFF3B0" ${s3}/><path d="M190 60l-8 7 8 7-8 7 8 7" fill="none" ${s3}/><circle cx="78" cy="118" r="58" fill="#FFD966" ${st}/><circle cx="78" cy="118" r="26" fill="#fff" ${st}/><path d="M40 96q10-20 30-26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`,
    // open art folder, empty
    folder:`<path d="M20 70h60l12 14h88v90H20z" fill="#5FA8E6" ${st}/><path d="M28 96h164l-18 78H20z" fill="#8EC5F0" ${st}/><path d="M60 128h80" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`,
    pencils:`<path d="M66 120h68l-8 62H74z" fill="#EF8A68" ${st}/>`+['#E53935','#1E6FD9','#2EA44F','#FFC83D','#8E44AD'].map((c,i)=>`<g transform="rotate(${-16+i*8} 100 130)"><rect x="${92}" y="30" width="16" height="96" fill="${c}" ${s3}/><path d="M92 30l8-16 8 16z" fill="#F2D9A6" ${s3}/></g>`).join('')+`<path d="M66 120h68l-8 62H74z" fill="#EF8A68" ${st}/>`,
    pencilsFloor:['#E53935','#1E6FD9','#2EA44F','#FFC83D','#8E44AD','#FF8C1A'].map((c,i)=>`<g transform="translate(${30+(i%3)*50} ${70+Math.floor(i/3)*60}) rotate(${[-30,20,-60,45,-10,70][i]} 40 8)"><rect x="0" y="0" width="70" height="14" fill="${c}" ${s3}/><path d="M70 0l14 7-14 7z" fill="#F2D9A6" ${s3}/></g>`).join('')+`<path d="M10 180h180" stroke="#C98B4E" stroke-width="8" stroke-linecap="round"/>`,
    book:`<rect x="40" y="36" width="120" height="140" rx="8" fill="#1E6FD9" ${st}/><rect x="56" y="36" width="10" height="140" fill="#16223F"/><rect x="80" y="62" width="62" height="34" rx="6" fill="#fff" ${s3}/><circle cx="111" cy="79" r="9" fill="#FFC83D"/><rect x="40" y="36" width="120" height="140" rx="8" fill="none" ${st}/>`,
    openbook:`<path d="M100 60q-40-22-84-10v110q44-12 84 10q40-22 84-10V50q-44-12-84 10z" fill="#fff" ${st}/><path d="M100 60v110" ${st}/><path d="M32 76q30-8 56 4M32 98q30-8 56 4M32 120q30-8 56 4M112 80q26-12 56-4M112 102q26-12 56-4M112 124q26-12 56-4" fill="none" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>`,
    // art box with things falling out
    box:`<path d="M40 96h120v80H40z" fill="#C98B4E" ${st}/><path d="M40 96l-14-22h120l14 22z" fill="#E1A86A" ${st}/><g transform="rotate(-30 70 60)"><rect x="50" y="52" width="56" height="12" fill="#E53935" ${s3}/></g><g transform="rotate(25 140 50)"><rect x="120" y="44" width="50" height="12" fill="#1E6FD9" ${s3}/></g>`+
      `<rect x="88" y="20" width="34" height="26" rx="4" fill="#FFC83D" ${s3} transform="rotate(15 105 33)"/><circle cx="174" cy="160" r="10" fill="#2EA44F" ${s3}/><path d="M178 120q8 4 10 10M24 128q-6 6-6 12" stroke="${O}" stroke-width="4" stroke-linecap="round" fill="none"/>`,
    artset:`<rect x="26" y="70" width="148" height="100" rx="10" fill="#8E44AD" ${st}/><rect x="40" y="84" width="120" height="72" rx="6" fill="#fff" ${s3}/>`+['#E53935','#FFC83D','#2EA44F','#1E6FD9','#FF8C1A','#FF8FB8'].map((c,i)=>`<circle cx="${58+(i%3)*42}" cy="${104+Math.floor(i/3)*32}" r="12" fill="${c}" ${s3}/>`).join('')+
      `<path d="M30 40l8 14M100 22v16M170 40l-8 14" stroke="#FFC83D" stroke-width="7" stroke-linecap="round"/>`,
    glass:`<path d="M58 40h84l-12 140H70z" fill="#EAF6FF" ${st}/><path d="M64 80h72l-8 96H72z" fill="#5FA8E6" opacity=".85"/><path d="M58 40h84l-12 140H70z" fill="none" ${st}/><path d="M76 96v54" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>`,
    glassE:`<path d="M58 40h84l-12 140H70z" fill="#EAF6FF" ${st}/><path d="M72 160h56" stroke="#5FA8E6" stroke-width="6" stroke-linecap="round" opacity=".6"/><path d="M76 70v60" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>`,
    chair:`<rect x="60" y="24" width="80" height="80" rx="10" fill="#EF8A68" ${st}/><rect x="46" y="100" width="108" height="24" rx="8" fill="#E1A86A" ${st}/><path d="M58 124v58M142 124v58" ${st}/>`,
    rest:`<path d="M20 126q-8-44 34-44h92q42 0 34 44q8 44-34 44H54q-42 0-34-44z" fill="#BFE2FF" ${st}/><path d="M40 98q-8 28 0 56M160 98q8 28 0 56" fill="none" stroke="#5FA8E6" stroke-width="5" stroke-linecap="round"/><path d="M120 28h24l-24 26h24M150 6h16l-16 18h16" fill="none" stroke="#5FA8E6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
    ball:`<circle cx="100" cy="110" r="68" fill="#FFC83D" ${st}/><path d="M36 92q64 30 128 0M60 56q40 60 0 120M140 56q-40 60 0 120" fill="none" stroke="#E53935" stroke-width="7"/><circle cx="100" cy="110" r="68" fill="none" ${st}/>`,
    talk:`<path d="M14 40h104q12 0 12 12v44q0 12-12 12H56l-22 22v-22H26q-12 0-12-12V52q0-12 12-12z" fill="#fff" ${st}/><path d="M86 96h88q12 0 12 12v40q0 12-12 12h-8v20l-20-20H98q-12 0-12-12z" fill="#FFE0D3" ${st}/><circle cx="46" cy="74" r="6" fill="${O}"/><circle cx="68" cy="74" r="6" fill="${O}"/><circle cx="90" cy="74" r="6" fill="${O}"/>`,
    speaker:`<path d="M24 80h34l50-36v112l-50-36H24z" fill="#16223F" ${st}/><path d="M128 74q18 26 0 52M150 56q34 44 0 88M172 38q46 62 0 124" fill="none" stroke="#EF8A68" stroke-width="10" stroke-linecap="round"/>`,
    snow:[[50,50,26],[140,40,20],[100,110,32],[40,150,18],[160,140,24]].map(([x,y,r])=>`<g stroke="#5FA8E6" stroke-width="6" stroke-linecap="round"><path d="M${x-r} ${y}h${2*r}M${x} ${y-r}v${2*r}M${x-r*.7} ${y-r*.7}l${r*1.4} ${r*1.4}M${x+r*.7} ${y-r*.7}l${-r*1.4} ${r*1.4}"/></g>`).join(''),
    sun:`<g stroke="#FF8C1A" stroke-width="10" stroke-linecap="round">${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<path d="M${100+Math.cos(a)*62} ${100+Math.sin(a)*62}L${100+Math.cos(a)*88} ${100+Math.sin(a)*88}"/>`;}).join('')}</g><circle cx="100" cy="100" r="48" fill="#FFC83D" ${st}/>`,
    help:`<path d="M20 120q40 0 70-14h66q16 0 16 12t-16 12h-32q44 0 52 10q4 14-12 16H92q-40 0-72-10z" fill="#F6C9A0" ${st}/><path d="M180 70q-40 0-70 14H44q-16 0-16-12t16-12h32q-44 0-52-10q-4-14 12-16h72q40 0 72 10z" fill="#C98B4E" ${st}/>`,
    heart:`<path d="M100 176q-74-42-74-94q0-36 36-36q26 0 38 26q12-26 38-26q36 0 36 36q0 52-74 94z" fill="#E53935" ${st}/><path d="M60 78q2-14 16-16" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
    magnifier:`<circle cx="84" cy="84" r="52" fill="#DFF1FF" ${st}/><path d="M122 122l52 52" stroke="${O}" stroke-width="22" stroke-linecap="round"/><path d="M122 122l52 52" stroke="#8B5A2B" stroke-width="12" stroke-linecap="round"/><path d="M58 64q10-16 28-18" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
    q:`<circle cx="100" cy="100" r="80" fill="#fff" ${st}/><text x="100" y="134" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="110" fill="#2C4A85">?</text>`,
  };
  return {svg:(k,o)=>`<svg viewBox="0 0 200 200" aria-hidden="true"${o&&o.style?` style="${o.style}"`:''}>${A[k]||''}</svg>`,has:k=>!!A[k]};
})();
const STAR='<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 14l25 54 59 7-44 40 12 58-52-30-52 30 12-58-44-40 59-7z" fill="#FFC83D" stroke="#1A1A1A" stroke-width="8" stroke-linejoin="round"/></svg>';
const pick=a=>a[Math.floor(Math.random()*a.length)];
const HE=c=>c==='isla'||c==='zoe'?'she':'he',HEC=c=>CAPW(HE(c));
const CAPW=s=>s.charAt(0).toUpperCase()+s.slice(1);
function faceImg(c,e){return EXPR_DIR+c+'_'+(e||'happy')+'.png';}
// A face close-up (head and shoulders) of a character, cropped from the full-body face art.
// HEAD: image width, head centre x/y and head width, in the front art's own pixels.
const HEAD={isla:[205,116,98,150],zoe:[185,104,84,150],alex:[556,288,180,360],leo:[508,282,186,350]};
function fp(c,e,s,o){o=o||{};const [iw,cx,cy,hw]=HEAD[c];const im=`width:${iw/hw*100}%;left:${50-cx/hw*100}%;top:${50-cy/hw*100}%`;
  return `<div class="fp${o.cls?' '+o.cls:''}" style="width:${s}px;height:${s}px${o.x!=null?`;position:absolute;left:${o.x}px;top:${o.y}px`:''}"><img src="${faceImg(c,e)}" alt="" style="${im}"></div>`;}
// A picture: one or more faces with an optional prop (B2 drawing) beside them. W x H box.
function scene(faces,prop,W,H,o){o=o||{};const n=faces.length,under=prop&&(o.propUnder||n>1);let h='';
  if(under){const s=Math.min(H*.66,W/n*.98),ph=H-s*.92;faces.forEach(([c,e],i)=>h+=fp(c,e,s,{x:(W-n*s)/2+i*s,y:0}));
    h+=`<div class="pp" style="left:${W/2-ph/2}px;top:${H-ph}px;width:${ph}px;height:${ph}px;z-index:4">${B2.svg(prop)}</div>`;}
  else{const s=Math.min(H*(prop?.86:.96),(W-(prop?W*.3:0))/n*.98);
    faces.forEach(([c,e],i)=>h+=fp(c,e,s,{x:(prop?(W*.7-n*s)/2:(W-n*s)/2)+i*s,y:(H-s)/2}));
    if(prop)h+=`<div class="pp" style="left:${W*.7}px;top:${H*.5-W*.15}px;width:${W*.3}px;height:${W*.3}px">${B2.svg(prop)}</div>`;}
  return `<div class="scn" style="width:${W}px;height:${H}px">${h}</div>`;}
// A picture card. The word under it stays hidden until the child has tried (o.nolab).
function icard(x,y,w,h,o){o=o||{};return `<div class="pcard${o.hl?' hl':''}${o.ok?' ok':''}${o.dim?' dim':''}${o.cls?' '+o.cls:''}${o.pop&&fresh(o.pop)?' pop':''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:${o.fs||40}px"${o.attr?' '+o.attr:''}><div class="cpic">${o.html||''}</div>${o.nolab?'<span style="visibility:hidden">·</span>':`<span>${T(o.t||'')}</span>`}${o.cover?`<div class="cover2">${o.cover}</div>`:''}</div>`;}
function cFrame(html,y,o){o=o||{};return `<div class="cf" style="top:${y}px${o.left!=null?';justify-content:flex-start;padding-left:'+o.left+'px':''}${o.w?';width:'+o.w+'px;right:auto':''}"><div class="frame${o.q?' q':''}${o.a?' a':''}" style="position:relative${o.fs?';font-size:'+o.fs+'px':''}">${html}</div></div>`;}
function starsRow(n,x,y,o){o=o||{};let s='';for(let i=0;i<(o.of||n);i++)s+=`<i class="${i<n?'on':''}">${STAR}</i>`;return `<div class="stars" style="left:${x}px;top:${y}px">${s}</div>`;}
function prop(k,x,y,w,o){o=o||{};return `<div class="pp${o.hl?' hl':''}${o.cls?' '+o.cls:''}${o.pop&&fresh(o.pop)?' pop':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${o.h||w}px${o.z?';z-index:'+o.z:''}${o.rot?';transform:rotate('+o.rot+'deg)':''}"${o.attr?' '+o.attr:''}>${B2.svg(k)}</div>`;}
function poseImg(src,x,y,h,o){o=o||{};return `<img class="poseimg${o.cls?' '+o.cls:''}" src="${POSE_DIR}${src}.png" alt="" style="left:${x}px;bottom:${y}px;height:${h}px${o.z?';z-index:'+o.z:''}">`;}
function recapBadges(add){RECAP.forEach((b,i)=>{const on=S.badges.includes(i);add(`<div class="obj ocard${on?' hl pop':' dim'}" style="left:1400px;top:${150+i*190}px;width:120px;height:120px">${b.f?fp(b.f[0],b.f[1],100):B2.svg(b.k)}</div>`);if(on)add(`<div class="idea" style="left:1330px;top:${276+i*190}px;font-size:22px;width:260px;text-align:center;white-space:normal;padding:2px 8px">${T(b.t)}</div>`);});}
// Art room: the classroom backdrop with an art shelf and paintings on the wall (no words).
function artRoom(add,o){o=o||{};
  add(`<div class="room">${CSObj.room()}</div>`);
  add(`<div class="room" style="z-index:0"><svg class="roomsvg" viewBox="0 0 1600 816" preserveAspectRatio="none" aria-hidden="true">
    <g transform="translate(40 330)"><rect width="200" height="250" fill="#C98B4E" stroke="#1A1A1A" stroke-width="5"/><rect x="12" y="12" width="176" height="226" fill="#F6D7B0"/><rect y="118" width="200" height="14" fill="#A86B34" stroke="#1A1A1A" stroke-width="4"/>
    ${['#E53935','#FFC83D','#1E6FD9','#2EA44F'].map((c,i)=>`<rect x="${24+i*42}" y="76" width="30" height="40" rx="5" fill="${c}" stroke="#1A1A1A" stroke-width="3"/>`).join('')}
    <rect x="24" y="190" width="150" height="46" fill="#fff" stroke="#1A1A1A" stroke-width="3"/><rect x="34" y="180" width="130" height="10" fill="#FF8FB8" stroke="#1A1A1A" stroke-width="3"/></g>
    <g transform="translate(1250 340) rotate(4)"><rect width="120" height="90" fill="#fff" stroke="#1A1A1A" stroke-width="4"/><circle cx="40" cy="40" r="18" fill="#FF8FB8"/><path d="M14 80q40-40 90-10" stroke="#2EA44F" stroke-width="6" fill="none"/></g>
    <g transform="translate(1400 350) rotate(-5)"><rect width="110" height="84" fill="#fff" stroke="#1A1A1A" stroke-width="4"/><path d="M20 60l26-34 26 34z" fill="#5FA8E6"/><circle cx="84" cy="26" r="12" fill="#FFC83D"/></g>
  </svg></div>`);}
function table(add,x,y,w){add(`<div class="table" style="left:${x}px;top:${y}px;width:${w}px"></div>`);}
// Every activity slide offers the teacher natural reactions (respond to what the child actually says).
const REACT=['great','goodidea','wow','metoo'];
function stepsFor(n,c,N){const s=stepsFor0(n,c,N);if(n>0&&s.length&&!s.some(x=>x.row&&x.row.some(k=>REACT.includes(k))))s.push({l:`${N} reacts to what the child said`,row:REACT.filter(k=>LINES[k])});return s;}
// Faces each slide starts with (S.slide is already the new slide when goSlide rebuilds the state).
function startFaces(){let sl=0;try{sl=S.slide;}catch(e){}const f=Object.assign({isla:'neutral',alex:'neutral',leo:'neutral',zoe:'neutral'},(typeof FACE0!=='undefined'&&FACE0[sl])||{});return f;}
// Teacher helpers: play lines one after another; show a frame; mark "said it".
function talk(seq,after){(async()=>{const t=++seqTok;for(const [c,k] of seq){if(t!==seqTok)return;if(c==='narr')sayLine(c,k);else sayL(c,k);await waitDone(c,k);await wait(250);}if(after&&t===seqTok)after();})();}
const GAPS=s=>T(s).replace(/___/g,GAP);

/* ---------- Basic style helpers (2026-12-18, Marc: Book 2 Unit 1 in the basic style + Toolbox) ---------- */
// A character line: light its bubble on the student screen and show the face that fits the line.
const sayL=(c,k,o)=>{const L=Object.assign({},S.last);L[c]=k;const E=Object.assign({},S.expr);if(LINES[k]&&LINES[k].f)E[c]=LINES[k].f;set({last:L,expr:E});bbSay(c,k);};
const exB=c=>{const e=S.expr&&S.expr[c];return !e||e==='neutral'?'happy':e;};
const figB=(c,x,h,o)=>bbFig(face(c,exB(c)),x,(o&&o.bot)||860,h);
function litC(c,x,y,o){const k=S.last&&S.last[c];if(!k)return '';return bbLit(k,x,y,Object.assign({t:lineText(c,k),tx:80},o||{}));}
function litCR(c,y,o){const k=S.last&&S.last[c];if(!k)return '';return bbLitR(k,y,Object.assign({t:lineText(c,k)},o||{}));}
const WALL2='#F4F0FF';
const tcard=(t,x,y,w,h,o)=>{o=o||{};return `<div class="bbc${o.on?' on':''}${o.ok?' ok':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center"${o.act?` data-act="${o.act}"`:''}>${o.ok?'<div class="tick">✓</div>':''}<div style="font:700 ${o.fs||44}px Fredoka,system-ui,sans-serif;color:#16223F;text-align:center;line-height:1.1;padding:0 ${o.ok?48:16}px 0 16px">${o.html||T(t)}</div></div>`;};
// "What you did" badges on the recap slide (lit by the teacher).
function recapBadgesB(add,x,y,w){RECAP.forEach((b,i)=>{const on=S.badges.includes(i);add(tcard(b.t,x,y+i*120,w,100,{fs:34,on,ok:on}));});}
// A picture card (face scene or prop) with an optional word under it.
const pcardB=(x,y,w,h,html,o)=>bbCard('',x,y,w,h,Object.assign({html},o||{}));

/* =================== BOOK 2 UNIT 2 ADDITIONS (Helping and Caring, 2026-12-19) =================== */
// Temporary flat art (logged in FUTURE-ASSETS.md): crayons, art box, ruler, bag, carry box, messy/clean table,
// action pictures, and "ouch" marks drawn over the approved full-body art (no holding/sitting poses exist yet).
(function(){
  const st='stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',s3='stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const CC=['#E53935','#1E6FD9','#2EA44F','#FFC83D','#8E44AD','#FF8C1A'];
  const crayon=(x,y,r,c,l)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="0" y="-8" width="${l||64}" height="16" rx="3" fill="${c}" ${s3}/><path d="M${l||64} -8l16 8-16 8z" fill="${c}" ${s3}/><path d="M12 -8v16M${(l||64)-12} -8v16" stroke="#1A1A1A" stroke-width="2"/></g>`;
  const hand=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s||1})"><path d="M-22 14q-6-22 6-30l10-6q8-4 14 2l14 14q6 8-2 12l-8 2q4 10-6 14z" fill="#FDB26B" ${s3}/><path d="M-36 6l14 8-4 14-14-6z" fill="#0C57C8" ${s3}/></g>`;
  const box=(x,y,w,h)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="#C98B4E" ${st}/><path d="M0 0l${w*.18} ${-h*.22}h${w*.64}l${w*.18} ${h*.22}" fill="#E1A86A" ${st}/><path d="M${w*.5} 0v${h*.3}" stroke="#8B5A2B" stroke-width="6"/><rect x="${w*.36}" y="-2" width="${w*.28}" height="${h*.2}" fill="#F2D9A6" ${s3}/></g>`;
  const crayBox=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})">${[0,1,2,3,4].map(i=>crayon(18+i*22,10,-90,CC[i],70)).join('')}<path d="M0 0h120v90H0z" fill="#FFC83D" ${st}/><path d="M0 0q60 26 120 0" fill="#FFE07A" ${st}/><circle cx="60" cy="54" r="18" fill="#E53935" ${s3}/></g>`;
  const pencil=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s||1})"><rect x="-60" y="-11" width="100" height="22" fill="#FFC83D" ${s3}/><rect x="-74" y="-11" width="16" height="22" rx="4" fill="#FF8FB8" ${s3}/><path d="M40 -11l26 11-26 11z" fill="#F2D9A6" ${s3}/><path d="M58 -4l8 4-8 4z" fill="#1A1A1A"/></g>`;
  const ruler=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s||1})"><rect x="-80" y="-18" width="160" height="36" rx="5" fill="#FFD966" ${st}/>${Array.from({length:11},(_,i)=>`<path d="M${-68+i*13.6} -18v${i%2?10:16}" stroke="#1A1A1A" stroke-width="3"/>`).join('')}</g>`;
  const artbox=(open)=>open?`<path d="M30 96h140v76H30z" fill="#914FA8" ${st}/><path d="M30 96l-6-56h152l-6 56z" fill="#B57CC9" ${st}/><rect x="42" y="106" width="116" height="56" rx="6" fill="#fff" ${s3}/>${CC.map((c,i)=>`<circle cx="${58+(i%3)*42}" cy="${120+Math.floor(i/3)*28}" r="10" fill="${c}" ${s3}/>`).join('')}<path d="M40 30l10 10M100 14v14M160 30l-10 10" stroke="#FFC83D" stroke-width="7" stroke-linecap="round"/>`
    :`<rect x="30" y="80" width="140" height="92" rx="10" fill="#914FA8" ${st}/><rect x="24" y="64" width="152" height="30" rx="8" fill="#B57CC9" ${st}/><rect x="88" y="84" width="24" height="26" rx="4" fill="#FFC83D" ${s3}/><circle cx="64" cy="134" r="12" fill="#FF8FB8" ${s3}/><circle cx="100" cy="140" r="12" fill="#FFC83D" ${s3}/><circle cx="136" cy="134" r="12" fill="#5FA8E6" ${s3}/>`;
  const arrow=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),h=16;return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#EF8A68" stroke-width="9" stroke-linecap="round"/><path d="M${x2+Math.cos(a)*6} ${y2+Math.sin(a)*6}L${x2-Math.cos(a-0.6)*h*1.4} ${y2-Math.sin(a-0.6)*h*1.4}L${x2-Math.cos(a+0.6)*h*1.4} ${y2-Math.sin(a+0.6)*h*1.4}z" fill="#EF8A68"/>`;};
  const spark=(x,y,r)=>`<path d="M${x} ${y-r}q${r*.2} ${r*.8} ${r} ${r}q${-r*.8} ${r*.2} ${-r} ${r}q${-r*.2} ${-r*.8} ${-r} ${-r}q${r*.8} ${-r*.2} ${r} ${-r}z" fill="#FFC83D" ${s3}/>`;
  const table=`<path d="M10 120h180l-14 22H24z" fill="#C98B4E" ${st}/><path d="M30 142v46M170 142v46" ${st}/>`;
  const paper=(x,y,r,c)=>`<rect x="${x}" y="${y}" width="44" height="34" fill="#fff" ${s3} transform="rotate(${r} ${x+22} ${y+17})"/><path d="M${x+8} ${y+12}q12-8 24 4" stroke="${c}" stroke-width="4" fill="none" transform="rotate(${r} ${x+22} ${y+17})"/>`;
  const X={
    crayons:crayBox(40,70,1),
    crayonsFloor:`<path d="M10 176h180" stroke="#C98B4E" stroke-width="8" stroke-linecap="round"/><g transform="rotate(-70 60 150)">${crayBox(10,110,.7)}</g>`+[[96,150,-20],[120,128,30],[86,118,-60],[140,160,10],[110,170,70],[160,140,-40]].map(([x,y,r],i)=>crayon(x,y,r,CC[i],46)).join(''),
    artbox:artbox(0),artboxOpen:artbox(1),
    pencil:pencil(100,100,-30,1.3),ruler:ruler(100,100,-20,1.05),
    bag:`<path d="M60 70q0-40 40-40t40 40" fill="none" ${st} stroke-width="9"/><rect x="38" y="62" width="124" height="118" rx="28" fill="#E53935" ${st}/><rect x="60" y="116" width="80" height="50" rx="12" fill="#FF8A80" ${st}/><path d="M60 132h80" ${s3}/><rect x="92" y="124" width="16" height="16" rx="3" fill="#FFC83D" ${s3}/>`,
    cbox:box(36,74,128,100),
    mess:table+paper(20,84,-14,'#E53935')+paper(70,74,10,'#1E6FD9')+paper(126,86,-6,'#2EA44F')+crayon(30,112,-12,CC[3],40)+crayon(100,110,20,CC[4],40)+crayon(150,114,-30,CC[0],40)+`<path d="M60 60l-6-10M100 54v-12M140 60l6-10" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>`,
    clean:table+spark(60,80,18)+spark(140,70,14)+spark(104,96,10),
    // action pictures (slide 2 cards)
    a_carry:box(46,50,108,84)+hand(40,136,-20,1.1)+`<g transform="translate(200 0) scale(-1 1)">${hand(40,136,-20,1.1)}</g>`+`<path d="M20 60h-12M24 90h-16M190 60h-12" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"/>`,
    a_pickup:`<path d="M10 182h180" stroke="#C98B4E" stroke-width="8" stroke-linecap="round"/>`+crayon(70,160,-10,CC[0],60)+crayon(110,172,8,CC[1],50)+hand(110,120,30,1.2)+arrow(160,150,160,50),
    a_open:`<path d="M30 100h140v80H30z" fill="#914FA8" ${st}/><g transform="rotate(-38 30 100)"><rect x="30" y="80" width="140" height="22" rx="6" fill="#B57CC9" ${st}/></g><rect x="40" y="108" width="120" height="62" rx="6" fill="#fff" ${s3}/>${CC.map((c,i)=>`<circle cx="${58+(i%3)*42}" cy="${124+Math.floor(i/3)*28}" r="10" fill="${c}" ${s3}/>`).join('')}<path d="M150 70q30-10 34-46" fill="none" stroke="#EF8A68" stroke-width="9" stroke-linecap="round"/><path d="M172 18l14 6-2 16" fill="none" stroke="#EF8A68" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
    a_find:`<rect x="20" y="130" width="120" height="50" rx="6" fill="#1E6FD9" ${st}/><rect x="40" y="118" width="110" height="18" rx="4" fill="#E53935" ${s3}/><clipPath id="fl"><circle cx="122" cy="84" r="52"/></clipPath><circle cx="122" cy="84" r="52" fill="#EAF6FF"/><g clip-path="url(#fl)">${ruler(120,84,-20,1.4)}</g><circle cx="122" cy="84" r="52" fill="none" ${st} stroke-width="8"/><path d="M84 122l-44 44" stroke="#1A1A1A" stroke-width="22" stroke-linecap="round"/><path d="M84 122l-44 44" stroke="#8B5A2B" stroke-width="12" stroke-linecap="round"/>`+spark(180,24,14),
    a_putaway:crayBox(56,96,.9)+crayon(76,40,-90,CC[5],56)+crayon(120,46,-90,CC[2],56)+arrow(170,20,170,90),
    a_share:pencil(56,70,20,.7)+pencil(146,70,-20,.7)+hand(46,140,-30,1)+`<g transform="translate(200 0) scale(-1 1)">${hand(46,140,-30,1)}</g>`+`<path d="M80 150q20 14 40 0" fill="none" stroke="#E53935" stroke-width="6" stroke-linecap="round"/><path d="M100 136q-10-12-18-2q-6 10 18 22q24-12 18-22q-8-10-18 2z" fill="#E53935" ${s3}/>`,
    a_cleanup:table+paper(20,86,-14,'#E53935')+`<g transform="rotate(-20 130 90)"><rect x="96" y="70" width="70" height="40" rx="10" fill="#5FA8E6" ${st}/></g>`+spark(170,46,14)+spark(140,24,9)+`<path d="M60 60q20-12 40 0" stroke="#8C97A6" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    lunchbox:`<path d="M70 70q0-30 30-30t30 30" fill="none" ${st} stroke-width="9"/><rect x="30" y="66" width="140" height="104" rx="16" fill="#2EA44F" ${st}/><path d="M30 104h140" ${st}/><rect x="88" y="96" width="24" height="18" rx="4" fill="#FFC83D" ${s3}/><circle cx="60" cy="140" r="9" fill="#fff"/><circle cx="140" cy="140" r="9" fill="#fff"/>`,
    bottle:`<rect x="82" y="18" width="36" height="22" rx="4" fill="#E53935" ${st}/><path d="M78 40h44v18q22 10 22 34v80q0 12-12 12H68q-12 0-12-12V92q0-24 22-34z" fill="#8EC5F0" ${st}/><path d="M60 110h80v40H60z" fill="#5FA8E6" opacity=".8"/><path d="M72 92v60" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>`,
    notebook:`<rect x="46" y="28" width="116" height="150" rx="8" fill="#FF8C1A" ${st}/>${[0,1,2,3,4,5].map(i=>`<circle cx="46" cy="${46+i*24}" r="7" fill="#fff" ${s3}/>`).join('')}<rect x="76" y="58" width="66" height="30" rx="5" fill="#fff" ${s3}/><path d="M84 68h50M84 78h34" stroke="#8C97A6" stroke-width="4"/>`,
    pcase:`<rect x="20" y="70" width="160" height="70" rx="35" fill="#8E44AD" ${st}/><path d="M40 82h120" stroke="#FFC83D" stroke-width="6" stroke-dasharray="10 6"/><rect x="150" y="74" width="16" height="22" rx="4" fill="#FFC83D" ${s3}/>`+pencil(60,58,-12,.45),
    a_close:artbox(0)+arrow(100,10,100,56),
    a_fix:`<rect x="26" y="40" width="148" height="130" rx="6" fill="#fff" ${st}/><path d="M100 40l-8 22 10 20-10 22 8 22-10 22 6 22" fill="none" stroke="#8C97A6" stroke-width="3" stroke-dasharray="6 5"/><circle cx="60" cy="80" r="16" fill="#FFC83D" ${s3}/><path d="M40 150q40-30 70-10" stroke="#2EA44F" stroke-width="6" fill="none"/><rect x="78" y="62" width="48" height="20" rx="3" fill="#FFF3B0" opacity=".9" ${s3} transform="rotate(-8 102 72)"/><rect x="76" y="118" width="48" height="20" rx="3" fill="#FFF3B0" opacity=".9" ${s3} transform="rotate(6 100 128)"/>`+spark(176,30,14),
    a_wipe:table+paper(20,86,-14,'#E53935')+`<g transform="rotate(-20 130 90)"><rect x="96" y="70" width="70" height="40" rx="10" fill="#5FA8E6" ${st}/></g>`+spark(170,46,14)+spark(140,24,9)+`<path d="M60 70q30-16 60 0" stroke="#8C97A6" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="8 8"/>`,
    a_cleanup2:box(100,110,84,64)+paper(14,40,-14,'#E53935')+paper(50,90,12,'#1E6FD9')+crayon(20,150,-20,CC[0],40)+arrow(70,70,120,100),
    sharepencils:pencil(70,90,-10,.8)+pencil(130,110,170,.8)+pencil(100,140,5,.8),
    shelf:`<rect x="20" y="20" width="160" height="170" fill="#C98B4E" ${st}/><path d="M20 76h160M20 132h160" ${st}/>`+['#E53935','#1E6FD9','#2EA44F','#FFC83D','#8E44AD'].map((c,i)=>`<rect x="${32+i*28}" y="${30+(i%2)*6}" width="22" height="${40-(i%2)*6}" fill="${c}" ${s3}/><rect x="${36+i*28}" y="${88+((i+1)%2)*6}" width="22" height="${38-((i+1)%2)*6}" fill="${CC[(i+2)%6]}" ${s3}/>`).join(''),
  };
  X['water bottle']=X.bottle;X['pencil case']=X.pcase;
  const svg0=B2.svg,has0=B2.has;
  B2.svg=(k,o)=>X[k]?`<svg viewBox="0 0 200 200" aria-hidden="true"${o&&o.style?` style="${o.style}"`:''}>${X[k]}</svg>`:svg0(k,o);
  B2.has=k=>!!X[k]||has0(k);
})();
(function(){try{const s=document.createElement('style');s.textContent=`
.ouch{position:absolute;z-index:5;pointer-events:none;animation:ouchp 1.2s ease-in-out infinite}.ouch svg{width:100%;height:100%;display:block;overflow:visible}
@keyframes ouchp{50%{transform:scale(1.15)}}
.ring{position:absolute;z-index:5;pointer-events:none;border:7px solid #EF8A68;border-radius:50%;box-shadow:0 0 0 5px #fff}
.peek{position:absolute;overflow:hidden;border-radius:50%;border:7px solid #1A1A1A;background:#FFF8F1}.peek img{position:absolute;max-width:none!important;max-height:none!important}
.dchip{background:#fff;border:4px solid #16223F;border-radius:18px;padding:6px 14px;font:700 30px/1.15 Fredoka,system-ui,sans-serif;color:#16223F}.dchip b{color:#8a6bd1}.dchip.on{border-color:#EF8A68;box-shadow:0 0 0 5px #EF8A68}
.bodyp{position:relative;margin:auto}.bodyp>img{position:absolute;left:0;top:0;height:100%}
`;document.head.appendChild(s);}catch(e){}})();
// Body parts on the approved full-body art: fraction of the picture's width / height (viewer's left side).
const FIG_ASP={isla:410/712,alex:556/820,leo:508/820,zoe:370/746};
const PART={isla:{head:[.5,.22],hand:[.17,.63],arm:[.24,.52],leg:[.42,.76],tummy:[.5,.56],knee:[.4,.8],elbow:[.21,.56]},alex:{head:[.5,.16],hand:[.37,.48],arm:[.24,.53],leg:[.38,.8],tummy:[.52,.58],knee:[.37,.83],elbow:[.25,.5]},
  leo:{head:[.5,.16],hand:[.38,.44],arm:[.27,.5],leg:[.4,.76],tummy:[.5,.56],knee:[.4,.78],elbow:[.21,.49]},zoe:{head:[.55,.2],hand:[.22,.66],arm:[.27,.53],leg:[.4,.78],tummy:[.55,.56],knee:[.4,.76],elbow:[.23,.57]}};
const OUCH_SVG='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="#FF3B30" opacity=".35"/><g stroke="#E53935" stroke-width="7" stroke-linecap="round"><path d="M50 4v16M50 80v16M4 50h16M80 50h16M17 17l11 11M72 72l11 11M83 17L72 28M28 72L17 83"/></g><circle cx="50" cy="50" r="22" fill="none" stroke="#FF8C1A" stroke-width="6" stroke-dasharray="8 7"/></svg>';
function partXY(c,part,x,top,h){const [fx,fy]=PART[c][part],w=h*FIG_ASP[c];return [x+fx*w,top+fy*h];}
const ouchAt=(cx,cy,s)=>`<div class="ouch" style="left:${cx-s/2}px;top:${cy-s/2}px;width:${s}px;height:${s}px">${OUCH_SVG}</div>`;
// A full figure on the floor with ouch marks on one body part (face = worried, mild).
function hurtFig(c,part,x,h,o){o=o||{};const bot=o.bot||860,top=bot-h;const [px,py]=partXY(c,part,x,top,h);return bbFig(face(c,o.e||'worried'),x,bot,h)+ouchAt(px,py,o.s||h*.42);}
// A figure inside a card (W x H box) with a ring (pointing) or ouch marks on a body part.
function bodyPic(c,part,W,H,o){o=o||{};const h=H,w=h*FIG_ASP[c],[fx,fy]=PART[c][part],s=o.s||h*.22;
  const mark=o.ouch?ouchAt(fx*w,fy*h,s):`<div class="ring" style="left:${fx*w-s/2}px;top:${fy*h-s/2}px;width:${s}px;height:${s}px"></div>`;
  return `<div class="bodyp" style="width:${w}px;height:${h}px"><img src="${face(c,o.e||'happy')}" alt="">${mark}</div>`;}
// A round "peek hole" that shows only the hurt part, zoomed in (Careful Observer game).
function peekPic(c,part,s,zoom){const Hb=s*(zoom||1.8),w=Hb*FIG_ASP[c],[fx,fy]=PART[c][part];
  return `<div class="peek" style="position:relative;width:${s}px;height:${s}px"><img src="${face(c,'worried')}" alt="" style="height:${Hb}px;left:${s/2-fx*w}px;top:${s/2-fy*Hb}px"><div style="position:absolute;left:${s/2-s*.2}px;top:${s/2-s*.2}px;width:${s*.4}px;height:${s*.4}px;border-radius:50%;background:radial-gradient(#FF3B30AA,#FF3B3000 70%)"></div></div>`;}
// Outdoor play area: sky + grass (no words).
function playArea(add){add(`<div style="position:absolute;inset:0;background:linear-gradient(#CDEBFF,#EAF6FF)"></div><div style="position:absolute;left:0;right:0;top:700px;bottom:0;background:#8FD16A;border-top:6px solid #1A1A1A"></div>`+
  `<svg style="position:absolute;left:0;top:120px;width:1600px;height:580px;z-index:1" viewBox="0 0 1600 580" aria-hidden="true"><circle cx="1480" cy="90" r="50" fill="#FFE07A"/><g fill="#fff" stroke="#1A1A1A" stroke-width="4"><path d="M180 120q0-40 50-36q20-30 60-10q40-10 46 30q30 6 20 30H190q-20 0-10-14z"/></g><g transform="translate(40 380)"><rect x="40" y="60" width="26" height="140" fill="#8B5A2B" stroke="#1A1A1A" stroke-width="5"/><circle cx="53" cy="50" r="70" fill="#2EA44F" stroke="#1A1A1A" stroke-width="5"/></g><g transform="translate(1380 420)"><rect x="40" y="60" width="26" height="100" fill="#8B5A2B" stroke="#1A1A1A" stroke-width="5"/><circle cx="53" cy="44" r="60" fill="#2EA44F" stroke="#1A1A1A" stroke-width="5"/></g></svg>`);}
// A dialogue script: one chip per line (all lines on screen at once). Lit while it plays (S.lit = line key).
function chips(lines,x,y,w,fs){return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;z-index:6;display:flex;flex-direction:column;gap:10px">${lines.map(([c,k])=>`<div class="dchip${S.lit===k?' on':''}" style="font-size:${fs||30}px"><b>${CH[c].name}:</b> ${T(LINES[k].t)}</div>`).join('')}</div>`;}
function chipBtns(lines){return lines.map(([c,k])=>({t:`${CH[c].name}: ${LINES[k].t}`,on:S.lit===k,f:()=>sayL(c,k)}));}
function playAll(lines){(async()=>{const t=++seqTok;for(const [c,k] of lines){if(t!==seqTok)return;sayL(c,k);await waitDone(c,k);await wait(400);}})();}
// A numbered story panel (picture) for comic-style dialogue slides.
const panel=(i,x,y,w,h,html,on)=>`<div class="mom${on?' on':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="mn">${i}</div><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">${html}</div></div>`;
// Generic speaking game (Book 2 Unit 2): rounds of cards. A card opens only after the teacher marks "they said it", then the child taps it.
// G = [{before, after, lab, say}] ; state: dr (round), dsaid, dopen [], stars.
function gameCards(add,G,o){o=o||{};const n=G.length,gap=30,w=o.w||Math.min(480,(1520-(n-1)*gap)/n),x0=(1600-(n*w+(n-1)*gap))/2,h=o.h||480;
  G.forEach((g,r)=>{const open=S.dopen.includes(r);add(pcardB(x0+r*(w+gap),o.y||150,w,h,open?g.after:locked(g.before,S.dsaid&&S.dr===r),{t:open?g.lab:'',ok:open,on:!open&&S.dr===r,act:'d:'+r,id:'d'+r,fs:o.fs||36}));});
  add(bbStars(S.stars,n,800-n*39,o.sy||650));}
function gameAct(G,t,k,after){if(t!=='d')return;const r=+k;if(r!==S.dr||!S.dsaid||S.dopen.includes(r)){fire({t:'shake',sel:'#d'+r});return;}gameOpen(G,r,after);}
function gameOpen(G,r,after){set({dopen:S.dopen.concat([r]),stars:S.stars+1,dsaid:0,dr:r+1});fire({t:'celebrate'});if(after)after(r);}
function gameSteps(G,o){const g=G[S.dr];return[
  ...(o.intro?[o.intro]:[]),
  {l:'Round',btns:G.map((x,i)=>({t:`${i+1}: ${x.name}`,on:S.dr===i,f:()=>set({dr:i,dsaid:0,dopen:S.dopen.filter(r=>r<i),stars:S.dopen.filter(r=>r<i).length})}))},
  ...(g?[
    ...(o.ask?[o.ask(g)]:[]),
    {l:S.dsaid?'Unlocked: the child taps the card (or you press Open)':`They said "${g.say}" ✓ unlock the card`,hot:1,f:()=>set({dsaid:1})},
    {l:'Open the card for them',f:()=>{if(!S.dsaid)set({dsaid:1});gameOpen(G,S.dr,o.after);}},
    ...(o.stuck?[o.stuck(g)]:[])]:
    [{l:'All done! ★',note:'Play again: choose round 1.'}])];}
function gameQ(G,o){if(S.dr>=G.length)return{t:o.done,k:'praise'};if(!S.dsaid)return{t:o.ask,k:'ask'};return{t:'Tap the card!',k:'ask'};}
// A face close-up with a big prop beside it (or two faces + prop under them). W x H box.
function sc2(faces,p,W,H){if(faces.length>1)return scene(faces,p,W,H,{propUnder:1});const s=Math.min(H*.8,W*.56),pw=W-s-10;
  return `<div class="scn" style="width:${W}px;height:${H}px">${fp(faces[0][0],faces[0][1],s,{x:0,y:(H-s)/2})}${p?`<div class="pp" style="left:${s+10}px;top:${(H-pw)/2}px;width:${pw}px;height:${pw}px">${B2.svg(p)}</div>`:''}</div>`;}

// A bubble with a number badge so the reading order is clear (1, 2, 3).
function nbub(k,x,y,num,o){return bbLit(k,x,y,Object.assign({t:LINES[k].t},o||{}))+`<div style="position:absolute;left:${x-22}px;top:${y-22}px;z-index:7;width:50px;height:50px;border-radius:50%;background:#2C4A85;color:#fff;border:4px solid #1A1A1A;font:700 30px/42px Fredoka,system-ui,sans-serif;text-align:center">${num}</div>`;}
const LOCK='<svg viewBox="0 0 40 40" style="width:100%;height:100%"><rect x="7" y="17" width="26" height="20" rx="4" fill="#FFC83D" stroke="#1A1A1A" stroke-width="3"/><path d="M13 17v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#1A1A1A" stroke-width="3"/></svg>';
const locked=(html,on)=>`<div style="position:relative;width:100%;height:100%;background:${on?'#FFF3C4':'#FFF8E1'};border-radius:20px;display:flex;align-items:center;justify-content:center">${html}<div style="position:absolute;right:10px;top:10px;width:64px;height:64px">${on?'':LOCK}</div></div>`;

/* =================== BOOK 2 UNIT 3 ADDITIONS (Food and Choices, 2026-12-19) =================== */
// Temporary flat food + table art (logged in FUTURE-ASSETS.md). Words already taught in Book 1 (juice, chicken, fish,
// ice cream, cookie, pizza, rice, cake, bread, plate, bowl, water) are not used as new words here.
(function(){
  const st='stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',s3='stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const steam=(x)=>`<path d="M${x-24} 46q-10-12 0-22t0-22M${x} 50q-10-12 0-22t0-22M${x+24} 46q-10-12 0-22t0-22" fill="none" stroke="#B9C3D1" stroke-width="5" stroke-linecap="round"/>`;
  const bowl=(fill,top)=>`<path d="M22 96h156q-4 70-78 76q-74-6-78-76z" fill="#fff" ${st}/><ellipse cx="100" cy="96" rx="78" ry="16" fill="${fill}" ${st}/>${top||''}<path d="M40 112q8 30 34 42" fill="none" stroke="#DDE5F3" stroke-width="7" stroke-linecap="round"/>`;
  const plate=(top)=>`<ellipse cx="100" cy="140" rx="90" ry="30" fill="#fff" ${st}/><ellipse cx="100" cy="136" rx="62" ry="18" fill="none" stroke="#DDE5F3" stroke-width="5"/>${top||''}`;
  const glass=(fill,extra)=>`<path d="M56 36h88l-12 146H68z" fill="#F3F8FF" ${st}/><path d="M62 70h76l-9 108H71z" fill="${fill}"/><path d="M56 36h88l-12 146H68z" fill="none" ${st}/><path d="M78 86v70" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>${extra||''}`;
  const apple=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M0 -24q-30-12-36 16q-4 34 24 42q12 4 12-2q0 6 12 2q28-8 24-42q-6-28-36-16z" fill="#E53935" ${s3}/><path d="M0 -24q2-14 8-20" fill="none" stroke="#6B3E1E" stroke-width="5" stroke-linecap="round"/><path d="M6 -36q14-10 22 0q-12 8-22 0z" fill="#2EA44F" ${s3}/><path d="M-20 -6q2-10 10-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>`;
  const banana=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s||1})"><path d="M-56 -20q10 50 60 50q34 0 52-30q-30 14-56 6q-34-10-46-34z" fill="#FFD63D" ${s3}/><path d="M-56 -20l-6-8" stroke="#6B3E1E" stroke-width="7" stroke-linecap="round"/><path d="M50 2l8-4" stroke="#6B3E1E" stroke-width="6" stroke-linecap="round"/></g>`;
  const grape=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="15" fill="${c}" ${s3}/><circle cx="${x-5}" cy="${y-5}" r="4" fill="#fff" opacity=".5"/>`;
  const grapes=(x0,y0,s)=>`<g transform="translate(${x0} ${y0}) scale(${s||1})"><path d="M0 -70q4-16 18-22" fill="none" stroke="#6B3E1E" stroke-width="6" stroke-linecap="round"/><path d="M6 -78q24-16 40 2q-22 10-40-2z" fill="#2EA44F" ${s3}/>${[[-30,-52],[0,-56],[30,-52],[-16,-26],[16,-26],[-38,-24],[38,-24],[0,0],[-22,4],[22,4],[-10,30],[12,30],[0,54]].map(([x,y])=>grape(x,y,'#8E44AD')).join('')}</g>`;
  const carrot=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s||1})"><path d="M-14 -50h28l-10 110q-4 8-8 0z" fill="#FF8C1A" ${s3}/><path d="M-10 -20h8M2 6h8M-6 30h6" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/><path d="M-4 -50q-14-24-4-34q6 14 6 34M4 -50q4-28 18-30q-4 18-18 30M0 -50q0-30 6-40" fill="#2EA44F" ${s3}/></g>`;
  const cheeseW=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-70 20l140-46v66H-70z" fill="#FFC83D" ${st}/><path d="M-70 20l140-46" fill="none" ${st}/><path d="M-70 20v20" ${st}/><ellipse cx="30" cy="16" rx="10" ry="8" fill="#E8A92A"/><ellipse cx="-20" cy="30" rx="8" ry="6" fill="#E8A92A"/><ellipse cx="50" cy="-2" rx="6" ry="5" fill="#E8A92A"/><path d="M-70 20h140" stroke="#E8A92A" stroke-width="3"/></g>`;
  const cracker=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r||0})"><rect x="-34" y="-34" width="68" height="68" rx="6" fill="#E8B865" ${s3}/>${[-16,0,16].map(a=>[-16,0,16].map(b=>`<circle cx="${a}" cy="${b}" r="3" fill="#B7843A"/>`).join('')).join('')}</g>`;
  const spoon=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s||1})"><ellipse cx="0" cy="-48" rx="24" ry="32" fill="#D7DEE8" ${st}/><path d="M-6 -16h12l-2 96q-4 8-8 0z" fill="#D7DEE8" ${st}/><path d="M-10 -62q4-10 12-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
  const fork=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s||1})"><path d="M-24 -84v34q0 22 18 26h12q18-4 18-26v-34" fill="none" stroke="#1A1A1A" stroke-width="14" stroke-linecap="round"/><path d="M-24 -84v34q0 22 18 26h12q18-4 18-26v-34M-8 -84v40M8 -84v40" fill="none" stroke="#D7DEE8" stroke-width="7" stroke-linecap="round"/><path d="M-6 -24h12l-2 104q-4 8-8 0z" fill="#D7DEE8" ${st}/></g>`;
  const cupG=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-50 -50h100l-10 100h-80z" fill="${c||'#5FA8E6'}" ${st}/><path d="M50 -30q34 0 30 30t-36 26" fill="none" ${st} stroke-width="12"/><path d="M50 -30q34 0 30 30t-36 26" fill="none" stroke="${c||'#5FA8E6'}" stroke-width="5"/><ellipse cx="0" cy="-50" rx="50" ry="10" fill="#fff" ${st}/><path d="M-30 -30v60" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/></g>`;
  const X={
    sandwich:`<path d="M20 120l80-74 80 74z" fill="#F6D7A0" ${st}/><path d="M18 124l82-76 82 76" fill="none" stroke="#C98B4E" stroke-width="10" stroke-linejoin="round"/><path d="M30 120q20-10 40 0t40 0 40 0 30 0" fill="#7CCB5A" ${s3}/><path d="M26 130h148v14H26z" fill="#E53935" ${s3}/><path d="M26 144h148v10H26z" fill="#FFC83D" ${s3}/><path d="M22 154h156q-6 18-24 18H46q-18 0-24-18z" fill="#F6D7A0" ${st}/><path d="M18 124l82-76 82 76" fill="none" ${st}/>`,
    soup:steam(100)+bowl('#FF8C1A',`<circle cx="70" cy="94" r="6" fill="#2EA44F"/><circle cx="118" cy="98" r="6" fill="#2EA44F"/><rect x="92" y="88" width="10" height="8" fill="#FFE07A"/>`),
    pasta:plate(`<path d="M44 132q20-30 56-34t56 34q-30 12-56 12t-56-12z" fill="#FFD966" ${s3}/>`+[56,72,90,108,126,142].map((x,i)=>`<path d="M${x} ${128-i%2*6}q12-18 24-2t24 2" fill="none" stroke="#E8B53A" stroke-width="4" stroke-linecap="round"/>`).join('')+`<path d="M60 120q40-34 80 0q-40 18-80 0z" fill="#E53935" ${s3}/><circle cx="86" cy="112" r="10" fill="#8B5A2B" ${s3}/><circle cx="114" cy="114" r="10" fill="#8B5A2B" ${s3}/><circle cx="100" cy="100" r="5" fill="#2EA44F"/>`),
    salad:bowl('#7CCB5A',`<path d="M36 92q10-30 30-18q10-26 34-12q22-16 36 8q24-6 28 22" fill="#7CCB5A" ${s3}/><circle cx="70" cy="84" r="10" fill="#E53935" ${s3}/><circle cx="130" cy="86" r="10" fill="#E53935" ${s3}/><path d="M92 76l18 14M104 74l-12 16" stroke="#FF8C1A" stroke-width="7" stroke-linecap="round"/><ellipse cx="112" cy="94" rx="10" ry="6" fill="#B6E39A" ${s3}/>`),
    burger:`<path d="M30 100q0-60 70-60t70 60z" fill="#E1A04A" ${st}/><g fill="#fff"><ellipse cx="74" cy="64" rx="5" ry="3"/><ellipse cx="104" cy="56" rx="5" ry="3"/><ellipse cx="130" cy="70" rx="5" ry="3"/><ellipse cx="90" cy="80" rx="5" ry="3"/></g><path d="M24 102q20 14 38 0t38 0 38 0 38 0" fill="#7CCB5A" ${s3}/><path d="M28 110h144l6 10H22z" fill="#FFC83D" ${s3}/><rect x="26" y="120" width="148" height="24" rx="12" fill="#8B4A23" ${st}/><path d="M30 148h140q-4 26-30 26H60q-26 0-30-26z" fill="#E1A04A" ${st}/>`,
    milk:glass('#fff',`<path d="M62 70h76" ${s3}/>`),
    lemonade:glass('#FFE77A',`<circle cx="138" cy="44" r="24" fill="#FFE07A" ${s3}/><circle cx="138" cy="44" r="16" fill="none" stroke="#fff" stroke-width="3"/><path d="M138 28v32M122 44h32" stroke="#fff" stroke-width="3"/><path d="M96 8l12 96" stroke="#FF8FB8" stroke-width="9" stroke-linecap="round"/><rect x="80" y="104" width="22" height="22" rx="4" fill="#EAF6FF" ${s3} opacity=".9"/>`),
    apples:apple(64,110,1.25)+apple(136,118,1.15),
    bananas:banana(100,92,-10,1.3)+banana(104,120,-4,1.3),
    grapes:grapes(100,110,1.15),
    carrots:carrot(80,108,-16,1.15)+carrot(126,108,14,1.15),
    cheese:cheeseW(100,110,1.2),
    fruit:bowl('#fff',apple(64,74,.7)+banana(112,70,-20,.7)+grapes(150,80,.45)+`<circle cx="92" cy="86" r="14" fill="#FF8C1A" ${s3}/>`),
    crackers:cracker(70,120,-12)+cracker(130,110,10)+cracker(100,80,4),
    yogurt:`<path d="M44 70h112l-14 106H58z" fill="#FFF3F8" ${st}/><path d="M48 96h104l-4 34H52z" fill="#FF8FB8" ${s3}/><ellipse cx="100" cy="70" rx="56" ry="12" fill="#fff" ${st}/>`+spoon(146,48,30,.55)+`<circle cx="84" cy="112" r="6" fill="#E53935"/><circle cx="110" cy="114" r="6" fill="#E53935"/>`,
    muffin:`<path d="M42 104h116l-14 72H56z" fill="#FF8FB8" ${st}/><path d="M62 108l4 64M84 108l2 66M116 108l-2 66M138 108l-4 64" stroke="#E06A98" stroke-width="4"/><path d="M34 108q-12-34 22-48q10-32 44-28q34-4 44 28q34 14 22 48z" fill="#B7743A" ${st}/><g fill="#5A2E14"><circle cx="70" cy="70" r="5"/><circle cx="104" cy="54" r="5"/><circle cx="130" cy="80" r="5"/><circle cx="90" cy="88" r="5"/><circle cx="60" cy="96" r="4"/></g>`,
    spoon:spoon(100,110,-20,1.3),
    fork:fork(100,104,18,1.2),
    cup:cupG(92,110,1.25),
    plate0:plate(''),
    thumbup:`<circle cx="100" cy="100" r="86" fill="#E3F6E8" stroke="#29965C" stroke-width="8"/><path d="M60 96h22v66H60z" fill="#FDB26B" ${st}/><path d="M82 100q22-20 26-50q2-14 14-10q12 6 6 30l-4 16h28q14 2 12 16l-10 42q-4 12-16 12H82z" fill="#FDB26B" ${st}/>`,
    thumbdown:`<circle cx="100" cy="100" r="86" fill="#FDECEA" stroke="#E53935" stroke-width="8"/><g transform="rotate(180 100 100)"><path d="M60 96h22v66H60z" fill="#FDB26B" ${st}/><path d="M82 100q22-20 26-50q2-14 14-10q12 6 6 30l-4 16h28q14 2 12 16l-10 42q-4 12-16 12H82z" fill="#FDB26B" ${st}/></g>`,
    nosnack:`<path d="M10 120h180l-14 22H24z" fill="#C98B4E" ${st}/><path d="M30 142v46M170 142v46" ${st}/><ellipse cx="100" cy="112" rx="50" ry="10" fill="#fff" ${s3}/>`,
    tray:`<rect x="10" y="60" width="180" height="110" rx="16" fill="#FF8C1A" ${st}/><rect x="24" y="74" width="152" height="82" rx="10" fill="#FFB25C" ${s3}/>`,
  };
  const svg0=B2.svg,has0=B2.has;
  B2.svg=(k,o)=>X[k]?`<svg viewBox="0 0 200 200" aria-hidden="true"${o&&o.style?` style="${o.style}"`:''}>${X[k]}</svg>`:svg0(k,o);
  B2.has=k=>!!X[k]||has0(k);
})();
// The cafe: counter across the front, a picture menu on the wall (pictures only, no words).
function cafe(add,o){o=o||{};bbRoom(add,'#FFF4E6');
  const items=o.menu||['sandwich','soup','pasta','salad','burger','milk','lemonade'];
  if(!o.nomenu)add(`<div style="position:absolute;left:${o.mx||420}px;top:${o.my||130}px;width:${o.mw||760}px;height:${o.mh||180}px;background:#2C3E50;border:8px solid #8B5A2B;border-radius:18px;display:flex;align-items:center;justify-content:space-around;padding:0 10px;z-index:1">${items.map(k=>`<div style="width:${(o.mw||760)/items.length-14}px;height:${(o.mw||760)/items.length-14}px;background:#fff;border-radius:14px">${B2.svg(k)}</div>`).join('')}</div>`);
}
function counter(add,x,y,w){add(`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${860-y}px;background:#C98B4E;border:6px solid #1A1A1A;border-radius:14px 14px 0 0;z-index:5"><div style="height:26px;background:#A86B34;border-bottom:5px solid #1A1A1A;border-radius:8px 8px 0 0"></div></div>`);}
// A lunch table across the bottom.
function lunchTable(add,y){add(`<div style="position:absolute;left:0;right:0;top:${y}px;height:${860-y}px;background:#F3C98B;border-top:6px solid #1A1A1A;z-index:4;background-image:repeating-linear-gradient(90deg,transparent 0 80px,rgba(229,57,53,.18) 80px 160px),repeating-linear-gradient(0deg,transparent 0 40px,rgba(229,57,53,.18) 40px 80px)"></div>`);}
// A small picture of a thing a character wants (thought cloud).
function thought(k,x,y,s){return `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;z-index:7;background:#fff;border:5px solid #16223F;border-radius:50%;padding:${s*.1}px">${B2.svg(k)}</div><div style="position:absolute;left:${x+s*.3}px;top:${y+s+4}px;width:22px;height:22px;border-radius:50%;background:#fff;border:4px solid #16223F;z-index:7"></div>`;}
// Faces side by side with a BIG food picture beside them (dialogue panels; scene() made the food too small).
function duo(faces,p,W,H){const n=faces.length,pw=Math.min(H*.85,W*.34),s=Math.min(H*.9,(W-pw-20)/n);let h='';
  faces.forEach(([c,e],i)=>h+=fp(c,e,s,{x:i*s,y:(H-s)/2}));
  h+=`<div class="pp" style="left:${n*s+20}px;top:${(H-pw)/2}px;width:${pw}px;height:${pw}px">${B2.svg(p)}</div>`;
  return `<div class="scn" style="width:${n*s+20+pw}px;height:${H}px">${h}</div>`;}

/* =================== BOOK 3 UNIT 1 ADDITIONS (Things to Eat, 2026-12-19) =================== */
// Temporary flat food art (logged in FUTURE-ASSETS.md "Book 3 Unit 1"). Singular keys show one item, plural keys two or three.
(function(){
  const st='stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',s3='stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const g=(x,y,s,inner,r)=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:''} scale(${s})">${inner}</g>`;
  const steam=(x,y)=>`<path d="M${x-24} ${y}q-10-12 0-22t0-22M${x} ${y+4}q-10-12 0-22t0-22M${x+24} ${y}q-10-12 0-22t0-22" fill="none" stroke="#B9C3D1" stroke-width="5" stroke-linecap="round"/>`;
  const bowl=(fill,top)=>`<path d="M22 96h156q-4 70-78 76q-74-6-78-76z" fill="#fff" ${st}/><ellipse cx="100" cy="96" rx="78" ry="16" fill="${fill}" ${st}/>${top||''}`;
  const plate=(top)=>`<ellipse cx="100" cy="140" rx="90" ry="30" fill="#fff" ${st}/><ellipse cx="100" cy="136" rx="62" ry="18" fill="none" stroke="#DDE5F3" stroke-width="5"/>${top||''}`;
  // vegetables (centred on 0,0, about 120 px tall)
  const V={
    onion:`<path d="M0 -62q6 10 4 18q48 14 48 56q0 46-52 50q-52-4-52-50q0-42 48-56q-2-8 4-18z" fill="#E9A15A" ${st}/><path d="M-4 -44q-26 30-20 92M4 -44q26 30 20 92M0 -44v96" fill="none" stroke="#B86B2A" stroke-width="3"/><path d="M-10 62l-6 10M0 62v12M10 62l6 10" stroke="#8B5A2B" stroke-width="3" stroke-linecap="round"/>`,
    pepper:`<path d="M-6 -46q-2-16 10-24" fill="none" stroke="#2E7D32" stroke-width="8" stroke-linecap="round"/><path d="M-20 -46q20-10 40 0q40 0 40 40q0 40-20 62q-16 18-30 4q-14 14-30 0q-20-22-24-62q-2-38 24-44z" fill="#E53935" ${st}/><path d="M-26 -40q-14 12-12 40M14 -30q-4 40 6 74" fill="none" stroke="#B71C1C" stroke-width="3"/><path d="M-30 -20q-4 16 0 30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`,
    cabbage:`<circle cx="0" cy="4" r="60" fill="#9CD67A" ${st}/><path d="M-40 -40q30 30 20 100M40 -40q-30 30-20 100M-58 0q40 0 58 56M58 0q-40 0-58 56" fill="none" stroke="#5DA33E" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-6" r="26" fill="#C5EAA6" ${s3}/><path d="M0 -30v40" stroke="#5DA33E" stroke-width="3"/>`,
    potato:`<path d="M-58 -6q-4-40 44-44q56-4 68 30q10 40-30 56q-40 16-66-4q-16-12-16-38z" fill="#D9A15C" ${st}/><g fill="#9C6A2F"><circle cx="-26" cy="-18" r="4"/><circle cx="14" cy="-26" r="4"/><circle cx="30" cy="8" r="4"/><circle cx="-12" cy="14" r="4"/></g>`,
    tomato:`<circle cx="0" cy="6" r="54" fill="#E53935" ${st}/><path d="M0 -48l-10-14M0 -48l14-10M0 -48l-22 2M0 -48l22 4M0 -48v-16" stroke="#2E7D32" stroke-width="7" stroke-linecap="round"/><path d="M-30 -16q-10 14-6 30" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>`,
    mushroom:`<path d="M-16 0h32l6 56q-22 10-44 0z" fill="#FFF3E0" ${st}/><path d="M-62 4q0-58 62-58t62 58z" fill="#B5703C" ${st}/><g fill="#F5DEC0"><circle cx="-26" cy="-22" r="8"/><circle cx="14" cy="-32" r="6"/><circle cx="30" cy="-10" r="7"/></g>`,
    carrot:`<g transform="rotate(-30)"><path d="M-16 -46h32l-12 116q-4 8-8 0z" fill="#FF8C1A" ${s3}/><path d="M-12 -14h10M2 12h10M-8 38h8" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/><path d="M0 -46q-18-26-8-38q8 14 8 30q2-24 14-34q6 18-6 40" fill="#2EA44F" ${s3}/></g>`,
    egg:`<path d="M0 -56q40 0 44 54q2 50-44 52q-46-2-44-52q4-54 44-54z" fill="#FFF8EC" ${st}/><path d="M-22 -26q-8 10-8 24" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
  };
  const one=k=>g(100,104,1.25,V[k]),two=(k,s)=>g(66,96,s||.95,V[k])+g(134,118,s||.95,V[k]);
  // a little cross in a red circle ("not this one")
  const no=(x,y,s)=>g(x,y,s||1,`<circle r="26" fill="#fff" stroke="#E53935" stroke-width="7"/><path d="M-12 -12l24 24M12 -12l-24 24" stroke="#E53935" stroke-width="8" stroke-linecap="round"/>`);
  const yes=(x,y,s)=>g(x,y,s||1,`<circle r="26" fill="#fff" stroke="#29965C" stroke-width="7"/><path d="M-13 0l9 10 16-18" fill="none" stroke="#29965C" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`);
  const puff=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF6D6" ${s3}/><circle cx="${x+r*.3}" cy="${y-r*.2}" r="${r*.35}" fill="#FFE08A"/>`;
  const pretzel=(x,y,s,r)=>g(x,y,s,`<path d="M-40 30q-40-30-10-60q26-22 50 10q24-32 50-10q30 30-10 60M-30 -10q30 50 60 0" fill="none" stroke="#1A1A1A" stroke-width="22" stroke-linecap="round"/><path d="M-40 30q-40-30-10-60q26-22 50 10q24-32 50-10q30 30-10 60M-30 -10q30 50 60 0" fill="none" stroke="#B5703C" stroke-width="14" stroke-linecap="round"/><g fill="#fff"><circle cx="-46" cy="-18" r="2.5"/><circle cx="40" cy="-24" r="2.5"/><circle cx="0" cy="14" r="2.5"/><circle cx="-24" cy="24" r="2.5"/></g>`,r);
  const icepop=(x,y,s,c,c2,r)=>g(x,y,s,`<rect x="-6" y="40" width="12" height="46" rx="5" fill="#F2D9A6" ${s3}/><path d="M-30 46v-90q0-26 30-26t30 26v90z" fill="${c}" ${st}/><path d="M-30 6h60v40h-60z" fill="${c2}"/><path d="M-30 46v-90q0-26 30-26t30 26v90z" fill="none" ${st}/><path d="M-16 -50v40" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`,r);
  const noodle=[0,1,2,3,4].map(i=>`<path d="M${40+i*14} 100q10-26 30-14t36 -2" fill="none" stroke="#E8B53A" stroke-width="5" stroke-linecap="round"/>`).join('');
  const dumpling=(x,y,s)=>g(x,y,s,`<path d="M-44 14q0-44 44-44t44 44q-44 14-88 0z" fill="#FFF3E0" ${st}/><path d="M-20 -22q4 10 0 20M0 -30q4 12 0 24M20 -22q4 10 0 20" fill="none" stroke="#D9C2A0" stroke-width="4" stroke-linecap="round"/>`);
  const bean=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="7" transform="rotate(${r} ${x} ${y})" fill="#A0412D" stroke="#1A1A1A" stroke-width="2.5"/>`;
  const X={
    popcorn:`<path d="M44 76h112l-14 110H58z" fill="#fff" ${st}/><path d="M64 78l6 106M100 78v106M136 78l-6 106" stroke="#E53935" stroke-width="14"/><path d="M44 76h112l-14 110H58z" fill="none" ${st}/>`+[[60,70,20],[86,56,22],[114,58,22],[140,70,20],[72,40,18],[100,34,20],[128,42,18]].map(p=>puff(...p)).join(''),
    pretzels:pretzel(70,96,.9,-12)+pretzel(132,126,.9,10),
    'ice pops':icepop(70,100,.95,'#FF6B9A','#FFC83D',-10)+icepop(134,104,.95,'#5FA8E6','#7CCB5A',10),
    'hot chocolate':steam(96,50)+`<path d="M42 66h108l-10 110q-2 10-12 10H64q-10 0-12-10z" fill="#E53935" ${st}/><path d="M150 86q34 0 30 32t-36 28" fill="none" ${st} stroke-width="12"/><path d="M150 86q34 0 30 32t-36 28" fill="none" stroke="#E53935" stroke-width="5"/><ellipse cx="96" cy="68" rx="52" ry="10" fill="#7A4A2A" ${s3}/><rect x="72" y="56" width="18" height="16" rx="4" fill="#fff" ${s3} transform="rotate(-10 80 64)"/><rect x="100" y="58" width="18" height="16" rx="4" fill="#FFD1E0" ${s3} transform="rotate(12 108 66)"/>`,
    noodles:steam(100,46)+bowl('#FFE7A8',noodle+`<circle cx="70" cy="92" r="6" fill="#2EA44F"/><circle cx="128" cy="96" r="6" fill="#2EA44F"/>`),
    dumplings:plate(dumpling(60,124,.8)+dumpling(140,124,.8)+dumpling(100,108,.8)),
    beans:bowl('#A0412D',[[60,92,10],[82,98,-20],[104,90,30],[126,98,0],[146,92,-30],[72,88,40],[116,86,-10],[94,100,10],[138,86,20]].map(b=>bean(...b)).join('')),
    corn:g(100,100,1,`<path d="M-10 70q-50-40-30-110q20 30 36 80z" fill="#7CCB5A" ${st}/><path d="M10 70q50-40 30-110q-20 30-36 80z" fill="#7CCB5A" ${st}/><ellipse cx="0" cy="-6" rx="28" ry="76" fill="#FFD63D" ${st}/>${Array.from({length:6},(_,i)=>`<path d="M-22 ${-56+i*20}h44" stroke="#E8B53A" stroke-width="4"/>`).join('')}<path d="M0 -80v146" stroke="#E8B53A" stroke-width="4"/><path d="M-30 70q30 20 60 0" fill="#7CCB5A" ${st}/>`),
    onion:one('onion'),pepper:one('pepper'),cabbage:one('cabbage'),potato:one('potato'),tomato:one('tomato'),mushroom:one('mushroom'),carrot:g(100,104,1.5,V.carrot),
    onions:two('onion'),peppers:two('pepper'),potatoes:two('potato',.9),tomatoes:two('tomato',.85),mushrooms:two('mushroom',.9),eggs:two('egg',.95),
    'vegetable soup':steam(100,46)+bowl('#FF8C1A',`<rect x="56" y="88" width="16" height="12" rx="3" fill="#FFD966" ${s3}/><circle cx="88" cy="96" r="8" fill="#FF6A00" ${s3}/><path d="M104 88l14 6-6 8z" fill="#2EA44F" ${s3}/><rect x="128" y="90" width="14" height="12" rx="3" fill="#E9C98A" ${s3}/><circle cx="148" cy="98" r="6" fill="#E53935" ${s3}/>`),
    'fruit salad':bowl('#FFF3F8',`<rect x="48" y="80" width="22" height="18" rx="4" fill="#E53935" ${s3}/><circle cx="84" cy="84" r="10" fill="#8E44AD" ${s3}/><path d="M98 90q10-14 28-6q-10 14-28 6z" fill="#FFD63D" ${s3}/><circle cx="134" cy="82" r="10" fill="#7CCB5A" ${s3}/><rect x="146" y="86" width="18" height="14" rx="4" fill="#FF8C1A" ${s3}/><circle cx="70" cy="96" r="7" fill="#FFC83D" ${s3}/><circle cx="118" cy="98" r="8" fill="#E53935" ${s3}/>`)+`<g transform="translate(150 60) rotate(30)"><ellipse cx="0" cy="-30" rx="14" ry="20" fill="#D7DEE8" ${st}/><path d="M-4 -10h8v60h-8z" fill="#D7DEE8" ${st}/></g>`,
    omelet:plate(`<path d="M34 134q6-46 66-46t66 46q-66 18-132 0z" fill="#FFD63D" ${st}/><path d="M60 118q40-14 80 0" fill="none" stroke="#E8B53A" stroke-width="4" stroke-linecap="round"/><circle cx="76" cy="108" r="5" fill="#2EA44F"/><circle cx="124" cy="110" r="5" fill="#E53935"/>`),
    smoothie:`<path d="M112 6l-14 70" stroke="#1E6FD9" stroke-width="10" stroke-linecap="round"/><path d="M54 40h92l-12 146H66z" fill="#F3F8FF" ${st}/><path d="M58 64h84l-10 118H68z" fill="#FF8FB8"/><path d="M54 40h92l-12 146H66z" fill="none" ${st}/><path d="M60 64q20 10 40 0t40 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="54" cy="42" r="22" fill="#FFE07A" ${s3}/><circle cx="54" cy="42" r="14" fill="#FFF6C8" ${s3}/><path d="M80 90v60" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>`,
    pot:`<rect x="30" y="70" width="140" height="100" rx="14" fill="#8C97A6" ${st}/><path d="M30 92h-22M170 92h22" ${st} stroke-width="10"/><ellipse cx="100" cy="70" rx="72" ry="14" fill="#5F6B7A" ${st}/>`+steam(100,50),
    // the soup recipe: a card with the soup and the three things it needs (pictures only, no words)
    recipe:`<rect x="24" y="10" width="152" height="182" rx="12" fill="#fff" ${st}/><rect x="24" y="10" width="152" height="30" rx="12" fill="#FF8C1A" ${st}/>`+g(58,40,.42,bowl('#FF8C1A',''))+g(52,148,.36,V.potato)+g(100,148,.34,V.tomato)+g(150,148,.34,V.carrot)+yes(52,182,.4)+yes(100,182,.4)+yes(150,182,.4),
  };
  // "not needed" / "needed" versions of a picture for game cards
  const svg0=B2.svg,has0=B2.has,raw=k=>X[k]||svg0(k).replace(/^<svg[^>]*>|<\/svg>$/g,'');
  ['carrots','soup','sandwich','onions','peppers','mushrooms','potatoes','tomatoes','carrot','beans','corn','noodles','dumplings','pretzels','popcorn','ice pops','hot chocolate','cabbage','eggs'].forEach(k=>{X[k+'_no']=raw(k)+no(160,40,1.1);X[k+'_yes']=raw(k)+yes(160,40,1.1);});
  X.yes=yes(100,100,3);X.no=no(100,100,3);
  B2.svg=(k,o)=>X[k]?`<svg viewBox="0 0 200 200" aria-hidden="true"${o&&o.style?` style="${o.style}"`:''}>${X[k]}</svg>`:svg0(k,o);
  B2.has=k=>!!X[k]||has0(k);
})();
