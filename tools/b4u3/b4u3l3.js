// SEARCH: An interactive online English lesson for children (Book 4): meeting places near, in front of, meeting place, early, late, museum, bus stop, train station, Where shall we meet? Let's meet at the museum. What time? At ten o'clock. See you there!, a Meet-Up game where each card opens only after the child says the sentence, a plan-a-meet-up chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 3 Lesson 3 "When and Where?" (Jaypee's Book 4 manuscript, 2026-12-20). Book 3 Unit 7 taught "Let's meet at four thirty" and Book 3 Unit 2 the library, so the new places are museum, bus stop, train station; at/on/time are small words, not picture cards. New: "Where shall we meet?", "See you there!", near, in front of, early, late.
const PT=(k,h)=>({comp:[[k,0,0,150],['clock'+h,110,100,90]]});
const SP={id:'b4u3l3',title:"When and Where?",num:3,
 goal:"Where shall we meet? / Let's meet at the museum. / At ten o'clock.",frames:["Where shall we meet?","Let's meet at the ___.","What time?","At ___ o'clock.","See you there!"],
 words:[{k:'museum'},{k:'bus stop'},{k:'train station'},{k:'meeting place'},{k:'near'},{k:'in front of'},{k:'early'},{k:'late'}],
 s1:{line:'Where and when shall we meet?',bub:[['leo','Where shall we meet?',300,170],['zoe',"Let's meet at the museum.",900,170]],
  draw:add=>{add(prop('meeting place',330,270,300)+prop('museum',650,270,300)+prop('clock10',970,270,300));add(figB('leo',40,420,{bot:780}));add(figB('zoe',1340,420,{bot:780}));}},
 dia:{line:'Where shall we meet?',fs:32,panels:[
  {pic:{f:[['leo','happy'],['zoe','excited']],p:'museum'},lines:[['leo','Where shall we meet?'],['zoe',"Let's meet at the museum."]]},
  {pic:{f:[['leo','happy'],['zoe','happy']],p:'clock10'},lines:[['leo','What time?'],['zoe',"At ten o'clock."],['leo','See you there!']]}]},
 prac:{line:'Where and when? Say it!',h:450,items:[{p:PT('bus stop',9)},{p:PT('train station',11)},{p:PT('museum',2)}],pills:["Let's meet in front of the ___.","At ___ o'clock. See you there!"]},
 game:{name:'Meet-Up',line:'Say where and when, then tap.',ask:'Where shall we meet? What time?',done:'See you there!',w:350,h:460,fs:20,
  rounds:[['alex','bus stop',9,'nine'],['isla','train station',11,'eleven'],['zoe','park',2,'two'],['leo','museum',10,'ten']].map(([c,k,h,n])=>({name:c+k,before:PT(k,h),after:{f:[[c,'excited']],p:PT(k,h)},say:`Let's meet at the ${k} at ${n} o'clock.`,lab:`the ${k}, ${n} o'clock`,reply:"See you there! Don't be late!",rc:c}))},
 talk:{line:'Plan a meet-up! Pick a place.',max:1,strip:["Let's meet at the ___.","At ___ o'clock.","See you there!"],replies:[['leo','What time?'],['zoe','OK! See you there!']],
  items:['museum','bus stop','train station','library','park','movie theater'].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Where shall we meet? What time?',items:['museum','bus stop','train station','meeting place','near','in front of','early','late'],pills:["Let's meet at the ___. At ___ o'clock.","See you there!"],badges:['museum, bus stop, train station','near, in front of, early, late']},
 skills:['Says museum, bus stop, train station, meeting place','Says near, in front of, early, late','Asks "Where shall we meet?" and "What time?"','Suggests a place and time, then "See you there!"'],
 notes:{1:{say:'Ask: "Where shall we meet?" Point to the map.',does:'Names a place.'},
  2:{say:'Say each word. For near and in front of, stand near / in front of something on camera. Early = green tick, late = red.',goal:'museum, bus stop, train station, meeting place, near, in front of, early, late'},
  4:{say:'Point: "Where shall we meet? What time?" ("Let\'s meet at the bus stop. At nine o\'clock.")'},
  5:{say:'The child says the place and the time for the card, then taps. The friend says "See you there!"'},
  6:{say:'The child picks a place and suggests a time. You ask "What time?" and close: "See you there!" Then swap.',tips:['Pretend meet-ups only. Never ask where the child really lives or goes.']}},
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
