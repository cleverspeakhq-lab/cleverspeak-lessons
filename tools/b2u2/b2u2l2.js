// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): actions close, pick up, open, fix, Do you need help? Yes, please. No, thank you., Alex drops his crayons and Isla offers help, a Help the Crew game where each mission opens only after the child offers help, an Offer Help role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u2l2',title:"Do You Need Help?",num:2};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  s1_a:{t:'Oh! My crayons!',f:'surprised'},s1_i:{t:'Do you need help?',q:1,f:'happy'},s1_a2:{t:'Yes, please.',f:'happy'},
  d1:{t:'Do you need help?',q:1,f:'happy'},d2:{t:'Yes, please.',f:'happy'},d3:{t:'I can pick up the crayons.',f:'happy'},d4:{t:'Thank you, Isla.',f:'excited'},
  canihelp:{t:'Do you need help?',q:1,f:'happy'},yesplease:{t:'Yes, please!',f:'happy'},nothanks:{t:'No, thank you.',f:'happy'},thankyou:{t:'Thank you!',f:'excited'},needhelp:{t:'Oh! I need help.',f:'worried'},
  n_happened:{t:'What happened?',q:1,who:'narr'},n_isla:{t:'What can Isla say?',q:1,who:'narr'},n_say:{t:'What can you say?',q:1,who:'narr'},n_friend:{t:'What can you say when a friend needs help?',q:1,who:'narr'},
  w_close:{t:'Close. Can you say close?',q:1,who:'narr'},w_pickup:{t:'Pick up. What is Alex doing?',q:1,who:'narr'},w_open:{t:'Open. Show me open.',who:'narr'},w_fix:{t:'Fix. Can you say fix?',q:1,who:'narr'},
  m_canihelp:{t:'Do you need help?',who:'narr'},
};
const LINE_ORDER=['hello','canihelp','yesplease','nothanks','thankyou','great','goodidea','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['alex','isla'],2:['isla'],3:['alex','isla'],4:['alex'],5:['alex'],6:['isla','leo'],7:['isla'],8:['isla','alex','leo','zoe']};
const FACE0={4:{alex:'surprised',zoe:'worried',leo:'worried'},1:{alex:'surprised',isla:'happy'},3:{alex:'happy',isla:'happy'},6:{isla:'worried',leo:'worried'}};
const ACT=[{k:'close',t:'close',p:'a_close'},{k:'pickup',t:'pick up',p:'a_pickup'},{k:'open',t:'open',p:'a_open'},{k:'fix',t:'fix',p:'a_fix'}];
// Slide 4 situations and slide 5 missions. 2026-12-19 Marc: new language ("Can I help?" was Book 2 Unit 1 Lesson 3; find/carry used elsewhere)
const SIT=[{c:'alex',e:'surprised',p:'crayonsFloor',ans:'Yes, please.'},{c:'zoe',e:'worried',p:'artbox',ans:'No, thank you.'},{c:'leo',e:'worried',p:'artboxOpen',ans:'Yes, please.'}];
const G=[{name:'Alex',c:'alex',k:'yesplease',say:'Do you need help?',before:sc2([['alex','surprised']],'crayonsFloor',420,330),after:scene([['alex','happy'],['isla','happy']],'crayons',400,330),lab:'Yes, please!'},
  {name:'Zoe',c:'zoe',k:'yesplease',say:'Do you need help?',before:sc2([['zoe','worried']],'artbox',420,330),after:sc2([['zoe','excited']],'artboxOpen',420,330),lab:'Yes, please!'},
  {name:'Leo',c:'leo',k:'nothanks',say:'Do you need help?',before:sc2([['leo','worried']],'artboxOpen',420,330),after:sc2([['leo','happy']],'artbox',420,330),lab:'No, thank you.'}];
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},cur:null,dr:0,dsaid:0,dopen:[],stars:0,rk:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',tips:['The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Set the scene',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:0,
  say:'Ask: "What happened?" "What can Isla say?" Invite "Do you need help?"',does:'Says "Crayons", "Help" or "Do you need help?"',goal:'Do you need help?',
  br:[['Says "Help."','"Yes! Do you need help?"'],['Says "Crayons."','"Yes! Alex dropped his crayons."'],['No answer','Point to Isla: "Do you need…?"']],tips:['Accept "help" first, then model the full question.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'Point and say each action: "Close. Can you say close?" "Pick up. What is Alex doing?" "Open. Show me open." "Fix. Can you say fix?" Then: "What can Isla do?"',does:'Says close, pick up, open, fix.',goal:'close, pick up, open, fix',
  br:[['Says it','"Yes! Pick up!" Next one.'],['Acts it, no word','Great! "And the word?"'],['No answer','Two choices: "Open or fix?"']],tips:['Act each word with your hands.']},
 {n:3,title:'Do you need help?',stage:'Stage 3 · Language in context · 4 min',min:4,slots:0,
  say:'Read the lines. Pause after "Do you need help?" so the child answers as Alex. Then swap: the child offers help as Isla.',does:'Answers "Yes, please." then asks "Do you need help?"',goal:'Do you need help? / Yes, please.',
  br:[['Says "Yes."','"Yes, please!" Smile and model.'],['Says the full line','Celebrate, swap roles.'],['No answer','Point to the line and say it together.']],tips:['"I can pick up the crayons" is only context. No need to practice it.']},
 {n:4,title:'Who needs help?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:'For each picture the child offers "Do you need help?" You answer as the friend: Alex "Yes, please." Zoe "No, thank you." Leo "Yes, please."',does:'Asks "Do you need help?" three times.',goal:'Do you need help? / Yes, please. / No, thank you.',
  br:[['Asks "Do you need help?"','Answer as the friend.'],['Says "Help."','"Do you need help?" Model once.'],['No answer','Point to "Do you need help?"']],tips:['Show that a friend can say yes or no. Both are polite.']},
 {n:5,title:'Help the Crew',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'"What can you say?" The child says "Do you need help?" and only then taps the mission. The friend answers.',does:'Says "Do you need help?" to open each mission.',goal:'Do you need help?',
  rules:'Rule: say "Do you need help?" first. A tap alone does nothing.',
  br:[['Says "Do you need help?"','Press "They said it", the child taps. Star!'],['Taps first','The card shakes. "What can you say?"'],['Stuck','"Do you need…" and wait.']],tips:['The spoken offer opens the mission, never a silent tap.']},
 {n:6,title:'Offer help',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'Say "Oh! I need help." as Isla or Leo (or as yourself). The child offers "Do you need help?" Answer "Yes, please. Thank you!" Once, answer "No, thank you."',does:'Offers help and hears a polite answer.',goal:'Do you need help?',
  br:[['Offers help','Answer and thank them.'],['Helps without words','"What can you say?"'],['No answer','Point to "Do you need help?"']],tips:['Pretend situations are fine. Keep it a chat, not a quiz.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"What can you say when a friend needs help?" Invite one offer, then answer it.',does:'Says "Do you need help?"',goal:'Do you need help? / Yes, please. / No, thank you.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','"Do you need…?" then celebrate.']],tips:['Praise kindness and talking.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says at least two action words','Offers help: "Do you need help?"','Answers "Yes, please." or "No, thank you."','Says "Thank you."'];
