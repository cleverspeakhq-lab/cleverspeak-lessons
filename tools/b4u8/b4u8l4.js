// SEARCH: An interactive online English lesson for children (Book 4): the final adventure story planned a trip, by train, saw a waterfall, it started to rain, found a cave, in the end, First, we planned a trip. Then, we traveled by train. We saw a waterfall. Suddenly, it started to rain. In the end, we found a cave., a Final Story game where each card opens only after the child tells that part, a lead-the-story chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 8 Lesson 4 "Our Big Adventure Story" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). A review lesson by design: the story cards use words from Units 1 to 7.
const SP={id:'b4u8l4',title:"Our Big Adventure Story",num:4,
 goal:"First, we planned a trip. … In the end, we found a cave.",frames:["First, we planned ___.","Then, we ___.","We saw ___.","Suddenly, ___.","In the end, ___."],
 words:[{k:'planned a trip'},{k:'by train',t:'traveled by train'},{k:'saw a waterfall'},{k:'it started to rain'},{k:'found a cave'},{k:'in the end'}],
 s1:{line:'Our big adventure story! Will you tell it?',bub:[['isla','Can you tell our story?',300,170],['leo','Yes! First, we planned a trip.',940,170]],
  draw:add=>{add(prop('planned a trip',330,270,300)+prop('train',650,270,300)+prop('adventure',970,270,300));add(figB('isla',40,420,{bot:780}));add(figB('leo',1340,420,{bot:780}));}},
 dia:{line:'Our adventure story',ph:300,fs:28,panels:[
  {pic:{f:[['leo','happy']],p:{comp:[['planned a trip',0,0,100],['train',100,0,100]]}},lines:[['leo','First, we planned a trip.'],['leo','Then, we traveled by train.'],['leo','We saw a waterfall.']]},
  {pic:{f:[['zoe','surprised']],p:{comp:[['rainy',0,0,100],['cave',100,0,100]]}},lines:[['zoe','Suddenly, it started to rain!'],['zoe','In the end, we found a cave.'],['zoe','It was amazing!']]}]},
 prac:{line:'Build the story! Say each part.',h:420,items:[{p:'planned a trip',t:'First'},{p:'train',t:'Then'},{p:'rainy',t:'Suddenly'},{p:'cave',t:'In the end'}],pills:["First, ___. Then, ___.","Suddenly, ___. In the end, ___."]},
 game:{name:'Final Story',line:'Tell this part, then tap.',ask:'What happened?',done:'The best story ever!',w:230,h:460,fs:17,
  rounds:[['isla','planned a trip','First, we planned a trip.'],['alex','train','Then, we traveled by train.'],['zoe','waterfall','We saw a waterfall.'],['leo','rainy','Suddenly, it started to rain.'],['isla','cave','In the end, we found a cave.'],['alex','amazing','It was amazing!']].map(([c,k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'excited']],p:k},say,lab:say}))},
 talk:{line:'Your story! Pick four pictures and tell it.',max:4,strip:["First, we ___.","Suddenly, ___.","In the end, we ___."],replies:[['zoe','What happened next?'],['leo','Wow! What was the best part?']],
  items:[{k:'planned a trip'},{k:'plane',t:'went by plane'},{k:'ferry',t:'went by ferry'},{k:'castle',t:'saw a castle'},{k:'waterfall',t:'saw a waterfall'},{k:'rainy',t:'it rained'},{k:'lost key',t:'found a lost key'},{k:'fireworks',t:'saw fireworks'}]},
 recap:{ask:'Tell me our adventure story!',items:['planned a trip','by train','saw a waterfall','it started to rain','found a cave','in the end'],pills:["First, ___. Then, ___. In the end, ___."],badges:['a whole story','Book 4 words!']},
 skills:['Tells a story from pictures in order','Uses First / Then / Suddenly / In the end','Uses words from across Book 4','Answers a question and asks one back'],
 notes:{1:{say:'Ask: "Can you tell our story?" Point to the pictures.',does:'Says a word from the pictures.'},
  2:{say:'These are story parts from the whole book. Say each one, the child says it after you.',goal:'planned a trip, traveled by train, saw a waterfall, it started to rain, found a cave, in the end'},
  4:{say:'Point to the pictures in order. The child builds the story.'},
  5:{say:'The child tells each part without reading, then taps. Ask one follow-up question at a time.'},
  6:{say:'The child picks four pictures and tells their own story, answers your question, then asks you one question back.',tips:['Celebrate! This is the end of Book 4.']}},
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
