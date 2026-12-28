/* =================== PLAYER (Lesson standard v1, Unit 2+ build) =================== */
const LAST=SLIDES.length-1,RECAP_SLIDE=LAST-1; // last two slides: recap, goodbye
// Recorded voice files: upload MP3s into this lesson's audio/ folder named <character>_<line>.mp3
// (narrator lines: narr_<line>.mp3). They are found automatically; any line without a file uses the browser's voice.
// Lines listed in SHARED_FROM also use that lesson's recording if this lesson has none. See AUDIO.md.
const RECORDED={};
(function findRecordings(){
  const off=location.protocol==='file:';
  for(const c of Object.keys(CH))for(const k of Object.keys(LINES)){
    if(LINES[k].who&&LINES[k].who!==c)continue;
    const urls=['audio/'+c+'_'+k+'.mp3'];if(SHARED_FROM[k])urls.push('../'+SHARED_FROM[k]+'/audio/'+c+'_'+k+'.mp3');
    if(off){RECORDED[c+'_'+k]=urls;continue;} // offline copy: try each file, a missing one falls back to the browser voice
    Promise.all(urls.map(u=>fetch(u,{method:'HEAD',cache:'no-cache'}).then(r=>r.ok?u:null).catch(()=>null)))
      .then(rs=>{const ok=rs.filter(Boolean);if(ok.length)RECORDED[c+'_'+k]=ok;});
  }
})();
const EXPR_LABEL={neutral:'Neutral',happy:'Happy',sad:'Sad',tired:'Tired',excited:'Excited',surprised:'Surprised',ok:'OK'};

/* =================== STATE & BUS =================== */
const defaultState=()=>Object.assign({slide:0,name:'',active:'isla',cast:JSON.parse(JSON.stringify(CAST)),
  expr:{isla:'neutral',alex:'neutral',leo:'neutral',zoe:'neutral'},badges:[],sound:'off',yt:false},STATE0());
let S=defaultState();
const uid=()=>Math.random().toString(36).slice(2,10);
const seen=new Set();
let bc=null;try{bc=new BroadcastChannel('cleverspeak-'+LESSON.id);}catch(e){}
const LSKEY='cleverspeak-'+LESSON.id+'-bus';
let role=null;const handlers=[];
function send(msg){
  msg.id=uid();msg.from=role;seen.add(msg.id);
  if(localLoop)setTimeout(()=>dispatch(msg,true),0);
  try{bc&&bc.postMessage(msg);}catch(e){}
  try{localStorage.setItem(LSKEY,JSON.stringify(msg));}catch(e){}
}
function receive(msg){if(!msg||!msg.id||seen.has(msg.id)||msg.from===role)return;seen.add(msg.id);dispatch(msg);}
function dispatch(msg,local){for(const h of handlers)h(msg,local);}
if(bc)bc.onmessage=e=>receive(e.data);
addEventListener('storage',e=>{if(e.key===LSKEY&&e.newValue){try{receive(JSON.parse(e.newValue));}catch(_){}}});

/* =================== SPEECH =================== */
const synth=window.speechSynthesis;let voices=[];
function loadVoices(){if(synth)voices=synth.getVoices().filter(v=>/^en/i.test(v.lang));}
if(synth){loadVoices();synth.onvoiceschanged=loadVoices;}
const used={};
function voiceFor(c){
  const w=CH[c].voice;if(!voices.length)return null;
  const taken=Object.entries(used).filter(([k])=>k!==c).map(([,v])=>v); // try to give each voice a different speaker
  const cands=[v=>w.lang.test(v.lang)&&w.want.test(v.name),v=>w.lang.test(v.lang),v=>w.want.test(v.name),v=>true];
  for(const f of cands){const v=voices.find(x=>f(x)&&!taken.includes(x.name));if(v){used[c]=v.name;return v;}}
  return voices[0];
}
let curAudio=null,speakToken=0;
function stopSpeech(){speakToken++;try{synth&&synth.cancel();}catch(e){}if(curAudio){curAudio.pause();curAudio=null;}}
function lineText(c,k){return LINES[k].t.replace('{c}',CH[c].name);}
// Plays a line once. Resolves when it ends. hooks.start(msPerWord) and hooks.word(index) drive the word highlight.
function speakLine(c,k,muted,hooks){
  stopSpeech();const tok=speakToken;hooks=hooks||{};
  const text=(LINES[k].say||LINES[k].t).replace('{c}',CH[c].name).replace(/\bIsla\b/g,'Ayla'); // Isla is pronounced "Aylah"
  const words=text.split(/\s+/).length;
  return new Promise(res=>{
    let done=false;const end=()=>{if(done)return;done=true;res();};
    const est=(380/CH[c].voice.rate);
    if(muted){if(hooks.start)hooks.start(est);setTimeout(end,400+words*est);return;}
    const tts=()=>{
      if(tok!==speakToken)return end();
      if(S.sound==='off'){if(hooks.start)hooks.start(est*1.2);setTimeout(end,900+words*450);return;} // teacher reads: no computer voice
      if(!synth){if(hooks.start)hooks.start(est);setTimeout(end,400+words*est);return;}
      try{
        const u=new SpeechSynthesisUtterance(text);const v=voiceFor(c);if(v){u.voice=v;u.lang=v.lang;}else u.lang=CH[c].narr?'en-US':'en-GB';
        u.pitch=CH[c].voice.pitch;u.rate=CH[c].voice.rate;
        u.onstart=()=>{if(hooks.start)hooks.start(est);};
        u.onboundary=ev=>{if(hooks.word&&ev.name==='word'){const i=text.slice(0,ev.charIndex).split(/\s+/).filter(Boolean).length;hooks.word(i,true);}};
        u.onend=end;u.onerror=end;synth.speak(u);
        setTimeout(()=>{if(tok===speakToken)end();},words*900+2500);
      }catch(e){setTimeout(end,400+words*est);}
    };
    const files=S.sound==='off'?[]:(RECORDED[c+'_'+k]||[]).slice(); // sound off = no voices at all, recorded or not
    const tryFile=()=>{
      if(tok!==speakToken)return end();
      const file=files.shift();if(!file)return tts();
      try{let failed=false;const fail=()=>{if(failed||done)return;failed=true;curAudio=null;tryFile();};
        const a=new Audio(file);curAudio=a;a.onended=end;a.onerror=fail;
        a.onplaying=()=>{if(hooks.start)hooks.start(a.duration&&isFinite(a.duration)?a.duration*1000/words:est);};
        a.play().catch(fail);setTimeout(()=>{if(tok===speakToken&&curAudio===a&&a.paused)end();},15000);}catch(e){tryFile();}
    };
    tryFile();
  });
}

