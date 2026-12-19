// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): bed, table, box, sofa, lamp, in, on, under, next to, Where is the ___? It's next to the ___., a teddy bear has moved around the room, a Find the Missing Toy game where the teddy shows only after the child says where it is, a find-it chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 6 Lesson 2 "Where Is It?" (Jaypee's manuscript, 2026-12-19). "chair" -> "lamp" (chair was taught in Book 1 Unit 1 Lesson 4).
// The toy is the teddy bear (Book 1 Unit 8). in / on / under are review (Book 1 Unit 6 Lesson 2); next to is new.
const TDY={next:{comp:[['sofa',0,40,150],['teddy bear',140,96,64]]},under:{comp:[['table',0,0,200],['teddy bear',66,120,70]]},on:{comp:[['bed',0,50,200],['teddy bear',62,14,80]]},
  in:{comp:[['box',10,30,180],['teddy bear',60,40,80],['boxF',10,30,180]]},lamp:{comp:[['lamp',0,10,150],['teddy bear',130,110,70]]},onT:{comp:[['table',0,40,200],['teddy bear',64,0,74]]}};
const SP={id:'b2u6l2',title:"Where Is It?",num:2,
 goal:"Where is the teddy bear? / It's next to the sofa.",frames:['Where is the ___?',"It's in / on / under / next to the ___."],
 words:[{k:'bed'},{k:'table'},{k:'box'},{k:'sofa'},{k:'lamp'}],review:[{k:'in'},{k:'on'},{k:'under'},{k:'next to'}],
 s1:{line:"Where is Isla's teddy bear?",bub:[['isla','Where is my teddy bear?',40,190,140],['leo','Hmm…',1360,230]],
  draw:add=>{add(prop('sofa',420,400,330,{h:300})+prop('table',780,430,270,{h:270})+prop('lamp',1060,380,200,{h:320})+prop('box',1220,520,150,{h:180}));
   add(figB('isla',120,460,{bot:740})+figB('leo',1390,330,{bot:740}));add(`<div class="bbz" style="left:800px;top:230px">?</div>`);}},
 dia:{line:"Where is the teddy bear? It's next to the sofa.",panels:[
  {pic:{f:[['isla','worried'],['zoe','happy']],p:TDY.next},lines:[['isla','Where is the teddy bear?'],['zoe',"It's next to the sofa."]]},
  {pic:{html:(W,H)=>`<div style="display:flex;gap:10px">${[TDY.in,TDY.on,TDY.under,TDY.next].map(t=>`<div style="width:165px;height:165px">${pic(t)}</div>`).join('')}</div>`},
   lines:[['alex',"It's in the box."],['alex',"It's on the bed."],['leo',"It's under the table."],['leo',"It's next to the sofa."]]}]},
 prac:{line:'Where is the teddy bear?',items:[{p:TDY.lamp},{p:TDY.onT},{p:TDY.in}],pills:["It's ___ the ___."]},
 game:{name:'Find the Missing Toy',line:'Find the Missing Toy! Say where, then tap.',ask:'Where is the teddy bear?',done:'You found the teddy every time!',
  rounds:[{name:'1',before:{comp:[['bed',0,50,200],['teddy bear',140,120,40],['q',150,0,50]]},after:TDY.on,say:"It's on the bed."},
   {name:'2',before:{comp:[['lamp',0,10,150],['teddy bear',150,150,40],['q',150,0,50]]},after:TDY.lamp,say:"It's next to the lamp."},
   {name:'3',before:{comp:[['table',0,0,200],['teddy bear',90,150,40],['q',150,0,50]]},after:TDY.under,say:"It's under the table."},
   {name:'4',before:{comp:[['box',10,30,180],['teddy bear',80,60,40],['boxF',10,30,180],['q',150,0,50]]},after:TDY.in,say:"It's in the box."}]},
 talk:{line:'Hide the teddy! Where is it?',figs:['zoe','alex'],max:1,ch:240,strip:['Where is the ___?',"It's next to the ___."],
  items:[{k:'in',t:'in the box',p:TDY.in},{k:'on',t:'on the bed',p:TDY.on},{k:'under',t:'under the table',p:TDY.under},{k:'next',t:'next to the sofa',p:TDY.next},{k:'lamp',t:'next to the lamp',p:TDY.lamp}],replies:[['zoe','Where is the teddy bear?'],['alex','Here it is!']]},
 recap:{ask:'Where is the teddy bear?',items:['bed','table','box','sofa','lamp','next to'],pills:['Where is the ___?',"It's next to the ___."],badges:['bed, table, box, sofa, lamp','next to']},
 skills:['Says bed, table, box, sofa, lamp','Says "next to"',"Says \"It's in / on / under / next to the ___.\"",'Uses two position words'],
 notes:{1:{say:'Ask: "What can you see? Where is the teddy bear?" Point around the room. Any guess is fine.'},
  2:{say:'Point and say bed, table, box, sofa, lamp. Then the small pictures: in, on, under (from Book 1) and next to (new). Show next to with your hands.',goal:'bed, table, box, sofa, lamp, next to'},
  5:{say:'"Where is the teddy bear?" The teddy is peeking. The child says "It\'s next to the lamp." and only then taps.'},
  6:{say:'The child taps a picture (the teddy is hidden there). You ask "Where is the teddy bear?" The child answers. Then swap.'}},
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
