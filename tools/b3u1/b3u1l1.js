// SEARCH: An interactive online English lesson for young children (Book 3): snacks popcorn, pretzels, ice pops, hot chocolate, Which do you like better? I like ___ better. Me too! Not me!, the friends choose snacks for a movie afternoon, a Snack Match game where each friend's choice shows only after the child says which snack they like better, a movie snack chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 1 Lesson 1 "Snack Time" (Jaypee's manuscript, 2026-12-19). cookies/juice -> pretzels/hot chocolate (cookie = Book 1 Unit 4 Lesson 3, juice = Book 1 Unit 4 Lesson 2).
const PAIR=(a,b)=>({comp:[[a,0,40,96],[b,104,40,96]]});
const SP={id:'b3u1l1',title:"Snack Time",num:1,
 goal:'Which do you like better? / I like popcorn better.',frames:['Which do you like better?','I like ___ better.','Me too!','Not me!'],
 words:[{k:'popcorn'},{k:'pretzels'},{k:'ice pops'},{k:'hot chocolate'}],
 s1:{line:'Movie time! Which snack do you like?',bub:[['isla','Snack time!',120,220],['alex','Yum!',1300,230]],
  draw:add=>{add('<div style="position:absolute;left:470px;top:130px;width:660px;height:330px;background:#2C3E50;border:10px solid #1A1A1A;border-radius:18px"><div style="position:absolute;inset:26px;background:linear-gradient(#8EC5F0,#CDEBFF);border-radius:8px"></div><svg viewBox="0 0 100 100" style="position:absolute;left:270px;top:105px;width:120px;height:120px"><circle cx="50" cy="50" r="44" fill="#fff" stroke="#1A1A1A" stroke-width="5"/><path d="M40 30l30 20-30 20z" fill="#EF8A68" stroke="#1A1A1A" stroke-width="4" stroke-linejoin="round"/></svg></div>');
   add(figB('isla',90,440,{bot:760})+figB('alex',1290,440,{bot:760}));lunchTable(add,640);
   add(prop('popcorn',470,500,170)+prop('pretzels',650,520,150)+prop('ice pops',810,500,170)+prop('hot chocolate',990,510,160));}},
 dia:{line:'Which do you like better? I like popcorn better.',panels:[
  {pic:{f:[['alex','happy'],['isla','excited']],p:PAIR('popcorn','pretzels'),pr:.42},lines:[['alex','Which do you like better?'],['isla','I like popcorn better.','excited'],['alex','Me too!','excited']]},
  {pic:{f:[['leo','happy'],['zoe','excited']],p:PAIR('ice pops','hot chocolate'),pr:.42},lines:[['leo','Which do you like better?'],['zoe','I like ice pops better.','excited'],['leo','Not me! I like hot chocolate better.']]}]},
 prac:{line:'Which do you like better? Tell me!',items:[{p:PAIR('popcorn','ice pops')},{p:PAIR('pretzels','hot chocolate')},{p:PAIR('ice pops','pretzels')}],pills:['I like ___ better.','Me too! / Not me!']},
 game:{name:'Snack Match',line:'Snack Match! Say it, then tap.',ask:'Which do you like better?',done:'Snack Match done!',w:360,
  rounds:[['isla','popcorn','hot chocolate','popcorn'],['alex','pretzels','ice pops','ice pops'],['leo','popcorn','pretzels','pretzels'],['zoe','hot chocolate','ice pops','hot chocolate']].map(([c,a,b,f])=>({c,name:CH[c].name,
   before:{comp:[[a,0,30,96],[b,104,30,96],['q',70,120,60]]},after:{f:[[c,'excited']],p:f},say:`I like ${a} better.`,lab:`${CH[c].name}: ${f}!`}))},
 talk:{line:'Movie time! Which do you like better?',figs:['zoe','leo'],max:2,ch:240,strip:['I like ___ better.','Me too!','Not me!'],
  items:[{k:'popcorn'},{k:'pretzels'},{k:'ice pops'},{k:'hot chocolate'}],replies:[['zoe','Me too!'],['leo','Not me!']]},
 recap:{ask:'Name two snacks. Which do you like better?',pills:['Which do you like better?','I like ___ better.'],badges:['popcorn, pretzels, ice pops, hot chocolate','I like ___ better.','Me too! / Not me!']},
 skills:['Names at least three snacks','Asks "Which do you like better?"','Says "I like ___ better."','Answers "Me too!" or "Not me!"'],
 notes:{1:{say:'Ask: "What can you see? What snacks do you know?" The friends are choosing snacks for a movie.',does:'Names a snack.'},
  2:{say:'Point and say each word. The child says it after you. Then: "Show me the pretzels." "Which one is the hot chocolate?"'},
  4:{say:'Point to two snacks: "Which do you like better?" The child: "I like popcorn better." You: "Me too!" or "Not me!" Then the child reacts to you.'},
  5:{say:'"Which do you like better?" The child chooses one of the two snacks and says "I like ___ better." (any choice is fine), then taps. The card shows the friend\'s choice: the child says "Me too!" or "Not me!"',does:'Says a preference, then reacts to the friend.'},
  6:{say:'Plan movie snacks together. Ask "Which do you like better?" about two snacks, react "Me too!" / "Not me!", then swap: the child asks you. Tap the two snacks you agree on.',tips:['A friend\'s choice is fine instead of their own.']}},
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
