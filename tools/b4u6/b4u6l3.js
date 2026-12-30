// SEARCH: An interactive online English lesson for children (Book 4): journey actions buy a ticket, pack a bag, check a map, get on, get off, arrive, leave, First, we buy a ticket. Then, we get on the train. We get off at the station., a Journey Guide game where each card opens only after the child says the sentence, a guide-a-friend chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 6 Lesson 3 "Getting Around" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). All seven journey words are new; first and then (Book 2, Book 4 Unit 2) are review.
const SP={id:'b4u6l3',title:"Getting Around",num:3,
 goal:"First, we buy a ticket. Then, we get on the train.",frames:["First, we ___.","Then, we ___.","We get on the ___.","We get off at the ___."],
 words:[{k:'buy a ticket'},{k:'pack a bag'},{k:'check a map'},{k:'get on'},{k:'get off'},{k:'arrive'},{k:'leave'}],
 s1:{line:'A journey begins! What do they do first?',bub:[['zoe','What do we do first?',300,170],['leo','First, we buy a ticket!',980,170]],
  draw:add=>{add(prop('pack a bag',330,270,300)+prop('buy a ticket',650,270,300)+prop('train',970,270,300));add(figB('zoe',40,420,{bot:780}));add(figB('leo',1340,420,{bot:780}));}},
 dia:{line:'First, then',fs:32,panels:[
  {pic:{f:[['zoe','happy'],['leo','happy']],p:'buy a ticket'},lines:[['zoe','First, we buy a ticket.'],['leo','Then, we get on the train.']]},
  {pic:{f:[['leo','excited'],['zoe','excited']],p:'get off'},lines:[['leo','We get off at the station.'],['zoe','We arrive at the museum!']]}]},
 prac:{line:'Say the journey in order!',h:450,items:[{p:'pack a bag',t:'1 First'},{p:'buy a ticket',t:'2 Then'},{p:'get on',t:'3 Then'}],pills:["First, we ___.","Then, we ___."]},
 game:{name:'Journey Guide',line:'Say the next step, then tap.',ask:'What do we do next?',done:'We arrived!',w:270,h:460,fs:18,
  rounds:[['isla','check a map','First, we check a map.'],['alex','buy a ticket','Then, we buy a ticket.'],['zoe','get on','We get on the bus.'],['leo','get off','We get off at the park.'],['isla','arrive','We arrive at the park!']].map(([c,k,say],i)=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'happy']],p:k},say,lab:say}))},
 talk:{line:'Guide a friend! Pick three steps.',max:3,strip:["First, we ___.","Then, we ___.","We get off at the ___."],replies:[['alex','What do we do next?'],['zoe','Thanks! We arrived!']],
  items:[{k:'pack a bag',t:'pack a bag'},{k:'check a map',t:'check a map'},{k:'buy a ticket',t:'buy a ticket'},{k:'get on'},{k:'get off'},{k:'arrive'},{k:'leave'}]},
 recap:{ask:'Tell me a journey: First…',items:['buy a ticket','pack a bag','check a map','get on','get off','arrive','leave'],pills:["First, we ___. Then, we ___."],badges:['buy a ticket, pack a bag, check a map','get on, get off, arrive, leave']},
 skills:['Says the 7 journey words','Says "First, we ___. Then, we ___."','Says "We get on / get off ___."','Guides a journey with three steps'],
 notes:{1:{say:'Ask: "What do they do first?" Point to the bag and the ticket.',does:'Says "ticket" or "bag".'},
  2:{say:'Act each one: pack, buy, check the map, step in (get on), step out (get off), wave hello (arrive), wave goodbye (leave).',goal:'buy a ticket, pack a bag, check a map, get on, get off, arrive, leave'},
  4:{say:'Point to the pictures in order. The child says the journey with First and Then.'},
  5:{say:'Change one thing ("Now we go by bus!"). The child says the next step, then taps.'},
  6:{say:'The child picks three steps and guides a friend in order. Ask "What do we do next?"',tips:['Three steps in order is the goal.']}},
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
