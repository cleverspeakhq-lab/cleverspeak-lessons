/* =================== BOOK 5 COMIC LOOK (2026-12-19, Marc: "plain and simple slides, but it looks like a comic book") ===================
   Added by tools/build.py to every Book 5+ lesson. Same basic slide as Books 1-3 (one instruction on top, every word on screen),
   drawn as a comic: inked panels, halftone dots, comic lettering, cut-out crew art from Jaypee's model sheets (shared/b5/).
   Mix Marc liked: comic panels for stories, clean cut-outs for talk / practice, bold comic headings. */
(function(){try{
  const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Bangers&family=Comic+Neue:wght@700&family=Nunito:wght@800;900&family=Permanent+Marker&display=swap';document.head.appendChild(l);
  const st=document.createElement('style');st.textContent=`
.stage.b5 .floor,.stage.b5 .top,.stage.b5 .fig{display:none!important}
.stage.b5 .bbh{background:#fff;border-bottom:6px solid #111;height:112px}
.stage.b5 .bbt{font:400 42px/1 Bangers,Impact,sans-serif;letter-spacing:2px;border:4px solid #111;border-radius:4px;transform:skew(-8deg);box-shadow:5px 5px 0 #111;padding:10px 24px 6px}
.stage.b5 .bbt svg{display:none}
.stage.b5 .bbi{font:900 46px/1.08 Nunito,system-ui,sans-serif;color:#16223F}
.stage.b5 .bbq i{background:#16223F}
.stage.b5 .bbp b{font:400 44px Bangers,Impact,sans-serif;letter-spacing:1px}
.stage.b5 .bbb{font:700 40px/1.15 'Comic Neue','Comic Sans MS',system-ui,sans-serif;color:#111;border:5px solid #111;border-radius:30px;box-shadow:6px 6px 0 #111;padding:12px 26px;white-space:normal;max-width:470px}
.stage.b5 .bbb:after{border-color:#111}
.stage.b5 .bbb.on{border-color:#EF8A68;box-shadow:0 0 0 7px #EF8A68,10px 10px 0 #111}.stage.b5 .bbb.on:after{border-color:#EF8A68}
.stage.b5 .bbb.you{background:#FFF3B8;border-style:dashed;white-space:nowrap;max-width:none;display:flex;align-items:center;justify-content:center}
.stage.b5 .bbb .gap{display:inline-block;min-width:90px;height:.9em;border-bottom:5px solid #EF8A68;vertical-align:baseline;margin:0 6px}.stage.b5 .bbb.you:after{background:#FFF3B8}
.stage.b5 .bbs{font:900 50px Nunito,system-ui,sans-serif;color:#16223F;border:5px solid #111;border-radius:22px;box-shadow:8px 8px 0 #EF8A68;padding:12px 40px}
.stage.b5 .bbs .gap{border-bottom-color:#EF8A68}
.stage.b5 .bbc{border:5px solid #111;border-radius:8px;box-shadow:8px 8px 0 #111;padding:10px}
.stage.b5 .bbc.on{border-color:#111;box-shadow:0 0 0 7px #EF8A68,10px 10px 0 #111}
.stage.b5 .bbc.ok{box-shadow:0 0 0 7px #29965C,10px 10px 0 #111}
.stage.b5 .bbc .lab{font:900 34px Nunito,system-ui,sans-serif;white-space:normal;text-align:center;line-height:1.1}
.stage.b5 .bbsay{border-top:6px solid #111;height:140px;font:800 30px Nunito,system-ui,sans-serif;color:#16223F;gap:16px;padding:0 36px}
.stage.b5 .bbsay span{font:800 36px Nunito,system-ui,sans-serif;border:4px solid #111;border-radius:30px;padding:8px 22px;background:#FFF3B8}
.stage.b5 .bbsay span:nth-child(2n){background:#E7DAF7}.stage.b5 .bbsay span:nth-child(3n){background:#D8E5F7}
.c4bg{position:absolute;inset:0;z-index:0}
.c4dots{background-image:radial-gradient(rgba(0,0,0,.12) 1.8px,transparent 2px);background-size:13px 13px}
.c4p{position:absolute;z-index:2;border:6px solid #111;background:#BFE3F5;overflow:hidden;box-shadow:8px 8px 0 rgba(17,17,17,.9)}
.c4p>.in{position:absolute;inset:0}
.c4p img.c4g{position:absolute;width:100%;height:100%;object-fit:cover}
.c4f{position:absolute;z-index:3;pointer-events:none}.c4f img{height:100%;display:block}
.c4h{position:absolute;z-index:3;pointer-events:none}.c4h img{width:100%;height:100%;object-fit:contain;display:block}
.c4cap{position:absolute;z-index:7;background:#FFD84D;border:4px solid #111;font:700 30px 'Comic Neue','Comic Sans MS',sans-serif;color:#111;padding:4px 14px;box-shadow:4px 4px 0 #111}
.c4sfx{position:absolute;z-index:7;font:400 72px/1 Bangers,Impact,sans-serif;letter-spacing:3px;color:#FFD84D;-webkit-text-stroke:3px #111;text-shadow:5px 5px 0 #111;pointer-events:none}
.c4tag{position:absolute;z-index:7;font:400 30px Permanent Marker,'Comic Neue',sans-serif;color:#111;border:3px solid #111;padding:0 14px;transform:rotate(-5deg)}
.c4num{position:absolute;z-index:8;width:54px;height:54px;background:#111;color:#fff;font:400 36px/54px Bangers,Impact,sans-serif;text-align:center}
.c4ex{position:absolute;z-index:8;font:800 22px Nunito,system-ui,sans-serif;color:#555;background:#fff;border:3px dashed #888;border-radius:12px;padding:2px 12px}
.c4cover{position:absolute;inset:0;z-index:5;background:#16223F;overflow:hidden}
.c4rays{position:absolute;inset:-400px;background:repeating-conic-gradient(from 0deg at 50% 50%,#1f3160 0 6deg,#16223F 6deg 12deg)}
.c4ttl{position:absolute;z-index:6;font:400 108px/1 Bangers,Impact,sans-serif;letter-spacing:4px;color:#111;background:#FFD84D;border:6px solid #111;padding:16px 40px 6px;transform:rotate(-3deg);box-shadow:10px 10px 0 #EF8A68}
.stage.b5 .cover{display:none}
.stage.b5 .title{display:none!important}
`;document.head.appendChild(st);}catch(e){}})();
const C4BU=()=>{const m=/b(\d+)u(\d+)/.exec(LESSON.id)||[0,4,1];return [m[1],m[2]];};
const C4COL={mj:'#FFD84D',mark:'#FF6B5E',nell:'#7FA6DB',june:'#B58AE6',lucy:'#F7A8C8'};
const C4TINT={mj:'#FFF3B8',mark:'#FFE0DC',nell:'#E0EAF8',june:'#EEE4FA',lucy:'#FDE3EE'};
// Backgrounds: 'paper' (cream + dots), 'grid' (clean white), 'navy' (comic rays).
function c4bg(add,k){
  if(k==='navy')add(`<div class="c4bg" style="background:#16223F;overflow:hidden"><div class="c4rays"></div></div>`);
  else if(k==='grid')add(`<div class="c4bg" style="background:#fff;background-image:linear-gradient(#EEF1F7 2px,transparent 2px),linear-gradient(90deg,#EEF1F7 2px,transparent 2px);background-size:40px 40px"></div>`);
  else add(`<div class="c4bg c4dots" style="background-color:#FFF8E7"></div>`);}
