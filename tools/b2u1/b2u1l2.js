// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): describing how someone feels with He feels ___. She feels ___., calm and sleepy, friends look at a picture book, an Expression Switch game where a character's face changes and the child describes it, a Tell Zoe about the pictures challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u1l2',title:"How Does He Feel?",num:2};
// The pictures in the book: the boy (Leo, sleepy, yawning) and the girl (Isla, calm, reading quietly).
const PICS={boy:{c:'leo',k:'sleepy',he:'He'},girl:{c:'isla',k:'calm',he:'She',read:1},worried:{c:'alex',k:'worried',he:'He'}};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  lookpics:{t:'Look at these pictures, Alex!',f:'excited'},howthink:{t:'How do you think they feel?',q:1,f:'ok'},
  lookhim:{t:'Look at him!',f:'excited'},hesleepy:{t:'He feels sleepy.',f:'ok'},andher:{t:'And her?',q:1,f:'ok'},shecalm:{t:'She feels calm.',f:'happy'},reading:{t:'Yes! She is reading quietly.',f:'happy'},
  cantsee:{t:"I can't see the pictures very well. Can you tell me about them?",q:1,f:'ok'},oh_sleepy:{t:'Oh! He feels sleepy!',f:'surprised'},right:{t:"That's right!",f:'happy'},
  oh_worried:{t:'Oh! He feels worried!',f:'surprised'},
  // narrator (American English)
  n_what:{t:'What are Zoe and Alex looking at?',q:1,who:'narr'},n_boy:{t:'Look at the boy. How does he feel?',q:1,who:'narr'},
  n_calm:{t:'Look at this person. Calm.',who:'narr'},n_saycalm:{t:'Can you say calm?',q:1,who:'narr'},n_sleepy:{t:'Now look at this person. Sleepy.',who:'narr'},n_saysleepy:{t:'Can you say sleepy?',q:1,who:'narr'},
  n_review:{t:'Is this person worried or excited?',q:1,who:'narr'},
  n_he:{t:'How does he feel?',q:1,who:'narr'},n_she:{t:'How does she feel?',q:1,who:'narr'},n_him:{t:'Look at him. How does he feel?',q:1,who:'narr'},
  n_watch:{t:'Watch carefully!',who:'narr'},n_changed:{t:'Her face has changed. How does she feel now?',q:1,who:'narr'},n_nowhim:{t:'Good! Now look at him. How does he feel?',q:1,who:'narr'},
  n_hischanged:{t:'His face has changed. How does he feel now?',q:1,who:'narr'},
  n_tellboy:{t:'Tell Zoe about this boy.',q:1,who:'narr'},n_tellgirl:{t:'And what about this girl?',q:1,who:'narr'},n_tellthird:{t:'And this boy?',q:1,who:'narr'},
  n_today:{t:'Today you described him as sleepy.',who:'narr'},n_nowher:{t:'Now tell me about her.',q:1,who:'narr'},
};
['calm','sleepy','worried','excited'].forEach(k=>{LINES['w_'+k]={t:k,who:'narr'};LINES['m_he_'+k]={t:`He feels ${k}.`,who:'narr'};LINES['m_she_'+k]={t:`She feels ${k}.`,who:'narr'};});
const LINE_ORDER=['hello','lookhim','hesleepy','andher','shecalm','reading','right','great','goodidea','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['zoe','alex'],2:['zoe'],3:['alex','zoe'],4:['alex'],5:['isla'],6:['zoe'],7:['zoe'],8:['isla','alex','leo','zoe']};
const FACE0={5:{isla:'calm',leo:'sleepy'}};
// Slide 2 cards, slide 4 pictures, slide 5 rounds
const DISC=[{p:'girl',k:'calm',a:'n_calm',b:'n_saycalm'},{p:'boy',k:'sleepy',a:'n_sleepy',b:'n_saysleepy'},{p:'review',k:'worried',b:'n_review'}];
const GP=[{p:'boy',q:'n_he',starter:1},{p:'girl',q:'n_she'},{p:'worried',q:'n_him'}];
const SW=[{c:'isla',faces:['calm','sleepy','excited']},{c:'leo',faces:['sleepy','worried']}];
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},pg:null,
  dk:-1,dlab:[],                 // slide 2
  ln:-1,fr:0,                    // slide 3
  gi:0,gfr:0,starter:1,          // slide 4
  sr:0,sf:0,said:0,stars:0,      // slide 5
  six:0,sfr:0,third:0,           // slide 6
  rk:null,rfr:0});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Set the scene',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:0,
  say:"Read the bubbles. \"What are Zoe and Alex looking at?\" Point to the boy: \"How does he feel?\"",does:'Names what they see and guesses a feeling.',goal:"sleepy, calm",
  br:[["Says a feeling", "\"Yes! Maybe!\""], ["Says \"book\"", "\"Yes! A book with pictures.\""], ["No answer", "Point to the boy: \"Happy? Sleepy?\""]],
  tips:["Accept any feeling from Lesson 1."]},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:"Point and say each word: \"calm\", \"sleepy\". The child says it after you. Act it with your face.",does:'Repeats calm and sleepy, remembers a Lesson 1 feeling.',goal:"calm, sleepy",
  br:[["Says the word", "\"Yes! Calm!\""], ["Points, no word", "\"Can you say calm?\""], ["No answer", "Act the feeling and say it together."]],
  tips:["Yawn for sleepy. Breathe slowly for calm."]},
 {n:3,title:'He feels, she feels',stage:'Stage 3 · Language in context · 4 min',min:4,slots:0,
  say:"Read the bubbles and the sentences. The child says \"He feels sleepy.\" and \"She feels calm.\"",does:'Says one sentence with He feels or She feels.',goal:"He feels sleepy. / She feels calm.",
  br:[["Says one word", "\"Yes! He feels sleepy.\""], ["Mixes he and she", "Point to the picture and say it once."], ["Full sentence", "Celebrate."]],
  tips:['Point clearly: the boy for "he", the girl for "she".','No grammar explanation.']},
 {n:4,title:'Your turn',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:"\"How does he feel?\" The child says \"He feels sleepy.\" Tap the picture for the next one.",does:'Describes each picture.',goal:"He feels sleepy. / She feels calm.",
  br:[["One word", "\"Yes! He feels sleepy.\""], ["Full sentence", "Celebrate. Next one."], ["No answer", "\"Sleepy or calm?\""], ["Mixes he and she", "Point and say it once."]],
  tips:['Starters are optional: you turn them on or off.']},
 {n:5,title:'Expression Switch',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'"Watch carefully!" Isla\'s face changes: calm, sleepy, excited. "Her face has changed. How does she feel now?" Then Leo: sleepy, worried. The next face comes only after the child speaks.',does:'Describes each new face.',goal:'Says He feels / She feels ___ for each face.',
  rules:'Rule: describe the face, then it changes.',
  br:[['Says the feeling','Star! Model the sentence, then change the face.'],['Says "She feels…"','Big praise!'],['No answer','"Is she sleepy or excited?" Wait.'],['Wrong feeling','"Look again!" Point to the eyes and mouth.']],
  tips:['Accept the feeling word, model the full sentence.']},
 {n:6,title:'Tell Zoe',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:"Read the bubble. Zoe can't see. The child tells Zoe about each picture: \"He feels sleepy.\"",does:'Describes the pictures for Zoe.',goal:"He feels sleepy. / She feels calm.",
  br:[["Tells Zoe", "Answer as Zoe: \"Oh! He feels sleepy!\""], ["One word", "\"Sleepy? He feels sleepy.\""], ["No answer", "Point to the sentences at the bottom."]],
  tips:['A real exchange: Zoe needs the child\'s words. No choices.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:"\"Today you told me how people feel!\" Point to a picture: \"How does he feel?\"",does:'Describes the girl (She feels calm.)',goal:"He feels sleepy. / She feels calm.",
  br:[["Does it alone", "\"You did it all by yourself!\""], ["Needs help", "Say it once, then celebrate."]],
  tips:['Praise the talking, not just the right word.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Identifies calm and sleepy','Describes a boy: "He feels ___."','Describes a girl: "She feels ___."','Describes two characters with support'];
const WORD_LIST=['calm','sleepy','He feels ___.','She feels ___.'];
const GUIDE=[['"Sleepy!"','"Yes! He feels sleepy." Accept, expand.'],['"She feels sleepy" (for a boy)','Point: "He. He feels sleepy." Once, lightly.'],['"He sleepy."','"He feels sleepy!" Recast and move on.'],['"Tired" / "Quiet"','Great words! "Yes! He feels sleepy." / "She feels calm."'],['Silence or unsure','Offer two choices: "Sleepy or calm?"']];
const RECAP=[{f:['isla','calm'],t:'Calm'},{f:['leo','sleepy'],t:'Sleepy'},{k:'talk',t:'He feels / She feels'}];
const RECAP_STEPS=(c,N)=>[
  {l:'"Today you described him as sleepy."',f:()=>{set({rk:'boy',rfr:1});word('n_today');}},
  {l:'"Now tell me about her."',q:1,f:()=>{set({rk:'girl',rfr:0});word('n_nowher');}},
  {l:'They said it ✓ show "She feels calm."',f:()=>{set({rk:'girl',rfr:1});fire({t:'celebrate'});}},
  {l:'Not yet: model once, they try again',f:()=>word('m_she_calm')}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
// A picture from the book. The girl is Isla's approved reading sprite (sitting, reading quietly).
function bpic(p,W,H){const P=PICS[p];if(P.read)return `<div class="scn" style="width:${W}px;height:${H}px"><img src="${POSE_DIR}isla_read.png" alt="" style="position:absolute;left:50%;bottom:0;height:${H}px;max-width:none;max-height:none;transform:translateX(-50%)"></div>`;
  return scene([[P.c,P.k]],null,W,H);}
function bigBook(add,x,y,w,h){add(`<div class="bookbig" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="pg${S.pg==='boy'?' hl':''}" style="left:18px;width:${w/2-36}px">${bpic('boy',w/2-60,h-60)}</div><div class="pg${S.pg==='girl'?' hl':''}" style="left:${w/2+18}px;width:${w/2-36}px">${bpic('girl',w/2-60,h-60)}</div></div>`);}
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL2);
  add(pcardB(80,160,420,400,bpic('boy',340,300),{t:'sleepy',on:S.rk==='boy'}));
  add(pcardB(540,160,420,400,bpic('girl',340,300),{t:'calm',on:S.rk==='girl'}));
  add(bbPill('He feels sleepy.',590,40,80));
  add(bbPill('She feels calm.',590,40,540));
  recapBadgesB(add,1060,160,500);
  [['isla','worried'],['zoe','excited'],['alex','cold']].forEach(([c,e],i)=>add(fp(c,e,120,{x:1080+i*150,y:530})));
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALL2);
  if(n===1||n===3){
    bigBook(add,420,250,760,400);
    const [l,r]=n===1?['zoe','alex']:['alex','zoe'];
    add(figB(l,40,450)+figB(r,1260,450));
    add(litC(l,30,150,{fs:34,tx:150})+litCR(r,150,{fs:34}));
    if(n===3){add(bbPill('He feels sleepy.',672,36,440));add(bbPill('She feels calm.',672,36,820));}
  }else if(n===2){
    add(figB('zoe',1290,420));
    add(pcardB(80,170,560,540,bpic('girl',420,380),{t:'calm',fs:52}));
    add(pcardB(680,170,560,540,bpic('boy',420,380),{t:'sleepy',fs:52}));
  }else if(n===4){
    const g=GP[S.gi],P=PICS[g.p];
    add(pcardB(450,150,700,560,bpic(g.p,560,440),{t:'',act:'gn'}));
    add(`<div class="dots5" style="left:1200px;top:300px;flex-direction:column">${GP.map((x,i)=>`<i class="${i===S.gi?'on':''}"></i>`).join('')}</div>`);
    add(bbSent(`${P.he} feels ${GAP}.`));
  }else if(n===5){
    const r=SW[S.sr];
    add(bbStars(S.stars,5,1200,170));
    add(pcardB(500,150,600,580,fp(r.c,r.faces[S.sf],480),{t:CH[r.c].name,fs:40}));
    if(S.said)add(bbSent(`${HEC(r.c)} feels ${r.faces[S.sf]}.`));
  }else if(n===6){
    add(figB('zoe',1300,440));
    add(litCR('zoe',150,{fs:30}));
    add(pcardB(60,260,400,420,bpic('boy',330,320),{t:'',ok:S.six>=1,on:S.sfr===1}));
    add(pcardB(500,260,400,420,bpic('girl',330,320),{t:'',ok:S.six>=2,on:S.sfr===2}));
    add(bbSayStrip(['He feels sleepy.','She feels calm.','He feels worried.']));
    add(pcardB(940,260,320,420,bpic('worried',260,300),{t:'',on:S.sfr===3,ok:S.six>=3}));
  }
}
function bbQ(){return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){const n=SLIDES[S.slide].n;if(n===4&&a.v==='gn')set({gi:(S.gi+1)%GP.length});}
function onDone(m){}
const DIA=[['alex','lookhim','boy'],['zoe','hesleepy','boy'],['alex','andher','girl'],['zoe','shecalm','girl'],['alex','reading','girl']];
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:'▶ Play: Zoe, then Alex',f:()=>talk([['zoe','lookpics'],['alex','howthink']])},
    {l:'"What are Zoe and Alex looking at?"',q:1,f:()=>word('n_what'),m:'Book. Pictures.'},
    {l:'Point to the boy: "Look at the boy. How does he feel?"',q:1,f:()=>{set({pg:'boy'});word('n_boy');},m:'Accept any Lesson 1 feeling'},
    {l:'Point to the girl',f:()=>set({pg:'girl'})}];
  if(n===2){const d=DISC[S.dk];return[
    {l:'Picture',btns:DISC.map((x,i)=>({t:x.p==='review'?'Review: worried / excited':x.k,on:S.dk===i,f:()=>set({dk:i})}))},
    ...(d?[...(d.a?[{l:`"${LINES[d.a].t}"`,f:()=>word(d.a)}]:[]),{l:`"${LINES[d.b].t}"`,q:1,f:()=>word(d.b)},
      {l:'They said it ✓ show the word',f:()=>{set({dlab:S.dlab.concat([S.dk])});fire({t:'celebrate'});}},
      {l:'Not yet: play the word, they try again',f:()=>word('w_'+d.k)}]:[])];}
  if(n===3)return[
    {l:'One line at a time (only the current bubble shows)',btns:DIA.map(([cc,k,p],i)=>({t:`${CH[cc].name}: ${LINES[k].t}`,on:S.ln===i,f:()=>{set({ln:i,pg:p,fr:0});sayL(cc,k);}}))},
    {l:'Point to the boy: "How does he feel?" (frame)',q:1,f:()=>{set({pg:'boy',fr:1});word('n_he');}},
    {l:'They said it ✓ "He feels sleepy."',f:()=>{set({fr:2});fire({t:'celebrate'});}},
    {l:'Point to the girl: "How does she feel?" (frame)',q:1,f:()=>{set({pg:'girl',fr:3});word('n_she');}},
    {l:'They said it ✓ "She feels calm."',f:()=>{set({fr:4});fire({t:'celebrate'});}},
    {l:'Not yet: model once, they try again',btns:[{t:'▶ He feels sleepy.',f:()=>word('m_he_sleepy')},{t:'▶ She feels calm.',f:()=>word('m_she_calm')}]},
    {l:'Swap roles: the child asks you "How does he feel?"',note:'Answer, then let them check with the book.'}];
  if(n===4){const g=GP[S.gi],P=PICS[g.p];return[
    {l:'Picture',btns:GP.map((x,i)=>({t:`${i+1}: ${PICS[x.p].he==='He'?'boy':'girl'} (${PICS[x.p].k})`,on:S.gi===i,f:()=>set({gi:i,gfr:0,starter:i===0?1:0})}))},
    {l:`"${LINES[g.q].t}"`,q:1,f:()=>word(g.q)},
    {l:S.starter?`Starter "${P.he} feels…" is on: hide it`:`Show the starter "${P.he} feels…"`,on:!!S.starter,f:()=>set({starter:S.starter?0:1})},
    {l:`They said it ✓ show "${P.he} feels ${P.k}."`,f:()=>{set({gfr:2});fire({t:'celebrate'});}},
    {l:'Not yet: model once, they try again',f:()=>word('m_'+P.he.toLowerCase()+'_'+P.k)}];}
  if(n===5){const r=SW[S.sr],f=r.faces[S.sf],last=S.sf>=r.faces.length-1;return[
    {l:'Character',btns:SW.map((x,i)=>({t:`Round ${i+1}: ${CH[x.c].name}`,on:S.sr===i,f:()=>set({sr:i,sf:0,said:0})}))},
    {l:'"Watch carefully!"',f:()=>word('n_watch')},
    {l:S.sf?`"${r.c==='isla'?LINES.n_changed.t:LINES.n_hischanged.t}"`:`"How does ${HE(r.c)} feel?"`,q:1,f:()=>word(S.sf?(r.c==='isla'?'n_changed':'n_hischanged'):(r.c==='isla'?'n_she':'n_he'))},
    {l:`They said it ✓ star + "${HEC(r.c)} feels ${f}."`,hot:1,f:()=>{if(!S.said){set({said:1,stars:Math.min(5,S.stars+1)});fire({t:'celebrate'});word('m_'+HE(r.c)+'_'+f);}}},
    {l:'Not yet: two choices, then wait',btns:r.faces.filter(x=>x!==f).slice(0,1).concat([f]).map(x=>({t:'▶ '+x,f:()=>word('w_'+x)}))},
    {l:last?(S.sr===0?'Next: Leo ("Good! Now look at him.")':'All faces done! ★'):`Change the face → ${r.faces[S.sf+1]}`,f:()=>{if(!last)set({sf:S.sf+1,said:0});else if(S.sr===0){set({sr:1,sf:0,said:0});word('n_nowhim');}}}];}
  if(n===6)return[
    {l:'Zoe: "I can\'t see the pictures very well. Can you tell me about them?"',q:1,f:()=>sayL('zoe','cantsee')},
    {l:'"Tell Zoe about this boy."',q:1,f:()=>{set({sfr:1});word('n_tellboy');},m:'He feels sleepy.'},
    {l:'They told her ✓ Zoe: "Oh! He feels sleepy!"',f:()=>{set({six:Math.max(S.six,1)});sayL('zoe','oh_sleepy');}},
    {l:'"And what about this girl?"',q:1,f:()=>{set({sfr:2});word('n_tellgirl');},m:'She feels calm.'},
    {l:'They told her ✓ Zoe: "That\'s right!"',f:()=>{set({six:Math.max(S.six,2)});fire({t:'celebrate'});sayL('zoe','right');}},
    {l:'Stretch: a third picture (worried boy)',on:!!S.third,f:()=>{set({third:1,sfr:3});word('n_tellthird');}},
    {l:'They told her ✓ Zoe: "Oh! He feels worried!"',f:()=>{set({six:3});sayL('zoe','oh_worried');}}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Look at the pictures. How do they feel?'],2:['listen','Look, listen and say the feeling.'],3:['listen','He feels… She feels…'],4:['talk','Your turn! How does he feel?'],5:['play','Expression Switch! Watch the face and say it.'],6:['talk',"Tell Zoe about the pictures!"],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
const BB_INIT={1:{last:{zoe:'lookpics',alex:'howthink'}},3:{last:{alex:'lookhim',zoe:'hesleepy'}},4:{gi:0},6:{last:{zoe:'cantsee'}}};
