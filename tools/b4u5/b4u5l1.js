// SEARCH: An interactive online English lesson for children (Book 4): everyday problems a broken pencil, a missing book, a wet bag, a lost key, a torn page, a flat ball, What's the matter? My pencil is broken. I can't find my key. It doesn't work., a Problem Detective game where each card opens only after the child says the sentence, a tell-a-problem chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 5 Lesson 1 "What's the Problem?" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). All six problem words are new; "What's the matter?" (Book 3 Unit 3) is kept as review.
const SP={id:'b4u5l1',title:"What's the Problem?",num:1,
 goal:"What's the matter? / My pencil is broken.",frames:["What's the matter?","My ___ is ___.","I can't find my ___.","It doesn't work."],
 words:[{k:'broken pencil',t:'a broken pencil'},{k:'missing book',t:'a missing book'},{k:'wet bag',t:'a wet bag'},{k:'lost key',t:'a lost key'},{k:'torn page',t:'a torn page'},{k:'flat ball',t:'a flat ball'}],
 s1:{line:'Oh no! What is the problem?',bub:[['zoe',"What's the matter?",300,170],['leo','My pencil is broken!',1000,170]],
  draw:add=>{add(prop('broken pencil',330,270,300)+prop('wet bag',650,270,300)+prop('flat ball',970,270,300));add(figB('zoe',40,420,{bot:780}));add(figB('leo',1340,420,{bot:780}));}},
 dia:{line:"What's the matter?",fs:32,panels:[
  {pic:{f:[['zoe','worried'],['leo','sad']],p:'broken pencil'},lines:[['zoe',"What's the matter?"],['leo','My pencil is broken.']]},
  {pic:{f:[['alex','worried'],['isla','sad']],p:{comp:[['lost key',0,0,110],["doesn't work",100,0,110]]}},lines:[['alex',"What's the matter, Isla?"],['isla',"I can't find my key."],['isla',"And my flashlight doesn't work."]]}]},
 prac:{line:"What's the matter? Say the problem.",h:450,items:[{p:{f:[['alex','sad']],p:'wet bag'},t:'Alex'},{p:{f:[['zoe','worried']],p:'missing book'},t:'Zoe'},{p:{f:[['leo','sad']],p:'torn page'},t:'Leo'}],pills:["My ___ is ___.","I can't find my ___."]},
 game:{name:'Problem Detective',line:'Say the problem, then tap.',ask:"What's the matter?",done:'Problem found!',w:230,h:460,fs:18,
  rounds:[['leo','broken pencil','My pencil is broken.'],['alex','wet bag','My bag is wet.'],['zoe','missing book',"I can't find my book."],['isla','lost key',"I can't find my key."],['leo','torn page','My page is torn.'],['alex','flat ball','My ball is flat.']].map(([c,k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'sad']],p:k},say,lab:say}))},
 talk:{line:'Pick a problem. Tell me about it!',max:1,strip:["What's the matter?","My ___ is ___.","It doesn't work."],replies:[['zoe','Oh no! When did it happen?'],['alex',"What's the matter?"]],
  items:[{k:'broken pencil',t:'pencil'},{k:'missing book',t:'book'},{k:'wet bag',t:'bag'},{k:'lost key',t:'key'},{k:'torn page',t:'page'},{k:'flat ball',t:'ball'},{k:"doesn't work",t:'flashlight'}]},
 recap:{ask:"What's the matter? Tell me one problem.",items:['broken pencil','missing book','wet bag','lost key','torn page','flat ball'],pills:["My ___ is ___. / I can't find my ___."],badges:['broken, wet, torn, flat','I can\'t find my ___.']},
 skills:['Says the 6 problem words','Asks "What\'s the matter?"','Says "My ___ is ___." / "I can\'t find my ___."','Explains a problem in two sentences'],
 notes:{1:{say:'Ask: "What is the problem?" Point to the pencil.',does:'Says "broken" or "pencil".'},
  2:{say:'Act each problem: snap a pencil, look around for a key, shiver for wet. The child says it after you.',goal:'a broken pencil, a missing book, a wet bag, a lost key, a torn page, a flat ball'},
  3:{say:'Read panel 1, then panel 2. Then the child is Leo or Isla.'},
  4:{say:'Point to each friend: "What\'s the matter?" The child answers for them.'},
  5:{say:'Describe it first: "Leo wants to write, but…" The child says the problem, then taps.'},
  6:{say:'The child picks one thing and tells you two sentences ("My bag is wet. I can\'t find my book."). Ask one follow up question.',tips:['Pretend problems are best.']}},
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
