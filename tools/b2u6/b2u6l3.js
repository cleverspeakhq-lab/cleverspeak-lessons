// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): pillow, blanket, basket, shelf, Put the ___ on the ___. OK!, the friends tidy a bedroom, a Tidy Up Mission game where each thing moves only after the child gives the instruction, a tidy-up role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 6 Lesson 3 "Please Put It Away" (Jaypee's manuscript, 2026-12-19). toys, books, bag, box -> pillow, blanket, basket, shelf
// (toys: Book 1 Unit 3; bag: Book 1 Unit 2; box: Lesson 2). Location words and bed, sofa, box are review.
const MV=(a,b,af)=>({before:{comp:[[a,0,60,80],['arrow',70,80,50],[b,110,40,90]]},after:{comp:af}});
const SP={id:'b2u6l3',title:"Please Put It Away",num:3,
 goal:'Put the pillow on the bed. / OK!',frames:['Put the ___ in / on / under / next to the ___.','OK!'],
 words:[{k:'pillow'},{k:'blanket'},{k:'basket'},{k:'shelf'}],review:[{k:'books'},{k:'teddy bear'},{k:'bed'},{k:'sofa'},{k:'box'}],
 s1:{line:"Zoe's room is messy! Can you help?",bub:[['zoe','Oh no! Can you help me?',40,190,150],['alex','OK!',1360,230]],
  draw:add=>{add(prop('bed',430,420,330,{h:280})+prop('shelfE',820,300,220,{h:380})+prop('basket',1080,530,150,{h:150}));
   add(prop('pillow',480,620,130,{z:6,rot:-20})+prop('blanket',640,630,140,{z:6,rot:10})+prop('books',900,640,110,{z:6,rot:30})+prop('teddy bear',1060,640,90,{z:6,rot:-15}));
   add(figB('zoe',120,450,{bot:740})+figB('alex',1290,460,{bot:740}));}},
 dia:{line:'Put the pillow on the bed. OK!',panels:[
  {pic:{f:[['zoe','happy'],['alex','happy']],p:{comp:[['bed',0,60,200],['pillow',20,30,80]]}},lines:[['zoe','Put the pillow on the bed.'],['alex','OK!']]},
  {pic:{f:[['leo','happy'],['isla','happy']],p:{comp:[['basket',10,40,180],['teddy bear',60,10,80]]}},lines:[['leo','Put the teddy bear in the basket.'],['isla','OK!']]}]},
 prac:{line:'Tell your friend where to put it.',items:[{p:MV('books','shelfE').before},{p:MV('blanket','sofa').before},{p:MV('pillow','box').before}],pills:['Put the ___ in / on the ___.','OK!']},
 game:{name:'Tidy Up Mission',line:'Tidy Up Mission! Say it, then tap.',ask:'Where does it go? Tell me!',done:'The room is tidy!',
  rounds:[Object.assign({name:'1',say:'Put the books on the shelf.',lab:'OK!'},MV('books','shelfE',[['shelf',0,0,200]])),
   Object.assign({name:'2',say:'Put the blanket on the sofa.',lab:'OK!'},MV('blanket','sofa',[['sofa',0,30,200],['blanket',50,30,100,70]])),
   Object.assign({name:'3',say:'Put the teddy bear in the basket.',lab:'OK!'},MV('teddy bear','basket',[['basket',10,40,180],['teddy bear',60,10,80]])),
   Object.assign({name:'4',say:'Put the pillow on the bed.',lab:'OK!'},MV('pillow','bed',[['bed',0,60,200],['pillow',20,30,80]]))]},
 talk:{line:'Tidy up together! Give an instruction.',figs:['zoe','leo'],max:2,ch:230,strip:['Put the ___ on the ___.','Put the ___ in the ___.','OK!'],
  items:[{k:'pillow'},{k:'blanket'},{k:'books'},{k:'teddy bear'},{k:'bed'},{k:'sofa'},{k:'basket'},{k:'shelf',p:'shelfE'}],replies:[['zoe','OK!'],['leo','Thank you!']]},
 recap:{ask:'Tell me: put the… in the… or on the…',items:['pillow','blanket','basket','shelf','books','teddy bear'],pills:['Put the ___ in / on the ___.','OK!'],badges:['pillow, blanket, basket, shelf','Put the ___ in / on the ___.']},
 skills:['Says pillow, blanket, basket, shelf','Gives one instruction: "Put the ___ in / on the ___."','Follows an instruction and says "OK!"'],
 notes:{1:{say:'Ask: "What can you see? What is happening?" Point to the things on the floor.'},
  2:{say:'Point and say pillow, blanket, basket, shelf. Then the small pictures (review): "What is this?"',goal:'pillow, blanket, basket, shelf'},
  4:{say:'Point to a picture. The child tells you: "Put the books on the shelf." You say "OK!" and pretend to do it. Then swap.'},
  5:{say:'"Where does it go? Tell me!" The child says "Put the books on the shelf." and only then taps. The thing moves.'},
  6:{say:'Choose a thing and a place. The child gives the instruction; you answer "OK!" and act it out. Then you give one and the child says "OK!"'}},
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
