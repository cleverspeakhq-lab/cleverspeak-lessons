// SEARCH: An interactive online English lesson for young children (Book 3): meals fruit salad, vegetable soup, omelet, smoothie, Let's make ___! Great idea! What do we need? We need some ___., the friends decide what to cook, a Recipe Builder game where each dish appears only after the child suggests it and names what it needs, a plan-our-meal chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 1 Lesson 4 "Let's Make Something!" (Jaypee's manuscript, 2026-12-19). Eggs are support words only.
const DI=(d,a,b)=>({comp:[[d,0,20,120],[a,110,20,90],...(b?[[b,110,110,90]]:[])]});
const SP={id:'b3u1l4',title:"Let's Make Something!",num:4,
 goal:"Let's make fruit salad! / We need some apples.",frames:["Let's make ___!",'Great idea!','What do we need?','We need some ___.'],
 words:[{k:'fruit salad'},{k:'vegetable soup'},{k:'omelet',t:'an omelet'},{k:'smoothie',t:'a smoothie'}],review:[{k:'eggs'},{k:'apples'},{k:'bananas'},{k:'milk'},{k:'potatoes'},{k:'carrots'}],
 s1:{line:"Let's make something! What shall we make?",bub:[['alex',"Let's make something!",90,200,120],['zoe','What shall we make?',1150,200,120]],
  draw:add=>{add(figB('alex',150,440,{bot:760})+figB('zoe',1270,440,{bot:760}));lunchTable(add,640);
   add(['fruit salad','vegetable soup','omelet','smoothie'].map((k,i)=>`<div style="position:absolute;left:${470+i*170}px;top:330px;width:150px;height:150px;background:#fff;border:5px solid #16223F;border-radius:24px">${B2.svg(k)}</div>`).join(''));
   add(['eggs','apples','bananas','milk','potatoes','carrots'].map((k,i)=>prop(k,430+i*125,520,130)).join(''));}},
 dia:{line:"Let's make fruit salad! Great idea!",panels:[
  {pic:{f:[['alex','excited'],['isla','happy']],p:'fruit salad'},lines:[['alex',"Let's make fruit salad!",'excited'],['isla','Great idea!','excited']]},
  {pic:{f:[['leo','happy'],['zoe','happy']],p:{comp:[['apples',0,40,100],['bananas',100,40,100]]},pr:.42},lines:[['leo','What do we need?'],['zoe','We need some fruit.']]}]},
 prac:{line:'What can we make? What do we need?',items:[{p:DI('omelet','eggs')},{p:DI('smoothie','bananas','milk')},{p:DI('vegetable soup','potatoes','carrots')}],pills:["Let's make ___!",'We need some ___.']},
 game:{name:'Recipe Builder',line:'Recipe Builder! Say it, then tap.',ask:"What shall we make? What do we need?",done:'Four recipes! Yum!',w:340,
  rounds:[['omelet','eggs',null,"Let's make an omelet! We need some eggs."],['smoothie','bananas','milk',"Let's make a smoothie! We need some bananas."],['fruit salad','apples','grapes',"Let's make fruit salad! We need some apples."],['vegetable soup','potatoes','carrots',"Let's make vegetable soup! We need some potatoes."]].map(([d,a,b,say])=>({name:d,
   before:{comp:[[d,30,0,140],['q',140,0,56],[a,10,120,80],...(b?[[b,100,120,80]]:[])]},after:{comp:[[d,10,0,180],['yes',140,140,56]]},say,lab:{omelet:'an omelet',smoothie:'a smoothie'}[d]||d}))},
 talk:{line:"Choose what to make! Let's make…",figs:['zoe','leo'],max:4,strip:["Let's make ___!",'We need some ___.','Great idea!'],
  items:[{k:'fruit salad'},{k:'vegetable soup'},{k:'omelet',t:'an omelet'},{k:'smoothie',t:'a smoothie'},{k:'eggs'},{k:'bananas'},{k:'carrots'}],replies:[['zoe','Great idea!'],['leo','What do we need?']]},
 recap:{ask:'Choose a meal. What do we need?',items:['fruit salad','vegetable soup','omelet','smoothie'],pills:["Let's make ___!",'We need some ___.'],badges:['I can compare snacks.','I can say what I want.','I can talk about ingredients.','I can plan a meal.']},
 skills:['Names the four meals','Suggests a meal: "Let\'s make ___!"','Names two ingredients: "We need some ___."','Agrees: "Great idea!"'],
 notes:{1:{say:'Ask: "What can you see? What shall we make?" Point to the four meals at the top and the food on the table.',does:'Names a meal or a food.'},
  2:{say:'Point and say each meal. "What can you see in the fruit salad?" The small cards are review: eggs, apples, bananas, milk, potatoes, carrots.',goal:'fruit salad, vegetable soup, an omelet, a smoothie'},
  4:{say:'Point to a meal: "Let\'s make an omelet!" Then: "What do we need?" ("We need some eggs.")'},
  5:{say:'"What shall we make? What do we need?" The child says the meal and one thing it needs, then taps. One of the two sentences is fine at first.'},
  6:{say:'Plan one meal together. The child suggests a meal, you say "Great idea! What do we need?" and the child taps the food. Then you suggest one and the child answers.',tips:['Any mix is fine. Silly meals are fun too.']}},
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
