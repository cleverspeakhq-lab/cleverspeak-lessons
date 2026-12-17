/* Cleverspeak "Step by step" teacher panel (2026-12-17).
   Turns a lesson's step list (STEPS: {l, f, q, m, btns, note, row, ...}) into one big box at a time,
   so a teacher can run the lesson with no preparation:
     - the box colour says who speaks: Read as <friend> / You say / Student's turn / Do
     - Space (or the big button) runs the step; questions open a "Student's turn" box with
       ✓ (the lesson's own "They said it ✓" step), Not yet, Skip, and "Your turn!" on the student screen
     - "Then" shows the next two steps; everything else stays under More in the lesson.
   Lesson 1 (b1u1l1) has its own hand-written steps and does not use this file. */
(function(){
  const COL={isla:'#E8487A',alex:'#0C57C8',leo:'#29965C',zoe:'#914FA8',you:'#16223F',wait:'#1E9BA8',do:'#EF8A68'};
  const NAMES={isla:'Isla',alex:'Alex',leo:'Leo',zoe:'Zoe'};
  const UTIL=/^(Hide|Clear|New game|Lights off|Empty|Show all|Words are showing|Reset|Start again|Mode$)/i;
  let cur=-1,wait=null,slide=-1;
  const css=`
.bubble.past{opacity:.45}
.turnb{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);z-index:30;display:flex;align-items:center;gap:14px;background:#1E9BA8;color:#fff;border-radius:999px;padding:6px 34px 6px 8px;font:700 44px Fredoka,system-ui,sans-serif;box-shadow:0 8px 0 rgba(0,0,0,.18);animation:turnIn .35s cubic-bezier(.3,1.5,.5,1);pointer-events:none;white-space:nowrap}
.turnb i{width:62px;height:62px;border-radius:50%;background:#fff;display:grid;place-items:center}
@keyframes turnIn{from{transform:translateX(-50%) scale(.6);opacity:0}}
@media(prefers-reduced-motion:reduce){.turnb{animation:none}}
.sxbar{display:flex;align-items:center;gap:10px;font:700 14px Nunito,sans-serif;color:#5b6785}
.sxbar .pips{display:flex;gap:5px;flex:1}.sxbar .pips button{flex:1;height:12px;min-height:0;padding:0;border-radius:6px;background:#d3dbe8}
.sxbar .pips button.cur{height:16px}
.sxbox{background:#fff;border-radius:18px;border:4px solid var(--bc);box-shadow:0 6px 0 rgba(14,24,56,.12);overflow:hidden}
.sxbox .bt{display:flex;align-items:center;gap:12px;background:var(--bc);color:#fff;padding:9px 16px;font:700 19px Fredoka,system-ui,sans-serif;letter-spacing:.03em;text-transform:uppercase}
.sxbox .bt img{height:42px;width:42px;object-fit:cover;object-position:50% 0;border-radius:50%;background:#fff;border:2px solid #fff}
.sxbox .bt small{margin-left:auto;font:700 13px Nunito,sans-serif;opacity:.9;letter-spacing:0;text-transform:none;text-align:right}
.sxbox .rd{margin:12px 16px 0;background:#FFF4D6;border:2px solid #FDBF1C;border-radius:12px;padding:8px 12px;font:600 18px/1.3 Fredoka,system-ui,sans-serif;color:#16223F}
.sxbox .rd span{display:block;font:800 11px Nunito,sans-serif;letter-spacing:.06em;color:#8A6200;text-transform:uppercase}
.sxbox .bs{padding:14px 18px 4px;font:700 28px/1.2 Fredoka,system-ui,sans-serif;color:#16223F}
.sxbox .bh{padding:0 18px 12px;font:600 16px Nunito,sans-serif;color:#5b6785}
.sxbox .bw{margin:0 18px 10px;display:flex;align-items:center;gap:8px;font:700 15px Nunito,sans-serif;color:#1E7C86}
.sxbox .bw b{font:700 20px Fredoka,system-ui,sans-serif;font-variant-numeric:tabular-nums}
.sxbox .ba{display:flex;flex-wrap:wrap;gap:10px;padding:0 14px 14px}
.sxbox .ba>button{flex:1 1 28%;min-height:62px;border-radius:12px;padding:8px;background:#eef2f9;color:#16223F;font:700 19px Fredoka,system-ui,sans-serif;display:grid;align-content:center;gap:2px}
.sxbox .ba>button small{font:600 12px Nunito,sans-serif;color:#5b6785}
.sxbox .ba>button.p{background:var(--bc);color:#fff;box-shadow:0 4px 0 rgba(0,0,0,.18)}
.sxbox .ba>button.g{background:#2e9e62;color:#fff;box-shadow:0 4px 0 rgba(0,0,0,.18)}
.sxbox .ba>button.p small,.sxbox .ba>button.g small{color:#fff;opacity:.85}
.sxbox .inner{padding:0 14px 12px;display:grid;gap:8px}
.sxbox .inner>.step{display:none}
.sxbox .inner .row{padding-left:0!important}
.sxbox .inner>p.note{padding-left:0!important}
.sxbox .tl{padding:0 14px 12px}
.sxthen p{margin:0 0 6px;font:800 12px Nunito,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#5b6785}
.sxthen button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:#fff;border-radius:12px;padding:8px 12px;margin-bottom:6px;font:700 16px Nunito,sans-serif;color:#44506d;min-height:0}
.sxtag{flex:none;font:700 11px Nunito,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#fff;background:var(--bc);border-radius:7px;padding:4px 8px}
.sxgoal{background:#fff;border-radius:12px;padding:10px 14px;font:700 16px Nunito,sans-serif;color:#16223F}
.sxgoal span{font:800 12px Nunito,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#5b6785;margin-right:8px}
.sxstart{background:#fff;border-radius:18px;padding:18px 20px;display:grid;gap:4px}
.sxstart h2{margin:0;font:700 28px Fredoka,system-ui,sans-serif;color:#16223F}
.sxstart .meta{font:700 15px Nunito,sans-serif;color:#5b6785;margin-bottom:6px}
.sxstart h3{margin:10px 0 4px;font:800 12px Nunito,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#5b6785}
.sxstart .tgt{display:flex;flex-wrap:wrap;gap:8px}.sxstart .tgt span{background:#eef2f9;border-radius:10px;padding:5px 12px;font:700 18px Fredoka,system-ui,sans-serif;color:#16223F}
.sxstart ol{margin:0;padding-left:22px;font:700 16px/1.5 Nunito,sans-serif;color:#16223F}
.sxkeys{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sxkeys div{display:flex;align-items:center;gap:8px;font:600 14px Nunito,sans-serif;color:#44506d}
.sxkeys b{color:#fff;border-radius:8px;padding:5px 8px;font:700 12px Nunito,sans-serif;letter-spacing:.04em;min-width:110px;text-align:center;text-transform:uppercase}
.sxstart .go{margin-top:12px;min-height:60px;background:#EF8A68;color:#fff;font:700 22px Fredoka,system-ui,sans-serif;border-radius:14px;box-shadow:0 5px 0 #c96a4b}
.sxall{display:grid;gap:6px}
/* ---- compact panel (small floating window): one fixed big button, no scrolling ---- */
.sxfoot,.sxtoolbtn,.sxmoreclose{display:none}
body.sxc .tbar>#tName,body.sxc .tbar>#tAssess,body.sxc .tbar>.conn,body.sxc .tbar>[data-trans],body.sxc .tbar>#trBtn{display:none}
body.sxc.sxtools .tbar>#tName,body.sxc.sxtools .tbar>#tAssess,body.sxc.sxtools .tbar>.conn,body.sxc.sxtools .tbar>[data-trans],body.sxc.sxtools .tbar>#trBtn{display:flex}
body.sxc .tbar{flex-wrap:wrap;padding:6px 8px;gap:6px}
body.sxc .sxtoolbtn{display:inline-flex;margin-left:auto}
body.sxc .snav .next{display:none}
body.sxc .snav{padding:6px 10px 8px}
body.sxc .snav span{font-size:15px}
body.sxc .snav .sxfwd{margin-left:auto;min-width:40px;min-height:36px;border-radius:10px;background:#fff;color:#16223F;font:700 18px Fredoka,system-ui,sans-serif}
body.sxc .dots{padding:6px 10px 0}
body.sxc .dots button{min-height:28px;font-size:13px}
body.sxc .tmain{padding:8px 10px 150px}
body.sxc .tmain>*:not(.sxbox):not(.sxstart):not(.sxfoot){display:none}
body.sxc .sxbox .ba{display:none}
body.sxc .sxbox .bs{font-size:24px;padding:10px 14px 2px}
body.sxc .sxbox .bh{padding:0 14px 10px;font-size:15px}
body.sxc .sxbox .rd{margin:10px 12px 0;font-size:16px}
body.sxc .sxbox .bt{padding:7px 12px;font-size:16px}
body.sxc .sxbox .bt img{height:34px;width:34px}
body.sxc .sxstart .go{display:none}
body.sxc .sxstart{padding:12px 14px}
body.sxc .sxstart h3:nth-of-type(n+2),body.sxc .sxstart ol,body.sxc .sxstart .sxkeys,body.sxc .sxstart>.note{display:none}
body.sxc .sxfoot{display:grid;gap:6px;position:fixed;left:0;right:0;bottom:0;z-index:20;background:#fff;padding:8px 10px 10px;box-shadow:0 -6px 14px -6px rgba(22,34,63,.35)}
body.sxc .sxfoot .big{min-height:64px;border-radius:14px;background:var(--bc);color:#fff;font:700 22px Fredoka,system-ui,sans-serif;box-shadow:0 4px 0 rgba(0,0,0,.2);display:grid;align-content:center}
body.sxc .sxfoot .big small{font:600 12px Nunito,sans-serif;opacity:.85}
body.sxc .sxfoot .big.g{background:#2e9e62}
body.sxc .sxfoot .sm{display:flex;gap:6px}
body.sxc .sxfoot .sm button{flex:1;min-height:38px;border-radius:10px;background:#eef2f9;color:#16223F;font:700 15px Fredoka,system-ui,sans-serif}
body.sxc .sxfoot .af{font:600 13px Nunito,sans-serif;color:#5b6785;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.sxc .sxfoot .af b{color:#16223F}
body.sxc.sxmorev .tmain>*:not(.sxbox):not(.sxstart):not(.sxfoot){display:revert}
body.sxc .sxbox .tl{display:none}
body.sxc.sxmorev .tmain>.sxbox,body.sxc.sxmorev .tmain>.sxstart,body.sxc.sxmorev .sxfoot,body.sxc.sxmorev .sxthen,body.sxc.sxmorev .sxbar,body.sxc.sxmorev .sxgoal{display:none}
body.sxc.sxmorev .sxmoreclose{display:block;position:sticky;bottom:0;min-height:56px;border-radius:14px;background:#16223F;color:#fff;font:700 20px Fredoka,system-ui,sans-serif}
body.sxc .sxbox .sxn{margin-left:auto;font:700 12px Nunito,sans-serif;text-transform:none;letter-spacing:0;opacity:.9}
.sxbox .sxn{display:none}body.sxc .sxbox .sxn{display:inline}
body.sxc .sxbox .bt small{display:none}
.sxtap{display:none}body.sxc .sxtap{display:block;padding:0 14px 4px;font:800 12px Nunito,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#5b6785}
@media(max-width:600px){.sxbox .bs{font-size:24px}.sxbox .ba>button{min-height:54px;font-size:17px}.sxkeys{grid-template-columns:1fr}.sxstart{padding:14px}}
`;
  try{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}catch(e){}
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  function kind(s){
    if(!s)return 'none';
    if(s.btns||s.picks||s.reacts)return 'btns';
    if(s.row)return 'row';
    if(s.note!==undefined||!s.f)return 'note';
    if(/✓/.test(s.l))return 'ok';
    if(/^Not yet/i.test(s.l))return 'ny';
    if(UTIL.test(s.l))return 'util';
    return 'act';
  }
  function who(l){
    const m=/^(Isla|Alex|Leo|Zoe)\b[^":]{0,30}:\s*"/.exec(l)||/^(?:Model[^:]*:\s*)?(Isla|Alex|Leo|Zoe)\b[^"]{0,20}"/.exec(l);
    if(m)return Object.keys(NAMES).find(k=>NAMES[k]===m[1]);
    const m2=/^(?:Isla|Alex|Leo|Zoe|Everyone|Each friend)/.exec(l);if(m2){const k=Object.keys(NAMES).find(k=>NAMES[k]===m2[0]);if(k)return k;}
    return null;
  }
  function typeOf(s,k){
    if(k==='wait')return {t:'wait'};
    const l=s.l||'';const c=who(l);
    if(c)return {t:'char',c};
    if(/^(You |"|Ask |Say )/.test(l))return {t:'you'};
    return {t:'do'};
  }
  function tagOf(tp){return tp.t==='char'?'Read as '+NAMES[tp.c]:tp.t==='you'?'You say':tp.t==='wait'?"Student's turn":'Do';}
  function colOf(tp){return COL[tp.t==='char'?tp.c:tp.t];}
  const stops=steps=>steps.map((s,i)=>({s,i,k:kind(s)})).filter(x=>x.k==='act'||x.k==='btns'||x.k==='note'||x.k==='row');
  function nextStop(steps,i){const st=stops(steps).find(x=>x.i>i);return st?st.i:steps.length;}
  function snap(steps){if(cur<0)return;const st=stops(steps);if(!st.length){cur=steps.length;return;}if(!st.some(x=>x.i===cur)){const n=st.find(x=>x.i>cur);cur=n?n.i:steps.length;}}
  // the "✓" and "Not yet" steps that belong to the question at index i
  function answers(steps,i){
    let ok=-1,ny=-1;
    for(let j=i+1;j<steps.length&&j<=i+5;j++){const k=kind(steps[j]);if(k==='act'&&steps[j].q)break;if(k==='ok'&&ok<0)ok=j;if(k==='ny'&&ny<0)ny=j;}
    return {ok,ny};
  }
  // A game loop: a note step marked loop:1 whose next step moves the game on. Space runs that next step and stays here.
  function loopInfo(steps,i){const s=steps[i];if(!s||!s.loop)return null;const j=i+1,sj=steps[j];if(!sj||!sj.f)return null;const kj=kind(sj);
    const you=/^You /.test(sj.l),child=kj==='ok'&&!you;const tp=child?{t:'wait'}:you?{t:'you'}:typeOf(sj,kj);
    let ny=-1;for(let x=j+1;x<steps.length&&x<=j+3;x++)if(kind(steps[x])==='ny'){ny=x;break;}
    const label=child?'✓ They said it':you?'✓ I said it':sj.l.replace(/^▶\s*/,'▶ ');
    return {j,tp,child,ny,label,end:nextStop(steps,j)};}
  function syncTurn(api){const L=loopInfo(api.steps(),cur);if(!wait)api.setTurn(!!(L&&L.child));}
  function reset(i,first){slide=i;wait=null;cur=first;}
  function startHtml(o){
    return `<div class="sxstart"><h2>${esc(o.title)}</h2><div class="meta">${esc(o.meta)}</div>
    ${o.says&&o.says.length?`<h3>By the end, the child can say</h3><div class="tgt">${o.says.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}
    <h3>How to teach it</h3><ol><li>Share only the student window, with its sound.</li><li>Press <b>Space</b> (or the big button). Do what the big box says.</li><li>On <b>Student's turn</b>, wait. Press ✓ when they say it, <b>Not yet</b> if they need a model.</li></ol>
    <h3>The colour of the big box tells you who speaks</h3><div class="sxkeys">
    <div><b style="background:${COL.isla}">Read as Isla</b>in her voice</div><div><b style="background:${COL.you}">You say</b>as yourself</div>
    <div><b style="background:${COL.alex}">Read as Alex</b>in his voice</div><div><b style="background:${COL.wait}">Student's turn</b>wait and listen</div>
    <div><b style="background:${COL.zoe}">Read as Zoe</b>each friend has a colour</div><div><b style="background:${COL.do}">Do</b>an action</div></div>
    <p class="note" style="margin-top:8px">Character voices are off: you read the speech bubbles. To switch them on, open More controls.</p>
    <button class="go" data-sx="start">▶ Start the lesson <small style="font:600 14px Nunito;opacity:.85">Space</small></button></div>`;
  }
  /* o: {steps, slide, stepHtml(i), read:{who,text}|null, expect, waitExtra, goal, start, nextTitle, isLast} */
  function render(o){
    if(o.slide!==slide)reset(o.slide,o.start?-1:-2);
    const steps=o.steps;
    if(cur===-2){const st=stops(steps);cur=st.length?st[0].i:steps.length;}
    if(cur===-1&&o.start)return startHtml(o.start)+goal(o)+`<div class="sxfoot" style="--bc:${COL.do}"><div class="af">Then: the first step of the lesson</div><button class="big" data-sx="start">▶ Start the lesson<small>Space</small></button><div class="sm"><button data-sx="more">How it works ▾</button></div></div><button class="sxmoreclose" data-sx="less">Back to the lesson</button>`;
    snap(steps);
    const st=stops(steps);
    const idx=st.findIndex(x=>x.i>=cur);
    const read=o.read?`<div class="rd"><span>Read aloud</span>${o.read.who?'<b>'+esc(o.read.who)+':</b> ':''}“${esc(o.read.text)}”</div>`:'';
    let box='';
    const pips=`<div class="sxbar">${wait?"Student's turn":cur>=steps.length?'Slide done':'Step '+(idx<0?st.length:idx+1)+' of '+st.length}<div class="pips">${st.map((x,j)=>{const tp=typeOf(x.s,x.k);const done=x.i<cur;return `<button data-sx="go" data-i="${x.i}" title="${esc(x.s.l)}" class="${x.i===cur&&!wait?'cur':''}" style="background:${done||x.i===cur?colOf(tp):'#d3dbe8'};${done?'opacity:.4':''}"></button>`;}).join('')}</div></div>`;
    if(wait){
      const okS=wait.ok>=0?steps[wait.ok]:null,nyS=wait.ny>=0?steps[wait.ny]:null;
      box=`<div class="sxbox" style="--bc:${COL.wait}"><div class="bt">Student's turn<small>listen, don't say it for them</small></div>${read}
      <div class="bs">${esc(o.expect||'Wait for the answer.')}</div><div class="bh">Wait. Give them time to answer.</div>
      <div class="bw" id="tWait" hidden>Waiting <b id="tWaitT">0:00</b></div>
      <div class="ba"><button class="g" data-sx="ok">✓ Said it<small>${esc(okS?okS.l.replace(/^They (said|named|asked)[^✓]*✓\s*/i,'').replace(/✓/g,'').trim()||'Space':'Space')}</small></button>
      ${nyS?`<button data-sx="ny">Not yet<small>${esc(nyS.l.replace(/^Not yet:?\s*/i,''))}</small></button>`:''}
      <button data-sx="skip">Skip<small>Go on</small></button></div>${o.waitExtra?`<div class="tl">${o.waitExtra}</div>`:''}</div>`;
    }else if(cur>=steps.length){
      box=`<div class="sxbox" style="--bc:#2C4A85"><div class="bt">Slide done</div>${read}<div class="bs">${o.isLast?'Lesson finished. Fill in the assessment.':'Next slide: '+esc(o.nextTitle||'')}</div><div class="bh">Or click any step above to do it again.</div>
      <div class="ba"><button class="p" data-sx="${o.isLast?'fin':'nextslide'}">${o.isLast?'Go to the assessment':'Next slide →'}<small>Space</small></button></div></div>`;
    }else if(loopInfo(steps,cur)){
      const s=steps[cur],L=loopInfo(steps,cur),bc=colOf(L.tp);
      box=`<div class="sxbox" style="--bc:${bc}"><div class="bt">${L.tp.t==='char'&&o.thumb?`<img src="${o.thumb(L.tp.c)}" alt="">`:''}${esc(L.child?"Student's turn":tagOf(L.tp))}<small>game: repeat until you're done</small><span class="sxn">Game</span></div>${read}
      <div class="bs">${esc(s.l)}</div>${s.note?`<div class="bh">${esc(s.note)}</div>`:''}
      <div class="ba"><button class="${L.child?'g':'p'}" data-sx="loop">${esc(L.label)}<small>Space</small></button>${L.ny>=0?`<button data-sx="lny">Not yet<small>model it once</small></button>`:''}<button data-sx="lend">Game done ▶<small>go on</small></button></div></div>`;
    }else{
      const s=steps[cur],k=kind(s),tp=typeOf(s,k),bc=colOf(tp);
      const small=tp.t==='char'?'press Space: the bubble appears, then read it':tp.t==='you'?'as yourself':k==='act'?'press Space to do it':'';
      let text=s.l,how=s.m||'';
      if(tp.t==='char'){const q=/"([^"]+)"/.exec(s.l);if(q&&/^(Isla|Alex|Leo|Zoe)\b[^"]{0,30}:\s*"[^"]+"$/.test(s.l)){text='"'+q[1]+'"';how=how||'Read it in '+NAMES[tp.c]+"'s voice.";}}
      if(k==='note'&&s.note)how=s.note;
      const inner=k==='btns'||k==='row'?`<div class="inner">${o.stepHtml(cur)}</div>`:'';
      const acts=k==='act'?`<button class="p" data-sx="run">${tp.t==='char'?'Show the bubble ▶':'Next ▶'}<small>Space</small></button><button data-sx="skip">Skip<small>Don't do this step</small></button>`
        :`<button class="p" data-sx="next">Next step ▶<small>Space</small></button>`;
      box=`<div class="sxbox" style="--bc:${bc}"><div class="bt">${tp.t==='char'&&o.thumb?`<img src="${o.thumb(tp.c)}" alt="">`:''}${esc(tagOf(tp))}<small>${small}</small><span class="sxn">Step ${idx+1} of ${st.length}</span></div>${read}
      <div class="bs">${esc(text)}</div>${how?`<div class="bh">${esc(how)}</div>`:''}${k==='btns'?'<div class="sxtap">Tap a button, as many times as you like</div>':''}${inner}<div class="ba">${acts}</div></div>`;
    }
    const nx=st.filter(x=>wait?x.i>=cur:x.i>cur).slice(0,2);
    const then=`<div class="sxthen"><p>Then</p>${nx.map(x=>{const tp=typeOf(x.s,x.k);return `<button data-sx="go" data-i="${x.i}" style="--bc:${colOf(tp)}"><span class="sxtag">${esc(tagOf(tp))}</span>${esc(x.s.l)}</button>`;}).join('')||(o.isLast?'':`<button data-nav="1" style="--bc:#5b6785"><span class="sxtag">Next slide</span>${esc(o.nextTitle||'')}</button>`)}</div>`;
    return pips+box+then+goal(o)+foot(o,nx);
  }
  function foot(o,nx){
    const steps=o.steps;let big,bc,sm='';
    if(wait){bc=COL.wait;big=`<button class="big g" data-sx="ok">✓ They said it<small>Space</small></button>`;
      sm=`${wait.ny>=0?'<button data-sx="ny">Not yet</button>':''}<button data-sx="skip">Skip</button>`;}
    else if(cur>=steps.length){bc='#2C4A85';big=`<button class="big" data-sx="${o.isLast?'fin':'nextslide'}">${o.isLast?'Go to the assessment':'Next slide →'}<small>${o.isLast?'':esc(o.nextTitle||'')}</small></button>`;}
    else if(loopInfo(steps,cur)){const L=loopInfo(steps,cur);bc=colOf(L.tp);
      big=`<button class="big${L.child?' g':''}" data-sx="loop">${esc(L.label)}<small>Space</small></button>`;
      sm=`${L.ny>=0?'<button data-sx="lny">Not yet</button>':''}<button data-sx="lend">Game done</button>`;}
    else{const s=steps[cur],k=kind(s),tp=typeOf(s,k);bc=colOf(tp);
      big=k==='act'?`<button class="big" data-sx="run">${tp.t==='char'?'Show the bubble ▶':'Do it ▶'}<small>Space</small></button>`
        :`<button class="big" data-sx="next">${k==='btns'||k==='row'?'Done, go on ▶':'Next ▶'}<small>Space</small></button>`;
      if(k==='act')sm=`<button data-sx="skip">Skip</button>`;}
    const af=!wait&&loopInfo(steps,cur)?'<div class="af">Game: press once for each turn. Press <b>Game done</b> to finish.</div>':nx&&nx.length?`<div class="af">After this: <b>${esc(nx[0].s.l)}</b></div>`:(!wait&&cur<steps.length&&!o.isLast?`<div class="af">After this: <b>next slide</b></div>`:'');
    return `<div class="sxfoot" style="--bc:${bc}">${af}${big}<div class="sm"><button data-sx="back">← Back</button>${sm}<button data-sx="more">More ▾</button></div></div><button class="sxmoreclose" data-sx="less">Back to the lesson</button>`;
  }
  const COMPACT_TRIAL=['b1u4l3']; // lessons trying the small-window layout (2026-12-17)
  function compact(TD,TW,id){
    if(!TW.__sxr){TW.__sxr=1;TW.addEventListener('resize',()=>compact(TD,TW,id));}
    const on=TW.innerWidth<700&&COMPACT_TRIAL.includes(id);TD.body.classList.toggle('sxc',on);if(!on)return;
    const tb=TD.querySelector('.tbar');if(tb&&!tb.querySelector('.sxtoolbtn')){const b=TD.createElement('button');b.className='tb sxtoolbtn';b.dataset.sx='tools';b.textContent=TD.body.classList.contains('sxtools')?'Hide tools':'☰ Tools';tb.appendChild(b);}
    const sn=TD.querySelector('.snav');if(sn&&!sn.querySelector('.sxfwd')&&sn.querySelector('.next')){const b=TD.createElement('button');b.className='sxfwd';b.dataset.nav='1';b.title='Next slide';b.textContent='→';sn.appendChild(b);}
  }
  function goal(o){return o.goal?`<div class="sxgoal"><span>Goal</span>${esc(o.goal)}</div>`:'';}
  /* api: {steps(), runStep(i), redraw(), setTurn(on), nextSlide(), assess(), btnQ(btn)} */
  function run(i,api){
    const steps=api.steps();const s=steps[i];if(!s)return;
    api.runStep(i);
    if(s.q){const a=answers(steps,i);wait={ok:a.ok,ny:a.ny,from:i};api.setTurn(true);}
    cur=nextStop(api.steps(),i);
  }
  function endWait(api){wait=null;api.setTurn(false);}
  function click(b,api){
    const d=b.dataset;
    if(d.bt!==undefined&&api.btnQ&&api.btnQ(b)){const steps=api.steps();const i=+d.bt.split(':')[0];const a=answers(steps,i);wait={ok:a.ok,ny:a.ny,from:i,stay:1};api.setTurn(true);return false;}
    if(!d.sx)return false;
    const steps=api.steps();
    if(d.sx==='start'){cur=-2;const st=stops(steps);cur=st.length?st[0].i:steps.length;api.redraw();return true;}
    if(d.sx==='run'){run(cur,api);api.redraw();return true;}
    if(d.sx==='next'||d.sx==='skip'){if(wait){endWait(api);}else cur=nextStop(steps,cur);syncTurn(api);api.redraw();return true;}
    if(d.sx==='ok'){const w=wait;endWait(api);if(w&&w.ok>=0)api.runStep(w.ok);if(w&&w.stay)cur=w.from;api.redraw();return true;}
    if(d.sx==='ny'){if(wait&&wait.ny>=0)api.runStep(wait.ny);api.redraw();return true;}
    if(d.sx==='go'){if(wait)endWait(api);cur=+d.i;syncTurn(api);api.redraw();return true;}
    if(d.sx==='tools'){b.ownerDocument.body.classList.toggle('sxtools');b.textContent=b.ownerDocument.body.classList.contains('sxtools')?'Hide tools':'☰ Tools';return true;}
    if(d.sx==='more'){b.ownerDocument.body.classList.add('sxmorev');return true;}
    if(d.sx==='less'){b.ownerDocument.body.classList.remove('sxmorev');api.redraw();return true;}
    if(d.sx==='back'){if(wait){endWait(api);api.redraw();return true;}const st=stops(steps);const pv=st.filter(x=>x.i<cur);if(pv.length){cur=pv[pv.length-1].i;api.redraw();}else api.prevSlide&&api.prevSlide();return true;}
    if(d.sx==='loop'){const L=loopInfo(steps,cur);if(L){api.runStep(L.j);api.redraw();syncTurn(api);}return true;}
    if(d.sx==='lny'){const L=loopInfo(steps,cur);if(L&&L.ny>=0)api.runStep(L.ny);api.redraw();return true;}
    if(d.sx==='lend'){const L=loopInfo(steps,cur);if(L)cur=L.end;api.setTurn(false);api.redraw();return true;}
    if(d.sx==='nextslide'){api.nextSlide();return true;}
    if(d.sx==='fin'){api.assess();return true;}
    return false;
  }
  function primary(api){
    const steps=api.steps();
    if(cur===-1){cur=-2;const st=stops(steps);cur=st.length?st[0].i:steps.length;api.redraw();return;}
    if(wait){const w=wait;endWait(api);if(w.ok>=0)api.runStep(w.ok);if(w.stay)cur=w.from;api.redraw();return;}
    if(cur>=steps.length){if(api.isLast())api.assess();else api.nextSlide();return;}
    const L=loopInfo(steps,cur);if(L){api.runStep(L.j);api.redraw();syncTurn(api);return;}
    const k=kind(steps[cur]);
    if(k==='act')run(cur,api);else cur=nextStop(steps,cur);syncTurn(api);
    api.redraw();
  }
  function turnHtml(){return `<div class="turnb"><i><svg width="40" height="40" viewBox="0 0 100 100" fill="none" stroke="#1E9BA8" stroke-width="9"><circle cx="50" cy="34" r="18"/><path d="M16 92c4-22 18-32 34-32s30 10 34 32"/></svg></i>Your turn!</div>`;}
  window.CSSteps={render,click,primary,turnHtml,compact,reset:i=>{slide=-1;wait=null;cur=-1;},inWait:()=>!!wait};
})();
