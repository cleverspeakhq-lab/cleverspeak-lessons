// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): actions carry, pick up, open, find, Can I help? Yes, please. No, thank you., Alex drops his crayons and Isla offers help, a Help the Crew game where each mission opens only after the child offers help, an Offer Help role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u2l2',title:"Can I Help You?",num:2};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  s1_a:{t:'Oh! My crayons!',f:'surprised'},s1_i:{t:'Can I help?',q:1,f:'happy'},s1_a2:{t:'Yes, please.',f:'happy'},
  d1:{t:'Can I help?',q:1,f:'happy'},d2:{t:'Yes, please.',f:'happy'},d3:{t:'I can pick up the crayons.',f:'happy'},d4:{t:'Thank you, Isla.',f:'excited'},
  canihelp:{t:'Can I help?',q:1,f:'happy'},yesplease:{t:'Yes, please!',f:'happy'},nothanks:{t:'No, thank you.',f:'happy'},thankyou:{t:'Thank you!',f:'excited'},needhelp:{t:'Oh! I need help.',f:'worried'},
  n_happened:{t:'What happened?',q:1,who:'narr'},n_isla:{t:'What can Isla say?',q:1,who:'narr'},n_say:{t:'What can you say?',q:1,who:'narr'},n_friend:{t:'What can you say when a friend needs help?',q:1,who:'narr'},
  w_carry:{t:'Carry. Can you say carry?',q:1,who:'narr'},w_pickup:{t:'Pick up. What is Alex doing?',q:1,who:'narr'},w_open:{t:'Open. Show me open.',who:'narr'},w_find:{t:'Find. Can you say find?',q:1,who:'narr'},
  m_canihelp:{t:'Can I help?',who:'narr'},
};
const LINE_ORDER=['hello','canihelp','yesplease','nothanks','thankyou','great','goodidea','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['alex','isla'],2:['isla'],3:['alex','isla'],4:['alex'],5:['alex'],6:['isla','leo'],7:['isla'],8:['isla','alex','leo','zoe']};
const FACE0={1:{alex:'surprised',isla:'happy'},3:{alex:'happy',isla:'happy'},6:{isla:'worried',leo:'worried'}};
const ACT=[{k:'carry',t:'carry',p:'a_carry'},{k:'pickup',t:'pick up',p:'a_pickup'},{k:'open',t:'open',p:'a_open'},{k:'find',t:'find',p:'a_find'}];
// Slide 4 situations and slide 5 missions (manuscript: Alex crayons, Zoe art box, Leo ruler)
const SIT=[{c:'alex',e:'surprised',p:'crayonsFloor',ans:'Yes, please.'},{c:'zoe',e:'worried',p:'artbox',ans:'No, thank you.'},{c:'leo',e:'worried',p:'a_find',ans:'Yes, please.'}];
const G=[{name:'Alex',c:'alex',k:'yesplease',say:'Can I help?',before:sc2([['alex','surprised']],'crayonsFloor',420,330),after:scene([['alex','happy'],['isla','happy']],'crayons',400,330),lab:'Yes, please!'},
  {name:'Zoe',c:'zoe',k:'yesplease',say:'Can I help?',before:sc2([['zoe','worried']],'artbox',420,330),after:sc2([['zoe','excited']],'artboxOpen',420,330),lab:'Yes, please!'},
  {name:'Leo',c:'leo',k:'nothanks',say:'Can I help?',before:sc2([['leo','worried']],'a_find',420,330),after:sc2([['leo','happy']],'ruler',420,330),lab:'No, thank you.'}];
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},cur:null,dr:0,dsaid:0,dopen:[],stars:0,rk:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',tips:['The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Set the scene',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:0,
  say:'Ask: "What happened?" "What can Isla say?" Invite "Can I help?"',does:'Says "Crayons", "Help" or "Can I help?"',goal:'Can I help?',
  br:[['Says "Help."','"Yes! Can I help?"'],['Says "Crayons."','"Yes! Alex dropped his crayons."'],['No answer','Point to Isla: "Can I…?"']],tips:['Accept "help" first, then model the full question.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'Point and say each action: "Carry. Can you say carry?" "Pick up. What is Alex doing?" "Open. Show me open." "Find. Can you say find?" Then: "What can Isla do?"',does:'Says carry, pick up, open, find.',goal:'carry, pick up, open, find',
  br:[['Says it','"Yes! Pick up!" Next one.'],['Acts it, no word','Great! "And the word?"'],['No answer','Two choices: "Open or find?"']],tips:['Act each word with your hands.']},
 {n:3,title:'Can I help?',stage:'Stage 3 · Language in context · 4 min',min:4,slots:0,
  say:'Read the lines. Pause after "Can I help?" so the child answers as Alex. Then swap: the child offers help as Isla.',does:'Answers "Yes, please." then asks "Can I help?"',goal:'Can I help? / Yes, please.',
  br:[['Says "Yes."','"Yes, please!" Smile and model.'],['Says the full line','Celebrate, swap roles.'],['No answer','Point to the line and say it together.']],tips:['"I can pick up the crayons" is only context. No need to practice it.']},
 {n:4,title:'Who needs help?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:'For each picture the child offers "Can I help?" You answer as the friend: Alex "Yes, please." Zoe "No, thank you." Leo "Yes, please."',does:'Asks "Can I help?" three times.',goal:'Can I help? / Yes, please. / No, thank you.',
  br:[['Asks "Can I help?"','Answer as the friend.'],['Says "Help."','"Can I help?" Model once.'],['No answer','Point to "Can I help?"']],tips:['Show that a friend can say yes or no. Both are polite.']},
 {n:5,title:'Help the Crew',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'"What can you say?" The child says "Can I help?" and only then taps the mission. The friend answers.',does:'Says "Can I help?" to open each mission.',goal:'Can I help?',
  rules:'Rule: say "Can I help?" first. A tap alone does nothing.',
  br:[['Says "Can I help?"','Press "They said it", the child taps. Star!'],['Taps first','The card shakes. "What can you say?"'],['Stuck','"Can I…" and wait.']],tips:['The spoken offer opens the mission, never a silent tap.']},
 {n:6,title:'Offer help',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'Say "Oh! I need help." as Isla or Leo (or as yourself). The child offers "Can I help?" Answer "Yes, please. Thank you!" Once, answer "No, thank you."',does:'Offers help and hears a polite answer.',goal:'Can I help?',
  br:[['Offers help','Answer and thank them.'],['Helps without words','"What can you say?"'],['No answer','Point to "Can I help?"']],tips:['Pretend situations are fine. Keep it a chat, not a quiz.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"What can you say when a friend needs help?" Invite one offer, then answer it.',does:'Says "Can I help?"',goal:'Can I help? / Yes, please. / No, thank you.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','"Can I…?" then celebrate.']],tips:['Praise kindness and talking.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says at least two action words','Offers help: "Can I help?"','Answers "Yes, please." or "No, thank you."','Says "Thank you."'];
