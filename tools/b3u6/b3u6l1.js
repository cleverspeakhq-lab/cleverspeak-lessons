// SEARCH: An interactive online English lesson for young children (Book 3): chores make my bed, clean my room, do laundry, walk the dog, set the table, wash the dishes, before school, after school, What do you do before school? I make my bed., a Before or After? game where each card opens only after the child says the sentence, a build-Leo's-day chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 6 Lesson 1 "Before School and After School" (Jaypee's manuscript, 2026-12-19). "after school" is review (Book 2 Unit 7); the child talks about a pretend day, not their own.
const BA=(t,k)=>({comp:[[t,0,0,96],[k,46,46,154]]});
const SP={id:'b3u6l1',title:"Before School and After School",num:1,
 goal:"I make my bed before school.",frames:["What do you do before school?","I ___ before school.","I ___ after school."],
 words:[{k:'make my bed'},{k:'clean my room'},{k:'do laundry'},{k:'walk the dog'},{k:'set the table'},{k:'wash the dishes'}],review:[{k:'before school'},{k:'after school'}],
 s1:{line:"Alex's day! What does he do?",bub:[['isla','What do you do before school?',330,170],['alex','I make my bed.',1250,170]],
  draw:add=>{add(prop('before school',330,250,400)+prop('after school',870,250,400));add(figB('isla',40,420,{bot:780}));add(figB('alex',1360,420,{bot:780}));}},
 dia:{line:'Before school, after school',panels:[
  {pic:{f:[['isla','happy'],['alex','happy']],p:BA('before school','make my bed')},lines:[['isla','What do you do before school?'],['alex','I make my bed.']]},
  {pic:{f:[['isla','happy'],['alex','happy']],p:BA('after school','walk the dog')},lines:[['isla','What do you do after school?'],['alex','I walk the dog.']]}]},
 prac:{line:"You are Zoe. What do you do?",h:450,items:[{p:BA('before school','set the table')},{p:BA('after school','wash the dishes')},{p:BA('before school','clean my room')}],pills:["I ___ before school.","I ___ after school."]},
 game:{name:'Before or After?',line:'Say the sentence, then tap.',ask:'What do you do?',done:"Leo's day is ready!",w:350,h:460,fs:22,
  rounds:[['before school','make my bed'],['after school','do laundry'],['before school','set the table'],['after school','wash the dishes']].map(([t,k])=>({name:k,before:BA(t,k),after:{f:[['leo','excited']],p:k},say:`I ${k} ${t}.`,lab:`I ${k} ${t}.`}))},
 talk:{line:"Plan Leo's day! Pick two chores.",max:2,figs:['leo'],strip:["I ___ before school.","I ___ after school."],replies:[['leo','Great! What about you?']],
  items:['make my bed','clean my room','do laundry','walk the dog','set the table','wash the dishes'].map(k=>({k}))},
 recap:{ask:'Point to a chore. Before school or after school?',items:['make my bed','clean my room','do laundry','walk the dog','set the table','wash the dishes'],pills:["I ___ before school.","I ___ after school."],badges:['6 chores','before school / after school']},
 skills:['Says the six chores','Says "before school" and "after school"','Says "I ___ before school."','Asks "What do you do after school?"'],
 notes:{1:{say:'Ask: "Morning or afternoon? What does Alex do?"',does:'Names a chore or points.'},
  2:{say:'Say each chore with an action (make my bed = pull up a blanket). The child says it and copies the action.',goal:'make my bed, clean my room, do laundry, walk the dog, set the table, wash the dishes'},
  4:{say:'The child is Zoe. Point: "What do you do before school?" ("I set the table before school.")'},
  5:{say:'The child is Leo. The child says the sentence, then taps.'},
  6:{say:'The child taps two chores for Leo (one before, one after school) and says them. Then ask: "What does Leo do after school?"',tips:['Talking about the child\'s own home is optional, never required.']}},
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
