// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): body parts head, hand, arm, leg, My ___ hurts. Are you OK?, Leo bumps his leg while playing and friends check on him, a Careful Observer game where a covered card opens only after the child says what hurts, a Check on a Friend conversation, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u2l1',title:"What Happened?",num:1};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  // Slide 1 (scene)
  s1_isla:{t:'Leo, are you OK?',q:1,f:'worried'},s1_leo:{t:'Oh! My leg hurts.',f:'worried'},s1_alex:{t:'Are you OK, Leo?',q:1,f:'worried'},
  // Slide 3 (dialogue)
  d1:{t:'Are you OK, Leo?',q:1,f:'worried'},d2:{t:'My leg hurts.',f:'worried'},d3:{t:'Oh, Leo. Are you OK?',q:1,f:'worried'},d4:{t:'Yes. My leg hurts.',f:'worried'},
  // characters
  areyouok:{t:'Are you OK?',q:1,f:'worried'},h_hand:{t:'My hand hurts.',f:'worried'},h_arm:{t:'My arm hurts.',f:'worried'},h_leg:{t:'My leg hurts.',f:'worried'},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_who:{t:'Who is sitting down?',q:1,who:'narr'},n_what:{t:'What happened?',q:1,who:'narr'},
  n_what_hurts:{t:'What hurts?',q:1,who:'narr'},n_look:{t:'Look carefully. What hurts?',q:1,who:'narr'},n_onebody:{t:'Can you say one body word?',q:1,who:'narr'},
  w_head:{t:'Head. Can you say head?',q:1,who:'narr'},w_hand:{t:'Hand. Show me your hand.',who:'narr'},w_arm:{t:'Arm. Can you say arm?',q:1,who:'narr'},w_leg:{t:'Leg. Point to your leg.',who:'narr'},
  m_hand:{t:'My hand hurts.',who:'narr'},m_arm:{t:'My arm hurts.',who:'narr'},m_leg:{t:'My leg hurts.',who:'narr'},
};
const LINE_ORDER=['hello','areyouok','h_hand','h_arm','h_leg','great','goodidea','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['leo','isla','alex'],2:['isla'],3:['leo','isla','alex'],4:['alex'],5:['alex'],6:['alex','isla'],7:['leo'],8:['isla','alex','leo','zoe']};
const FACE0={1:{isla:'worried',alex:'worried'},3:{isla:'worried',alex:'worried'}};
// Slide 2 cards: who points to which part
const BODY=[{k:'head',c:'isla'},{k:'hand',c:'alex'},{k:'arm',c:'zoe'},{k:'leg',c:'leo'}];
// Slide 4 + game rounds (manuscript: Alex hand, Isla arm, Leo leg)
const HURT=[{c:'alex',k:'hand'},{c:'isla',k:'arm'},{c:'leo',k:'leg'}];
const G=HURT.map(h=>({name:CH[h.c].name,say:`My ${h.k} hurts.`,c:h.c,k:h.k,
  before:`<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(45deg,#2C4A85 0 26px,#24366E 26px 52px);border-radius:20px">${peekPic(h.c,h.k,260)}</div>`,
  after:bodyPic(h.c,h.k,300,380,{ouch:1,e:'worried'}),lab:`My ${h.k} hurts.`}));
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},cur:null,dr:0,dsaid:0,dopen:[],stars:0,rk:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',tips:['The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Set the scene',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:0,
  say:'Ask: "What can you see?" "Who is sitting down?" "What happened?" Invite the child to ask Leo "Are you OK?"',does:'Says "Leo", "Leg" or "Are you OK?"',goal:'Are you OK? / My leg hurts.',
  br:[['Says "Leo." / "Leg."','"Yes! Leo\'s leg hurts."'],['Points or gestures','Model it: "My leg hurts."'],['No answer','Two choices: "Hand or leg?"']],
  tips:['Accept a gesture or one word. Never ask about a real injury.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'Point and say each word: "Head. Can you say head?" "Hand. Show me your hand." "Arm. Can you say arm?" "Leg. Point to your leg." Then: "Which part hurts in Leo\'s picture?"',does:'Says head, hand, arm, leg. One word is enough.',goal:'head, hand, arm, leg',
  br:[['Says the word','"Yes! Hand!" Next one.'],['Points, no word','"Can you say arm?"'],['No answer','Two choices: "Head or hand?"']],
  tips:['The child does not need to touch their own body.']},
 {n:3,title:'Are you OK?',stage:'Stage 3 · Language in context · 4 min',min:4,slots:0,
  say:'Read the lines. Pause after "Are you OK, Leo?" so the child asks it. Pause after "My leg hurts." so the child answers as Leo. Swap roles once.',does:'Asks "Are you OK?" and answers as Leo.',goal:'Are you OK? / My leg hurts.',
  br:[['Says "Leg."','Great first try. "My leg hurts."'],['Says the full line','Celebrate, swap roles.'],['No answer','Point to the line and say it together.']],
  tips:['No medical advice, no grammar talk.']},
 {n:4,title:'What hurts?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:'Point to each friend: "What hurts?" Model "My hand hurts." "My arm hurts." "My leg hurts." Finish: the child asks one friend "Are you OK?"',does:'Says "My ___ hurts." and "Are you OK?"',goal:'My hand hurts. / My arm hurts. / My leg hurts.',
  br:[['Says the body word','"Yes! My hand hurts."'],['Full sentence','Celebrate. Next friend.'],['No answer','"Hand or arm?"']],
  tips:['Use the sentence at the bottom for the first friend only.']},
 {n:5,title:'Careful Observer',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'"Look carefully. What hurts?" The child looks through the hole and says it. Only then the card opens. Then the child asks "Are you OK?"',does:'Says what hurts, then asks "Are you OK?"',goal:'My hand hurts. / Are you OK?',
  rules:'Rule: say what hurts first. A tap alone does nothing.',
  br:[['Says it','Press "They said it", the child taps the card. Star!'],['Taps first','The card shakes. "What hurts?"'],['Stuck','Two choices: "Hand or arm?"']],
  tips:['Do not reward speed. Wait for the words.']},
 {n:6,title:'Check on a friend',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'The child chooses a friend and asks "Are you OK?" You answer as that friend: Alex "My arm hurts." Isla "My hand hurts."',does:'Asks "Are you OK?" and talks with the friend.',goal:'Are you OK?',
  br:[['Asks "Are you OK?"','Answer as the friend.'],['Says "Arm."','"Yes! My arm hurts."'],['No answer','Point to "Are you OK?"']],
  tips:['Pretend answers only. Do not ask if the child is hurt.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'Praise one thing they did well. "Say one body word." Then "My leg hurts." or "Are you OK?"',does:'Says one body word and one sentence.',goal:'My leg hurts. / Are you OK?',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','Point to a picture.']],tips:['Praise the talking.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says at least two body words','Says "My ___ hurts." with support or alone','Asks "Are you OK?"','Answers "Are you OK?" in a role play'];
