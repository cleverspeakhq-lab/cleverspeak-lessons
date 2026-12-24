// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): a social story, Zoe finds a lunchbox and politely checks who owns it, lunchbox, water bottle, pencil case, sticker book, Excuse me. Is this your ___? Yes, it\'s mine! No, it isn't., a Lost and Found game where the owner answers only after the child asks, a Return the Object role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u2l3',title:"The Lost Lunchbox",num:3};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  s1a:{t:'Oh, a lunchbox!',f:'surprised'},s1b:{t:'Whose lunchbox is this?',q:1,f:'ok'},
  st1:{t:'Excuse me, Alex.',f:'happy'},st2:{t:'Is this your lunchbox?',q:1,f:'happy'},st3:{t:"No, it isn't.",f:'ok'},
  st4:{t:'Excuse me, Isla. Is this your lunchbox?',q:1,f:'happy'},st5:{t:"Yes, it's mine!",f:'excited'},st6:{t:'Here you are.',f:'happy'},st7:{t:'Thank you!',f:'excited'},
  yes:{t:"Yes, it's mine!",f:'excited'},no:{t:"No, it isn't.",f:'ok'},foundbook:{t:'I found a water bottle.',f:'surprised'},thankyou:{t:'Thank you!',f:'excited'},
  n_what:{t:'What did Zoe find?',q:1,who:'narr'},n_next:{t:'What can she do next?',q:1,who:'narr'},n_this:{t:'What is this?',q:1,who:'narr'},
  n_first:{t:'What do you say first?',q:1,who:'narr'},n_ask:{t:'Excuse me. Is this your…?',q:1,who:'narr'},
  'w_lunchbox':{t:'lunchbox',who:'narr'},'w_water bottle':{t:'water bottle',who:'narr'},'w_sticker book':{t:'sticker book',who:'narr'},'w_pencil case':{t:'pencil case',who:'narr'},
};
const LINE_ORDER=['hello','yes','no','thankyou','great','goodidea','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['zoe','alex','isla'],2:['zoe'],3:['zoe','alex','isla'],5:['zoe'],6:['zoe'],7:['alex','zoe','leo'],4:['zoe','isla'],8:['zoe'],9:['isla','alex','leo','zoe']};
const FACE0={1:{zoe:'surprised'},7:{alex:'surprised'}};
const OBJ=[{k:'lunchbox',p:'lunchbox'},{k:'water bottle',p:'water bottle'},{k:'pencil case',p:'pencil case'},{k:'sticker book',p:'sticker book'}];
// Story moments (slide 3)
const MOM=[{f:[['zoe','surprised']],p:'lunchbox',l:[['zoe','s1a']]},{f:[['zoe','happy'],['alex','ok']],p:'lunchbox',l:[['zoe','st1'],['zoe','st2'],['alex','st3']]},
  {f:[['zoe','happy'],['isla','excited']],p:'lunchbox',l:[['zoe','st4'],['isla','st5']]},{f:[['zoe','happy'],['isla','excited']],p:'lunchbox',l:[['zoe','st6'],['isla','st7']]}];
const STORY=MOM.slice(1).flatMap(m=>m.l);
// Lost and Found rounds (manuscript): finder, object, the two friends to ask (first one says no), owner.
const RND=[{f:'zoe',o:'lunchbox',ask:['alex','isla'],own:'isla'},{f:'alex',o:'water bottle',ask:['zoe','leo'],own:'zoe'},{f:'isla',o:'sticker book',ask:['zoe','alex'],own:'alex'}];
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},cur:null,pg:0,r:0,dsaid:0,asked:[],won:[],rk:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',tips:['The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Story opening',stage:'Stage 1 · Story opening · 2 min',min:2,slots:0,
  say:'Ask: "What did Zoe find?" "What can she do next?" Let the child guess.',does:'Says "A lunchbox", "Find" or "Ask".',goal:'lunchbox',
  br:[['Says "Lunchbox."','"Yes! A lunchbox!"'],['Guesses an owner','"Maybe! Let\'s see."'],['No answer','Point: "Lunchbox or water bottle?"']],tips:['Do not show who owns it yet.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'Point and say each word. The child says it after you. Then point and ask "What is this?"',does:'Says lunchbox, water bottle, pencil case, sticker book.',goal:'lunchbox, water bottle, pencil case, sticker book',
  br:[['Says it','"Yes! Lunchbox!" Next one.'],['Points, no word','"Can you say pencil case?"'],['No answer','Two choices: "Book or pencil case?"']],tips:['No extra classroom words.']},
 {n:3,title:'The story',stage:'Stage 3 · Story model (part 1) · 2 min',min:2,slots:0,
  say:'Read the story picture by picture. Pause so the child is Zoe: "Is this your lunchbox?" Then the child answers as Alex or Isla.',does:'Asks "Is this your lunchbox?" and answers yes or no.',goal:'Excuse me. / Is this your lunchbox? / Yes, it\'s mine! / No, it isn\'t.',
  br:[['Says "Lunchbox?"','"Is this your lunchbox?" Model once.'],['Joins in','Great! Read it together.'],['No answer','Point to the lines and read again.']],tips:['Read with feeling. Keep yes and no with the right friend.']},
 {n:4,title:'The story (part 2)',stage:'Stage 3 · Story model (part 2) · 2 min',min:2,slots:0,
  say:'Read pictures 3 and 4. Pause so the child is Zoe: "Excuse me, Isla. Is this your lunchbox?" Then the child answers as Isla: "Yes, it\'s mine!"',does:'Asks the question and answers "Yes, it\'s mine!"',goal:'Is this your lunchbox? / Yes, it\'s mine!',
  br:[['Says "Yes!"','"Yes, it\'s mine!" Model once.'],['Joins in','Great! Read it together.'],['No answer','Point to the lines and read again.']],tips:['Keep yes and no with the right friend.']},
 {n:5,title:'Is this your…?',stage:'Stage 4 · Rehearse the exchange · 4 min',min:4,slots:0,
  say:'Point to a thing. The child asks "Excuse me. Is this your water bottle?" You answer "Yes, it\'s mine!" or "No, it isn\'t." Do lunchbox, water bottle, sticker book.',does:'Asks "Is this your ___?"',goal:'Excuse me. Is this your ___?',
  br:[['Asks the question','Answer, then swap roles.'],['Says the thing only','"Is this your sticker book?" Model once.'],['No answer','Point to the sentence.']],tips:['One thing at a time. No "these" or plurals.']},
 {n:6,title:'Lost and Found',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'The child says "Excuse me. Is this your ___?" Then taps a friend. The friend answers. If "No, it isn\'t." ask the other friend. "Yes, it\'s mine!" gives it back.',does:'Asks the question to find each owner.',goal:'Excuse me. Is this your ___?',
  rules:'Rule: ask first. A tap alone does nothing.',
  br:[['Asks','Press "They asked", the child taps a friend.'],['Taps first','The card shakes. "What do you say?"'],['Stuck','Say the thing: "lunchbox…" and wait.']],tips:['A real try at the question is enough.']},
 {n:7,title:'Return the water bottle',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'You are Alex: "I found a water bottle." Ask "What do you say first?" The child asks Zoe or Leo. Answer "No, it isn\'t." then, on the second try, "Yes, it\'s mine!"',does:'Says "Excuse me" and asks the question.',goal:'Excuse me. Is this your water bottle?',
  br:[['Asks','Answer as Zoe or Leo.'],['Forgets "Excuse me"','"What do we say first?"'],['No answer','Point to the words at the bottom.']],tips:['No long talk needed. One polite question is the goal.']},
 {n:8,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"What do you say before you ask someone?" (Excuse me.) Then one question: "Is this your lunchbox?"',does:'Says "Excuse me" and one question.',goal:'Excuse me. / Is this your lunchbox?',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','"Excuse…" and wait.']],tips:['Praise being polite, not only the words.']},
 {n:9,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says at least two object words','Says "Excuse me."','Asks "Is this your ___?"','Answers "Yes, it\'s mine!" or "No, it isn\'t."'];
const WORD_LIST=['lunchbox','water bottle','pencil case','sticker book','Excuse me.','Is this your ___?','Yes, it\'s mine!','No, it isn\'t.'];
const GUIDE=[['"Lunchbox?"','"Is this your lunchbox?" Recast, keep going.'],['"Yes."','"Yes, it\'s mine!" Smile and model.'],['"No."','"No, it isn\'t." Model it.'],['"Is this you lunchbox?"','"Is this your lunchbox?" Recast and go on.'],['Says it in their language','"Yes! In English: sticker book."'],['Silence or unsure','"Excuse me…" and wait.']];
const RECAP=[{f:['zoe','happy'],t:'My school things'},{k:'talk',t:'Excuse me.'},{k:'heart',t:'Is this your ___?'}];
const RECAP_STEPS=(c,N)=>[{l:'Light a thing as the child says it',btns:OBJ.map(o=>({t:o.k,on:S.rk===o.k,f:()=>set({rk:o.k})}))}];

/* ---------- student screen ---------- */
function recapStage(add){
  bbRoom(add,WALL2);
  OBJ.forEach((o,i)=>add(pcardB(40+i*270,150,250,300,B2.svg(o.p),{t:o.k,on:S.rk===o.k,act:'rk:'+o.k,fs:40})));
  add(bbPill('Excuse me. Is this your '+GAP+'?',500,52,40)+bbPill("Yes, it's mine! / No, it isn't.",620,52,40));
  recapBadgesB(add,1150,160,400);
}
function renderSlide(n,add){
  bbRoom(add,WALL2);
  if(n===1){
    add(prop('chair',120,480,220));
    add(figB('zoe',420,440)+prop('lunchbox',620,520,140,{z:6})+figB('alex',960,420)+figB('isla',1240,420));
    add(bbLit('s1a',300,170,{t:LINES.s1a.t,tx:180})+bbLit('s1b',300,290,{t:LINES.s1b.t,tx:180}));
    add(`<div class="bbz" style="left:1180px;top:260px">?</div>`);
  }else if(n===2){
    OBJ.forEach((o,i)=>add(pcardB(40+i*390,150,360,540,B2.svg(o.p),{t:o.k,on:S.cur===o.k,act:'c:'+o.k,fs:52})));
  }else if(n===3||n===4){
    [0,1].forEach(j=>{const i=(n===4?2:0)+j,m=MOM[i],x=120+j*700;
      add(panel(i+1,x,140,660,370,m.f.length>1?scene(m.f,m.p,560,340):sc2(m.f,m.p,560,300),false));
      add(chips(m.l,x,530,660,40));});
  }else if(n===5){
    add(figB('zoe',60,460,{bot:700}));
    ['lunchbox','water bottle','sticker book'].forEach((k,i)=>add(pcardB(420+i*390,150,350,380,B2.svg(k),{t:k,fs:44})));
    add(bbPill(`Excuse me. Is this your ${GAP}?`,560,52,420)+bbSent("Yes, it's mine! / No, it isn't."));
  }else if(n===6){
    const R=RND[Math.min(S.r,RND.length-1)],done=S.won.includes(S.r);
    add(pcardB(40,150,420,480,sc2([[R.f,'happy']],done?null:R.o,380,280),{t:`${CH[R.f].name} found a ${R.o}.`,fs:32}));
    R.ask.forEach((c,i)=>{const a=S.asked.includes(c),own=c===R.own,x=560+i*520;
      add(pcardB(x,150,480,480,sc2([[c,a?(own?'excited':'ok'):'happy']],a&&own?R.o:null,440,300),{t:CH[c].name,ok:a&&own,on:S.dsaid&&!a,act:'a:'+c,id:'a'+c,fs:40}));
      if(a)add(bbLit(own?'yes':'no',x+60,560,{t:own?"Yes, it's mine!":"No, it isn't.",fs:40,tx:150}));});
    add(bbStars(S.won.length,3,1020,680));
    add(`<div class="dots5" style="left:220px;top:700px">${RND.map((x,i)=>`<i class="${i===S.r?'on':''}"></i>`).join('')}</div>`);
  }else if(n===7){
    add(prop('shelf',40,360,300)+figB('alex',380,460,{bot:740})+prop('water bottle',600,450,140,{z:6}));
    add(figB('zoe',900,440,{bot:740})+figB('leo',1220,460,{bot:740}));
    add(bbLit('foundbook',300,170,{t:LINES.foundbook.t,tx:170}));
    add(bbSayStrip(['Excuse me.','Is this your water bottle?','Yes, it\'s mine!']));
  }
}
function bbQ(){if(SLIDES[S.slide].n!==6)return null;if(S.r>=RND.length||S.won.length===RND.length&&S.won.includes(S.r))return S.won.length===RND.length?{t:'Everything is back home!',k:'praise'}:null;
  if(S.won.includes(S.r))return{t:'Here you are! Next one.',k:'praise'};return S.dsaid?{t:'Tap a friend!',k:'ask'}:{t:`Excuse me. Is this your ${RND[S.r].o}?`,k:'ask'};}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2&&t==='c')set({cur:k});
  if(n===6&&t==='a')askFriend(k);
  if(n===8&&t==='rk')set({rk:k});}
