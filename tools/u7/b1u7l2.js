// SEARCH: An interactive online English lesson for young children: face parts (eye, nose, mouth, ear), Is this my nose? Yes, it is. No, it isn't. Are these my eyes? Yes, they are. No, they aren't., a Science Day face poster, a Funny Face Fix game where the child answers yes or no out loud to fix the face, a challenge where the child describes a friend's face and asks two questions, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u7l2',title:"My Face and My Senses",num:2};
const WORDS2=['eye','nose','mouth','ear'];
const W6=['eye','eyes','nose','mouth','ear','ears'];
const SINGW=['eye','nose','mouth','ear'],PLW2=['eyes','ears'];
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  look:{t:'Look! A face!',f:'excited'},silly:{t:'Silly!',f:'excited'},oops:{t:'Oops!',f:'surprised'},
  yes_s:{t:'Yes, it is.',r:1,f:'happy'},no_s:{t:"No, it isn't.",r:1,f:'surprised'},yes_p:{t:'Yes, they are.',r:1,f:'happy'},no_p:{t:"No, they aren't.",r:1,f:'surprised'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_guess:{t:'What do you think it is?',q:1,who:'narr'},n_whatsthis:{t:"What's this?",q:1,who:'narr'},
  n_ask:{t:'Now you ask me!',q:1,who:'narr'},n_fix:{t:"Let's fix the face!",who:'narr'},n_tell:{t:'Tell me about the face.',q:1,who:'narr'},n_yesno:{t:'Yes or no?',q:1,who:'narr'},
  m_yes_s:{t:'Yes, it is.',who:'narr'},m_no_s:{t:"No, it isn't.",who:'narr'},m_yes_p:{t:'Yes, they are.',who:'narr'},m_no_p:{t:"No, they aren't.",who:'narr'},
};
W6.forEach(w=>{LINES['q_'+w]={t:isQ(w),q:1,f:'happy'};LINES['n_q_'+w]={t:isQ(w),q:1,who:'narr'};LINES['w_'+w]={t:w,who:'narr'};
  LINES['find_'+w]={t:isPl(w)?`Find the ${w}.`:`Find the ${w}.`,q:1,who:'narr'};LINES['is_'+w]={t:thisIs(w),r:1,f:'happy'};LINES['m_is_'+w]={t:thisIs(w),who:'narr'};});