const WORD_LIST=['carry','pick up','open','find','Can I help?','Yes, please.','No, thank you.'];
const GUIDE=[['"Help!"','"Can I help?" Model the question once.'],['"Yes."','"Yes, please!" Smile and model.'],['"No."','"No, thank you." Model it kindly.'],['"Thanks!"','Perfect natural answer!'],['Says it in their language','"Yes! In English: open."'],['Silence or unsure','"Can I…" and wait.']];
const RECAP=[{f:['isla','happy'],t:'carry, pick up, open, find'},{k:'help',t:'Can I help?'},{k:'heart',t:'Yes, please. / No, thank you.'}];
const RECAP_STEPS=(c,N)=>[{l:'Light an action as the child says it',btns:ACT.map(a=>({t:a.t,on:S.rk===a.k,f:()=>set({rk:a.k})}))},{l:'"What can you say when a friend needs help?"',q:1,f:()=>word('n_friend')}];

/* ---------- student screen ---------- */
function recapStage(add){
  bbRoom(add,WALL2);
  ACT.forEach((a,i)=>add(pcardB(40+i*270,150,250,330,B2.svg(a.p),{t:a.t,on:S.rk===a.k,act:'rk:'+a.k,fs:40})));
  add(bbPill('Can I help?',530,56,60)+bbPill('Yes, please. / No, thank you.',640,52,60));
  recapBadgesB(add,1150,160,400);
}
function renderSlide(n,add){
  bbRoom(add,WALL2);
  if(n===1){
    add(prop('crayonsFloor',520,600,200,{z:6}));
    add(figB('alex',280,440)+figB('isla',900,420));
    add(bbLit('s1_a',100,170,{t:LINES.s1_a.t,tx:220})+bbLit('s1_a2',150,300,{t:LINES.s1_a2.t,tx:200})+bbLit('s1_i',840,250,{t:LINES.s1_i.t,tx:140}));
  }else if(n===2){
    ACT.forEach((a,i)=>add(pcardB(40+i*390,150,360,540,B2.svg(a.p),{t:a.t,on:S.cur===a.k,act:'c:'+a.k,fs:52})));
  }else if(n===3){
    add(prop('crayonsFloor',320,610,170,{z:6}));
    add(figB('alex',90,420)+figB('isla',520,410));
    add(chips([['isla','d1'],['alex','d2'],['isla','d3'],['alex','d4']],880,160,690,42));
    add(bbSent('Can I help? / Yes, please.'));
  }else if(n===4){
    SIT.forEach((s,i)=>add(pcardB(60+i*500,150,460,530,sc2([[s.c,s.e]],s.p,420,380),{t:CH[s.c].name,fs:44})));
    add(bbSent('Can I help? / Yes, please. / No, thank you.'));
  }else if(n===5){
    gameCards(add,G,{h:500,fs:40});
  }else if(n===6){
    add(figB('isla',200,480,{bot:740})+prop('crayons',470,470,170,{z:6}));
    add(figB('leo',1000,500,{bot:740})+prop('cbox',1290,430,220,{z:6}));
    add(bbLit('needhelp',120,160,{t:LINES.needhelp.t,tx:170})+bbLit('needhelp2',930,160,{t:LINES.needhelp.t,tx:170}));
    add(bbSayStrip(['Can I help?','Yes, please.','No, thank you.','Thank you!']));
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
  if(n===5)return gameSteps(G,{intro:{l:'"What can you say?"',q:1,f:()=>word('n_say')},stuck:g=>({l:'Not yet: model "Can I help?", they try again',f:()=>word('m_canihelp')}),after:gOpen});
  if(n===6)return[{l:'The friend answers',btns:[{t:'Yes, please!',f:()=>sayL('isla','yesplease')},{t:'No, thank you.',f:()=>sayL('leo','nothanks')},{t:'Thank you!',f:()=>sayL('isla','thankyou')}]}];
  return[];
}
LINES.needhelp2=LINES.needhelp;

/* ---------- Basic style + notes panel ---------- */
const BB_TYPE={1:['look','Look at Alex. What happened?'],2:['listen','Look, listen and say the word.'],3:['listen','Can I help? Yes, please.'],4:['talk','Who needs help? Offer help!'],5:['play','Help the Crew! Say it, then tap.'],6:['talk','A friend needs help. What do you say?'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
const BB_INIT={};
