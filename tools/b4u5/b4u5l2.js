// SEARCH: An interactive online English lesson for children (Book 4): feelings and needs thirsty, hungry, freezing, a sore throat, a snack, a nap, a warm drink, Are you OK? I feel thirsty. I have a sore throat. I need a snack., a Friend Check game where each card opens only after the child speaks, a helpful-friend chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 5 Lesson 2 "I Don't Feel Well" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). tired, cold, hot (Books 1-2), a headache (Book 3), water and a rest (Book 2) are review; new: freezing, a sore throat, a snack, a nap, a warm drink.
const SP={id:'b4u5l2',title:"I Don't Feel Well",num:2,
 goal:"Are you OK? / I feel thirsty. I need a drink.",frames:["Are you OK?","I feel ___.","I have ___.","I need ___."],
 words:[{k:'thirsty'},{k:'hungry'},{k:'freezing'},{k:'sore throat',t:'a sore throat'},{k:'snack',t:'a snack'},{k:'nap',t:'a nap'},{k:'warm drink',t:'a warm drink'}],
 review:[{k:'headache',t:'a headache'},{k:'bottle',t:'water'},{k:'rest',t:'a rest'}],
 s1:{line:'Break time! How do the friends feel?',bub:[['isla','Are you OK, Alex?',300,170],['alex','I feel thirsty!',1040,170]],
  draw:add=>{add(prop('thirsty',330,270,300)+prop('hungry',650,270,300)+prop('freezing',970,270,300));add(figB('isla',40,420,{bot:780}));add(figB('alex',1340,420,{bot:780}));}},
 dia:{line:'Are you OK?',fs:32,panels:[
  {pic:{f:[['isla','worried'],['alex','tired']],p:'thirsty'},lines:[['isla','Are you OK?'],['alex','I feel thirsty.'],['alex','I need a drink.']]},
  {pic:{f:[['zoe','worried'],['leo','sad']],p:'sore throat'},lines:[['zoe','Are you OK, Leo?'],['leo','I have a sore throat.'],['leo','I need a warm drink.']]}]},
 prac:{line:'How do they feel? What do they need?',h:450,items:[{p:{f:[['leo','tired']],p:'hungry'},t:'hungry'},{p:{f:[['zoe','cold']],p:'freezing'},t:'freezing'},{p:{f:[['isla','sleepy']],p:'nap'},t:'sleepy'}],pills:["She feels ___.","He needs ___."]},
 game:{name:'Friend Check',line:'Ask "Are you OK?", then tap.',ask:'Are you OK?',done:'You are a great friend!',w:270,h:460,fs:19,
  rounds:[['alex','thirsty','I feel thirsty.','You need a drink!'],['leo','hungry','I feel hungry.','You need a snack!'],['zoe','freezing','I\'m freezing.','You need a jacket!'],['isla','sore throat','I have a sore throat.','You need a warm drink!'],['leo','nap','I feel sleepy.','You need a nap!']].map(([c,k,say,rep])=>({name:k,before:{f:[[c,'worried']],p:'q'},after:{f:[[c,c==='zoe'?'cold':'tired']],p:k},say,lab:say,reply:rep,rc:c}))},
 talk:{line:'Be a helpful friend! Check on two friends.',max:2,strip:["Are you OK?","I feel ___.","I have ___.","You need ___."],replies:[['leo','I feel hungry.'],['zoe','Thank you! I feel better.']],
  items:[{k:'thirsty'},{k:'hungry'},{k:'freezing'},{k:'sore throat',t:'a sore throat'},{k:'snack',t:'a snack'},{k:'nap',t:'a nap'},{k:'warm drink',t:'a warm drink'}]},
 recap:{ask:'How do you feel? What do you need?',items:['thirsty','hungry','freezing','sore throat','snack','nap','warm drink'],pills:["I feel ___. / I have ___. / I need ___."],badges:['thirsty, hungry, freezing','a snack, a nap, a warm drink']},
 skills:['Says thirsty, hungry, freezing, a sore throat','Asks "Are you OK?"','Says "I feel ___. I need ___."','Checks on a friend and suggests a need'],
 notes:{1:{say:'Ask: "How does Alex feel?" Point to the empty glass.',does:'Says "thirsty" or "drink".'},
  2:{say:'Act each word: rub your tummy (hungry), shiver (freezing), touch your throat. The small cards are old words: headache, water, a rest.',goal:'thirsty, hungry, freezing, a sore throat, a snack, a nap, a warm drink'},
  4:{say:'Point: "How does he feel? What does he need?"'},
  5:{say:'The child asks "Are you OK?" A friend answers (read the card). Then the child says what they need ("You need a snack!").',rules:'Rule: ask first, then say what the friend needs.'},
  6:{say:'The child is the helpful friend: picks two friends, asks "Are you OK?", you answer as the friend, the child says what they need.',tips:['Pretend answers only. No real health questions.']}},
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
