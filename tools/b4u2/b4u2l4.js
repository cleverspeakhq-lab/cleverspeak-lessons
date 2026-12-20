// SEARCH: An interactive online English lesson for children (Book 4): story words story, surprise, problem, suddenly, because, missed the bus, What happened? We missed the bus. What did you do? We walked to school. We were late because it rained., a Story Cards game where each card opens only after the child says the sentence, a make-a-story chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 2 Lesson 4 "Tell Us What Happened" (Jaypee's Book 4 manuscript, 2026-12-20). "together" (Book 1/2) is replaced by "missed the bus" from the story.
const SP={id:'b4u2l4',title:"Tell Us What Happened",num:4,
 goal:"What happened? / We missed the bus.",frames:["What happened?","We ___.","What did you do?","We were late because ___."],
 words:[{k:'story'},{k:'surprise'},{k:'problem'},{k:'suddenly'},{k:'because'},{k:'missed the bus'}],
 s1:{line:'Oh no! What happened?',bub:[['isla','What happened?',300,170],['alex','We missed the bus!',1050,170]],
  draw:add=>{add(prop('missed the bus',330,270,300)+prop('rainy',650,270,300)+prop('footprints',970,270,300));add(figB('isla',40,420,{bot:780}));add(figB('alex',1340,420,{bot:780}));}},
 dia:{line:'What happened?',fs:32,panels:[
  {pic:{f:[['isla','worried'],['alex','sad']],p:'missed the bus'},lines:[['isla','What happened?'],['alex','We missed the bus.']]},
  {pic:{f:[['isla','happy'],['alex','tired']],p:'because'},lines:[['isla','What did you do?'],['alex','We walked to school.'],['alex','We were late because it rained.']]}]},
 prac:{line:'Tell the story: beginning, middle, end.',h:450,items:[{p:'missed the bus',t:'Beginning'},{p:'footprints',t:'Middle'},{p:'because',t:'End'}],pills:["We missed the bus. Then, we ___.","We were late because ___."]},
 game:{name:'Story Cards',line:'Say the sentence, then tap.',ask:'What happened?',done:'Great storyteller!',w:350,h:460,fs:20,
  rounds:[['alex','missed the bus','We missed the bus.'],['isla','rainy','Suddenly, it rained.'],['leo','footprints','We walked to school.'],['zoe','because','We were late because it rained.']].map(([c,k,say])=>({name:c+k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'surprised']],p:k},say,lab:say}))},
 talk:{line:'Make a story! Pick three pictures.',max:3,strip:["What happened?","Suddenly, ___.","We ___ because ___."],replies:[['alex','What did you do?'],['isla','Wow! What happened next?']],
  items:[{k:'missed the bus'},{k:'rainy',t:'it rained'},{k:'found',t:'found a key'},{k:'footprints',t:'walked home'},{k:'surprise',t:'a surprise'},{k:'late',t:'we were late'},{k:'problem',t:'a problem'},{k:'cave',t:'saw a cave'}]},
 recap:{ask:'What happened? Tell me the story.',items:['story','surprise','problem','suddenly','because','missed the bus'],pills:["What happened? We ___.","We were late because ___."],badges:['story, surprise, problem','suddenly, because']},
 skills:['Says story, surprise, problem, suddenly, because','Asks "What happened?"','Tells a beginning, middle and end','Uses "because" once'],
 notes:{1:{say:'Ask: "What happened?" Point to the bus.',does:'Says "bus" or "They missed the bus."'},
  2:{say:'Say each word with a picture. Suddenly = clap your hands! Because = point from the rain to the clock.',goal:'story, surprise, problem, suddenly, because, missed the bus'},
  4:{say:'Point to beginning, middle, end. The child tells the story with three sentences.'},
  5:{say:'The child says the sentence for the card, then taps.'},
  6:{say:'The child picks three pictures and tells a story. Ask "What happened?" and "What did you do?" Help with "because".',tips:['Made-up stories are best.']}},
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
