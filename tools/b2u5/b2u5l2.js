// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): group actions clapping, jumping, swimming and review actions, What are they doing? They're ___ing., friends do things together, a Scene Reporter game where each picture opens only after the child reports what the friends are doing, a describe-the-picture chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 5 Lesson 2 "What Are They Doing?" (Jaypee's manuscript, 2026-12-19). "talking" -> "clapping" (talk was taught in Book 2 Unit 1 Lesson 4).
const A2=(a,b,k,e)=>({f:[[a,e||'happy'],[b,e||'happy']],p:'a_'+k});
const SP={id:'b2u5l2',title:"What Are They Doing?",num:2,
 goal:"What are they doing? / They're ___ing.",frames:['What are they doing?',"They're ___ing."],
 words:[{k:'clapping',p:A2('isla','zoe','clapping','excited')},{k:'jumping',p:A2('alex','leo','jumping','excited')},{k:'swimming',p:A2('leo','alex','swimming')}],
 review:[{k:'reading',p:'a_reading'},{k:'drawing',p:'a_drawing'},{k:'singing',p:'a_singing'},{k:'dancing',p:'a_dancing'},{k:'running',p:'a_running'}],
 s1:{line:'Look at the park! What are the friends doing?',bub:[['zoe','Look at them!',1080,200,150]],bg:a=>playArea(a),
  draw:add=>{add(figB('alex',120,420,{bot:780})+figB('leo',380,420,{bot:780})+figB('isla',800,400,{bot:780})+figB('zoe',1060,400,{bot:780}));
   add(prop('a_jumping',250,300,170,{z:6})+prop('a_clapping',950,300,160,{z:6})+prop('a_swimming',1390,610,190,{z:6}));}},
 dia:{line:"What are they doing? They're clapping.",panels:[
  {pic:A2('isla','zoe','clapping','excited'),lines:[['alex','What are they doing?'],['leo',"They're clapping."]]},
  {pic:A2('alex','leo','jumping','excited'),lines:[['alex',"I'm jumping!"],['isla',"They're jumping!"]]}]},
 prac:{line:'What are they doing?',items:[{p:A2('leo','alex','swimming')},{p:A2('zoe','isla','dancing','excited')},{p:A2('alex','zoe','reading')}],pills:["They're ___ing."]},
 game:{name:'Scene Reporter',line:'Scene Reporter! Say it, then tap.',ask:'What are they doing?',done:'Great reporting!',
  rounds:[{name:'1',before:A2('leo','alex','swimming'),after:A2('leo','alex','swimming','excited'),say:"They're swimming."},
   {name:'2',before:A2('isla','zoe','dancing'),after:A2('isla','zoe','dancing','excited'),say:"They're dancing."},
   {name:'3',before:A2('zoe','leo','singing'),after:A2('zoe','leo','singing','excited'),say:"They're singing."},
   {name:'4',before:A2('alex','isla','clapping'),after:A2('alex','isla','clapping','excited'),say:"They're clapping."}]},
 talk:{line:'Choose a picture. Tell me what they are doing!',max:1,ch:280,strip:['What are they doing?',"They're ___ing.","I'm ___ing."],
  items:[{k:'clap',t:'1',p:A2('isla','leo','clapping')},{k:'jump',t:'2',p:A2('zoe','alex','jumping')},{k:'swim',t:'3',p:A2('isla','zoe','swimming')},{k:'draw',t:'4',p:A2('leo','zoe','drawing')},{k:'run',t:'5',p:A2('alex','isla','running')},{k:'write',t:'6',p:A2('leo','isla','writing')}],replies:[['zoe','Yes!'],['alex','Cool!']]},
 recap:{ask:'Look at a picture. What are they doing?',items:['clapping','jumping','swimming','reading','singing','dancing'],pills:["They're ___ing."],badges:['clapping, jumping, swimming',"They're ___ing."]},
 skills:['Says clapping, jumping, swimming',"Says \"They're ___ing.\" for a group","Tells one person (I'm) from a group (They're)"],
 notes:{1:{say:'Ask: "What can you see? What are they doing?" Point to each pair. Any action word is great.'},
  2:{say:'Point and say clapping, jumping, swimming. Act them out. Then the small pictures: "What is this?"'},
  3:{tips:['Point to one friend for "I\'m", to both for "They\'re".']},
  6:{say:'The child taps a picture and reports: "They\'re jumping." Then you describe one and the child finds it.'}},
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
