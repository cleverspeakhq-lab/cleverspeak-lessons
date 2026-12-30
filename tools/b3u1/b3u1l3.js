// SEARCH: An interactive online English lesson for young children (Book 3): vegetables onion, pepper, cabbage, potato, tomato, mushroom, What do we need? Do we need any ___? Yes, we do. No, we don't. We need some ___., the friends check a vegetable soup recipe, a Soup Chef game where each vegetable card opens only after the child asks if it is needed, a shopping list chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 1 Lesson 3 "What Do We Need?" (Jaypee's manuscript, 2026-12-19). carrot -> mushroom as a new word (carrots = Book 2 Unit 3 Lesson 2); carrot stays as review.
const RV=(k)=>({comp:[['recipe',0,10,110],[k,96,60,104]]});
const SP={id:'b3u1l3',title:"What Do We Need?",num:3,
 goal:"Do we need any onions? / Yes, we do. / No, we don't.",frames:['What do we need?','Do we need any ___?','Yes, we do.',"No, we don't.",'We need some ___.'],
 words:[{k:'onion',t:'an onion'},{k:'pepper',t:'a pepper'},{k:'cabbage'},{k:'potato',t:'a potato'},{k:'tomato',t:'a tomato'},{k:'mushroom',t:'a mushroom'}],review:[{k:'carrot',t:'a carrot'}],
 s1:{line:"Let's make vegetable soup! What do we need?",bub:[['isla',"Let's cook!",150,220],['alex','What do we need?',1180,200,120]],
  draw:add=>{add(prop('recipe',640,130,300,{h:320}));add(figB('isla',120,440,{bot:760})+figB('alex',1290,440,{bot:760}));lunchTable(add,640);
   add(prop('pot',420,470,180)+['onion','pepper','cabbage','potato','tomato','mushroom','carrot'].map((k,i)=>prop(k,600+i*100,540,110)).join(''));}},
 dia:{line:'Do we need any carrots? Yes, we do.',panels:[
  {pic:{f:[['isla','happy'],['alex','happy']],p:{comp:[['recipe',0,0,110],['carrots_yes',94,60,110]]},pr:.42},lines:[['isla','What do we need?'],['alex','Do we need any carrots?'],['isla','Yes, we do. We need some carrots.','excited']]},
  {pic:{f:[['leo','happy'],['zoe','happy']],p:{comp:[['recipe',0,0,110],['onions_no',94,60,110]]},pr:.42},lines:[['leo','Do we need any onions?'],['zoe',"No, we don't."]]}]},
 prac:{line:'Look at the recipe. Do we need any…?',items:[{p:RV('tomatoes')},{p:RV('peppers')},{p:RV('potatoes')}],pills:['Do we need any ___?',"Yes, we do. / No, we don't."]},
 game:{name:'Soup Chef',line:'Soup Chef! Ask, then tap.',ask:'Ask: Do we need any ___?',done:'The soup is ready!',w:340,
  rounds:[['potatoes',1],['mushrooms',0],['tomatoes',1],['peppers',0]].map(([k,y])=>({name:k,before:RV(k),after:{comp:[[y?'pot':k,10,30,150],...(y?[[k,90,0,100]]:[]),[y?'yes':'no',140,130,56]]},
   say:`Do we need any ${k}?`,lab:y?'Yes, we do!':"No, we don't."}))},
 talk:{line:"Let's make a shopping list! What do we need?",figs:['isla','alex'],max:4,strip:['Do we need any ___?','We need some ___.'],
  items:[{k:'onions'},{k:'peppers'},{k:'cabbage'},{k:'potatoes'},{k:'tomatoes'},{k:'mushrooms'},{k:'carrots'}],replies:[['isla','Yes, we do.'],['alex',"No, we don't."]]},
 recap:{ask:'Name three vegetables. Ask me: "Do we need any ___?"',items:['onions','peppers','cabbage','potatoes','tomatoes','mushrooms','carrots'],pills:['Do we need any ___?',"Yes, we do. / No, we don't."],badges:['6 vegetable words','Do we need any ___?','We need some ___.']},
 skills:['Names at least four vegetables','Asks "Do we need any ___?"','Answers "Yes, we do." / "No, we don\'t."','Says "We need some ___."'],
 notes:{1:{say:'Ask: "What can you see? What do we need for the soup?" Point to the recipe card.',does:'Names a vegetable.'},
  2:{say:'Point and say each word. Then the plural: "a tomato, some tomatoes", "a potato, some potatoes". "What\'s this? What are these?"',goal:'an onion, a pepper, cabbage, a potato, a tomato, a mushroom'},
  4:{say:'Point to the recipe, then the vegetable: "Do we need any tomatoes?" The child answers from the recipe ("Yes, we do."). Then the child asks you.'},
  5:{say:'The child asks "Do we need any potatoes?" and only then taps. You answer from the recipe: "Yes, we do!" / "No, we don\'t."',does:'Asks the question for each vegetable.'},
  6:{say:'Make a soup shopping list together. Ask about different vegetables, agree, and tap the ones you need: "We need some potatoes."',tips:['Any soup is fine. It does not need to match the recipe.']}},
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
