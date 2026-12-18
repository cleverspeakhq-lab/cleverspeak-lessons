// SEARCH: An interactive online English lesson for young children: transportation (bus, truck, train, boat), What's this? It's a bus. What's that? What are these? What are those? They're trains., near and far from a toy store window, a Where Is My Ride? game where the child asks the right question before each card turns over, a trip planning challenge with two kinds of transportation, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u8l4',title:"Getting There",num:4};
const VEH=['bus','truck','train','boat'];
const ALLV=VEH.concat(['car']);
const PLV={bus:'buses',truck:'trucks',train:'trains',boat:'boats',car:'cars'};
const VSND={bus:'bus',truck:'truck',train:'choo',boat:'boat',car:'horn'};
const QW={this:"What's this?",that:"What's that?",these:'What are these?',those:'What are those?'};
const qOf=(far,many)=>many?(far?'those':'these'):(far?'that':'this');
const ansOf=(v,many)=>many?`They're ${PLV[v]}.`:`It's ${AA(v)}.`;
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  look:{t:'Look!',f:'excited'},wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  myride:{t:"That's my ride!",f:'excited'},again:{t:"Hmm. Let's look again!",f:'ok'},letsgo:{t:"Let's go!",f:'excited'},
  alt_this:{t:"It's a big bus!",f:'happy'},alt_that:{t:"It's a red truck!",f:'happy'},alt_these:{t:"They're small boats!",f:'happy'},alt_those:{t:"They're long trains!",f:'excited'},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_how:{t:'How do we get there?',q:1,who:'narr'},n_ask:{t:'Ask me!',q:1,who:'narr'},
  n_where:{t:'Where do you want to go?',q:1,who:'narr'},n_two:{t:'Choose two. How do you get there?',q:1,who:'narr'},
  n_zoo:{t:'The zoo!',who:'narr'},n_park:{t:'The park!',who:'narr'},n_go:{t:"Let's go!",who:'narr'},n_ride:{t:'Find my ride!',who:'narr'},
};
Object.keys(QW).forEach(k=>{LINES['q_'+k]={t:QW[k],q:1,f:'surprised'};LINES['nq_'+k]={t:QW[k],q:1,who:'narr'};});
ALLV.forEach(v=>{LINES['w_'+v]={t:v,who:'narr'};LINES['find_'+v]={t:`Find the ${v}.`,q:1,who:'narr'};
  LINES['a_'+v]={t:ansOf(v,0),r:1,f:'happy'};LINES['ap_'+v]={t:ansOf(v,1),r:1,f:'happy'};
  LINES['m_a_'+v]={t:ansOf(v,0),who:'narr'};LINES['m_ap_'+v]={t:ansOf(v,1),who:'narr'};});
const LINE_ORDER=['hello','q_this','q_that','q_these','q_those','a_bus','ap_train','myride','again','letsgo','wow','great','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla'],2:['alex'],3:['isla','alex'],4:['leo'],5:['leo'],6:['zoe'],7:['zoe'],8:['isla','alex','leo','zoe']};
const MODEL={this:{v:'bus',far:0,many:0},that:{v:'truck',far:1,many:0},these:{v:'boat',far:0,many:1},those:{v:'train',far:1,many:1}};
const STATE0=()=>({cap:null,hl:null,go:{},quiz:0,clue:null,res:null,rv:0,
  mk:'this',mfr:0,
  gv:'boat',gfar:0,gmany:0,gfr:0,
  cards:newCards(),ride:'boat',stars:0,rfound:0,cfr:null,
  dest:null,legs:[],tp:0,tpf:0,said:0,
  rk:'this',rfr:0,fx:null});
// Where Is My Ride?: two cards on the counter (this / these), two in the window (that / those).
function newCards(){const vs=shuffle(VEH);return [0,1,2,3].map(i=>({v:vs[i],far:i>1?1:0,many:i%2,open:0}));}

