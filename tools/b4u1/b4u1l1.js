// SEARCH: An interactive online English lesson for children (Book 4): hobbies cycling, taking photos, playing chess, playing basketball, baking, fishing, camping, gardening, What do you like doing? I like taking photos. I don't like fishing. What about you?, a Hobby Show game where each card opens only after the child speaks, a hobby chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 1 Lesson 1 "What Do You Like Doing?" (Jaypee's Book 4 manuscript, 2026-12-20). drawing, dancing, singing, swimming, reading and playing soccer were taught in Book 1/2, so the new hobbies are cycling, taking photos, chess, basketball, baking, fishing, camping, gardening (drawing, singing = review).
const TU=(k,up)=>({comp:[[k,0,0,160],[up?'thumbup':'thumbdown',125,125,75]]});
const SP={id:'b4u1l1',title:"What Do You Like Doing?",num:1,
 goal:"What do you like doing? / I like taking photos.",frames:["What do you like doing?","I like ___.","I don't like ___.","What about you?"],
 words:[{k:'cycling'},{k:'taking photos'},{k:'playing chess'},{k:'playing basketball'},{k:'baking'},{k:'fishing'},{k:'camping'},{k:'gardening'}],review:[{k:'drawing',p:'a_drawing'},{k:'singing',p:'a_singing'}],
 s1:{line:'A hobby show! What can you see?',bub:[['isla','What do you like doing?',260,170],['alex','I like taking photos!',1000,170]],
  draw:add=>{add(prop('taking photos',330,270,300)+prop('playing chess',650,270,300)+prop('playing basketball',970,270,300));add(figB('isla',40,420,{bot:780}));add(figB('alex',1340,420,{bot:780}));}},
 dia:{line:'What do you like doing?',panels:[
  {pic:{f:[['isla','happy'],['alex','excited']],p:'taking photos'},lines:[['isla','What do you like doing?'],['alex','I like taking photos.']]},
  {pic:{f:[['zoe','happy'],['leo','happy']],p:'baking'},lines:[['zoe','I like baking. What about you?'],['leo',"I don't like baking. I like chess!"]]}]},
 prac:{line:'Look at the thumbs. Say it!',h:450,items:[{p:TU('cycling',1)},{p:TU('fishing',0)},{p:TU('gardening',1)}],pills:["I like ___.","I don't like ___."]},
 game:{name:'Hobby Show',line:'Say it, then tap.',ask:'What do you like doing?',done:'Great hobby show!',w:230,h:460,fs:24,
  rounds:[['alex','taking photos',1],['leo','playing chess',1],['zoe','fishing',0],['isla','baking',1],['leo','camping',0],['zoe','gardening',1]].map(([c,k,up])=>({name:c+k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,up?'excited':'sad']],p:TU(k,up)},say:up?`I like ${k}.`:`I don't like ${k}.`,lab:up?`I like ${k}.`:`I don't like ${k}.`}))},
 talk:{line:'What do you like doing? Pick one and tell me!',max:1,strip:["I like ___.","I don't like ___.","What about you?"],replies:[['alex','Me too!'],['zoe','Cool! What about you?']],
  items:['cycling','taking photos','playing chess','playing basketball','baking','fishing','camping','gardening'].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:340})},
 recap:{ask:'What do you like doing?',items:['cycling','taking photos','playing chess','playing basketball','baking','fishing','camping','gardening'],pills:["I like ___. / I don't like ___."],badges:['8 hobbies',"I like ___. / I don't like ___."]},
 skills:['Says the 8 hobbies','Asks "What do you like doing?"','Says "I like ___." / "I don\'t like ___."','Adds "What about you?" or one more detail'],
 notes:{1:{say:'Ask: "What do you like doing?" Point to the camera: "Do you like taking photos?"',does:'Says a hobby or "yes".'},
  2:{say:'Say each hobby with an action. The child says it after you. Drawing and singing are review.',goal:'cycling, taking photos, playing chess, playing basketball, baking, fishing, camping, gardening'},
  4:{say:'Thumb up = "I like ___." Thumb down = "I don\'t like ___." Point and wait.'},
  5:{say:'The child says the sentence for the card (thumb up or down), then taps.'},
  6:{say:'The child picks a hobby and says "I like ___." React, then ask a follow-up: "How often?" "Who with?" Then the child asks you "What about you?"',tips:['Pretend answers are fine.']}},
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
