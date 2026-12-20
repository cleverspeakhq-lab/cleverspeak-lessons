// SEARCH: An interactive online English lesson for children (Book 4): frequency usually, every day, on weekends, once a week, twice a week, always, sometimes, never, How often do you read? I usually read on weekends. I never play tennis., a How Often game where each card opens only after the child says the sentence, a make-a-hobby-chart chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 1 Lesson 3 "How Often Do You...?" (Jaypee's Book 4 manuscript, 2026-12-20). always, sometimes, never were taught in Book 3 Unit 6 and "after school" in Book 2/3, so they are review; new: usually, every day, on weekends, once a week, twice a week, "How often...?". "I usually read after school" -> "I usually read on weekends".
const FC=(f,k)=>({comp:[[k,0,0,130],[f,60,70,140]]});
const SP={id:'b4u1l3',title:"How Often Do You...?",num:3,
 goal:"How often do you read? / I usually read on weekends.",frames:["How often do you ___?","I usually ___.","I ___ every day.","What about you?"],
 words:[{k:'usually'},{k:'every day'},{k:'on weekends'},{k:'once a week'},{k:'twice a week'}],review:[{k:'always'},{k:'sometimes'},{k:'never'}],
 s1:{line:'The friends make a hobby chart. How often?',bub:[['alex','How often do you read?',260,170],['zoe','I usually read on weekends.',860,170]],
  draw:add=>{add(prop('read',330,270,300)+prop('on weekends',650,270,300)+prop('tennis',970,270,300));add(figB('alex',40,420,{bot:780}));add(figB('zoe',1340,420,{bot:780}));}},
 dia:{line:'How often do you ___?',panels:[
  {pic:{f:[['alex','happy'],['zoe','happy']],p:FC('on weekends','read')},lines:[['alex','How often do you read?'],['zoe','I usually read on weekends.']]},
  {pic:{f:[['isla','happy'],['leo','happy']],p:FC('sometimes','bike')},lines:[['isla','I sometimes ride my bike.'],['leo','I never play tennis. What about you?']]}]},
 prac:{line:'Look at the calendar. How often?',h:450,items:[{p:FC('every day','read')},{p:FC('once a week','tennis')},{p:FC('twice a week','bike')}],pills:["I ___ every day.","I ___ once a week. / twice a week."]},
 game:{name:'How Often?',line:'Say the sentence, then tap.',ask:'How often?',done:'Super hobby chart!',w:270,h:460,fs:18,
  rounds:[['zoe','every day','read','I read every day.'],['alex','on weekends','tennis','I play tennis on weekends.'],['isla','twice a week','bike','I ride my bike twice a week.'],['leo','once a week','play the piano','I play the piano once a week.'],['zoe','never','fishing','I never go fishing.']].map(([c,f,k,say])=>({name:c+k,before:FC(f,k),after:{f:[[c,'excited']],p:FC(f,k)},say,lab:say}))},
 talk:{line:'Make a hobby chart! Pick a hobby. How often?',max:1,strip:["How often do you ___?","I ___ every day.","I usually ___."],replies:[['alex','Me too!'],['zoe','How often do you read?']],
  items:[{k:'read'},{k:'bike',t:'ride my bike'},{k:'tennis',t:'play tennis'},{k:'play the piano'},{k:'playing basketball',t:'play basketball'},{k:'playing chess',t:'play chess'}],draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'How often do you read?',items:['usually','every day','on weekends','once a week','twice a week'],pills:["How often do you ___?","I usually ___. / I ___ every day."],badges:['usually, every day, on weekends','once a week, twice a week']},
 skills:['Says usually, every day, on weekends, once a week, twice a week','Asks "How often do you ___?"','Answers with a frequency word','Asks "What about you?"'],
 notes:{1:{say:'Ask: "How often do you read?" Point to the calendar.',does:'Says a word like "every day" or "sometimes".'},
  2:{say:'Count the yellow days with the child: every day = 7, on weekends = Saturday and Sunday, once a week = 1, twice a week = 2. Always, sometimes, never are review.',goal:'usually, every day, on weekends, once a week, twice a week'},
  4:{say:'Point to a card: "How often?" ("I read every day.")'},
  5:{say:'The child says the sentence for the card, then taps.'},
  6:{say:'The child picks a hobby and tells you how often. Then the child asks you: "How often do you ___?" Answer and add when: "I play chess on weekends."',tips:['Pretend answers are fine.']}},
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