// A vehicle near (on the counter, big) or far (outside the window, small, on its rail / road / river).
const FARY={train:260,bus:398,truck:396,car:420,boat:496};
const FARW={train:260,bus:170,truck:160,car:110,boat:150};
function vkey(v){return v==='train'?'trainS':v;}
function vehHtml(v,far,many,x,o){o=o||{};const k=vkey(v),n=many?3:1;
  if(far){const w=FARW[v]*(many?(v==='train'?1.6:2):1),h=toyH(k,w,{n});return toy(k,x,FARY[v]+(v==='train'?86:84)-h,w,Object.assign({n},o));}
  const w=(v==='train'?300:v==='car'?200:280)*(many?1.45:1),h=toyH(k,w,{n});return toy(k,x,700-h,w,Object.assign({n},o));}
function zones(add,hlN,hlF){
  add(`<div class="zone${hlN?' hl':''}" style="left:280px;top:420px;width:540px;height:300px"><div class="zi">${U8.svg('hand')}</div></div>`);
  add(`<div class="zone${hlF?' hl':''}" style="left:830px;top:200px;width:600px;height:440px"><div class="zi">${U8.svg('point')}</div></div>`);}

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Look outside!',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'The toy store window. A train, a bus, a truck and a boat go by. "What can you see? How do we get there?" The child taps one to make it go. Accept any word, sound or pointing.',does:'Points, names or makes vehicle sounds.',goal:'Notices different ways to travel.',
  br:[['Names one','"Yes! A train! Choo choo!"'],['Makes the sound','Great! "Beep beep! A bus!"'],['Says it in their language','"Yes! In English: boat!"'],['No answer','Tap the train together. "Look!"']],
  tips:['Don\'t teach yet. Just look, listen and guess.']},
 {n:2,title:'Getting around',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Tap each card: the word and the sound play. Do a gesture (bus: big wheel, truck: honk, train: arms like wheels, boat: waves). Then mix it up: "Find the boat." The words hide.',does:'Copies the gesture, finds and says the word.',goal:'Recognizes and says bus, truck, train, boat (and car).',
  br:[['Finds it and says it','"Yes! Boat!" Next clue.'],['Finds it, says nothing','"What\'s this?" Wait.'],['Mixes bus and truck','Show both: windows = bus, big box = truck.'],['Only the gesture','Great! "And the word?" Wait.']],
  tips:['Car is a review word from earlier units.']},
 {n:3,title:'This, that, these, those',stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Isla asks, Alex answers. Near (on the counter, hand): "What\'s this?" "It\'s a bus." Far (in the window, pointing): "What\'s that?" "It\'s a truck." Many near: "What are these?" "They\'re boats." Many far: "What are those?" "They\'re trains."',does:'Listens, points near and far, then answers.',goal:'Hears this / that / these / those and It\'s a ___. / They\'re ___.',
  br:[['Answers "Bus."','"It\'s a bus!" Show the frame.'],['Says "It\'s boats."','"Many: They\'re boats!" Count them together.'],['Points the right way','Great! "Yes! That one is far."'],['No answer','Play the talk again, then the frame.']],
  tips:['Touch the counter for this / these. Point out of the window for that / those.','One thing: this, that. More than one: these, those.']},
 {n:4,title:'Your turn',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Put a vehicle near or far, one or many. Leo asks the right question. The child answers. Then swap: put one out, the child asks Leo.',does:'Answers, then asks the right question.',goal:'Answers and asks with this / that / these / those.',
  br:[['Says "It\'s a truck."','Celebrate. Next one.'],['Says "They\'re truck."','"They\'re trucks!" Recast with the -s.'],['Asks "What\'s this?" for a far one','Point far: "What\'s that?" They ask again.'],['No answer','Give the start: "They\'re…"']],
  tips:['Keep it moving. Mix near / far and one / many.']},
 {n:5,title:'Where Is My Ride?',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'The child is looking for their ride (the picture at the top). Four cards: two on the counter, two in the window, some with one thing, some with many. The child asks the right question ("What are those?"). Only then the card turns over and Leo answers. Find the ride!',does:'Asks this / that / these / those to turn each card.',goal:'Chooses and asks the right question.',
  rules:'Rule: ask the right question to turn a card. Tapping does nothing.',
  br:[['Asks the right question','Turn it! Leo answers. Star.'],['Asks "What\'s this?" for a far card','"Is it near? Point!" They try again.'],['Taps, says nothing','The card shakes. "Ask me!"'],['Finds the ride','"That\'s my ride!" Celebrate.']],
  tips:['One "?" = one thing. Three "?" = many things.','Any clear question counts. Praise the asking.']},
 {n:6,title:'Plan a trip',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'"Where do you want to go?" The zoo or the park, across the river. "How do we get there? Choose two." The child chooses two and tells you ("A bus and a boat."). Ask about them: "What\'s that?" Then go!',does:'Chooses a place and two kinds of transportation and talks about them.',goal:'Plans a journey with two kinds of transportation.',
  br:[['Says "Bus. Boat."','"A bus and a boat! Cool!"'],['Says "Train" for the river','"Hmm, the river! What can go on water?"'],['Describes ("a big bus")','Great! Accept every extra word.'],['Asks you','Plan your own trip and tell them.']],
  tips:['Any plan that works is right. Let them change their mind.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'Point near or far, one or many. The child asks the right question and you answer. Then you ask and they answer. Praise asking.',does:'Asks one question and answers one.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','Point near / far, give the start, then celebrate.']],
  tips:['Praise the questions especially.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes bus, truck, train, boat','Answers "It\'s a ___." / "They\'re ___."','Asks "What\'s this?" / "What\'s that?"','Asks "What are these?" / "What are those?"','Plans a trip with two kinds of transportation'];
const WORD_LIST=VEH.concat(["What's this?","What's that?",'What are these?','What are those?',"It's a ___.","They're ___."]);
const GUIDE=[['"Bus!"','"Yes! It\'s a bus!" Accept the word, expand it.'],['"They\'re boat."','"They\'re boats!" Recast with the -s, smile.'],['"What this?"','"What\'s this?" Model, they ask again.'],['Uses "this" for a far thing','Point far, say "that" a little louder. Keep going.'],['"A big red bus!"','Great! Every extra word is welcome.'],['Silence or unsure','Touch or point, then give the start: "What\'s…?"']];
const RECAP=[{k:'bus',t:'Named transportation'},{k:'hand',t:'This and these'},{k:'point',t:'That and those'}];
const RECAP_STEPS=(c,N)=>{const m=MODEL[S.rk];return[
  {l:'Near / far, one / many (or the child taps)',btns:Object.keys(MODEL).map(k=>({t:k,on:S.rk===k,f:()=>set({rk:k,rfr:0})}))},
  {l:'Child asks: show the question frame',f:()=>set({rfr:1})},
  {l:`They asked ✓ ${N} answers "${ansOf(m.v,m.many)}"`,f:()=>{set({rfr:2});sayL(c,(m.many?'ap_':'a_')+m.v);}},
  {l:`${N} asks, the child answers`,q:1,f:()=>{set({rfr:3});sayL(c,'q_'+S.rk);}},
  {l:'They answered ✓',f:()=>{set({rfr:2});fire({t:'celebrate'});}}];};

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const isA=k=>/^(a|ap)_|^(myride|again|alt_)/.test(k||'');
const topSent=t=>bbSent(t).replace('class="bbs"','class="bbs" style="top:140px;bottom:auto"');
function vcard(v,x,y,w,h,o){o=o||{};const ph=h-120,tw0=v==='train'?w-80:w-160,tw=Math.min(tw0,tw0*ph/toyH(vkey(v),tw0));return `<div class="bbc${o.on?' on':''}${o.ok?' ok':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.act?` data-act="${o.act}"`:''}${o.id?` id="${o.id}"`:''}>${o.num?`<div class="num">${o.num}</div>`:''}${o.ok?'<div class="tick">✓</div>':''}<div class="pic"><div style="position:relative;width:${tw}px;height:${ph}px">${toy(vkey(v),0,ph-Math.min(ph,toyH(vkey(v),tw)),tw)}</div></div><div class="lab${o.hid?' hid':''}"${o.fs?` style="font-size:${o.fs}px"`:''}>${T(v)}</div></div>`;}
function recapStage(add,makeFig,cast,nm){
  windowBg(add);
  add(bbFig(face(cast[0],'excited'),20,840,480));
  const m=MODEL[S.rk];zones(add,!m.far,m.far);
  add(vehHtml(m.v,m.far,m.many,m.far?900:320,{hl:1,pop:'r'+S.rk}));
  if(S.rfr===1)add(topSent(`What ${GAP}?`));
  if(S.rfr===3)add(topSent(QW[S.rk]));
  if(S.rfr===2)add(topSent(QW[S.rk]+' '+ansOf(m.v,m.many)));
  if(isA(S.hl))add(bbBub(S.hl,60,300,{fs:40,tx:80}));
  add(`<div class="bbsay">Point:${Object.keys(MODEL).map(k=>`<span data-act="rk:${k}" style="cursor:pointer${S.rk===k?';background:#FFE9DF;border-color:#EF8A68':''}">${MODEL[k].far?'👉':'✋'} ${k}</span>`).join('')}</div>`);
}
function renderSlide(n,add,makeFig,cast,nm){
  if(n===6){mapBg(add);}else windowBg(add);
  if(n===1){
    add(bbFig(face(cast[0],'excited'),1300,840,520));
    VEH.forEach(v=>{const g=S.go[v]?(fresh(v+S.go[v])?' go':' at'):'';const x=v==='bus'?120:v==='truck'?420:v==='boat'?260:110;
      add(`<div class="cwrap${g}" style="left:0;top:0;width:0;height:0;--dx:${v==='bus'?500:v==='truck'?560:640}px;--dur:3.2s;--ease:ease-in-out">${vehHtml(v,1,0,x,{hl:S.hl===v,attr:`data-act="v:${v}"`,cls:v==='boat'?'bob':''})}</div>`);});
    add(bbBub(S.hl&&LINES['w_'+S.hl]?'w_'+S.hl:'n_see',1020,170,{fs:44,r:1,tx:80,t:S.hl&&VEH.includes(S.hl)?`A ${S.hl}!`:'What can you see?'}));
  }else if(n===2){
    add(`<div style="position:absolute;inset:0;background:#FFF1E0"></div>`);
    VEH.forEach((v,i)=>add(vcard(v,50+(i%2)*560,150+Math.floor(i/2)*350,520,320,{num:i+1,on:S.hl===v,ok:S.res===v,id:'c_'+v,act:'c:'+v,hid:S.quiz&&!(S.res===v&&S.rv)})));
    add(vcard('car',1150,150,240,230,{num:5,fs:36,on:S.hl==='car',ok:S.res==='car',id:'c_car',act:'c:car',hid:S.quiz&&!(S.res==='car'&&S.rv)}));
    add(bbFig(face(cast[0],'happy'),1220,880,470));
  }else if(n===3){
    const [a,b]=cast,m=MODEL[S.mk],ak=(m.many?'ap_':'a_')+m.v,alt=S.hl==='alt_'+S.mk;
    zones(add,!m.far,m.far);
    add(vehHtml(m.v,m.far,m.many,m.far?(m.many?880:1000):(m.many?300:400),{pop:'m'+S.mk,cls:m.v==='boat'&&m.far?'bob':''}));
    add(bbFig(face(a,'surprised'),20,840,440)+bbFig(face(b,'happy'),1340,840,400));
    add(bbBub('q_'+S.mk,60,150,{fs:42,tx:80}));
    if(S.mfr!==3)add(bbBub(alt?'alt_'+S.mk:ak,1080,150,{fs:42,r:1,tx:120}));
    add(S.mfr===3?bbSent(m.many?`They're ${GAP}.`:`It's a ${GAP}.`):S.mfr===2?bbSent(alt?LINES['alt_'+S.mk].t:ansOf(m.v,m.many)):bbSent(QW[S.mk]));
  }else if(n===4){
    const q=qOf(S.gfar,S.gmany);
    zones(add,!S.gfar,S.gfar);
    add(vehHtml(S.gv,S.gfar,S.gmany,S.gfar?(S.gmany?880:1000):(S.gmany?300:400),{pop:'g'+S.gv+S.gfar+S.gmany,cls:S.gv==='boat'&&S.gfar?'bob':''}));
    add(bbFig(face(cast[0],isA(S.hl)?'happy':'surprised'),20,840,440));
    if(isA(S.hl))add(bbBub(S.hl,60,150,{fs:42,tx:80}));
    else if(S.gfr===1)add(bbBub('q_'+q,60,150,{fs:42,tx:80}));
    if(S.gfr===1)add(bbSent(S.gmany?`They're ${GAP}.`:`It's a ${GAP}.`));
    if(S.gfr===2)add(bbSent(ansOf(S.gv,S.gmany)));
    if(S.gfr===3)add(bbSent(`What ${GAP}?`));
  }else if(n===5){
    zones(add,0,0);
    add(bbFig(face(cast[0],S.rfound?'excited':'happy'),20,840,400));
    add(`<div class="ride" style="left:40px;top:140px">${S.rfound?'★':'?'} <div class="ic">${U8.svg(vkey(S.ride))}</div></div>`);
    add(bbStars(S.stars,8,960,140));
    S.cards.forEach((cd,i)=>{const x=cd.far?(i===2?860:1150):(i===0?300:560),y=cd.far?250:450,w=240,h=cd.far?200:230;
      if(cd.open)add(vehHtml(cd.v,cd.far,cd.many,cd.far?x-10:x-20,{ok:cd.v===S.ride,pop:'o'+i+cd.v,cls:cd.v==='boat'&&cd.far?'bob':''}));
      else add(`<div class="qcard${S.cfr===i?' hl':''}" id="qc${i}" data-act="qc:${i}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${cd.many?'<small>?</small><small>?</small><small>?</small>':'?'}</div>`);});
    if(isA(S.hl))add(bbBub(S.hl,330,230,{fs:40,tx:60}));
    if(S.cfr!=null&&!S.cards[S.cfr].open)add(bbSent(`What ${GAP}?`));
    if(S.cfr!=null&&S.cards[S.cfr].open){const cd=S.cards[S.cfr];add(bbSent(QW[qOf(cd.far,cd.many)]+' '+ansOf(cd.v,cd.many)));}
  }else if(n===6){
    add(bbFig(face(cast[0],'happy'),1450,840,360));
    const start=[60,420],river=[700,470],dests={zoo:[1180,250],park:[1180,520]};
    add(`<div class="spot" style="left:${start[0]}px;top:${start[1]}px">${U8.svg('store')}</div>`);
    Object.keys(dests).forEach(d=>add(`<div class="spot${S.dest===d?' hl':''}" style="left:${dests[d][0]}px;top:${dests[d][1]}px" data-act="d:${d}">${U8.svg(d)}</div>`));
    [0,1].forEach(i=>{const v=S.legs[i];add(`<div class="spot" style="left:${i?900:380}px;top:${i?160:230}px;width:150px;height:150px;border-radius:26px;padding:6px;background:${v?'#fff':'rgba(255,255,255,.6)'}"><div style="font:700 40px Fredoka;color:#16223F;position:absolute;left:-14px;top:-22px;background:#FFC83D;border:4px solid #1A1A1A;border-radius:50%;width:54px;height:54px;display:grid;place-items:center">${i+1}</div>${v?U8.svg(vkey(v)):''}</div>`);});
    ALLV.forEach((v,i)=>add(`<div class="spot${S.legs.includes(v)?' hl':''}" style="left:${300+i*190}px;top:680px;width:170px;height:120px;border-radius:24px;padding:8px;z-index:4" data-act="lg:${v}">${U8.svg(vkey(v))}</div>`));
    const P=[start,river,S.dest?dests[S.dest]:river][S.tp],F=[start,river,S.dest?dests[S.dest]:river][S.tpf];
    const v=S.legs[Math.max(0,S.tp-1)]||'bus';const mv=S.tp!==S.tpf&&fresh('tp'+S.tp+S.dest+S.legs.join());
    add(`<div class="mk2${mv?' mv':''}" style="left:${P[0]+20}px;top:${P[1]+40}px;--fx:${F[0]-P[0]}px;--fy:${F[1]-P[1]}px">${U8.svg(vkey(v))}</div>`);
    const ps=t=>bbSent(t).replace('class="bbs"','class="bbs" style="top:130px;bottom:auto;left:40px;transform:none;font-size:44px"');
    if(S.said)add(ps(`A ${S.legs[0]||'___'} and a ${S.legs[1]||'___'}.`));
    else if(S.dest)add(ps(`How do we get to the ${S.dest}?`));
  }
}
function sayL(c,k){set({hl:k});sayLine(c,k,{nb:1});}
// A listening clue shows in the top bar, never over the cards.
function bbQ(){return S.clue&&SLIDES[S.slide].n===2&&LINES['find_'+S.clue]?{t:LINES['find_'+S.clue].t,k:'ask'}:null;}
function afterRender(n){bbAfter(n);playFx();}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='v')goV(k);
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else if(!S.quiz){set({hl:k});word('w_'+k);setTimeout(()=>fx(VSND[k]),600);}}
  if(n===5&&t==='qc'){set({cfr:+k});fire({t:'shake',sel:'#qc'+k});} // tapping alone never turns it
  if(n===6&&t==='d')set({dest:k});
  if(n===6&&t==='lg'){const l=S.legs.includes(k)?S.legs.filter(x=>x!==k):S.legs.concat([k]).slice(-2);set({legs:l,tp:0,tpf:0});}
  if(n===7&&t==='rk')set({rk:k,rfr:0});
}
function onDone(m){}
function goV(v){const g=Object.assign({},S.go);g[v]=(g[v]||0)+1;set({go:g,hl:v});fx(VSND[v]);setTimeout(()=>word('w_'+v),900);}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:'"What can you see? How do we get there?"',q:1,f:()=>word('n_how'),m:'Accept any word, sound or pointing'},
    {l:'Make one go (or the child taps one)',btns:VEH.map(v=>({t:v,on:S.hl===v,f:()=>goV(v)}))},
    {l:`${N}: "Look!"`,f:()=>sayL(c,'look')},
    {l:`${N}: "Wow!"`,f:()=>sayL(c,'wow')},
    {l:'All back',f:()=>set({go:{},hl:null})}];
  if(n===2)return[
    {l:'Play a word (and its sound)',btns:ALLV.map(v=>({t:'▶ '+v,on:S.hl===v,f:()=>{set({hl:v,clue:null,quiz:0});word('w_'+v);setTimeout(()=>fx(VSND[v]),600);}}))},
    {l:'Mix it up: "Find the …" (words hide)',btns:[{t:'Random',hot:1,f:()=>{const v=pick(ALLV.filter(x=>x!==S.res));set({clue:v,res:null,hl:null,quiz:1,rv:0});word('find_'+v);}}].concat(ALLV.map(v=>({t:v,on:S.clue===v,q:1,f:()=>{set({clue:v,res:null,hl:null,quiz:1,rv:0});word('find_'+v);}})))},
    {l:S.clue?`Waiting: the clue is "${S.clue}"`:S.res?`Found: ${S.res} ✓ Now they say it`:'Give a clue',note:S.res?'"What\'s this?" Wait for the word.':'Wrong taps shake. Replay the clue if needed.'},
    {l:'They said it ✓ show the word',f:()=>{if(S.res){set({rv:1});word('w_'+S.res);}}},
    {l:'Not yet: play the word, they try again',f:()=>{if(S.res)word('w_'+S.res);}},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3){const [a,b]=cast,m=MODEL[S.mk],ak=(m.many?'ap_':'a_')+m.v;return[
    {l:'Example',btns:Object.keys(MODEL).map(k=>({t:`${k} (${MODEL[k].far?'far':'near'})`,on:S.mk===k,f:()=>set({mk:k,mfr:0})}))},
    {l:`▶ Play the talk: ${nm(a)} asks, ${nm(b)} answers`,q:1,f:()=>{(async()=>{const t=++seqTok;set({mfr:1});const pt=m.far&&CH[a].poses.point;if(pt)fire({t:'pose',c:a,pose:'point'});sayL(a,'q_'+S.mk);await waitDone(a,'q_'+S.mk);if(t!==seqTok)return;if(pt)fire({t:'pose',c:a,pose:'point'});await wait(300);set({mfr:2});sayL(b,ak);})();}},
    {l:`Another answer: ${nm(b)} "${LINES['alt_'+S.mk].t}"`,f:()=>{set({mfr:0});sayL(b,'alt_'+S.mk);}},
    {l:'One line at a time',btns:[{t:`${nm(a)}: ${QW[S.mk]}`,f:()=>{set({mfr:1});sayL(a,'q_'+S.mk);}},{t:`${nm(b)}: ${LINES[ak].t}`,f:()=>{set({mfr:2});sayL(b,ak);}}]},
    {l:`Child's turn: ${nm(a)} asks, frame for the answer`,q:1,f:()=>{set({mfr:3});sayL(a,'q_'+S.mk);}},
    {l:'They said it ✓ show the answer',f:()=>{set({mfr:2});fire({t:'celebrate'});}},
    {l:'Not yet: model once, they try again',f:()=>{set({mfr:3});word('m_'+ak);}}];}
  if(n===4){const q=qOf(S.gfar,S.gmany),ak=(S.gmany?'ap_':'a_')+S.gv;return[
    {l:'Vehicle',btns:[{t:'Random',hot:1,f:()=>set({gv:pick(ALLV.filter(v=>v!==S.gv)),gfar:rnd(0,1),gmany:rnd(0,1),gfr:0})}].concat(ALLV.map(v=>({t:v,on:S.gv===v,f:()=>set({gv:v,gfr:0})})))},
    {l:'Where? How many?',btns:[{t:'near',on:!S.gfar,f:()=>set({gfar:0,gfr:0})},{t:'far',on:!!S.gfar,f:()=>set({gfar:1,gfr:0})},{t:'one',on:!S.gmany,f:()=>set({gmany:0,gfr:0})},{t:'many',on:!!S.gmany,f:()=>set({gmany:1,gfr:0})}]},
    {l:`${N}: "${QW[q]}"`,q:1,f:()=>{set({gfr:1});sayL(c,'q_'+q);}},
    {l:`They answered ✓ show "${ansOf(S.gv,S.gmany)}"`,f:()=>{set({gfr:2});fire({t:'celebrate'});}},
    {l:'Not yet: model once, they try again',f:()=>{set({gfr:1});word('m_'+ak);}},
    {l:`Swap: the child asks "${QW[q]}" (frame)`,f:()=>set({gfr:3})},
    {l:`They asked ✓ ${N} answers`,f:()=>{set({gfr:2});sayL(c,ak);}}];}
  if(n===5){const i=S.cfr,cd=i!=null?S.cards[i]:null,done=S.cards.every(x=>x.open);return[
    {l:'Card (or the child taps one)',btns:S.cards.map((x,j)=>({t:`${j+1}: ${x.far?'far':'near'}, ${x.many?'many':'one'}${x.open?' ✓':''}`,on:i===j,f:()=>set({cfr:j})}))},
    {l:cd?(cd.open?`Open: ${ansOf(cd.v,cd.many)}`:`Waiting: "${QW[qOf(cd.far,cd.many)]}" (it's ${cd.many?PLV[cd.v]:AA(cd.v)})`):`Ride to find: ${S.ride}`,note:cd&&!cd.open?'Tapping the card only shakes it.':''},
    {l:'"Ask me!"',q:1,f:()=>word('n_ask')},
    {l:'They asked ✓ turn it + Leo answers + star',hot:1,f:()=>{if(!cd||cd.open)return;const cs=S.cards.map((x,j)=>j===i?Object.assign({},x,{open:1}):x);const hit=cd.v===S.ride;
      set({cards:cs,stars:Math.min(8,S.stars+1),rfound:S.rfound||(hit?1:0)});fx(VSND[cd.v]);
      (async()=>{const t=++seqTok;const ak=(cd.many?'ap_':'a_')+cd.v;sayL(c,ak);await waitDone(c,ak);if(t!==seqTok)return;await wait(300);if(hit){sayL(c,'myride');fire({t:'celebrate'});}else sayL(c,'again');})();}},
    {l:'Not yet: model the question, they try again',f:()=>{if(cd)word('nq_'+qOf(cd.far,cd.many));}},
    {l:done||S.rfound?'New round (new ride, new cards)':'New round',hot:done||!!S.rfound,f:()=>set({cards:newCards(),ride:pick(VEH),rfound:0,cfr:null})},
    {l:'New game',f:()=>set({cards:newCards(),ride:pick(VEH),rfound:0,cfr:null,stars:0})}];}
  if(n===6)return[
    {l:'"Where do you want to go?"',q:1,f:()=>word('n_where'),m:'The child taps the zoo or the park'},
    {l:'Place',btns:['zoo','park'].map(d=>({t:d,on:S.dest===d,f:()=>{set({dest:d});word('n_'+d);}}))},
    {l:'"Choose two. How do you get there?"',q:1,f:()=>word('n_two'),m:'The child taps two (or you do)'},
    {l:'Transportation',btns:ALLV.map(v=>({t:v,on:S.legs.includes(v),f:()=>{const l=S.legs.includes(v)?S.legs.filter(x=>x!==v):S.legs.concat([v]).slice(-2);set({legs:l,tp:0,tpf:0});}}))},
    {l:'Ask about their choice',btns:[{t:"What's that?",q:1,f:()=>word('nq_that')},{t:'What are those?',q:1,f:()=>word('nq_those')}]},
    {l:'They told you ✓ show their plan',f:()=>{set({said:1});fire({t:'celebrate'});}},
    {l:'▶ Go! (step by step)',hot:1,f:()=>{if(S.tp>=2)return;if(S.tp===0)word('n_go');set({tpf:S.tp,tp:S.tp+1});if(S.legs[S.tp])fx(VSND[S.legs[S.tp]]);}},
    {l:'Plan a new trip',f:()=>set({dest:null,legs:[],tp:0,tpf:0,said:0})}];
  return[];
}

/* ---------- Basic style header + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={"1": ["look", "Look outside! What can you see?"], "2": ["listen", "Listen and say. Do the action."], "3": ["listen", "Near or far? Listen, then you say it."], "4": ["talk", "What's this? What's that? Answer, then ask."], "5": ["play", "Find my ride! Ask the right question."], "6": ["talk", "Plan a trip! Choose a place and two rides."], "7": ["review", "Look what you can do! Ask and answer."]};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,stepsAll(n));}
