// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): spoon, fork, cup and food review, We need ___. How about ___? Let's choose ___!, the friends plan a pretend lunch together, a Lunch Builder game where each thing is added only after the child says what we need or suggests a food, a Make a Lunch plan, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u3l4',title:"Let's Make a Lunch",num:4};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  s1_i:{t:"Let's make a lunch!",f:'excited'},s1_l:{t:'What do we need?',q:1,f:'happy'},
  d1:{t:'How about soup?',q:1,f:'happy'},d2:{t:"OK! Let's choose soup!",f:'excited'},d3:{t:'We need a spoon.',f:'happy'},
  d4:{t:'How about pasta?',q:1,f:'happy'},d5:{t:"Let's choose pasta!",f:'excited'},d6:{t:'We need a fork.',f:'happy'},
  okay:{t:'OK!',f:'happy'},letschoose:{t:"Let's choose it!",f:'excited'},howabout:{t:'How about salad?',q:1,f:'happy'},weneed:{t:'We need a cup.',f:'happy'},
  n_need:{t:'What do the friends need for lunch?',q:1,who:'narr'},n_what:{t:'What do we need?',q:1,who:'narr'},n_add:{t:'What shall we add? Say it before we add it.',q:1,who:'narr'},
  n_tell:{t:'Tell me one thing we need. What food shall we choose?',q:1,who:'narr'},
  w_spoon:{t:'a spoon',who:'narr'},w_fork:{t:'a fork',who:'narr'},w_cup:{t:'a cup',who:'narr'},
  m_salad:{t:'How about salad?',who:'narr'},m_fork:{t:'We need a fork.',who:'narr'},m_sandwich:{t:'How about a sandwich?',who:'narr'},m_cup:{t:'We need a cup.',who:'narr'},
};
const LINE_ORDER=['hello','okay','letschoose','great','goodidea','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla','leo','alex','zoe'],2:['isla'],3:['isla','zoe','alex','leo'],4:['zoe'],5:['zoe'],6:['isla','alex'],7:['isla'],8:['isla','alex','leo','zoe']};
const FACE0={1:{isla:'excited'}};
// 2026-12-19 Marc: no repeats (plate + bowl were taught in Book 1; "I like ___" is Book 1 Unit 4), so fork, cup and "How about ___?" instead.
const UTN=[{k:'spoon'},{k:'fork'},{k:'cup'}];
const ART={sandwich:'a sandwich',spoon:'a spoon',fork:'a fork',cup:'a cup'},A_=k=>ART[k]||k;
const REV=['soup','pasta','salad','sandwich','milk'];
const ITEMS=['soup','pasta','salad','sandwich','milk','spoon','fork','cup'];
const G=[{name:'salad',k:'salad',say:'How about salad?',lab:"Let's choose salad!"},{name:'fork',k:'fork',say:'We need a fork.',lab:'We need a fork.'},
  {name:'sandwich',k:'sandwich',say:'How about a sandwich?',lab:"Let's choose it!"},{name:'cup',k:'cup',say:'We need a cup.',lab:'We need a cup.'}]
  .map(g=>Object.assign(g,{before:B2.svg(g.k),after:`<div style="position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center"><div style="position:absolute;inset:10% 0 0 0;opacity:.9">${B2.svg('tray')}</div><div style="position:relative;width:70%;height:70%">${B2.svg(g.k)}</div></div>`}));
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},cur:null,sel:[],dr:0,dsaid:0,dopen:[],stars:0,rk:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',tips:['The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Set the scene',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:0,
  say:'Ask: "What do the friends need for lunch?" Point to the empty table.',does:'Says a food or table word.',goal:'What do we need?',
  br:[['Says a word','"Yes! Soup!"'],['Points only','"Soup or pasta?"'],['No answer','Two choices: "Spoon or cup?"']],tips:['A pretend lunch. No real food questions.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'Point and say spoon, fork, cup. The child says them after you. Then the food from Lesson 1: "What is this?"',does:'Says spoon, fork, cup and some food words.',goal:'spoon, fork, cup',
  br:[['Says it','"Yes! Fork!" Next one.'],['Points, no word','Great! "And the word?"'],['No answer','Two choices: "Spoon or fork?"']],tips:['No extra words (plate, napkin).']},
 {n:3,title:'Plan a lunch',stage:'Stage 3 · Language in context · 4 min',min:4,slots:0,
  say:'Read the lines. "What food do they choose?" "What do they need?" Then the child takes one role.',does:'Says "How about ___?", "Let\'s choose ___!" or "We need ___."',goal:"How about ___? / Let's choose ___! / We need ___.",
  br:[['Says "Spoon."','"We need a spoon." Model once.'],['Says a full line','Celebrate. Next line.'],['No answer','Point to the line and say it together.']],tips:['Pause after each line.']},
 {n:4,title:'What do we need?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:'Left: "What do we need?" ("We need a spoon.") Right: "What food?" ("How about pasta?") Then: "OK! Let\'s choose pasta!"',does:'Says what we need and suggests a food.',goal:'We need a spoon. / How about pasta?',
  br:[['Says the key word','Recast: "We need a spoon!"'],['Says a full line','"OK! Good idea!"'],['No answer','"We need a…" and point.']],tips:['Key word first is fine.']},
 {n:5,title:'Lunch Builder',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'"What shall we add? Say it before we add it." The child says "How about salad?" or "We need a fork." and only then taps.',does:'Says a line to add each thing.',goal:'How about salad? / We need a fork.',
  rules:'Rule: say it first. A tap alone does nothing.',
  br:[['Says it','Unlock, the child taps. Star!'],['Taps first','The card shakes. "What shall we add?"'],['Stuck','"How about…" or "We need a…" and wait.']],tips:['Every added thing needs words.']},
 {n:6,title:'Make a lunch',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'"Let\'s make a lunch! What do we need? What shall we choose?" The child says two things. Tap each picture to put it on the tray. Answer "OK! Let\'s choose…!"',does:'Says two or more choices.',goal:"We need ___. / How about ___? / Let's choose ___!",
  br:[['Suggests','"OK! Let\'s choose it!" Tap it onto the tray.'],['Taps silently','"What do we need?"'],['No answer','Point to two pictures: "Soup or pasta?"']],tips:['Any lunch is right. No fixed menu.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"Tell me one thing we need. What food shall we choose?"',does:'Says one thing we need and one food.',goal:"We need ___. / Let's choose ___!",
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','"We need a…" then celebrate.']],tips:['Praise sharing ideas.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says spoon, fork, cup','Says "We need ___."','Suggests: "How about ___?"',"Agrees: \"Let's choose ___!\""];
const WORD_LIST=UTN.map(f=>A_(f.k)).concat(['We need ___.','How about ___?',"Let's choose ___!"]);
const GUIDE=[['"Spoon."','"We need a spoon." Accept, then expand.'],['"Soup!"','"How about soup?" Recast kindly.'],['"I want pasta."','"How about pasta?" Model once.'],['"OK!"','Perfect! "Let\'s choose it!"'],['Says it in their language','"Yes! In English: fork."'],['Silence or unsure','"We need a…" and wait.']];
const RECAP=[{f:['isla','happy'],t:'spoon, fork, cup'},{k:'talk',t:'We need ___.'},{k:'heart',t:'How about ___?'}];
const RECAP_STEPS=(c,N)=>[{l:'Light a picture as the child says it',btns:ITEMS.map(a=>({t:A_(a),on:S.rk===a,f:()=>set({rk:a})}))},{l:'"Tell me one thing we need."',q:1,f:()=>word('n_tell')}];

/* ---------- student screen ---------- */
function recapStage(add){
  bbRoom(add,WALL2);
  ITEMS.forEach((a,i)=>add(pcardB(30+(i%4)*270,130+Math.floor(i/4)*230,250,210,B2.svg(a),{t:A_(a),on:S.rk===a,act:'rk:'+a,fs:32})));
  add(bbPill('We need ___. / How about ___?',590,46,40)+bbPill("Let's choose ___!",590,46,921));
  recapBadgesB(add,1150,160,400);
}
function renderSlide(n,add){
  bbRoom(add,WALL2);
  if(n===1){
    add(figB('isla',40,430,{bot:720})+figB('leo',320,440,{bot:720})+figB('alex',1050,440,{bot:720})+figB('zoe',1330,430,{bot:720}));
    lunchTable(add,640);
    add(prop('plate0',640,560,180,{z:6,h:120})+prop('tray',830,560,160,{z:6,h:120}));
    add(nbub('s1_i',40,180,1,{tx:120})+nbub('s1_l',360,290,2,{tx:90}));
    add(`<div class="bbz" style="left:760px;top:330px">?</div>`);
  }else if(n===2){
    UTN.forEach((o,i)=>add(pcardB(140+i*450,130,420,400,B2.svg(o.k),{t:A_(o.k),on:S.cur===o.k,act:'c:'+o.k,fs:56})));
    REV.forEach((k,i)=>add(pcardB(250+i*225,560,200,190,B2.svg(k),{t:A_(k),on:S.cur===k,act:'c:'+k,fs:28})));
  }else if(n===3){
    add(panel(1,40,140,740,330,duo([['isla','happy'],['zoe','excited'],['alex','happy']],'soup',700,300),false));
    add(panel(2,820,140,740,330,duo([['leo','happy'],['isla','excited'],['zoe','happy']],'pasta',700,300),false));
    add(chips([['isla','d1'],['zoe','d2'],['alex','d3']],40,490,740,38));
    add(chips([['leo','d4'],['isla','d5'],['zoe','d6']],820,490,740,38));
  }else if(n===4){
    add(panel(1,40,140,740,410,`<div style="display:flex;gap:30px;align-items:center"><div style="width:300px;height:300px">${B2.svg('soup')}</div><div class="bbz" style="position:relative;left:0;top:0">?</div></div>`,false));
    add(panel(2,820,140,740,410,`<div style="display:flex;gap:40px;align-items:center"><div style="width:280px;height:280px">${B2.svg('pasta')}</div><div style="font:700 60px Fredoka,system-ui,sans-serif;color:#16223F">or</div><div style="width:280px;height:280px">${B2.svg('salad')}</div></div>`,false));
    add(bbPill(`We need ${GAP}.`,640,52,150)+bbPill(`How about ${GAP}?`,640,52,960));
  }else if(n===5){
    gameCards(add,G,{w:350,h:460,fs:36});
  }else if(n===6){
    ITEMS.forEach((a,i)=>add(pcardB(30+i*194,130,176,200,B2.svg(a),{t:A_(a),on:S.sel.includes(a),act:'s:'+a,fs:28})));
    add(figB('isla',40,380,{bot:700})+figB('alex',1300,390,{bot:700}));
    add(`<div class="tray" style="left:400px;top:400px;width:800px;height:280px;display:flex;align-items:center;justify-content:center;gap:10px">${S.sel.length?S.sel.map(k=>`<div style="width:150px;height:150px">${B2.svg(k)}</div>`).join(''):''}</div>`);
    add(bbSayStrip(['We need ___.','How about ___?',"Let's choose ___!"]));
  }
}
function bbQ(){if(SLIDES[S.slide].n===5)return gameQ(G,{done:'Lunch is ready!',ask:'What shall we add?'});return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2&&t==='c')set({cur:k});
  if(n===6&&t==='s')set({sel:S.sel.includes(k)?S.sel.filter(x=>x!==k):S.sel.concat([k]).slice(-5)});
  if(n===5)gameAct(G,t,k,gOpen);
  if(n===7&&t==='rk')set({rk:k});}
