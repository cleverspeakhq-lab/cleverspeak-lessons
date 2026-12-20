// SEARCH: An interactive online English lesson for children (Book 4): weekend plans weekend, plan, schedule, bring, prepare, decide, What are we going to do? Let's have a picnic. Who can come? I'll bring some snacks. Great! See you on Saturday., a Plan Checklist game where each card opens only after the child says the sentence, a plan-our-weekend chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 3 Lesson 4 "Our Weekend Plan" (Jaypee's Book 4 manuscript, 2026-12-20). All words new. Puts together going to (L1), invitations (L2) and meeting times (L3).
const SP={id:'b4u3l4',title:"Our Weekend Plan",num:4,
 goal:"What are we going to do? / Let's have a picnic. / I'll bring some snacks.",frames:["What are we going to do?","Let's ___.","Who can come?","I'll bring ___.","See you on Saturday."],
 words:[{k:'weekend'},{k:'plan'},{k:'schedule'},{k:'bring'},{k:'prepare'},{k:'decide'}],
 s1:{line:"The weekend is coming! Let's make a plan.",bub:[['alex','What are we going to do?',260,170],['isla',"Let's have a picnic!",1000,170]],
  draw:add=>{add(prop('weekend',330,270,300)+prop('plan',650,270,300)+prop('picnic',970,270,300));add(figB('alex',40,420,{bot:780}));add(figB('isla',1340,420,{bot:780}));}},
 dia:{line:"Let's have a picnic!",fs:32,panels:[
  {pic:{f:[['alex','happy'],['isla','excited']],p:'picnic'},lines:[['alex','What are we going to do?'],['isla',"Let's have a picnic!"],['alex','Who can come?']]},
  {pic:{f:[['zoe','excited'],['leo','happy']],p:'snacks'},lines:[['zoe',"I'll bring some snacks."],['leo','Great! See you on Saturday.']]}]},
 prac:{line:'What will you bring? Say it!',h:450,items:[{p:'snacks',t:'some snacks'},{p:'ball',t:'a ball'},{p:'bottle',t:'some water'}],pills:["I'll bring ___."]},
 game:{name:'Plan Checklist',line:'Say it, then tap.',ask:'What will you bring?',done:'Our plan is ready!',w:350,h:460,fs:22,
  rounds:[['isla','sandwich','some sandwiches'],['leo','ball','a ball'],['zoe','bottle','some water'],['alex','blanket','a blanket']].map(([c,k,n])=>({name:c+k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'excited']],p:k},say:`I'll bring ${n}.`,lab:`I'll bring ${n}.`,reply:'Great!',rc:c==='isla'?'alex':'isla'}))},
 talk:{line:"Let's plan our weekend! Pick an activity.",max:1,strip:["Let's ___.","Who can come?","I'll bring ___."],replies:[['isla','Great idea!'],['leo',"I'll bring some snacks."]],
  items:[{k:'picnic',t:'have a picnic'},{k:'movie night',t:'have a movie night'},{k:'concert',t:'go to a concert'},{k:'museum',t:'visit a museum'},{k:'playing basketball',t:'play basketball'},{k:'camping',t:'go camping'}],draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:330})},
 recap:{ask:'What are we going to do this weekend?',items:['weekend','plan','schedule','bring','prepare','decide'],pills:["Let's ___. I'll bring ___.","See you on Saturday!"],badges:['weekend, plan, schedule','bring, prepare, decide']},
 skills:['Says weekend, plan, schedule, bring, prepare, decide','Suggests: "Let\'s ___."','Says "I\'ll bring ___."','Closes: "See you on Saturday."'],
 notes:{1:{say:'Ask: "What are we going to do this weekend?" Point to the picnic.',does:'Says "picnic" or "Let\'s have a picnic."'},
  2:{say:'Say each word with the picture. The child says it after you.',goal:'weekend, plan, schedule, bring, prepare, decide'},
  4:{say:'Point: "What will you bring?" ("I\'ll bring some snacks.")'},
  5:{say:'The child says what they will bring for the card, then taps. A friend says "Great!"'},
  6:{say:'Plan the weekend together: the child suggests "Let\'s ___." You ask "Who can come?" and "What will you bring?" Finish: "See you on Saturday!"',tips:['Pretend plans are fine.']}},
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
