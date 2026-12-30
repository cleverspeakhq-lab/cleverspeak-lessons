// SEARCH: An interactive online English lesson for children (Book 4): sequence words first, next, then, after that, finally, morning, afternoon, evening, First, we visited the park. Then, we played a game. After that, we had lunch. Finally, we went home., a Story Order game where each card opens only after the child says the sentence, a tell-me-about-a-fun-day chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 2 Lesson 2 "A Day to Remember" (Jaypee's Book 4 manuscript, 2026-12-20). first, then and morning were taught in Book 1/2, so they are review; new: next, after that, finally, afternoon, evening.
const SP={id:'b4u2l2',title:"A Day to Remember",num:2,
 goal:"First, we visited the park. Then, we played a game.",frames:["First, we ___.","Next, we ___.","Then, we ___.","After that, we ___.","Finally, we ___."],
 words:[{k:'next'},{k:'after that'},{k:'finally'},{k:'afternoon'},{k:'evening'}],review:[{k:'first'},{k:'then'},{k:'morning'}],
 s1:{line:"Zoe's day out! What did they do first?",bub:[['alex','What did you do?',300,170],['zoe','First, we visited the park.',880,170]],
  draw:add=>{add(prop('park',330,270,300)+prop('ball',650,270,300)+prop('lunch',970,270,300));add(figB('alex',40,420,{bot:780}));add(figB('zoe',1340,420,{bot:780}));}},
 dia:{line:'First, then, after that, finally',ph:300,fs:32,panels:[
  {pic:{f:[['zoe','excited'],['alex','happy']],p:'park'},lines:[['zoe','First, we visited the park.'],['alex','What did you do next?']]},
  {pic:{f:[['zoe','excited']],p:{comp:[['ball',0,0,100],['lunch',100,0,100],['go home',50,95,105]]}},lines:[['zoe','Then, we played a game.'],['zoe','After that, we had lunch.'],['zoe','Finally, we went home.']]}]},
 prac:{line:"Tell Zoe's day in order!",h:450,items:[{p:'park',t:'1 First'},{p:'ball',t:'2 Then'},{p:'lunch',t:'3 After that'},{p:'go home',t:'4 Finally'}],pills:["First, we ___. Then, we ___.","After that, we ___. Finally, we ___."]},
 game:{name:'Story Order',line:'Say the sentence, then tap.',ask:'What did you do?',done:'What a great day!',w:270,h:460,fs:19,
  rounds:[['first','visit','First, we visited Grandma.'],['next','footprints','Next, we walked to the park.'],['then','ball','Then, we played soccer.'],['after that','make food','After that, we cooked dinner.'],['finally','watch TV','Finally, we watched a movie.']].map(([q,k,say],i)=>({name:q,before:{comp:[[q,0,0,90],[k,60,60,140]]},after:{f:[[['leo','isla','alex','zoe','leo'][i],'excited']],p:k},say,lab:say}))},
 talk:{line:'Tell me about a fun day! Pick three things.',max:3,strip:["First, we ___.","Then, we ___.","Finally, we ___."],replies:[['alex','What did you do next?'],['zoe','Wow, fun!']],
  items:[{k:'park',t:'went to the park'},{k:'ball',t:'played a game'},{k:'lunch',t:'ate lunch'},{k:'go home',t:'went home'},{k:'museum',t:'visited a museum'},{k:'watch TV',t:'watched a movie'}]},
 recap:{ask:'Tell me your day: First…',items:['first','next','then','after that','finally','afternoon','evening'],pills:["First, we ___. Then, we ___. Finally, we ___."],badges:['next, after that, finally','afternoon, evening']},
 skills:['Says first, next, then, after that, finally','Says morning, afternoon, evening','Tells three events in order','Asks "What did you do next?"'],
 notes:{1:{say:'Ask: "What did they do first?" Point to the park.',does:'Says "park" or "First, park".'},
  2:{say:'Count on your fingers: first (1), next (2), then (3), after that (4), finally (5). Then point to the sky pictures: morning, afternoon, evening.',goal:'next, after that, finally, afternoon, evening'},
  3:{say:'Read panel 1, then panel 2. Point to each picture as you read. Then the child is Zoe.'},
  4:{say:'Point to each picture in order. The child tells the whole day.'},
  5:{say:'The big number shows the step. The child says the sentence for the card, then taps.'},
  6:{say:'The child picks three things and tells the day in order. Ask "What did you do next?"',tips:['Pretend days are fine.']}},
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