// A comic panel. inner = html inside (coordinates inside the panel). o: rot, bg, dots, num, cap.
function c4pan(x,y,w,h,inner,o){o=o||{};return `<div class="c4p${o.dots?' c4dots':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${o.bg?'background-color:'+o.bg+';':''}${o.rot?'transform:rotate('+o.rot+'deg)':''}"><div class="in">${inner||''}</div></div>`+
  (o.num?`<div class="c4num" style="left:${x-10}px;top:${y-10}px">${o.num}</div>`:'')+(o.cap?c4cap(o.cap,x+(o.num?56:14),y+12):'');}
// The crew photo-panel from the group picture. pos = object-position (which friend to frame), zoom = scale.
const c4grp=(pos,zoom)=>`<img class="c4g" src="${A}group.jpg" alt="" style="object-position:${pos||'50% 20%'}${zoom?';transform:scale('+zoom+');transform-origin:'+(pos||'50% 20%'):''}">`;
// A full-body cut-out (pose from the model sheet): left x, feet at bot, height h. o.flip mirrors.
const C4POSE={mj:['stand','talk','think','cheer'],mark:['stand','ball','thumbs','talk','cheer'],nell:['stand','arms','point','talk','think','cheer'],june:['stand','thumbs','point','talk','cheer'],lucy:['stand','wave','books','talk','listen','cheer']};
function c4fig(c,pose,x,bot,h,o){o=o||{};if(!C4POSE[c].includes(pose))pose='stand';return `<div class="c4f" style="left:${x}px;top:${bot-h}px;height:${h}px${o.z?';z-index:'+o.z:''}${o.flip?';transform:scaleX(-1)':''}${o.op?';opacity:'+o.op:''}"><img src="${A}${c}_${pose}.png" alt=""></div>`;}
// A head close-up from the expressions row of the model sheet. s = box size.
const C4E={mj:['neutral','happy','excited','surprised','thinking','laughing','confused','worried','frustrated','sad'],mark:['neutral','happy','excited','surprised','thinking','laughing','confused','worried','frustrated','determined'],
  nell:['neutral','happy','excited','surprised','thinking','laughing','confused','worried','frustrated','determined'],june:['neutral','happy','excited','surprised','thinking','laughing','confused','worried','frustrated','winking'],
  lucy:['neutral','happy','excited','surprised','thinking','laughing','confused','worried','frustrated','kind']};
