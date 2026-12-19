// SEARCH: An interactive online English lesson for young children (Book 3): invitations, come over, on Saturday, after school, at four o'clock, Do you want to come over? Yes, please. When? On Saturday., an Invite a Friend game where each card opens only after the child asks, a plan-a-play-date role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 6 Lesson 3 "Come Over!" (Jaypee's manuscript, 2026-12-19). "don't jump / don't run" moved to Lesson 4 (Let's Get Ready), where they fit the story. Pretend play date only, no real schedules.
const SP={id:'b3u6l3',title:"Come Over!",num:3,
 goal:"Do you want to come over? / Yes, please.",frames:["Do you want to come over?","Yes, please.","When?","On Saturday."],
 words:[{k:'come over'},{k:'on Saturday'},{k:'after school'},{k:"at four o'clock",p:'clock4'}],review:[{k:'Yes, please.',p:'ready'},{k:'No, thank you.',p:'no'}],
 s1:{line:'Isla and Alex after school. What does Isla say?',bub:[['isla','Do you want to come over?',300,170],['alex','Yes, please!',1250,170]],
  draw:add=>{add(prop('after school',360,230,420)+prop('come over',820,230,420));add(figB('isla',40,420,{bot:780}));add(figB('alex',1360,420,{bot:780}));}},
 dia:{line:'Do you want to come over?',panels:[
  {pic:{f:[['isla','happy'],['alex','happy']],p:'come over'},lines:[['isla','Do you want to come over?'],['alex','Yes, please.','excited']]},
  {pic:{f:[['isla','happy'],['alex','happy']],p:'on Saturday'},lines:[['isla','When?'],['alex','On Saturday.']]}]},
 prac:{line:'When? Look and say.',h:450,items:[{p:'on Saturday',t:'on Saturday'},{p:'clock4',t:"at four o'clock"},{p:'after school',t:'after school'}],pills:["Do you want to come over?","When? On ___. / At ___."]},
 game:{name:'Invite a Friend',line:'Invite the friend, then tap.',ask:'Do you want to come over?',done:'Fun play dates!',w:350,h:460,fs:22,
  rounds:[['zoe','Yes, please!','on Saturday'],['leo','Yes, please!','clock4'],['alex','No, thank you.','not yet'],['isla','Yes, please!','after school']].map(([c,r,p])=>({name:CH[c].name,before:{f:[[c,'happy']],p:{comp:[['come over',10,10,170],['q',140,140,56]]}},after:{f:[[c,r==='No, thank you.'?'sad':'excited']],p:r==='No, thank you.'?'no':'come over'},say:'Do you want to come over?',lab:r,reply:r,rc:c}))},
 talk:{line:'Plan a play date! Pick a day or time.',max:1,strip:["Do you want to come over?","When?","On ___. / At ___."],replies:[['alex','Yes, please! When?'],['zoe','OK! See you!']],
  items:[{k:'on Saturday'},{k:'after school'},{k:"at four o'clock",p:'clock4'},{k:'on Monday',p:'calendar'}],draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:430,cw:340})},
 recap:{ask:'Invite me! Then tell me when.',items:['come over','on Saturday','after school',"at four o'clock"],pills:["Do you want to come over?","Yes, please. / When? On Saturday."],badges:['come over','When? On Saturday.']},
 skills:['Says "Do you want to come over?"','Answers "Yes, please." or "No, thank you."','Asks "When?"','Says "On Saturday." / "At four o\'clock."'],
 notes:{1:{say:'Ask: "School is over. What does Isla say?"',does:'Says a word or points.'},
  2:{say:'Point and say each one. Come over = wave someone in. "Yes, please" and "No, thank you" are review.',goal:"come over, on Saturday, after school, at four o'clock"},
  4:{say:'Point to a picture: "When?" ("On Saturday.") Then you invite: "Do you want to come over?"'},
  5:{say:'The child asks each friend "Do you want to come over?", then taps. The friend answers. "No, thank you" is OK too!'},
  6:{say:'The child invites you. You say "Yes, please. When?" The child taps a picture and answers. Then swap roles.',tips:['A pretend play date only. Never ask about the child\'s real plans.']}},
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