/* =================== STUDENT STAGE =================== */
const stage=document.getElementById('stage');
const figs={};let builtKey='',builtFKey='',activated=false;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function img(src,cls){const i=new Image();i.src=A+src+'.png';i.alt='';if(cls)i.className=cls;i.draggable=false;return i;}
function placePose(el,p,k,W,Hb){const sc=p.s*k;el.style.width=p.w*sc+'px';el.style.left=(W/2-p.fx*sc)+'px';el.style.top=(Hb-p.bot*sc)+'px';}
function makeFig0(c,x,y,h,opt){
  opt=opt||{};const C=CH[c];h=h*C.hf;const W=h*.62;const k=h/C.H;
  const f=document.createElement('div');f.className='fig';f.dataset.c=c;
  f.style.cssText=`left:${x-W/2}px;bottom:${y}px;width:${W}px;height:${h}px${opt.z?';z-index:'+opt.z:''}`;
  f.innerHTML='<div class="shadow"></div><div class="mover"><div class="breath"><div class="bodyset"></div></div></div><div class="bubble"></div>'+(opt.tag===false?'':`<div class="tag">${C.name}</div>`);
  const bs=f.querySelector('.bodyset'),br=f.querySelector('.breath');
  const L={};
  if(C.base.rig){
    for(const n of ['base','eyes_closed','m_closed','m_open','m_O','m_o','m_a','m_b','m_c']){const i=img('isla_'+n,'lay'+(n==='base'||n==='m_closed'?' on':''));placePose(i,C.base,k,W,h);bs.appendChild(i);L[n]=i;}
  }else{const i=img(C.base.src);placePose(i,C.base,k,W,h);bs.appendChild(i);}
  const P={};
  for(const [n,p] of Object.entries(C.poses)){const i=img(p.src,'pose');placePose(i,p,k,W,h);br.appendChild(i);P[n]=i;}
  const ex=document.createElement('div');ex.className='exprset';ex.style.cssText='position:absolute;inset:0';br.appendChild(ex);const X={};
  for(const e of C.busts){const i=new Image();i.src=EXPR_DIR+c+'_'+e+'.png';i.alt='';i.draggable=false;i.className='lay';placePose(i,C.base,k,W,h);ex.appendChild(i);X[e]=i;}
  const F={c,cx:x,el:f,L,P,mouth:'m_closed',pose:null,hold:opt.pose||null,expr:'neutral',flap:null};
  F.setMouth=m=>{if(!F.L.base)return;m=m||'m_closed';F.L[F.mouth].classList.remove('on');F.mouth=m;F.L[m].classList.add('on');};
  // A held pose (opt.pose, e.g. Isla painting) shows unless a face or a short pose (wave, point) replaces it.
  F.apply=()=>{const n=F.pose||(F.expr==='neutral'?F.hold:null);for(const [k2,i] of Object.entries(P))i.classList.toggle('on',k2===n);
    for(const [k2,i] of Object.entries(X))i.classList.toggle('on',k2===F.expr);bs.style.opacity=(n||F.expr!=='neutral')?0:1;ex.style.opacity=n?0:1;};
  F.setPose=n=>{F.pose=n;F.apply();};
  F.setExpr=e=>{if(!X[e])e='neutral';F.expr=e;F.apply();};
  stage.appendChild(f);figs[c]=F;
  F.setExpr(S.expr[c]||'neutral');
  return F;
}
function blinkLoop(){setTimeout(()=>{const F=figs.isla;if(F&&F.L.base&&!F.pose&&F.mouth!=='x'){F.L.eyes_closed.classList.add('on');setTimeout(()=>F.L.eyes_closed.classList.remove('on'),130);}blinkLoop();},2200+Math.random()*3000);}
const MOUTHS=['m_open','m_O','m_o','m_a','m_b','m_c'];
function talkStart(F){
  talkStop(F);let n=0;
  F.flap=setInterval(()=>{n++;F.setMouth(n%4===0?'m_closed':MOUTHS[Math.floor(Math.random()*MOUTHS.length)]);},110);
  F.talkAnim=F.el.querySelector('.mover').animate([{transform:'translateY(0) scale(1,1)'},{transform:'translateY(-1.2%) scale(1.01,.99)'},{transform:'translateY(0) scale(1,1)'}],{duration:340,iterations:Infinity,easing:'ease-in-out'});
}
function talkStop(F){if(!F)return;clearInterval(F.flap);F.flap=null;F.setMouth(null);if(F.talkAnim){F.talkAnim.cancel();F.talkAnim=null;}}
function wordsHtml(t){return t.split(/\s+/).map(w=>`<span class="w">${T(w)}</span>`).join(' ');}
function bubble(F,t,hl){const b=F.el.querySelector('.bubble');if(hl)b.innerHTML=wordsHtml(t);else b.textContent=t;b.classList.toggle('long',t.length>20);b.classList.remove('past');b.style.marginLeft='0px';const bw=b.offsetWidth;let sh=0;if(F.cx+bw/2>1590)sh=1590-(F.cx+bw/2);if(F.cx-bw/2<10)sh=10-(F.cx-bw/2);b.style.marginLeft=sh+'px';b.classList.add('on');clearTimeout(F.bt);return b;}
function hush(F,ms){const b=F.el.querySelector('.bubble');clearTimeout(F.bt);F.bt=setTimeout(()=>b.classList.remove('on'),ms||1800);}
function anim(el,kf,o){const a=el.animate(kf,o);return Promise.race([a.finished,wait(o.duration+80)]);}
function wiggle(F){return anim(F.el.querySelector('.mover'),[{transform:'rotate(0)'},{transform:'rotate(-4deg)'},{transform:'rotate(4deg)'},{transform:'rotate(-4deg)'},{transform:'rotate(3deg)'},{transform:'rotate(0)'}],{duration:1200,easing:'ease-in-out'});}
function hop(F){return anim(F.el.querySelector('.mover'),[{transform:'translateY(0)'},{transform:'translateY(-7%)'},{transform:'translateY(0)'},{transform:'translateY(-3%)'},{transform:'translateY(0)'}],{duration:700,easing:'ease-out'});}
function sparks(n){
  n=n||14;
  for(let i=0;i<n;i++){const e=document.createElement('div');e.className='spark';e.textContent='★';
    e.style.left=(500+Math.random()*600)+'px';e.style.top=(380+Math.random()*200)+'px';stage.appendChild(e);
    e.animate([{transform:'scale(0) rotate(0)',opacity:1},{transform:`translate(${(Math.random()-.5)*900}px,${-150-Math.random()*250}px) scale(1.4) rotate(${(Math.random()-.5)*300}deg)`,opacity:0}],{duration:1300+Math.random()*600,easing:'cubic-bezier(.2,.8,.4,1)'}).finished.then(()=>e.remove());}
}
// One-time animations: true the first time an id is seen on this screen.
const animSeen=new Set();function fresh(id){if(!id||animSeen.has(id))return false;animSeen.add(id);return true;}
const popped=new Map();let popSeen=new Set(); // objects that already did their pop-in on this slide
// An object on the stage. o: card, hl, dim, pop, lab, z, cls, col (paint colour), attr (extra attributes such as data-act).
function objHtml(k,x,y,w,o){
  o=o||{};const h=o.h||w;let pop=false;
  if(o.pop){const pos=x+','+y;popSeen.add(pos);const id=k+(o.col||'');if(popped.get(pos)!==id){popped.set(pos,id);pop=true;}}
  return `<div class="obj${o.card?' ocard':''}${o.hl?' hl':''}${o.dim?' dim':''}${pop?' pop':''}${o.cls?' '+o.cls:''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px${o.z?';z-index:'+o.z:''}"${o.attr?' '+o.attr:''}>${CSObj.svg(k,'',o.col)}${o.lab?`<div class="olab">${T(o.lab)}</div>`:''}</div>`;
}
function pill(t,x,y,w,o){o=o||{};return `<div class="card${o.hl?' hl':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${o.h||110}px;font-size:${o.fs||48}px">${T(t)}</div>`;}
function frame(html,x,y,o){o=o||{};return `<div class="frame${o.q?' q':''}${o.a?' a':''}${o.dim?' dim':''}" style="left:${x}px;top:${y}px${o.fs?';font-size:'+o.fs+'px':''}">${html}</div>`;}
const GAP='<span class="gap">&nbsp;</span>';
function swatch(col,x,y,w,h,o){o=o||{};return `<div class="sw${o.hl?' hl':''}${o.ok?' ok':''}${o.dim?' dim':''}${o.cls?' '+o.cls:''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${COL[col]}"${o.attr?' '+o.attr:''}>${o.lab?`<div class="swl">${T(col)}</div>`:''}</div>`;}
function spk(x,y,act){return `<div class="spk" style="left:${x}px;top:${y}px" data-act="${act}" title="Play">${SPK}</div>`;}
function turnHtml(x,y){return `<div class="turn" style="left:${x}px;top:${y}px"><span class="${S.turn==='me'?'on':''}">Teacher's turn</span><span class="${S.turn==='you'?'on':''}">Your turn</span></div>`;}

