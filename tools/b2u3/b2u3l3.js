// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): a social story, Alex has no snack and Zoe kindly offers him some, fruit, crackers, yogurt, muffin, Would you like ___? Yes, please. No, thank you. I'm full., a Choose for a Friend game where the friend answers only after the child offers, a snack sharing role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u3l3',title:"A Snack for a Friend",num:3};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  s1a:{t:'Oh no! No snack.',f:'sad'},s1b:{t:'Hmm…',f:'ok'},
  st1:{t:'Would you like some fruit?',q:1,f:'happy'},st2:{t:'Yes, please!',f:'excited'},st3:{t:'Here you are.',f:'happy'},st4:{t:'Thank you, Zoe!',f:'excited'},
  st5:{t:'Would you like some yogurt?',q:1,f:'happy'},st6:{t:"No, thank you. I'm full.",f:'happy'},st7:{t:'Would you like some crackers, Leo?',q:1,f:'happy'},st8:{t:'Yes, please!',f:'excited'},
  yes:{t:'Yes, please!',f:'excited'},no:{t:'No, thank you.',f:'ok'},full:{t:"No, thank you. I'm full.",f:'happy'},thankyou:{t:'Thank you!',f:'excited'},
  offer:{t:'Would you like a muffin?',q:1,f:'happy'},
  n_look:{t:'Look at Alex. What might Zoe say?',q:1,who:'narr'},n_what:{t:'What can Zoe offer?',q:1,who:'narr'},n_offer:{t:'Offer this. What do you ask?',q:1,who:'narr'},
  n_polite:{t:'What can you say if you do not want it?',q:1,who:'narr'},
  w_fruit:{t:'some fruit',who:'narr'},w_crackers:{t:'some crackers',who:'narr'},w_yogurt:{t:'some yogurt',who:'narr'},w_muffin:{t:'a muffin',who:'narr'},
  m_muffin:{t:'Would you like a muffin?',who:'narr'},m_fruit:{t:'Would you like some fruit?',who:'narr'},m_crackers:{t:'Would you like some crackers?',who:'narr'},m_yogurt:{t:'Would you like some yogurt?',who:'narr'},
};
const LINE_ORDER=['hello','yes','no','full','thankyou','great','goodidea','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
// Revision 1 of the Book 2 brief: this story is Zoe + Alex (the manuscript still says June and Lucy).
const CAST={0:['isla','alex','leo','zoe'],1:['zoe','alex'],2:['zoe'],3:['zoe','alex'],4:['zoe','alex','leo'],5:['alex','isla','leo'],6:['isla'],7:['isla','leo'],8:['zoe'],9:['isla','alex','leo','zoe']};
const FACE0={1:{zoe:'happy',alex:'sad'}};
// 2026-12-19 Marc: no repeats (water was taught in Book 1), so muffin instead.
const SN=[{k:'fruit'},{k:'crackers'},{k:'yogurt'},{k:'muffin'}];
const SOME={fruit:'some fruit',crackers:'some crackers',yogurt:'some yogurt',muffin:'a muffin'};
const ansPic=(c,k,yes,W,H)=>`<div style="position:relative;width:${W}px;height:${H}px">${sc2([[c,yes?'excited':'happy']],k,W,H)}<div style="position:absolute;right:0;bottom:0;width:${H*.38}px;height:${H*.38}px;z-index:6">${B2.svg(yes?'thumbup':'thumbdown')}</div></div>`;
// Story moments (slides 3 + 4)
const MOM=[{f:[['zoe','happy'],['alex','sad']],p:'fruit',l:[['zoe','st1'],['alex','st2']]},{f:[['zoe','happy'],['alex','excited']],p:'fruit',l:[['zoe','st3'],['alex','st4']]},
  {f:[['zoe','happy'],['alex','happy']],p:'yogurt',l:[['zoe','st5'],['alex','st6']]},{f:[['zoe','happy'],['leo','excited']],p:'crackers',l:[['zoe','st7'],['leo','st8']]}];
const STORY=MOM.flatMap(m=>m.l);
const SIT=[{c:'alex',k:'crackers',y:1},{c:'isla',k:'muffin',y:0},{c:'leo',k:'yogurt',y:1}];
const G=[{name:'Isla',c:'isla',k:'muffin',y:1},{name:'Leo',c:'leo',k:'fruit',y:0},{name:'Zoe',c:'zoe',k:'crackers',y:1},{name:'Alex',c:'alex',k:'yogurt',y:0}]
  .map(g=>Object.assign(g,{say:`Would you like ${SOME[g.k]}?`,before:sc2([[g.c,'happy']],g.k,320,280),after:ansPic(g.c,g.k,g.y,320,280),lab:g.y?'Yes, please!':'No, thank you.'}));
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},cur:null,dr:0,dsaid:0,dopen:[],stars:0,rk:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',tips:['The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Story opening',stage:'Stage 1 · Story opening · 2 min',min:2,slots:0,
  say:'"Look at Alex. What might Zoe say?" Let the child guess.',does:'Guesses, or says "Would you like…?"',goal:'Would you like ___?',
  br:[['Says "Snack."','"Yes! Alex has no snack."'],['Guesses','"Maybe! Let\'s see."'],['No answer','Two ideas: "Help? Share?"']],tips:['Nobody has to take food. Saying no is fine.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'Point and say each word. The child says it after you. Then: "What can Zoe offer?"',does:'Says some fruit, some crackers, some yogurt, a muffin.',goal:'some fruit, some crackers, some yogurt, a muffin',
  br:[['Says it','"Yes! Yogurt!" Next one.'],['Says "apple" for fruit','"Yes! Fruit!" Both are right.'],['No answer','Two choices: "Muffin or crackers?"']],tips:['No long list.']},
 {n:3,title:'The story',stage:'Stage 3 · Story (part 1) · 2 min',min:2,slots:0,
  say:'Read pictures 1 and 2. Pause so the child is Zoe: "Would you like some fruit?" Then the child answers as Alex.',does:'Says "Would you like…?" and "Yes, please!"',goal:'Would you like some fruit? / Yes, please!',
  br:[['Says "Fruit?"','"Would you like some fruit?" Model once.'],['Joins in','Great! Read it together.'],['No answer','Point to the lines and read again.']],tips:['"Here you are" is just part of the story.']},
 {n:4,title:'The story (part 2)',stage:'Stage 3 · Story (part 2) · 2 min',min:2,slots:0,
  say:'Read pictures 3 and 4. "What does Alex say?" Then: "Was Zoe kind?"',does:'Says "No, thank you." and "Yes, please!"',goal:"No, thank you. I'm full.",
  br:[['Says "No."','"No, thank you." Model it kindly.'],['Joins in','Great! Read it together.'],['No answer','Point to the lines and read again.']],tips:['Zoe is happy with "No, thank you." too.']},
 {n:5,title:'Offer a snack',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:'Point to each friend: "Offer this to Alex. What do you ask?" The child asks "Would you like some crackers?" You answer as the friend (look at the thumb).',does:'Offers three times.',goal:'Would you like ___?',
  br:[['Offers','Answer as the friend.'],['Says the food only','"Would you like some crackers?" Model once.'],['No answer','"Would you like…" and wait.']],tips:['Wait a little before helping.']},
 {n:6,title:'Choose for a Friend',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'The child offers: "Would you like a muffin?" and only then taps the card. The friend answers "Yes, please!" or "No, thank you."',does:'Offers to open each card.',goal:'Would you like a muffin?',
  rules:'Rule: offer first. A tap alone does nothing.',
  br:[['Offers','Unlock, the child taps. Star!'],['Taps first','The card shakes. "What do you ask?"'],['Stuck','"Would you like…" and wait.']],tips:['Both answers are kind. Praise listening.']},
 {n:7,title:'Share a snack',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'The child chooses a snack and offers it to you (or to Isla or Leo). You accept or say "No, thank you." Then swap: you offer, they answer.',does:'Offers once and answers once.',goal:'Would you like ___? / Yes, please. / No, thank you.',
  br:[['Offers','Accept or decline kindly.'],['Answers','"OK!" Smile.'],['No answer','Point to a snack: "Would you like…?"']],tips:['Pretend snacks only. Never push food.']},
 {n:8,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"What did Zoe do?" (She shared.) "What can you say when you offer a snack? And if you don\'t want it?"',does:'Offers once and says "No, thank you."',goal:'Would you like ___? / No, thank you.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','"Would you like…" and wait.']],tips:['Praise being kind and polite.']},
 {n:9,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says at least two snack words','Offers: "Would you like ___?"','Answers "Yes, please." or "No, thank you."'];
const WORD_LIST=SN.map(f=>SOME[f.k]).concat(['Would you like ___?','Yes, please.','No, thank you.',"I'm full."]);
const GUIDE=[['"Fruit?"','"Would you like some fruit?" Recast, keep going.'],['"Yes."','"Yes, please!" Smile and model.'],['"No."','"No, thank you." Model it kindly.'],['"Want yogurt?"','"Would you like some yogurt?" Model once.'],['Says it in their language','"Yes! In English: muffin."'],['Silence or unsure','"Would you like…" and wait.']];
const RECAP=[{f:['zoe','happy'],t:'Zoe shared a snack'},{k:'talk',t:'Would you like…?'},{k:'heart',t:'Yes, please. / No, thank you.'}];
const RECAP_STEPS=(c,N)=>[{l:'Light a snack as the child offers it',btns:SN.map(a=>({t:SOME[a.k],on:S.rk===a.k,f:()=>set({rk:a.k})}))},{l:'"What can you say if you do not want it?"',q:1,f:()=>word('n_polite')}];

/* ---------- student screen ---------- */
function recapStage(add){
  bbRoom(add,WALL2);
  SN.forEach((a,i)=>add(pcardB(40+i*270,150,250,330,B2.svg(a.k),{t:SOME[a.k],on:S.rk===a.k,act:'rk:'+a.k,fs:32})));
  add(bbPill('Would you like ___?',560,52,60)+bbPill('Yes, please. / No, thank you.',560,52,697));
  recapBadgesB(add,1150,160,400);
}
function renderSlide(n,add){
  bbRoom(add,WALL2);
  if(n===1){
    add(figB('zoe',300,440,{bot:740})+figB('alex',960,440,{bot:740}));
    lunchTable(add,650);
    add(prop('crackers',560,520,150,{z:6})+prop('fruit',700,520,150,{z:6})+prop('plate0',1180,560,200,{z:6,h:130}));
    add(bbLit('s1a',1180,200,{t:LINES.s1a.t,tx:60})+bbLit('s1b',220,220,{t:LINES.s1b.t,tx:120}));
    add(`<div class="bbz" style="left:520px;top:300px">?</div>`);
  }else if(n===2){
    SN.forEach((o,i)=>add(pcardB(40+i*390,150,360,540,B2.svg(o.k),{t:SOME[o.k],on:S.cur===o.k,act:'c:'+o.k,fs:48})));
  }else if(n===3||n===4){
    [0,1].forEach(j=>{const i=(n===4?2:0)+j,m=MOM[i],x=120+j*700;
      add(panel(i+1,x,140,660,370,duo(m.f,m.p,620,330),false));
      add(chips(m.l,x,530,660,40));});
  }else if(n===5){
    SIT.forEach((s,i)=>{const x=40+i*530;add(figB(s.c,x,420,{bot:700})+prop(s.k,x+240,330,220,{z:6}));
      add(`<div style="position:absolute;left:${x+300}px;top:560px;width:100px;height:100px;z-index:6">${B2.svg(s.y?'thumbup':'thumbdown')}</div>`);});
    add(bbSent('Would you like ___? / Yes, please. / No, thank you.'));
  }else if(n===6){
    gameCards(add,G,{w:350,h:460,fs:40});
  }else if(n===7){
    SN.forEach((a,i)=>add(pcardB(320+i*245,140,225,215,B2.svg(a.k),{t:SOME[a.k],on:S.cur===a.k,act:'c:'+a.k,fs:30})));
    add(figB('isla',60,440,{bot:700})+figB('leo',1290,450,{bot:700}));
    add(bbLit('offer',380,400,{t:LINES.offer.t,tx:40}));
    add(bbSayStrip(['Would you like ___?','Yes, please.','No, thank you.']));
  }
}
function bbQ(){if(SLIDES[S.slide].n===6)return gameQ(G,{done:'What kind friends!',ask:'Offer a snack. What do you ask?'});return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if((n===2||n===7)&&t==='c')set({cur:k});
  if(n===6)gameAct(G,t,k,gOpen);
  if(n===8&&t==='rk')set({rk:k});}
function onDone(m){}
function gOpen(r){const g=G[r];setTimeout(()=>sayL(g.c,g.y?'yes':'no'),700);}
function stepsFor0(n,c,N){
  if(n===1)return[{l:'Play the lines',btns:chipBtns([['alex','s1a'],['zoe','s1b']])}];
  if(n===2)return[{l:'Say the word',btns:SN.map(a=>({t:SOME[a.k],on:S.cur===a.k,f:()=>{set({cur:a.k});word('w_'+a.k);}}))}];
  if(n===3||n===4)return[{l:'Play one line',btns:chipBtns(n===3?MOM[0].l.concat(MOM[1].l):MOM[2].l.concat(MOM[3].l))},{l:'▶ Play the whole story',f:()=>playAll(STORY)}];
  if(n===5)return[{l:'Answer as the friend',btns:[{t:'Alex: Yes, please!',f:()=>sayL('alex','yes')},{t:'Isla: No, thank you.',f:()=>sayL('isla','no')},{t:'Leo: Yes, please!',f:()=>sayL('leo','yes')}]}];
  if(n===6)return gameSteps(G,{intro:{l:'"Offer this. What do you ask?"',q:1,f:()=>word('n_offer')},stuck:g=>({l:'Not yet: model the offer, they try again',f:()=>word('m_'+g.k)}),after:gOpen});
  if(n===7)return[{l:'A friend answers',btns:[{t:'Leo: Yes, please!',f:()=>sayL('leo','yes')},{t:"Leo: No, thank you. I'm full.",f:()=>sayL('leo','full')},{t:'Isla: Thank you!',f:()=>sayL('isla','thankyou')}]}];
  return[];
}

/* ---------- Basic style + notes panel ---------- */
const BB_TYPE={1:['story','Look at Alex. What might Zoe say?'],2:['listen','Look, listen and say the word.'],3:['story','Listen to the story. (1)'],4:['story','Listen to the story. (2)'],5:['talk','Offer a snack. Would you like…?'],6:['play','Choose for a Friend! Offer, then tap.'],7:['talk','Share a snack!'],8:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
const BB_INIT={};