function onDone(m){}
function gOpen(r){setTimeout(()=>sayL('zoe','okay'),700);}
const DIA=[['isla','d1'],['zoe','d2'],['alex','d3'],['leo','d4'],['isla','d5'],['zoe','d6']];
function stepsFor0(n,c,N){
  if(n===1)return[{l:'Play the lines',btns:chipBtns([['isla','s1_i'],['leo','s1_l']])}];
  if(n===2)return[{l:'Say the word',btns:UTN.map(a=>({t:a.k,on:S.cur===a.k,f:()=>{set({cur:a.k});word('w_'+a.k);}}))}];
  if(n===3)return[{l:'Play one line',btns:chipBtns(DIA)},{l:'▶ Play all',f:()=>playAll(DIA)}];
  if(n===5)return gameSteps(G,{intro:{l:'"What shall we add? Say it before we add it."',q:1,f:()=>word('n_add')},stuck:g=>({l:'Not yet: model it, they try again',f:()=>word('m_'+g.k)}),after:gOpen});
  if(n===6)return[{l:'A friend answers',btns:[{t:'Isla: OK!',f:()=>sayL('isla','okay')},{t:"Alex: Let's choose it!",f:()=>sayL('alex','letschoose')}]},{l:'Clear the tray',f:()=>set({sel:[]})}];
  return[];
}

/* ---------- Basic style + notes panel ---------- */
const BB_TYPE={1:['look',"Let's make a lunch! What do we need?"],2:['listen','Look, listen and say the word.'],3:['listen',"How about soup? Let's choose soup!"],4:['talk','What do we need? How about…?'],5:['play','Lunch Builder! Say it, then tap.'],6:['talk',"Make a lunch together!"],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
const BB_INIT={};
