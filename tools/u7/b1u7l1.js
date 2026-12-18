// SEARCH: An interactive online English lesson for young children: body parts (arm, hand, finger, leg, foot, toe), What's this? This is my arm. What are these? These are my hands., a Science Day body poster, a Body Part Simon Says game where the child names the part before it moves, a challenge where the child gives three movement instructions, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u7l1',title:"My Body Can Move",num:1};
const WORDS1=['arm','hand','finger','leg','foot','toe'];
const ALLW=WORDS1.concat(WORDS1.map(w=>PLURAL[w]));
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  whatsthis:{t:"What's this?",q:1},whatsthese:{t:'What are these?',q:1},look:{t:'Look!',f:'excited'},sciday:{t:"It's Science Day!",f:'excited'},ok:{t:'OK!',f:'happy'},lookme:{t:'Look at me!',f:'excited'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_guess:{t:'What do you think it is?',q:1,who:'narr'},n_whatsthis:{t:"What's this?",q:1,who:'narr'},n_whatsthese:{t:'What are these?',q:1,who:'narr'},
  n_first:{t:'Say it first!',who:'narr'},n_freeze:{t:"Simon didn't say! Freeze!",who:'narr'},n_tell:{t:'Tell me how to move!',q:1,who:'narr'},n_which:{t:'Which one?',q:1,who:'narr'},
};
ALLW.forEach(w=>{
  LINES['is_'+w]={t:thisIs(w),r:1,f:'happy'};LINES['my_'+w]={t:`My ${w}! Look!`,f:'excited'};
  LINES['w_'+w]={t:w,who:'narr'};LINES['m_is_'+w]={t:thisIs(w),who:'narr'};
  LINES['ss_'+w]={t:`Simon says: ${VERB[w]} your ${w}!`,f:'excited'};LINES['tr_'+w]={t:`${CAPW(VERB[w])} your ${w}!`,f:'excited'};
  LINES['mv_'+w]={t:`${CAPW(VERB[w])} your ${w}!`,who:'narr'};
});
WORDS1.forEach(w=>{LINES['find_'+w]={t:`Find the ${w}.`,q:1,who:'narr'};});
const LINE_ORDER=['hello','sciday','whatsthis','whatsthese','is_arm','is_hands','look','lookme','ok','wow','cool','great','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['leo'],2:['zoe'],3:['alex','isla'],4:['leo'],5:['zoe'],6:['alex'],7:['isla'],8:['isla','alex','leo','zoe']};
const NOTES=['arm','hand','leg','foot'];
const GAMEW=['hands','arm','fingers','legs','foot','toes','arms','hand','feet','finger','leg','toe'];
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,notes:{},quiz:0,clue:null,res:null,rv:0,
  mw:'arm',mfr:0,gw:'hand',gfr:0,pickw:null,
  sw:pick(GAMEW),sst:0,stars:0,sdone:[],
  ch:[],chfr:1,mvw:null,mvk:0,rw:'hands',rfr:0});
