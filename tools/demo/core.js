/* =================== DEMO CLASS CORE (level check) ===================
   Shared by the three kids' demo classes (tools/demo/demo-*.js). A demo file describes itself in DM:
   DM = {id,title,sub,slides:[{title,type,line,step,note}],steps:{key:{name,book,from,ticks}},order:[keys],pass:{book,from},game:{...},draw:{n:fn}}
   Level check (Marc, 2026-12-23): the teacher ticks only what the child says WITHOUT help. 2 or 3 ticks = ready for the next step.
   The book is the first step that has fewer than 2 ticks. The result is sent to the Cleverspeak app when the app opened this page. */
const F0='Fredoka,system-ui,sans-serif';
const _M=b2xMake({id:DM.id,title:DM.title,num:1,goal:'',frames:[],words:[],s1:{line:'',draw(){}},dia:{line:'',panels:[]},prac:{line:'',items:[],pills:['']},
  game:{name:'g',line:'',ask:'?',rounds:[{say:'a'}]},talk:{line:'',items:[],strip:[]},recap:{ask:'?',items:[],pills:[],badges:[]},skills:[],notes:{}});
const {LESSON,LINES,LINE_ORDER,STORY_SLIDE,FACE0,SKILLS,WORD_LIST,GUIDE,RECAP,RECAP_STEPS,BB_TYPE,BB_INIT,G}=_M,SHARED_FROM={};
const SLIDES=DM.slides.map((s,i)=>Object.assign({n:i,min:0,slots:0,say:'',does:'',tips:[]},s));
const CAST={};SLIDES.forEach((s,i)=>CAST[i]=[ORDER[0]]); // the player needs one speaker; the slides draw their own characters
const STATE0=()=>({active:ORDER[0],expr:{},cap:null,hint:0,said:0,open:[],lit:null,last:{},cur:null,sel:[]});

/* ---------- drawing helpers ---------- */
const im=(src,x,y,h,o)=>`<img src="${src}" alt="" style="position:absolute;left:${x}px;top:${y}px;height:${h}px;z-index:${(o&&o.z)||3}${o&&o.flip?';transform:scaleX(-1)':''}">`;
const bub=(t,x,y,o)=>bbBub('x',x,y,Object.assign({t,fs:44},o||{}));
const svgAt=(k,x,y,w)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w}px">${B2.svg(k)}</div>`;
const imgIn=(src,x,y,h)=>`<img src="${src}" alt="" style="position:absolute;left:${x}px;top:${y}px;height:${h}px">`;
const qm=(x,y,s)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;background:#FFC83D;border:5px solid #1A1A1A;box-sizing:border-box;display:grid;place-items:center;font:700 ${s*.62}px ${F0};color:#16223F;z-index:5">?</div>`;
const mark=(kind,s)=>`<svg viewBox="0 0 100 100" style="position:absolute;z-index:${s[3]==null?6:s[3]};left:${s[0]}%;top:${s[1]}%;width:${s[2]}%;height:auto;aspect-ratio:1">${kind==='no'
  ?'<circle cx="50" cy="50" r="44" fill="#E5533A" stroke="#1A1A1A" stroke-width="7"/><path d="M32 32l36 36M68 32L32 68" stroke="#fff" stroke-width="13" stroke-linecap="round"/>'
  :'<circle cx="50" cy="50" r="44" fill="#FFC83D" stroke="#1A1A1A" stroke-width="7"/><text x="50" y="72" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#16223F">?</text>'}</svg>`;
