// SEARCH: An interactive online English lesson for young children (Book 3): health words headache, stomachache, fever, cough, What's the matter? I have a ___. My ___ hurts. Does your head hurt? Yes, it does., the friends play doctor, a Doctor's Helper game where each problem appears only after the child asks what's the matter, a help-the-character chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 3 Lesson 4 "At the Doctor's" (Jaypee's manuscript, 2026-12-19). Fictional only: the friends play doctor. "My tummy hurts" (Book 2 Unit 2 word) is used for "My stomach hurts".
const SK={headache:'head',stomachache:'tummy',fever:null,cough:null};
const SP={id:'b3u3l4',title:"At the Doctor's",num:4,
 goal:"What's the matter? / I have a headache.",frames:["What's the matter?","I have a ___.","My ___ hurts.","Does your ___ hurt?","Yes, it does."],
 words:Object.keys(SK).map(k=>({k})),review:[{k:'doctor'}],
 s1:{line:"The friends play doctor. What's the matter?",bub:[['isla',"What's the matter?",500,200,120],['leo','Ouch!',1330,250]],
  draw:add=>{bbRoom(add,'#EAF6FF');add(prop('doctor',60,200,320));add(figB('isla',600,440,{bot:780})+bbFig(face('leo','worried'),1280,780,440)+bbFig(face('alex','worried'),960,780,420));}},
 dia:{line:"What's the matter? I have a headache.",panels:[
  {pic:{f:[['isla','happy'],['leo','worried']],p:'headache'},lines:[['isla',"What's the matter?"],['leo','I have a headache.','worried'],['isla','Does your head hurt?'],['leo','Yes, it does.','worried']]},
  {pic:{f:[['zoe','happy'],['alex','worried']],p:'stomachache'},lines:[['zoe',"What's the matter?"],['alex','I have a stomachache.','worried'],['alex','My tummy hurts.','worried']]}]},
 prac:{line:"What's the matter? Be the friend!",items:[{p:'fever'},{p:'cough'},{p:'headache'}],pills:["What's the matter?","I have a ___."]},
 game:{name:"Doctor's Helper",line:"Doctor's Helper! Ask, then tap.",ask:"Ask: What's the matter?",done:'You helped every friend!',w:360,fs:28,
  rounds:[['leo','cough'],['isla','fever'],['zoe','headache'],['alex','stomachache']].map(([c,k])=>({c,name:CH[c].name,before:{f:[[c,'worried']],p:'q'},after:k,say:"What's the matter?",lab:`I have a ${k}.`}))},
 talk:{line:'Help a friend talk to the doctor!',max:1,strip:["What's the matter?","I have a ___.","My ___ hurts."],replies:[['isla',"What's the matter?"],['zoe','Oh no!']],
  items:Object.keys(SK).map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:150,ch:440})},
 recap:{ask:"Point to a friend. What's the matter?",items:Object.keys(SK),pills:["What's the matter?","I have a ___."],badges:['4 health words',"What's the matter?","I have a ___."]},
 skills:['Names headache, stomachache, fever, cough','Asks "What\'s the matter?"','Says "I have a ___." for a friend','Says "My head / tummy hurts."'],
 notes:{1:{say:'Ask: "What are the friends playing? What\'s the matter with Leo?" It\'s pretend.',does:'Says "doctor" or "Ouch!"'},
  2:{say:'Point and say each word. Act it out: hold your head, hold your tummy, cough, fan yourself (fever).',goal:'headache, stomachache, fever, cough'},
  3:{say:'Read the two pictures. "I have a headache" = "My head hurts".'},
  4:{say:'The child is the friend in the picture. You: "What\'s the matter?" Child: "I have a fever." Then swap.'},
  5:{say:'The child asks "What\'s the matter?" and only then taps. The friend shows the problem; the child says it: "He has a cough." or "I have a cough."'},
  6:{say:'Pick a friend\'s problem together. The child plays the friend and tells you (the doctor). Then the child is the doctor.',tips:['Only pretend friends. Never ask about the child\'s own health.']}},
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
