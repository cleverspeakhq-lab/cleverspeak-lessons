// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): clean up, put away, carry, share, Let's ___. Here you are. Thank you., the four friends tidy the art table together, a Team Tidy game where each job is done only after the child makes a Let's suggestion, a Make a Plan Together conversation, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u2l4',title:"Let's Help Together",num:4};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  s1_i:{t:'The art table is messy.',f:'surprised'},s1_a:{t:"Let's clean up!",f:'excited'},s1_z:{t:'Good idea!',f:'happy'},
  d1:{t:"Let's clean up.",f:'excited'},d2:{t:'OK!',f:'happy'},d3:{t:'Here you are, Alex.',f:'happy'},d4:{t:'Thank you!',f:'excited'},
  d5:{t:"Let's put away the crayons.",f:'happy'},d6:{t:'Here you are.',f:'happy'},d7:{t:'Thank you!',f:'excited'},
  hereyouare:{t:'Here you are.',f:'happy'},thankyou:{t:'Thank you!',f:'excited'},
  n_see:{t:'What can you see?',q:1,who:'narr'},n_do:{t:'What can the friends do?',q:1,who:'narr'},n_what:{t:'What can we do?',q:1,who:'narr'},n_should:{t:'What should we do?',q:1,who:'narr'},
  n_doing:{t:'What are they doing?',q:1,who:'narr'},n_together:{t:'What do you say when you help together?',q:1,who:'narr'},
  w_cleanup:{t:'clean up',who:'narr'},w_putaway:{t:'put away',who:'narr'},w_carry:{t:'carry',who:'narr'},w_share:{t:'share',who:'narr'},
  m_putaway:{t:"Let's put away the crayons.",who:'narr'},m_carry:{t:"Let's carry the box.",who:'narr'},m_share:{t:"Let's share.",who:'narr'},m_cleanup:{t:"Let's clean up.",who:'narr'},
};
const LINE_ORDER=['hello','hereyouare','thankyou','great','goodidea','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla','alex','zoe','leo'],2:['alex'],3:['alex','zoe','leo'],4:['alex'],5:['alex'],6:['isla','alex','leo','zoe'],7:['alex'],8:['isla','alex','leo','zoe']};
const FACE0={1:{isla:'surprised',alex:'excited',zoe:'happy',leo:'happy'}};
const ACT=[{k:'cleanup',t:'clean up',p:'a_cleanup'},{k:'putaway',t:'put away',p:'a_putaway'},{k:'carry',t:'carry',p:'a_carry'},{k:'share',t:'share',p:'a_share'}];
// Team Tidy tasks (manuscript): put away crayons, carry a box, share pencils, clean up table.
const G=[{name:'crayons',k:'putaway',say:"Let's put away the crayons.",before:B2.svg('crayonsFloor'),after:B2.svg('crayons'),lab:'put away ✓'},
  {name:'box',k:'carry',say:"Let's carry the box.",before:B2.svg('cbox'),after:scene([['alex','happy'],['leo','happy']],'cbox',300,300),lab:'carry ✓'},
  {name:'pencils',k:'share',say:"Let's share.",before:B2.svg('sharepencils'),after:scene([['zoe','happy'],['leo','excited']],'sharepencils',300,300),lab:'share ✓'},
  {name:'table',k:'cleanup',say:"Let's clean up.",before:B2.svg('mess'),after:B2.svg('clean'),lab:'clean up ✓'}];
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},cur:null,dr:0,dsaid:0,dopen:[],stars:0,rk:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',tips:['The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Set the scene',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:0,
  say:'Ask: "What can you see?" "What can the friends do?" Invite "Let\'s clean up!"',does:'Says "Clean up", "Help" or "Let\'s clean up."',goal:"Let's clean up.",
  br:[['Says "Clean up."','"Yes! Let\'s clean up!"'],['Says "Messy."','"Yes! The table is messy."'],['No answer','Point to Alex\'s bubble and read it together.']],tips:['No questions about tidying at home.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'Point and say each action. The child says it after you. Then: "What are they doing?"',does:'Says clean up, put away, carry, share.',goal:'clean up, put away, carry, share',
  br:[['Says it','"Yes! Share!" Next one.'],['Acts it, no word','Great! "And the word?"'],['No answer','Two choices: "Carry or share?"']],tips:['Act each word. No extra verbs.']},
 {n:3,title:"Let's clean up!",stage:'Stage 3 · Language in context · 4 min',min:4,slots:0,
  say:'Read the lines. Pause after "Let\'s clean up." so the child says it. Pause after "Here you are." so the child says "Thank you!" Point to the things they share.',does:'Says "Let\'s clean up." and "Thank you!"',goal:"Let's clean up. / Here you are. / Thank you.",
  br:[['Says "Clean up."','"Let\'s clean up!" Model once.'],['Says "Thank you!"','Celebrate.'],['No answer','Point to the line and say it together.']],tips:['No grammar talk about "Let\'s". It is a useful chunk.']},
 {n:4,title:'What can we do?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:'Point to each picture: "What can we do?" The child says "Let\'s put away." "Let\'s carry." "Let\'s share." Then hand over something: "Here you are." The child says "Thank you."',does:'Makes a "Let\'s…" suggestion, says "Thank you."',goal:"Let's put away. / Let's carry. / Let's share.",
  br:[['Says the action','"Yes! Let\'s carry!"'],['Says the full line','Celebrate. Next picture.'],['No answer','"Let\'s…" and wait.']],tips:['"Let\'s" is a starter only if needed. A short action phrase is fine.']},
 {n:5,title:'Team Tidy',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'"What should we do?" The child makes a "Let\'s…" suggestion, then taps the job. After sharing: "Here you are." "Thank you."',does:'Says a "Let\'s…" suggestion to do each job.',goal:"Let's put away the crayons.",
  rules:'Rule: say a "Let\'s…" idea first. A tap alone does nothing.',
  br:[['Says it','Press "They said it", the child taps. Star!'],['Taps first','The card shakes. "What should we do?"'],['Stuck','Two choices: "Carry or share?"']],tips:['A short suggestion is enough.']},
 {n:6,title:'Make a plan together',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'"We can help the friends. What can we do?" The child makes a suggestion. You hand over something: "Here you are." The child says "Thank you." Allow a second idea.',does:'Makes a suggestion and says "Thank you."',goal:"Let's clean up. / Here you are. / Thank you.",
  br:[['Suggests','"Good idea!" then hand something over.'],['Says "Thank you."','Celebrate.'],['No answer','Point to a small picture: "Let\'s…?"']],tips:['More than one idea is right. Keep it a chat.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"What do you say when you help together?" Invite one "Let\'s…" idea and one "Thank you."',does:'Says one suggestion and one polite answer.',goal:"Let's clean up. / Here you are. / Thank you.",
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','"Let\'s…" and wait.']],tips:['Praise working together.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says at least two action phrases','Makes a suggestion: "Let\'s ___."','Says "Here you are."','Says "Thank you."'];
const WORD_LIST=['clean up','put away','carry','share',"Let's ___.",'Here you are.','Thank you.'];
const GUIDE=[['"Clean up!"','"Let\'s clean up!" Accept, then expand.'],['"Let\'s carry."','Perfect! No need for more.'],['"Thanks!"','Perfect natural answer!'],['"Here."','"Here you are." Smile and model.'],['Says it in their language','"Yes! In English: share."'],['Silence or unsure','"Let\'s…" and wait.']];
const RECAP=[{f:['alex','happy'],t:'clean up, put away, carry, share'},{k:'talk',t:"Let's ___."},{k:'heart',t:'Here you are. / Thank you.'}];
const RECAP_STEPS=(c,N)=>[{l:'Light an action as the child says it',btns:ACT.map(a=>({t:a.t,on:S.rk===a.k,f:()=>set({rk:a.k})}))},{l:'"What do you say when you help together?"',q:1,f:()=>word('n_together')}];

/* ---------- student screen ---------- */
function recapStage(add){
  bbRoom(add,WALL2);
  ACT.forEach((a,i)=>add(pcardB(40+i*270,150,250,330,B2.svg(a.p),{t:a.t,on:S.rk===a.k,act:'rk:'+a.k,fs:38})));
  add(bbPill(`Let's ${GAP}.`,530,56,60)+bbPill('Here you are. / Thank you.',640,52,60));
  recapBadgesB(add,1150,160,400);
}
function renderSlide(n,add){
  bbRoom(add,WALL2);
  if(n===1){
    add(prop('mess',560,420,420,{h:330})+prop('cbox',1000,610,150,{z:6}));
    add(figB('isla',60,420)+figB('alex',330,440)+figB('zoe',1160,420)+figB('leo',1380,440));
    add(bbLit('s1_i',30,170,{t:LINES.s1_i.t,tx:120})+bbLit('s1_a',420,290,{t:LINES.s1_a.t,tx:100})+bbLit('s1_z',1130,200,{t:LINES.s1_z.t,tx:110}));
  }else if(n===2){
    ACT.forEach((a,i)=>add(pcardB(40+i*390,150,360,540,B2.svg(a.p),{t:a.t,on:S.cur===a.k,act:'c:'+a.k,fs:50})));
  }else if(n===3){
    add(panel(1,40,140,740,250,scene([['alex','excited'],['isla','happy'],['zoe','happy']],'mess',600,230),false));
    add(panel(2,820,140,740,250,scene([['leo','happy'],['zoe','happy']],'crayons',500,230),false));
    add(chips([['alex','d1'],['isla','d2'],['zoe','d3'],['alex','d4']],40,410,740,38));
    add(chips([['leo','d5'],['zoe','d6'],['leo','d7']],820,410,740,38));
  }else if(n===4){
    [['crayonsFloor','put away'],['cbox','carry'],['sharepencils','share']].forEach(([p],i)=>add(pcardB(60+i*500,150,460,400,B2.svg(p),{t:'',fs:40})));
    add(bbPill('Here you are. / Thank you.',580,48));
    add(bbSent(`Let's ${GAP}.`));
  }else if(n===5){
    gameCards(add,G,{w:350,h:460,fs:40});
  }else if(n===6){
    add(prop('mess',560,380,440,{h:340}));
    add(figB('isla',60,440,{bot:740})+figB('alex',330,460,{bot:740})+figB('zoe',1060,440,{bot:740})+figB('leo',1300,460,{bot:740}));
    ACT.forEach((a,i)=>add(pcardB(1040+i*135,140,120,120,B2.svg(a.p),{t:'',on:S.cur===a.k,act:'c:'+a.k})));
    add(bbSayStrip(["Let's clean up.",'Here you are.','Thank you.']));
  }
}
function bbQ(){if(SLIDES[S.slide].n===5)return gameQ(G,{done:'Great teamwork!',ask:'What should we do?'});return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if((n===2||n===6)&&t==='c')set({cur:S.cur===k&&n===6?null:k});
  if(n===5)gameAct(G,t,k,gOpen);
  if(n===7&&t==='rk')set({rk:k});}
function onDone(m){}
function gOpen(r){if(G[r].k==='share')talk([['zoe','hereyouare'],['leo','thankyou']]);}
const DIA=[['alex','d1'],['isla','d2'],['zoe','d3'],['alex','d4'],['leo','d5'],['zoe','d6'],['leo','d7']];
function stepsFor0(n,c,N){
  if(n===1)return[{l:'Play the lines',btns:chipBtns([['isla','s1_i'],['alex','s1_a'],['zoe','s1_z']])}];
  if(n===2)return[{l:'Say the word',btns:ACT.map(a=>({t:a.t,on:S.cur===a.k,f:()=>{set({cur:a.k});word('w_'+a.k);}}))}];
  if(n===3)return[{l:'Play one line',btns:chipBtns(DIA)},{l:'▶ Play all',f:()=>playAll(DIA)}];
  if(n===5)return gameSteps(G,{intro:{l:'"What should we do?"',q:1,f:()=>word('n_should')},stuck:g=>({l:'Not yet: model it, they try again',f:()=>word('m_'+g.k)}),after:gOpen});
  if(n===6)return[{l:'A friend hands over',btns:[{t:'Zoe: Here you are.',f:()=>sayL('zoe','hereyouare')},{t:'Leo: Here you are.',f:()=>sayL('leo','hereyouare')}]}];
  return[];
}

/* ---------- Basic style + notes panel ---------- */
const BB_TYPE={1:['look','Look at the art table. What can we do?'],2:['listen','Look, listen and say it.'],3:['listen',"Let's clean up! Here you are."],4:['talk','What can we do? Let’s…'],5:['play','Team Tidy! Say it, then tap.'],6:['talk',"Make a plan! Let's…"],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
const BB_INIT={};
