// SEARCH: An interactive online English lesson for young children: outdoor activities (play soccer, jump rope, fly a kite, ride a bike), I can ride a bike. I can't fly a kite. What about you?, an Action Coach game where the child's spoken sentence makes the character move, a plan-our-playtime challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u5l2',title:"Let's Play Outside",num:2};
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  letsplay:{t:"Let's play outside!",f:'excited'},whatabout:{t:'What about you?',q:1},oops:{t:'Oops!',f:'surprised'},itsok:{t:"That's OK!",f:'happy'},look:{t:'Look!',f:'excited'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_whatdo:{t:'What can they do at the park?',q:1,who:'narr'},n_whatabout:{t:'What about you?',q:1,who:'narr'},n_coach:{t:"You're the coach! What can you do?",q:1,who:'narr'},
  n_plan:{t:"Let's plan our playtime!",who:'narr'},
};
ACTS.forEach(k=>{const w=PWD(k);
  LINES['can_'+k]={t:`I can ${w}.`,r:1,f:'happy'};LINES['cant_'+k]={t:`I can't ${w}.`,r:1,f:'ok'};
  LINES['w_'+k]={t:w,who:'narr'};LINES['find_'+k]={t:`Show me: ${w}!`,q:1,who:'narr'};
  LINES['mc_'+k]={t:`I can ${w}.`,who:'narr'};LINES['mn_'+k]={t:`I can't ${w}.`,who:'narr'};
});
const LINE_ORDER=['hello','letsplay','can_bike','cant_kite','whatabout','oops','itsok','look','wow','cool','great','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['alex'],2:['isla'],3:['alex'],4:['zoe'],5:['leo'],6:['isla'],7:['alex'],8:['isla','alex','leo','zoe']};
// The characters' own (pretend) abilities: nobody can do everything.
const CAN={alex:{soccer:'y',rope:'n',kite:'y',bike:'y'},zoe:{soccer:'n',rope:'y',kite:'y',bike:'y'},isla:{soccer:'y',rope:'y',kite:'n',bike:'n'},leo:{soccer:'y',rope:'n',kite:'n',bike:'y'}};
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,quiz:0,clue:null,res:null,rv:0,
  ak:null,amark:{},fr:0,ck:null,cv:null,
  zk:null,zmark:{},kmark:{},zfr:0,
  gk:null,gv:null,gstate:0,stars:0,gid:0,
  me:{},you:{},plan:[],
  rk:null,rv2:null,rq:false});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:"Let's play outside!",stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'Alex: "Let\'s play outside!" "What can they do at the park?" Accept pointing, mime, any words. Tap things to light them up.',does:'Points, mimes, names things.',goal:'Curious about playing outside.',
  br:[['Says "ball"','"Yes! A ball! Play soccer!" Kick gesture.'],['Mimes','"Yes! Ride a bike!" Copy the mime.'],['Points','Light it up and play the words.'],['No answer','Alex: "Look!" Light one up.']],
  tips:['No teaching yet. Mimes are great.']},
 {n:2,title:'Outdoor fun',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Play each action and do the gesture together. Then mix it up: "Show me: fly a kite!" The words hide. The child finds it, does the gesture and says it.',does:'Listens, finds, mimes and says the action.',goal:'Recognizes and says the four actions.',
  br:[['Finds it and says it','"Yes! Fly a kite!" Next one.'],['Says only "bike"','"Ride a bike!" Model the whole phrase.'],['Finds the wrong one','"That\'s jump rope. Show me: ride a bike!"'],['No answer','Do the gesture. Wait.']],
  tips:['Gestures: kick (play soccer), jump (jump rope), hold up a string (fly a kite), hands on handlebars (ride a bike).']},
 {n:3,title:"I can… I can't…",stage:'Stage 3 · Language model · 4 min',min:4,slots:1,
  say:'Alex: "I can ride a bike." (tick) "I can\'t jump rope." (cross) "What about you?" Then the child chooses an action and a tick or cross and says it.',does:'Says "I can ___." or "I can\'t ___."',goal:'Hears and says "I can ___." and "I can\'t ___."',
  br:[['Says "Bike."','"I can ride a bike!" Model the whole phrase.'],['Says "I can bike."','"I can ride a bike!" Recast, celebrate.'],['Says a full sentence','Celebrate. Next action.'],['No answer','Show the frame. Offer tick or cross.']],
  tips:['"Can\'t" is fine and normal. Alex can\'t do everything either.','Real or pretend answers are both fine.']},
 {n:4,title:'What about you?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Zoe says what she can or can\'t do, then "What about you?" The child answers for each action. Then swap: the child goes first and asks Zoe "What about you?"',does:'Answers, then asks "What about you?"',goal:'Answers and asks "What about you?" with own choices.',
  br:[['Says "I can too!"','"Me too!" Accept it. Model "I can play soccer."'],['Says "No."','"You can\'t fly a kite. That\'s OK!" Model, no pressure.'],['Asks "What about you?"','Zoe answers at once. Praise the question.'],['No answer','Tick or cross choice. Model once.']],
  tips:['Never push for the truth. Pretend answers are fine.','The board shows Zoe\'s row and the child\'s row.']},
 {n:5,title:'Action Coach',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'The child is the coach. They choose an action and say "I can ride a bike!" (or "I can\'t…"). Only then Leo moves. Tapping a card only picks it.',does:'Says a can/can\'t sentence to make Leo move.',goal:'Says a full can/can\'t sentence.',
  rules:'Rule: say the sentence, then Leo moves.',
  br:[['Says "I can ride a bike!"','Leo rides! Star.'],['Says "I can\'t fly a kite."','Leo tries. "Oops! That\'s OK!" Star too.'],['Says only "bike"','Not yet: model "I can ride a bike!" Try again.'],['No answer','Point to a card. Offer tick or cross.']],
  tips:['Can and can\'t both earn the star. It\'s about saying it.','6 stars finishes the game.']},
 {n:6,title:'Playtime Plan',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'"Let\'s plan our playtime!" Take turns: the child says what they can do and asks you "What about you?" You answer. Together choose two things for playtime.',does:'Talks about abilities, asks you, chooses a plan.',goal:'A real exchange about what we can do, ending in a plan.',
  br:[['Says "I can ___. What about you?"','Answer truthfully or pretend. "Me too! Let\'s add it!"'],['Says "I can\'t ___."','"That\'s OK! What can you do?"'],['Asks you first','Great! Answer, then "What about you?"'],['Only taps','"What can you do?" Wait. Offer a choice.']],
  tips:['Their plan, their choice. Any two activities.','Mark both rows as you talk.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'The child chooses one action and tells you "I can…" or "I can\'t…", then asks you "What about you?" Praise saying it and asking.',does:'Says one sentence and asks one question.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the communication, never the ability.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes play soccer, jump rope, fly a kite, ride a bike','Says the whole action phrase','Says "I can ___." / "I can\'t ___."','Asks "What about you?"','Talks and plans in the challenge'];
const WORD_LIST=ACTS.map(PWD).concat(['I can ___.',"I can't ___.",'What about you?']);
const GUIDE=GUIDE_U5;
const RECAP=[{k:'bike',t:'Named actions'},{k:'can',t:'Said "I can / I can\'t"'},{k:'ask',t:'Asked "What about you?"'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Action (or the child taps one)',btns:ACTS.map(k=>({t:PWD(k),on:S.rk===k,f:()=>set({rk:k,rv2:null})}))},
  {l:'Their sentence',btns:[{t:'✓ I can',on:S.rv2==='y',f:()=>set({rv2:'y'})},{t:'✗ I can\'t',on:S.rv2==='n',f:()=>set({rv2:'n'})}]},
  {l:'Not yet: model it once',f:()=>{if(S.rk&&S.rv2)word((S.rv2==='y'?'mc_':'mn_')+S.rk);}},
  {l:'Question frame "What about you?"',f:()=>set({rq:!S.rq}),on:S.rq},
  {l:`They asked ✓ ${N} answers`,f:()=>{if(S.rk)sayL(c,(CAN[c][S.rk]==='y'?'can_':'cant_')+S.rk);}}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);},seqL=(c,ks)=>ks.forEach((k,i)=>setTimeout(()=>sayL(c,k),i*1800));
const SKY='#E3F3FF',GRASS='#A6D97E';
const pcard=(k,x,y,w,h,o)=>bbCard(k,x,y,w,h,Object.assign({html:PK(k),t:PWD(k)},o||{}));
const sent=(k,v)=>v==='y'?`I can ${PWD(k)}.`:`I can't ${PWD(k)}.`;
function mark(v,x,y,s){if(!v)return '';return `<div class="mark" style="left:${x}px;top:${y}px${s?';width:'+s+'px;height:'+s+'px':''}">${PK(v==='y'?'can':'cant')}</div>`;}
function cvBtns(x,y,cur,act){return ['y','n'].map((v,i)=>`<div class="pp${cur===v?' hl':''}" style="left:${x+i*150}px;top:${y}px;width:120px;height:120px" data-act="${act}:${v}">${PK(v==='y'?'can':'cant')}</div>`).join('');}
const chipL=(t,x,y)=>`<div style="position:absolute;left:${x}px;top:${y}px;z-index:6;background:#fff;border:4px solid #16223F;border-radius:99px;padding:2px 22px;font:700 32px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap">${T(t)}</div>`;
// Where each activity sits in the park (slide 1).
const ASPOT={soccer:{x:60,y:420,w:330},rope:{x:420,y:440,w:250},kite:{x:520,y:140,w:260},bike:{x:820,y:420,w:330}};
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,SKY,GRASS);
  add(bbFig(face(cast[0],'excited'),30,860,520));
  if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
  ACTS.forEach((k,i)=>add(pcard(k,520+i*260,160,235,230,{on:S.rk===k,act:'rk:'+k,fs:30})));
  add(cvBtns(520,420,S.rv2,'rv'));
  if(S.rq)add(bbPill('What about you?',580,46,520));
  if(S.rk&&S.rv2)add(bbSent(sent(S.rk,S.rv2)));
}
function renderSlide(n,add,makeFig,cast,nm){
  if(n===1)parkBg(add,{sun:false});else bbRoom(add,SKY,GRASS);
  if(n===1){
    ACTS.forEach(k=>{const p=ASPOT[k];add(pk(k,p.x,p.y,p.w,{hl:S.hl===k,attr:`data-act="p:${k}"`}));});
    add(bbFig(face(cast[0],'happy'),1250,860,540));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],180));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),30,860,520));
    if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
    ACTS.forEach((k,i)=>add(pcard(k,500+(i%2)*540,150+Math.floor(i/2)*290,500,265,{on:S.hl===k,ok:S.res===k,hid:S.quiz&&!(S.res===k&&S.rv),id:'c_'+k,act:'c:'+k})));
  }else if(n===3){
    add(bbFig(face(cast[0],'happy'),30,860,520));
    if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80,fs:36}));
    ACTS.forEach((k,i)=>{add(pcard(k,540+i*260,170,235,235,{on:S.ak===k||S.ck===k,act:'ck:'+k,fs:30}));add(mark(S.amark[k],540+i*260+165,130,80));});
    if(S.fr===1)add(cvBtns(540,440,S.cv,'cv'));
    if(S.fr===1)add(bbSent(S.cv==='n'?`I can't ${GAP}.`:`I can ${GAP}.`));
    if(S.fr===2&&S.ck&&S.cv)add(bbSent(sent(S.ck,S.cv)));
    if(S.fr===3)add(bbSent('What about you?'));
  }else if(n===4){
    add(bbFig(face(cast[0],'happy'),1280,860,520));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],160,{fs:36}));
    const rows=[[S.zmark,CH[cast[0]].name],[S.kmark,nm||'You']];
    add(`<div class="box5" style="left:40px;top:150px;width:1040px;height:440px"></div>`);
    ACTS.forEach((k,i)=>add(pk(k,290+i*200,165,140,{hl:S.zk===k,attr:`data-act="zk:${k}"`})));
    rows.forEach(([m,lab],r)=>{const y=330+r*120;add(chipL(lab,70,y+18));ACTS.forEach((k,i)=>add(mark(m[k],315+i*200,y,90)));});
    if(S.zk&&S.zfr===1){add(cvBtns(60,620,S.kmark[S.zk],'kv'));add(bbPill(S.kmark[S.zk]?sent(S.zk,S.kmark[S.zk]):`I can ${GAP}.`,625,46,380));}
    if(S.zk&&S.zfr===2)add(bbPill('What about you?',625,46,60));
  }else if(n===5){
    add(bbStars(S.stars,6,60,140));
    add(bbFig(face(cast[0],S.gstate===1?(S.gv==='y'?'excited':'surprised'):'happy'),1290,860,480));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],270));
    ACTS.forEach((k,i)=>add(pcard(k,40+i*250,650,225,200,{on:S.gk===k,act:'gk:'+k,fs:26})));
    const k=S.gk,go=S.gstate===1,ok=S.gv==='y',an=go&&fresh('g'+S.gid);
    if(k==='soccer'){add(`<div class="pp" style="left:640px;top:220px;width:320px;height:320px">${PK('goal')}</div>`);add(`<div class="pp${an?(ok?' goal-go':' flop'):''}" style="left:320px;top:${go&&ok?440:450}px;width:150px;height:150px;${go&&ok?'transform:translate(300px,-40px)':''}">${PK('sball')}</div>`);}
    else if(k)add(`<div class="pp${an?(ok?' '+k+'-go':' flop'):''}" style="left:${k==='kite'?560:420}px;top:${k==='kite'?330:240}px;${k==='kite'&&go&&ok?'transform:translate(40px,-180px);':''}width:${k==='bike'?400:320}px;height:${k==='bike'?400:320}px">${PK(k)}</div>`);
  }else if(n===6){
    add(bbFig(face(cast[0],'happy'),1325,860,400));
    add(`<div class="box5" style="left:40px;top:150px;width:760px;height:600px"></div>`);
    add(chipL(nm||'Me',320,165)+chipL('Teacher',520,165));
    ACTS.forEach((k,i)=>{const y=230+i*125;add(pk(k,90,y,115,{attr:`data-act="pl:${k}"`,hl:S.plan.includes(k)}));
      add(mark(S.me[k],360,y+15,90));add(mark(S.you[k],560,y+15,90));});
    add(`<div class="box5 hl" style="left:850px;top:150px;width:450px;height:600px"><div class="tl">Our playtime</div></div>`);
    S.plan.forEach((k,i)=>add(pk(k,950,200+i*270,250,{lab:1,pop:'plan'+k,attr:`data-act="pl:${k}"`})));
  }
}
function bbQ(){const n=SLIDES[S.slide].n;
  if(n===2&&S.clue)return{t:`Show me: ${PWD(S.clue)}!`,k:'ask'};
  if(n===5&&S.gk&&S.gstate===0)return{t:`Say "I can…" or "I can't…"`,k:'ask'};
  if(n===5&&S.gk&&S.gstate===1&&S.gv)return{t:sent(S.gk,S.gv),k:'praise'};
  return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='p'){set({hl:k});word('w_'+k);}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else{set({hl:k});word('w_'+k);}}
  if(n===3&&t==='ck')set({ck:k,fr:S.fr===2?1:S.fr||1});
  if(n===3&&t==='cv')set({cv:k});
  if(n===4&&t==='zk')set({zk:k,zfr:0});
  if(n===4&&t==='kv'&&S.zk){const m=Object.assign({},S.kmark);m[S.zk]=k;set({kmark:m});}
  if(n===5&&t==='gk')set({gk:k,gv:null,gstate:0});
  if(n===6&&t==='pl')set({plan:S.plan.includes(k)?S.plan.filter(x=>x!==k):S.plan.length<2?S.plan.concat([k]):S.plan});
  if(n===7&&t==='rk')set({rk:k});
  if(n===7&&t==='rv')set({rv2:k});
}
function onDone(m){}
function setMark(o,k,v){const m=Object.assign({},S[o]);m[k]=m[k]===v?undefined:v;const s={};s[o]=m;set(s);}
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:`${N}: "Let's play outside!"`,f:()=>sayL(c,'letsplay')},
    {l:'"What can they do at the park?"',q:1,f:()=>word('n_whatdo'),m:'Accept pointing, mime, any words'},
    {l:'Light up and play the words',btns:ACTS.map(k=>({t:'▶ '+PWD(k),on:S.hl===k,f:()=>{set({hl:k});word('w_'+k);}}))},
    {l:`${N}: "Look!"`,f:()=>sayL(c,'look')},
    {l:'Lights off',f:()=>set({hl:null})}];
  if(n===2)return[
    {l:'Play an action (lights it up)',btns:ACTS.map(k=>({t:'▶ '+PWD(k),on:S.hl===k&&!S.quiz,f:()=>{set({hl:k,clue:null,quiz:0});word('w_'+k);}}))},
    {l:'Mix it up: "Show me: …" (words hide)',btns:[{t:'Random',hot:1,f:()=>{const k=pick(ACTS.filter(x=>x!==S.res));set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}}].concat(ACTS.map(k=>({t:PWD(k),on:S.clue===k,q:1,f:()=>{set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}})))},
    {l:S.clue?`Waiting: "${PWD(S.clue)}"`:S.res?`Found: ${PWD(S.res)} ✓ Now they say it`:'Give a clue',note:S.res?'Wait for the whole phrase. Do the gesture together.':'Wrong taps shake. Replay if needed.'},
    {l:'They said it ✓ show the words',f:()=>{if(S.res){set({rv:1});word('w_'+S.res);}}},
    {l:'Not yet: play it, they try again',f:()=>{if(S.res)word('w_'+S.res);}},
    {l:'Replay the clue',f:()=>{if(S.clue)word('find_'+S.clue);}},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3){const ab=CAN[c]||CAN.alex;return[
    {l:`${N} models (tick or cross appears)`,btns:ACTS.map(k=>({t:`${ab[k]==='y'?'✓':'✗'} ${PWD(k)}`,on:S.ak===k,f:()=>{const m=Object.assign({},S.amark);m[k]=ab[k];set({ak:k,amark:m,fr:0});sayL(c,(ab[k]==='y'?'can_':'cant_')+k);}}))},
    {l:`${N}: "What about you?"`,q:1,f:()=>{set({fr:3});sayL(c,'whatabout');}},
    {l:'Child\'s turn: they tap an action, then ✓ or ✗ (frame shows)',f:()=>set({fr:1,ck:null,cv:null,ak:null})},
    {l:'Their choice',btns:[{t:'✓ can',on:S.cv==='y',f:()=>set({cv:'y',fr:1})},{t:'✗ can\'t',on:S.cv==='n',f:()=>set({cv:'n',fr:1})}].concat(ACTS.map(k=>({t:PWD(k),on:S.ck===k,f:()=>set({ck:k,fr:1})})))},
    {l:'They said it ✓ show the full sentence',f:()=>{if(S.ck&&S.cv){set({fr:2});fire({t:'celebrate'});}},m:S.ck&&S.cv?`"${sent(S.ck,S.cv)}"`:'Pick action + ✓/✗ first'},
    {l:'Not yet: model once, they try again',f:()=>{if(S.ck&&S.cv)word((S.cv==='y'?'mc_':'mn_')+S.ck);}},
    {l:'Clear',f:()=>set({fr:0,ck:null,cv:null,ak:null,amark:{}})}];}
  if(n===4){const ab=CAN[c]||CAN.zoe,k=S.zk;return[
    {l:`${N} says hers, then "What about you?"`,btns:ACTS.map(a=>({t:`${ab[a]==='y'?'✓':'✗'} ${PWD(a)}`,on:k===a,f:()=>{const m=Object.assign({},S.zmark);m[a]=ab[a];set({zk:a,zmark:m,zfr:1});seqL(c,[(ab[a]==='y'?'can_':'cant_')+a,'whatabout']);}}))},
    {l:k?`Child's answer for ${PWD(k)} (or they tap ✓/✗)`:'Pick an action first',btns:k?[{t:'✓ can',on:S.kmark[k]==='y',f:()=>{setMark('kmark',k,'y');set({zfr:1});}},{t:'✗ can\'t',on:S.kmark[k]==='n',f:()=>{setMark('kmark',k,'n');set({zfr:1});}}]:[]},
    {l:'Not yet: model their sentence once',f:()=>{if(k&&S.kmark[k])word((S.kmark[k]==='y'?'mc_':'mn_')+k);}},
    {l:'Swap: the child goes first, then asks. Show "What about you?"',f:()=>set({zfr:2}),on:S.zfr===2},
    {l:`They asked ✓ ${N} answers`,f:()=>{if(k){const m=Object.assign({},S.zmark);m[k]=ab[k];set({zmark:m});sayL(c,(ab[k]==='y'?'can_':'cant_')+k);}}},
    {l:'Clear the board',f:()=>set({zk:null,zmark:{},kmark:{},zfr:0})}];}
  if(n===5){const k=S.gk;return[
    {l:'"You\'re the coach! What can you do?"',q:1,f:()=>word('n_coach')},
    {l:!k?'The child taps an action card':S.gstate===0?`Action: ${PWD(k)}. Waiting for "I can…" or "I can't…"`:`${N} moved ✓ Choose the next action`,note:S.gstate===0&&k?'Tapping the card only picks it.':''},
    {l:`Heard "I can…" ✓ ${N} does it`,f:()=>{if(!k)return;set({gv:'y',gstate:1,stars:Math.min(6,S.stars+1),gid:S.gid+1});fire({t:'celebrate'});}},
    {l:`Heard "I can't…" ✓ ${N} tries: "Oops! That's OK!"`,f:()=>{if(!k)return;set({gv:'n',gstate:1,stars:Math.min(6,S.stars+1),gid:S.gid+1});seqL(c,['oops','itsok']);}},
    {l:'Not yet: model it, they try again',btns:k?[{t:`"I can ${PWD(k)}."`,f:()=>word('mc_'+k)},{t:`"I can't ${PWD(k)}."`,f:()=>word('mn_'+k)}]:[]},
    {l:'Choose an action for them (if needed)',btns:ACTS.map(a=>({t:PWD(a),on:k===a,f:()=>set({gk:a,gv:null,gstate:0})}))},
    {l:'New game',f:()=>set({stars:0,gk:null,gv:null,gstate:0})}];}
  if(n===6)return[
    {l:'"Let\'s plan our playtime!"',f:()=>word('n_plan')},
    {l:'"What about you?"',q:1,f:()=>word('n_whatabout')},
    {l:`Child's row: tap ✓/✗ as they tell you`,btns:ACTS.map(k=>({t:`${S.me[k]==='y'?'✓':S.me[k]==='n'?'✗':'·'} ${PWD(k)}`,f:()=>setMark('me',k,S.me[k]==='y'?'n':'y')}))},
    {l:'Your row (you answer when they ask "What about you?")',btns:ACTS.map(k=>({t:`${S.you[k]==='y'?'✓':S.you[k]==='n'?'✗':'·'} ${PWD(k)}`,f:()=>setMark('you',k,S.you[k]==='y'?'n':'y')}))},
    {l:'Add to "Our playtime" (or the child taps a picture)',btns:ACTS.map(k=>({t:'+ '+PWD(k),on:S.plan.includes(k),f:()=>set({plan:S.plan.includes(k)?S.plan.filter(x=>x!==k):S.plan.length<2?S.plan.concat([k]):S.plan})}))},
    {l:'Plan done ★',f:()=>fire({t:'celebrate'})},
    {l:'Clear',f:()=>set({me:{},you:{},plan:[]})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','What can they do at the park?'],2:['listen','Listen, show me and say!'],3:['listen','I can… I can\'t… What about you?'],4:['talk','What about you?'],5:['play','You\'re the coach! Choose and say.'],6:['talk','Plan our playtime! Choose two.'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
