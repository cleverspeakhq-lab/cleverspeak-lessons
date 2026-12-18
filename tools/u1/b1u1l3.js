// SEARCH: An interactive online English lesson for young children: classroom objects (pen, pencil, eraser, ruler), What is it? It's a pen., a classroom picture, a What's in the bag? guessing game with clues, a show-me-your-classroom challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u1l3',title:"What's in My Classroom?",num:3};
const OBJ=['pen','pencil','eraser','ruler'];
const OBJ_ALL=['pen','pencil','eraser','ruler','notebook','desk','chair'];
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},
  lookclass:{t:"Hello! I'm {c}. Come and look at my classroom.",f:'happy'},cansee:{t:'What can you see?',q:1},
  whichwrite:{t:'Which one do you use to write?',q:1},usefor:{t:'What do you use it for?',q:1},
  what:{t:'What is it?',q:1},askme:{t:'I have something. Ask me!',q:1,f:'excited'},
  bag:{t:"There's something in my bag.",f:'excited'},write:{t:'You can write with it.'},letsee:{t:"Let's see."},
  gotit:{t:'You got it!',f:'excited'},howknow:{t:'How did you know?',q:1,f:'surprised'},
  findnear:{t:'Can you find a pencil near you?',q:1},whatdo:{t:'What can you do with it?',q:1},
  nowask:{t:'Now choose something and ask me: What is it?',q:1},
  whatfind:{t:'What did you find today?',q:1},
  great:{t:'Great!',f:'happy'},cool:{t:'Cool!',f:'excited'},wow:{t:'Wow!',f:'surprised'},
  lookwhat:{t:'Look what you can do!',f:'excited'},cool:{t:'Cool!',f:'excited'},wow:{t:'Wow!',f:'surprised'},
  bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},
};
OBJ_ALL.forEach(k=>{LINES['its_'+k]={t:`It's ${AN(k)}.`,r:1,f:'happy'};LINES['w_'+k]={t:W(k),who:'narr'};});
const LINE_ORDER=['hello','lookclass','cansee','what',...OBJ_ALL.map(k=>'its_'+k),'whichwrite','usefor','askme','bag','write','letsee','gotit','howknow','findnear','whatdo','nowask','whatfind','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['alex'],2:['isla'],3:['zoe'],4:['leo'],5:['isla'],6:['zoe'],7:['alex'],8:['isla','alex','leo','zoe']};
const CLUES={pencil:['You can write with it.','It has a pink end.'],pen:['You can write with it.',"It's blue."],eraser:["It's small and pink.",'It fixes mistakes.'],ruler:["It's long.",'You can draw a straight line with it.']};
const PAIR={pen:'pencil',pencil:'pen',eraser:'ruler',ruler:'eraser',notebook:'desk',desk:'chair',chair:'desk'};
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,shown:[],label:[],pair:null,obj:null,reveal:false,choice:null,mode:'me',mystery:null,hint:false,peek:false,stars:0,found:null,boxOn:false,mysteryOpen:false,onscreen:false});
const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Hello again',min:2,slots:1,say:'"Hi, [name]! How are you today?" After Alex: "What can you see?"',does:'Greets Alex, answers, names or points to something.',
  br:[['Names an object','"You can see a pencil! Let\'s look at some classroom things." Light it up below.'],['Says only hello','"Hello! It\'s good to see you. Come and look."'],['Unsure','Light up one object and name it naturally.']],
  tips:['A quick bridge from Lessons 1 and 2. No drilling.','Light up only what the student named or pointed to.']},
 {n:2,title:'Classroom things',min:4,slots:1,say:'"Look! A pen. Can you find the pencil?" "Here is an eraser. And this is a ruler." Then: "Which one do you use to write?"',does:'Points or picks, then says the word.',
  br:[['Correct','"Yes, a pencil. What do you use it for?"'],['Confused','Show two: "Is this a pen or a ruler?" Then model the word.'],['Says a related word','Acknowledge it ("Yes, we draw with it!") and connect it to the object.']],
  tips:['Show one object at a time, or a small group.','Show the word only after the student says it (or after you model it).','A real pen or pencil from your desk works even better than the picture.']},
 {n:3,title:'What is it?',min:4,slots:1,say:'Zoe asks. You answer: "It\'s a pen." Repeat with pencil, eraser, ruler. Then to the student: "What is it?"',does:'Names the object. Word first, then "It\'s a…" if ready.',
  br:[['Says "pencil"','"Yes, it\'s a pencil!" Invite the full phrase once, don\'t insist.'],['Says "It\'s pen"','Respond naturally: "It\'s a pen. Good!"'],['Unsure','A clue or two choices, then let them try.']],
  tips:['The object stays on screen. The words appear only when you press "Show the words".','"a" is part of the phrase, not a grammar point.']},
 {n:4,title:'Ask me!',min:4,slots:1,say:'"I have something. Ask me!" They ask, you reveal: "It\'s an eraser." Then switch: Leo holds something.',does:'Asks "What is it?" at least once, then answers Leo.',
  br:[['Asks by themselves','Answer clearly. "What color is it?" only if it fits.'],['Needs help','Say "What…" and let them finish.'],['Only names the object','"Yes, that\'s a ruler. You can ask me, \'What is it?\'"']],
  tips:['Pick your hidden object first. Only you can see it.','Wait for the question before you reveal.']},
 {n:5,title:"Game: What's in the bag?",min:4,slots:1,say:'"There\'s something in my bag. You can write with it. What is it?"',does:'Listens, guesses, can ask for a clue.',
  br:[['Correct','"You got it! How did you know?"'],['A fair other guess','"You could write with a pen too. Let\'s look."'],['No answer','Show two choices, then reveal after they try.'],['Asks for a clue','Give one useful clue, not the answer.']],
  tips:['You choose the hidden object. You decide when to reveal.','Reward asking, guessing and explaining. No tapping or picking.']},
 {n:6,title:'Challenge: Show me your classroom',min:4,slots:1,say:'"Can you find a pencil near you?" "What is it?" Then: "Now choose something and ask me: What is it?"',does:'Finds a real object, names it, asks about another.',
  br:[['Finds a pencil','"You found a pencil! What can you do with it?"'],['Finds something else','Accept it and name it if useful, then back to "What is it?"'],['Nothing nearby','Turn on the on-screen objects.'],['Doesn\'t ask','Gesture towards your mystery box.']],
  tips:['Real objects beyond the four words are welcome. Don\'t add new target words.','Use the pen\'s text tool to write a word they found, if it helps.']},
 {n:7,title:'What did you find?',min:3,slots:1,say:'"What did you find today?" "What is it?" Then Alex: "It\'s a ruler. Goodbye!"',does:'Names one object, tries one full question or answer.',
  br:[['Does it alone','"You asked and answered in English. Great work!"'],['Needs help','Model once, invite one last try.'],['Remembers one word','Celebrate it. Note what to recycle next time.']],
  tips:['Record words and question use separately below.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment below if you didn\'t on the last slide.','Record what the student said without you saying it first.']},
];
const SKILLS=['Recognizes pen, pencil, eraser, ruler','Names an object: "pencil"','Answers "What is it?" with "It\'s a ___."','Asks "What is it?"','Finds and names a real object'];
const WORD_LIST=OBJ.concat(['What is it?',"It's a ___."]);
const GUIDE=GUIDE_U1;
const RECAP=[{k:'pencil',t:'Named things'},{k:'ask',t:'Asked "What is it?"'},{k:'check',t:'Said "It\'s a ___."'}];
const RECAP_STEPS=(c,N)=>[
  {l:`${N}: "What did you find today?"`,q:1,f:()=>sayL(c,'whatfind')},
  {l:'Light up + show the word they said',btns:OBJ.map(k=>({t:W(k),on:S.label.includes(k),f:()=>set({hl:k,label:tog(S.label,k)})}))},
  {l:`${N}: "What is it?"`,q:1,f:()=>sayL(c,'what')},
  {l:`${N}: "It's a ruler."`,f:()=>{set({hl:'ruler',label:S.label.includes('ruler')?S.label:S.label.concat(['ruler'])});sayL(c,'its_ruler');}}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);};
