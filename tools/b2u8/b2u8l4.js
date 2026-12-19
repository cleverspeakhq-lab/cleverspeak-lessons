// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): review weekdays and English, art, math, music, On Monday, I have ___. I like ___., the friends make a pretend timetable, a Build Our Timetable game where each card goes on only after the child says the day and class, a timetable chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 8 Lesson 4 "My Week" (Jaypee's manuscript, 2026-12-19).
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday'],SUBJ=['English','art','math','music'];
const DS=(d,k)=>({comp:[[d,0,40,100],[k,100,40,100]]}),DQ=d=>({comp:[[d,0,40,100],['q',110,60,80]]});
const SP={id:'b2u8l4',title:"My Week",num:4,
 goal:'On Monday, I have art. / I like art.',frames:['On ___, I have ___.','I like ___.'],
 words:DAYS.map(k=>({k})),review:SUBJ.map(k=>({k})),
 s1:{line:'A pretend week! What can we put in the boxes?',bub:[['zoe','Look!',60,220],['leo','Cool!',1340,230]],
  draw:add=>{['Monday','Tuesday','Wednesday'].forEach((d,i)=>{add(prop(d,430+i*260,140,210,{h:210})+`<div style="position:absolute;left:${430+i*260}px;top:370px;width:210px;height:210px;border:6px dashed #8C97A6;border-radius:20px;background:#fff"></div>`);});
   add(figB('zoe',120,450,{bot:740})+figB('leo',1270,450,{bot:740}));}},
 dia:{line:'On Monday, I have art. I like art.',panels:[
  {pic:{f:[['isla','happy']],p:DS('Monday','art')},lines:[['isla','On Monday, I have art.'],['isla','I like art!','excited']]},
  {pic:{f:[['leo','happy']],p:DS('Wednesday','math')},lines:[['leo','On Wednesday, I have math.'],['leo','I like math!','excited']]}]},
 prac:{line:'Look at the day and the class. Tell me!',items:[{p:DS('Tuesday','music')},{p:DS('Thursday','English')},{p:DS('Friday','art')}],pills:['On ___, I have ___.']},
 game:{name:'Build Our Timetable',line:'Build Our Timetable! Say it, then tap.',ask:'What day is it? What class do you have?',done:'Our timetable is ready!',
  rounds:[['Monday','English'],['Tuesday','music'],['Wednesday','art'],['Thursday','math']].map(([d,k],i)=>({name:d,before:{comp:[[d,0,40,100],[k,110,60,80]]},after:DS(d,k),say:`On ${d}, I have ${k}.`,lab:`${d}: ${k}`}))},
 talk:{line:'Make your pretend week! Choose a day and a class.',figs:['zoe','alex'],max:4,ch:220,strip:['On ___, I have ___.','I like ___.'],
  items:['Monday','Tuesday','Wednesday'].concat(SUBJ).map(k=>({k})),replies:[['zoe','Cool!'],['alex','Me too!']]},
 recap:{ask:'Tell me one day and one class. Which class do you like?',items:DAYS.concat(SUBJ),pills:['On ___, I have ___.','I like ___.'],badges:['On ___, I have ___.','I like ___.']},
 skills:['Says weekdays and classes together','Says "On ___, I have ___."','Adds "I like ___." (bonus)'],
 notes:{1:{say:'Ask: "What can you see? What can we put in the empty boxes?" A pretend week, only a few days.'},
  2:{say:'Point to the days and the classes: "What is this?" Everything is review from Lessons 1 and 3.',goal:'Monday to Friday + English, art, math, music'},
  5:{say:'"What day is it? What class do you have?" The child says "On Monday, I have English." and only then taps. Day or class alone is a fine first try.'},
  6:{say:'The child taps a day and a class and tells you: "On Tuesday, I have music." Then "I like ___." if they want. Two combinations is great.'}},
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