// Tired: no tired face on the sheets yet (logged in FUTURE-ASSETS). MJ's "sad" face has sleepy closed eyes; others use "worried".
const c4e=(c,e)=>e==='tired'?(c==='mj'?'sad':'worried'):(C4E[c].includes(e)?e:'happy');
function c4head(c,e,x,y,s,o){o=o||{};return `<div class="c4h" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px${o.z?';z-index:'+o.z:''}${o.flip?';transform:scaleX(-1)':''}"><img src="${EXPR_DIR}${c}_${c4e(c,e)}.png" alt=""></div>`;}
// Head inside a card picture (fills the box).
const c4headBox=(c,e,bg)=>`<div style="width:100%;height:100%;position:relative;background:${bg||C4TINT[c]};border-radius:4px"><img src="${EXPR_DIR}${c}_${c4e(c,e)}.png" alt="" style="position:absolute;inset:4%;width:92%;height:92%;object-fit:contain"></div>`;
const c4thumbBox=c=>`<img src="${A}${c}_thumb.png" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 15%;border-radius:4px">`;
const c4figBox=(c,pose,bg)=>`<div style="width:100%;height:100%;position:relative;background:${bg||C4TINT[c]};border-radius:4px;overflow:hidden"><img src="${A}${c}_${C4POSE[c].includes(pose)?pose:'stand'}.png" alt="" style="position:absolute;left:50%;transform:translateX(-50%);top:6%;height:150%"></div>`;
const c4cap=(t,x,y,o)=>`<div class="c4cap" style="left:${x}px;top:${y}px${o&&o.rot?';transform:rotate('+o.rot+'deg)':''}">${T(t)}</div>`;
const c4sfx=(t,x,y,o)=>{o=o||{};return `<div class="c4sfx" style="left:${x}px;top:${y}px;font-size:${o.fs||72}px;color:${o.col||'#FFD84D'};transform:rotate(${o.rot||-6}deg)">${T(t)}</div>`;};
const c4tag=(c,x,y)=>`<div class="c4tag" style="left:${x}px;top:${y}px;background:${C4COL[c]}">${T(CH[c].name)}</div>`;
const c4ex=(t,x,y)=>`<div class="c4ex" style="left:${x}px;top:${y}px">${T(t)}</div>`;
// The student's own (empty) speech bubble.
const c4you=(x,y,t,o)=>{o=o||{};return `<div class="bbb you" style="left:${x}px;top:${y}px;font-size:${o.fs||40}px;--tx:${o.tx||60}px${o.w?';width:'+o.w+'px;height:'+o.h+'px;box-sizing:border-box':''}">${t?T(t).replace(/___/g,GAP):'…'}</div>`;};
// Cover and goodbye slides (the engine draws its own; Book 5 replaces them with a comic cover).
function c4cover(add){add(`<div class="c4cover"><div class="c4rays"></div>
  <div class="c4p" style="left:690px;top:120px;width:860px;height:560px;transform:rotate(2deg)"><div class="in">${c4grp('50% 18%')}</div></div>
  <img src="${A}logo-white.png" alt="Cleverspeak" style="position:absolute;left:70px;top:60px;height:84px;z-index:7">
  <div style="position:absolute;left:70px;top:200px;z-index:7;font:400 44px Bangers,Impact,sans-serif;letter-spacing:3px;color:#FFD84D">BOOK ${C4BU()[0]} · LIFE WITH THE CREW</div>
  <div class="c4ttl" style="left:60px;top:280px;max-width:640px;font-size:${LESSON.title.length>16?84:104}px">${T(LESSON.title)}</div>
  <div style="position:absolute;left:70px;top:${LESSON.title.length>16?520:470}px;z-index:7;font:900 40px Nunito,system-ui,sans-serif;color:#fff">Unit ${C4BU()[1]} · Lesson ${LESSON.num}</div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:120px;background:#FFD84D;border-top:6px solid #111;z-index:6;display:flex;align-items:center;gap:26px;padding-left:70px">${ORDER.map(c=>`<span style="font:400 40px Permanent Marker,'Comic Neue',sans-serif;background:${C4COL[c]};border:3px solid #111;padding:0 18px;transform:rotate(${c.length%2?-3:3}deg)">${CH[c].name}</span>`).join('')}</div></div>`);}
