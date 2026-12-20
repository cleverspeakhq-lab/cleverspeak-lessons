// SEARCH: An interactive online English lesson for children (Book 4): asking for help reach the shelf, look for my glasses, hold the box, move the table, tie my shoes, of course, Can you help me, please? I need help with this box. Sure. Of course. Here you are. Thank you., a Helper Mission game where each card opens only after the child asks, a three-turn help chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 5 Lesson 3 "Can You Help Me?" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). help, carry, open, fix (Book 2), please, thanks, sure, here you are (Book 1) are review; new task phrases reach, look for, hold, move, tie + "I need help with ___" and "Of course."
const SP={id:'b4u5l3',title:"Can You Help Me?",num:3,
 goal:"Can you help me, please? / Of course.",frames:["Can you help me, please?","I need help with ___.","Sure. / Of course.","Here you are.","Thank you."],
 words:[{k:'reach the shelf'},{k:'look for my glasses'},{k:'hold the box'},{k:'move the table'},{k:'tie my shoes'},{k:'of course'}],
 s1:{line:'Project time! What does Leo need?',bub:[['leo','Can you help me, please?',300,170],['isla','Of course!',1080,170]],
  draw:add=>{add(prop('reach the shelf',330,270,300)+prop('hold the box',650,270,300)+prop('move the table',970,270,300));add(figB('leo',40,420,{bot:780}));add(figB('isla',1340,420,{bot:780}));}},
 dia:{line:'Can you help me, please?',fs:32,panels:[
  {pic:{f:[['leo','worried'],['isla','happy']],p:'reach the shelf'},lines:[['leo','Can you help me, please?'],['isla','Sure. What do you need?'],['leo','I need help with the box.']]},
  {pic:{f:[['isla','happy'],['leo','excited']],p:'hold the box'},lines:[['isla','Here you are.'],['leo','Thank you!'],['isla','Of course!']]}]},
 prac:{line:'Ask for help! Say the whole request.',h:450,items:[{p:'look for my glasses'},{p:'move the table'},{p:'tie my shoes'}],pills:["Can you help me, please?","I need help with ___."]},
 game:{name:'Helper Mission',line:'Ask for help, then tap.',ask:'What do you need?',done:'Mission complete!',w:270,h:460,fs:17,
  rounds:[['isla','reach the shelf','Can you reach the shelf, please?'],['alex','look for my glasses','Can you look for my glasses?'],['zoe','hold the box','Can you hold the box, please?'],['leo','move the table','Can you help me move the table?'],['isla','tie my shoes','Can you help me tie my shoes?']].map(([c,k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'happy']],p:k},say,lab:say,reply:'Of course! Here you are.',rc:c}))},
 talk:{line:'Pick a job. Ask a friend for help!',max:1,strip:["Can you help me, please?","Thank you!"],replies:[['zoe','Sure! What do you need?'],['alex','Of course! Here you are.']],
  items:[{k:'reach the shelf',t:'the shelf'},{k:'look for my glasses',t:'my glasses'},{k:'hold the box',t:'the box'},{k:'move the table',t:'the table'},{k:'tie my shoes',t:'my shoes'}]},
 recap:{ask:'Ask me for help, please!',items:['reach the shelf','look for my glasses','hold the box','move the table','tie my shoes','of course'],pills:["Can you help me, please? / Of course!"],badges:['reach, look for, hold','move, tie, of course']},
 skills:['Says reach, look for, hold, move, tie','Asks "Can you help me, please?"','Says "I need help with ___."','Leads request, response, thanks'],
 notes:{1:{say:'Ask: "What does Leo need?" Point to the high shelf.',does:'Says "help" or "box".'},
  2:{say:'Act each job: stretch up (reach), look around (look for), hold, push (move), tie. Thumbs up for "of course".',goal:'reach the shelf, look for my glasses, hold the box, move the table, tie my shoes, of course'},
  4:{say:'Point to a picture. The child asks: "Can you help me, please? I need help with ___."'},
  5:{say:'The child asks for help with the job on the card, then taps. The friend says "Of course! Here you are." The child says "Thank you!"'},
  6:{say:'Three turns: the child asks, you answer "Sure!", the child says "Thank you!" Then swap: you ask the child.',tips:['Real jobs in the room are fun too.']}},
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
