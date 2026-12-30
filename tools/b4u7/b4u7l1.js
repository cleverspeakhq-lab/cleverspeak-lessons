// SEARCH: An interactive online English lesson for children (Book 4): celebrations New Year, festival, parade, sports day, family day, fireworks, celebrate, It's a special day. We're celebrating New Year. There is a parade., an Event Reporter game where each card opens only after the child says the sentence, a choose-an-event chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 7 Lesson 1 "A Day to Celebrate" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). birthday (Book 1 Unit 3) is review; school show -> sports day (show is Book 4 Unit 1) and party -> fireworks (Book 1 Unit 3 Birthday Party).
const SP={id:'b4u7l1',title:"A Day to Celebrate",num:1,
 goal:"We're celebrating New Year. / There is a parade.",frames:["It's a special day.","We're celebrating ___.","There is ___.","There are ___."],
 words:[{k:'New Year'},{k:'festival',t:'a festival'},{k:'parade',t:'a parade'},{k:'sports day'},{k:'family day'},{k:'fireworks'},{k:'celebrate'}],review:[{k:'birthday',t:'a birthday'}],
 s1:{line:'Look at the calendar! So many special days!',bub:[['zoe',"It's a special day!",300,170],['alex','There is a parade!',1040,170]],
  draw:add=>{add(prop('New Year',330,270,300)+prop('parade',650,270,300)+prop('sports day',970,270,300));add(figB('zoe',40,420,{bot:780}));add(figB('alex',1340,420,{bot:780}));}},
 dia:{line:"It's a special day.",fs:32,panels:[
  {pic:{f:[['zoe','excited'],['alex','happy']],p:'fireworks'},lines:[['zoe',"It's a special day!"],['alex',"We're celebrating New Year."],['zoe','There are fireworks!']]},
  {pic:{f:[['isla','excited'],['leo','happy']],p:'festival'},lines:[['isla',"What are we celebrating?"],['leo',"We're celebrating a festival."],['isla','There is a parade, too!']]}]},
 prac:{line:'What is happening? Say it!',h:450,items:[{p:'sports day'},{p:'family day'},{p:'parade'}],pills:["We're celebrating ___.","There is a ___."]},
 game:{name:'Event Reporter',line:'Report the event, then tap.',ask:'What are we celebrating?',done:'Great reporting!',w:270,h:460,fs:18,
  rounds:[['alex','New Year',"We're celebrating New Year."],['zoe','festival','There is a festival.'],['leo','parade','There is a parade.'],['isla','sports day',"We're celebrating sports day."],['alex','fireworks','There are fireworks!']].map(([c,k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'excited']],p:k},say,lab:say}))},
 talk:{line:'Pick a special day for a friend!',max:2,strip:["It's a special day.","We're celebrating ___.","There is ___.","There are ___."],replies:[['leo','What are we celebrating?'],['zoe','Wow! What can we see there?']],
  items:[{k:'New Year'},{k:'festival',t:'a festival'},{k:'sports day'},{k:'family day'},{k:'birthday',t:'a birthday'},{k:'parade',t:'a parade'},{k:'fireworks'},{k:'music'}]},
 recap:{ask:'What are we celebrating today?',items:['New Year','festival','parade','sports day','family day','fireworks','celebrate'],pills:["We're celebrating ___.","There is ___. / There are ___."],badges:['New Year, festival, sports day','parade, fireworks, celebrate']},
 skills:['Says the 7 celebration words','Says "It\'s a special day."','Says "We\'re celebrating ___."','Says "There is / There are ___."'],
 notes:{1:{say:'Ask: "What special days can you see?" Point to each picture.',does:'Says "fireworks" or "New Year".'},
  2:{say:'Say each word. "Celebrate" = cheer and clap! The small card is an old word: a birthday.',goal:'New Year, festival, parade, sports day, family day, fireworks, celebrate'},
  4:{say:'Point to each picture: "What are they celebrating? What is there?"'},
  5:{say:'The child is a TV reporter: says the event, then taps. Then ask "What is happening there?"'},
  6:{say:'The child picks a special day for a friend and says what it is and one thing there.',tips:['Made-up events are fine.']}},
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
