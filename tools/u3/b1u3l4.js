// SEARCH: An interactive online English lesson for young children: a toy collection (game, marble, puzzle, card), I have one game. I have two cards. How many marbles?, numbers 1 to 12, a toy box reveal, a board game race where a spoken sentence earns the move, a show-me-your-collection challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u3l4',title:"My Toy Collection",num:4};
const ITEMS=['game','marble','puzzle','card'];
const ICOL={game:null,marble:'#2467C9',puzzle:'#29965C',card:'#EF8A68'};
const ic=(k,i)=>k==='marble'?['#2467C9','#E53935','#29965C','#FFC83D','#8E44AD'][(i||0)%5]:ICOL[k];
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  whathave:{t:'What do you have?',q:1},wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  yourturn:{t:"It's your turn.",f:'happy'},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_count:{t:"Let's count!",who:'narr'},n_roll:{t:'Roll the dice!',who:'narr'},
  n_tell:{t:'Tell me about your collection.',q:1,who:'narr'},
};
ITEMS.forEach(k=>{
  LINES['w_'+k]={t:k,who:'narr'};LINES['find_'+k]={t:`Find the ${k}.`,q:1,who:'narr'};LINES['hm_'+k]={t:`How many ${k}s?`,q:1};
  for(let n=1;n<=12;n++)LINES[`ih_${n}_${k}`]={t:`I have ${qty(n,k)}.`,r:1,f:'happy'};
});
['ball','car'].forEach(k=>{LINES['w_'+k]={t:k,who:'narr'};});
const LINE_ORDER=['hello','whathave','hm_card','ih_2_card','ih_1_game','wow','cool','great','metoo','yourturn','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla'],2:['zoe'],3:['alex'],4:['isla','alex'],5:['leo'],6:['zoe'],7:['alex'],8:['isla','alex','leo','zoe']};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const randColl=(lo,hi)=>{const o={};ITEMS.forEach(k=>o[k]=rnd(lo,hi));return o;};
const makeBoard=()=>{const b=[];for(let i=0;i<10;i++)b.push({k:ITEMS[i%4],n:rnd(1,4)});return shuffle(b);};
// Board path: 12 places (0 start, 11 finish), two rows.
const SQ=Array.from({length:12},(_,i)=>i<6?{x:60+i*190,y:200}:{x:60+(11-i)*190,y:450});
const STATE0=()=>({cap:null,lit:null,open:false,hl:null,clue:null,res:null,item:'game',n:2,fr:0,mine:{k:'card',n:1},coll:randColl(1,8),ask:null,
  board:makeBoard(),pos:{s:0,t:0},turn:'you',roll:null,rolls:0,ghost:null,mycol:{},tcoll:randColl(1,6),lids:{},rc:{a:'marble',an:3,b:'card',bn:2},rfr:0,rq:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Collection reveal',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:"\"What can you see?\" Tap a thing to say its word: game, marble, puzzle, card.",does:'Names what they know or points.',goal:"game, marble, puzzle, card",
  br:[["Says \"ball\" or \"car\"", "\"Yes, a ball! And look, marbles!\""], ["Points to a new thing", "\"A puzzle!\""], ["No answer", "Point to one thing and say its word."]],
  tips:["Don't drill yet. Just meet the words."]},
 {n:2,title:'New words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:"Say each word. Then: \"Find the marble.\" The child points and says the word.",does:'Finds the item from a spoken clue and names it.',goal:"game, marble, puzzle, card",
  br:[["Finds it", "\"Yes! A marble!\" Next one."], ["Finds the wrong one", "\"That's a card. Find the marble.\""], ["Says the word first", "Great! Let them give you a clue too."], ["No answer", "Say the word and point together."]],
  tips:['Keep it quick and clear. One clue at a time.']},
 {n:3,title:'I have…',stage:'Stage 3 · Language model · 4 min',min:4,slots:1,
  say:"Read Alex's bubble. Ask \"What do you have?\" The child counts their things and says \"I have ___.\" Tap a box to change it.",does:'Describes the collection: "I have two cards."',goal:"I have one game. / I have two games.",
  br:[["Says \"Two cards.\"", "\"Yes! I have two cards.\""], ["Says \"I have two card.\"", "\"I have two cards! Great!\""], ["Says \"I have two cards.\"", "Celebrate. Tap the box for new things."], ["No answer", "Count together, then point to the sentence."]],
  tips:["Model one and two naturally. No grammar talk."]},
 {n:4,title:'Ask and answer',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:2,
  say:"Read the bubbles. Then the child asks \"How many ___?\" and you answer. Tap a box to change the question.",does:'Asks "How many ___?" and answers by counting.',goal:"How many cards? / I have four cards.",
  br:[["Asks \"How many cards?\"", "Answer at once. Praise the question."], ["Says \"How many?\"", "\"How many cards?\""], ["Answers \"Four.\"", "\"Four cards! Yes!\""], ["No answer", "Point to the sentence and a box."]],
  tips:["Swap roles: you ask, then the child asks."]},
 {n:5,title:'Collection Race',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'Take turns. Roll the dice. Look at the picture where you will land. Say "I have three marbles." The sentence earns the move.',does:'Rolls, counts the picture and says a full sentence to move.',goal:'Says "I have ___." with the right number and plural.',
  rules:'Rule: a spoken sentence earns the move.',
  br:[['Says the full sentence','Move! "Great! It\'s my turn."'],['Says "Three marbles."','"I have three marbles!" Let them try once, then move.'],['Counts wrong','Count together, then move.'],['No answer','Model it once, they repeat, move.']],
  tips:['You play too. Model the sentence on your turns.','The dice only shows 1 to 3 so the game lasts.']},
 {n:6,title:'Show Me Your Collection',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:"The child taps the cards to build a collection and says \"I have…\" You ask \"How many…?\" Then they ask about your boxes. Open a box when they ask.",does:'Presents their collection and asks about yours.',goal:"I have ___. / How many ___?",
  br:[["Says \"I have…\"", "\"Wow! How many marbles?\""], ["Asks \"How many cards?\"", "Open your cards box: \"I have five cards.\""], ["Only taps", "\"Tell me about your collection.\""], ["Asks \"What do you have?\"", "Great! Answer it."]],
  tips:["Your boxes stay closed until the child asks. That is the reason to ask."]},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:"\"Tell me about this collection.\" Then ask \"How many ___?\" Praise them.",does:'Describes the collection and answers a final question.',goal:"I have three marbles.",
  br:[["Does it alone", "\"You did it all by yourself!\""], ["Needs help", "Say it once, then celebrate."]],
  tips:["Praise something specific: \"You asked me how many cards I have!\""]},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Names game, marble, puzzle, card','Says "I have one ___." / "I have two ___s."','Answers "How many ___?" about a collection','Asks "How many ___?"','Describes two groups in their own collection'];
