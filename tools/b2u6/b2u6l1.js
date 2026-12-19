// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): rooms kitchen, bedroom, bathroom, living room, This is the ___. It's the ___., the friends explore a home, a Room Explorer game where each door opens only after the child names the room, a home tour role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 6 Lesson 1 "Rooms in My Home" (Jaypee's manuscript, 2026-12-19).
const RM=['kitchen','bedroom','bathroom','living room'];
const DOOR=k=>({comp:[['door',0,0,200],[{kitchen:'eat breakfast',bedroom:'bed',bathroom:'take a bath','living room':'watch TV'}[k],62,40,76]]});
const SP={id:'b2u6l1',title:"Rooms in My Home",num:1,
 goal:"This is the kitchen. / It's the bedroom.",frames:['This is the ___.',"It's the ___."],
 words:RM.map(k=>({k})),
 s1:{line:"Welcome to Isla's home! What can you see?",bub:[['isla','Look at my home!',40,190,130],['zoe','Wow!',1350,230]],
  draw:add=>{add(`<div style="position:absolute;left:430px;top:120px;width:740px;height:580px;background:#FFE0B2;border:6px solid #1A1A1A;border-radius:6px"></div><div style="position:absolute;left:390px;top:66px;width:820px;height:70px;background:#E53935;border:6px solid #1A1A1A;clip-path:polygon(6% 100%,50% 0,94% 100%)"></div>`);
   RM.forEach((k,i)=>add(prop(k,450+(i%2)*355,140+Math.floor(i/2)*275,340,{h:265})));
   add(figB('isla',120,460,{bot:740})+figB('zoe',1240,450,{bot:740}));}},
 dia:{line:'This is the kitchen. It\'s the bedroom.',panels:[
  {pic:{f:[['isla','happy'],['zoe','excited']],p:'kitchen'},lines:[['isla','This is the kitchen.'],['zoe','Wow!']]},
  {pic:{f:[['alex','happy'],['leo','excited']],p:'bedroom'},lines:[['alex','Look!'],['leo',"It's the bedroom."]]}]},
 prac:{line:'What room is it?',items:[{p:'bathroom'},{p:'living room'},{p:'kitchen'}],pills:['This is the ___.',"It's the ___."]},
 game:{name:'Room Explorer',line:'Room Explorer! Say the room, then tap.',ask:'Look at the door. What room is it?',done:'You explored the home!',
  rounds:[{name:'1',before:DOOR('bedroom'),after:'bedroom',say:"It's the bedroom."},{name:'2',before:DOOR('kitchen'),after:'kitchen',say:"It's the kitchen."},
   {name:'3',before:DOOR('living room'),after:'living room',say:"It's the living room."},{name:'4',before:DOOR('bathroom'),after:'bathroom',say:"It's the bathroom."}]},
 talk:{line:'Give a home tour! This is the…',figs:['isla','alex'],max:3,ch:240,strip:['This is the ___.',"It's the ___.",'Wow!'],
  items:RM.map(k=>({k})),replies:[['isla','Wow!'],['alex','Cool!']]},
 recap:{ask:'Point to a room. What room is it?',items:RM,pills:['This is the ___.',"It's the ___."],badges:['4 rooms','This is the ___.']},
 skills:['Says kitchen, bedroom, bathroom, living room','Says "This is the ___."',"Says \"It's the ___.\"",'Names three rooms (a pretend home is fine)'],
 notes:{1:{say:'Ask: "What can you see? What rooms can you see?" Point to each room. "Bed" or "TV" is a great start.'},
  5:{say:'"Look at the door. What room is it?" The small picture on the door is the clue. The child names the room, then taps to open the door.'},
  6:{say:'The child is the tour guide: taps rooms and says "This is the kitchen." You say "Wow!" Then you give the tour. A pretend home is fine.',tips:['No questions about the child\'s real home needed.']}},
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
