/* =================== SHARED DATA (Book 2 Unit 1: Feelings and Needs) =================== */
// All Book 2 Unit 1 drawings live here (not in shared/objects.js) so units built in parallel never edit the same file.
// Temporary flat art in the house style (logged in FUTURE-ASSETS.md). B2.svg('torn') returns an <svg> (viewBox 200 x 200).
// New faces (TEMPORARY, tools/expr_b2.py): worried, scared, angry, calm, cold, hot. Thirsty uses the hot face + an empty glass.
FACES.push('worried','scared','angry','calm','cold','hot','sleepy'); // sleepy = copy of the tired face (2026-12-19: tired was a Book 1 word)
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