function askFriend(c){const R=RND[S.r];if(!R||!S.dsaid||S.asked.includes(c)||S.won.includes(S.r)){fire({t:'shake',sel:'#a'+c});return;}
  const own=c===R.own;set({asked:S.asked.concat([c]),dsaid:0});
  if(own){set({won:S.won.concat([S.r])});fire({t:'celebrate'});}
  setTimeout(()=>sayL(c,own?'yes':'no'),300);}
function onDone(m){}
function stepsFor0(n,c,N){
  if(n===1)return[{l:'Play the lines',btns:chipBtns([['zoe','s1a'],['zoe','s1b']])}];
  if(n===2)return[{l:'Say the word',btns:OBJ.map(o=>({t:o.k,on:S.cur===o.k,f:()=>{set({cur:o.k});word('w_'+o.k);}}))}];
  if(n===3||n===4)return[{l:'Play one line',btns:chipBtns(n===3?MOM[0].l.concat(MOM[1].l):MOM[2].l.concat(MOM[3].l))},{l:'▶ Play the whole story',f:()=>playAll([['zoe','s1a']].concat(STORY))}];
  if(n===6){const R=RND[S.r];return[
    {l:'Round',btns:RND.map((x,i)=>({t:`${i+1}: ${x.o}`,on:S.r===i,f:()=>set({r:i,dsaid:0,asked:[],won:S.won.filter(w=>w<i)})}))},
    ...(R?[{l:`"Excuse me. Is this your ${R.o}?"`,q:1,f:()=>set({cap:{t:`Excuse me. Is this your ${R.o}?`,k:'ask'}})},
      {l:S.dsaid?'Unlocked: the child taps a friend':'They asked ✓ unlock the friends',hot:1,f:()=>set({dsaid:1})},
      {l:'Not yet: say the thing, they try again',f:()=>word('w_'+R.o)},
      ...(S.won.includes(S.r)?[{l:'"Here you are." "Thank you!"',f:()=>sayL(R.own,'thankyou')},{l:S.r<RND.length-1?'Next round →':'All done! ★',f:()=>{if(S.r<RND.length-1)set({r:S.r+1,dsaid:0,asked:[]});}}]:[])]:[])];}
  if(n===7)return[{l:'Answer as the friend',btns:[{t:"Zoe: No, it isn't.",f:()=>sayL('zoe','no')},{t:'Leo: Yes, it\'s mine!',f:()=>sayL('leo','yes')}]}];
  return[];
}

/* ---------- Basic style + notes panel ---------- */
const BB_TYPE={1:['story','Look! What did Zoe find?'],2:['listen','Look, listen and say the word.'],3:['story','Listen to the story. (1)'],4:['story','Listen to the story. (2)'],5:['talk','Excuse me. Is this your…?'],6:['play','Lost and Found! Ask, then tap.'],7:['talk','Alex found a water bottle. Whose is it?'],8:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
const BB_INIT={};