const WORD_LIST=['head','hand','arm','leg','My ___ hurts.','Are you OK?'];
const GUIDE=[['"Leg!"','"Yes! My leg hurts." Accept the word, expand it.'],['"My leg hurt."','"My leg hurts." Recast, smile, move on.'],['Points to a body part','"Yes! Hand!" Say the word.'],['Says it in their language','"Yes! In English: arm."'],['Talks about a real injury','Listen kindly, then back to the friends in the book.'],['Silence or unsure','Offer two spoken choices. Wait.']];
const RECAP=[{f:['leo','worried'],t:'head, hand, arm, leg'},{k:'talk',t:'My ___ hurts.'},{k:'heart',t:'Are you OK?'}];
const RECAP_STEPS=(c,N)=>[{l:'Light a body word as the child says it',btns:BODY.map(b=>({t:b.k,on:S.rk===b.k,f:()=>set({rk:b.k})}))},{l:'"Can you say one body word?"',q:1,f:()=>word('n_onebody')}];

/* ---------- student screen ---------- */
function recapStage(add){
  bbRoom(add,WALL2);
  BODY.forEach((b,i)=>add(pcardB(40+i*270,150,250,380,bodyPic(b.c,b.k,180,260),{t:b.k,on:S.rk===b.k,act:'rk:'+b.k,fs:40})));
  add(bbPill(`My ${GAP} hurts.`,580,56,60)+bbPill('Are you OK?',580,56,620));
  recapBadgesB(add,1150,160,400);
}
function renderSlide(n,add){
  if(n===1||n===3)playArea(add);else bbRoom(add,WALL2);
  if(n===1){
    add(prop('ball',230,600,120));
    add(hurtFig('leo','leg',660,440)+figB('isla',1000,420)+figB('alex',1260,440));
    add(bbLit('s1_leo',420,170,{t:LINES.s1_leo.t,tx:260})+bbLit('s1_isla',880,280,{t:LINES.s1_isla.t,tx:150})+bbLitR('s1_alex',170,{t:LINES.s1_alex.t,tx:110}));
  }else if(n===2){
    BODY.forEach((b,i)=>add(pcardB(40+i*390,150,360,560,bodyPic(b.c,b.k,300,440),{t:b.k,on:S.cur===b.k,act:'c:'+b.k,fs:50})));
  }else if(n===3){
    add(prop('ball',60,610,100));
    add(figB('isla',170,400)+hurtFig('leo','leg',440,420)+figB('alex',720,420));
    add(chips([['isla','d1'],['leo','d2'],['alex','d3'],['leo','d4']],990,160,580,42));
    add(bbSent(`Are you OK? / My ${GAP} hurts.`));
  }else if(n===4){
    HURT.forEach((h,i)=>add(pcardB(60+i*500,150,460,560,bodyPic(h.c,h.k,330,440,{ouch:1,e:'worried'}),{t:CH[h.c].name,fs:44})));
    add(bbSent(`My ${GAP} hurts. / Are you OK?`));
  }else if(n===5){
    gameCards(add,G,{h:520,fs:40});
  }else if(n===6){
    add(hurtFig('alex','arm',260,520,{bot:740})+hurtFig('isla','hand',1000,500,{bot:740}));
    add(`<div class="bbz" style="left:600px;top:250px">?</div><div class="bbz" style="left:1360px;top:280px">?</div>`);
    add(bbSayStrip(['Are you OK?','My arm hurts.','My hand hurts.']));
  }
}
function bbQ(){if(SLIDES[S.slide].n===5)return gameQ(G,{done:'Great looking!',ask:'Look carefully. What hurts?'});return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2&&t==='c')set({cur:k});
  if(n===5)gameAct(G,t,k,gOpen);
  if(n===7&&t==='rk')set({rk:k});}