function howHtml(h){
  return `<div class="howdim"></div><div class="howcard"><h1>${h.icon?`<span>${h.icon}</span>`:''}${T(h.t)}</h1>${h.sub?`<div class="sub">${T(h.sub)}</div>`:''}
  <div class="howst" style="grid-template-columns:repeat(${h.steps.length},1fr)">${h.steps.map((x,i)=>`<div><b>${i+1}</b><em>${x[0]}</em>${T(x[1])}${x[2]?`<span>"${T(x[2])}"</span>`:''}</div>`).join('')}</div>
  ${h.foot?`<div class="foot">${T(h.foot)}</div>`:''}</div>`;
}
function renderStage(){
  const sl=SLIDES[S.slide],cast=S.cast[sl.n];
  const fkey=JSON.stringify([S.slide,cast,sl.n===STORY_SLIDE?S.panel:0]);
  const snap=Object.assign({},S);delete snap.expr;delete snap.active;delete snap.sound;
  const key=JSON.stringify([fkey,snap,activated]);
  const figsToo=fkey!==builtFKey;
  if(key!==builtKey){
    builtKey=key;
    if(figsToo){builtFKey=fkey;popped.clear();for(const c in figs){talkStop(figs[c]);delete figs[c];}
      stage.innerHTML=`<div class="top"><img src="${A}logo-white.png" alt="Cleverspeak"><div class="crumb">Book %%BOOK%% · Unit %%UNIT%% · ${T(LESSON.title)}</div></div><div class="floor"></div><div id="ov"></div>`;}
    const ov=stage.querySelector('#ov');ov.innerHTML='';popSeen=new Set();
    const add=h=>ov.insertAdjacentHTML('beforeend',h);
    const makeFig=figsToo?makeFig0:()=>{};
    const nm=S.name.trim();
    const n=sl.n;
    stage.querySelector('.top').style.display=n===0?'none':'';
    stage.querySelector('.floor').style.display=sl.floor===false?'none':'';
    if(n===0){
      add(`<div class="cover"><img src="${A}logo-white.png" alt="Cleverspeak, speak your future"><h1>${T(LESSON.title)}</h1><p>Book %%BOOK%% · Unit %%UNIT%% · Lesson ${LESSON.num}</p></div>`);
      cast.forEach((c,i)=>makeFig(c,260+i*360,40,330,{tag:false}));
    }else if(n===RECAP_SLIDE&&typeof recapStage==='function'){recapStage(add,makeFig,cast,nm);
    }else if(n===RECAP_SLIDE){
      add(`<div class="title" style="left:600px;text-align:left">Look what you can do!</div>`);
      makeFig(cast[0],300,150,520);
      RECAP.forEach((b,i)=>{const on=S.badges.includes(i);add(objHtml(b.k,620+i*310,240,250,{card:1,h:250,col:b.col,hl:on,dim:!on,pop:on}));if(on)add(`<div class="idea" style="left:${620+i*310}px;top:520px;width:250px;text-align:center;white-space:normal">${T(b.t)}</div>`);});
    }else if(n===LAST){
      add(`<div class="title">Great job${nm?', '+T(nm):''}!<small style="font:700 44px Fredoka,system-ui,sans-serif;color:var(--coral);margin-top:14px">See you next time!</small></div>`);
      cast.forEach((c,i)=>makeFig(c,260+i*360,150,400));
    }else renderSlide(n,add,makeFig,cast,nm,figsToo);
    for(const p of [...popped.keys()])if(!popSeen.has(p))popped.delete(p);
    // Instructions in English on the student screen (2026-12-17): one line in the top bar, and a "How to play" card
    {const cr=stage.querySelector('.crumb');if(cr){if(sl.line){cr.className='crumb inst';cr.innerHTML=`${sl.lineTag?`<i>${T(sl.lineTag)}</i>`:''}<span>${T(sl.line).replace(/&quot;([^&]+?)&quot;|"([^"]+?)"/g,(m,a,b)=>`<b>"${a||b}"</b>`)}</span>`;}else{cr.className='crumb';cr.textContent=`Book %%BOOK%% · Unit %%UNIT%% · ${LESSON.title}`;}}}
    if(S.how&&sl.how)add(howHtml(sl.how));
    if(S.yt&&window.CSSteps)add(CSSteps.turnHtml());
    if(!activated&&role==='student')add(`<div class="gate" id="gate"><div><span class="go">▶ Click to start</span><small id="gateConn">${teacherSeen||localLoop?'Teacher panel connected':'Waiting for the teacher panel…'}</small></div></div>`);
    if(typeof afterRender==='function')afterRender(n);
  }
  for(const c in figs){figs[c].el.classList.toggle('sel',sl.slots>1&&S.active===c);const e=S.expr[c]||'neutral';if(figs[c].expr!==e)figs[c].setExpr(e);}
}
function fitStage(){const w=document.getElementById('stageWrap');const host=w.parentElement;const k=Math.min(host.clientWidth/1600,host.clientHeight/900);w.style.transform=`scale(${k})`;w.style.margin=`${(host.clientHeight-900)/2}px ${(host.clientWidth-1600)/2}px`;w.style.position='absolute';w.style.left='0';w.style.top='0';}

