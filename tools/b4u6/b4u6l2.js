// SEARCH: An interactive online English lesson for children (Book 4): destinations a big city, the countryside, a castle, a theme park, Where would you like to go? I'd like to visit a castle. I want to see the rides., a Destination Picker game where each card opens only after the child says the sentence, a recommend-a-place chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 6 Lesson 2 "Where Would You Like to Go?" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). the beach (Book 3), the mountains, an island (Book 4 Unit 4) and a museum (Book 4 Unit 3) are review; new: a big city, the countryside, a castle, a theme park.
const SP={id:'b4u6l2',title:"Where Would You Like to Go?",num:2,
 goal:"Where would you like to go? / I'd like to visit a castle.",frames:["Where would you like to go?","I'd like to visit ___.","I want to see ___."],
 words:[{k:'big city',t:'a big city'},{k:'countryside',t:'the countryside'},{k:'castle',t:'a castle'},{k:'theme park',t:'a theme park'}],review:[{k:'the beach'},{k:'the mountains'},{k:'an island'},{k:'a museum'}],
 s1:{line:'Look at the map! Where can they go?',bub:[['leo','Where would you like to go?',300,170],['isla',"I'd like to visit a castle!",960,170]],
  draw:add=>{add(prop('big city',330,270,300)+prop('castle',650,270,300)+prop('theme park',970,270,300));add(figB('leo',40,420,{bot:780}));add(figB('isla',1340,420,{bot:780}));}},
 dia:{line:'Where would you like to go?',fs:32,panels:[
  {pic:{f:[['leo','happy'],['isla','excited']],p:'castle'},lines:[['leo','Where would you like to go?'],['isla',"I'd like to visit a castle."],['isla','I want to see the towers.']]},
  {pic:{f:[['zoe','excited'],['alex','happy']],p:'theme park'},lines:[['zoe',"I'd like to visit a theme park."],['alex','Why?'],['zoe','I want to see the rides!']]}]},
 prac:{line:'Which one? Say what you like!',h:450,items:[{p:'big city',t:'a big city'},{p:'countryside',t:'the countryside'}],pills:["I'd like to visit ___.","I want to see ___."]},
 game:{name:'Destination Picker',line:'Say the place, then tap.',ask:'Where would you like to go?',done:'Bon voyage!',w:270,h:460,fs:18,
  rounds:[['isla','castle',"I'd like to visit a castle."],['alex','big city',"I'd like to visit a big city."],['zoe','theme park',"I want to see the rides."],['leo','countryside',"I want to see the countryside."],['isla','the mountains',"I'd like to visit the mountains."]].map(([c,k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'excited']],p:k},say,lab:say}))},
 talk:{line:'Pick a place for a friend!',max:1,strip:["You can visit ___.","You can see ___."],replies:[['alex','What can I do there?'],['isla','Great! How do I get there?']],
  items:[{k:'big city',t:'a big city'},{k:'countryside',t:'the countryside'},{k:'castle',t:'a castle'},{k:'theme park',t:'a theme park'},{k:'the beach'},{k:'the mountains',t:'the mountains'},{k:'an island'},{k:'a museum'}]},
 recap:{ask:'Where would you like to go?',items:['big city','countryside','castle','theme park'],pills:["I'd like to visit ___. / I want to see ___."],badges:['a big city, the countryside','a castle, a theme park']},
 skills:['Says a big city, the countryside, a castle, a theme park','Asks "Where would you like to go?"','Says "I\'d like to visit ___."','Gives one thing to see there'],
 notes:{1:{say:'Ask: "Where can they go?" Point to each place.',does:'Says "castle" or "city".'},
  2:{say:'Say each place. The small cards are places from before: the beach, the mountains, an island, a museum.',goal:'a big city, the countryside, a castle, a theme park'},
  4:{say:'"A big city or the countryside?" The child picks and says the sentence.'},
  5:{say:'The child says the sentence, then taps. Then ask "What do you want to see there?"'},
  6:{say:'The child picks a place for a friend: "You can visit ___." Ask one follow-up: "What can I do there?"',tips:['Any place is fine.']}},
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
