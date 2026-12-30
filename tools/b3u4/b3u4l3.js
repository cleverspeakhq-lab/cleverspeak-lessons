// SEARCH: An interactive online English lesson for young children (Book 3): everyday objects chopsticks, scissors, computer, review ruler, How do you use ___? You use ___ to ___., eat noodles, cut paper, draw a line, type words, a What Is It For? game where each card shows the use only after the child explains it, a choose-the-right-tool chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 4 Lesson 3 "How Do You Use It?" (Jaypee's manuscript, 2026-12-19). Ruler (Book 1) and noodles (Book 3 Unit 1) are review. "measure a line" -> "draw a line" (simpler).
const USE={chopsticks:'eat noodles',scissors:'cut paper',ruler:'draw a line',computer:'type words'},PK=k=>k==='ruler'?'ruler3':k;
const OU=(k)=>({comp:[[PK(k),0,30,96],[USE[k],96,24,104]]});
const SP={id:'b3u4l3',title:"How Do You Use It?",num:3,
 goal:"How do you use chopsticks? / You use chopsticks to eat noodles.",frames:["How do you use ___?","You use ___ to ___."],
 words:[{k:'chopsticks'},{k:'scissors'},{k:'computer',t:'a computer'}],review:[{k:'ruler',t:'a ruler',p:'ruler3'},{k:'noodles'},{k:'paper'}],
 s1:{line:'Useful things! What can you do with them?',bub:[['alex','Look!',90,200],['zoe','Cool!',1340,220]],
  draw:add=>{add(figB('alex',100,440,{bot:760})+figB('zoe',1300,440,{bot:760}));lunchTable(add,640);
   [['chopsticks',420],['scissors',620],['ruler3',820],['computer',1010]].forEach(([k,x])=>add(prop(k,x,480,190)));}},
 dia:{line:'You use chopsticks to eat noodles.',fs:30,panels:[
  {pic:{f:[['alex','happy']],p:OU('chopsticks'),pr:.62},lines:[['alex','How do you use chopsticks?'],['isla','You use chopsticks to eat noodles.','excited']]},
  {pic:{f:[['leo','happy']],p:OU('scissors'),pr:.62},lines:[['leo','How do you use scissors?'],['zoe','You use scissors to cut paper.','excited']]}]},
 prac:{line:'Which one? Say the sentence!',items:[{p:{comp:[['ruler3',50,0,100],['draw a line',0,100,96],['eat noodles',104,100,96]]}},{p:{comp:[['computer',50,0,100],['cut paper',0,100,96],['type words',104,100,96]]}},{p:{comp:[['scissors',50,0,100],['cut paper',0,100,96],['draw a line',104,100,96]]}}],pills:["You use ___ to ___."]},
 game:{name:'What Is It For?',line:'What Is It For? Say it, then tap.',ask:'How do you use it?',done:'You know every tool!',w:360,fs:24,
  rounds:['computer','ruler','chopsticks','scissors'].map(k=>({name:k,before:{comp:[[PK(k),30,20,140],['q',130,130,60]]},after:{comp:[[USE[k],10,10,180]]},say:`You use ${k==='ruler'?'a ruler':k==='computer'?'a computer':k} to ${USE[k]}.`,lab:USE[k]}))},
 talk:{line:'Choose the right tool! We need to…',max:1,strip:["Use the ___!","You use ___ to ___."],replies:[['zoe','Good idea!'],['alex','How do you use it?']],
  items:Object.values(USE).map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:150,ch:420})},
 recap:{ask:'Choose a thing. How do you use it?',items:['chopsticks','scissors','computer','ruler'],pills:["How do you use ___?","You use ___ to ___."],badges:['chopsticks, scissors, a computer','You use ___ to ___.']},
 skills:['Names chopsticks, scissors, a computer','Asks "How do you use ___?"','Says "You use ___ to ___." for two things'],
 notes:{1:{say:'Ask: "What can you see? What can you do with them?" Point to each thing.',does:'Names a thing.'},
  2:{say:'Point and say each thing. Ruler, noodles and paper are review. Mime using each one.',goal:'chopsticks, scissors, a computer'},
  4:{say:'Point to the big thing at the top: "How do you use a ruler?" The child picks one of the two pictures and says the sentence.'},
  5:{say:'Point: "How do you use it?" The child says "You use a computer to type words." and only then taps.'},
  6:{say:'Tap a task: "We need to cut paper!" The child names the tool: "Use the scissors! You use scissors to cut paper." Try "eat noodles", "draw a line", "type words".',tips:['Scissors: paper only, safe use.']}},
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
