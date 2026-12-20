// SEARCH: An interactive online English lesson for children (Book 4): helping the environment recycle, reuse, save water, plant trees, pick up litter, protect, turn off the lights, How can we help? We should recycle paper. Let's pick up the litter. We can save water., a Nature Helpers game where each card opens only after the child says the sentence, a make-a-nature-plan chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 4 Lesson 4 "Let's Help Nature" (Jaypee's Book 4 manuscript, 2026-12-20). "clean" (Book 2 Unit 2 clean up) is replaced by "turn off the lights". New: should, "because it helps".
const BG=a=>bbRoom(a,'#D6F0FF','#A8DC84');
const SP={id:'b4u4l4',title:"Let's Help Nature",num:4,bg:BG,
 goal:"How can we help? / We should recycle paper.",frames:["How can we help?","We should ___.","Let's ___.","We can ___.","because it helps ___."],
 words:[{k:'recycle'},{k:'reuse'},{k:'save water'},{k:'plant trees'},{k:'pick up litter'},{k:'protect'},{k:'turn off the lights'}],
 s1:{line:'Oh no! Litter in the park! How can we help?',bg:BG,bub:[['leo','How can we help?',300,170],['zoe',"Let's pick up the litter!",960,170]],
  draw:add=>{add(prop('litter',330,270,300)+prop('pick up litter',650,270,300)+prop('recycle',970,270,300));add(figB('leo',40,420,{bot:780}));add(figB('zoe',1340,420,{bot:780}));}},
 dia:{line:'How can we help?',panels:[
  {pic:{f:[['leo','worried'],['zoe','happy']],p:'pick up litter'},lines:[['leo','How can we help?'],['zoe',"Let's pick up the litter."]]},
  {pic:{f:[['alex','happy'],['isla','happy']],p:'recycle'},lines:[['alex','We should recycle paper.'],['isla','We can save water, too.']]}]},
 prac:{line:'How can we help? Say it!',h:450,items:[{p:'plant trees'},{p:'turn off the lights'},{p:'reuse'}],pills:["We should ___.","We can ___."]},
 game:{name:'Nature Helpers',line:'Say the idea, then tap.',ask:'How can we help?',done:'Nature says thank you!',w:270,h:460,fs:20,
  rounds:[['zoe','recycle','We should recycle paper.'],['leo','save water','We can save water.'],['isla','plant trees',"Let's plant trees."],['alex','turn off the lights','We should turn off the lights.'],['zoe','reuse','We can reuse bottles.']].map(([c,k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'excited']],p:k},say,lab:say,reply:'Great idea!',rc:c}))},
 talk:{line:'Make a nature plan! Pick two ideas.',max:2,strip:["We should ___.","Let's ___.","because it helps ___."],replies:[['zoe','Great idea!'],['leo','How can we help?']],
  items:['recycle','reuse','save water','plant trees','pick up litter','protect','turn off the lights'].map(k=>({k,t:k==='turn off the lights'?'lights off':k}))},
 recap:{ask:'How can we help nature?',items:['recycle','reuse','save water','plant trees','pick up litter','protect','turn off the lights'],pills:["We should ___. / Let's ___."],badges:['recycle, reuse, save water','plant trees, pick up litter, protect']},
 skills:['Says the 7 helping words','Asks "How can we help?"','Suggests with "We should ___." / "Let\'s ___."','Gives one reason with "because"'],
 notes:{1:{say:'Ask: "What is wrong in the park?" Then: "How can we help?"',does:'Says "litter" or "pick up".'},
  2:{say:'Say each word with an action. The child says it after you.',goal:'recycle, reuse, save water, plant trees, pick up litter, protect, turn off the lights'},
  4:{say:'Point: "How can we help?" ("We should plant trees.")'},
  5:{say:'The child says the idea for the card, then taps. A friend says "Great idea!"'},
  6:{say:'The child picks two ideas and says them. Ask "Why?" and help with "because it helps animals / the planet".',tips:['Two ideas and one reason is the goal.']}},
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
