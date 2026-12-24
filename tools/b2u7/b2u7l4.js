// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): review daily actions, First, I ___. Then, I ___., the friends plan a pretend afternoon in order, a Build the Day game where each step goes on only after the child says First or Then, a plan-the-day chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 7 Lesson 4 "A Day Together" (Jaypee's manuscript, 2026-12-19). Model "First, I go home. Then, I play." -> "Then, I watch TV." (play swapped in Lesson 2).
const SEQ=(a,b)=>({comp:[[a,0,50,96],[b,104,50,96],['n1',0,20,40],['n2',104,20,40]]});
const ALL=['wake up','get dressed','eat breakfast','go to school','go home','watch TV','do homework','eat dinner','take a bath'];
const SP={id:'b2u7l4',title:"A Day Together",num:4,
 goal:'First, I go home. / Then, I watch TV.',frames:['First, I ___.','Then, I ___.'],
 words:[{k:'first',p:'n1'},{k:'then',p:'n2'}],review:ALL.slice(0,8).map(k=>({k})),
 s1:{line:'The friends plan an afternoon. What comes first?',bub:[['leo','What can we do?',60,200,120]],
  draw:add=>{add(figB('leo',120,450,{bot:740})+figB('isla',1280,450,{bot:740}));[['go home',500],['watch TV',800],['eat dinner',1080]].forEach(([k,x])=>add(prop(k,x-60,250,250)));add(`<div class="bbz" style="left:760px;top:540px">?</div>`);}},
 dia:{line:'First, I go home. Then, I watch TV.',panels:[
  {pic:{f:[['alex','happy']],p:SEQ('go home','watch TV'),pr:.62},lines:[['alex','First, I go home.'],['alex','Then, I watch TV.','excited']]},
  {pic:{f:[['isla','tired']],p:SEQ('wake up','get dressed'),pr:.62},lines:[['isla','First, I wake up.','tired'],['isla','Then, I get dressed.']]}]},
 prac:{line:'What comes first? What comes next?',items:[{p:SEQ('eat breakfast','go to school')},{p:SEQ('do homework','eat dinner')},{p:SEQ('eat dinner','take a bath')}],pills:['First, I ___.','Then, I ___.']},
 game:{name:'Build the Day',line:'Build the Day! Say it, then tap.',ask:'What comes first? What comes next?',done:'What a great day!',
  rounds:[['wake up','eat breakfast'],['go to school','go home'],['go home','do homework'],['eat dinner','take a bath']].map(([a,b],i)=>({name:String(i+1),before:{comp:[[a,0,50,96],[b,104,50,96]]},after:SEQ(a,b),say:`First, I ${a}. Then, I ${b}.`,lab:'First… Then…'}))},
 talk:{line:'Plan a pretend day for a friend. Tap in order!',figs:['zoe','alex'],max:3,ch:200,strip:['First, I ___.','Then, I ___.'],items:ALL.map(k=>({k})),replies:[['zoe','Good idea!'],['alex','Me too!']]},
 recap:{ask:'Tell me two things in order: First… Then…',items:['first','then','go home','watch TV','wake up','get dressed'],pills:['First, I ___.','Then, I ___.'],badges:['First, I ___.','Then, I ___.']},
 skills:['Says "First, I ___."','Says "Then, I ___."','Describes a two or three step routine in a sensible order'],
 notes:{1:{say:'Ask: "What can you see? What comes first?" Point to the pictures. Any sensible order is fine.'},
  2:{say:'Show 1 and 2 with your fingers: "first" and "then". Then point to the small pictures: "What is this?" (Lessons 1 and 2).',goal:'first, then (+ review)'},
  5:{say:'"What comes first? What comes next?" The child says "First, I wake up. Then, I eat breakfast." and only then taps. One line at a time is fine.'},
  6:{say:'The child taps two or three pictures in order for a pretend friend and tells you with First and Then. The picks show in order in the box.'}},
};
const {LESSON,LINES,LINE_ORDER,SHARED_FROM,STORY_SLIDE,CAST,FACE0,STATE0,SLIDES,SKILLS,WORD_LIST,GUIDE,RECAP,RECAP_STEPS,BB_TYPE,BB_INIT,G}=b2xMake(SP);
function recapStage(add){b2xRecap(SP,add);}
function renderSlide(n,add){b2xRender(SP,n,add);}
function bbQ(){return b2xQ(SP);}
function afterRender(n){bbAfter(n);}
function onAct(a){b2xAct(SP,a);}
function onDone(m){}
function stepsFor0(n,c,N){return b2xSteps(SP,n);}
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
