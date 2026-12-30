// SEARCH: An interactive online English lesson for children (Book 4): packing flashlight, sunscreen, compass, sleeping bag, first aid kit, binoculars, We need to bring water. Don't forget the map. First, we will take the bus. Then, we will walk., a Ready Check game where each card opens only after the child says the sentence, a crew-briefing chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 8 Lesson 2 "Prepare for the Journey" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). backpack (Book 3), map, ticket, check (Book 4 Unit 6), camera (Book 4 Unit 1), water (Book 2), prepare (Book 4 Unit 3) and remember (Book 4 Unit 7) are review; new kit: flashlight, sunscreen, compass, sleeping bag, first aid kit, binoculars + "Don't forget ___." and "We will ___."
const SP={id:'b4u8l2',title:"Prepare for the Journey",num:2,
 goal:"We need to bring a flashlight. / Don't forget the map.",frames:["We need to bring ___.","Don't forget ___.","First, we will ___.","Then, we will ___."],
 words:[{k:'flashlight',t:'a flashlight'},{k:'sunscreen'},{k:'compass',t:'a compass'},{k:'sleeping bag',t:'a sleeping bag'},{k:'first aid kit',t:'a first aid kit'},{k:'binoculars'}],review:[{k:'backpack',t:'a backpack'},{k:'map',t:'a map'},{k:'camera',t:'a camera'},{k:'ticket',t:'a ticket'}],
 s1:{line:'Pack for the adventure! What do we need?',bub:[['leo','What do we need to bring?',300,170],['zoe',"Don't forget the map!",1020,170]],
  draw:add=>{add(prop('backpack',330,270,300)+prop("don't forget",650,270,300)+prop('map',970,270,300));add(figB('leo',40,420,{bot:780}));add(figB('zoe',1340,420,{bot:780}));}},
 dia:{line:"Don't forget ___.",fs:30,panels:[
  {pic:{f:[['leo','happy'],['zoe','happy']],p:{comp:[['flashlight',0,0,110],['map',100,0,110]]}},lines:[['leo','We need to bring a flashlight.'],['zoe',"Don't forget the map."]]},
  {pic:{f:[['alex','excited'],['isla','happy']],p:{comp:[['bus',0,0,110],['footprints',100,0,110]]}},lines:[['alex','First, we will take the bus.'],['isla','Then, we will walk to the forest.']]}]},
 prac:{line:'What do we need? Why?',h:450,items:[{p:'sunscreen',t:'sunny'},{p:'binoculars',t:'birds'},{p:'sleeping bag',t:'night'}],pills:["We need to bring ___.","Because ___."]},
 game:{name:'Ready Check',line:'Say it, then tap.',ask:'Are we ready?',done:"We're ready to go!",w:230,h:460,fs:17,
  rounds:[['isla','flashlight','We need to bring a flashlight.'],['alex','compass',"Don't forget the compass."],['zoe','first aid kit','We need a first aid kit.'],['leo','sunscreen',"Don't forget sunscreen!"],['isla','bus','First, we will take the bus.'],['alex','footprints','Then, we will walk.']].map(([c,k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'happy']],p:k},say,lab:say}))},
 talk:{line:'Brief the crew! Pick things to bring.',max:3,strip:["We need to bring ___.","First, we will ___."],replies:[['alex','What do we need?'],['zoe','Great! What will we do first?']],
  items:[{k:'flashlight',t:'a flashlight'},{k:'sunscreen'},{k:'compass',t:'a compass'},{k:'sleeping bag',t:'a sleeping bag'},{k:'first aid kit',t:'a first aid kit'},{k:'binoculars'},{k:'map',t:'a map'},{k:'camera',t:'a camera'}]},
 recap:{ask:'What do we need to bring?',items:['flashlight','sunscreen','compass','sleeping bag','first aid kit','binoculars'],pills:["We need to bring ___. / Don't forget ___."],badges:['a flashlight, sunscreen, a compass','a sleeping bag, a first aid kit, binoculars']},
 skills:['Says the 6 kit words','Says "We need to bring ___."','Says "Don\'t forget ___."','Gives a plan: things, transport and order'],
 notes:{1:{say:'Ask: "What do we need?" Point to the backpack.',does:'Says "map" or "bag".'},
  2:{say:'Say each word with an action. The small cards are old words: backpack, map, camera, ticket.',goal:'a flashlight, sunscreen, a compass, a sleeping bag, a first aid kit, binoculars'},
  4:{say:'Point: "It\'s sunny. What do we need?" The child says what and why.'},
  5:{say:'The child says the sentence, then taps. The last two cards are the first two steps of the journey.'},
  6:{say:'The child gives a short briefing: two things to bring, and what we will do first and then.',tips:['Three sentences is a great briefing.']}},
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