const WORD_LIST=['game','marble','puzzle','card','I have ___.','How many ___?'];
const GUIDE=GUIDE_U3;
const RECAP=[{k:'toybox',t:'Showed a collection'},{k:'marble',t:'Said "I have…"'},{k:'ask',t:'Asked "How many?"'}];
const RECAP_STEPS=(c,N)=>[
  {l:'"Tell me about your collection."',q:1,f:()=>{set({rfr:1});word('n_tell');}},
  {l:'Model it',btns:[[S.rc.a,S.rc.an],[S.rc.b,S.rc.bn]].map(([k,n])=>({t:`I have ${qty(n,k)}.`,f:()=>sayL(c,`ih_${n}_${k}`)}))},
  {l:`${N} asks the final question`,btns:[S.rc.a,S.rc.b].map(k=>({t:`How many ${k}s?`,q:1,f:()=>{set({rfr:2,rq:k});sayL(c,'hm_'+k);}}))},
  {l:'New collection',f:()=>{const [a,b]=shuffle(ITEMS);set({rc:{a,an:rnd(1,6),b,bn:rnd(1,6)},rfr:0});}}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=bbSay,seqL=bbSeq;
const WALL='#FFF1F6';
function itemGroup(k,n,x,y,w,h,o){o=o||{};const per=o.per||Math.min(n,k==='marble'?6:4),rows=Math.ceil(n/per),s=Math.min(w/per,h/rows)*.92;let out='';
  for(let i=0;i<n;i++){const r=Math.floor(i/per),cI=i%per,inRow=Math.min(per,n-r*per);
    out+=`<div class="gi${o.pop&&fresh(o.pop+'_'+i)?' pop':''}" style="left:${x+w/2-inRow*s/2+cI*s}px;top:${y+h/2-rows*s/2+r*s}px;width:${s}px;height:${s}px"${o.attr?' '+o.attr:''}>${CSObj.svg(k,'',ic(k,i))}</div>`;}
  return out;}
function iCard(k,x,y,w,h,o){o=o||{};return bbCard(k,x,y,w,h,{html:CSObj.svg(k,'',ic(k)),t:o.lab===false?'':k,on:o.hl,ok:o.ok,id:o.id,act:o.act,fs:o.fs});}
function pawn(who,p,ghost){const s=SQ[p],off=who==='s'?0:70;
  return `<div class="pawn${ghost?' ghost':''}" style="left:${s.x+4+off}px;top:${s.y-40}px;background:${who==='s'?'#EF8A68':'#2C4A85'}">${who==='s'?`<div style="position:absolute;inset:8px">${STAR}</div>`:'<b style="position:absolute;inset:0;display:grid;place-items:center;color:#fff;font:700 34px Fredoka,system-ui,sans-serif">T</b>'}</div>`;}
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL);
  add(bbFig(face(cast[0],'excited'),20,860,500));
  add(bbLit('n_tell',20,160,{tx:80,fs:34}));
  add(`<div class="tray" style="left:420px;top:250px;width:900px;height:420px"></div>`);
  add(itemGroup(S.rc.a,S.rc.an,440,265,860,190,{pop:'ra'+S.rc.a+S.rc.an}));add(itemGroup(S.rc.b,S.rc.bn,440,465,860,190,{pop:'rb'+S.rc.b+S.rc.bn}));
  add(bbSent(`I have ${GAP}.`));
}
const SPILL=[['game',560,470,190],['marble',820,190,90],['marble',900,240,80],['marble',780,260,80],['puzzle',1040,420,150],['puzzle',1180,500,120],['card',1180,200,130],['card',1290,250,130],['ball',480,240,120],['car',1300,470,170]];
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALL);
  if(n===1){
    add(bbFig(face(cast[0],S.open?'excited':'happy'),30,860,540));
    add(bbLit('n_see',30,160,{tx:80}));
    add(objHtml('toybox',S.open?760:620,S.open?400:230,S.open?260:400,{attr:'id="tbox" data-act="box"',z:2}));
    if(S.open)SPILL.forEach(([k,x,y,w],i)=>add(`<div class="gi${fresh('sp'+i)?' pop':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${w}px;cursor:pointer;animation-delay:${i*.08}s${S.hl===k?';filter:drop-shadow(0 0 10px #EF8A68) drop-shadow(0 0 4px #EF8A68)':''}" data-act="i:${k}">${CSObj.svg(k,'',ic(k,i))}</div>`));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),20,860,500));
    ITEMS.forEach((k,i)=>add(iCard(k,330+i*300,230,270,340,{id:'c_'+k,hl:S.hl===k,ok:S.res===k,act:'c:'+k})));
  }else if(n===3){
    add(bbFig(face(cast[0],'happy'),20,860,500));
    add(bbLit('x',20,150,{tx:80,fs:30,t:`I have ${qty(S.n,S.item)}. What do you have?`}));
    add(`<div class="tray" style="left:420px;top:230px;width:520px;height:400px;cursor:pointer" data-act="a"><div class="tl">${CH[cast[0]].name}</div></div>`);
    add(itemGroup(S.item,S.n,440,250,480,360,{pop:'a'+S.item+S.n,attr:'data-act="a"'}));
    add(`<div class="tray hl" style="left:990px;top:230px;width:560px;height:400px;cursor:pointer" data-act="m"><div class="tl">${T(nm||'You')}</div></div>`);
    add(itemGroup(S.mine.k,S.mine.n,1010,250,520,360,{pop:'m'+S.mine.k+S.mine.n,attr:'data-act="m"'}));
    add(bbSent(`I have ${GAP}.`));
  }else if(n===4){
    const [a,b]=cast;
    add(bbFig(face(a,'happy'),20,860,460)+bbFig(face(b,'happy'),1330,860,460));
    const ak=S.ask||'card';
    add(bbLit('hm_'+ak,20,150,{tx:80,fs:32}));
    add(bbLitR('x',150,{fs:32,t:`I have ${qty(S.coll[ak],ak)}.`}));
    ITEMS.forEach((k,i)=>{const x=410+(i%2)*395,y=180+Math.floor(i/2)*270;
      add(`<div class="tray${(S.ask||'card')===k?' hl':''}" style="left:${x}px;top:${y}px;width:370px;height:240px;cursor:pointer" data-act="ask:${k}"></div>`+itemGroup(k,S.coll[k],x+10,y+10,350,220,{attr:`data-act="ask:${k}"`}));});
    add(bbSent(`How many ${GAP}?`));
  }else if(n===5){
    add(bbTurn(60,640));
    SQ.forEach((s,i)=>{const hl=S.ghost===i;
      if(i===0)add(`<div class="sq start" style="left:${s.x}px;top:${s.y}px">START</div>`);
      else if(i===11)add(`<div class="sq finish" style="left:${s.x}px;top:${s.y}px">${STAR.replace('<svg','<svg style="width:90px;height:90px"')}</div>`);
      else{const b=S.board[i-1];add(`<div class="sq${hl?' hl':''}" style="left:${s.x}px;top:${s.y}px"><span class="no">${i}</span></div>`+itemGroup(b.k,b.n,s.x+12,s.y+18,126,120,{per:2}));}});
    add(pawn('t',S.pos.t));add(pawn('s',S.pos.s));
    if(S.ghost!=null)add(pawn(S.turn==='you'?'s':'t',S.ghost,1));
    add(`<div class="die${S.roll&&fresh('roll'+S.rolls)?' roll':''}" style="left:1180px;top:600px" data-act="roll">${S.roll||'?'}</div>`);
    add(bbFig(face(cast[0],'happy'),1340,860,420));
    if(S.lit)add(bbLitR(S.lit,330,{fs:30}));
    if(S.ghost!=null&&S.board[S.ghost-1])add(bbSent(`I have ${GAP}.`));
  }else if(n===6){
    add(`<div class="tray" style="left:40px;top:180px;width:740px;height:460px"><div class="tl">${T(nm?nm+'\'s collection':'My collection')}</div></div>`);
    ITEMS.forEach((k,i)=>{const c=S.mycol[k]||0;
      if(c)add(itemGroup(k,c,70,195+i*110,Math.min(610,c*104),104,{per:c,attr:`data-act="rm:${k}"`}));
      if(c)add(`<div class="cnt" style="left:700px;top:${215+i*110}px">${c}</div>`);
      add(iCard(k,60+i*180,655,160,95,{lab:false,act:'add:'+k}));});
    add(`<div class="tray" style="left:820px;top:180px;width:740px;height:540px"><div class="tl">Teacher's collection</div></div>`);
    ITEMS.forEach((k,i)=>{const x=845+(i%2)*350,y=205+Math.floor(i/2)*255,op=!!S.lids[k];
      add(`<div class="comp" style="left:${x}px;top:${y}px;width:330px;height:240px;cursor:pointer" data-act="lid:${k}"><div class="lid${op?' open':''}"><b>?</b></div></div>`);
      if(op){add(itemGroup(k,S.tcoll[k],x+12,y+12,306,216,{per:k==='marble'?4:3,pop:'t'+k}));add(`<div class="cnt" style="left:${x+250}px;top:${y+170}px">${S.tcoll[k]}</div>`);}
      else add(`<div data-act="lid:${k}" style="position:absolute;cursor:pointer;left:${x+110}px;top:${y+150}px;width:110px;height:80px;z-index:5;opacity:.9">${CSObj.svg(k,'',ic(k))}</div>`);});
  }
}
function bbQ(){const n=SLIDES[S.slide].n;return n===2&&S.clue?{t:`Find the ${S.clue}.`,k:'ask'}:null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function addMy(k,d){const m=Object.assign({},S.mycol);m[k]=Math.max(0,Math.min(12,(m[k]||0)+d));set({mycol:m});}
function rollDie(){if(S.ghost!=null)return;const who=S.turn==='you'?'s':'t';const r=rnd(1,3);const g=Math.min(11,S.pos[who]+r);set({roll:r,rolls:S.rolls+1,ghost:g});}
function earnMove(){if(S.ghost==null)return;const who=S.turn==='you'?'s':'t';const pos=Object.assign({},S.pos);pos[who]=S.ghost;
  const fin=S.ghost===11;set({pos,ghost:null,turn:fin?S.turn:(S.turn==='you'?'me':'you')});if(fin)fire({t:'celebrate'});}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='box'&&!S.open)set({open:true});
  if(n===1&&t==='i'){set({hl:k});word('w_'+k);}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else{set({hl:k});word('w_'+k);}}
  if(n===5&&t==='roll'&&S.turn==='you')rollDie();
  if(n===6){if(t==='add')addMy(k,1);if(t==='rm')addMy(k,-1);if(t==='lid'){const l=Object.assign({},S.lids);l[k]=!l[k];set({lids:l});}}
  if(n===3&&t==='a'){const i=ITEMS.indexOf(S.item);set(S.n===1?{n:2}:{n:1,item:ITEMS[(i+1)%ITEMS.length]});}
  if(n===3&&t==='m'){const i=ITEMS.indexOf(S.mine.k);set({mine:S.mine.n<4?{k:S.mine.k,n:S.mine.n+1}:{k:ITEMS[(i+1)%ITEMS.length],n:1}});}
  if(n===4&&t==='ask')set({ask:k});
}
function onDone(m){}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:'Open the toy box (or the child taps it)',f:()=>set({open:true}),on:S.open},
    {l:'"What can you see?"',q:1,f:()=>word('n_see'),m:'Accept ball, car, anything'},
    {l:'Play a word (lights it up)',btns:ITEMS.concat(['ball','car']).map(k=>({t:'▶ '+k,on:S.hl===k,f:()=>{set({hl:k});word('w_'+k);}}))},
    {l:`${N} reacts`,row:['wow','cool']},
    {l:'Close the box',f:()=>set({open:false,hl:null})}];
  if(n===2){const left=ITEMS;return[
    {l:'Play a word (lights it up)',btns:ITEMS.map(k=>({t:'▶ '+k,on:S.hl===k,f:()=>{set({hl:k,clue:null});word('w_'+k);}}))},
    {l:'Spoken clue: "Find the …"',btns:[{t:'Random',hot:1,f:()=>{const k=pick(ITEMS.filter(x=>x!==S.res));set({clue:k,res:null,hl:null});word('find_'+k);}}].concat(left.map(k=>({t:k,on:S.clue===k,q:1,f:()=>{set({clue:k,res:null,hl:null});word('find_'+k);}})))},
    {l:S.clue?`Waiting: the clue is "${S.clue}"`:S.res?`Found: ${S.res} ✓ Ask them to say it`:'Give a clue',note:S.res?'"What is it?" Wait for the word.':'Wrong taps shake. Replay the clue if needed.'},
    {l:'Replay the clue',f:()=>{if(S.clue)word('find_'+S.clue);}}];}
  if(n===3)return[
    {l:`${N}: "I have ${qty(S.n,S.item)}."`,f:()=>sayL(c,`ih_${S.n}_${S.item}`)},
    {l:`${N}'s collection`,btns:ITEMS.map(k=>({t:k,on:S.item===k,f:()=>set({item:k})})).concat([1,2].map(x=>({t:String(x),on:S.n===x,f:()=>set({n:x})})))},
    {l:`${N} asks the child: "What do you have?"`,q:1,f:()=>{set({fr:Math.max(1,S.fr)});sayL(c,'whathave');}},
    {l:'Frame for the child',btns:[{t:'Hide',on:!S.fr,f:()=>set({fr:0})},{t:'"I have ___."',on:S.fr===1,f:()=>set({fr:1})},{t:`"I have ${qty(S.mine.n,S.mine.k)}."`,on:S.fr===2,f:()=>set({fr:2})}]},
    {l:'New collection for the child',btns:[{t:'Random',hot:1,f:()=>set({mine:{k:pick(ITEMS),n:rnd(1,2)},fr:0})}].concat(ITEMS.map(k=>({t:k,f:()=>set({mine:{k,n:S.mine.n},fr:0})}))).concat([1,2].map(x=>({t:String(x),on:S.mine.n===x,f:()=>set({mine:{k:S.mine.k,n:x},fr:0})})))},
    {l:`${N} reacts`,row:['great','cool']}];
  if(n===4){const [a,b]=cast;return[
    {l:`${nm(a)} asks "How many …?"`,btns:ITEMS.map(k=>({t:`${k}s?`,q:1,f:()=>{set({ask:k});sayL(a,'hm_'+k);}}))},
    {l:`${nm(b)} answers "I have …"`,btns:ITEMS.map(k=>({t:`${S.coll[k]} ${pl(S.coll[k],k)}`,on:S.ask===k,f:()=>{set({ask:k});sayL(b,`ih_${S.coll[k]}_${k}`);}}))},
    {l:'Now the child asks. Question frame (if needed)',btns:[{t:'Hide',on:!S.fr,f:()=>set({fr:0})},{t:'"How many ___?"',on:S.fr===1,f:()=>set({fr:1})},{t:'Full question',on:S.fr===2,f:()=>set({fr:2})}]},
    {l:`${nm(b)} asks the child to count`,btns:ITEMS.map(k=>({t:`${k}s?`,q:1,f:()=>{set({ask:k});sayL(b,'hm_'+k);}}))},
    {l:'"Let\'s count!"',f:()=>word('n_count')},
    {l:'New collection',f:()=>set({coll:randColl(1,8),ask:null})}];}
  if(n===5){const who=S.turn==='you'?'child':'you';const g=S.ghost!=null?S.board[S.ghost-1]:null;return[
    {l:'Whose turn?',btns:[{t:'Your turn (child)',on:S.turn==='you',f:()=>set({turn:'you',ghost:null})},{t:"Teacher's turn",on:S.turn==='me',f:()=>set({turn:'me',ghost:null})}]},
    {l:`Roll the dice (${who})`,f:rollDie,m:S.turn==='you'?'Or the child taps the dice':''},
    {l:g?`Landing on: ${qty(g.n,g.k)}`:(S.ghost===11?'Landing on: FINISH':'Roll first'),note:g?`Wait for "I have ${qty(g.n,g.k)}."`:'A spoken sentence earns the move.'},
    {l:'Sentence said ✓ Move!',f:earnMove,m:'Only words move the pawn. The dice just picks the picture'},
    {l:'Not yet: stay, model once, let them try again',f:()=>{if(g)sayL(c,`ih_${g.n}_${g.k}`);}},
    {l:'React to what they said',row:['great','cool','wow','metoo']},
    {l:`${N}: "It's your turn."`,f:()=>sayL(c,'yourturn')},
    {l:'New game',f:()=>set({board:makeBoard(),pos:{s:0,t:0},ghost:null,roll:null,turn:'you'})}];}
  if(n===6)return[
    {l:'"Tell me about your collection."',q:1,f:()=>word('n_tell')},
    {l:'Add or take away for the child (if they ask)',btns:ITEMS.map(k=>({t:`+ ${k}`,f:()=>addMy(k,1)})).concat(ITEMS.map(k=>({t:`− ${k}`,f:()=>addMy(k,-1)})))},
    {l:`Their collection: ${ITEMS.filter(k=>S.mycol[k]).map(k=>qty(S.mycol[k],k)).join(', ')||'empty'}`,note:'Ask "How many …?" about what they chose.'},
    {l:'They asked about yours: open that box',btns:ITEMS.map(k=>({t:`${k}s (${S.tcoll[k]})`,on:!!S.lids[k],f:()=>{const l=Object.assign({},S.lids);l[k]=!l[k];set({lids:l});}}))},
    {l:'Your hidden collection (change it)',btns:[{t:'Mix new numbers',f:()=>set({tcoll:randColl(1,6),lids:{}})}]},
    {l:'Start again',f:()=>set({mycol:{},lids:{}})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look',"What's in the toy box?"],2:['listen','Listen and find it!'],3:['talk','What do you have? Say "I have…"'],4:['talk','Ask "How many…?" Then count!'],5:['play','Say "I have…" to move!'],6:['talk','Show me your collection!'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
const BB_INIT={1:{open:true}};