const mvOn=()=>S.mvw&&fresh('mv'+S.mvk)?{mv:S.mvw,mvk:S.mvk}:{};
const moveIt=w=>set({mvw:w,mvk:S.mvk+1});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Science Day!',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'"It\'s Science Day! What can you see?" A body poster has notes on it. The child guesses what is under a note, then taps it to see.',does:'Guesses, points to their own body, names a part.',goal:'Curious about the body poster.',
  br:[['Names a part','"Yes! A hand!" Open that note.'],['Points to their own arm','"Yes! Arm!" Open it.'],['Says it in their language','"Yes! In English: leg!"'],['No answer','"Look! What is it?" Open one together.']],
  tips:['Don\'t teach yet. Just guess and look.']},
 {n:2,title:'Body words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Play each word and move that part (wave your arm, wiggle a finger, tap your foot). Then mix it up: "Find the toe." The words hide, so the child must listen. They find it and say the word.',does:'Listens, moves the part, finds and names it.',goal:'Recognizes and says the six body words.',
  br:[['Finds it and says it','"Yes! Toe!" Next clue.'],['Finds it, says nothing','"What\'s this?" Wait for the word.'],['Finds the wrong one','"That\'s a foot. Find the toe."'],['Moves only','Great! "And the word?" Wait.']],
  tips:['Moving helps the word stick. Seated is fine.']},
 {n:3,title:"What's this?",stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Alex and Isla look at the poster: "What\'s this?" "This is my arm." Then two of something: "What are these?" "These are my hands." Another answer: "My fingers! Look!"',does:'Listens, then answers "This is my ___."',goal:'Hears "What\'s this?" / "What are these?" and the answers.',
  br:[['Says "Arm."','"This is my arm!" Point to your arm.'],['Says the full sentence','Celebrate. Next part.'],['Says "This is my hands."','"These are my hands." Recast once.'],['No answer','Play the model again, then the frame.']],
  tips:['One = "This is my…". Two or more = "These are my…".','Point to your own body as you say it.']},
 {n:4,title:'Your turn',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'A part lights up. Leo asks "What\'s this?" or "What are these?" The child points to their own body and answers. Then the child picks a part and says it. Then swap: the child asks you.',does:'Answers, then chooses a part, then asks.',goal:'Says "This is my ___." / "These are my ___." by choice.',
  br:[['Says "Foot!"','"Yes! This is my foot!" Expand it.'],['Points only','"What\'s this?" Give the first sound: "f…"'],['Asks "What\'s this?"','Answer at once. Praise the question.'],['No answer','Give two choices: "A hand or a foot?"']],
  tips:['Accept a word. Model the sentence, then move on.']},
 {n:5,title:'Simon Says',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'A part lights up with a "?". The child must name it first: "These are my hands!" Then Simon (Zoe) says "Simon says: shake your hands!" and everyone moves. Trick round: no "Simon says" = freeze!',does:'Names the part, then moves it.',goal:'Names the part before the action.',
  rules:'Rule: name the part first. Tapping does nothing.',
  br:[['Names it','Star! Then Simon says the move.'],['Says the wrong part','"Hmm, look again!" Point to yours.'],['Taps, says nothing','The poster shakes. "What are these?" Wait.'],['Moves on a trick','Laugh together. "Simon didn\'t say!"']],
  tips:['Keep moves seated and safe.','6 stars finishes the game.']},
 {n:6,title:'You are Simon!',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'"Tell me how to move!" The child gives you three instructions: "Wave your arms!" You do each one on camera. Ask about one: "What are these?"',does:'Gives three movement instructions.',goal:'Uses body words to tell someone what to do.',
  br:[['Says "Wiggle your toes!"','Do it! "Like this?"'],['Says "Toes!"','"Toes! Wiggle your toes?" Do it.'],['Says "Simon says…"','Great! Play along.'],['Silence','Show the frame "Move your ___!" and two cards.']],
  tips:['Any verb is fine. React to the meaning, do the move.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'Point to a part: "What are these?" The child answers on their own. Then they ask you. Praise naming and asking.',does:'Names a part, then asks a question.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the talking. A wrong part is still English.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes the six body words','Answers "This is my ___."','Answers "These are my ___."','Asks "What\'s this?" / "What are these?"','Gives movement instructions with body words'];
const WORD_LIST=WORDS1.concat(["What's this?",'What are these?','This is my ___.','These are my ___.']);
const GUIDE=GUIDE_U7;
const RECAP=[{k:'hands',t:'Named body parts'},{k:'ask',t:'Asked "What\'s this?"'},{k:'move',t:'Gave move instructions'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Body part (lights up)',btns:ALLW.map(w=>({t:w,on:S.rw===w,f:()=>set({rw:w,rfr:0})}))},
  {l:`${N}: "${whatQ(S.rw)}"`,q:1,f:()=>{set({rfr:1});sayL(c,isPl(S.rw)?'whatsthese':'whatsthis');}},
  {l:`They answered ✓ show "${thisIs(S.rw)}"`,f:()=>{set({rfr:2});moveIt(S.rw);}},
  {l:'Child asks you: show the question',f:()=>set({rfr:1})}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);};
const WALL='#EEF4FF';
// A picture card in the basic style. o: hl, ok, nolab (word hidden), nol (no word line), act, id, fs.
const wC=(svg,label,x,y,w,h,o)=>{o=o||{};return bbCard('',x,y,w,h,{html:svg,t:o.nol?'':label,on:o.hl,ok:o.ok,hid:o.nolab,act:o.act,id:o.id,fs:o.fs});};
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL);
  add(bbFig(face(cast[0],'excited'),30,860,520));
  if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
  add(poster(520,160,330,560,Object.assign({hl:[S.rw]},mvOn())));
  if(S.rfr===1)add(bbPill(whatQ(S.rw),300,46,900));
  if(S.rfr===2)add(bbPill(thisIs(S.rw),420,46,900));
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALL);
  if(n===1){
    const X=560,Y=140,PW=400,PH=700;
    add(poster(X,Y,PW,PH,Object.assign({hl:S.hl?[S.hl]:[]},mvOn())));
    NOTES.forEach(w=>{const [px,py]=ppt(X,Y,PW,PH,...PPOS[w]);add(`<div class="note7${S.notes[w]?' open':''}" style="left:${px-60}px;top:${py-55}px;width:120px;height:110px" data-act="note:${w}">?</div>`);});
    add(bbFig(face(cast[0],'happy'),1250,860,540));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],180));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),30,860,520));
    if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
    WORDS1.forEach((w,i)=>add(wC(partSvg(w),w,420+(i%3)*390,150+Math.floor(i/3)*285,360,260,{hl:S.hl===w,ok:S.res===w,id:'c_'+w,act:'c:'+w,nolab:S.quiz&&!(S.res===w&&S.rv)})));
  }else if(n===3){
    const [a,b]=cast;
    add(bbFig(face(a,'happy'),40,860,520)+bbFig(face(b,'happy'),1250,860,520));
    if(S.last[a])add(bbLit(S.last[a],40,160,{tx:80}));
    if(S.last[b])add(bbLitR(S.last[b],160));
    add(poster(600,150,400,520,Object.assign({hl:[S.mw]},mvOn())));
    if(S.mfr===1)add(bbSent(whatQ(S.mw)));
    if(S.mfr===2)add(bbSent(thisIs(S.mw)));
    if(S.mfr===3)add(bbSent(isPl(S.mw)?`These are my ${GAP}.`:`This is my ${GAP}.`));
  }else if(n===4){
    add(bbFig(face(cast[0],'happy'),1290,860,520));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],160,{fs:36}));
    add(poster(380,150,340,560,Object.assign({hl:[S.pickw||S.gw]},mvOn())));
    WORDS1.forEach((w,i)=>add(wC(partSvg(w),w,770+(i%2)*200,150+Math.floor(i/2)*190,175,175,{hl:S.pickw===w,act:'p:'+w,nol:1})));
    const w=S.pickw||S.gw;
    if(S.gfr===1)add(bbSent(whatQ(w)));
    if(S.gfr===2)add(bbSent(thisIs(w)));
    if(S.gfr===3)add(bbSent(isPl(w)?`These are my ${GAP}.`:`This is my ${GAP}.`));
  }else if(n===5){
    const X=560,Y=150,PW=400,PH=600;
    add(poster(X,Y,PW,PH,Object.assign({hl:[S.sw],id:'sposter',attr:'data-act="poster"'},mvOn())));
    if(S.sst===0){const [px,py]=ppt(X,Y,PW,PH,...PPOS[S.sw]);add(`<div class="bigq" style="left:${Math.min(px+30,X+PW-40)}px;top:${Math.max(130,py-120)}px">?</div>`);}
    add(bbStars(S.stars,6,40,150));
    add(bbFig(face(cast[0],S.sst===2?'excited':'happy'),1250,860,540));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],180,{fs:34}));
  }else if(n===6){
    [0,1,2].forEach(i=>{const w=S.ch[i];add(`<div class="slot7${w?' on':''}" style="left:${60+i*320}px;top:150px;width:290px;height:300px">${w?'':i+1}</div>`);
      if(w)add(wC(partSvg(w,{nohl:1}),`${CAPW(VERB[w])} your ${w}!`,65+i*320,155,280,290,{fs:26,ok:1,act:'rm:'+i}));});
    add(poster(1030,150,230,440,Object.assign({hl:S.mvw?[S.mvw]:[]},mvOn())));
    WORDS1.forEach((w,i)=>add(wC(partSvg(w),w,60+i*160,500,145,145,{nol:1,act:'add:'+w})));
    if(S.chfr)add(bbSent(`Move your ${GAP}!`));
    add(bbFig(face(cast[0],'happy'),1320,860,400));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],360,{fs:36,right:1570}));
  }
}
function bbQ(){const n=SLIDES[S.slide].n;
  if(n===2&&S.clue)return{t:`Find the ${S.clue}.`,k:'ask'};
  if(n===5&&S.sst===0)return{t:whatQ(S.sw),k:'ask'};
  if(n===5&&S.sst>=1)return{t:thisIs(S.sw),k:'praise'};
  return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='note'){const b=Object.assign({},S.notes);b[k]=true;set({notes:b,hl:k});word('w_'+k);moveIt(k);}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else if(!S.quiz){set({hl:k});word('w_'+k);}}
  if(n===4&&t==='p')set({pickw:k,gfr:3});
  if(n===5&&t==='poster'&&S.sst===0)fire({t:'shake',sel:'#sposter'}); // tapping alone never moves it
  if(n===6&&t==='rm')set({ch:S.ch.filter((x,i)=>i!==+k)});
  if(n===7&&t==='rk')set({rw:k,rfr:0});
}
function onDone(m){}
function addCh(w){if(S.ch.length>=3)return;set({ch:S.ch.concat([w])});moveIt(w);}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:`${N}: "It's Science Day!"`,f:()=>sayL(c,'sciday')},
    {l:'"What can you see?"',q:1,f:()=>word('n_see'),m:'Accept guesses, pointing, any word'},
    {l:'"What do you think it is?"',q:1,f:()=>word('n_guess')},
    {l:'Open a note (or the child taps one) and play the word',btns:NOTES.map(w=>({t:w,on:!!S.notes[w],f:()=>{const b=Object.assign({},S.notes);b[w]=!b[w];set({notes:b,hl:b[w]?w:null});if(b[w]){word('w_'+w);moveIt(w);}}}))},
    {l:`${N}: "Wow!"`,f:()=>sayL(c,'wow')},
    {l:'Cover them all again',f:()=>set({notes:{},hl:null})}];
  if(n===2)return[
    {l:'Play a word (lights it up). Move that part!',btns:WORDS1.map(w=>({t:'▶ '+w,on:S.hl===w,f:()=>{set({hl:w,clue:null,quiz:0});word('w_'+w);}}))},
    {l:'Mix it up: "Find the …" (words hide)',btns:[{t:'Random',hot:1,f:()=>{const w=pick(WORDS1.filter(x=>x!==S.res));set({clue:w,res:null,hl:null,quiz:1,rv:0});word('find_'+w);}}].concat(WORDS1.map(w=>({t:w,on:S.clue===w,q:1,f:()=>{set({clue:w,res:null,hl:null,quiz:1,rv:0});word('find_'+w);}})))},
    {l:S.clue?`Waiting: the clue is "${S.clue}"`:S.res?`Found: ${S.res} ✓ Now they say it`:'Give a clue',note:S.res?'"What\'s this?" Wait for the word.':'Wrong taps shake. Replay the clue if needed.'},
    {l:'"What\'s this?"',q:1,f:()=>word('n_whatsthis')},
    {l:'They said it ✓ show the word',f:()=>{if(S.res){set({rv:1});word('w_'+S.res);}}},
    {l:'Not yet: play the word, they try again',f:()=>{if(S.res)word('w_'+S.res);}},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3){const [a,b]=cast,w=S.mw,q=isPl(w)?'whatsthese':'whatsthis';return[
    {l:'Body part',btns:ALLW.map(x=>({t:x,on:S.mw===x,f:()=>set({mw:x,mfr:0})}))},
    {l:`▶ Play the talk: ${nm(a)} asks, ${nm(b)} answers`,q:1,f:()=>{set({mfr:1});(async()=>{const t=++seqTok;sayL(a,q);await waitDone(a,q);if(t!==seqTok)return;await wait(300);set({mfr:2});moveIt(w);sayL(b,'is_'+w);await waitDone(b,'is_'+w);if(t!==seqTok)return;await wait(250);sayL(a,'cool');})();}},
    {l:`Another answer: ${nm(b)} "My ${w}! Look!"`,f:()=>{set({mfr:0});moveIt(w);sayL(b,'my_'+w);}},
    {l:'One line at a time',btns:[{t:`${nm(a)}: ${whatQ(w)}`,f:()=>{set({mfr:1});sayL(a,q);}},{t:`${nm(b)}: ${thisIs(w)}`,f:()=>{set({mfr:2});moveIt(w);sayL(b,'is_'+w);}},{t:`${nm(a)}: Cool!`,f:()=>sayL(a,'cool')}]},
    {l:`Child's turn: ${nm(a)} asks, frame "${isPl(w)?'These are':'This is'} my ___."`,q:1,f:()=>{set({mfr:3});sayL(a,q);}},
    {l:'They said it ✓ show the full sentence',f:()=>{set({mfr:2});moveIt(w);}},
    {l:'Not yet: model once, they try again',f:()=>{set({mfr:3});word('m_is_'+w);}}];}
  if(n===4){const w=S.pickw||S.gw,q=isPl(w)?'whatsthese':'whatsthis';return[
    {l:'Part that lights up',btns:[{t:'Random',hot:1,f:()=>set({gw:pick(ALLW.filter(x=>x!==S.gw)),gfr:0,pickw:null})}].concat(ALLW.map(x=>({t:x,on:S.gw===x&&!S.pickw,f:()=>set({gw:x,gfr:0,pickw:null})})))},
    {l:`${N}: "${whatQ(w)}"`,q:1,f:()=>{set({gfr:1});sayL(c,q);}},
    {l:`They answered ✓ show "${thisIs(w)}"`,f:()=>{set({gfr:2});moveIt(w);}},
    {l:'Not yet: model once, they try again',f:()=>{set({gfr:1});word('m_is_'+w);}},
    {l:'Child chooses: "Which one?" (they tap a card or point)',f:()=>{set({gfr:3});word('n_which');}},
    {l:'They said a part ✓ (one or two?)',btns:WORDS1.map(x=>({t:x,on:S.pickw===x,f:()=>{set({pickw:x,gfr:2});moveIt(x);}})).concat(WORDS1.map(x=>({t:PLURAL[x],on:S.pickw===PLURAL[x],f:()=>{set({pickw:PLURAL[x],gfr:2});moveIt(PLURAL[x]);}})))},
    {l:`Swap: the child asks "${whatQ(w)}" → ${N} answers`,f:()=>{set({gfr:2});moveIt(w);sayL(c,'is_'+w);}}];}
  if(n===5){const st=S.sst,w=S.sw;return[
    {l:st===0?`Lit up: ${w}. Waiting for the child to name it`:st===1?`Named ✓ Now Simon says the move`:'Moved ✓ Next part',note:st===0?'Tapping the poster only shakes it.':''},
    {l:`"${whatQ(w)}"`,q:1,f:()=>word(isPl(w)?'n_whatsthese':'n_whatsthis')},
    {l:`They named it ✓ star + "${thisIs(w)}"`,f:()=>{if(S.sst!==0)return;set({sst:1,stars:Math.min(6,S.stars+1),sdone:S.sdone.concat([w])});fire({t:'celebrate'});}},
    {l:'Not yet: "Say it first!" then model',f:()=>{word('n_first');setTimeout(()=>word('m_is_'+w),1400);}},
    {l:`${N}: "Simon says: ${VERB[w]} your ${w}!"`,hot:1,f:()=>{if(S.sst===0){word('n_first');return;}set({sst:2});moveIt(w);sayL(c,'ss_'+w);}},
    {l:`Trick: ${N} "${CAPW(VERB[w])} your ${w}!" (no Simon says)`,f:()=>{if(S.sst===0){word('n_first');return;}sayL(c,'tr_'+w);}},
    {l:'"Simon didn\'t say! Freeze!"',f:()=>word('n_freeze')},
    {l:'Next part',hot:1,f:()=>{const left=GAMEW.filter(x=>x!==S.sw&&!S.sdone.includes(x));set({sw:pick(left.length?left:GAMEW),sst:0,mvw:null});}},
    {l:'New game',f:()=>set({stars:0,sdone:[],sw:pick(GAMEW),sst:0,mvw:null})}];}
  if(n===6)return[
    {l:'"Tell me how to move!"',q:1,f:()=>word('n_tell')},
    {l:'Frame "Move your ___!" on/off',f:()=>set({chfr:S.chfr?0:1}),on:!!S.chfr},
    {l:'They said it ✓ tap the part (one or two?) and do the move',btns:ALLW.map(w=>({t:`${VERB[w]} ${w}`,f:()=>addCh(w)}))},
    {l:`${N}: "OK!" (then you do it)`,f:()=>sayL(c,'ok')},
    {l:`${N}: "Look at me!" and does it too`,f:()=>{if(S.ch.length)moveIt(S.ch[S.ch.length-1]);sayL(c,'lookme');}},
    {l:'Ask about one: "What are these?"',q:1,f:()=>word('n_whatsthese')},
    {l:'Empty the slots',f:()=>set({ch:[],mvw:null})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look',"It's Science Day! What can you see?"],2:['listen','Listen, find and say!'],3:['listen','What\'s this? Say "This is my…"'],4:['talk',"What's this? What are these?"],5:['play','Say it first! Then Simon says.'],6:['talk','You are Simon! Tell me how to move.'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
