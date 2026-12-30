// SEARCH: An interactive online English lesson for children (Book 4): solutions look again, ask a friend, use another one, take a break, try again, be careful, Let's look again. You can ask a friend. Why don't you try again? That might help. Good idea!, a Solution Challenge game where each card opens only after the child suggests a solution, a problem-solving chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 5 Lesson 4 "Let's Find a Solution" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). All six solution phrases are new; the problems come from Lessons 1 to 3.
const PRB={'lost key':'lost key','broken pencil':'broken pencil','be careful':'slippery'};
const SP={id:'b4u5l4',title:"Let's Find a Solution",num:4,
 goal:"Why don't you try again? / That might help.",frames:["Let's ___.","You can ___.","Why don't you ___?","That might help.","Good idea!"],
 words:[{k:'look again'},{k:'ask a friend'},{k:'use another one'},{k:'take a break'},{k:'try again'},{k:'be careful'}],
 s1:{line:'So many problems! What can they do?',bub:[['alex',"I can't find my key!",300,170],['zoe',"Let's look again!",1040,170]],
  draw:add=>{add(prop('lost key',330,270,300)+prop('broken pencil',650,270,300)+prop('look again',970,270,300));add(figB('alex',40,420,{bot:780}));add(figB('zoe',1340,420,{bot:780}));}},
 dia:{line:"Why don't you try again?",fs:32,panels:[
  {pic:{f:[['alex','worried'],['zoe','happy']],p:'look again'},lines:[['alex',"I can't find my key."],['zoe',"Let's look again."],['alex','Good idea!']]},
  {pic:{f:[['leo','sad'],['isla','happy']],p:'use another one'},lines:[['leo','My pencil is broken.'],['isla','You can use another one.'],['leo','That might help!']]}]},
 prac:{line:'What can they do? Say a solution.',h:450,items:[{p:{f:[['isla','tired']],p:'take a break'},t:'Isla is tired.'},{p:{f:[['leo','sad']],p:'try again'},t:'It fell down.'},{p:{f:[['alex','worried']],p:'ask a friend'},t:"Alex can't do it."}],pills:["Why don't you ___?","You can ___."]},
 game:{name:'Solution Challenge',line:'Say a solution, then tap.',ask:'What can we do?',done:'Problem solved!',w:230,h:460,fs:17,
  rounds:[['alex','lost key',"Let's look again."],['leo','broken pencil','You can use another one.'],['isla','take a break',"Why don't you take a break?"],['zoe','try again',"Why don't you try again?"],['alex','ask a friend','You can ask a friend.'],['leo','be careful','Be careful!']].map(([c,k,say])=>({name:k,before:{f:[[c,c==='isla'?'tired':'worried']],p:PRB[k]||'q'},after:{f:[[c,'happy']],p:k==='lost key'?'look again':k==='broken pencil'?'use another one':k},say,lab:say,reply:'Good idea! That might help.',rc:c}))},
 talk:{line:'Solve a problem with a friend!',max:2,strip:["Why don't you ___?","That might help.","Good idea!"],replies:[['leo','My ball is flat. What can I do?'],['isla','Good idea! That might help.']],
  items:[{k:'flat ball',t:'a flat ball'},{k:'wet bag',t:'a wet bag'},{k:'torn page',t:'a torn page'},{k:'look again'},{k:'ask a friend'},{k:'use another one',t:'use another one'},{k:'take a break'},{k:'try again'}]},
 recap:{ask:'I have a problem. What can I do?',items:['look again','ask a friend','use another one','take a break','try again','be careful'],pills:["Why don't you ___? / That might help."],badges:['look again, try again','ask a friend, take a break']},
 skills:['Says the 6 solution phrases','Suggests with "Let\'s / You can / Why don\'t you"','Answers "That might help." / "Good idea!"','Solves a problem in a short chat'],
 notes:{1:{say:'Ask: "What can they do?" Point to the magnifying glass.',does:'Says "look" or "look again".'},
  2:{say:'Say each phrase with an action. The child says it after you.',goal:'look again, ask a friend, use another one, take a break, try again, be careful'},
  4:{say:'Read the problem under each picture. The child gives a solution.'},
  5:{say:'Read the problem: "Alex can\'t find his key." The child suggests a solution, then taps. A friend says "Good idea!"'},
  6:{say:'The child picks a problem and a solution and tells the friend. You answer "That might help!" and ask "Why?"',tips:['Any sensible idea counts.']}},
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
