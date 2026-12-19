// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): snack words apples, bananas, grapes, carrots, cheese, Do you like ___? Yes, I do. No, I don't., the friends ask each other about snacks, a Snack Survey game where the friend answers only after the child asks, a preference chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u3l2',title:"Do You Like It?",num:2};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  s1_i:{t:'Look! Snacks!',f:'excited'},s1_z:{t:'Do you like grapes?',q:1,f:'happy'},s1_l:{t:'Yes, I do!',f:'happy'},
  d1:{t:'Do you like apples?',q:1,f:'happy'},d2:{t:'Yes, I do!',f:'excited'},d3:{t:'Do you like cheese?',q:1,f:'happy'},d4:{t:"No, I don't.",f:'ok'},
  yes:{t:'Yes, I do!',f:'excited'},no:{t:"No, I don't.",f:'ok'},askcheese:{t:'Do you like cheese?',q:1,f:'happy'},askgrapes:{t:'Do you like grapes?',q:1,f:'happy'},
  n_see:{t:'What can you see?',q:1,who:'narr'},n_ask:{t:'What could you ask your friend?',q:1,who:'narr'},n_food:{t:'Ask about this food. What do you ask?',q:1,who:'narr'},n_me:{t:'Now ask me one.',q:1,who:'narr'},
  w_apples:{t:'apples',who:'narr'},w_bananas:{t:'bananas',who:'narr'},w_grapes:{t:'grapes',who:'narr'},w_carrots:{t:'carrots',who:'narr'},w_cheese:{t:'cheese',who:'narr'},
  m_grapes:{t:'Do you like grapes?',who:'narr'},m_carrots:{t:'Do you like carrots?',who:'narr'},m_cheese:{t:'Do you like cheese?',who:'narr'},m_bananas:{t:'Do you like bananas?',who:'narr'},
};
const LINE_ORDER=['hello','yes','no','great','goodidea','wow','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla','zoe','leo','alex'],2:['isla'],3:['isla','alex','zoe','leo'],4:['alex','zoe'],5:['leo'],6:['isla','leo'],7:['isla'],8:['isla','alex','leo','zoe']};
const FACE0={1:{isla:'excited',zoe:'happy',leo:'happy',alex:'happy'}};
// 2026-12-19 Marc: no repeats (bread was Book 1 Unit 4, orange was a Book 1 colour), so grapes + carrots instead.
const FOOD=[{k:'apples'},{k:'bananas'},{k:'grapes'},{k:'carrots'},{k:'cheese'}];
// A friend's answer: their face, the food and a thumbs up / down.
const ansPic=(c,k,yes,W,H)=>`<div style="position:relative;width:${W}px;height:${H}px">${sc2([[c,yes?'excited':'ok']],k,W,H)}<div style="position:absolute;right:0;bottom:0;width:${H*.38}px;height:${H*.38}px;z-index:6">${B2.svg(yes?'thumbup':'thumbdown')}</div></div>`;
const PR4=[{c:'alex',o:[['bananas',1],['carrots',0]]},{c:'zoe',o:[['apples',0],['cheese',1]]}];
const G=[{name:'Leo',c:'leo',k:'grapes',y:1},{name:'Isla',c:'isla',k:'carrots',y:0},{name:'Zoe',c:'zoe',k:'cheese',y:1},{name:'Alex',c:'alex',k:'bananas',y:0}]
  .map(g=>Object.assign(g,{say:`Do you like ${g.k}?`,before:sc2([[g.c,'happy']],g.k,320,280),after:ansPic(g.c,g.k,g.y,320,280),lab:g.y?'Yes, I do!':"No, I don't."}));
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},cur:null,dr:0,dsaid:0,dopen:[],stars:0,rk:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',tips:['The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Set the scene',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:0,
  say:'Ask: "What can you see?" "What could you ask your friend?"',does:'Names a snack, or says "Do you like…?"',goal:'What can you see?',
  br:[['Says a food word','"Yes! Grapes!"'],['Points only','"Apples or bananas?"'],['No answer','Read Zoe\'s bubble together.']],tips:['Nobody has to say what they really like.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'Point and say each word. The child says it after you. Then: "Which one is cheese?"',does:'Says apples, bananas, grapes, carrots, cheese.',goal:'apples, bananas, grapes, carrots, cheese',
  br:[['Says it','"Yes! Carrots!" Next one.'],['Points, no word','Great! "And the word?"'],['No answer','Two choices: "Grapes or cheese?"']],tips:['No spelling. Words only.']},
 {n:3,title:'Do you like apples?',stage:'Stage 3 · Language in context · 4 min',min:4,slots:0,
  say:'Read the lines. "What does Isla ask?" "What does Leo say?" Then the child asks you one question.',does:'Says "Do you like ___?" and "Yes, I do." or "No, I don\'t."',goal:"Do you like ___? / Yes, I do. / No, I don't.",
  br:[['Says "Yes."','"Yes, I do!" Model once.'],['Asks the question','Answer it, then celebrate.'],['No answer','Point to the line and say it together.']],tips:['No grammar talk. Just the chunk.']},
 {n:4,title:'Ask a friend',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:'"Ask Alex about this food." The child asks "Do you like bananas?" You answer as Alex (look at the thumb). Then carrots, then Zoe.',does:'Asks "Do you like ___?" four times.',goal:'Do you like ___?',
  br:[['Asks','Answer as the friend.'],['Says the food only','"Do you like bananas?" Model once.'],['No answer','"Do you like…" and point.']],tips:['The thumb shows the answer.']},
 {n:5,title:'Snack Survey',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'"Ask about this food. What do you ask?" The child asks "Do you like grapes?" and only then taps. The friend answers. The child can say it too: "Yes, I do!"',does:'Asks the question to open each card.',goal:'Do you like grapes?',
  rules:'Rule: ask first. A tap alone does nothing.',
  br:[['Asks','Unlock, the child taps. Star!'],['Taps first','The card shakes. "What do you ask?"'],['Stuck','"Do you like…" and wait.']],tips:['The spoken question opens the card, never a silent tap.']},
 {n:6,title:'Snack chat',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'Ask the child one question: "Do you like cheese?" Then: "Now ask me one." Answer naturally.',does:'Answers one question and asks one.',goal:"Yes, I do. / No, I don't. / Do you like ___?",
  br:[['Answers','"Me too!" or "Oh, OK!"'],['Asks you','Answer and smile.'],['No answer','Point to a picture: "Do you like…?"']],tips:['Real likes are optional. Never ask why.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"Ask me about one food." Answer. Then ask them one.',does:'Asks one question and answers one.',goal:"Do you like ___? / Yes, I do. / No, I don't.",
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','"Do you like…" then celebrate.']],tips:['Praise a clear question or a full answer.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says at least three snack words','Asks: "Do you like ___?"','Answers "Yes, I do." or "No, I don\'t."'];
const WORD_LIST=FOOD.map(f=>f.k).concat(['Do you like ___?','Yes, I do.',"No, I don't."]);
const GUIDE=[['"Yes."','"Yes, I do!" Model it.'],['"No."','"No, I don\'t." Model it kindly.'],['"I like grapes."','Great! "Yes, I do!" is short too.'],['"Like apples?"','"Do you like apples?" Model the question.'],['Says it in their language','"Yes! In English: cheese."'],['Silence or unsure','"Do you like…" and wait.']];
const RECAP=[{f:['zoe','happy'],t:'5 snack words'},{k:'talk',t:'Do you like ___?'},{k:'heart',t:"Yes, I do. / No, I don't."}];
const RECAP_STEPS=(c,N)=>[{l:'Light a picture as the child asks about it',btns:FOOD.map(a=>({t:a.k,on:S.rk===a.k,f:()=>set({rk:a.k})}))},{l:'"Ask me about one food."',q:1,f:()=>word('n_me')}];

/* ---------- student screen ---------- */
function snackTable(add){bbRoom(add,WALL2);}
function recapStage(add){
  bbRoom(add,WALL2);
  FOOD.forEach((a,i)=>add(pcardB(30+i*220,150,200,300,B2.svg(a.k),{t:a.k,on:S.rk===a.k,act:'rk:'+a.k,fs:36})));
  add(bbPill('Do you like ___?',520,56,60)+bbPill("Yes, I do. / No, I don't.",640,52,60));
  recapBadgesB(add,1150,160,400);
}
function renderSlide(n,add){
  bbRoom(add,WALL2);
  if(n===1){
    add(figB('isla',60,420,{bot:720})+figB('zoe',350,420,{bot:720})+figB('leo',1020,430,{bot:720})+figB('alex',1320,440,{bot:720}));
    lunchTable(add,640);
    ['apples','grapes','cheese','carrots','bananas'].forEach((k,i)=>add(prop(k,560+i*100,510,150,{z:6})));
    add(nbub('s1_i',40,170,1,{tx:120})+nbub('s1_z',330,280,2,{tx:120})+nbub('s1_l',1100,200,3,{tx:110}));
  }else if(n===2){
    FOOD.forEach((a,i)=>add(pcardB(30+i*312,150,292,520,B2.svg(a.k),{t:a.k,on:S.cur===a.k,act:'c:'+a.k,fs:48})));
  }else if(n===3){
    add(panel(1,40,140,740,340,duo([['isla','happy'],['alex','excited']],'apples',680,310),false));
    add(panel(2,820,140,740,340,duo([['zoe','happy'],['leo','ok']],'cheese',680,310),false));
    add(chips([['isla','d1'],['alex','d2']],40,500,740,42));
    add(chips([['zoe','d3'],['leo','d4']],820,500,740,42));
  }else if(n===4){
    PR4.forEach((p,i)=>{const x=40+i*800;add(figB(p.c,x,420,{bot:700}));
      p.o.forEach(([k,y],j)=>{const cx=x+300+j*230;add(pcardB(cx,170,210,300,B2.svg(k),{t:k,fs:36}));
        add(`<div style="position:absolute;left:${cx+55}px;top:490px;width:100px;height:100px;z-index:6">${B2.svg(y?'thumbup':'thumbdown')}</div>`);});});
    add(bbSent("Do you like ___? / Yes, I do. / No, I don't."));
  }else if(n===5){
    gameCards(add,G,{w:350,h:460,fs:40});
  }else if(n===6){
    FOOD.forEach((a,i)=>add(pcardB(340+i*190,140,170,200,B2.svg(a.k),{t:a.k,on:S.cur===a.k,act:'c:'+a.k,fs:30})));
    add(figB('isla',60,440,{bot:700})+figB('leo',1290,450,{bot:700}));
    add(bbLit('askcheese',360,400,{t:LINES.askcheese.t,tx:40})+bbLitR('askgrapes',400,{right:1270}));
    add(bbSayStrip(['Do you like ___?','Yes, I do.',"No, I don't."]));
  }
}
function bbQ(){if(SLIDES[S.slide].n===5)return gameQ(G,{done:'Survey done!',ask:'What do you ask?'});return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if((n===2||n===6)&&t==='c')set({cur:k});
  if(n===5)gameAct(G,t,k,gOpen);
  if(n===7&&t==='rk')set({rk:k});}
function onDone(m){}
function gOpen(r){const g=G[r];setTimeout(()=>sayL(g.c,g.y?'yes':'no'),700);}
const DIA=[['isla','d1'],['alex','d2'],['zoe','d3'],['leo','d4']];
function stepsFor0(n,c,N){
  if(n===1)return[{l:'Play the lines',btns:chipBtns([['isla','s1_i'],['zoe','s1_z'],['leo','s1_l']])}];
  if(n===2)return[{l:'Say the word',btns:FOOD.map(a=>({t:a.k,on:S.cur===a.k,f:()=>{set({cur:a.k});word('w_'+a.k);}}))}];
  if(n===3)return[{l:'Play one line',btns:chipBtns(DIA)},{l:'▶ Play all',f:()=>playAll(DIA)}];
  if(n===4)return[{l:'Answer as the friend',btns:[{t:'Alex: Yes, I do!',f:()=>sayL('alex','yes')},{t:"Alex: No, I don't.",f:()=>sayL('alex','no')},{t:"Zoe: No, I don't.",f:()=>sayL('zoe','no')},{t:'Zoe: Yes, I do!',f:()=>sayL('zoe','yes')}]}];
  if(n===5)return gameSteps(G,{intro:{l:'"Ask about this food. What do you ask?"',q:1,f:()=>word('n_food')},stuck:g=>({l:'Not yet: model the question, they try again',f:()=>word('m_'+g.k)}),after:gOpen});
  if(n===6)return[{l:'Ask a question',btns:[{t:'Isla: Do you like cheese?',f:()=>sayL('isla','askcheese')},{t:'Leo: Do you like grapes?',f:()=>sayL('leo','askgrapes')}]}];
  return[];
}
LINES.askgrapes.t='Do you like grapes?';

/* ---------- Basic style + notes panel ---------- */
const BB_TYPE={1:['look','Look at the snacks. What can you see?'],2:['listen','Look, listen and say the word.'],3:['listen',"Do you like apples? Yes, I do."],4:['talk','Ask Alex and Zoe. Do you like…?'],5:['play','Snack Survey! Ask, then tap.'],6:['talk','Ask and answer. Do you like…?'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
const BB_INIT={};