function c4bye(add){const nm=(S.name||'').trim();c4bg(add,'navy');
  add(`<div class="c4p" style="left:420px;top:180px;width:1120px;height:640px;transform:rotate(-1.5deg)"><div class="in">${c4grp('50% 25%')}</div></div>`);
  add(c4sfx('GREAT JOB'+(nm?', '+nm.toUpperCase():'')+'!',60,70,{fs:110,rot:-5}));
  add(`<div class="bbb" style="left:70px;top:330px;font-size:54px;--tx:300px;max-width:520px">See you next time!</div>`);
  add(`<img src="${A}logo-white.png" alt="Cleverspeak" style="position:absolute;left:70px;bottom:50px;height:70px;z-index:7">`);}
function c4After(n){const st=document.getElementById('stage');if(!st)return;st.classList.add('b5');bbAfter(n);
  const ov=st.querySelector('#ov');if(!ov)return;const add=h=>ov.insertAdjacentHTML('beforeend',h);
  if(n===0||n===LAST){const keep=[...ov.children].filter(e=>e.id==='gate'||e.classList.contains('turnb')||e.classList.contains('howdim')||e.classList.contains('howcard'));ov.innerHTML='';(n===0?c4cover:c4bye)(add);keep.forEach(e=>ov.appendChild(e));}}
// The group picture framed on one friend (or a point): W x H box, centred on the friend's face, zoom >= 1.
const C4G={mj:[165,210],mark:[500,190],nell:[760,270],june:[1080,210],lucy:[1385,290],all:[768,330]};
function c4grpOn(c,W,H,zoom){const [cx,cy]=C4G[c]||C4G.all,s=Math.max(W/1536,H/830)*(zoom||1),w=1536*s,h=830*s;
  const l=Math.min(0,Math.max(W-w,W/2-cx*s)),t=Math.min(0,Math.max(H-h,H*.38-cy*s));
  return `<img src="${A}group.jpg" alt="" style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${h}px;max-width:none">`;}
// A row of sentence pills (all on screen), centred at height y.
function c4pills(a,y,fs,gap){return `<div style="position:absolute;left:0;right:0;top:${y}px;z-index:7;display:flex;justify-content:center;align-items:center;gap:${gap||28}px">${a.map(t=>t==='→'?`<span style="font:900 54px Nunito,sans-serif;color:#EF8A68">→</span>`:`<div class="bbs" style="position:relative;left:auto;bottom:auto;transform:none;font-size:${fs||46}px">${T(t).replace(/___/g,GAP)}</div>`).join('')}</div>`;}
// A prompt card picture: heads (or a pose) on the friend's colour, with a caption strip at the bottom.
function c4card(heads,capTxt,o){o=o||{};const n=heads.length;return `<div style="width:100%;height:100%;position:relative;background:${o.bg||C4TINT[heads[0][0]]};border-radius:4px;overflow:hidden">`+
  heads.map(([c,e],i)=>`<img src="${EXPR_DIR}${c}_${c4e(c,e)}.png" alt="" style="position:absolute;top:${n>1?14:6}%;left:${n>1?4+i*48:12}%;width:${n>1?46:76}%;height:${n>1?54:66}%;object-fit:contain">`).join('')+
  (o.sfx?`<div style="position:absolute;right:6px;top:4px;font:400 40px Bangers,Impact,sans-serif;color:#EF8A68;-webkit-text-stroke:1.5px #111">${T(o.sfx)}</div>`:'')+
  (capTxt?`<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;border-top:4px solid #111;font:700 ${o.fs||32}px/1.12 'Comic Neue','Comic Sans MS',sans-serif;color:#111;padding:8px 10px;text-align:center">${T(capTxt)}</div>`:'')+`</div>`;}
