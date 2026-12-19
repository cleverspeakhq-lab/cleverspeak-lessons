// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): wake up, get dressed, eat breakfast, go to school, I ___ in the morning., Isla's morning in order, a Morning Path game where each picture moves only after the child names the action, a morning chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 7 Lesson 1 "My Morning" (Jaypee's manuscript, 2026-12-19).
const MO=['wake up','get dressed','eat breakfast','go to school'];
const SP={id:'b2u7l1',title:"My Morning",num:1,
 goal:'I wake up in the morning.',frames:['I ___ in the morning.'],
 words:MO.map(k=>({k})),
 s1:{line:"Look at Isla's morning. What can you see?",bub:[['isla','Good morning!',90,200,120]],
  draw:add=>{add(figB('isla',120,460,{bot:740}));[['go to school',560,150,-6],['wake up',900,170,5],['eat breakfast',620,420,4],['get dressed',960,430,-5]].forEach(([k,x,y,r])=>add(prop(k,x,y,250,{rot:r,h:230})));add(`<div class="bbz" style="left:1300px;top:330px">?</div>`);}},
 dia:{line:'I wake up in the morning.',panels:[
  {pic:{f:[['isla','tired']],p:{comp:[['wake up',0,40,100],['get dressed',100,40,100]]}},lines:[['isla','I wake up in the morning.','tired'],['isla','I get dressed in the morning.']]},
  {pic:{f:[['isla','happy']],p:{comp:[['eat breakfast',0,40,100],['go to school',100,40,100]]}},lines:[['isla','I eat breakfast in the morning.'],['isla','I go to school in the morning.','excited']]}]},
 prac:{line:'What do you do in the morning?',items:[{p:{f:[['alex','happy']],p:'eat breakfast'}},{p:{f:[['leo','happy']],p:'go to school'}},{p:{f:[['zoe','tired']],p:'wake up'}}],pills:['I ___ in the morning.']},
 game:{name:'Morning Path',line:'Morning Path! Say it, then tap.',ask:'What does Isla do in the morning?',done:'Isla is at school!',
  rounds:MO.map((k,i)=>({name:String(i+1),before:k,after:{f:[['isla',i?'excited':'tired']],p:k},say:`I ${k} in the morning.`,lab:`I ${k}.`}))},
 talk:{line:'Choose two morning pictures. Tell me!',figs:['isla','zoe'],max:2,ch:240,strip:['I ___ in the morning.'],items:MO.map(k=>({k})),replies:[['zoe','Me too!'],['isla','Great!']]},
 recap:{ask:'Tell me two things a friend does in the morning.',items:MO,pills:['I ___ in the morning.'],badges:['4 morning actions','I ___ in the morning.']},
 skills:['Says wake up, get dressed, eat breakfast, go to school','Says "I ___ in the morning."','Names two morning activities'],
 notes:{1:{say:'Ask: "What can you see? What does Isla do first?" Point to the pictures. Any guess is fine.'},
  2:{say:'Point and say each action. Act it out (stretch, put on a shirt, eat, walk). The child says it after you.'},
  5:{say:'"What does Isla do in the morning?" The child says "I wake up in the morning." (as Isla) and only then taps. Go in order along the path.'},
  6:{say:'The child chooses two pictures for Isla or a pretend friend and tells you. Say "Me too!" Personal routines are not needed.'}},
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
