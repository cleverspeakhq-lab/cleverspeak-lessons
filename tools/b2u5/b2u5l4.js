// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): review actions and games, Let's ___! OK! You go first!, friends choose an activity and agree who goes first, an Activity Planner game where each plan opens only after the child invites a friend, a play-planning chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 5 Lesson 4 (Jaypee's manuscript "Let's Play Together", 2026-12-19). Renamed "Choose Our Game" (Revision 1): "Let's Play Together" is the
// title of Book 1 Unit 3 Lesson 3. "Let's ___ together. / OK. / Your turn." -> "Let's ___! / OK! / You go first!" (the old frames are Book 2 Unit 2 Lesson 4 and Book 1 Unit 3 Lesson 3).
const W4=(a,b,k,e)=>({f:[[a,e||'happy'],[b,e||'happy']],p:k});
const ACT=[{k:'play hopscotch',p:'hopscotch'},{k:'play tag',p:'tag'},{k:'play hide-and-seek',t:'hide-and-seek',p:'hide-and-seek'},{k:'dance',p:'a_dancing'},{k:'sing',p:'a_singing'},{k:'draw',p:'a_drawing'}];
const SP={id:'b2u5l4',title:"Choose Our Game",num:4,
 goal:"Let's play tag! / OK! / You go first!",frames:["Let's ___!",'OK!','You go first!'],
 words:ACT,
 s1:{line:'The friends choose a game. What can they play?',bub:[['isla',"Let's play!",90,200,120],['alex','OK!',1300,220]],bg:a=>playArea(a),
  draw:add=>{add(figB('isla',120,420,{bot:780})+figB('zoe',380,410,{bot:780})+figB('leo',1000,420,{bot:780})+figB('alex',1260,420,{bot:780}));
   ['hopscotch','tag','hide-and-seek'].forEach((k,i)=>add(thought(k,620+i*130,280,120)));}},
 dia:{line:"Let's play tag! OK! You go first!",panels:[
  {pic:W4('zoe','leo','tag','excited'),lines:[['zoe',"Let's play tag!"],['leo','OK! You go first!']]},
  {pic:W4('alex','isla','a_dancing','excited'),lines:[['alex',"Let's dance!"],['isla','OK!'],['alex','You go first!']]}]},
 prac:{line:"What do you want to do? Let's…!",items:[{p:'hide-and-seek',t:''},{p:'a_singing'},{p:'hopscotch'}],pills:["Let's ___!",'OK! You go first!']},
 game:{name:'Activity Planner',line:'Activity Planner! Say it, then tap.',ask:'Invite a friend! What can you say?',done:'What a fun day!',
  rounds:[{c:'zoe',name:'Zoe',rc:'zoe',reply:'OK! You go first!',before:{f:[['zoe','happy']],p:'hopscotch'},after:{f:[['zoe','excited']],p:'hopscotch'},say:"Let's play hopscotch!",lab:'OK! You go first!'},
   {c:'leo',name:'Leo',rc:'leo',reply:'OK! You go first!',before:{f:[['leo','happy']],p:'a_drawing'},after:{f:[['leo','excited']],p:'a_drawing'},say:"Let's draw!",lab:'OK! You go first!'},
   {c:'isla',name:'Isla',rc:'isla',reply:'OK! You go first!',before:{f:[['isla','happy']],p:'hide-and-seek'},after:{f:[['isla','excited']],p:'hide-and-seek'},say:"Let's play hide-and-seek!",lab:'OK! You go first!'},
   {c:'alex',name:'Alex',rc:'alex',reply:'OK! You go first!',before:{f:[['alex','happy']],p:'a_singing'},after:{f:[['alex','excited']],p:'a_singing'},say:"Let's sing!",lab:'OK! You go first!'}]},
 talk:{line:'Plan the fun! Choose, invite and give the first turn.',figs:['isla','leo'],max:2,strip:["Let's ___!",'OK!','You go first!'],
  items:ACT,replies:[['isla','OK!'],['leo','You go first!']]},
 recap:{ask:'Invite me! What do you want to do?',items:ACT.map(a=>a.k),pills:["Let's ___!",'OK! You go first!'],badges:["Let's ___!",'You go first!']},
 skills:['Names three games or actions',"Invites: \"Let's ___!\"",'Answers "OK!"','Gives a turn: "You go first!"'],
 notes:{1:{say:'Ask: "What can you see? What can they play?" Point to the game pictures.'},
  2:{say:'Point to each picture: "What is it?" These are words from Lessons 1 and 3. No new words today.',goal:'hopscotch, tag, hide-and-seek, dance, sing, draw'},
  4:{say:'Point to a picture. The child invites you: "Let\'s sing!" You answer "OK!" The child gives the first turn: "You go first!"'},
  5:{say:'"Invite a friend!" The child says "Let\'s play hopscotch!" and only then taps. The friend says "OK! You go first!"'},
  6:{say:'The child chooses two activities and invites you. Say "OK!" and act it out. Then you invite the child and give them the first turn.'}},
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