// Example places for "Where are you from?" (Book 5 Unit 1 Lesson 2): simple postcard pictures, easy to swap.
// No canonical hometowns: places shown with a character are marked "example".
const C4PLACE=(function(){const o='stroke="#111" stroke-width="5" stroke-linejoin="round"',o3='stroke="#111" stroke-width="3" stroke-linejoin="round"';
  const card=(sky,body)=>`<svg viewBox="0 0 300 220" aria-hidden="true" style="width:100%;height:100%"><rect x="6" y="6" width="288" height="208" rx="10" fill="${sky}" ${o}/>${body}<path d="M246 34c-12 0-20 9-20 20 0 15 20 34 20 34s20-19 20-34c0-11-8-20-20-20z" fill="#EF8A68" ${o3}/><circle cx="246" cy="54" r="7" fill="#fff" ${o3}/><rect x="6" y="6" width="288" height="208" rx="10" fill="none" ${o}/></svg>`;
  const ground=c=>`<path d="M8 176h284v30q0 6-6 6H14q-6 0-6-6z" fill="${c}" ${o3}/>`;
  return {
   Tokyo:card('#FFD9C2',`<circle cx="70" cy="70" r="30" fill="#FF8C69" opacity=".8"/>${ground('#9AD27C')}<path d="M150 30l-38 146h76z" fill="#E8473B" ${o}/><path d="M138 80h24M130 112h40M122 144h56M150 30v146" stroke="#fff" stroke-width="5"/><path d="M150 30l-38 146h76z" fill="none" ${o}/><rect x="132" y="92" width="36" height="14" fill="#fff" ${o3}/><path d="M150 30v-16" ${o}/>`),
   London:card('#CFE6F7',`${ground('#9AD27C')}<rect x="124" y="64" width="52" height="112" fill="#D9B27A" ${o}/><path d="M124 64l26-40 26 40z" fill="#8C6A3F" ${o}/><circle cx="150" cy="92" r="17" fill="#fff" ${o3}/><path d="M150 92v-10M150 92l7 4" stroke="#111" stroke-width="3" stroke-linecap="round"/><path d="M136 124h28M136 148h28" stroke="#8C6A3F" stroke-width="5"/><rect x="40" y="132" width="70" height="44" rx="8" fill="#E8473B" ${o3}/><rect x="48" y="140" width="54" height="14" fill="#CFE6F7" ${o3}/>`),
   Sydney:card('#BFE7FF',`<path d="M8 160q70-12 142 0t142 0v46q0 6-6 6H14q-6 0-6-6z" fill="#3D8FD9" ${o3}/><path d="M60 160q10-60 60-74q-6 40 4 74z" fill="#fff" ${o}/><path d="M110 160q14-70 74-86q-10 46 0 86z" fill="#fff" ${o}/><path d="M170 160q16-50 60-58q-8 34-2 58z" fill="#fff" ${o}/><path d="M50 160h200" ${o}/>`),
   'New York':card('#FFE9A8',`${ground('#B9C3D1')}<rect x="40" y="96" width="44" height="80" fill="#7FA6DB" ${o3}/><rect x="186" y="84" width="48" height="92" fill="#B58AE6" ${o3}/><rect x="122" y="70" width="56" height="106" fill="#8C97A6" ${o}/><rect x="132" y="44" width="36" height="28" fill="#8C97A6" ${o}/><path d="M150 44v-28" ${o}/>${[0,1,2].map(r=>[0,1].map(c=>`<rect x="${132+c*20}" y="${84+r*26}" width="12" height="14" fill="#FFE9A8"/>`).join('')).join('')}`),
   other:`<svg viewBox="0 0 300 220" aria-hidden="true" style="width:100%;height:100%"><rect x="6" y="6" width="288" height="208" rx="10" fill="#fff" stroke="#111" stroke-width="5" stroke-dasharray="14 10"/><path d="M150 40c-24 0-40 18-40 40 0 30 40 70 40 70s40-40 40-70c0-22-16-40-40-40z" fill="#EF8A68" stroke="#111" stroke-width="5"/><text x="150" y="96" text-anchor="middle" font-family="Bangers,Impact,sans-serif" font-size="56" fill="#fff" stroke="#111" stroke-width="2">?</text></svg>`};})();
// "You can say:" strip (smaller type when there are many lines, so nothing wraps).
const c4say=a=>{const L=a.join('').length,fs=L>80?26:L>62?30:36;return `<div class="bbsay" style="gap:12px"><b style="font-size:24px;white-space:nowrap">You can say:</b>${a.map(t=>`<span style="font-size:${fs}px;white-space:nowrap;padding:6px 16px">${T(t)}</span>`).join('')}</div>`;};
