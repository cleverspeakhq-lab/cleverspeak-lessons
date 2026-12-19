// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): actions reading, drawing, singing, dancing, running, writing, What are you doing? I'm ___ing., free time with friends, an Action Freeze game where each action opens only after the child says what they are doing, an action chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 5 Lesson 1 "What Are You Doing?" (Jaypee's manuscript, 2026-12-19). "playing" -> "writing" (play was taught in Book 2 Unit 1 Lesson 4 and comes back in Lesson 4).
const AC=(c,k,e)=>({f:[[c,e||'happy']],p:'a_'+k});
const SP={id:'b2u5l1',title:"What Are You Doing?",num:1,
 goal:"What are you doing? / I'm reading.",frames:['What are you doing?',"I'm ___ing."],
 words:[{k:'reading',p:AC('isla','reading')},{k:'drawing',p:AC('alex','drawing')},{k:'singing',p:AC('zoe','singing','excited')},{k:'dancing',p:AC('isla','dancing','excited')},{k:'running',p:AC('leo','running')},{k:'writing',p:AC('zoe','writing')}],
 s1:{line:'Free time! What are the friends doing?',bub:[['leo','Look!',300,230],['zoe','Wow!',1200,200]],
  draw:add=>{add(figB('isla',90,430,{bot:720})+figB('leo',420,440,{bot:720})+figB('alex',820,440,{bot:720})+figB('zoe',1180,430,{bot:720}));
   add(prop('a_reading',250,520,150,{z:6})+prop('a_running',590,520,150,{z:6})+prop('a_drawing',990,520,150,{z:6})+prop('a_singing',1360,480,150,{z:6}));}},
 dia:{line:"What are you doing? I'm reading.",panels:[
  {pic:AC('isla','reading'),lines:[['zoe','What are you doing?'],['isla',"I'm reading."]]},
  {pic:AC('alex','drawing'),lines:[['leo','What are you doing?'],['alex',"I'm drawing."]]}]},
 prac:{line:"Be the friend! What are you doing?",items:[{p:AC('zoe','singing','excited')},{p:AC('leo','running')},{p:AC('isla','dancing','excited')}],pills:["I'm ___ing."]},
 game:{name:'Action Freeze',line:'Action Freeze! Say it, then tap.',ask:'Freeze! What are you doing?',done:'Great moves!',
  rounds:[{c:'leo',name:'Leo',before:AC('leo','writing'),after:AC('leo','writing','excited'),say:"I'm writing."},
   {c:'zoe',name:'Zoe',before:AC('zoe','dancing'),after:AC('zoe','dancing','excited'),say:"I'm dancing."},
   {c:'alex',name:'Alex',before:AC('alex','singing'),after:AC('alex','singing','excited'),say:"I'm singing."},
   {c:'isla',name:'Isla',before:AC('isla','running'),after:AC('isla','running','excited'),say:"I'm running."}]},
 talk:{line:'Choose two actions. What are you doing?',figs:['zoe','alex'],max:2,strip:['What are you doing?',"I'm ___ing."],
  items:['reading','drawing','singing','dancing','running','writing'].map(k=>({k,p:'a_'+k})),replies:[['zoe','Cool!'],['alex','Me too!']]},
 recap:{ask:'Act it out! What are you doing?',items:['reading','drawing','singing','dancing','running','writing'],pills:["I'm ___ing."]},
 skills:['Says four action words',"Says \"I'm ___ing.\"",'Describes two actions (pretend is fine)'],
 notes:{1:{say:'Ask: "What can you see? What is Leo doing?" Point to the pictures. One word ("book", "run") is a good start.'},
  2:{say:'Point and say each word. Act it out together (read, draw, sing, dance, run, write). The child says it after you.',tips:['Acting it out helps a lot.']},
  4:{say:'Point to each picture. The child is the friend: "I\'m singing." Act it out together.'},
  5:{say:'"Freeze! What are you doing?" The child says "I\'m writing." and only then taps. You can act the pose too.'},
  6:{say:'The child chooses two actions, acts them and tells you: "I\'m dancing. I\'m singing." Ask "What are you doing?" between them.'}},
};
SP.recap.badges=['6 action words',"I'm ___ing."];
SP.words.forEach(w=>w.rp='a_'+w.k);
const {LESSON,LINES,LINE_ORDER,SHARED_FROM,STORY_SLIDE,CAST,FACE0,STATE0,SLIDES,SKILLS,WORD_LIST,GUIDE,RECAP,RECAP_STEPS,BB_TYPE,BB_INIT,G}=b2xMake(SP);
function recapStage(add){b2xRecap(SP,add);}
function renderSlide(n,add){b2xRender(SP,n,add);}
function bbQ(){return b2xQ(SP);}
function afterRender(n){bbAfter(n);}
function onAct(a){b2xAct(SP,a);}
function onDone(m){}
function stepsFor0(n,c,N){return b2xSteps(SP,n);}
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
