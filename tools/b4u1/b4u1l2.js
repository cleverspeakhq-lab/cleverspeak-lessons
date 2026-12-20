// SEARCH: An interactive online English lesson for children (Book 4): abilities skate, cook, play the piano, speak English, juggle, play the drums, do magic tricks, play the guitar, Can you skate? Yes, I can. No, I can't. I can cook well., a Talent Cards game where the child asks and each card opens only after the child speaks, an ask-me chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 1 Lesson 2 "I Can Do That!" (Jaypee's Book 4 manuscript, 2026-12-20). swim, draw, sing and ride a bike were taught in Book 1, so the new abilities are skate, cook, play the piano, speak English, juggle, play the drums, do magic tricks, play the guitar (swim, ride a bike = review). New: "well".
const YN=(k,y)=>({comp:[[k,0,0,160],[y?'yes':'no',130,130,66]]});
const SP={id:'b4u1l2',title:"I Can Do That!",num:2,
 goal:"Can you skate? / Yes, I can. / No, I can't.",frames:["Can you ___?","Yes, I can.","No, I can't.","I can ___ well."],
 words:[{k:'skate'},{k:'cook',p:'make food'},{k:'play the piano'},{k:'speak English'},{k:'juggle'},{k:'play the drums'},{k:'do magic tricks'},{k:'play the guitar'}],review:[{k:'swim',p:'a_swimming'},{k:'ride a bike',p:'bike'}],
 s1:{line:'The friends plan a talent show! Who can do what?',bub:[['isla','Can you juggle?',300,170],['leo','Yes, I can!',1150,170]],
  draw:add=>{add(prop('juggle',330,270,300)+prop('play the piano',650,270,300)+prop('do magic tricks',970,270,300));add(figB('isla',40,420,{bot:780}));add(figB('leo',1340,420,{bot:780}));}},
 dia:{line:'Can you ___? Yes, I can. / No, I can\'t.',panels:[
  {pic:{f:[['isla','happy'],['leo','excited']],p:'juggle'},lines:[['isla','Can you juggle?'],['leo','Yes, I can. I can juggle well.']]},
  {pic:{f:[['zoe','happy'],['alex','sad']],p:'play the piano'},lines:[['zoe','Can you play the piano?'],['alex',"No, I can't play the piano."]]}]},
 prac:{line:'You are the friend. Can you?',h:450,items:[{p:YN('skate',1)},{p:YN('play the drums',0)},{p:YN('speak English',1)}],pills:["Yes, I can. I can ___ well.","No, I can't."]},
 game:{name:'Talent Cards',line:'Ask the question, then tap.',ask:'Ask your friend: Can you ___?',done:'You asked them all!',w:230,h:460,fs:24,
  rounds:[['alex','skate',1],['zoe','play the drums',1],['leo','cook',0],['isla','speak English',1],['alex','do magic tricks',0],['zoe','play the guitar',1]].map(([c,k,y])=>({name:c+k,before:{comp:[[k==='cook'?'make food':k,10,10,170],['q',140,140,56]]},after:{f:[[c,y?'excited':'sad']],p:YN(k==='cook'?'make food':k,y)},say:`Can you ${k}?`,lab:`Can you ${k}?`,reply:y?'Yes, I can!':"No, I can't.",rc:c}))},
 talk:{line:'Ask me! Can you ___? Then I ask you.',max:1,strip:["Can you ___?","Yes, I can.","No, I can't.","I can ___ well."],replies:[['leo','Yes, I can!'],['zoe',"No, I can't. Can you?"]],
  items:[{k:'skate'},{k:'cook',p:'make food'},{k:'play the piano'},{k:'speak English'},{k:'juggle'},{k:'play the drums'},{k:'do magic tricks'},{k:'play the guitar'}],draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:340})},
 recap:{ask:'Point to a picture. Can you do it?',items:['skate','cook','play the piano','speak English','juggle','play the drums','do magic tricks','play the guitar'],pills:["Can you ___? Yes, I can. / No, I can't."],badges:['8 talents',"Can you ___?"]},
 skills:['Says the 8 abilities','Asks "Can you ___?"','Answers "Yes, I can." / "No, I can\'t."','Says "I can ___ well."'],
 notes:{1:{say:'Ask: "Can you juggle?" Point to the pictures.',does:'Says yes or no, or names a picture.'},
  2:{say:'Say each ability with an action. The child says it after you. Swim and ride a bike are review.',goal:'skate, cook, play the piano, speak English, juggle, play the drums, do magic tricks, play the guitar'},
  4:{say:'The child is the friend. Green tick = "Yes, I can." Red cross = "No, I can\'t." Push for "I can skate well."'},
  5:{say:'The child ASKS "Can you ___?" for the card, then taps. The friend answers. Give them the question frame if needed.'},
  6:{say:'The child asks you about one picture. Answer truthfully, then ask back: "Can you skate?" Add "well": "I can cook well!"',tips:['Pretend answers are fine.']}},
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