function onDone(m){}
function gOpen(r){const g=G[r];setTimeout(()=>sayL(g.c,'h_'+g.k),700);}
function stepsFor0(n,c,N){
  if(n===1)return[{l:'Play the lines',btns:chipBtns([['isla','s1_isla'],['leo','s1_leo'],['alex','s1_alex']])}];
  if(n===3)return[{l:'Play one line',btns:chipBtns([['isla','d1'],['leo','d2'],['alex','d3'],['leo','d4']])},{l:'▶ Play all',f:()=>playAll([['isla','d1'],['leo','d2'],['alex','d3'],['leo','d4']])}];
  if(n===5)return gameSteps(G,{intro:{l:'"Look carefully. What hurts?"',q:1,f:()=>word('n_look')},
    stuck:g=>({l:'Not yet: model it, they try again',f:()=>word('m_'+g.k)}),after:gOpen});
  if(n===6)return[{l:'Answer as the friend',btns:[{t:'Alex: My arm hurts.',f:()=>sayL('alex','h_arm')},{t:'Isla: My hand hurts.',f:()=>sayL('isla','h_hand')}]}];
  return[];
}

/* ---------- Basic style + notes panel ---------- */
const BB_TYPE={1:['look','Look at Leo. What happened?'],2:['listen','Look, listen and say the word.'],3:['listen','Are you OK? My leg hurts.'],4:['talk','What hurts? Tell me!'],5:['play','Careful Observer! Look, say, then tap.'],6:['talk','Check on a friend. Are you OK?'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
const BB_INIT={};