const LINE_ORDER=['hello','look','q_nose','q_eyes','yes_s','no_s','yes_p','no_p','silly','oops','wow','cool','great','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['zoe'],2:['alex'],3:['zoe','leo'],4:['isla'],5:['alex'],6:['zoe'],7:['isla'],8:['isla','alex','leo','zoe']};
const FVB7='88 28 224 200';
const yA=w=>isPl(w)?'yes_p':'yes_s',nA=w=>isPl(w)?'no_p':'no_s';
const FTARGETS=['eyes','nose','mouth','ears'];
const STATE0=()=>({hl:null,notes:{},quiz:0,clue:null,res:null,rv:0,
  mg:'nose',ma:'nose',mfr:0,gg:'eyes',ga:'eyes',gfr:0,
  ff:{},ft:'eyes',fo:'ears',fst:0,fk:0,stars:0,
  fc:'zoe',hot:null,cq:0,cfr:0,rw:'nose',rfr:0});
// The asked word must match the number of the glowing part (one = "Is this", two = "Are these").
const sameNum=w=>isPl(w)?PLW2:SINGW;
const wrongFor=w=>pick(sameNum(w).filter(x=>x!==w));
const offerFor=t=>isPl(t)?PLW2:SINGW;

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read each speech bubble aloud (it shows in yellow on this panel). To use computer voices, switch Character voices to On at the bottom.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'A face puzzle',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'"Look! A face! What can you see?" Notes cover the face. The child guesses what is under a note, then taps it to see.',does:'Guesses, names or points to a face part.',goal:'Curious about the face poster.',
  br:[['Names a part','"Yes! A nose!" Open that note.'],['Points to their own face','"Yes! Eyes!" Open it.'],['Says it in their language','"Yes! In English: mouth!"'],['No answer','"What do you think it is?" Open one together.']],
  tips:['Don\'t teach yet. Just guess and look.']},
 {n:2,title:'Face words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Play each word and point near your own face (eyes, nose, mouth, ears). One eye, two eyes. Then mix it up: "Find the ears." The words hide. The child finds it and says the word.',does:'Listens, points to their own face, finds and names it.',goal:'Recognizes and says eye(s), nose, mouth, ear(s).',
  br:[['Finds it and says it','"Yes! Ears!" Next clue.'],['Finds it, says nothing','"What\'s this?" Wait for the word.'],['Finds the wrong one','"That\'s a mouth. Find the nose."'],['Says "eye" for two','"Two: eyes!" Show two fingers.']],
  tips:['The child points to their own face. Don\'t touch the child\'s face.']},
 {n:3,title:'Is this my nose?',stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Zoe plays a silly game with Leo: "Is this my nose?" "Yes, it is." Then a silly question: "Are these my ears?" (it\'s the eyes) "No, they aren\'t! Silly!"',does:'Listens, then answers yes or no.',goal:'Hears "Is this my ___?" / "Are these my ___?" and the answers.',
  br:[['Says "Yes!"','"Yes, it is!" Show the frame.'],['Says "No!" and laughs','"No, it isn\'t! Silly!" Celebrate.'],['Says "No, it isn\'t" for two','"No, they aren\'t." Recast once.'],['No answer','Play the model again, then the frame.']],
  tips:['One = "Is this…? Yes, it is." Two = "Are these…? Yes, they are."','Silly questions make the "No" answers fun.']},
 {n:4,title:'Yes or no?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'A part lights up. Isla asks about it: sometimes right, sometimes silly. The child answers "Yes, it is." or "No, it isn\'t." Then swap: the child asks you "Is this my ___?"',does:'Answers yes or no, then asks.',goal:'Answers yes/no questions with the right form.',
  br:[['Says "Yes."','"Yes, it is!" Model the full answer.'],['Says "No! Mouth!"','"No, it isn\'t! It\'s the mouth!" Celebrate.'],['Asks "Is this my nose?"','Answer at once. Praise the question.'],['No answer','"Yes or no?" Point to the two signs.']],
  tips:['Mix right and silly questions about half and half.']},
 {n:5,title:'Funny Face Fix',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'The face is missing parts. A place glows (the nose place). Alex holds up a part: "Is this my nose?" The child answers out loud. "No, it isn\'t!" sends a wrong part flying. "Yes, it is!" puts the right part on the face.',does:'Answers yes or no to fix the face.',goal:'Answers aloud to choose the correct face part.',
  rules:'Rule: answer out loud to fix the face. Tapping does nothing.',
  br:[['"No, it isn\'t!" to a wrong part','It flies away! Offer another.'],['"Yes, it is!" to the right part','It goes on the face. Star!'],['Says "Yes" to a wrong part','"Hmm, look! Is it a nose?" Ask again.'],['Taps, says nothing','The part shakes. "Yes or no?" Wait.']],
  tips:['Offer one or two wrong parts first: the flying parts are the fun.','4 parts finish the face. Play again with a new order.']},
 {n:6,title:'My friend\'s face',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'"Tell me about the face." The child chooses a friend and talks as that friend: "These are my eyes. This is my nose." Then the child asks you two questions, pointing: "Is this my ear?" You answer, sometimes with a silly mistake to correct.',does:'Describes a friend\'s face, then asks two questions.',goal:'Describes a face and asks two real questions.',
  br:[['Says "These are my eyes."','"Yes! Big eyes!" Light them up.'],['Asks "Is this my ear?"','Answer: "Yes, it is!" or a silly "No, it isn\'t!"'],['Corrects your silly answer','Celebrate! That is real talk.'],['Silence','Show the frames. Point to one part together.']],
  tips:['Two questions earns two stars. More is great.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'Ask one question about the face: "Is this my mouth?" The child answers on their own. Then they ask you one. Praise answering and asking.',does:'Answers a yes/no question, then asks one.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the talking. A silly answer is still English.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes eye, nose, mouth, ear','Answers "Yes, it is." / "No, it isn\'t."','Answers "Yes, they are." / "No, they aren\'t."','Asks "Is this my ___?" / "Are these my ___?"','Describes a face and asks two questions'];
const WORD_LIST=['eye','eyes','nose','mouth','ear','ears','Is this my ___?','Are these my ___?','Yes, it is.',"No, it isn't.",'Yes, they are.',"No, they aren't."];
const GUIDE=GUIDE_U7.concat([['Talks about seeing, hearing, smelling','Smile and say "Yes!" Keep to the face words, no facts needed.']]);
const RECAP=[{k:'eyes',t:'Named face parts'},{k:'yes',t:'Answered yes or no'},{k:'ask',t:'Asked "Is this my…?"'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Part (lights up)',btns:W6.map(w=>({t:w,on:S.rw===w,f:()=>set({rw:w,rfr:0})}))},
  {l:`${N}: "${isQ(S.rw)}"`,q:1,f:()=>{set({rfr:1});sayLine(c,'q_'+S.rw);}},
  {l:`They answered ✓ show "${yesA(S.rw)}"`,f:()=>set({rfr:2})},
  {l:'Child asks you: show the question',f:()=>set({rfr:1})}];

/* ---------- student screen ---------- */
function facePoster(x,y,w,h,o){return poster(x,y,w,h,Object.assign({face:1,vb:FVB7,gr:4},o||{}));}
function yesNo(x,y,w,ok){return `<div class="sciobj" style="left:${x}px;top:${y}px;width:${w}px;height:${w}px${ok==='no'?';opacity:.35':''}">${SCI.svg('yes')}</div><div class="sciobj" style="left:${x+w+30}px;top:${y}px;width:${w}px;height:${w}px${ok==='yes'?';opacity:.35':''}">${SCI.svg('no')}</div>`;}
function recapStage(add,makeFig,cast,nm){
  sciBg(add,{table:false});
  add(`<div class="title" style="left:400px;right:auto;top:100px;text-align:left;font-size:52px;background:#fff;border:5px solid var(--navy);border-radius:999px;padding:10px 34px">Look what you can do!</div>`);
  makeFig(cast[0],230,150,470);
  add(facePoster(480,220,520,470,{hl:[S.rw]}));
  if(S.rfr===1)add(cFrame(T(isQ(S.rw)),720,{q:1,left:440,w:900,fs:46}));
  if(S.rfr===2)add(cFrame(T(yesA(S.rw)),720,{a:1,left:440,w:900,fs:46}));
  recapBadges(add);
}
function renderSlide(n,add,makeFig,cast,nm){
  sciBg(add,{table:n===1});
  if(n===1){
    makeFig(cast[0],1360,150,480);
    const X=470,Y=120,PW=700,PH=630;
    add(facePoster(X,Y,PW,PH,{hl:S.hl?[S.hl]:[]}));
    ['eyes','nose','mouth','ears'].forEach(w=>{const pts=w==='eyes'?[[170,124],[230,124]]:w==='ears'?[[122,130],[278,130]]:[PPOS[w]];
      pts.forEach((p,i)=>{const [px,py]=vpt(X,Y,PW,PH,FVB7,...p);add(`<div class="note7${S.notes[w]?' open':''}" style="left:${px-55}px;top:${py-50}px;width:110px;height:100px" data-act="note:${w}">?</div>`);});});
  }else if(n===2){
    makeFig(cast[0],1420,150,420);
    W6.forEach((w,i)=>add(wCard(partSvg(w),w,70+(i%3)*400,130+Math.floor(i/3)*330,360,300,{hl:S.hl===w,ok:S.res===w,id:'c_'+w,attr:`data-act="c:${w}"`,nolab:S.quiz&&!(S.res===w&&S.rv)})));
    if(S.clue)add(`<div class="idea" style="left:500px;top:800px;font-size:40px">Listen and find!</div>`);
  }else if(n===3){
    makeFig(cast[0],260,150,460);makeFig(cast[1],1340,150,460);
    add(facePoster(520,120,560,500,{hl:[S.mg]}));
    if(S.mfr===1)add(cFrame(T(isQ(S.ma)),660));
    if(S.mfr===2)add(cFrame(T(S.ma===S.mg?yesA(S.ma):noA(S.ma)),660,{a:1}));
    if(S.mfr===3)add(yesNo(640,640,120));
  }else if(n===4){
    makeFig(cast[0],1350,150,470);
    add(facePoster(300,120,620,540,{hl:[S.gg]}));
    if(S.gfr>=1)add(cFrame(T(isQ(S.ga)),700,{q:S.gfr===1,left:300,w:1000}));
    if(S.gfr===1)add(yesNo(960,300,140));
    if(S.gfr===2)add(cFrame(T(S.ga===S.gg?yesA(S.ga):noA(S.ga)),790,{a:1,left:300,w:1000,fs:50}));
  }else if(n===5){
    makeFig(cast[0],1420,150,440);
    const sh={};FTARGETS.forEach(t=>sh[t]=S.ff[t]?1:0);
    add(facePoster(80,110,680,620,{show:sh,id:'fface'}));
    if(S.fst<2&&!S.ff[S.ft]){const pts=S.ft==='eyes'?[[170,124],[230,124]]:S.ft==='ears'?[[122,130],[278,130]]:[PPOS[S.ft]];
      pts.forEach(p=>{const [px,py]=vpt(80,110,680,620,FVB7,...p);add(`<div class="bigq" style="left:${px-55}px;top:${py-55}px;background:none;border-color:#EF8A68;color:#EF8A68;box-shadow:0 0 0 6px rgba(239,138,104,.35)"></div>`);});}
    if(Object.keys(S.ff).length<4){
      add(`<div class="slot7 on" style="left:820px;top:170px;width:360px;height:360px;background:#fff"></div>`);
      add(`<div class="part${S.fst===1&&fresh('b'+S.fk)?' boing':''}" id="offer" style="left:850px;top:200px;width:300px;height:300px${S.fst===1?';opacity:0':''}" data-act="offer">${loose(S.fo)}</div>`);
      if(S.fst===0)add(`<div class="idea" style="left:830px;top:560px;font-size:40px">${T(isQ(S.ft))}</div>`);
      if(S.fst===0)add(yesNo(860,640,110));
    }else add(`<div class="title" style="left:820px;right:auto;top:300px;text-align:left">All fixed!</div>`);
    add(starsRow(S.stars,90,750,{of:4}));
  }else if(n===6){
    makeFig(cast[0],1420,150,420,{tag:false});
    add(bigFace(S.fc,380,130,560,{hot:S.hot,tap:'r'}));
    ORDER.forEach((c,i)=>add(`<div style="position:absolute;left:60px;top:${130+i*150}px;width:130px;height:130px;cursor:pointer;z-index:5;border-radius:50%${S.fc===c?';box-shadow:0 0 0 9px #EF8A68':''}" data-act="fc:${c}">${faceDot(c,0,0,130,'happy')}</div>`));
    add(starsRow(S.cq,980,140,{of:2}));
    if(S.cfr===1)add(cFrame(`This is my ${GAP}. These are my ${GAP}.`,740,{q:1,left:200,w:1200,fs:44}));
    if(S.cfr===2)add(cFrame(`Is this my ${GAP}?`,740,{q:1,left:200,w:1200,fs:50}));
    if(S.cfr===3&&S.hot)add(cFrame(T(thisIs(S.hot)),740,{a:1,left:200,w:1200,fs:50}));
  }
}
function afterRender(n){}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='note'){const b=Object.assign({},S.notes);b[k]=true;set({notes:b,hl:k});word('w_'+k);}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else if(!S.quiz){set({hl:k});word('w_'+k);}}
  if(n===5&&t==='offer')fire({t:'shake',sel:'#offer'}); // tapping alone never fixes the face
  if(n===6&&t==='fc')set({fc:k,hot:null});
  if(n===6&&t==='r'){const two=(FM[S.fc][k]||[]).length===2&&Array.isArray(FM[S.fc][k][0]);set({hot:two?PLURAL[k]:k});}
}
function onDone(m){}
function nextTarget(ff){return FTARGETS.find(t=>!ff[t]);}
function offer(right){const t=S.ft;const o=right?t:pick(offerFor(t).filter(x=>x!==t));set({fo:o,fst:0});}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:`${N}: "Look! A face!"`,f:()=>sayLine(c,'look')},
    {l:'"What can you see?"',q:1,f:()=>word('n_see'),m:'Accept guesses, pointing, any word'},
    {l:'"What do you think it is?"',q:1,f:()=>word('n_guess')},
    {l:'Open a note (or the child taps one) and play the word',btns:['eyes','nose','mouth','ears'].map(w=>({t:w,on:!!S.notes[w],f:()=>{const b=Object.assign({},S.notes);b[w]=!b[w];set({notes:b,hl:b[w]?w:null});if(b[w])word('w_'+w);}}))},
    {l:`${N}: "Wow!"`,f:()=>sayLine(c,'wow')},
    {l:'Cover them all again',f:()=>set({notes:{},hl:null})}];
  if(n===2)return[
    {l:'Play a word (lights it up). Point near your face!',btns:W6.map(w=>({t:'▶ '+w,on:S.hl===w,f:()=>{set({hl:w,clue:null,quiz:0});word('w_'+w);}}))},
    {l:'Mix it up: "Find the …" (words hide)',btns:[{t:'Random',hot:1,f:()=>{const w=pick(W6.filter(x=>x!==S.res));set({clue:w,res:null,hl:null,quiz:1,rv:0});word('find_'+w);}}].concat(W6.map(w=>({t:w,on:S.clue===w,q:1,f:()=>{set({clue:w,res:null,hl:null,quiz:1,rv:0});word('find_'+w);}})))},
    {l:S.clue?`Waiting: the clue is "${S.clue}"`:S.res?`Found: ${S.res} ✓ Now they say it`:'Give a clue',note:S.res?'"What\'s this?" Wait for the word.':'Wrong taps shake. Replay the clue if needed.'},
    {l:'"What\'s this?"',q:1,f:()=>word('n_whatsthis')},
    {l:'They said it ✓ show the word',f:()=>{if(S.res){set({rv:1});word('w_'+S.res);}}},
    {l:'Not yet: play the word, they try again',f:()=>{if(S.res)word('w_'+S.res);}},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3){const [a,b]=cast,g=S.mg,q=S.ma,right=g===q,ans=right?yA(q):nA(q);return[
    {l:'Part that lights up',btns:W6.map(x=>({t:x,on:S.mg===x,f:()=>set({mg:x,ma:x,mfr:0})}))},
    {l:'Question',btns:[{t:`Right: "${isQ(g)}"`,on:right,f:()=>set({ma:g,mfr:0})},{t:'Silly (wrong part)',on:!right,f:()=>set({ma:wrongFor(g),mfr:0})}]},
    {l:`▶ Play the talk: ${nm(a)} asks "${isQ(q)}", ${nm(b)} answers`,q:1,f:()=>{set({mfr:1});(async()=>{const t=++seqTok;sayLine(a,'q_'+q);await waitDone(a,'q_'+q);if(t!==seqTok)return;await wait(400);set({mfr:2});sayLine(b,ans);await waitDone(b,ans);if(t!==seqTok)return;await wait(250);if(!right)sayLine(b,'silly');else sayLine(a,'great');})();}},
    {l:`Another answer: ${nm(b)} "Silly!"`,f:()=>sayLine(b,'silly')},
    {l:'One line at a time',btns:[{t:`${nm(a)}: ${isQ(q)}`,f:()=>{set({mfr:1});sayLine(a,'q_'+q);}},{t:`${nm(b)}: ${LINES[ans].t}`,f:()=>{set({mfr:2});sayLine(b,ans);}}]},
    {l:`Child's turn: ${nm(a)} asks, yes / no signs`,q:1,f:()=>{set({mfr:3});sayLine(a,'q_'+q);}},
    {l:'They answered ✓ show the answer',f:()=>set({mfr:2})},
    {l:'Not yet: model once, they try again',f:()=>{set({mfr:3});word('m_'+ans);}}];}
  if(n===4){const g=S.gg,q=S.ga,right=g===q,ans=right?yA(q):nA(q);return[
    {l:'Part that lights up',btns:[{t:'Random',hot:1,f:()=>{const x=pick(W6.filter(y=>y!==S.gg));set({gg:x,ga:Math.random()<.5?x:wrongFor(x),gfr:0});}}].concat(W6.map(x=>({t:x,on:S.gg===x,f:()=>set({gg:x,ga:x,gfr:0})})))},
    {l:'Question',btns:[{t:'Right',on:right,f:()=>set({ga:g,gfr:0})},{t:'Silly (wrong part)',on:!right,f:()=>set({ga:wrongFor(g),gfr:0})}]},
    {l:`${N}: "${isQ(q)}"`,q:1,f:()=>{set({gfr:1});sayLine(c,'q_'+q);},m:`Answer: "${LINES[ans].t}"`},
    {l:'They answered ✓ show it',f:()=>set({gfr:2})},
    {l:'Not yet: "Yes or no?" then model',f:()=>{word('n_yesno');setTimeout(()=>word('m_'+ans),1400);}},
    {l:'Swap: "Now you ask me!"',q:1,f:()=>{set({gfr:0});word('n_ask');}},
    {l:`The child asked ✓ ${N} answers`,btns:['yes_s','no_s','yes_p','no_p'].map(k=>({t:LINES[k].t,f:()=>sayLine(c,k)}))}];}
  if(n===5){const done=Object.keys(S.ff).length>=4,t=S.ft,right=S.fo===t;return[
    {l:done?'Face fixed! ★':S.fst===0?`Place: ${t}. Showing: ${S.fo} (${right?'RIGHT':'wrong'}). Waiting for the answer`:'Flew away ✓ offer another',note:done?'':'Tapping the part only shakes it.'},
    {l:'Show a part',btns:[{t:'A wrong part',hot:!right,f:()=>offer(false)},{t:'The right part',f:()=>offer(true)}]},
    {l:`${N}: "${isQ(t)}"`,q:1,f:()=>{sayLine(c,'q_'+t);}},
    {l:`They said "${LINES[nA(t)].t}" ✓ it flies away`,f:()=>{if(right||S.fst!==0){fire({t:'shake',sel:'#offer'});return;}set({fst:1,fk:S.fk+1});sayLine(c,'oops');}},
    {l:`They said "${LINES[yA(t)].t}" ✓ it goes on + star`,f:()=>{if(!right||S.fst!==0){fire({t:'shake',sel:'#offer'});return;}const ff=Object.assign({},S.ff);ff[t]=1;const nt=nextTarget(ff);set({ff,stars:Math.min(4,S.stars+1),fst:0,ft:nt||t,fo:nt?pick(offerFor(nt).filter(x=>x!==nt)):S.fo});fire({t:'celebrate'});}},
    {l:'Not yet: "Yes or no?" then model',f:()=>{word('n_yesno');setTimeout(()=>word(right?'m_'+yA(t):'m_'+nA(t)),1400);}},
    {l:'New face',hot:done,f:()=>{set({ff:{},stars:0,ft:'eyes',fo:'ears',fst:0});word('n_fix');}}];}
  if(n===6)return[
    {l:'Friend (or the child taps one)',btns:ORDER.map(x=>({t:nm(x),on:S.fc===x,f:()=>set({fc:x,hot:null})}))},
    {l:'"Tell me about the face."',q:1,f:()=>{set({cfr:1});word('n_tell');}},
    {l:'They said a part ✓ light it up',btns:W6.filter(w=>!(S.fc==='isla'&&w==='ears')).map(w=>({t:w,on:S.hot===w,f:()=>set({hot:w,cfr:3})}))},
    {l:'Frame "Is this my ___?" ("Now you ask me!")',q:1,f:()=>{set({cfr:2});word('n_ask');}},
    {l:'They asked ✓ star. You answer (or tap):',btns:['yes_s','no_s','yes_p','no_p'].map(k=>({t:LINES[k].t,f:()=>{set({cq:Math.min(2,S.cq+1)});sayLine(c,k);}}))},
    {l:`${N}: "Silly!"`,f:()=>sayLine(c,'silly')},
    {l:'Start again',f:()=>set({cq:0,hot:null,cfr:0})}];
  return[];
}
