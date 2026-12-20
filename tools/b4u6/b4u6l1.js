// SEARCH: An interactive online English lesson for children (Book 4): transport by plane, by taxi, by subway, by ferry, on foot, How do you get there? I go by train. We can travel by plane., a Travel Choice game where each card opens only after the child says the sentence, a plan-a-journey chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 6 Lesson 1 "How Do We Get There?" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). bus, train, car, boat (Book 1 Unit 8) and ride (Book 1) are review; new: by plane, by taxi, by subway, by ferry, on foot, travel.
const SP={id:'b4u6l1',title:"How Do We Get There?",num:1,
 goal:"How do you get there? / I go by train.",frames:["How do you get there?","I go by ___.","We can travel by ___.","I go on foot."],
 words:[{k:'by plane'},{k:'by taxi'},{k:'by subway'},{k:'by ferry'},{k:'on foot'}],review:[{k:'by bus'},{k:'by train'},{k:'car',t:'by car'}],
 s1:{line:'A trip! How can they get there?',bub:[['alex','How do we get there?',300,170],['zoe','We can travel by plane!',960,170]],
  draw:add=>{add(prop('plane',330,270,300)+prop('train',650,270,300)+prop('ferry',970,270,300));add(figB('alex',40,420,{bot:780}));add(figB('zoe',1340,420,{bot:780}));}},
 dia:{line:'How do you get there?',fs:32,panels:[
  {pic:{f:[['isla','happy'],['leo','happy']],p:'train'},lines:[['isla','How do you get to school?'],['leo','I go by train.']]},
  {pic:{f:[['alex','excited'],['zoe','excited']],p:{comp:[['plane',0,0,110],['ferry',100,0,110]]}},lines:[['alex','How do we get to the island?'],['zoe','We can travel by plane.'],['alex','Or by ferry!']]}]},
 prac:{line:'How do they travel? Say it!',h:450,items:[{p:{f:[['leo','happy']],p:'subway'},t:'Leo'},{p:{f:[['isla','happy']],p:'on foot'},t:'Isla'},{p:{f:[['alex','happy']],p:'taxi'},t:'Alex'}],pills:["He goes by ___.","She goes on foot."]},
 game:{name:'Travel Choice',line:'Say how, then tap.',ask:'How do you get there?',done:'Great traveler!',w:270,h:460,fs:19,
  rounds:[['zoe','plane','We can travel by plane.','Far away, over the sea'],['leo','subway','I go by subway.','Under the big city'],['isla','on foot','I go on foot.','Just next door'],['alex','ferry','We can travel by ferry.','To a small island'],['zoe','taxi','I go by taxi.','To the station, fast']].map(([c,k,say,ctx])=>({name:k,before:{comp:[['q',50,20,100]]},after:{f:[[c,'excited']],p:k},say,lab:say}))},
 talk:{line:'Plan a journey! Pick a place and a way.',max:2,strip:["How do you get there?","I go by ___."],replies:[['isla','How do you get there?'],['leo','Cool! How long does it take?']],
  items:[{k:'beach',t:'the beach'},{k:'museum',t:'a museum'},{k:'island',t:'an island'},{k:'plane',t:'by plane'},{k:'taxi',t:'by taxi'},{k:'subway',t:'by subway'},{k:'ferry',t:'by ferry'},{k:'on foot'}]},
 recap:{ask:'How do you get to school?',items:['by plane','by taxi','by subway','by ferry','on foot'],pills:["I go by ___. / I go on foot."],badges:['by plane, by taxi, by subway','by ferry, on foot']},
 skills:['Says by plane, by taxi, by subway, by ferry, on foot','Asks "How do you get there?"','Says "I go by ___."','Plans a journey for a character'],
 notes:{1:{say:'Ask: "How can they get there?" Point to the plane.',does:'Says "plane" or "by plane".'},
  2:{say:'Say each word. "On foot" = walk with your fingers. The small cards are old words with "by".',goal:'by plane, by taxi, by subway, by ferry, on foot'},
  4:{say:'Point to each friend: "How does he go?"'},
  5:{say:'Give the clue first: "Far away, over the sea." The child says how, then taps the card. Clues: far away = plane; under the city = subway; next door = on foot; a small island = ferry; to the station fast = taxi.'},
  6:{say:'The child picks a place and a way, and tells how a friend gets there. Ask "Why?"',tips:['No real home addresses.']}},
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