const WORD_LIST=['close','pick up','open','fix','Do you need help?','Yes, please.','No, thank you.'];
const GUIDE=[['"Help!"','"Do you need help?" Model the question once.'],['"Yes."','"Yes, please!" Smile and model.'],['"No."','"No, thank you." Model it kindly.'],['"Thanks!"','Perfect natural answer!'],['Says it in their language','"Yes! In English: open."'],['Silence or unsure','"Do you need…" and wait.']];
const RECAP=[{f:['isla','happy'],t:'close, pick up, open, fix'},{k:'help',t:'Do you need help?'},{k:'heart',t:'Yes, please. / No, thank you.'}];
const RECAP_STEPS=(c,N)=>[{l:'Light an action as the child says it',btns:ACT.map(a=>({t:a.t,on:S.rk===a.k,f:()=>set({rk:a.k})}))},{l:'"What can you say when a friend needs help?"',q:1,f:()=>word('n_friend')}];

/* ---------- student screen ---------- */
function recapStage(add){
  bbRoom(add,WALL2);
  ACT.forEach((a,i)=>add(pcardB(40+i*270,150,250,330,B2.svg(a.p),{t:a.t,on:S.rk===a.k,act:'rk:'+a.k,fs:40})));
  add(bbPill('Do you need help?',560,52,60)+bbPill('Yes, please. / No, thank you.',560,52,624));
  recapBadgesB(add,1150,160,400);
}
function renderSlide(n,add){
  bbRoom(add,WALL2);
  if(n===1){
    add(prop('crayonsFloor',520,600,200,{z:6}));
    add(figB('alex',280,440)+figB('isla',900,420));
    add(nbub('s1_a',100,180,1,{tx:220})+nbub('s1_i',840,220,2,{tx:150})+nbub('s1_a2',480,330,3,{tx:40}));
  }else if(n===2){
    ACT.forEach((a,i)=>add(pcardB(40+i*390,150,360,540,B2.svg(a.p),{t:a.t,on:S.cur===a.k,act:'c:'+a.k,fs:52})));
  }else if(n===3){
    add(prop('crayonsFloor',320,610,170,{z:6}));
    add(figB('alex',90,420)+figB('isla',520,410));
    add(chips([['isla','d1'],['alex','d2'],['isla','d3'],['alex','d4']],880,160,690,42));
    add(bbSent('Do you need help? / Yes, please.'));
  }else if(n===4){
    SIT.forEach((s,i)=>{const x=40+i*530;add(figB(s.c,x,420,{bot:740})+prop(s.p,x+250,470,220,{z:6}));});
    add(bbPill('Do you need help? / Yes, please. / No, thank you.',770,46));
  }else if(n===5){
    gameCards(add,G,{h:500,fs:40});
  }else if(n===6){
    add(figB('isla',200,480,{bot:740})+prop('crayons',470,470,170,{z:6}));
    add(figB('leo',1000,500,{bot:740})+prop('torn',1290,430,230,{z:6}));
    add(bbLit('needhelp',120,160,{t:LINES.needhelp.t,tx:170})+bbLit('needhelp2',930,160,{t:LINES.needhelp.t,tx:170}));
    add(bbSayStrip(['Do you need help?','Yes, please.','No, thank you.']));
  }
}
function bbQ(){if(SLIDES[S.slide].n===5)return gameQ(G,{done:'Super helpers!',ask:'What can you say?'});return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2&&t==='c')set({cur:k});
  if(n===5)gameAct(G,t,k,gOpen);
  if(n===7&&t==='rk')set({rk:k});}
