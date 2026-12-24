// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): gloves, sunglasses and review shoes, socks, sneakers, boots, Are these your ___? Yes, they are. No, they aren't., two bags are mixed up after class and the friends check before taking anything, a Mix-Up game where each thing goes back only after the child asks, a lost property chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 4 Lesson 4 "Whose Shoes?" (Jaypee's manuscript, 2026-12-19). Sunglasses added so there is more than one new word (shoes and socks are review).
const SP={id:'b2u4l4',title:"Whose Shoes?",num:4,
 goal:"Are these your ___? / Yes, they are. / No, they aren't.",frames:['Are these your ___?','Yes, they are.',"No, they aren't."],
 words:[{k:'gloves'},{k:'sunglasses'}],review:[{k:'shoes'},{k:'socks'},{k:'sneakers'},{k:'boots'}],
 s1:{line:'The bags are mixed up! What should the friends do?',bub:[['zoe','Oh no!',60,220],['leo','Let\'s check!',1220,210,120]],
  draw:add=>{add(figB('zoe',140,460,{bot:740})+figB('leo',1180,470,{bot:740}));
   add(prop('bag',520,380,260)+prop('bag',820,380,260)+prop('gloves',560,630,140,{z:6,rot:-10})+prop('sunglasses',720,650,140,{z:6})+prop('shoes',880,630,150,{z:6,rot:8}));}},
 dia:{line:'Are these your shoes? Yes, they are.',panels:[
  {pic:{f:[['alex','happy'],['isla','happy']],p:'shoes'},lines:[['alex','Are these your shoes?'],['isla','Yes, they are. Thank you!']]},
  {pic:{f:[['zoe','happy'],['leo','happy']],p:'gloves'},lines:[['zoe','Are these your gloves?'],['leo',"No, they aren't."]]}]},
 prac:{line:'Ask your friend first!',items:[{p:{comp:[['sunglasses',20,40,160]]},t:''},{p:'socks'},{p:'boots'}],pills:['Are these your ___?',"Yes, they are. / No, they aren't."]},
 game:{name:'The Mix-Up',line:'The Mix-Up! Ask, then tap.',ask:'Ask your friend first!',done:'Everything is back!',
  rounds:[{c:'zoe',name:'Zoe',rc:'zoe',reply:'Yes, they are!',before:{f:[['zoe','worried']],p:'gloves'},after:{f:[['zoe','excited']],p:'gloves'},say:'Are these your gloves?',lab:'Yes, they are!'},
   {c:'alex',name:'Alex',rc:'alex',reply:'Yes, they are!',before:{f:[['alex','worried']],p:'sunglasses'},after:{f:[['alex','excited']],p:'sunglasses'},say:'Are these your sunglasses?',lab:'Yes, they are!'},
   {c:'isla',name:'Isla',rc:'isla',reply:'Yes, they are!',before:{f:[['isla','worried']],p:'socks'},after:{f:[['isla','excited']],p:'socks'},say:'Are these your socks?',lab:'Yes, they are!'},
   {c:'leo',name:'Leo',rc:'leo',reply:'Yes, they are!',before:{f:[['leo','worried']],p:'boots'},after:{f:[['leo','excited']],p:'boots'},say:'Are these your boots?',lab:'Yes, they are!'}]},
 talk:{line:'Lost and found! Ask: Are these your…?',figs:['isla','alex'],max:2,strip:['Are these your ___?','Yes, they are.',"No, they aren't."],
  items:[{k:'gloves'},{k:'sunglasses'},{k:'shoes'},{k:'socks'},{k:'sneakers'},{k:'boots'}],replies:[['isla','Yes, they are!'],['alex',"No, they aren't."]]},
 recap:{ask:'Point to a picture. Ask me: Are these your…?',items:['gloves','sunglasses','shoes','socks','sneakers','boots'],pills:['Are these your ___?',"Yes, they are. / No, they aren't."],badges:['gloves, sunglasses','Are these your ___?']},
 skills:['Says gloves and sunglasses','Asks "Are these your ___?"','Answers "Yes, they are." or "No, they aren\'t."','Checks before taking something'],
 notes:{1:{say:'Ask: "What can you see? What is happening?" Point to the two bags. "What should they do?" Any idea is fine.'},
  2:{say:'Point and say gloves, sunglasses. The child says them after you. Then the small pictures: "What are these?"'},
  4:{say:'Point to a picture. The child asks first: "Are these your sunglasses?" You answer "Yes, they are!" or "No, they aren\'t." Then swap.'},
  5:{say:'"Ask your friend first!" The child asks "Are these your gloves?" and only then taps. The friend says "Yes, they are!"'},
  6:{say:'Pretend lost and found. The child taps a thing and asks you. Answer yes or no. Then you ask the child.',tips:['Praise checking before taking.']}},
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
