// SEARCH: An interactive online English lesson for young children with a student screen and a teacher control panel that opens in its own window. Four cartoon children greet, ask names and ask how you are. A cover, meet the friends, Hi and Hello, What's your name?, How are you?, a conversation, a Greeting Switch game, a meet-someone-new challenge and a goodbye slide.
const LESSON={id:'b1u1l1',title:"Let's Meet!",num:1};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},name:{t:"What's your name?",q:1},iam:{t:"I'm {c}.",f:'happy'},
  how:{t:'How are you?',q:1},hiname:{t:"Hi! What's your name?",q:1,f:'happy'},
  fine:{t:"I'm fine.",f:'happy'},ok:{t:"I'm OK.",say:"I'm okay.",f:'ok'},good:{t:"I'm good.",f:'happy'},great:{t:"I'm great!",f:'excited'},thanks:{t:'Thank you.',f:'happy'},
  bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  cool:{t:'Cool!',f:'excited'},wow:{t:'Wow!',f:'surprised'},
  // narrator (American English): the teacher's questions
  n_look:{t:'Look! These are our friends.',who:'narr'},n_listen:{t:'Listen!',who:'narr'},n_nowyou:{t:'Now you!',who:'narr'},
  n_sayhi:{t:'Say hi!',q:1,who:'narr'},n_name:{t:"What's your name?",q:1,who:'narr'},n_how:{t:'How are you?',q:1,who:'narr'},
  n_switch:{t:'I say Hi! You say Hello!',who:'narr'},n_talk:{t:'Talk to Leo!',q:1,who:'narr'},
};
const LINE_ORDER=['hi','hello','name','iam','how','hiname','fine','ok','good','great','thanks','cool','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla','alex','leo','zoe'],2:['isla','alex'],3:['alex','isla'],4:['zoe'],5:['isla'],6:['alex'],7:['leo'],8:['isla','alex','leo','zoe']};
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,showName:false,pick:null,youFr:null,round:1,stars:0,hint:null});
const HOWS=['fine','ok','good','great'];

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Today we meet new friends!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','Type the student\'s name at the top if you want it to show on screen.']},
 {n:1,title:'Meet the friends',stage:'Stage 1 · Introduction · 2 min',min:2,slots:4,say:"Read the bubbles. The child says \"Hi!\" or \"Hello!\" to each friend.",does:'Says "Hi!" or "Hello!"',goal:"Hi! / Hello!",
  br:[["Says \"Hi!\" or \"Hello!\"", "\"Hi!\" Greet another one."], ["Says the name", "\"Yes! Isla!\" Then \"Hello, Isla!\""], ["No answer", "Wave and say \"Hello!\" yourself. Then wait."]],
  tips:['Greet one or two friends. No need to name all four.']},
 {n:2,title:'Hi! Hello!',stage:'Stage 2 · Discover words · 3 min',min:3,slots:2,say:"Read the bubbles: \"Hi!\" \"Hello!\" The child says them after you. Then you greet the child.",does:'Repeats once, then answers the friend.',goal:"Hi! / Hello!",
  br:[["Says it", "\"Great!\" Greet them again."], ["No answer", "Point to the card and say it together."]],
  tips:['Do not say the answer before the student tries.','Confidence first, not perfect pronunciation.']},
 {n:3,title:"What's your name?",stage:'Stage 3 · Language model · 4 min',min:4,slots:2,say:"Read the bubbles. Then ask the child: \"What's your name?\" The child says \"I'm ___.\" Then the child asks you.",does:'"I\'m ____." Then asks the friend.',goal:"What's your name? / I'm Marc.",
  br:[["Says the name only", "\"I'm Marc!\" Point to the sentence."], ["Says \"I'm ___.\"", "Celebrate."], ["No answer", "Point to the sentence and to the child."]],
  tips:['Show the name on screen only after the student says it.']},
 {n:4,title:'How are you?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,say:"Read the bubble: \"How are you?\" Point to each card and say it. The child answers. Tap their card.",does:'"I\'m fine / OK / good / great."',goal:"How are you? / I'm fine.",
  br:[["Says an answer", "Tap that card. \"Thank you.\""], ["Says \"Good.\"", "\"I'm good!\" Accept it."], ["No answer", "Point to two cards: \"Fine? Great?\""]],
  tips:["Show each answer with your face and voice."]},
 {n:5,title:'Talk with Isla',stage:'Stage 5 · Conversation · 4 min',min:4,slots:1,say:"Ask the bubble questions one at a time. The child answers: \"I'm Marc.\" \"I'm fine.\"",does:'Answers Isla: name, then feeling.',goal:"I'm Marc. / I'm fine.",
  br:[["Answers", "\"Thank you.\" Next question."], ["No answer", "Point to the sentence."]],
  tips:["Pause after each question."]},
 {n:6,title:'Game: Greeting Switch',stage:'Stage 6 · Game · 5 min',min:5,slots:1,say:'"I say Hi! You say Hello!" Alex greets. The child says the OTHER greeting. A star for each.',does:'Says the opposite greeting.',goal:'Listens and answers with the other greeting.',
  rules:'Rule: say the other greeting to get a star.',
  br:[['Says the other one','Star! Next round.'],['Says the same one','"Listen! Hi! … Hello!" Play the round again.'],['No answer','Point to the "You" card and say it together.']],
  tips:['Stars are for speaking, never for clicking.']},
 {n:7,title:'Meet someone new',stage:'Stage 7 · Challenge and recap · 3 min',min:3,slots:1,say:"\"Leo is new. Talk to Leo!\" Then stay quiet. You answer as Leo.",does:'Greets, asks the name, says own name, asks "How are you?"',goal:"Hi! / What's your name? / How are you?",
  br:[["Does it alone", "\"You did it all by yourself!\""], ["Needs help", "Point to one card, then celebrate."]],
  tips:['Assess communication, not a memorised order.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Greets someone','Says their name',"Asks someone's name",'Asks how someone is','Responds to the question'];
const WORD_LIST=['Hi!','Hello!',"What's your name?","I'm ___.",'How are you?',"I'm fine.",'Goodbye!'];
const GUIDE=GUIDE_U1;
const RECAP=[{k:'ask',t:'Said "Hi!"'},{k:'ask',t:'Asked "What\'s your name?"'},{k:'check',t:'Said "I\'m ___."'},{k:'ask',t:'Asked "How are you?"'}];
const RECAP_STEPS=(c,N)=>[
  {l:'"Talk to Leo!"',q:1,f:()=>word('n_talk')},
  {l:`${N} answers`,btns:['hi','iam','great','thanks'].map(k=>({t:lineText(c,k),f:()=>sayL(c,k)}))},
  {l:'Stuck? Show one card',btns:[['hi','Hi!'],['name',"What's your name?"],['how','How are you?']].map(([k,t])=>({t,on:S.hint===k,f:()=>set({hint:S.hint===k?null:k})}))}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);};
