// SEARCH: An interactive online English lesson for young children (Book 3): chores sweep the floor, take out the garbage, water the plants, wash the car, always, sometimes, never, Do you help at home? I sometimes water the plants. No, I never do., a Chore Match game where each card opens only after the child says the sentence, a make-a-helper's-week chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 6 Lesson 2 "How Often Do You Help?" (Jaypee's manuscript, 2026-12-19). Four chores, not six (clean the bathroom and vacuum the carpet left out): three new frequency words are already a lot for one lesson. "usually" is not taught.
const FC=(f,k)=>({comp:[[k,0,0,130],[f,60,70,140]]});
const SP={id:'b3u6l2',title:"How Often Do You Help?",num:2,
 goal:"I sometimes water the plants.",frames:["Do you help at home?","I always ___.","I sometimes ___.","I never ___."],
 words:[{k:'sweep the floor'},{k:'take out the garbage'},{k:'water the plants'},{k:'wash the car'},{k:'always'},{k:'sometimes'},{k:'never'}],
 s1:{line:'Zoe helps at home! What does she do?',bub:[['leo','Do you help at home?',280,170],['zoe','I sometimes water the plants.',1000,170]],
  draw:add=>{add(prop('water the plants',300,250,330)+prop('sweep the floor',640,250,330)+prop('wash the car',980,250,330));add(figB('leo',40,420,{bot:780}));add(figB('zoe',1360,420,{bot:780}));}},
 dia:{line:'always, sometimes, never',panels:[
  {pic:{f:[['leo','happy'],['zoe','happy']],p:FC('sometimes','water the plants')},lines:[['leo','Do you help at home?'],['zoe','I sometimes water the plants.']]},
  {pic:{f:[['leo','happy'],['zoe','happy']],p:FC('never','sweep the floor')},lines:[['leo','Do you sweep the floor?'],['zoe','No, I never do.']]}]},
 prac:{line:'You are Zoe. How often?',h:450,items:[{p:FC('always','take out the garbage')},{p:FC('sometimes','wash the car')},{p:FC('never','sweep the floor')}],pills:["I always ___.","I sometimes ___. / I never ___."]},
 game:{name:'Chore Match',line:'Say the sentence, then tap.',ask:'How often?',done:'Super helper!',w:350,h:460,fs:20,
  rounds:[['always','water the plants'],['sometimes','sweep the floor'],['never','wash the car'],['always','take out the garbage']].map(([f,k])=>({name:k,before:FC(f,k),after:{f:[['zoe','excited']],p:k},say:`I ${f} ${k}.`,lab:`I ${f} ${k}.`}))},
 talk:{line:"Plan a helper's week! Pick a chore.",max:1,strip:["I always ___.","I sometimes ___.","I never ___."],replies:[['zoe','Wow, great helper!'],['leo','Me too!']],
  items:['sweep the floor','take out the garbage','water the plants','wash the car','make my bed','walk the dog'].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Point to a chore. Always, sometimes or never?',items:['always','sometimes','never'],pills:["I always ___. / I sometimes ___. / I never ___."],badges:['always, sometimes, never','4 chores']},
 skills:['Says the four chores','Says always, sometimes, never','Says "I sometimes ___."','Answers "Do you ___?" with "No, I never do."'],
 notes:{1:{say:'Ask: "What does Zoe do at home?"',does:'Names a chore.'},
  2:{say:'Say each chore with an action. For always, sometimes, never, point to the week: all ticks, some ticks, no ticks.',goal:'sweep the floor, take out the garbage, water the plants, wash the car, always, sometimes, never'},
  4:{say:'The child is Zoe. Point to the ticks: "How often?" ("I always take out the garbage.")'},
  5:{say:'The child says the sentence for the card, then taps.'},
  6:{say:'The child picks a chore for a pretend helper and says how often. "Usually" is fine if they know it.',tips:['Never ask what the child really does at home.']}},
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
