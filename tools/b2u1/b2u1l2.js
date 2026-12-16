// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): describing how someone feels with He feels ___. She feels ___., calm and tired, friends look at a picture book, an Expression Switch game where a character's face changes and the child describes it, a Tell Zoe about the pictures challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u1l2',title:"How Does He Feel?",num:2};
// The pictures in the book: the boy (Leo, tired, yawning) and the girl (Isla, calm, reading quietly).
const PICS={boy:{c:'leo',k:'tired',he:'He'},girl:{c:'isla',k:'calm',he:'She',read:1},worried:{c:'alex',k:'worried',he:'He'}};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  lookpics:{t:'Look at these pictures, Alex!',f:'excited'},howthink:{t:'How do you think they feel?',q:1,f:'ok'},
  lookhim:{t:'Look at him!',f:'excited'},hetired:{t:'He feels tired.',f:'ok'},andher:{t:'And her?',q:1,f:'ok'},shecalm:{t:'She feels calm.',f:'happy'},reading:{t:'Yes! She is reading quietly.',f:'happy'},
  cantsee:{t:"I can't see the pictures very well. Can you tell me about them?",q:1,f:'ok'},oh_tired:{t:'Oh! He feels tired!',f:'surprised'},right:{t:"That's right!",f:'happy'},
  oh_worried:{t:'Oh! He feels worried!',f:'surprised'},
  // narrator (American English)
  n_what:{t:'What are Zoe and Alex looking at?',q:1,who:'narr'},n_boy:{t:'Look at the boy. How does he feel?',q:1,who:'narr'},
  n_calm:{t:'Look at this person. Calm.',who:'narr'},n_saycalm:{t:'Can you say calm?',q:1,who:'narr'},n_tired:{t:'Now look at this person. Tired.',who:'narr'},n_saytired:{t:'Can you say tired?',q:1,who:'narr'},
  n_review:{t:'Is this person worried or excited?',q:1,who:'narr'},
  n_he:{t:'How does he feel?',q:1,who:'narr'},n_she:{t:'How does she feel?',q:1,who:'narr'},n_him:{t:'Look at him. How does he feel?',q:1,who:'narr'},
  n_watch:{t:'Watch carefully!',who:'narr'},n_changed:{t:'Her face has changed. How does she feel now?',q:1,who:'narr'},n_nowhim:{t:'Good! Now look at him. How does he feel?',q:1,who:'narr'},
  n_hischanged:{t:'His face has changed. How does he feel now?',q:1,who:'narr'},
  n_tellboy:{t:'Tell Zoe about this boy.',q:1,who:'narr'},n_tellgirl:{t:'And what about this girl?',q:1,who:'narr'},n_tellthird:{t:'And this boy?',q:1,who:'narr'},
  n_today:{t:'Today you described him as tired.',who:'narr'},n_nowher:{t:'Now tell me about her.',q:1,who:'narr'},
};
['calm','tired','worried','excited'].forEach(k=>{LINES['w_'+k]={t:k,who:'narr'};LINES['m_he_'+k]={t:`He feels ${k}.`,who:'narr'};LINES['m_she_'+k]={t:`She feels ${k}.`,who:'narr'};});
const LINE_ORDER=['hello','lookhim','hetired','andher','shecalm','reading','right','great','goodidea','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['zoe','alex'],2:['zoe'],3:['alex','zoe'],4:['alex'],5:['isla'],6:['zoe'],7:['zoe'],8:['isla','alex','leo','zoe']};
const FACE0={5:{isla:'calm',leo:'tired'}};
// Slide 2 cards, slide 4 pictures, slide 5 rounds
const DISC=[{p:'girl',k:'calm',a:'n_calm',b:'n_saycalm'},{p:'boy',k:'tired',a:'n_tired',b:'n_saytired'},{p:'review',k:'worried',b:'n_review'}];
const GP=[{p:'boy',q:'n_he',starter:1},{p:'girl',q:'n_she'},{p:'worried',q:'n_him'}];
const SW=[{c:'isla',faces:['calm','tired','excited']},{c:'leo',faces:['tired','worried']}];
const STATE0=()=>({expr:startFaces(),pg:null,
  dk:-1,dlab:[],                 // slide 2
  ln:-1,fr:0,                    // slide 3
  gi:0,gfr:0,starter:1,          // slide 4
  sr:0,sf:0,said:0,stars:0,      // slide 5
  six:0,sfr:0,third:0,           // slide 6
  rk:null,rfr:0});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Check the sound: press a step and make sure the student hears it.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Set the scene',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:0,
  say:'Zoe and Alex look at a picture book. "What are Zoe and Alex looking at?" "Look at the boy. How does he feel?" Accept any feeling word from Lesson 1.',does:'Names what they see and guesses a feeling.',goal:'Notices the feelings in the pictures.',
  br:[['Says "Book." / "Boy."','"Yes! A book. Look at the boy!"'],['Says "Tired."','"Yes! He feels tired!"'],['Says "Happy."','Accept it. "Hmm, look! Is he happy? He\'s yawning!"'],['No answer','Point to the boy and yawn.']],
  tips:['The pictures show the feelings. No words on screen.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'One picture at a time. "Look at this person. Calm. Can you say calm?" "Now look at this person. Tired. Can you say tired?" Then the review picture: "Is this person worried or excited?"',does:'Repeats calm and tired, remembers a Lesson 1 feeling.',goal:'Identifies calm and tired.',
  br:[['Says the word','Show the word. Next picture.'],['No answer','Say it naturally once more, wait.'],['Says "Sleepy."','Great idea! "Yes, sleepy. Tired!"']],
  tips:['Accept one word. Model the sound naturally. No long explanations.','The word appears only after the child tries.']},
 {n:3,title:'He feels, she feels',stage:'Stage 3 · Language in context · 4 min',min:4,slots:0,
  say:'Alex and Zoe talk about the book, one bubble at a time. Point to the boy: "How does he feel?" (He feels tired.) Point to the girl: "How does she feel?" (She feels calm.) Then swap roles.',does:'Says one sentence with He feels or She feels.',goal:'Uses He feels ___ / She feels ___.',
  br:[['Says "Tired."','"Yes! He feels tired."'],['Says "He feels tired."','Celebrate!'],['Says "She" for the boy','Point to the boy: "He. He feels tired."'],['No answer','Play the line again, show the frame.']],
  tips:['Point clearly: the boy for "he", the girl for "she".','No grammar explanation.']},
 {n:4,title:'Your turn',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:'Three pictures. The first has the starter "He feels…" Then less help. "How does he feel?" "How does she feel?" "Look at him. How does he feel?"',does:'Describes each picture.',goal:'Describes a boy and a girl with less support.',
  br:[['Says "Tired."','"Yes! He feels tired."'],['Mixes he and she','Point and model once. Don\'t stop the talk.'],['Full sentence','Celebrate. Next picture.'],['No answer','Show the starter, offer two choices.']],
  tips:['Starters are optional: you turn them on or off.']},
 {n:5,title:'Expression Switch',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'"Watch carefully!" Isla\'s face changes: calm, tired, excited. "Her face has changed. How does she feel now?" Then Leo: tired, worried. The next face comes only after the child speaks.',does:'Describes each new face.',goal:'Says He feels / She feels ___ for each face.',
  rules:'Rule: describe the face, then it changes.',
  br:[['Says the feeling','Star! Model the sentence, then change the face.'],['Says "She feels…"','Big praise!'],['No answer','"Is she tired or excited?" Wait.'],['Wrong feeling','"Look again!" Point to the eyes and mouth.']],
  tips:['Accept the feeling word, model the full sentence.']},
 {n:6,title:'Tell Zoe',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'Zoe can\'t see the pictures well. "Tell Zoe about this boy." (He feels tired.) "And what about this girl?" (She feels calm.) Zoe reacts. Stretch: a third picture (a worried boy).',does:'Describes the pictures for Zoe.',goal:'Describes two characters so Zoe understands.',
  br:[['Describes the boy','Zoe: "Oh! He feels tired!"'],['Describes the girl','Zoe: "That\'s right!"'],['One word','Zoe still reacts. Then model the sentence.'],['No answer','Point to the picture and yawn / smile calmly.']],
  tips:['A real exchange: Zoe needs the child\'s words. No choices.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"Today you described him as tired. Now tell me about her." Invite one last sentence.',does:'Describes the girl (She feels calm.)',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','Show the frame, then celebrate.']],
  tips:['Praise the talking, not just the right word.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Identifies calm and tired','Describes a boy: "He feels ___."','Describes a girl: "She feels ___."','Describes two characters with support'];
const WORD_LIST=['calm','tired','He feels ___.','She feels ___.'];
const GUIDE=[['"Tired!"','"Yes! He feels tired." Accept, expand.'],['"She feels tired" (for a boy)','Point: "He. He feels tired." Once, lightly.'],['"He tired."','"He feels tired!" Recast and move on.'],['"Sleepy" / "Quiet"','Great words! "Yes! She feels calm."'],['Silence or unsure','Offer two choices: "Tired or calm?"']];
const RECAP=[{f:['isla','calm'],t:'Calm'},{f:['leo','tired'],t:'Tired'},{k:'talk',t:'He feels / She feels'}];
const RECAP_STEPS=(c,N)=>[
  {l:'"Today you described him as tired."',f:()=>{set({rk:'boy',rfr:1});word('n_today');}},
  {l:'"Now tell me about her."',q:1,f:()=>{set({rk:'girl',rfr:0});word('n_nowher');}},
  {l:'They said it ✓ show "She feels calm."',f:()=>{set({rk:'girl',rfr:1});fire({t:'celebrate'});}},
  {l:'Not yet: model once, they try again',f:()=>word('m_she_calm')}];

/* ---------- student screen ---------- */
// A picture from the book. The girl is Isla's approved reading sprite (sitting, reading quietly).
function bpic(p,W,H){const P=PICS[p];if(P.read)return `<div class="scn" style="width:${W}px;height:${H}px"><img src="${POSE_DIR}isla_read.png" alt="" style="position:absolute;left:50%;bottom:0;height:${H}px;transform:translateX(-50%)"></div>`;
  return scene([[P.c,P.k]],null,W,H);}
function bigBook(add,x,y,w,h,o){o=o||{};add(`<div class="bookbig" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="pg${S.pg==='boy'?' hl':''}" style="left:18px;width:${w/2-36}px">${bpic('boy',w/2-60,h-60)}</div><div class="pg${S.pg==='girl'?' hl':''}" style="left:${w/2+18}px;width:${w/2-36}px">${bpic('girl',w/2-60,h-60)}</div></div>`);}
function recapStage(add,makeFig,cast,nm){
  artRoom(add);
  add(`<div class="title" style="left:60px;right:auto;text-align:left;font-size:56px;top:100px">Look what you can do!</div>`);
  add(icard(80,190,420,430,{html:bpic('boy',340,320),t:'tired',hl:S.rk==='boy'}));
  add(icard(540,190,420,430,{html:bpic('girl',340,320),t:'calm',hl:S.rk==='girl'}));
  [['isla','worried'],['zoe','excited'],['alex','cold']].forEach(([c,e],i)=>add(fp(c,e,110,{x:1010+i*125,y:200})));
  add(cFrame(S.rk==='boy'&&S.rfr?'He feels tired.':'He feels '+GAP+'.',660,{left:80,w:640,fs:44,a:S.rk==='boy'&&S.rfr}));
  add(cFrame(S.rk==='girl'&&S.rfr?'She feels calm.':'She feels '+GAP+'.',660,{left:720,w:640,fs:44,a:S.rk==='girl'&&S.rfr,q:S.rk==='girl'&&!S.rfr}));
  recapBadges(add);
}
function renderSlide(n,add,makeFig,cast,nm){
  artRoom(add);
  if(n===1){bigBook(add,450,170,700,420);makeFig('zoe',290,150,450,{pose:null});makeFig('alex',1330,150,450);}
  else if(n===2){
    makeFig('zoe',1440,150,420);
    const d=DISC[S.dk];
    if(d){const html=d.p==='review'?scene([['zoe','excited'],['isla','worried']],null,640,320):bpic(d.p,420,380);
      add(icard(d.p==='review'?300:420,150,d.p==='review'?760:560,560,{html,t:d.p==='review'?'worried / excited':d.k,nolab:!S.dlab.includes(S.dk),pop:'d'+S.dk,fs:52}));}
    else add(`<div class="idea" style="left:520px;top:380px">Look and listen!</div>`);
  }else if(n===3){
    bigBook(add,450,170,700,420);makeFig('alex',290,150,450);makeFig('zoe',1330,150,450);
    if(S.fr===1)add(cFrame('He feels '+GAP+'.',620,{q:1}));if(S.fr===2)add(cFrame('He feels tired.',620,{a:1}));
    if(S.fr===3)add(cFrame('She feels '+GAP+'.',620,{q:1}));if(S.fr===4)add(cFrame('She feels calm.',620,{a:1}));
  }else if(n===4){
    const g=GP[S.gi],P=PICS[g.p];
    add(icard(450,130,700,560,{html:bpic(g.p,560,460),nolab:1,pop:'g'+S.gi}));
    add(`<div class="stars" style="left:1240px;top:110px">${GP.map((x,i)=>`<i class="${i<S.gi||(i===S.gi&&S.gfr===2)?'on':''}">${STAR}</i>`).join('')}</div>`);
    if(S.gfr===2)add(cFrame(`${P.he} feels ${P.k}.`,720,{a:1}));
    else if(S.starter||S.gfr===1)add(cFrame(`${P.he} feels…`,720,{q:1}));
  }else if(n===5){
    const r=SW[S.sr];
    add(`<div class="title" style="top:96px;font-size:54px">Expression Switch</div>`);
    add(starsRow(S.stars,1240,104,{of:5}));
    add(`<div class="mom on" style="left:470px;top:190px;width:660px;height:560px;background:#FFF8F1">${fp(r.c,r.faces[S.sf],520,{x:64,y:16})}</div>`);
    add(`<div class="who" style="left:500px;top:210px">${CH[r.c].name}</div>`);
    if(S.said)add(cFrame(`${HEC(r.c)} feels ${r.faces[S.sf]}.`,780,{a:1}));
  }else if(n===6){
    makeFig('zoe',1420,150,460);
    add(icard(60,170,400,440,{html:bpic('boy',330,340),nolab:1,ok:S.six>=1,hl:S.sfr===1}));
    add(icard(500,170,400,440,{html:bpic('girl',330,340),nolab:1,ok:S.six>=2,hl:S.sfr===2}));
    if(S.third)add(icard(940,170,320,440,{html:bpic('worried',260,300),nolab:1,hl:S.sfr===3,ok:S.six>=3,pop:'third'}));
  }
}

/* ---------- teacher panel ---------- */
function onAct(a){}
function onDone(m){}
const DIA=[['alex','lookhim','boy'],['zoe','hetired','boy'],['alex','andher','girl'],['zoe','shecalm','girl'],['alex','reading','girl']];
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
    {l:'One line at a time (only the current bubble shows)',btns:DIA.map(([cc,k,p],i)=>({t:`${CH[cc].name}: ${LINES[k].t}`,on:S.ln===i,f:()=>{set({ln:i,pg:p,fr:0});sayLine(cc,k);}}))},
    {l:'Point to the boy: "How does he feel?" (frame)',q:1,f:()=>{set({pg:'boy',fr:1});word('n_he');}},
    {l:'They said it ✓ "He feels tired."',f:()=>{set({fr:2});fire({t:'celebrate'});}},
    {l:'Point to the girl: "How does she feel?" (frame)',q:1,f:()=>{set({pg:'girl',fr:3});word('n_she');}},
    {l:'They said it ✓ "She feels calm."',f:()=>{set({fr:4});fire({t:'celebrate'});}},
    {l:'Not yet: model once, they try again',btns:[{t:'▶ He feels tired.',f:()=>word('m_he_tired')},{t:'▶ She feels calm.',f:()=>word('m_she_calm')}]},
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
    {l:'Zoe: "I can\'t see the pictures very well. Can you tell me about them?"',q:1,f:()=>sayLine('zoe','cantsee')},
    {l:'"Tell Zoe about this boy."',q:1,f:()=>{set({sfr:1});word('n_tellboy');},m:'He feels tired.'},
    {l:'They told her ✓ Zoe: "Oh! He feels tired!"',f:()=>{set({six:Math.max(S.six,1)});sayLine('zoe','oh_tired');}},
    {l:'"And what about this girl?"',q:1,f:()=>{set({sfr:2});word('n_tellgirl');},m:'She feels calm.'},
    {l:'They told her ✓ Zoe: "That\'s right!"',f:()=>{set({six:Math.max(S.six,2)});fire({t:'celebrate'});sayLine('zoe','right');}},
    {l:'Stretch: a third picture (worried boy)',on:!!S.third,f:()=>{set({third:1,sfr:3});word('n_tellthird');}},
    {l:'They told her ✓ Zoe: "Oh! He feels worried!"',f:()=>{set({six:3});sayLine('zoe','oh_worried');}}];
  return[];
}
