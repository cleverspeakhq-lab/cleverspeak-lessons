/* =================== BASIC BOOK-PAGE STYLE + TOOLBOX (shared, 2026-12-18) ===================
   Added by tools/build.py to every lesson that calls bbAfter(n). Marc's "back to basics" student slides:
   a top bar (type label + one instruction; the teacher's question or praise shows HERE, never over the picture),
   static characters with speech bubbles, a sentence pill, picture cards. Plus the Toolbox teacher panel helpers. */
/* ---------- basic book-page look (student screen only) ---------- */
(function(){const css=`
.stage.bb .top,.stage.bb .title{display:none!important}
.stage.bb .turnb{left:auto;right:30px;bottom:auto;top:128px;transform:none}
.bbh{position:absolute;left:0;right:0;top:0;height:118px;background:#fff;border-bottom:6px solid #FF8C1A;display:flex;align-items:center;gap:28px;padding:0 44px;z-index:8;box-sizing:border-box}
.bbt{display:flex;align-items:center;gap:12px;color:#fff;font:700 30px Fredoka,system-ui,sans-serif;letter-spacing:1px;padding:12px 26px 12px 18px;border-radius:99px;white-space:nowrap}
.bbt svg{width:44px;height:44px}
.bbi{font:700 52px/1.05 Fredoka,system-ui,sans-serif;color:#16223F;flex:1}
.bbq{display:flex;align-items:center;gap:18px;color:#0E6E78;font-size:46px}.bbq.praise{color:#1E7A46}
.bbq i{flex:none;width:66px;height:66px;border-radius:50%;background:#1E9BA8;color:#fff;display:grid;place-items:center;font:800 44px Fredoka,system-ui,sans-serif;font-style:normal}.bbq.praise i{background:#29965C;font-size:38px}
.bbh.cap{background:#E8F7F8}
.bbp{font:600 22px Nunito,system-ui,sans-serif;color:#8a93a8;text-align:right;white-space:nowrap}.bbp b{display:block;font:700 40px Fredoka,system-ui,sans-serif;color:#16223F}
.bbt.look{background:#2E86DE}.bbt.listen{background:#8E44AD}.bbt.story{background:#E0559A}.bbt.choose{background:#1FA67A}.bbt.play{background:#F39C12}.bbt.talk{background:#EF6A4C}.bbt.review{background:#2C4A85}
.bbf{position:absolute;z-index:3;pointer-events:none}.bbf img{height:100%;display:block}
.bbo{position:absolute;z-index:3}.bbo svg{width:100%;height:100%;display:block}
.bbb{position:absolute;z-index:6;background:#fff;border:5px solid #1A1A1A;border-radius:36px;padding:14px 30px;font:700 44px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap;box-shadow:0 6px 0 rgba(0,0,0,.12);transition:transform .2s,box-shadow .2s}
.bbb:after{content:"";position:absolute;width:34px;height:34px;background:#fff;border:5px solid #1A1A1A;border-top:0;border-left:0;bottom:-21px;left:var(--tx,50px);transform:rotate(45deg)}
.bbb.r:after{left:auto;right:var(--tx,50px)}
.bbb>span.bt{position:relative;z-index:1}
.bbb.on{border-color:#EF8A68;box-shadow:0 0 0 8px #EF8A68;transform:scale(1.06)}.bbb.on:after{border-color:#EF8A68}
.bbb.new{animation:bbpop .3s ease-out}@keyframes bbpop{from{transform:scale(.6);opacity:0}}
.bbs{position:absolute;left:50%;transform:translateX(-50%);bottom:34px;z-index:7;background:#fff;border:6px solid #16223F;border-radius:40px;padding:14px 50px;font:700 64px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap;box-shadow:0 10px 0 rgba(22,34,63,.15)}
.bbs .gap{display:inline-block;min-width:120px;height:.9em;border-bottom:6px solid #EF8A68;vertical-align:baseline;margin:0 6px}
.bbc{position:absolute;z-index:5;background:#fff;border:6px solid #1A1A1A;border-radius:34px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:18px;box-sizing:border-box;box-shadow:0 10px 0 rgba(0,0,0,.12);cursor:pointer;transition:transform .2s}
.bbc .pic{flex:1;width:100%;display:flex;align-items:center;justify-content:center;min-height:0}.bbc .pic svg{max-width:100%;max-height:100%;height:100%}
.bbc .pic img{max-width:100%;max-height:100%;object-fit:contain;display:block}
.bbc .lab{font:700 46px Fredoka,system-ui,sans-serif;color:#16223F;margin-top:10px;white-space:nowrap}.bbc .lab.hid{visibility:hidden}
.bbc .num{position:absolute;left:-18px;top:-18px;width:58px;height:58px;border-radius:50%;background:#FF8C1A;color:#fff;font:700 34px Fredoka,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;border:5px solid #1A1A1A}
.bbc.on{border-color:#EF8A68;box-shadow:0 0 0 8px #EF8A68;transform:scale(1.04)}
.bbc.ok{border-color:#29965C;box-shadow:0 0 0 8px #29965C}
.bbc.bbdim{opacity:.35}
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
// The header: type label + one instruction. When the teacher asks or praises, the words show HERE (never over the picture).
function bbHead(sl){const c=S.cap||(typeof bbQ==='function'?bbQ():null);const mid=c?`<div class="bbi bbq ${c.k}"><i>${c.k==='praise'?'★':'?'}</i><span>${T(c.t)}</span></div>`:`<div class="bbi">${T(sl.line)}</div>`;return `<div class="bbh${c?' cap':''}"><div class="bbt ${sl.type}">${BB_ICON[sl.type]}${BB_NAME[sl.type]}</div>${mid}<div class="bbp"><b>${S.slide+1}</b>of ${SLIDES.length}</div></div>`;}
const bbFig=(src,x,bot,h)=>`<div class="bbf" style="left:${x}px;top:${bot-h}px;height:${h}px"><img src="${src}" alt=""></div>`;
const bbObj=(k,x,y,w,h,o)=>`<div class="bbo${o&&o.cls?' '+o.cls:''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o&&o.act?` data-act="${o.act}"`:''}${o&&o.id?` id="${o.id}"`:''}>${typeof U8!=='undefined'?U8.svg(k):CSObj.svg(k)}</div>`;
const bbWaves=(x,y,s)=>`<div class="waves on" style="left:${x}px;top:${y}px;width:${s*.85}px;height:${s}px">${BB_WAVES}</div>`;
// A speech bubble. key = the line it shows; it lights up while that line plays.
const bbBub=(k,x,y,o)=>{o=o||{};const t=o.t||LINES[k].t;return `<div class="bbb${o.r?' r':''}${S.hl===k?' on':''}${o.cls?' '+o.cls:''}" style="left:${x}px;top:${y}px${o.fs?';font-size:'+o.fs+'px':''}${o.tx?';--tx:'+o.tx+'px':''}"><span class="bt">${T(t)}</span></div>`;};
const bbSent=t=>`<div class="bbs">${/<span/.test(t)?t:T(t)}</div>`;
const bbBg=f=>{let s='';f(x=>s+=x);return s;};
const BB_STAR='<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 14l25 54 59 7-44 40 12 58-52-30-52 30 12-58-44-40 59-7z" fill="#FFC83D" stroke="#1A1A1A" stroke-width="8" stroke-linejoin="round"/></svg>';
const bbStars=(n,of,x,y)=>`<div class="bbstars" style="left:${x}px;top:${y}px">${Array.from({length:of},(_,i)=>`<i class="${i<n?'on':''}">${BB_STAR}</i>`).join('')}</div>`;
// Header, question / praise caption: every Unit 8 slide 1..last-1 (slides set type + line).
function bbAfter(n){const st=document.getElementById('stage');if(!st)return;const sl=SLIDES[S.slide];const on=n>0&&n<LAST&&!!sl.type;st.classList.toggle('bb',on);
  const ov=st.querySelector('#ov');if(!ov||!on)return;
  ov.querySelectorAll('.bbh').forEach(e=>e.remove());ov.insertAdjacentHTML('beforeend',bbHead(sl));}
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

/* ---------- Shared basic helpers for the Book 1 roll-out (2026-12-18) ---------- */
// A plain room: soft wall, wooden floor (floor starts at y 700). Nothing busy behind the picture.
function bbRoom(add,wall,floor){add(`<div style="position:absolute;inset:0;background:${wall||'#FFF4E6'}"></div><div style="position:absolute;left:0;right:0;top:700px;bottom:0;background:${floor||'repeating-linear-gradient(90deg,#E3B27A 0 160px,#D9A56C 160px 320px)'};border-top:6px solid #1A1A1A"></div>`);}
// A picture card: picture + word. o: t (word), html (picture), hid (hide word), on, ok, num, act, id, fs, col.
function bbCard(k,x,y,w,h,o){o=o||{};const t=o.t!=null?o.t:CSObj.word(k);return `<div class="bbc${o.on?' on':''}${o.ok?' ok':''}${o.dim?' bbdim':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.act?` data-act="${o.act}"`:''}${o.id?` id="${o.id}"`:''}>${o.num?`<div class="num">${o.num}</div>`:''}${o.ok?'<div class="tick">✓</div>':''}<div class="pic">${o.html||CSObj.svg(k,'',o.col)}</div>${t===''?'':`<div class="lab${o.hid?' hid':''}"${o.fs?` style="font-size:${o.fs}px"`:''}>${T(t)}</div>`}</div>`;}
// A sentence pill at a set height (bbSent sits at the bottom). x: left edge, or centred when left out.
function bbPill(t,y,fs,x){return `<div class="bbs" style="bottom:auto;top:${y}px;font-size:${fs||48}px${x!=null?`;left:${x}px;transform:none`:''}">${/<span/.test(t)?t:T(t)}</div>`;}
// A bubble lit while its line plays (S.lit holds the line key).
function bbLit(k,x,y,o){return bbBub(k,x,y,Object.assign({fs:40,cls:S.lit===k?'on':''},o||{}));}
// Say a line and light its bubble.
function bbSay(c,k){set({lit:k});sayLine(c,k,{nb:1});}
function bbSeq(c,ks){ks.forEach((k,i)=>setTimeout(()=>bbSay(c,k),i*1800));}
// "You can say:" strip along the bottom (150px).
const bbSayStrip=a=>`<div class="bbsay">You can say:${a.map(t=>`<span>${T(t)}</span>`).join('')}</div>`;
// Toolbox from steps, turning line rows (["whatneed","whatwant"]) into buttons that light the character's bubble.
function bbRows(steps,c){return steps.map(s=>s.row?{l:s.l,btns:s.row.filter(k=>LINES[k]).map(k=>({t:LINES[k].t,f:()=>{if(s.c==='narr'||LINES[k].who==='narr'){if(LINES[k].q)set({cap:{t:LINES[k].t,k:'ask'}});word(k);}else bbSay(s.c||c,k);}}))}:s);}
// "Teacher's turn / Your turn" chips (S.turn = 'me' or 'you').
const bbTurn=(x,y)=>`<div style="position:absolute;left:${x}px;top:${y}px;z-index:6;display:flex;gap:8px">${['me','you'].map(t=>`<span style="padding:6px 18px;border-radius:99px;font:700 30px Fredoka,system-ui,sans-serif;border:4px solid #16223F;${S.turn===t?'background:#16223F;color:#fff':'background:#fff;color:#16223F;opacity:.5'}">${t==='me'?"Teacher's turn":'Your turn'}</span>`).join('')}</div>`;
// A bubble for a friend on the right: right edge near x=right (default 1575), tail on the right.
function bbLitR(k,y,o){o=Object.assign({fs:40},o||{});const t=o.t||LINES[k].t,w=t.length*o.fs*.52+70;return bbLit(k,Math.max(20,(o.right||1575)-w),y,Object.assign({r:1,tx:Math.min(110,Math.max(40,w/2-30))},o));}
// Play a narrator question and show it in the top bar.
function bbAsk(k){set({cap:{t:LINES[k].t,k:'ask'}});word(k);}

/* ---------- Whole slide at once (2026-12-18, Marc: "basic" = no clicking to reveal lines) ----------
   BB_INIT[n] = state the slide opens with: last = the line each character shows (bubble on screen at once,
   lit when the teacher plays it), plus anything else that should be visible from the start. */
function bbInit(n){if(typeof BB_INIT==='undefined'||!BB_INIT[n])return;const o=typeof BB_INIT[n]==='function'?BB_INIT[n](S.cast[n]||[]):JSON.parse(JSON.stringify(BB_INIT[n]));if(o.last)o.last=Object.assign({},S.last||{},o.last);
  if(o.last&&S.expr)Object.keys(o.last).forEach(c=>{const f=LINES[o.last[c]]&&LINES[o.last[c]].f;if(f){S.expr=Object.assign({},S.expr);S.expr[c]=f;}});
  Object.assign(S,o);}

/* Teacher notes = plain suggestions (Marc 2026-12-18: "The notes are suggestions on how the teacher can do the lessons").
   Every slide that is not a game: everything is already on the screen, so the panel only says what the teacher can do.
   Games keep their buttons (autoToolbox). */
function bbNotes(n){const sl=SLIDES[S.slide],g=[];
  const L=t=>({t});
  const ideas=[sl.say].concat(sl.tips||[]).filter(Boolean).filter(t=>!/Character voices are off|carries over/i.test(t));
  if(ideas.length)g.push({g:'idea',t:'You can',list:1,items:ideas.map(L)});
  if(sl.does)g.push({g:'idea',t:'The child',list:1,items:[L(sl.does)]});
  if(sl.br&&sl.br.length)g.push({g:'idea',t:'If the child…',list:1,items:sl.br.map(b=>({h:`<b>${T(b[0])}</b> → ${T(b[1])}`}))});
  return g;}
function bbToolbox(n,steps){const sl=SLIDES[S.slide];return sl.type==='play'?autoToolbox(n,steps):bbNotes(n);}
// Page arrows on the student screen (stories with several pictures). Tap = data-act "pg:-1" / "pg:1".
function bbPager(cur,total,y){y=y||470;const b=(d,x,on)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:96px;height:96px;border-radius:50%;background:${on?'#EF8A68':'#E3E8F2'};border:5px solid #1A1A1A;color:#fff;font:700 60px/80px Fredoka,system-ui,sans-serif;text-align:center;z-index:12;cursor:pointer;opacity:${on?1:.35}" data-act="pg:${d}">${d<0?'‹':'›'}</div>`;
  return b(-1,8,cur>0)+b(1,1496,cur<total-1);}
