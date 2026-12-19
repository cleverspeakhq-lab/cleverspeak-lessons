// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): games hopscotch, tag, hide-and-seek, Can I play, too? Sure! It's your turn., a friend asks to join a game, a Join the Game game where each game opens only after the child asks to join, a join-in role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 5 Lesson 3 "Can I Play, Too?" (Jaypee's manuscript, 2026-12-19). ball, jump rope, board game -> hopscotch, tag, hide-and-seek
// (ball: Book 1 Unit 3; jump rope: Book 1 Unit 5; game: Book 1 Unit 3). "It's your turn." kept as review (Book 1 Unit 3 Lesson 3).
const W3=(c,k,e)=>({f:[[c,e||'happy']],p:k});
const SP={id:'b2u5l3',title:"Can I Play, Too?",num:3,
 goal:"Can I play, too? / Sure! / It's your turn.",frames:['Can I play, too?','Sure!',"It's your turn."],
 words:[{k:'hopscotch'},{k:'tag'},{k:'hide-and-seek'}],
 s1:{line:'Leo is watching the game. What can he say?',bub:[['alex','Jump!',260,220],['leo','?',1300,230]],bg:a=>playArea(a),
  draw:add=>{add(prop('hopscotch',560,380,380,{h:380})+figB('isla',360,420,{bot:780})+figB('alex',100,430,{bot:780})+figB('leo',1160,430,{bot:780}));}},
 dia:{line:"Can I play, too? Sure! It's your turn.",panels:[
  {pic:{f:[['leo','happy'],['isla','excited']],p:'hopscotch'},lines:[['leo','Can I play, too?'],['isla','Sure!'],['isla',"It's your turn."]]},
  {pic:{f:[['zoe','happy'],['alex','excited']],p:'tag'},lines:[['zoe','Can I play, too?'],['alex',"Sure! It's your turn."]]}]},
 prac:{line:'You want to play. What can you ask?',items:[{p:W3('isla','hide-and-seek')},{p:W3('alex','hopscotch')},{p:W3('zoe','tag')}],pills:['Can I play, too?',"Sure! It's your turn."]},
 game:{name:'Join the Game',line:'Join the Game! Ask, then tap.',ask:'You want to play. What can you ask?',done:'Everyone is playing!',
  rounds:[{c:'isla',name:'Isla',rc:'isla',reply:"Sure! It's your turn.",before:W3('isla','hopscotch'),after:W3('isla','hopscotch','excited'),say:'Can I play, too?',lab:'Sure!'},
   {c:'alex',name:'Alex',rc:'alex',reply:"Sure! It's your turn.",before:W3('alex','tag'),after:W3('alex','tag','excited'),say:'Can I play, too?',lab:'Sure!'},
   {c:'zoe',name:'Zoe',rc:'zoe',reply:"Sure! It's your turn.",before:W3('zoe','hide-and-seek'),after:W3('zoe','hide-and-seek','excited'),say:'Can I play, too?',lab:'Sure!'},
   {c:'leo',name:'Leo',rc:'leo',reply:"Sure! It's your turn.",before:W3('leo','hopscotch'),after:W3('leo','hopscotch','excited'),say:'Can I play, too?',lab:"It's your turn!"}]},
 talk:{line:'Choose a game. Ask to join, then swap!',figs:['zoe','leo'],max:1,strip:['Can I play, too?','Sure!',"It's your turn."],
  items:[{k:'hopscotch'},{k:'tag'},{k:'hide-and-seek'}],replies:[['zoe','Sure!'],['leo',"It's your turn."]]},
 recap:{ask:'You want to play tag. What can you ask?',items:['hopscotch','tag','hide-and-seek'],pills:['Can I play, too?',"Sure! It's your turn."],badges:['hopscotch, tag, hide-and-seek','Can I play, too?']},
 skills:['Says hopscotch, tag, hide-and-seek','Asks "Can I play, too?"','Answers "Sure!" and gives a turn'],
 notes:{1:{say:'Ask: "What can you see? What are they playing? Leo is watching. What can he say?" Any idea is fine.'},
  4:{say:'Point to a friend playing. The child asks to join: "Can I play, too?" You answer as the friend: "Sure! It\'s your turn." Then swap.'},
  5:{say:'"You want to play. What can you ask?" The child asks "Can I play, too?" and only then taps. The friend answers "Sure!"'},
  6:{say:'Choose a game together. You play it; the child asks to join. Answer "Sure! It\'s your turn." Then swap: you ask, the child answers.'}},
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