async function stageEvent(e,playSound){
  const F=figs[e.c];
  if(e.t==='say'){
    // bubbles stay on screen so the teacher can read them; older ones fade (step by step, 2026-12-17)
    for(const c in figs){talkStop(figs[c]);const b=figs[c].el.querySelector('.bubble');if(c!==e.c&&b.classList.contains('on'))b.classList.add('past');}
    const txt=lineText(e.c,e.k);
    // Word highlight: in a speech bubble, or in the caption bar (#cap) for the narrator.
    let box=null;
    if(F&&!e.nb){box=bubble(F,txt,e.cap);talkStart(F);}
    else if(F){talkStart(F);}
    if(e.cap&&!F){box=stage.querySelector('#cap');if(box)box.innerHTML=wordsHtml(txt);}
    if(!e.cap)box=null;
    const ws=box?[...box.querySelectorAll('.w')]:[];let wi=-1,wt=null,byB=false;
    const mark=i=>{wi=i;ws.forEach((w,j)=>w.classList.toggle('on',j===i));};
    const hooks=ws.length?{start:ms=>{mark(0);clearInterval(wt);wt=setInterval(()=>{if(!byB&&wi<ws.length-1)mark(wi+1);},ms);},word:i=>{byB=true;clearInterval(wt);mark(Math.min(i,ws.length-1));}}:null;
    const posed=e.pose&&F&&F.P[e.pose]&&!F.pose;if(posed)F.setPose(e.pose);
    await speakLine(e.c,e.k,!playSound,hooks);
    clearInterval(wt);if(ws.length)mark(-1);
    if(F){talkStop(F);}
    if(posed)setTimeout(()=>{if(F.pose===e.pose)F.setPose(null);},1400);
    send({k:'done',line:e.k,c:e.c});
  }else if(e.t==='wave'){
    if(!F)return;
    if(F.expr!=='neutral')F.setExpr('neutral');
    if(e.pose&&F.P[e.pose]){F.setPose(e.pose);await anim(F.el.querySelector('.mover'),[{transform:'rotate(0)'},{transform:'rotate(-2.5deg)'},{transform:'rotate(2.5deg)'},{transform:'rotate(-2.5deg)'},{transform:'rotate(0)'}],{duration:1500,easing:'ease-in-out'});await wait(e.hold||300);F.setPose(null);}
    else await wiggle(F);
  }else if(e.t==='pose'){if(F)F.setPose(F.pose===e.pose?null:e.pose);}
  else if(e.t==='hop'){if(F)await hop(F);}
  else if(e.t==='wiggle'){if(F)await wiggle(F);}
  else if(e.t==='shake'){const el=stage.querySelector(e.sel);if(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');}}
  else if(e.t==='stop'){stopSpeech();for(const c in figs){talkStop(figs[c]);figs[c].el.querySelector('.bubble').classList.remove('on','past');}}
  else if(e.t==='celebrate'){sparks();for(const c in figs)hop(figs[c]);}
  else if(e.t==='reward'){if(window.CSRewards)CSRewards.play(e.k,stage);for(const c in figs)hop(figs[c]);}
}

/* ---- the child (or the teacher) can also click and drag on the student screen ---- */
let drg=null,noClick=false;
function studentInput(){
  stage.addEventListener('pointerdown',e=>{
    if(!activated||e.button>0)return;const el=e.target.closest('[data-drag]');if(!el)return;
    e.preventDefault();const k=stage.getBoundingClientRect().width/1600;
    drg={el,id:el.dataset.drag,x:e.clientX,y:e.clientY,k,moved:false};el.classList.add('dragging');
  });
  addEventListener('pointermove',e=>{if(!drg)return;const dx=(e.clientX-drg.x)/drg.k,dy=(e.clientY-drg.y)/drg.k;
    if(Math.abs(dx)+Math.abs(dy)>8)drg.moved=true;drg.el.style.transform=`translate(${dx}px,${dy}px) scale(1.05)`;});
  addEventListener('pointerup',e=>{if(!drg)return;const d=drg;drg=null;
    d.el.style.visibility='hidden';const under=document.elementFromPoint(e.clientX,e.clientY);d.el.style.visibility='';
    d.el.classList.remove('dragging');d.el.style.transform='';
    if(!d.moved)return;noClick=true;setTimeout(()=>{noClick=false;},60);
    const tg=under&&under.closest('[data-drop]');send({k:'act',a:{t:'drop',v:d.id,to:tg?tg.dataset.drop:null}});});
  stage.addEventListener('click',e=>{if(!activated||noClick)return;const el=e.target.closest('[data-act]');if(el)send({k:'act',a:{t:'click',v:el.dataset.act}});});
}

/* =================== TEACHER =================== */
let lastStudentSeen=0,studentReady=false,lessonStart=null,lessonAcc=0,slideStart=Date.now(),waitStart=null,lastLine=null,visited=new Set([0]),showAssess=false,doneStep={};
let assess={},notes='',penOn=false,words={},tally={},rating='';
const OTHER_IDS=['b2u1l4','b2u1l3','b2u1l2','b2u1l1','b1u3l4','b1u3l3','b1u3l2','b1u3l1','b1u2l4','b1u2l3','b1u2l2','b1u2l1','b1u1l4','b1u1l3','b1u1l2','b1u1l1'].filter(x=>x!==LESSON.id);
try{const d=JSON.parse(localStorage.getItem('cleverspeak-'+LESSON.id+'-teacher')||'{}');
  if(d.name)S.name=d.name;else{for(const id of OTHER_IDS){const d1=JSON.parse(localStorage.getItem('cleverspeak-'+id+'-teacher')||'{}');if(d1.name){S.name=d1.name;break;}}} /* carry the name over from earlier lessons */
  assess=d.assess||{};notes=d.notes||'';words=d.words||{};tally=d.tally||{};rating=d.rating||'';}catch(e){}
function saveT(){try{localStorage.setItem('cleverspeak-'+LESSON.id+'-teacher',JSON.stringify({name:S.name,assess,notes,words,tally,rating}));}catch(e){}}
let tv=document.getElementById('teacherView'),TD=document,TW=window,pipWin=null,localLoop=false;
function pushState(){send({k:'state',s:S});}
function fire(e){e.eid=uid();send({k:'ev',e});if(e.t==='say'){lastLine={c:e.c,k:e.k,o:{nb:e.nb,cap:e.cap}};waitStart=null;}}
function teacherLocal(e){
  if(S.sound==='teacher'&&e.t==='say'){speakLine(e.c,e.k).then(()=>{if(LINES[e.k].q||LINES[e.k].r)waitStart=Date.now();});}
  if(e.t==='stop')stopSpeech();
}
function say(c,k,o){const e=Object.assign({t:'say',c,k},o||{});fire(e);teacherLocal(e);}
function stageCast(){return S.cast[SLIDES[S.slide].n];}
function setActive(c){
  const n=SLIDES[S.slide].n,cast=S.cast[n];
  if(cast.length===1)S.cast[n]=[c];
  else if(!cast.includes(c)){const i=cast.indexOf(S.active);cast[i<0?0:i]=c;}
  S.active=c;pushState();drawTeacher();
}
function fmt(ms){const s=Math.max(0,Math.floor(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
const nm=c=>CH[c].name;
function wave(c){fire({t:'wave',c,pose:CH[c].poses.wave?'wave':null,hold:900});}
function setExprFor(c,e){if(CH[c]&&CH[c].busts&&S.expr[c]!==e){S.expr[c]=e;pushState();}}
function set(o){Object.assign(S,o);pushState();}
const tog=(a,k)=>a.includes(k)?a.filter(x=>x!==k):a.concat([k]);
// A character says a line. The face follows the line (LINES[k].f), so it always matches the feeling.
function sayLine(c,k,o){
  try{(window.__said=window.__said||[]).push([S.slide,c,k]);}catch(e){}
  if(c==='narr'){say(c,k,o);return;}
  setExprFor(c,LINES[k].f||'neutral');
  if(LINES[k].f==='excited')fire({t:'hop',c});
  say(c,k,o);
}
// A word or story line in the narrator's voice (no speech bubble, no character).
function word(k){say('narr',k,{nb:1});}
async function seqLines(c,keys){const t=++seqTok;for(const k of keys){if(t!==seqTok)return;sayLine(c,k);await waitDone(c,k);await wait(250);}}
let STEPS=[];
function tallyHtml(){
  const t=tally[S.slide]||{i:0,p:0,m:0};
  return `<div class="tally"><span class="lbl">Child said it</span><button class="ti" data-tally="i" title="Without a model or prompt">Independent<b>${t.i}</b></button><button class="tp" data-tally="p" title="After a question, cue, first sound or choice">Prompted<b>${t.p}</b></button><button class="tm" data-tally="m" title="Repeated right after a model">Modeled<b>${t.m}</b></button><button class="btn" data-tally="undo" title="Undo the last tap" style="min-height:40px">↶</button></div>`;
}
let tallyLog=[];
function stepsAll(n){
  const cast=stageCast(),c=cast[0],N=nm(c);
  if(n===0)return[{l:'Everyone waves',f:()=>{ORDER.forEach((x,i)=>setTimeout(()=>wave(x),i*250));}},{l:`Isla says "Hello!" (sound check)`,f:()=>{wave('isla');sayLine('isla','hello');}}];
  if(n===RECAP_SLIDE)return[
    {l:'Light up each thing they did, as you say it',btns:RECAP.map((b,i)=>({t:b.t,on:S.badges.includes(i),f:()=>set({badges:tog(S.badges,i)})}))},
    {l:'Light up all + stars',f:()=>{set({badges:RECAP.map((b,i)=>i)});fire({t:'celebrate'});setExprFor(c,'happy');}},
    {l:`${N}: "Look what you can do!"`,f:()=>sayLine(c,'lookwhat')},
    ...RECAP_STEPS(c,N)];
  if(n===LAST)return[
    {l:'★ Celebrate: stars and everyone waves',f:()=>{fire({t:'celebrate'});ORDER.forEach((x,i)=>setTimeout(()=>wave(x),300+i*250));}},
    {l:`${N}: "See you next time!"`,f:()=>{wave(c);sayLine(c,'seeyou');}},
    {l:'Each friend says "Goodbye!" in turn',f:()=>byes(),m:'Student waves back'}];
  const st=stepsFor(n,c,N),sl=SLIDES[S.slide];
  if(sl&&sl.how)return [{l:S.how?'You read "How to play" with the child':'Show "How to play" again',f:()=>set({how:!S.how}),m:S.how?'The card is on the student screen. Read it together, then press Space to start.':'',hw:1}].concat(st);
  return st;
}
// Toolbox panel (2026-12-18, Marc picked idea 1): a lesson that defines toolbox(n) gets a guide of what the teacher CAN do
// (ask, play, praise, if stuck) plus rewards, instead of the step-by-step box. Other lessons are unchanged.
let TB=null;
function tbHtml(sl){
  const G={ask:['You can ask','#1E9BA8'],play:['You can play','#EF8A68'],game:['Game','#F39C12'],praise:['You can praise','#29965C'],stuck:["If they're stuck, you can",'#E0A800']};
  const grp=(g,gi)=>{const [t,col]=G[g.g]||[g.g,'#5b6785'];if(g.list)return `<div class="tbg"><p class="tbt">${T(g.t||t)}</p><ul style="margin:0;padding-left:22px;font:600 18px/1.4 Fredoka,system-ui,sans-serif;color:#16223F">${g.items.map(it=>`<li style="margin:0 0 6px">${it.h||T(it.t)}</li>`).join('')}</ul></div>`;return `<div class="tbg"><p class="tbt">${T(g.t||t)}</p><div class="tbc">${g.items.map((it,ii)=>it.f?`<button class="tbb ${g.g}${it.on?' on':''}" style="--c:${col}" data-tb="${gi}:${ii}">${T(it.t)}</button>`:`<span class="tbb ${g.g} tip" style="--c:${col}">${T(it.t)}</span>`).join('')}</div></div>`;};
  return `<div class="tbx">${sl.goal?`<div class="tbgoal"><span>Goal of this slide</span><b>${T(sl.goal)}</b></div>`:''}
    ${TB.map(grp).join('')}
    ${window.CSRewards?`<div class="tbg"><p class="tbt">Rewards, when they did well</p><div class="tbc tbrw">${CSRewards.KINDS.map(([k,e,t])=>`<button class="tbb rw" data-rw="${k}"><i>${e}</i>${T(t)}</button>`).join('')}</div></div>`:''}
  </div>`;
}
function drawTeacher(){
  const sl=SLIDES[S.slide],cast=stageCast();
  if(!cast.includes(S.active))S.active=cast[0];
  const C=CH[S.active],n=sl.n;
  STEPS=stepsAll(n);
  TB=typeof toolbox==='function'?toolbox(n):null;
  const opts=sel=>ORDER.map(c=>`<option value="${c}"${c===sel?' selected':''}>${CH[c].name}</option>`).join('');
  let who='';
  if(sl.slots===2)who=`<div class="row"><span class="lbl" style="margin:0">Characters</span><select data-slot="0" aria-label="First character">${opts(cast[0])}</select><select data-slot="1" aria-label="Second character">${opts(cast[1])}</select></div>`;
  else if(sl.slots===1)who=`<div class="row"><span class="lbl" style="margin:0">Character</span><select data-one aria-label="Character">${opts(cast[0])}</select></div>`;
  const c0=cast[0];
  const stepOne=(s,i)=>s.btns?`<div class="step" style="cursor:default"><i>${i+1}</i>${T(s.l)}</div><div class="row" style="padding-left:46px">${s.btns.map((b,j)=>`<button class="btn${b.on?' on':''}${b.q?' q':''}${b.hot?' hot':''}" data-bt="${i}:${j}"${b.style?` style="${b.style}"`:''}>${T(b.t)}</button>`).join('')}</div>`
     :s.note!==undefined?`<div class="step" style="cursor:default"><i>${i+1}</i>${T(s.l)}</div><p class="note" style="padding-left:46px;font:600 18px/1.35 Fredoka,system-ui,sans-serif;color:var(--navy)">${T(s.note)}</p>`
     :s.row?`<div class="step" style="cursor:default"><i>${i+1}</i>${T(s.l)}</div><div class="row" style="padding-left:46px">${s.row.map(k=>`<button class="btn${LINES[k].q?' q':''}" data-rsay="${k}" data-rc="${s.c||c0}">${T(lineText(s.c&&s.c!=='narr'?s.c:c0,k))}</button>`).join('')}</div>`
     :`<button class="step${s.q?' q':''}${s.on?' on':''}" data-step="${i}"><i>${i+1}</i>${T(s.l)}${s.m?`<small>${T(s.m)}</small>`:''}</button>`;
  const stepHtml=STEPS.map(stepOne).join('');
  const assessHtml=`<div class="card2" id="assess">
      <div class="shead"><h1 style="font-size:22px">Assessment${S.name.trim()?': '+T(S.name.trim()):''}</h1></div>
      <table><thead><tr><th>Skill</th><th class="c">Indep&shy;endent</th><th class="c">Prompted</th><th class="c">Modeled</th><th class="c">Not yet</th></tr></thead><tbody>
      ${SKILLS.map((s,i)=>`<tr><td>${T(s)}</td>${['Independent','Prompted','Modeled','Not yet'].map(v=>`<td class="c"><input type="radio" name="sk${i}" value="${v}"${assess[i]===v?' checked':''} aria-label="${T(s)}: ${v}"></td>`).join('')}</tr>`).join('')}
      </tbody></table>
      <p class="lbl">Said without a model</p>
      <div class="words">${WORD_LIST.map(k=>`<label><input type="checkbox" data-word="${k}"${words[k]?' checked':''}> ${T(k)}</label>`).join('')}</div>
      <div class="row"><span class="lbl" style="margin:0">Overall</span><select id="tRating" aria-label="Overall rating"><option value="">Choose 1 to 4</option>${['1 Beginning','2 Developing','3 Competent','4 Independent'].map(v=>`<option${rating===v?' selected':''}>${v}</option>`).join('')}</select></div>
      <textarea id="tNotes" placeholder="Notes">${T(notes)}</textarea>
      <div class="row"><button class="btn hot" id="tCopy">Copy summary</button><button class="btn" id="tClear">Clear for next student</button><span class="note" id="tCopyMsg"></span></div>
    </div>`;
  const html=`
  <div class="tstick">
  <div class="tbar">
    <img src="${A}logo-white.png" alt="Cleverspeak">
    <span class="sp"></span>
    <input id="tName" value="${T(S.name)}" placeholder="Student name" aria-label="Student name" autocomplete="off">
    <button class="tb${penOn?' on':''}" id="tPen" title="Draw or type on the student screen (P)">✎ Pen</button>${penOn?'<button class="tb" id="tPenClear">Clear</button>':''}${window.CSTrans?CSTrans.button():''}
    <button class="tb${showAssess?' on':''}" id="tAssess">Assessment</button>${window.CSGrammar?CSGrammar.button(S.slide):''}
    <div class="conn" id="tConn"><i></i><span>Waiting</span></div>
  </div>
  <div class="dots">${SLIDES.map((s,i)=>`<button class="${i===S.slide?'on':visited.has(i)?'done':''}" data-slide="${i}" title="${T(s.title)}">${i===LAST?'★':i===0?'▶':s.n}</button>`).join('')}</div>
  <div class="snav"><button class="prev" data-nav="-1"${S.slide===0?' disabled':''} aria-label="Back">←</button><span>${n>0&&n<LAST?n+'. ':''}${T(sl.title)}</span>${S.slide<LAST?`<button class="next" data-nav="1">Next: ${T(SLIDES[S.slide+1].title)} →</button>`:''}</div>
  <div id="trAnchor">${window.CSTrans?CSTrans.panel():''}</div>
  </div>
  ${window.CSGrammar?CSGrammar.panel(S.slide):''}
  <div class="tmain"${window.CSGrammar&&CSGrammar.isOpen(S.slide)?' style="display:none"':''}>
    ${showAssess&&n<RECAP_SLIDE?assessHtml:''}
    ${TB?tbHtml(sl):CSSteps.render({steps:STEPS,slide:S.slide,stepHtml:i=>stepOne(STEPS[i],i),thumb:c=>A+CH[c].thumb+'.png',
      read:S.sound==='off'&&lastLine?{who:CH[lastLine.c]&&lastLine.c!=='narr'?nm(lastLine.c):null,text:lineText(lastLine.c,lastLine.k)}:null,
      expect:sl.does,waitExtra:n>0&&n<LAST?tallyHtml():'',goal:sl.goal||'',isLast:S.slide===LAST,nextTitle:S.slide<LAST?SLIDES[S.slide+1].title:'',
      start:S.slide===0?{title:LESSON.title,meta:`Book %%BOOK%% · Unit %%UNIT%% · Lesson ${LESSON.num} · 25 minutes · ${SLIDES.length} slides`,says:WORD_LIST.slice(0,12)}:null})}
    ${n>=RECAP_SLIDE?assessHtml:''}
    ${TB?'':sl.br?`<details${openMore.br?' open':''} data-more="br"><summary>If the child…</summary><div class="brs">${sl.br.map(b=>`<div class="br"><b>${T(b[0])}</b><span>${T(b[1].replace(/\[name\]/g,S.name.trim()||'name'))}</span></div>`).join('')}</div></details>`:''}
    ${TB?'':`<details${openMore.all?' open':''} data-more="all"><summary>All steps on this slide, and what to say</summary>
      ${sl.stage?`<p class="stg">${T(sl.stage)}</p>`:''}
      <dl class="cue"><dt>You say</dt><dd>${T(sl.say)}</dd><dt>Student</dt><dd class="st">${T(sl.does)}</dd>${sl.goal?`<dt>Goal</dt><dd style="font-size:18px">${T(sl.goal)}</dd>`:''}</dl>
      ${who}
      <div class="steps">${stepHtml}</div>
      ${n>0&&n<LAST?tallyHtml():''}
      <p class="lbl">Tips${sl.stretch?' and stretch':''}</p><ul>${sl.tips.map(t=>`<li>${T(t)}</li>`).join('')}${sl.stretch?`<li><b>Stretch (never required):</b> ${T(sl.stretch)}</li>`:''}</ul>
    </details>`}
    ${TB?'':`<details${openMore.guide?' open':''} data-more="guide"><summary>Child says → you respond</summary><div class="brs">${GUIDE.map(b=>`<div class="br"><b>${T(b[0])}</b><span>${T(b[1])}</span></div>`).join('')}</div><p class="note" style="margin-top:8px">Options, not a script. Listen, react to the meaning, then model, offer a choice or move on.</p></details>`}
    <details${openMore.ctl?' open':''} data-more="ctl"><summary>More controls: any line, faces, character voices</summary>
      <div class="chars">${ORDER.map(c=>`<button class="${c===S.active?'on':''} ${cast.includes(c)?'onstage':''}" data-char="${c}"><img src="${A}${CH[c].thumb}.png" alt="">${CH[c].name}</button>`).join('')}</div>
      <p class="lbl">${C.name} says</p>
      <div class="row">${LINE_ORDER.filter(k=>!LINES[k].who||LINES[k].who!=='narr').map(k=>`<button class="btn${LINES[k].q?' q':''}" data-say="${k}">${T(lineText(S.active,k))}</button>`).join('')}</div>
      <p class="lbl">Face</p>
      <div class="row">${['neutral',...C.busts].map(x=>`<button class="btn${S.expr[S.active]===x?' on':''}" data-expr="${x}">${EXPR_LABEL[x]||cap(x)}</button>`).join('')}</div>
      <p class="lbl">Actions</p>
      <div class="row">
        <button class="btn" data-wave>${C.poses.wave?'Wave':'Wiggle (no wave art yet)'}</button>
        ${Object.entries(C.poses).filter(([k])=>k!=='wave').map(([k,p])=>`<button class="btn" data-pose="${k}">${p.label}</button>`).join('')}
        <button class="btn" data-hop>Hop</button>
        <button class="btn hot" data-celebrate>★ Stars</button>
      </div>
      <p class="lbl">Character voices</p>
      <select id="tSound"><option value="off"${S.sound==='off'?' selected':''}>Off: I read the lines</option><option value="student"${S.sound==='student'?' selected':''}>On: computer voices on the student screen</option><option value="teacher"${S.sound==='teacher'?' selected':''}>On: computer voices on this panel</option></select>
    </details>
    <div class="row"><button class="btn" data-replay${lastLine?'':' disabled'}>↻ Replay${lastLine?' "'+T(lineText(lastLine.c,lastLine.k))+'"':''}</button><button class="btn stop" data-stop>■ Stop sound</button></div>
    <p class="note">Keys: Space = big button, → next slide, ← back, Esc stops sound, P pen. Nothing is locked: skip or go back any time.</p>
  </div>`;
  const y=TW.scrollY;if(window.CSTrans)CSTrans.keepFocus(TD,()=>{tv.innerHTML=html;});else tv.innerHTML=html;
  if(window.CSSteps&&CSSteps.compact)CSSteps.compact(TD,TW,LESSON.id);TW.scrollTo(0,y);
  tick();
}
const openMore={tips:false,ctl:false,guide:false,br:false,all:false};
function tick(){
  const now=Date.now();const el=q=>TD.getElementById(q);
  const sl=SLIDES[S.slide],st=now-slideStart;
  if(!lessonStart&&!lessonAcc&&S.slide>0)lessonStart=now;
  if(el('tClock')){el('tClock').textContent=sl.min?fmt(st)+' / '+sl.min+':00':fmt(st);el('tClock').classList.toggle('over',!!sl.min&&st>sl.min*60000);}
  if(el('tLesson'))el('tLesson').textContent='this slide · lesson '+fmt(lessonAcc+(lessonStart?now-lessonStart:0));
  if(el('tConn')){const ok=now-lastStudentSeen<5000;const c=el('tConn');c.className='conn'+(ok?(studentReady?' ok':''):' bad');
    c.querySelector('span').textContent=ok?(studentReady?'Student screen ready':'Click the student screen once'):'No student screen';}
  if(el('tWait')){el('tWait').hidden=!waitStart;if(waitStart)el('tWaitT').textContent=fmt(now-waitStart);}
}
const SXAPI={steps:()=>STEPS,runStep:i=>{const s=STEPS[i];if(s&&s.f){doneStep[S.slide+':'+i]=1;s.f();}},redraw:()=>drawTeacher(),
  setTurn:on=>{if(!!S.yt!==on){S.yt=on;pushState();}},nextSlide:()=>goSlide(S.slide+1),prevSlide:()=>goSlide(S.slide-1),isLast:()=>S.slide===LAST,
  assess:()=>{const a=TD.getElementById('assess');if(a)a.scrollIntoView({behavior:'smooth'});},
  btnQ:b=>{const [i,j]=b.dataset.bt.split(':').map(Number);const s=STEPS[i];return !!(s&&s.btns&&s.btns[j]&&s.btns[j].q);}};
function teacherClick(ev){
  const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.tb&&TB){const [gi,ii]=d.tb.split(':').map(Number);const it=TB[gi]&&TB[gi].items[ii];if(it&&it.f){it.f();drawTeacher();}return;}
  if(d.rw){fire({t:'reward',k:d.rw});return;}
  if(window.CSSteps&&CSSteps.click(b,SXAPI))return;
  if(d.step!==undefined){const s=STEPS[+d.step];if(s&&s.f){doneStep[S.slide+':'+d.step]=1;s.f();drawTeacher();}return;}
  if(d.slide!==undefined){goSlide(+d.slide);return;}
  if(d.nav){goSlide(S.slide+ +d.nav);return;}
  if(d.char){setActive(d.char);return;}
  if(d.expr){S.expr[S.active]=d.expr;pushState();drawTeacher();return;}
  if(d.say){sayLine(S.active,d.say);drawTeacher();return;}
  if(d.rsay){const c=d.rc==='narr'?'narr':stageCast()[0];if(c==='narr')word(d.rsay);else sayLine(d.rc&&CH[d.rc]?d.rc:c,d.rsay);drawTeacher();return;}
  if(d.bt){const [i,j]=d.bt.split(':').map(Number);const s=STEPS[i];if(s&&s.btns&&s.btns[j]){s.btns[j].f();drawTeacher();}return;}
  if(d.tally){if(d.tally==='undo'){const l=tallyLog.pop();if(l&&tally[l.s]&&tally[l.s][l.k]>0)tally[l.s][l.k]--;}
    else{const t=tally[S.slide]||(tally[S.slide]={i:0,p:0,m:0});t[d.tally]++;tallyLog.push({s:S.slide,k:d.tally});}saveT();drawTeacher();return;}
  if(d.wave!==undefined){if(S.expr[S.active]!=='neutral'){S.expr[S.active]='neutral';pushState();}wave(S.active);drawTeacher();return;}
  if(d.pose){fire({t:'pose',c:S.active,pose:d.pose});return;}
  if(d.hop!==undefined){fire({t:'hop',c:S.active});return;}
  if(d.replay!==undefined&&lastLine){say(lastLine.c,lastLine.k,lastLine.o);return;}
  if(d.stop!==undefined){stopSpeechAll();waitStart=null;tick();return;}
  if(d.celebrate!==undefined){fire({t:'celebrate'});return;}
  if(b.id==='tClockBtn'){if(lessonStart){lessonAcc+=Date.now()-lessonStart;lessonStart=null;}else lessonStart=Date.now();b.textContent=lessonStart?'Pause':'Start';return;}
  if(b.id==='tAssess'){showAssess=!showAssess;drawTeacher();if(showAssess)TW.scrollTo(0,0);return;}
  if(b.id==='tAssess2'){const a=TD.getElementById('assess');if(a)a.scrollIntoView({behavior:'smooth'});return;}
  if(b.id==='tPen'){send({k:'pen',cmd:'toggle'});return;}
  if(b.id==='tPenClear'){send({k:'pen',cmd:'clear'});return;}
  if(b.id==='tCopy'){copySummary();return;}
  if(b.id==='tClear'){assess={};notes='';words={};tally={};rating='';tallyLog=[];S.name='';saveT();pushState();drawTeacher();return;}
}
let seqTok=0;
async function byes(){const t=++seqTok;for(const x of ORDER){if(t!==seqTok)return;S.active=x;wave(x);sayLine(x,'bye');await waitDone(x,'bye');await wait(350);}}
const doneWaiters=[];
function waitDone(c,k){return new Promise(r=>{const w={c,k,r};doneWaiters.push(w);setTimeout(()=>{const i=doneWaiters.indexOf(w);if(i>=0){doneWaiters.splice(i,1);r();}},8000);});}
function gotDone(m){for(let i=doneWaiters.length-1;i>=0;i--){const w=doneWaiters[i];if(w.c===m.c&&w.k===m.line){doneWaiters.splice(i,1);w.r();}}
  if(LINES[m.line]&&(LINES[m.line].q||LINES[m.line].r)&&lastLine&&lastLine.k===m.line&&!doneWaiters.length)waitStart=Date.now();
  if(typeof onDone==='function')onDone(m);}
function goSlide(i){
  if(i<0||i>LAST)return;stopSpeechAll();seqTok++;S.slide=i;visited.add(i);slideStart=Date.now();
  const cast=stageCast();S.active=cast[0];const keep={slide:S.slide,name:S.name,cast:S.cast,sound:S.sound,active:S.active};Object.assign(S,defaultState(),keep);if(typeof bbInit==='function')bbInit(SLIDES[i].n);S.how=!!SLIDES[i].how;lastLine=null;waitStart=null;
  pushState();drawTeacher();TW.scrollTo(0,0);
}
function stopSpeechAll(){const e={t:'stop'};fire(e);teacherLocal(e);}
function copySummary(){
  const lines=[`Cleverspeak · Book %%BOOK%% Unit %%UNIT%% Lesson ${LESSON.num} "${LESSON.title}"`,`Student: ${S.name||'(not entered)'}`,`Date: ${new Date().toLocaleDateString()}`,''];
  SKILLS.forEach((s,i)=>lines.push(`${s}: ${assess[i]||'not recorded'}`));
  lines.push('',`Said without a model: ${WORD_LIST.filter(k=>words[k]).join(', ')||'none recorded'}`);
  if(rating)lines.push(`Overall: ${rating}`);
  const tl=SLIDES.filter((s,i)=>tally[i]&&(tally[i].i+tally[i].p+tally[i].m)).map(s=>{const t=tally[SLIDES.indexOf(s)];return `  ${s.n}. ${s.title}: independent ${t.i}, prompted ${t.p}, modeled ${t.m}`;});
  if(tl.length)lines.push('','Spoken answers per slide:',...tl);
  if(notes.trim())lines.push('','Notes: '+notes.trim());
  const txt=lines.join('\n');const msg=TD.getElementById('tCopyMsg');
  try{navigator.clipboard.writeText(txt).then(()=>msg.textContent='Copied.',()=>{msg.textContent='Copy was blocked here.';});}catch(e){msg.textContent='Copy was blocked here.';}
}
function bindTeacher(host){
  if(window.CSTrans)CSTrans.bind(host,send,()=>TW);
  if(window.CSGrammar)CSGrammar.bind(host);
  host.addEventListener('click',teacherClick);
  host.addEventListener('toggle',e=>{const d=e.target;if(d.dataset&&d.dataset.more)openMore[d.dataset.more]=d.open;},true);
  host.addEventListener('input',e=>{
    const t=e.target;
    if(t.id==='tName'){S.name=t.value;saveT();clearTimeout(t._d);t._d=setTimeout(pushState,250);}
    if(t.id==='tNotes'){notes=t.value;saveT();}
  });
  host.addEventListener('change',e=>{
    const t=e.target;
    if(t.type==='radio'){assess[+t.name.slice(2)]=t.value;saveT();}
    if(t.dataset.word){words[t.dataset.word]=t.checked;saveT();}
    if(t.id==='tRating'){rating=t.value;saveT();}
    if(t.dataset.one!==undefined){setActive(t.value);}
    if(t.dataset.slot!==undefined){const n=SLIDES[S.slide].n,c=S.cast[n].slice();const i=+t.dataset.slot;if(t.value===c[1-i])c[1-i]=c[i];c[i]=t.value;S.cast[n]=c;S.active=t.value;pushState();drawTeacher();}
    if(t.id==='tSound'){S.sound=t.value;stopSpeech();pushState();drawTeacher();}
  });
  TW.addEventListener('keydown',e=>{if(e.target.matches('input,textarea,select'))return;
    if((e.key===' '||e.code==='Space')&&TB){e.preventDefault();return;}
    if((e.key===' '||e.code==='Space')&&window.CSSteps){e.preventDefault();CSSteps.primary(SXAPI);return;}
    if(e.key==='ArrowRight'||e.key==='PageDown')goSlide(S.slide+1);
    if(e.key==='ArrowLeft'||e.key==='PageUp')goSlide(S.slide-1);
    if((e.key==='p'||e.key==='P')&&!e.ctrlKey&&!e.metaKey&&!e.altKey)send({k:'pen',cmd:'toggle'});
    if(e.key==='Escape')stopSpeechAll();});
}

/* =================== ROLES =================== */
let teacherSeen=false;
function show(id){for(const s of ['pick','studentView','teacherView'])document.getElementById(s).hidden=s!==id;}
function startStudent(){
  role='student';show('studentView');setTimeout(syncReopen,0);
  const ro=new ResizeObserver(fitStage);ro.observe(document.getElementById('studentView'));fitStage();
  renderStage();blinkLoop();studentInput();
  if(window.CSPen){CSPen.attach(document.getElementById('stageWrap'),1600,900);CSPen.page(S.slide);CSPen.onChange=on=>send({k:'penstate',on});}
  if(window.CSTrans)CSTrans.attachStudent(document.getElementById('stageWrap'));
  const ping=()=>send({k:'here',ready:activated});
  stage.addEventListener('click',()=>{if(!activated){activated=true;noClick=true;setTimeout(()=>{noClick=false;},60);try{if(synth){const u=new SpeechSynthesisUtterance(' ');u.volume=0;synth.speak(u);}}catch(e){}renderStage();ping();}},true);
  handlers.push(m=>{
    if(m.from==='teacher'&&!teacherSeen){teacherSeen=true;syncReopen();const g=document.getElementById('gateConn');if(g)g.textContent='Teacher panel connected';}
    if(m.k==='state'){const changedSlide=m.s.slide!==S.slide;S=m.s;if(changedSlide){stopSpeech();if(window.CSTrans)CSTrans.page();}renderStage();if(window.CSPen)CSPen.page(S.slide);}
    if(m.k==='pen'&&window.CSPen)CSPen.command(m.cmd);
    if(m.k==='trans'&&window.CSTrans)CSTrans.receive(m);
    if(m.k==='ev'){stageEvent(m.e,S.sound!=='teacher');}
    if(m.k==='who')ping();
  });
  send({k:'hello'});ping();setInterval(ping,2000);
}
function startTeacher(){
  role='teacher';show('teacherView');document.title="Teacher panel · "+LESSON.title;bindTeacher(tv);teacherOn=true;startTeacherCore();
}
function route(){
  const h=(location.hash||'').slice(1);
  if(role)return;
  if(h==='student'){startStudent();syncReopen();}else if(h==='teacher')startTeacher();else show('pick');
}
let canPiP=false;try{canPiP=window.top===window.self&&'documentPictureInPicture' in window;}catch(e){}
async function openPiP(){
  try{
    const w=await documentPictureInPicture.requestWindow({width:440,height:720});
    pipWin=w;
    const base=w.document.createElement('base');base.href=location.href;w.document.head.appendChild(base);
    for(const n of document.querySelectorAll('style,link[rel=stylesheet]'))w.document.head.appendChild(n.cloneNode(true));
    w.document.title="Teacher panel · "+LESSON.title;
    const host=w.document.createElement('section');host.id='teacherView';w.document.body.appendChild(host);
    w.document.body.style.background='#eef2f9';
    tv=host;TD=w.document;TW=w;
    if(!teacherOn){teacherOn=true;bindTeacher(tv);startTeacherCore();}else{bindTeacher(tv);drawTeacher();}
    w.addEventListener('pagehide',()=>{pipWin=null;tv=document.getElementById('teacherView');TD=document;TW=window;syncReopen();});
    syncReopen();
    return true;
  }catch(e){return false;}
}
let teacherOn=false;
function startTeacherCore(){
  drawTeacher();
  handlers.push(m=>{
    if(m.k==='hello'){pushState();}
    if(m.k==='here'){const was=lastStudentSeen;lastStudentSeen=Date.now();studentReady=m.ready;if(!was)pushState();}
    if(m.k==='done'){gotDone(m);}
    if(m.k==='act'){onAct(m.a);drawTeacher();}
    if(m.k==='penstate'){penOn=!!m.on;drawTeacher();}
  });
  send({k:'who'});pushState();setInterval(tick,500);
}
try{if(window.top===window.self)document.getElementById('tabLink').href=location.href.split('#')[0]+'#teacher';}catch(e){}
if(canPiP){const f=document.getElementById('pipBtn');if(f)f.hidden=false;const l=document.getElementById('tabLink');if(l)l.querySelector('b').textContent='Or: teacher panel in a new tab ↗';}
document.getElementById('pick').addEventListener('click',async e=>{
  const b=e.target.closest('button[data-role]');if(!b)return;
  if(b.dataset.role==='pip'){localLoop=true;const ok=await openPiP();if(!ok){localLoop=false;return;}startStudent();syncReopen();return;}
  try{location.hash='student';}catch(_){}if(!role)startStudent();});
// Teacher presses T (or the small corner button) on the student screen to bring a closed floating panel back.
// Lesson state lives in this window, so nothing is lost when the panel closes.
function syncReopen(){const b=document.getElementById('reopen');if(b)b.hidden=!(canPiP&&role==='student'&&!pipWin&&(localLoop||!teacherSeen));}
async function reopenPanel(){if(!canPiP||pipWin||role!=='student'||!(localLoop||!teacherSeen))return;
  const was=localLoop;localLoop=true;const ok=await openPiP();if(!ok)localLoop=was;syncReopen();}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.target.isContentEditable||(e.target.matches&&e.target.matches('input,textarea,select')))return;
  if(e.key==='t'||e.key==='T')reopenPanel();
  if((e.key===' '||e.code==='Space')&&localLoop&&teacherOn&&role==='student'&&window.CSSteps){e.preventDefault();CSSteps.primary(SXAPI);}});
document.getElementById('reopen').addEventListener('click',e=>{e.stopPropagation();reopenPanel();});
addEventListener('hashchange',route);
route();
