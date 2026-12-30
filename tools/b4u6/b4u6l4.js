// SEARCH: An interactive online English lesson for children (Book 4): a trip recount traveled, tried new food, enjoyed, exciting, bought a souvenir, stayed at a hotel, We went to the beach. We saw the sea. We took photos. It was exciting., a Travel Memory game where each card opens only after the child speaks, a tell-a-trip chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 6 Lesson 4 "A Trip to Remember" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). visited, saw, took photos (Book 4 Units 1-2) and beautiful (Book 4 Unit 4) are review; new: traveled, tried new food, enjoyed, exciting, bought a souvenir, stayed at a hotel.
const SP={id:'b4u6l4',title:"A Trip to Remember",num:4,
 goal:"We went to the beach. It was exciting.",frames:["We went to ___.","We saw ___.","We ___ there.","It was ___."],
 words:[{k:'traveled'},{k:'tried new food'},{k:'enjoyed'},{k:'exciting'},{k:'bought a souvenir'},{k:'stayed at a hotel'}],review:[{k:'visit',t:'visited'},{k:'saw'},{k:'took photos'},{k:'beautiful'}],
 s1:{line:'Trip photos! What did they do?',bub:[['isla','Where did you go?',300,170],['alex','We went to the beach!',1000,170]],
  draw:add=>{add(prop('beach',330,270,300)+prop('took photos',650,270,300)+prop('tried new food',970,270,300));add(figB('isla',40,420,{bot:780}));add(figB('alex',1340,420,{bot:780}));}},
 dia:{line:'We went to the beach.',fs:30,panels:[
  {pic:{f:[['alex','excited'],['isla','happy']],p:'beach'},lines:[['alex','We went to the beach.'],['alex','We saw the sea.'],['isla','Did you take photos?']]},
  {pic:{f:[['alex','happy'],['isla','excited']],p:'exciting'},lines:[['alex','Yes! We took photos there.'],['alex','We tried new food, too.'],['alex','It was exciting!']]}]},
 prac:{line:'What did they do? Say it!',h:450,items:[{p:{f:[['zoe','happy']],p:'stayed at a hotel'},t:'Zoe'},{p:{f:[['leo','happy']],p:'bought a souvenir'},t:'Leo'},{p:{f:[['isla','excited']],p:'traveled'},t:'Isla'}],pills:["She ___. / He ___.","It was ___."]},
 game:{name:'Travel Memory',line:'Say two things, then tap.',ask:'What did you do there?',done:'What a trip!',w:270,h:460,fs:17,
  rounds:[['zoe','castle','We visited a castle. It was beautiful.'],['leo','tried new food','We tried new food. It was yummy!'],['alex','exciting','We went to a theme park. It was exciting!'],['isla','bought a souvenir','We bought a souvenir.'],['zoe','stayed at a hotel','We stayed at a hotel.']].map(([c,k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'excited']],p:k},say,lab:say}))},
 talk:{line:'Tell a trip story! Pick three pictures.',max:3,strip:["We went to ___.","We ___ there.","It was ___."],replies:[['zoe','Wow! What did you see?'],['leo','Did you enjoy it?']],
  items:[{k:'big city',t:'a big city'},{k:'castle',t:'a castle'},{k:'beach',t:'the beach'},{k:'took photos',t:'took photos'},{k:'tried new food',t:'tried new food'},{k:'bought a souvenir',t:'bought a souvenir'},{k:'exciting'},{k:'beautiful'}]},
 recap:{ask:'Tell me about a trip!',items:['traveled','tried new food','enjoyed','exciting','bought a souvenir','stayed at a hotel'],pills:["We went to ___. It was ___."],badges:['traveled, tried, bought, stayed','enjoyed, exciting']},
 skills:['Says traveled, tried new food, bought a souvenir, stayed at a hotel','Says "We went to ___. We saw ___."','Says "It was ___." with exciting / beautiful','Tells a trip with a place, two actions and one describing word'],
 notes:{1:{say:'Ask: "What did they do?" Point to the photos.',does:'Says "beach" or "photos".'},
  2:{say:'Say each word. The small cards are old words: visited, saw, took photos, beautiful.',goal:'traveled, tried new food, enjoyed, exciting, bought a souvenir, stayed at a hotel'},
  4:{say:'Point to each friend: "What did she do?"'},
  5:{say:'The child says two things about the picture, then taps.'},
  6:{say:'The child picks three pictures and tells a trip: a place, two actions, one describing word. Ask "Did you enjoy it?"',tips:['Made-up trips are perfect.']}},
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
