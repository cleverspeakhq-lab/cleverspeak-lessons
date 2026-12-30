// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): food words sandwich, soup, pasta, salad, burger, milk, lemonade, What would you like? I'd like ___, please. Here you are. Thank you., the friends order lunch at a small cafe, a Cafe Order game where food is served only after the child orders, a cafe role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u3l1',title:"What Would You Like?",num:1};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  s1_i:{t:'Welcome to the cafe!',f:'happy'},s1_l:{t:'Yum!',f:'excited'},
  d1:{t:'What would you like?',q:1,f:'happy'},d2:{t:"I'd like soup, please.",f:'happy'},d3:{t:'Here you are.',f:'happy'},d4:{t:'Thank you!',f:'excited'},
  d5:{t:'What would you like?',q:1,f:'happy'},d6:{t:"I'd like milk, please.",f:'happy'},d7:{t:'Here you are.',f:'happy'},d8:{t:'Thank you!',f:'excited'},
  whatlike:{t:'What would you like?',q:1,f:'happy'},hereyou:{t:'Here you are.',f:'happy'},thankyou:{t:'Thank you!',f:'excited'},
  n_see:{t:'What can you see?',q:1,who:'narr'},n_choose:{t:'What could the friends choose?',q:1,who:'narr'},n_order:{t:'What would you like?',q:1,who:'narr'},
  n_say:{t:'Here you are. What do you say?',q:1,who:'narr'},n_tell:{t:'Tell me one thing you can order.',q:1,who:'narr'},
  w_sandwich:{t:'a sandwich',who:'narr'},w_soup:{t:'soup',who:'narr'},w_pasta:{t:'pasta',who:'narr'},w_salad:{t:'salad',who:'narr'},w_burger:{t:'a burger',who:'narr'},w_milk:{t:'milk',who:'narr'},w_lemonade:{t:'lemonade',who:'narr'},
  m_soup:{t:"I'd like soup, please.",who:'narr'},m_pasta:{t:"I'd like pasta, please.",who:'narr'},m_burger:{t:"I'd like a burger, please.",who:'narr'},m_lemonade:{t:"I'd like lemonade, please.",who:'narr'},
};
const LINE_ORDER=['hello','whatlike','hereyou','thankyou','great','goodidea','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla','alex','leo','zoe'],2:['isla'],3:['isla','alex','zoe'],4:['zoe','leo','alex'],5:['isla'],6:['isla'],7:['isla'],8:['isla','alex','leo','zoe']};
const FACE0={1:{isla:'happy',leo:'excited',alex:'happy',zoe:'happy'}};
// 2026-12-19 Marc: no repeats from Book 1 (rice + water were taught in Book 1), so burger + lemonade instead.
const FOOD=[{k:'sandwich'},{k:'soup'},{k:'pasta'},{k:'salad'},{k:'burger'},{k:'milk'},{k:'lemonade'}];
const ART={sandwich:'a sandwich',burger:'a burger'},A_=k=>ART[k]||k;
// Slide 4: choose for a friend (two pictures each)
const CH4=[{c:'zoe',o:['pasta','salad']},{c:'leo',o:['sandwich','burger']},{c:'alex',o:['milk','lemonade']}];
const G=[{name:'Alex',c:'alex',k:'soup',say:"I'd like soup, please."},{name:'Zoe',c:'zoe',k:'pasta',say:"I'd like pasta, please."},{name:'Leo',c:'leo',k:'burger',say:"I'd like a burger, please."},{name:'Isla',c:'isla',k:'lemonade',say:"I'd like lemonade, please."}]
  .map(g=>Object.assign(g,{before:sc2([[g.c,'happy']],g.k,320,280),after:sc2([[g.c,'excited']],g.k,320,280),lab:'Here you are!'}));
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},cur:null,pick:{},dr:0,dsaid:0,dopen:[],stars:0,rk:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',tips:['The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Set the scene',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:0,
  say:'Ask: "What can you see?" "What could the friends choose?" Point to the menu pictures.',does:'Names a food or drink, or points.',goal:'What can you see?',
  br:[['Says a food word','"Yes! Soup!" Point to it.'],['Points only','"Soup or pasta?"'],['No answer','Two choices: "Milk or lemonade?"']],tips:['Any food word is a good start.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'Point and say each word. The child says it after you. Then a quick mix: "Where is the salad?"',does:'Says a sandwich, soup, pasta, salad, a burger, milk, lemonade.',goal:'a sandwich, soup, pasta, salad, a burger, milk, lemonade',
  br:[['Says it','"Yes! Pasta!" Next one.'],['Points, no word','Great! "And the word?"'],['No answer','Two choices: "Soup or salad?"']],tips:['No extra menu words.']},
 {n:3,title:'At the cafe',stage:'Stage 3 · Language in context · 4 min',min:4,slots:0,
  say:'Read the lines. Pause before "I\'d like soup, please." so the child tries it. Then the child orders as Zoe. Then swap: you are Isla, the child orders.',does:'Says "I\'d like ___, please." and "Thank you!"',goal:"What would you like? / I'd like soup, please.",
  br:[['Says "Soup."','"I\'d like soup, please." Model once.'],['Says the full line','Celebrate, then "Here you are!"'],['No answer','Point to the line and say it together.']],tips:['"Here you are" and "Thank you" are review from Book 1.']},
 {n:4,title:'Choose for a friend',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:'"Choose for Zoe. What would you like?" The child chooses a picture and orders: "I\'d like pasta, please." Then Leo, then Alex.',does:'Orders one thing for each friend.',goal:"I'd like ___, please.",
  br:[['Says one word','"I\'d like pasta, please." Recast and move on.'],['Says the full line','"Here you are!"'],['No answer','Point to two pictures: "Pasta or salad?"']],tips:['One word is a fine first try.']},
 {n:5,title:'Cafe Order',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'"What would you like?" The child orders for the friend ("I\'d like soup, please.") and only then taps the card. Isla serves it: "Here you are!"',does:'Orders each meal before it is served.',goal:"I'd like soup, please.",
  rules:'Rule: order first. A tap alone does nothing.',
  br:[['Orders','Unlock, the child taps. Star!'],['Taps first','The card shakes. "What would you like?"'],['Stuck','"I\'d like…" and wait.']],tips:['The spoken order serves the food, never a silent tap.']},
 {n:6,title:'At the cafe: your turn',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'You are Isla at the counter: "What would you like?" The child chooses and orders. Say "Here you are!" and wait for "Thank you!" Then swap: the child serves you.',does:'Orders and says "Thank you!"',goal:"I'd like ___, please. / Thank you!",
  br:[['Orders','"Here you are!" Pretend to hand it over.'],['Takes it silently','"What do you say?"'],['No answer','Point to a picture: "I\'d like…?"']],tips:['They can order for a friend in the picture. Keep it a chat, not a quiz.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"Tell me one thing you can order." Then "Here you are!" and wait for "Thank you!"',does:'Orders one thing and says "Thank you!"',goal:"I'd like ___, please. / Thank you!",
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','"I\'d like…" then celebrate.']],tips:['Praise a clear order or a polite thank you.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says at least four food words','Orders: "I\'d like ___, please."','Says "Thank you!" when served','Asks "What would you like?" (bonus)'];
const WORD_LIST=FOOD.map(f=>A_(f.k)).concat(['What would you like?',"I'd like ___, please.",'Here you are.','Thank you.']);
const GUIDE=[['"Soup."','"I\'d like soup, please." Accept, then model.'],['"Soup, please."','Great! "I\'d like soup, please."'],['"I want soup."','"I\'d like soup, please." Model it kindly.'],['"Thanks!"','Perfect natural answer!'],['Says it in their language','"Yes! In English: milk."'],['Silence or unsure','"I\'d like…" and wait.']];
const RECAP=[{f:['isla','happy'],t:'7 food words'},{k:'talk',t:"I'd like ___, please."},{k:'heart',t:'Thank you!'}];
const RECAP_STEPS=(c,N)=>[{l:'Light a picture as the child orders it',btns:FOOD.map(a=>({t:A_(a.k),on:S.rk===a.k,f:()=>set({rk:a.k})}))},{l:'"Tell me one thing you can order."',q:1,f:()=>word('n_tell')}];

/* ---------- student screen ---------- */
function foodGrid(add,x0,w,cw,ch,y,gap,o){o=o||{};const r1=FOOD.slice(0,4),r2=FOOD.slice(4);
  [r1,r2].forEach((row,j)=>{const rx=x0+(w-(row.length*cw+(row.length-1)*gap))/2;row.forEach((f,i)=>add(pcardB(rx+i*(cw+gap),y+j*(ch+gap),cw,ch,B2.svg(f.k),{t:A_(f.k),on:(o.on||S.cur)===f.k,act:(o.act||'c')+':'+f.k,fs:o.fs||44})));});}
function recapStage(add){
  bbRoom(add,WALL2);
  foodGrid(add,30,1100,250,200,140,20,{on:S.rk,act:'rk',fs:34});
  add(bbPill("I'd like ___, please.",582,48,60)+bbPill('Here you are. / Thank you!',582,48,624));
  recapBadgesB(add,1150,160,400);
}
function renderSlide(n,add){
  if(n===1){
    cafe(add,{mx:330,my:125,mw:940,mh:170});
    add(figB('isla',700,420,{bot:740}));counter(add,560,600,500);
    add(figB('alex',90,450)+figB('zoe',1140,430)+figB('leo',1360,450));
    add(nbub('s1_i',150,330,1,{tx:330})+nbub('s1_l',1230,300,2,{tx:120}));
  }else if(n===2){
    bbRoom(add,WALL2);
    foodGrid(add,0,1600,360,270,130,24);
  }else if(n===3){
    bbRoom(add,WALL2);
    add(panel(1,40,140,740,320,duo([['isla','happy'],['alex','happy']],'soup',680,290),false));
    add(panel(2,820,140,740,320,duo([['isla','happy'],['zoe','happy']],'milk',680,290),false));
    add(chips([['isla','d1'],['alex','d2'],['isla','d3'],['alex','d4']],40,478,740,36));
    add(chips([['isla','d5'],['zoe','d6'],['isla','d7'],['zoe','d8']],820,478,740,36));
  }else if(n===4){
    bbRoom(add,WALL2);
    CH4.forEach((s,i)=>{const x=30+i*530;add(figB(s.c,x,400,{bot:690}));
      s.o.forEach((k,j)=>add(pcardB(x+250,140+j*270,230,250,B2.svg(k),{t:A_(k),on:S.pick[s.c]===k,act:'p:'+s.c+':'+k,fs:36})));});
    add(bbSent("I'd like ___, please."));
  }else if(n===5){
    bbRoom(add,WALL2);
    gameCards(add,G,{w:350,h:460,fs:40});
  }else if(n===6){
    cafe(add,{nomenu:1});
    FOOD.forEach((f,i)=>add(pcardB(30+i*222,130,200,210,B2.svg(f.k),{t:A_(f.k),on:S.cur===f.k,act:'c:'+f.k,fs:30})));
    add(figB('isla',1180,420,{bot:720}));counter(add,1040,620,520);
    add(bbLit('whatlike',700,380,{t:LINES.whatlike.t,tx:430}));
    add(bbSayStrip(["I'd like ___, please.",'Thank you!','Here you are.']));
  }
}
function bbQ(){if(SLIDES[S.slide].n===5)return gameQ(G,{done:'Everyone has lunch!',ask:'What would you like?'});return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){const n=SLIDES[S.slide].n,p=String(a.v).split(':'),t=p[0],k=p[1];
  if((n===2||n===6)&&t==='c')set({cur:k});
  if(n===4&&t==='p'){const P=Object.assign({},S.pick);P[k]=p[2];set({pick:P});}
  if(n===5)gameAct(G,t,k,gOpen);
  if(n===7&&t==='rk')set({rk:k});}
function onDone(m){}
function gOpen(r){setTimeout(()=>sayL('isla','hereyou'),700);}
const DIA=[['isla','d1'],['alex','d2'],['isla','d3'],['alex','d4'],['isla','d5'],['zoe','d6'],['isla','d7'],['zoe','d8']];
function stepsFor0(n,c,N){
  if(n===1)return[{l:'Play the lines',btns:chipBtns([['isla','s1_i'],['leo','s1_l']])}];
  if(n===2)return[{l:'Say the word',btns:FOOD.map(a=>({t:A_(a.k),on:S.cur===a.k,f:()=>{set({cur:a.k});word('w_'+a.k);}}))}];
  if(n===3)return[{l:'Play one line',btns:chipBtns(DIA)},{l:'▶ Play all',f:()=>playAll(DIA)}];
  if(n===5)return gameSteps(G,{intro:{l:'"What would you like?"',q:1,f:()=>word('n_order')},stuck:g=>({l:'Not yet: model the order, they try again',f:()=>word('m_'+g.k)}),after:gOpen});
  if(n===6)return[{l:'Isla at the counter',btns:[{t:'What would you like?',f:()=>sayL('isla','whatlike')},{t:'Here you are.',f:()=>sayL('isla','hereyou')}]}];
  return[];
}

/* ---------- Basic style + notes panel ---------- */
const BB_TYPE={1:['look','Look at the cafe. What can you see?'],2:['listen','Look, listen and say the word.'],3:['listen',"What would you like? I'd like soup, please."],4:['talk','Choose for a friend. What would you like?'],5:['play','Cafe Order! Order, then tap.'],6:['talk','Your turn at the cafe!'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
const BB_INIT={};