const PIL=(t,y,fs)=>bbPill(t.replace(/___/g,GAP),y,fs||54);
const LINE_GAP='<span style="display:inline-block;width:92px;border-bottom:5px solid #EF8A68;height:.8em"></span>';
// The detective board and a pinned photo (w x h, optional caption, number and tilt).
function cork(add){add(`<div style="position:absolute;inset:0;background:#8A5A34"></div><div style="position:absolute;left:26px;right:26px;top:142px;bottom:26px;background:#DDAE78;background-image:radial-gradient(#C99660 2px,transparent 2.5px),radial-gradient(#EBC596 2px,transparent 2.5px);background-size:34px 34px,34px 34px;background-position:0 0,17px 17px;border:6px solid #1A1A1A;border-radius:18px"></div>`);}
function photo(x,y,w,h,html,cap,rot,num,bg){return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#fff;border:5px solid #1A1A1A;border-radius:10px;box-shadow:0 10px 0 rgba(60,30,0,.22);transform:rotate(${rot||0}deg);z-index:4"><div style="position:absolute;left:16px;right:16px;top:16px;bottom:${cap?84:16}px;background:${bg||'#EAF3FB'};border:4px solid #1A1A1A;overflow:hidden">${html}</div>${cap?`<div style="position:absolute;left:0;right:0;bottom:14px;text-align:center;font:700 46px ${F0};color:#16223F">${T(cap)}</div>`:''}<div style="position:absolute;left:50%;top:-20px;margin-left:-19px;width:38px;height:38px;border-radius:50%;background:#E53935;border:5px solid #1A1A1A;box-sizing:border-box"></div>${num?`<div style="position:absolute;left:-24px;top:-24px;width:64px;height:64px;border-radius:50%;background:#2C4A85;color:#fff;border:5px solid #1A1A1A;box-sizing:border-box;font:700 38px/54px ${F0};text-align:center">${num}</div>`:''}</div>`;}
// Places to look in: picture + where the "?" goes ([left%, top%, width%, z]).
const PL={table:['table',[34,56,32]],sofa:['sofa',[33,6,34,1]],box:['box',[34,12,32]],shelf:['shelf',[36,-3,28]],bed:['bed',[40,58,28]],door:['door',[30,30,36]],backpack:['backpack',[32,60,36]]};
function place(k,W,m){const [a,p]=PL[k];return `<div style="position:relative;width:${W}px;height:${W}px;margin:0 auto"><div style="position:absolute;inset:0;z-index:2;${k==='shelf'?'top:9%;':k==='sofa'?'top:8%;':''}">${B2.svg(a)}</div>${m==='no'?mark('no',[31,31,38]):m==='q'?mark('q',p):''}</div>`;}
// The name badge the child fills in on the hello slide.
const badge=(head,rows,icon)=>`<div style="position:absolute;left:1070px;top:170px;width:460px;height:610px;background:#fff;border:6px solid #1A1A1A;border-radius:34px;z-index:5;overflow:hidden;box-shadow:0 10px 0 rgba(0,0,0,.12)"><div style="background:#16223F;color:#fff;font:700 46px ${F0};text-align:center;padding:20px 0">${head}</div><div style="width:170px;height:170px;margin:26px auto 14px">${icon||B2.svg('magnifier')}</div>${rows.map(t=>`<div style="display:flex;align-items:flex-end;margin:0 34px 26px;font:700 38px ${F0};color:#16223F;white-space:nowrap">${t}<i style="flex:1;border-bottom:5px solid #EF8A68;margin-left:14px;height:40px"></i></div>`).join('')}</div>`;
const certificate=(head,line,logo)=>`<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#2C4A85,#0E1838);z-index:8"></div><div style="position:absolute;left:330px;top:130px;width:940px;height:590px;background:#FFFDF6;border:8px solid #FFC83D;border-radius:30px;z-index:9;text-align:center;color:#16223F;box-sizing:border-box"><img src="${logo}" alt="Cleverspeak" style="height:64px;margin-top:52px"><div style="font:700 88px ${F0};margin-top:14px">${T(head)}</div><div style="font:700 38px ${F0};color:#C2452A;margin-top:4px">${T(line)}</div><div style="width:560px;border-bottom:6px solid #16223F;margin:0 auto;height:92px;font:700 ${(S.name||'').trim().length>14?44:64}px/84px ${F0};white-space:nowrap;overflow:hidden">${T((S.name||'').trim())}</div><div style="display:flex;justify-content:center;gap:12px;margin-top:26px">${[1,2,3,4,5].map(()=>`<i style="width:78px;height:78px">${BB_STAR}</i>`).join('')}</div></div>`;
// Story pictures with a sentence to finish under each one.
function storyRow(add,items,bg){const n=items.length,w=(1600-30-n*22)/n,h=400;items.forEach(([p,t],i)=>{const x=30+i*(w+22);add(photo(x,170,w,h,p,'',0,i+1,bg));
  add(`<div style="position:absolute;left:${x}px;top:600px;width:${w}px;text-align:center;z-index:7;background:#fff;border:5px solid #16223F;border-radius:26px;padding:12px 0;font:700 ${n>3?36:42}px ${F0};color:#16223F;white-space:nowrap;box-sizing:border-box">${T(t).replace(/___/g,LINE_GAP)}</div>`);});}
/* ---------- guessing game: the child says a guess, the teacher taps "said a guess", then a card opens. The answer is in the last card. ---------- */
const LOCKS='<svg viewBox="0 0 40 40" style="width:100%;height:100%"><rect x="7" y="17" width="26" height="20" rx="4" fill="#FFC83D" stroke="#1A1A1A" stroke-width="3"/><path d="M13 17v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#1A1A1A" stroke-width="3"/></svg>';
const gameLast=()=>DM.game.cards.length-1,gameReady=i=>!S.open.includes(i)&&(i<gameLast()||S.open.length>=gameLast());
function drawGame(add){const C=DM.game.cards;C.forEach((c,i)=>{const shut=i===gameLast()&&S.open.length<gameLast(),op=S.open.includes(i),x=120+(i%3)*460,y=146+Math.floor(i/3)*300;
    add(pcardB(x,y,430,280,shut?`<div style="width:110px;height:110px">${LOCKS}</div>`:c.html(op),{t:shut?'?':op&&c.no?c.no:c.t,fs:38,id:'d'+i,act:'d:'+i,dim:0,on:S.said&&gameReady(i)}));});
  add(PIL(DM.game.pill,762,DM.game.fs||54));}
function gameTap(i){if(!gameReady(i)||!S.said){fire({t:'shake',sel:'#d'+i});return;}
  if(i===gameLast()){const nx=S.slide+1;fire({t:'celebrate'});goSlide(nx);return;}
  set({open:S.open.concat([i]),said:0});}

/* ---------- slides ---------- */
function drawSlide(n,add){DM.draw[n](add);const sl=SLIDES[n];if(S.hint&&sl.hint)add(bbSayStrip(sl.hint));}
function renderSlide(n,add){drawSlide(n,add);}
function recapStage(add){drawSlide(SLIDES.length-2,add);}
function bbQ(){return SLIDES[S.slide].type==='play'&&S.said?{t:'Now tap a card!',k:'ask'}:null;}
function afterRender(n){const st=document.getElementById('stage'),ov=st.querySelector('#ov'),end=n===0||n===LAST;
  st.querySelectorAll('.fig').forEach(e=>{e.style.display='none';});
  if(end){const g=ov.querySelector('.gate');ov.innerHTML='';drawSlide(n,h=>ov.insertAdjacentHTML('beforeend',h));if(g)ov.appendChild(g);}
  st.querySelector('.top').style.display=end?'none':'';if(end)st.querySelector('.floor').style.display='none';bbAfter(n);}
function onAct(a){const [t,k]=String(a.v).split(':');if(t==='d'&&SLIDES[S.slide].type==='play')gameTap(+k);}
function onDone(){}
function stepsFor0(){return[];}
function toolbox(){return[];}

/* ---------- level check (teacher side only; never shown on the student screen) ---------- */
const LVKEY='cs-demo-'+DM.id,LV={ticks:{},quiet:false,pick:'',age:null,lesson:'',app:'',sent:'',change:false};
function lvLoad(){try{Object.assign(LV,JSON.parse(localStorage.getItem(LVKEY)||'{}'),{change:false});}catch(e){}}
function lvSave(){try{localStorage.setItem(LVKEY,JSON.stringify(LV));}catch(e){}}
const lvCount=k=>(LV.ticks[k]||[]).filter(Boolean).length,lvPass=k=>lvCount(k)>=2;
const lvTouched=()=>DM.order.some(k=>lvCount(k)>0);
function lvResult(){for(const k of DM.order)if(!lvPass(k)){const s=DM.steps[k];return s.older&&LV.age>=s.older.age?s.older:s;}return DM.pass;}
const lvBook=()=>LV.pick||lvResult().book;
const BOOKN={B1:'My First English Adventures',B2:'My Next English Adventures',B3:'My English Explorers',B4:'My World, My Adventures',B5:'Meet the Crew',B6:'My World, My Voice',B7:'The World Around Us'};
const bookNo=b=>'Book '+b.slice(1);
// Only the Cleverspeak app may open a demo with a student's details and receive the result.
const APP_OK=/^https:\/\/(cs-(staging|live)\.cleverspeak-hq\.workers\.dev|(www\.)?cleverspeak\.org)$|^http:\/\/localhost:\d+$/;
// The app puts the details after "#", so they are never sent to the web host.
function demoInit(){
  lvLoad();
  const h=new URLSearchParams((location.hash||'').slice(1));
  if(h.has('lesson')){const id=h.get('lesson'),o=h.get('app')||'';
    if(LV.lesson!==id)Object.assign(LV,{ticks:{},quiet:false,pick:'',sent:''});
    LV.lesson=id;LV.app=APP_OK.test(o)?o:'';LV.age=h.get('age')?+h.get('age')||null:null;S.name=(h.get('name')||'').slice(0,40);lvSave();saveT();
    history.replaceState(null,'',location.pathname);}
  handlers.push(m=>{
    if(m.k==='lvl'&&role!=='teacher')lvPost(m.res);
    if(m.k==='lvok'&&m.lesson===LV.lesson){LV.sent=m.book;lvSave();if(teacherOn)drawTeacher();}});
  addEventListener('message',e=>{if(!LV.app||e.origin!==LV.app||!e.data||e.data.type!=='cs-demo-level-saved'||e.data.lesson!==LV.lesson)return;
    LV.sent=e.data.book;lvSave();send({k:'lvok',lesson:LV.lesson,book:e.data.book});if(teacherOn)drawTeacher();});
}
function lvPost(res){try{if(LV.app&&window.opener)window.opener.postMessage(res,LV.app);}catch(e){}}
function lvSend(){const r=lvResult(),res={type:'cs-demo-level',lesson:LV.lesson,demo:DM.id,book:lvBook(),from:LV.pick&&LV.pick!==r.book?'':r.from||'',suggested:r.book,quiet:!!LV.quiet,
    steps:DM.order.map(k=>({name:DM.steps[k].name,ticks:lvCount(k),of:DM.steps[k].ticks.length}))};
  LV.sent='...';lvSave();lvPost(res);if(role==='teacher')send({k:'lvl',res}); // whichever window the app opened can deliver it; the app keeps one copy
  setTimeout(()=>{if(LV.sent==='...'){LV.sent='fail';lvSave();if(teacherOn)drawTeacher();}},4000);}
// The slide to jump to when a step is too hard: the "make a guess" slide.
const GUESS=SLIDES.findIndex(s=>s.guess);
function demoClick(v){const [t,a,b]=v.split(':');
  if(t==='tick'){const l=(LV.ticks[a]||DM.steps[a].ticks.map(()=>0)).slice();l[+b]=l[+b]?0:1;LV.ticks[a]=l;LV.pick='';LV.sent='';}
  if(t==='hint')set({hint:S.hint?0:1});
  if(t==='go'){goSlide(+a);return;}
  if(t==='said')set({said:S.said?0:1});
  if(t==='quiet'){LV.quiet=!LV.quiet;LV.sent='';}
  if(t==='change')LV.change=!LV.change;
  if(t==='pick'){LV.pick=a===lvResult().book?'':a;LV.change=false;LV.sent='';}
  if(t==='use')lvSend();
  if(t==='new'){Object.assign(LV,{ticks:{},quiet:false,pick:'',age:null,lesson:'',app:'',sent:''});S.name='';saveT();pushState();}
  lvSave();drawTeacher();}
const nmOr=()=>T((S.name||'').trim()||'the child'),Nm=()=>T((S.name||'').trim()||'The child');
function dCard(t,html){return `<div class="dmc"><p class="dmk">${t}</p>${html}</div>`;}
function demoPanel(sl){const n=sl.n,N=sl.note||{},btn=(v,t,c)=>`<button class="${c||'dmb'}" data-dm="${v}">${t}</button>`;let h='';
  const age=LV.age?` · age ${LV.age}`:'';
  if(n===0)return `<div class="dm">${dCard('Before you start',`<div class="dms">Type the child's name at the top if it is empty. Share only the student screen.</div>`)}${dCard('How the level check works',`<div class="dms">On ${DM.order.length} slides you tick what ${nmOr()} says <b>without help</b>. At the end you see which book fits.</div>`)}${btn('go:1','Start')}${lvTouched()?btn('new','New child: clear the ticks','dmb2'):''}</div>`;
  if(n===LAST)return `<div class="dm">${demoResult(age)}</div>`;
  if(N.ask)h+=dCard('You can ask',`<div class="dmq">${N.ask.map(T).join('<br>')}</div>${N.sub?`<div class="dms" style="margin-top:6px">${T(N.sub)}</div>`:''}`);
  if(N.can)h+=dCard('You can',`<div class="dms">${N.can.map(t=>T(t).replace(/\[name\]/g,nmOr())).join('<br>')}</div>`);
  if(sl.step){const k=sl.step,s=DM.steps[k],l=LV.ticks[k]||[],c=lvCount(k),i=DM.order.indexOf(k),nextStep=SLIDES.findIndex((x,j)=>j>n&&x.step);
    h+=`<p class="dmk">Tick what ${nmOr()} says without help</p>`+s.ticks.map((t,j)=>`<button class="dmx${l[j]?' on':''}" data-dm="tick:${k}:${j}" role="checkbox" aria-checked="${!!l[j]}"><i>${l[j]?'✓':''}</i><span>${T(t)}</span></button>`).join('');
    if(sl.hint)h+=btn('hint',S.hint?'Hide the hint':'Show the hint on the screen','dmh');
    if(c>=2)h+=`<div class="dmt ok">${c} of ${s.ticks.length}. ${i<DM.order.length-1?'Ready for the next step.':'All steps done!'}</div>${btn('go:'+(n+1),'Next')}`;
    else{h+=`<div class="dmt${c?' no':''}">${c?`${c} of ${s.ticks.length} so far. `:''}Fewer than 2 ticks? This is ${nmOr()}'s level.${n+1<GUESS?' Skip the harder questions.':''}</div>`;
      if(i===0)h+=btn('go:'+(n+1),'Next');
      else h+=btn('go:'+GUESS,'Go to the guessing')+(nextStep>0&&nextStep<GUESS?btn('go:'+nextStep,'Try the next clue anyway','dmb2'):'');}
  }else if(sl.type==='play'){const left=DM.game.cards.length-S.open.length;
    h+=btn('said',S.said?'✓ Now tap a card':`✓ ${Nm()} said a guess`,S.said?'dmb2':'dmb')+`<div class="dmt">${left} card${left===1?'':'s'} left. ${left>1?'The answer is always in the last one.':'This is the one!'}</div>`+btn('go:'+(n+1),'Short of time? Show the answer','dmb2');
  }else if(sl.look&&!lvPass(DM.order[0])&&lvTouched())h+=btn('go:'+GUESS,'Go to the guessing')+btn('go:'+(n+1),'Try Clue 1 anyway','dmb2');
  else h+=btn('go:'+(n+1),'Next');
  if(N.stuck)h+=`<div style="height:14px"></div>`+dCard(`If ${nmOr()} is stuck`,`<div class="dms">${T(N.stuck)}</div>`);
  if(window.CSRewards)h+=`<p class="dmk" style="margin-top:16px">Rewards</p><div class="tbc tbrw">${CSRewards.KINDS.map(([k,e,t])=>`<button class="tbb rw" data-rw="${k}"><i>${e}</i>${T(t)}</button>`).join('')}</div>`;
  return `<div class="dm">${h}</div>`;}
function demoResult(age){const r=lvResult(),b=lvBook(),own=LV.pick&&LV.pick!==r.book;let first=true;
  if(!lvTouched()&&!LV.pick)return dCard("Level",`<div class="dms">No boxes are ticked yet. Go back to the hello and clue slides and tick what ${nmOr()} said without help, or choose a book yourself.</div>`)+lvPicker(true);
  const rows=DM.order.map(k=>{const s=DM.steps[k],c=lvCount(k),ok=lvPass(k),cls=ok?'g':first?'y':'n';const t=!first&&!c?'Skipped':`${c} of ${s.ticks.length}`;if(!ok)first=false;return `<div class="dmr"><span>${T(s.name)}</span><b class="${cls}">${t}</b></div>`;}).join('');
  const sent=LV.sent===b;
  return `<div class="dmc dmbk"><img src="../shared/books/book${b.slice(1)}-cover.jpg" alt=""><div><p class="dmk">${own?'Your pick':'Start with'}</p><div class="dmq" style="font-size:30px">${bookNo(b)}</div><div class="dms">${BOOKN[b]}${!own&&r.from?`<br><b>${T(r.from)}</b>`:''}</div></div></div>`+
    dCard(`From your ticks${age}`,rows)+
    `<button class="dmx${LV.quiet?' on':''}" data-dm="quiet" role="checkbox" aria-checked="${LV.quiet}"><i>${LV.quiet?'✓':''}</i><span>${Nm()} was very quiet today. Check the level again in lesson 1.</span></button>`+
    (LV.change?lvPicker():`<button class="dmb2" data-dm="change">Change book</button>`)+
    (LV.app?(sent?`<div class="dmt ok">✓ Saved in the app. Finish the feedback there.</div>`:`<button class="dmb" data-dm="use">${LV.sent==='...'?'Saving…':'Use '+bookNo(b)}</button>${LV.sent==='fail'?`<div class="dmt no">The app didn't answer. Choose ${bookNo(b)} in the demo feedback there.</div>`:''}`)
      :`<div class="dmt">Choose ${bookNo(b)} in the demo feedback in the app.</div>`)+
    btnNew();}
const btnNew=()=>`<button class="dmb2" data-dm="new" style="margin-top:14px">New child: clear the ticks</button>`;
const lvPicker=()=>`<p class="dmk">Choose a book</p><div class="dmg">${DM.books.map(b=>`<button class="dmb2${lvBook()===b&&(lvTouched()||LV.pick)?' on':''}" data-dm="pick:${b}">${bookNo(b)}</button>`).join('')}</div>`;
