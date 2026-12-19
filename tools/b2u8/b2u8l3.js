// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): weekdays Monday, Tuesday, Wednesday, Thursday, Friday, It's Monday. On Monday, I ___., the friends look at a school calendar, a Calendar Trail game where the marker moves only after the child names the day, a weekday chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 8 Lesson 3 "Days of the Week" (Jaypee's manuscript, 2026-12-19). Monday to Friday only; Saturday and Sunday are shown for recognition, not taught.
// Actions in "On Monday, I ___." are from Unit 5 (sing, dance, draw, read).
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday'];
const SP={id:'b2u8l3',title:"Days of the Week",num:3,
 goal:"It's Monday. / On Monday, I sing.",frames:["It's ___.",'On ___, I ___.'],
 words:DAYS.map(k=>({k})),
 s1:{line:'Look at the school calendar. What can you see?',bub:[['alex','Look!',60,220]],
  draw:add=>{DAYS.concat(['Saturday','Sunday']).forEach((k,i)=>add(`<div style="opacity:${i>4?.4:1}">${prop(k,370+i*125,250,120,{h:130})}</div>`));
   add(figB('alex',120,450,{bot:740})+figB('isla',1300,450,{bot:740}));}},
 dia:{line:"It's Monday. On Monday, I sing.",panels:[
  {pic:{f:[['isla','happy']],p:{comp:[['Monday',0,40,100],['a_singing',100,40,100]]}},lines:[['isla',"It's Monday."],['isla','On Monday, I sing.','excited']]},
  {pic:{f:[['alex','happy']],p:{comp:[['Friday',0,40,100],['a_dancing',100,40,100]]}},lines:[['alex',"It's Friday."],['alex','On Friday, I dance.','excited']]}]},
 prac:{line:'What day is it?',items:[{p:{comp:[['Tuesday',10,10,180],['pin',130,120,60]]}},{p:{comp:[['Thursday',10,10,180],['pin',130,120,60]]}},{p:{comp:[['Wednesday',0,40,100],['a_drawing',100,40,100]]}}],pills:["It's ___.",'On ___, I ___.']},
 game:{name:'Calendar Trail',line:'Calendar Trail! Say the day, then tap.',ask:'What day is it?',done:'You walked the whole week!',w:290,
  rounds:DAYS.map((k,i)=>({name:k,before:k,after:{comp:[[k,10,10,180],['pin',120,110,70]]},say:`It's ${k}.`}))},
 talk:{line:'Choose a day and an action. Tell me!',figs:['isla','leo'],max:2,ch:220,strip:["It's ___.",'On ___, I ___.'],
  items:DAYS.map(k=>({k})).concat(['reading','drawing','singing','dancing'].map(k=>({k:k.replace(/ing$/,'').replace('danc','dance'),p:'a_'+k}))),replies:[['isla','Cool!'],['leo','Me too!']]},
 recap:{ask:'Point to a day. What day is it?',items:DAYS,pills:["It's ___.",'On ___, I ___.'],badges:['Monday to Friday',"It's ___."]},
 skills:['Says at least three weekdays',"Says \"It's ___.\" for a day",'Says "On ___, I ___." with support'],
 notes:{1:{say:'Ask: "What can you see? What does the calendar show?" Saturday and Sunday are pale: just name them, no need to learn them.'},
  4:{say:'Point to a day: "What day is it?" ("It\'s Tuesday.") On the last picture: "On Wednesday, I draw."'},
  5:{say:'"What day is it?" The child says "It\'s Monday." and only then taps. The marker moves along the week.'},
  6:{say:'The child taps a day and an action and tells you: "On Friday, I dance." Pretend answers are fine.'}},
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
