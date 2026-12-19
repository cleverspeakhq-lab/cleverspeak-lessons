// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): telling the time, one o'clock to six o'clock, What time is it? It's ___ o'clock., the friends check the clock, a Clock Match game where each time is matched only after the child says it, a clock chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 7 Lesson 3 "What Time Is It?" (Jaypee's manuscript, 2026-12-19): whole hours 1 to 6 only (no half past), numbers 1 to 12 are review (Book 1 Unit 3).
const NUM=['one','two','three','four','five','six'];
const CL=NUM.map((w,i)=>({k:w+" o'clock",p:'clock'+(i+1)}));
const SP={id:'b2u7l3',title:"What Time Is It?",num:3,
 goal:"What time is it? / It's one o'clock.",frames:['What time is it?',"It's ___ o'clock."],
 words:CL,
 s1:{line:'Look at the clock! What can you see?',bub:[['zoe','Look at the clock!',60,200,140],['leo','Hmm…',1330,230]],
  draw:add=>{add(prop('clock3',560,140,480,{h:480})+figB('zoe',140,450,{bot:740})+figB('leo',1160,450,{bot:740}));}},
 dia:{line:"What time is it? It's one o'clock.",panels:[
  {pic:{f:[['alex','happy'],['isla','happy']],p:'clock1'},lines:[['alex','What time is it?'],['isla',"It's one o'clock."]]},
  {pic:{f:[['leo','happy'],['zoe','excited']],p:'clock3'},lines:[['leo','What time is it?'],['zoe',"It's three o'clock."]]}]},
 prac:{line:'What time is it?',items:[{p:'clock2'},{p:'clock5'},{p:'clock4'}],pills:['What time is it?',"It's ___ o'clock."]},
 game:{name:'Clock Match',line:'Clock Match! Say the time, then tap.',ask:'What time is it?',done:'You can tell the time!',
  rounds:[[3,'go home'],[4,'watch TV'],[5,'do homework'],[6,'eat dinner']].map(([h,k],i)=>({name:String(i+1),before:'clock'+h,after:{comp:[['clock'+h,0,20,110],[k,100,60,100]]},say:`It's ${NUM[h-1]} o'clock.`}))},
 talk:{line:'Choose a time. Ask and answer!',figs:['alex','zoe'],max:1,ch:230,strip:['What time is it?',"It's ___ o'clock."],items:CL,replies:[['alex','What time is it?'],['zoe','Thank you!']]},
 recap:{ask:'Point to a clock. What time is it?',items:CL.map(c=>c.k),pills:['What time is it?',"It's ___ o'clock."],badges:["1 to 6 o'clock",'What time is it?']},
 skills:["Says one o'clock to six o'clock",'Asks "What time is it?"',"Answers \"It's ___ o'clock.\""],
 notes:{1:{say:'Ask: "What can you see? What do they need to check?" Point to the clock. Numbers alone are a good start.'},
  2:{say:'Point to each clock and say the time. The child says it after you. The long hand always points up (to 12).',goal:"one o'clock to six o'clock",tips:['Whole hours only. No half past.']},
  5:{say:'"What time is it?" The child says "It\'s three o\'clock." and only then taps. The card shows what happens at that time.'},
  6:{say:'The child taps a clock and asks you "What time is it?" You answer. Then swap. Clock reading only, no real timetable questions.'}},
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