const fx=c=>(S.last[c]&&LINES[S.last[c]].f)||'happy';
const WALLC='#F3F7EC';
const ocard=(k,x,y,w,h,o)=>bbCard(k,x,y,w,h,Object.assign({t:''},o||{}));
// A closed mystery box with a big question mark.
const qbox=(x,y,w,h,o)=>{o=o||{};return `<div class="bbc" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#FFE8B0"${o.act?` data-act="${o.act}"`:''}${o.id?` id="${o.id}"`:''}><div class="pic" style="font:700 ${Math.round(h*.55)}px Fredoka,system-ui,sans-serif;color:#EF8A68">?</div></div>`;};
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALLC);const c=cast[0];
  add(bbFig(face(c,fx(c)),40,860,560));
  add(litC(c,40,160,{fs:36}));
  RECAP.forEach((b,i)=>{const on=S.badges.includes(i);add(tcard(b.t,620+i*320,160,300,100,{fs:30,on,ok:on}));});
  OBJ.forEach((k,i)=>add(bbCard(k,560+i*250,300,230,300,{t:S.label.includes(k)?W(k):'',on:S.hl===k,act:'o:'+k})));
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALLC);const c=cast[0];
  add(bbFig(face(c,fx(c)),40,860,580));
  const big=t=>add(bbSent(t));
  if(n===1){
    add(litC(c,40,160,{fs:34}));
    OBJ_ALL.forEach((k,i)=>add(bbCard(k,520+(i%4)*265,280+Math.floor(i/4)*230,240,215,{t:S.hl===k?W(k):'',on:S.hl===k,act:'o:'+k})));
  }else if(n===2){
    add(litC(c,40,160,{fs:34}));
    const list=S.pair||S.shown;
    list.forEach((k,i)=>{const N2=list.length,w=N2>2?250:360;add(bbCard(k,560+i*(w+30)+(N2>2?0:120),220,w,N2>2?300:360,{t:S.label.includes(k)?W(k):'',on:S.hl===k,act:'o:'+k}));});
    if(!list.length)add(qbox(760,220,320,320));
  }else if(n===3){
    add(litC(c,40,160,{fs:40}));
    if(S.obj&&!S.choice)add(bbCard(S.obj,620,170,440,440,{t:''}));
    if(S.choice)S.choice.forEach((k,i)=>add(bbCard(k,560+i*400,190,360,380,{t:W(k),act:'ch:'+k,on:S.hl===k})));
    if(S.reveal&&S.obj)big(`It's ${AN(S.obj)}.`);
  }else if(n===4){
    add(litC(c,40,160,{fs:40}));
    if(S.mode==='me'){
      if(S.reveal&&S.mystery)add(bbCard(S.mystery,640,170,420,420,{t:'',ok:true}));else add(qbox(640,170,420,420));
      if(S.reveal&&S.mystery)big(`It's ${AN(S.mystery)}.`);else if(S.hint)big('What…?');
    }else if(S.obj){
      add(bbCard(S.obj,640,170,420,420,{t:''}));
      if(S.reveal)big(`It's ${AN(S.obj)}.`);
    }
  }else if(n===5){
    add(litC(c,40,160,{fs:36}));
    const m=S.mystery;
    add(`<div style="position:absolute;left:640px;top:200px;width:440px;height:440px;z-index:4">${CSObj.svg('bag')}</div>`);
    if(m&&S.peek&&!S.reveal)add(`<div style="position:absolute;left:760px;top:150px;width:200px;height:200px;z-index:3;transform:rotate(-20deg)">${CSObj.svg(m)}</div>`);
    if(m&&S.reveal)add(bbCard(m,1120,190,360,380,{t:W(m),ok:true}));
    if(S.choice&&!S.reveal)S.choice.forEach((k,i)=>add(bbCard(k,1120+i*220,200,200,240,{t:W(k)})));
    add(bbStars(S.stars,6,1110,640));
    if(m&&S.reveal)big(`It's ${AN(m)}.`);
  }else if(n===6){
    add(litC(c,40,160,{fs:30}));
    if(S.found)add(bbCard(S.found,560,260,380,380,{t:S.reveal?W(S.found):''}));
    if(S.boxOn){if(S.mysteryOpen&&S.mystery)add(bbCard(S.mystery,1060,260,380,380,{t:W(S.mystery),ok:true}));else add(qbox(1060,260,380,380));}
    if(S.onscreen&&!S.found&&!S.boxOn)OBJ.forEach((k,i)=>add(bbCard(k,520+i*265,280,245,300,{t:'',on:S.hl===k,act:'o:'+k})));
    if(S.found&&S.reveal)big(`It's ${AN(S.found)}.`);
  }
}
function bbQ(){return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(t==='o')set({hl:S.hl===k?null:k});
  if(n===3&&t==='ch')set({hl:k});
}
function onDone(m){}
function stepsFor0(n,c,N){
  const objBtns=(list,isOn,f)=>list.map(k=>({t:W(k),on:isOn(k),f:()=>f(k)}));
  if(n===1)return[
    {l:`${N}: "Hello! I'm ${N}. Come and look at my classroom."`,f:()=>{wave(c);sayL(c,'lookclass');}},
    {l:`${N}: "What can you see?"`,q:1,f:()=>sayL(c,'cansee')},
    {l:'Light up what they named or pointed to (shows the word)',btns:objBtns(OBJ_ALL,k=>S.hl===k,k=>{set({hl:S.hl===k?null:k});word('w_'+k);})}];
  if(n===2)return[
    {l:'Show an object (one at a time is best)',btns:[...objBtns(OBJ,k=>!S.pair&&S.shown.includes(k),k=>set({pair:null,shown:tog(S.shown,k)})),{t:'All four',on:!S.pair&&S.shown.length===4,f:()=>set({pair:null,shown:OBJ.slice()})}]},
    {l:'Light up and play the word',btns:objBtns(OBJ,k=>S.hl===k,k=>{set({hl:k});word('w_'+k);})},
    {l:'Show the word (after they say it)',btns:objBtns(OBJ,k=>S.label.includes(k),k=>set({label:tog(S.label,k)}))},
    {l:'If confused: show just two',btns:[['pen','ruler'],['pen','pencil'],['eraser','ruler']].map(p=>({t:`${W(p[0])} or ${W(p[1])}?`,on:!!S.pair&&S.pair.join()===p.join(),f:()=>set({pair:S.pair&&S.pair.join()===p.join()?null:p})}))},
    {l:`${N}: "Which one do you use to write?"`,q:1,f:()=>sayL(c,'whichwrite')},
    {l:`${N}: "What do you use it for?"`,q:1,f:()=>sayL(c,'usefor')}];
  if(n===3)return[
    {l:'Choose the object (no words on screen)',btns:objBtns(OBJ,k=>S.obj===k,k=>set({obj:k,reveal:false,choice:null}))},
    {l:`${N}: "What is it?"`,q:1,f:()=>{if(!S.obj)set({obj:'pen'});sayL(c,'what');}},
    {l:'They said it ✓ show "It\'s a …"',f:()=>{set({reveal:true,choice:null});fire({t:'celebrate'});}},
    {l:`${N} answers (to model it)`,f:()=>{const k=S.obj||'pen';set({obj:k,reveal:true,choice:null});sayL(c,'its_'+k);}},
    {l:'Not yet: show two choices',f:()=>{const k=S.obj||'pen';set({obj:k,choice:S.choice?null:shuffle2(k,PAIR[k])});}}];
  if(n===4)return[
    {l:'Your hidden object (only you see this)',btns:objBtns(OBJ,k=>S.mode==='me'&&S.mystery===k,k=>set({mode:'me',mystery:k,reveal:false}))},
    {l:`${N}: "I have something. Ask me!"`,f:()=>sayL(c,'askme')},
    {l:S.mystery?`They asked ✓ reveal "It's ${AN(S.mystery)}."`:'They asked ✓ reveal (pick the object first)',f:()=>{if(S.mystery){set({mode:'me',reveal:true,hint:false});fire({t:'celebrate'});}}},
    {l:'Not yet: show "What…?"',f:()=>set({hint:!S.hint})},
    {l:`Switch: ${N} holds something`,btns:objBtns(OBJ,k=>S.mode==='char'&&S.obj===k,k=>set({mode:'char',obj:k,reveal:false,hint:false}))},
    {l:`${N}: "What is it?"`,q:1,f:()=>{if(S.mode!=='char')set({mode:'char',obj:S.obj||'ruler',reveal:false,hint:false});sayL(c,'what');}},
    {l:'Show the words (after they answer)',f:()=>{if(S.mode==='char')set({reveal:!S.reveal});},on:S.mode==='char'&&S.reveal}];
  if(n===5){const m=S.mystery;return[
    {l:'Hide an object in the bag (only you see this)',btns:objBtns(OBJ,k=>m===k,k=>set({mystery:k,reveal:false,peek:false,choice:null}))},
    {l:`${N}: "There's something in my bag."`,f:()=>sayL(c,'bag')},
    {l:`${N}: "You can write with it."`,f:()=>sayL(c,'write')},
    {l:`${N}: "What is it?"`,q:1,f:()=>sayL(c,'what')},
    {l:'More clues you can say',note:m?CLUES[m].map(x=>'"'+x+'"').join('  ·  '):'Pick the object first.'},
    {l:'Picture clue: let it peek out',f:()=>set({peek:!S.peek}),on:S.peek},
    {l:'Guessed it ✓ Reveal + star',f:()=>{if(!m)return;set({reveal:true,choice:null,peek:false,stars:Math.min(6,S.stars+1)});fire({t:'celebrate'});}},
    {l:'Not yet: show two pictures to choose from',f:()=>set({choice:S.choice||!m?null:shuffle2(m,PAIR[m])})},
    {l:`${N} reacts`,row:['letsee','gotit','howknow']},
    {l:'Next round (new object)',f:()=>set({mystery:pick(OBJ.filter(x=>x!==m)),reveal:false,peek:false,choice:null})}];}
  if(n===6)return[
    {l:`${N}: "Can you find a pencil near you?"`,q:1,f:()=>sayL(c,'findnear')},
    {l:'They showed one: put its picture up',btns:[...objBtns(['pencil','pen','eraser','ruler','notebook'],k=>S.found===k,k=>set({found:S.found===k?null:k,reveal:false})),{t:'Something else (use the pen)',f:()=>{set({found:null});send({k:'pen',cmd:'on'});}}]},
    {l:`${N}: "What is it?"`,q:1,f:()=>sayL(c,'what')},
    {l:'They said it ✓ show the word',f:()=>{set({reveal:true});fire({t:'celebrate'});}},
    {l:`${N}: "What can you do with it?"`,q:1,f:()=>sayL(c,'whatdo')},
    {l:`${N}: "Now choose something and ask me: What is it?"`,q:1,f:()=>sayL(c,'nowask')},
    {l:'Your mystery object',btns:[...objBtns(OBJ,k=>S.boxOn&&S.mystery===k,k=>set({boxOn:true,mystery:k,mysteryOpen:false})),{t:'Hide the box',f:()=>set({boxOn:false})}]},
    {l:'Open the box (after they ask)',f:()=>{if(S.boxOn&&S.mystery)set({mysteryOpen:!S.mysteryOpen});},on:!!S.mysteryOpen},
    {l:'Nothing nearby? Show the objects on screen',f:()=>set({onscreen:!S.onscreen,found:null,boxOn:false}),on:S.onscreen}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Look at the classroom! What can you see?'],2:['listen','Listen, point and say.'],3:['listen',"What is it? Say \"It's a…\""],4:['talk','Ask "What is it?" Then answer!'],5:['play',"What's in the bag? Listen and guess!"],6:['talk','Show me your classroom!'],7:['review','What did you find today?']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
