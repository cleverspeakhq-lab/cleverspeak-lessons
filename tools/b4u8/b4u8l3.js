// SEARCH: An interactive online English lesson for children (Book 4): an adventure as it happens a bridge, a path, a shelter, slippery, cross the bridge, follow the path, We are walking. We can see a bridge. Suddenly, it starts to rain. Let's find shelter., an Adventure Problem game where each card opens only after the child says the next step, a narrate-a-moment chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 8 Lesson 3 "The Adventure Begins" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). suddenly, problem (Book 4 Unit 2), help, let's, try (Books 1-2, Book 4 Unit 5) are review; we are / we can see / next become frames, and new scene words: a bridge, a path, a shelter, slippery, cross the bridge, follow the path.
const SP={id:'b4u8l3',title:"The Adventure Begins",num:3,
 goal:"We can see a bridge. / Suddenly, it starts to rain.",frames:["We are ___.","We can see ___.","Suddenly, ___.","Let's ___."],
 words:[{k:'bridge',t:'a bridge'},{k:'path',t:'a path'},{k:'shelter',t:'a shelter'},{k:'slippery'},{k:'cross the bridge'},{k:'follow the path'}],
 s1:{line:'We are here! What can you see?',bub:[['alex','What can you see?',300,170],['isla','We can see a bridge!',1040,170]],
  draw:add=>{add(prop('path',330,270,300)+prop('bridge',650,270,300)+prop('waterfall',970,270,300));add(figB('alex',40,420,{bot:780}));add(figB('isla',1340,420,{bot:780}));}},
 dia:{line:'Suddenly, ___.',fs:32,panels:[
  {pic:{f:[['isla','happy'],['alex','excited']],p:'bridge'},lines:[['isla','We are walking.'],['alex','We can see a bridge.']]},
  {pic:{f:[['isla','surprised'],['alex','worried']],p:'rainy'},lines:[['isla','Suddenly, it starts to rain!'],['alex',"Let's find shelter!"]]}]},
 prac:{line:'What is happening? What can they do?',h:450,items:[{p:'path',t:'We are…'},{p:'slippery',t:'Suddenly…'},{p:'shelter',t:"Let's…"}],pills:["We are ___. We can see ___.","Suddenly, ___. Let's ___."]},
 game:{name:'Adventure Problem',line:'Say what to do, then tap.',ask:'What should we do?',done:'Adventure saved!',w:270,h:460,fs:17,
  rounds:[['leo','rainy',"Suddenly, it rains. Let's find shelter."],['zoe','slippery',"It's slippery! Let's be careful."],['alex','cross the bridge',"Let's cross the bridge."],['isla','follow the path',"We're lost! Let's follow the path."],['leo','compass',"Let's check the compass."]].map(([c,k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'surprised']],p:k},say,lab:say,reply:'Good idea! Let\'s go!',rc:c}))},
 talk:{line:'Tell the adventure! Pick two pictures.',max:2,strip:["We can see ___.","Suddenly, ___.","Let's ___."],replies:[['zoe','Oh no! What happened next?'],['leo','What can you see?']],
  items:[{k:'bridge',t:'a bridge'},{k:'path',t:'a path'},{k:'cave',t:'a cave'},{k:'waterfall',t:'a waterfall'},{k:'rainy',t:'it rains'},{k:'slippery',t:"it's slippery"},{k:'shelter',t:'a shelter'},{k:'lost key',t:'a lost key'}]},
 recap:{ask:'What can you see? What happens?',items:['bridge','path','shelter','slippery','cross the bridge','follow the path'],pills:["We can see ___. Suddenly, ___. Let's ___."],badges:['a bridge, a path, a shelter','slippery, cross, follow']},
 skills:['Says a bridge, a path, a shelter, slippery, cross, follow','Says "We are ___. We can see ___."','Says "Suddenly, ___."','Suggests a next step with "Let\'s ___."'],
 notes:{1:{say:'Ask: "What can you see?" Point to each place.',does:'Says "bridge" or "path".'},
  2:{say:'Say each word with an action: walk on a line (path), slide (slippery), cover your head (shelter).',goal:'a bridge, a path, a shelter, slippery, cross the bridge, follow the path'},
  4:{say:'Point left to right. The child says what is happening, then the next step.'},
  5:{say:'Describe the problem first ("Suddenly, it rains!"). The child says what to do, then taps.'},
  6:{say:'The child picks two pictures and tells a short adventure moment. Then you ask one question as a friend.',tips:['Sound effects make it fun!']}},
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
