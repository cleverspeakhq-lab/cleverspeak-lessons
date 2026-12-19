// SEARCH: An interactive online English lesson for young children (Book 3): telling the time, five o'clock, four thirty, twelve thirty, two thirty, Let's meet at five o'clock. OK. See you then! See you!, a Clock Match game where each card opens only after the child says the time, a plan-a-meeting chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 7 Lesson 3 "Let's Meet Here" (Jaypee's manuscript, 2026-12-19). "thirty" is new; six forty-five and "on time / late" are left out (too much for one lesson). o'clock was taught in Book 2 Unit 7. Pretend meetings only.
const SP={id:'b3u7l3',title:"Let's Meet Here",num:3,
 goal:"Let's meet at four thirty. / OK. See you!",frames:["Let's meet at ___.","OK. See you then!","See you!"],
 words:[{k:'four thirty'},{k:'twelve thirty'},{k:'two thirty'}],review:[{k:"five o'clock"},{k:"three o'clock"},{k:'park'}],
 s1:{line:'Isla and Alex want to meet. When?',bub:[['isla',"Let's meet at five o'clock.",300,170],['alex','OK. See you!',1250,170]],
  draw:add=>{add(prop('park',380,330,380)+prop("five o'clock",860,230,380));add(figB('isla',60,420,{bot:780}));add(figB('alex',1330,420,{bot:780}));}},
 dia:{line:"Let's meet at five o'clock.",panels:[
  {pic:{f:[['isla','happy'],['alex','happy']],p:"five o'clock"},lines:[['isla',"Let's meet at five o'clock."],['alex','OK.']]},
  {pic:{f:[['isla','excited'],['alex','excited']],p:"five o'clock"},lines:[['isla','See you then!'],['alex','See you!']]}]},
 prac:{line:'What time? Look and say.',h:450,items:[{p:'four thirty',t:'four thirty'},{p:'twelve thirty',t:'twelve thirty'},{p:'two thirty',t:'two thirty'}],pills:["Let's meet at ___."]},
 game:{name:'Clock Match',line:'Say the time, then tap.',ask:'What time?',done:'You can tell the time!',w:350,h:460,fs:24,
  rounds:[['zoe','four thirty'],['leo','twelve thirty'],['alex',"five o'clock"],['isla','two thirty']].map(([c,k])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'excited']],p:k},say:`Let's meet at ${k}.`,lab:`Let's meet at ${k}.`,reply:'OK. See you then!',rc:c}))},
 talk:{line:'Plan a meeting for two friends! Pick a time.',max:1,strip:["Let's meet at ___.","OK. See you then!","See you!"],replies:[['alex','OK. See you then!'],['zoe','See you!']],
  items:['four thirty','twelve thirty','two thirty',"five o'clock"].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:430,cw:340})},
 recap:{ask:"Point to a clock. Let's meet at ___!",items:['four thirty','twelve thirty','two thirty'],pills:["Let's meet at ___.","OK. See you!"],badges:['four thirty, twelve thirty','Let\'s meet at ___.']},
 skills:['Says four thirty, twelve thirty, two thirty','Says "Let\'s meet at ___."','Answers "OK. See you then!"','Says "See you!"'],
 notes:{1:{say:'Ask: "What time is it on the clock?" ("Five o\'clock.")',does:'Says a time or a number.'},
  2:{say:'Point to the long hand: at the bottom = thirty. Say each time; the child says it after you. The small cards are review.',goal:'four thirty, twelve thirty, two thirty'},
  4:{say:'Point to a clock: "What time?" ("Four thirty.") Then: "Let\'s meet at four thirty."'},
  5:{say:'The child says "Let\'s meet at ___." for the clock, then taps. The friend says "OK. See you then!"'},
  6:{say:'The child picks a time for two friends to meet at the park. You answer "OK. See you then!" Then swap.',tips:['Pretend times only. Never ask about the child\'s real day.']}},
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