const fx=c=>(S.last[c]&&LINES[S.last[c]].f)||'happy';
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL1);
  const c=cast[0];
  add(bbFig(face(c,fx(c)),120,860,600));
  add(litC(c,60,160));
  ['Hi!',"What's your name?","I'm ___.",'How are you?'].forEach((t,i)=>{const on=S.badges.includes(i);add(tcard(t,700,160+i*130,620,110,{fs:48,on,ok:on}));});
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALL1);
  if(n===1){
    cast.forEach((c,i)=>{const x=40+i*390;add(bbFig(face(c,fx(c)),x+30,860,430));add(nameChip(CH[c].name,x+175,380,S.hl===c));add(litC(c,x,165,{fs:44}));});
  }else if(n===2){
    const [a,b]=cast;
    add(bbFig(face(a,fx(a)),40,860,560)+bbFig(face(b,fx(b)),1190,860,560));
    add(litC(a,40,160)+litCR(b,160));
    [['hi','Hi!'],['hello','Hello!']].forEach(([k,t],i)=>add(tcard(t,610,190+i*250,380,210,{fs:96,on:S.hl===k,act:'g:'+k})));
  }else if(n===3){
    const [a,b]=cast;
    add(bbFig(face(a,fx(a)),40,860,560)+bbFig(face(b,fx(b)),1190,860,560));
    add(litC(a,40,160)+litCR(b,160));
    add(bbPill("What's your name?",330,56));
    add(bbSent(S.showName&&nm?`I'm ${nm}.`:`I'm ${GAP}.`));
  }else if(n===4){
    const c=cast[0];
    add(bbFig(face(c,S.pick?(S.pick==='ok'?'ok':S.pick==='great'?'excited':'happy'):fx(c)),40,860,600));
    add(litC(c,40,160));
    HOWS.forEach((k,i)=>add(bbCard(k,520+(i%2)*440,160+Math.floor(i/2)*275,400,250,{t:`I'm ${WORDF(k)}.`,html:smiley(k),on:S.pick===k,act:'h:'+k})));
  }else if(n===5){
    const c=cast[0];
    add(bbFig(face(c,fx(c)),60,860,600));
    add(bbLit('x',40,160,{tx:80,fs:34,t:"What's your name? How are you?"}));
    add(youBox(880,170,500,470,nm||'You',{on:true}));
    add(bbSent(`I'm ${GAP}.`));
  }else if(n===6){
    const c=cast[0],r=S.round;
    add(bbFig(face(c,fx(c)),60,860,600));
    add(litC(c,40,160));
    add(`<div style="position:absolute;left:640px;top:170px;z-index:4;padding:8px 28px;border-radius:99px;background:#FF8C1A;color:#fff;font:700 40px Fredoka,system-ui,sans-serif">${r>2?'Bonus round':'Round '+r}</div>`);
    if(r>2)add(tcard('Listen and answer!',640,270,760,170,{fs:64}));
    else{add(tcard(`${CH[c].name}: ${r===1?'Hi!':'Hello!'}`,640,270,760,150,{fs:64}));add(tcard(`You: ${r===1?'Hello!':'Hi!'}`,640,450,760,150,{fs:64,on:true}));}
    add(bbStars(S.stars,6,700,630));
  }
}
function bbQ(){return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2&&t==='g')set({hl:k});
  if(n===4&&t==='h')set({pick:k});
}
function onDone(m){}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:'"Look! These are our friends."',f:()=>{word('n_look');ORDER.forEach((x,i)=>setTimeout(()=>wave(x),i*250));}},
    {l:'A friend says hello (lights the name)',btns:cast.map((x,i)=>({t:`${nm(x)}: "${i%2?'Hi!':'Hello!'}"`,on:S.hl===x,f:()=>{set({hl:x});sayL(x,i%2?'hi':'hello');}}))},
    {l:'"Say hi!"',q:1,f:()=>word('n_sayhi')},
    {l:'They said it ✓',f:()=>{fire({t:'celebrate'});}}];
  if(n===2){const [a,b]=cast;return[
    {l:'"Listen!"',f:()=>word('n_listen')},
    {l:`${nm(a)}: "Hi!"`,f:()=>{set({hl:'hi'});sayL(a,'hi');}},
    {l:`${nm(b)}: "Hello!"`,f:()=>{set({hl:'hello'});sayL(b,'hello');}},
    {l:'"Now you!"',f:()=>word('n_nowyou')},
    {l:`${nm(a)} greets the child: "Hi!"`,f:()=>{set({hl:'hello'});sayL(a,'hi');},m:'They answer "Hello!"'},
    {l:'They said it ✓',f:()=>fire({t:'celebrate'})},
    {l:'Not yet: say it together, then try again',f:()=>{const k=S.hl||'hello';sayL(k==='hi'?a:b,k);}}];}
  if(n===3){const [a,b]=cast;return[
    {l:`${nm(a)}: "Hi! What's your name?"`,f:()=>sayL(a,'hiname')},
    {l:`${nm(b)}: "I'm ${nm(b)}."`,f:()=>sayL(b,'iam')},
    {l:`${nm(a)} asks the child: "What's your name?"`,q:1,f:()=>sayL(a,'name')},
    {l:S.name.trim()?`They said it ✓ show "I'm ${S.name.trim()}."`:'They said it ✓ (type their name at the top to show it)',f:()=>{set({showName:true});fire({t:'celebrate'});}},
    {l:`Child asks ${nm(b)}. ${nm(b)}: "I'm ${nm(b)}."`,f:()=>sayL(b,'iam')},
    {l:'Not yet: model once, then try again',f:()=>sayL(b,'iam')},
    {l:'Hide the name',f:()=>set({showName:false})}];}
  if(n===4)return[
    {l:'"How are you?"',q:1,f:()=>word('n_how')},
    {l:`${nm(c)}: "I'm great!"`,f:()=>{set({pick:'great'});sayL(c,'great');}},
    {l:'Light up a card as you say it',btns:HOWS.map(k=>({t:`I'm ${WORDF(k)}.`,on:S.pick===k,f:()=>set({pick:S.pick===k?null:k})}))},
    {l:`${nm(c)} asks the child: "How are you?"`,q:1,f:()=>{set({pick:null});sayL(c,'how');}},
    {l:`They answered ✓ ${nm(c)}: "Thank you."`,f:()=>{fire({t:'celebrate'});sayL(c,'thanks');}},
    {l:'Lights off',f:()=>set({pick:null})}];
  if(n===5)return[
    {l:`${nm(c)}: "Hi! What's your name?"`,f:()=>{set({youFr:null});wave(c);sayL(c,'hiname');}},
    {l:`${nm(c)}: "How are you?"`,f:()=>{set({youFr:null});sayL(c,'how');}},
    {l:`They answered ✓ ${nm(c)}: "Thank you."`,f:()=>{set({youFr:null});fire({t:'celebrate'});sayL(c,'thanks');}},
    {l:'Not yet: show "I\'m ___." under the child',f:()=>set({youFr:1})}];
  if(n===6)return[
    {l:'"I say Hi! You say Hello!"',f:()=>{set({round:1});word('n_switch');}},
    {l:'Round',btns:[1,2,3].map(r=>({t:r>2?'Bonus':'Round '+r,on:S.round===r,f:()=>set({round:r})}))},
    {l:`${nm(c)}: "${S.round===2?'Hello!':'Hi!'}"`,f:()=>sayL(c,S.round===2?'hello':'hi')},
    {l:'Bonus question',btns:[['name',"What's your name?"],['how','How are you?']].map(([k,t])=>({t,q:1,f:()=>{set({round:3});sayL(c,k);}}))},
    {l:'They said the other greeting ✓ Star!',f:()=>{set({stars:Math.min(6,S.stars+1),round:S.round>=3?1:S.round+1});fire({t:'celebrate'});}},
    {l:'Not yet: say it together, then play the round again',f:()=>sayL(c,S.round===2?'hello':'hi')},
    {l:'New game (stars back to 0)',f:()=>set({stars:0,round:1})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Look! Say hello to our friends.'],2:['listen','Listen. Say "Hi!" and "Hello!"'],3:['listen',"What's your name? Say \"I'm…\""],4:['listen','How are you? Choose and say.'],5:['talk','Talk with Isla!'],6:['play','I say Hi! You say Hello!'],7:['review','Talk to Leo! Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
const BB_INIT={1:c=>({last:{[c[0]]:'hello',[c[1]]:'hi',[c[2]]:'hello',[c[3]]:'hi'}}),2:c=>({last:{[c[0]]:'hi',[c[1]]:'hello'}}),3:c=>({last:{[c[0]]:'hiname',[c[1]]:'iam'}}),4:c=>({last:{[c[0]]:'how'}}),7:c=>({last:{[c[0]]:'hi'}})};
