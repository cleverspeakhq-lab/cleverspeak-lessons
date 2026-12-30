// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): review rooms, furniture and location words, Is it ___? Yes, it is. No, it isn't. Here it is!, Isla can't find her bag before leaving, a Home Search game where each place opens only after the child asks, a hide-and-find chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 6 Lesson 4 "Where's My Bag?" (Jaypee's manuscript, 2026-12-19). Leo -> Isla: Leo wears his backpack in all his approved art, so Isla (no bag in her art) looks for hers.
const PL={table:{comp:[['table',0,0,200]]},sofa:{comp:[['sofa',0,40,160]]},bed:{comp:[['bed',0,50,200]]},kitchen:{comp:[['kitchen',0,0,200]]}};
const SP={id:'b2u6l4',title:"Where's My Bag?",num:4,
 goal:"Is it next to the sofa? / Yes, it is. / Here it is!",frames:['Is it ___ the ___?','Yes, it is.',"No, it isn't.",'Here it is!'],
 words:[{k:'kitchen'},{k:'bedroom'},{k:'living room'},{k:'bathroom'}],review:[{k:'bed'},{k:'table'},{k:'sofa'},{k:'lamp'},{k:'in'},{k:'on'},{k:'under'},{k:'next to'}],
 s1:{line:"Isla can't find her bag! What can the friends do?",bub:[['isla','Oh no! Where is my bag?',40,190,150],['zoe','Hmm…',1360,230]],
  draw:add=>{add(prop('living room',430,150,360,{h:340})+prop('kitchen',820,150,360,{h:340}));add(figB('isla',120,450,{bot:740},'worried')+figB('zoe',1240,450,{bot:740}));add(`<div class="bbz" style="left:770px;top:540px">?</div>`);},},
 face0:{1:{isla:'worried'},3:{isla:'worried'}},
 dia:{line:"Is it under the table? No, it isn't.",panels:[
  {pic:{f:[['alex','happy'],['isla','worried']],p:'table'},lines:[['alex','Is it under the table?'],['isla',"No, it isn't."]]},
  {pic:{f:[['zoe','happy'],['isla','excited']],p:{comp:[['sofa',0,40,150],['bag',140,100,64]]}},lines:[['zoe','Is it next to the sofa?'],['isla','Yes, it is. Here it is!']]}]},
 prac:{line:'Ask a question first!',items:[{p:{comp:[['bed',0,50,200],['q',150,0,50]]}},{p:{comp:[['lamp',0,10,150],['q',150,0,50]]}},{p:{comp:[['kitchen',0,0,200],['q',150,0,50]]}}],pills:['Is it ___ the ___?',"Yes, it is. / No, it isn't."]},
 game:{name:'Home Search',line:'Home Search! Ask, then tap.',ask:"Where is Isla's bag? Ask a question!",done:'Here it is!',
  rounds:[{name:'1',before:{comp:[['bed',0,50,200],['q',150,0,50]]},after:{comp:[['bed',0,50,200]]},say:'Is it on the bed?',lab:"No, it isn't."},
   {name:'2',before:{comp:[['kitchen',0,0,200],['q',150,0,50]]},after:{comp:[['kitchen',0,0,200]]},say:'Is it in the kitchen?',lab:"No, it isn't."},
   {name:'3',before:{comp:[['table',0,0,200],['q',150,0,50]]},after:{comp:[['table',0,0,200]]},say:'Is it under the table?',lab:"No, it isn't."},
   {name:'4',before:{comp:[['lamp',0,10,150],['q',150,0,50]]},after:{comp:[['lamp',0,10,150],['bag',130,100,70]]},say:'Is it next to the lamp?',lab:'Yes, it is! Here it is!',rc:'isla',reply:'Yes, it is! Here it is!'}]},
 talk:{line:'Hide the bag! Ask: Is it…?',figs:['isla','leo'],max:1,ch:230,strip:['Is it ___ the ___?','Yes, it is.',"No, it isn't.",'Here it is!'],
  items:[{k:'bed'},{k:'table'},{k:'sofa'},{k:'lamp'},{k:'kitchen'},{k:'bathroom'}],replies:[['isla','Yes, it is!'],['leo',"No, it isn't."],['isla','Here it is!']]},
 recap:{ask:'Ask me a question: Is it…?',items:['bed','table','sofa','lamp','kitchen','bathroom'],pills:['Is it ___ the ___?',"Yes, it is. / No, it isn't. / Here it is!"],badges:['Is it ___ the ___?','Here it is!']},
 skills:['Asks "Is it ___ the ___?" with a place','Answers "Yes, it is." / "No, it isn\'t."','Says "Here it is!"'],
 notes:{1:{say:'Ask: "What can you see? What is the problem?" Point to Isla.'},
  2:{say:'Point to each picture: "What is it?" Everything is review from Lessons 1 and 2.',goal:'rooms, bed, table, sofa, lamp, in, on, under, next to'},
  4:{say:'Point to a place. The child asks first: "Is it on the bed?" You answer "No, it isn\'t." or "Yes, it is!"'},
  5:{say:'"Where is Isla\'s bag? Ask a question!" The child asks "Is it on the bed?" and only then taps. The bag is next to the lamp.'},
  6:{say:'Pretend to hide the bag (pick a place in secret). The child asks "Is it…?" and you answer until they find it: "Here it is!" Then swap.'}},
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
