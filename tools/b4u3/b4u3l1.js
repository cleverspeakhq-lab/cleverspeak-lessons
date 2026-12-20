// SEARCH: An interactive online English lesson for children (Book 4): future plans with going to, tomorrow, visit a museum, make a cake, watch a game, practice the piano, help my dad, study for a test, stay home, What are you going to do tomorrow? I'm going to visit my cousin. We're going to play basketball. I'm not going to stay home., a Tomorrow Plans game where each card opens only after the child says the sentence, a plans chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 3 Lesson 1 "What Are You Going to Do?" (Jaypee's Book 4 manuscript, 2026-12-20). The verbs visit, play, make, watch, practice, help, study come back in Unit 2, so they are taught as whole plans (visit a museum, make a cake...). "play soccer" -> "play basketball". The green calendar = tomorrow.
const FU=k=>({comp:[[k,0,0,165],['tomorrow',128,128,72]]});
const SP={id:'b4u3l1',title:"What Are You Going to Do?",num:1,
 goal:"What are you going to do tomorrow? / I'm going to ___.",frames:["What are you going to do tomorrow?","I'm going to ___.","We're going to ___.","I'm not going to ___."],
 words:[{k:'tomorrow'},{k:'visit a museum'},{k:'make a cake'},{k:'watch a game'},{k:'practice the piano'},{k:'help my dad'},{k:'study for a test'},{k:'stay home'}],
 s1:{line:'Tomorrow! What are the friends going to do?',bub:[['zoe','What are you going to do tomorrow?',150,170],['leo',"I'm going to visit my cousin.",860,260]],
  draw:add=>{add(prop('tomorrow',360,370,260)+prop('cousin',660,370,260)+prop('basketball',960,370,260));add(figB('zoe',40,420,{bot:780}));add(figB('leo',1340,420,{bot:780}));}},
 dia:{line:"I'm going to ___.",fs:32,panels:[
  {pic:{f:[['zoe','happy'],['leo','excited']],p:FU('cousin')},lines:[['zoe','What are you going to do tomorrow?'],['leo',"I'm going to visit my cousin."]]},
  {pic:{f:[['alex','excited'],['isla','happy']],p:FU('basketball')},lines:[['alex',"We're going to play basketball."],['isla',"I'm not going to stay home!"]]}]},
 prac:{line:'Tomorrow! Say the plan.',h:450,items:[{p:FU('make a cake')},{p:FU('watch a game')},{p:FU('study for a test')}],pills:["I'm going to ___."]},
 game:{name:'Tomorrow Plans',line:'Say the plan, then tap.',ask:'What are you going to do tomorrow?',done:'Great plans!',w:350,h:460,fs:20,
  rounds:[['isla','make a cake'],['leo','practice the piano'],['zoe','watch a game'],['alex','help my dad']].map(([c,k])=>({name:c+k,before:{comp:[[k,10,10,170],['tomorrow',4,140,56]]},after:{f:[[c,'excited']],p:FU(k)},say:`I'm going to ${k}.`,lab:`I'm going to ${k}.`}))},
 talk:{line:'What are you going to do tomorrow? Pick one!',max:1,strip:["I'm going to ___.","I'm not going to ___.","What about you?"],replies:[['zoe','Me too!'],['leo',"Cool! I'm going to stay home."]],
  items:['visit a museum','make a cake','watch a game','practice the piano','help my dad','study for a test','stay home','play basketball'].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:340})},
 recap:{ask:'What are you going to do tomorrow?',items:['tomorrow','visit a museum','make a cake','watch a game','practice the piano','help my dad','study for a test','stay home'],pills:["I'm going to ___. / I'm not going to ___."],badges:['tomorrow + 7 plans',"I'm going to ___."]},
 skills:['Says tomorrow and the 7 plans','Asks "What are you going to do tomorrow?"','Says "I\'m going to ___."','Says "I\'m not going to ___."'],
 notes:{1:{say:'Point to the green calendar: "This is tomorrow." Ask: "What is Leo going to do?"',does:'Says a word: "cousin", "basketball".'},
  2:{say:'Say each plan with an action. The child says it after you.',goal:'tomorrow, visit a museum, make a cake, watch a game, practice the piano, help my dad, study for a test, stay home'},
  4:{say:'Point: "What are you going to do tomorrow?" ("I\'m going to make a cake.")'},
  5:{say:'The child says the plan for the card, then taps.'},
  6:{say:'The child picks a plan and tells you. Then the child asks you: "What are you going to do tomorrow?"',tips:['Pretend plans are fine.']}},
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