function onDone(m){}
function gOpen(r){const g=G[r];setTimeout(()=>sayL(g.c,g.k),700);}
const DIA=[['isla','d1'],['alex','d2'],['isla','d3'],['alex','d4']];
function stepsFor0(n,c,N){
  if(n===1)return[{l:'Play the lines',btns:chipBtns([['alex','s1_a'],['isla','s1_i'],['alex','s1_a2']])}];
  if(n===2)return[{l:'Say the word',btns:ACT.map(a=>({t:a.t,on:S.cur===a.k,f:()=>{set({cur:a.k});word('w_'+a.k);}}))}];
  if(n===3)return[{l:'Play one line',btns:chipBtns(DIA)},{l:'▶ Play all',f:()=>playAll(DIA)}];
  if(n===4)return[{l:'Answer as the friend',btns:[{t:'Alex: Yes, please!',f:()=>sayL('alex','yesplease')},{t:'Zoe: No, thank you.',f:()=>sayL('zoe','nothanks')},{t:'Leo: Yes, please!',f:()=>sayL('leo','yesplease')}]}];
  if(n===5)return gameSteps(G,{intro:{l:'"What can you say?"',q:1,f:()=>word('n_say')},stuck:g=>({l:'Not yet: model "Do you need help?", they try again',f:()=>word('m_canihelp')}),after:gOpen});
  if(n===6)return[{l:'The friend answers',btns:[{t:'Yes, please!',f:()=>sayL('isla','yesplease')},{t:'No, thank you.',f:()=>sayL('leo','nothanks')},{t:'Thank you!',f:()=>sayL('isla','thankyou')}]}];
  return[];
}
LINES.needhelp2=LINES.needhelp;

/* ---------- Basic style + notes panel ---------- */
const BB_TYPE={1:['look','Look at Alex. What happened?'],2:['listen','Look, listen and say the word.'],3:['listen','Do you need help? Yes, please.'],4:['talk','Who needs help? Offer help!'],5:['play','Help the Crew! Say it, then tap.'],6:['talk','A friend needs help. What do you say?'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
const BB_INIT={};
