// SEARCH: An interactive online English lesson for young children: park words (flower, tree, rock, river, hill, lake), What can you see? I can see a tree., a park scene with binoculars, a Park Detective game where a spoken answer to a clue reveals the picture, a build-your-own-park challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u5l1',title:"A Day at the Park",num:1};
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  whatsee:{t:'What can you see?',q:1},whatelse:{t:'What else?',q:1},look:{t:'Look!',f:'excited'},letsgo:{t:"Let's go to the park!",f:'excited'},
  see2:{t:'I can see a flower. What can you see?',q:1,f:'happy'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_whatsee:{t:'What can you see?',q:1,who:'narr'},n_whatelse:{t:'What else?',q:1,who:'narr'},n_tell:{t:'Tell me about your park.',q:1,who:'narr'},n_listen:{t:'Listen. What is it?',q:1,who:'narr'},
};
// Park Detective clues (simple words the child already knows; the answer word is never in the clue).
const CLUE={tree:"It's tall and green. Birds sit in it.",flower:"It's small and pink. It smells nice.",rock:"It's gray and hard.",
  river:"It's long and blue. The water goes and goes.",hill:"It's big and round. You can walk up it.",lake:"It's big and blue. Ducks swim in it."};
NATURE.forEach(k=>{
  LINES['see_'+k]={t:`I can see ${anA(k)}.`,r:1,f:'happy'};
  LINES['w_'+k]={t:k,who:'narr'};LINES['find_'+k]={t:`Find the ${k}.`,q:1,who:'narr'};LINES['m_'+k]={t:`I can see ${anA(k)}.`,who:'narr'};
  LINES['clue_'+k]={t:CLUE[k],q:1,who:'narr'};
});
const LINE_ORDER=['hello','letsgo','whatsee','whatelse','see_tree','see_lake','see2','look','wow','cool','great','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla'],2:['leo'],3:['leo','isla'],4:['zoe'],5:['alex'],6:['leo'],7:['isla'],8:['isla','alex','leo','zoe']};
const STATE0=()=>({hl:null,quiz:0,clue:null,res:null,rv:0,
  bin:'tree',fr:0,seen:[],mode:'rep',
  dk:null,dstate:0,found:[],
  mine:[],said:[],
  rk:null,rq:false});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read each speech bubble aloud (it shows in yellow on this panel). To use computer voices, switch Character voices to On at the bottom.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'At the park',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'Isla is at the park. "What can you see?" Accept pointing, names or any language. Tap things to light them up.',does:'Points, names things, guesses.',goal:'Curious about the park scene.',
  br:[['Says "tree"','"Yes! I can see a tree!"'],['Names something else (sun, path)','"Yes! The sun!" Accept it. No teaching yet.'],['Points','Light it up and play the word.'],['No answer','Isla: "Look!" Light up one thing.']],
  tips:['Don\'t teach yet. Just look and wonder together.']},
 {n:2,title:'Park words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Play each word (words show). Do a gesture for each. Then mix it up: "Find the river." The words hide, so the child must listen. They find it and say it.',does:'Listens, finds the picture and names it.',goal:'Recognizes and says the six park words.',
  br:[['Finds it and says it','"Yes! River!" Next clue.'],['Finds it, says nothing','"What can you see?" Wait for the word.'],['Finds the wrong one','"That\'s the lake. Find the river."'],['Mixes lake and river','Gesture: lake = round, river = long and wavy.']],
  tips:['Gestures help: tree = arms up, rock = fist, hill = arm arch, river = wavy hand, lake = big circle, flower = sniff.']},
 {n:3,title:'I can see…',stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'The binoculars move. Leo: "What can you see?" Isla: "I can see a tree." Second example turns the question back. Then the child\'s turn with the frame.',does:'Says "I can see a ___."',goal:'Hears and says "I can see a ___."',
  br:[['Says "Tree."','"I can see a tree!" Show the frame. Invite it.'],['Says the full sentence','Celebrate. Move the binoculars.'],['Says "I see tree."','"Yes! I can see a tree." Recast, move on.'],['No answer','Model once, then move the binoculars and try again.']],
  tips:['Two models only, then hand it over.','The binoculars make the child the looker.']},
 {n:4,title:'What else?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'First: light one thing, the child says "I can see a ___." Then Your choice: the child chooses anything and tells you. Keep asking "What else?" Then swap: the child asks Zoe.',does:'Chooses and says "I can see a ___." Asks "What can you see?"',goal:'Moves from repeating to choosing. Asks the question.',
  br:[['Names a new thing','"I can see a hill too! What else?"'],['Repeats the same thing','"Yes! And what else?" Point around.'],['Asks "What can you see?"','Zoe answers at once. Praise the question.'],['No answer','Offer a choice: "A rock or a lake?"']],
  tips:['Green ticks show everything they named.','Accept "two trees" or extra words. React to meaning.']},
 {n:5,title:'Park Detective',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'Play a clue ("It\'s gray and hard."). The child says what it is: "I can see a rock!" Only then the bush opens. Tapping does nothing.',does:'Listens to a clue and names the park thing.',goal:'Understands a clue and answers with the target phrase.',
  rules:'Rule: say it first, then it opens.',
  br:[['Says "I can see a rock!"','Open it! Star.'],['Says "Rock!"','Open it, then "I can see a rock!" Invite them to say it too.'],['Wrong guess','"Hmm! Listen again." Replay or show the shape.'],['No answer','Show the shape as a hint. Not yet = model and retry.']],
  tips:['Every answer is a speaking chance. Wrong guesses are fine.','6 stars finishes the game.']},
 {n:6,title:'My Park',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'The child builds a park with three things (they tap to add). Then "Tell me about your park." "What can you see?" "What else?" Ask about one thing.',does:'Chooses three things and describes the park.',goal:'Describes their own park: "I can see a ___."',
  br:[['Describes one thing','"Wow! What else?"'],['Describes all three','"Your park is great! I can see a lake too."'],['Asks you "What can you see?"','Answer about their park. Real exchange.'],['Only taps','"What can you see?" Wait. Offer a choice.']],
  tips:['Their park, their choice. Any three things.','Tap a thing in the panel when they describe it (green tick).']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"What can you see?" The child chooses one thing and answers. Then they ask you once. Praise looking and asking.',does:'Answers once, asks once.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the communication: "You told me what you can see!"']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes the six park words','Names a park thing: "tree", "lake"…','Says "I can see a ___."','Asks "What can you see?"','Describes three things in the challenge'];
const WORD_LIST=NATURE.concat(['What can you see?','I can see a ___.']);
const GUIDE=GUIDE_U5;
const RECAP=[{k:'tree',t:'Named park things'},{k:'lake',t:'Said "I can see a…"'},{k:'ask',t:'Asked "What can you see?"'}];
const RECAP_STEPS=(c,N)=>[
  {l:`${N}: "What can you see?"`,q:1,f:()=>{set({rq:true});sayLine(c,'whatsee');}},
  {l:'The child chose (or taps one)',btns:NATURE.map(k=>({t:k,on:S.rk===k,f:()=>set({rk:k})}))},
  {l:'Not yet: model it once',f:()=>{if(S.rk)word('m_'+S.rk);}},
  {l:'Child asks you: show "What can you see?"',f:()=>set({rq:!S.rq}),on:S.rq}];

/* ---------- student screen ---------- */
function scene(add,o){o=o||{};NATURE.forEach(k=>{const p=SPOT[k];add(pk(k,p.x,p.y,p.w,{h:p.h,hl:o.hl===k,ok:o.ok&&o.ok.includes(k),id:'s_'+k,attr:`data-act="p:${k}"`,svgx:'preserveAspectRatio="none"'}));});}
function recapStage(add,makeFig,cast,nm){
  parkBg(add,{sun:false});
  add(`<div class="title" style="left:440px;right:auto;text-align:left;font-size:56px">Look what you can do!</div>`);
  makeFig(cast[0],230,150,470);
  NATURE.forEach((k,i)=>add(pk(k,450+(i%3)*270,200+Math.floor(i/3)*230,200,{hl:S.rk===k,attr:`data-act="rk:${k}"`})));
  if(S.rq)add(cFrame('What can you see?',660,{q:1,left:450,w:1300,fs:48}));
  if(S.rk)add(cFrame(`I can see ${T(anA(S.rk))}.`,760,{a:1,left:450,w:1300,fs:48}));
  recapBadges(add);
}
function renderSlide(n,add,makeFig,cast,nm){
  parkBg(add);
  if(n===1){
    makeFig(cast[0],1400,150,480);
    scene(add,{hl:S.hl});
  }else if(n===2){
    makeFig(cast[0],1420,150,420);
    NATURE.forEach((k,i)=>add(wcard(k,70+(i%3)*400,130+Math.floor(i/3)*330,360,300,{hl:S.hl===k,ok:S.res===k,nolab:S.quiz&&!(S.res===k&&S.rv)})));
    if(S.clue)add(`<div class="idea" style="left:500px;top:800px;font-size:40px">Listen and find!</div>`);
  }else if(n===3){
    makeFig(cast[0],1290,150,420);makeFig(cast[1],1490,150,420);
    scene(add,{});
    const p=SPOT[S.bin],d=Math.max(p.w,p.h)+40;
    add(`<div style="position:absolute;left:0;top:84px;width:1240px;height:816px;overflow:hidden;z-index:5;pointer-events:none"><div class="binoc" style="left:${p.x+p.w/2-d/2}px;top:${p.y-84+p.h/2-d/2}px;width:${d}px;height:${d}px"></div></div>`);
    if(S.fr===1)add(cFrame(`I can see ${GAP}.`,720,{q:1,left:40,w:1180}));
    if(S.fr===2)add(cFrame(`I can see ${T(anA(S.bin))}.`,720,{a:1,left:40,w:1180}));
  }else if(n===4){
    makeFig(cast[0],1400,150,450);
    scene(add,{hl:S.hl,ok:S.seen});
    add(`<div class="idea" style="left:1230px;top:130px">${S.mode==='rep'?'Say it!':S.mode==='you'?'You choose!':'Ask '+T(CH[cast[0]].name)+'!'}</div>`);
    if(S.fr===1)add(cFrame(`I can see ${GAP}.`,740,{q:1,left:40,w:1180}));
    if(S.fr===2&&S.hl)add(cFrame(`I can see ${T(anA(S.hl))}.`,740,{a:1,left:40,w:1180}));
    if(S.fr===3)add(cFrame('What can you see?',740,{q:1,left:40,w:1180}));
    if(S.seen.length)add(starsRow(S.seen.length,1230,210,{of:6}));
  }else if(n===5){
    makeFig(cast[0],1460,150,330,{tag:false});
    add(`<div class="box5" style="left:330px;top:150px;width:620px;height:540px"></div>`);
    if(S.dk){const sil=S.dstate===1;add(`<div class="pp${sil?' sil':''}" style="left:390px;top:200px;width:500px;height:440px;z-index:4">${PK(S.dk,'preserveAspectRatio="xMidYMid meet"')}</div>`);}
    add(`<div class="fog${S.dstate>=1?' open':''}" id="fog" style="left:330px;top:150px;width:620px;height:540px" data-act="fog"><b>?</b></div>`);
    if(S.dk&&S.dstate<2)add(`<div class="idea" style="left:360px;top:720px;font-size:34px;max-width:900px;white-space:normal">👂 ${T(CLUE[S.dk])}</div>`);
    if(S.dstate===2)add(cFrame(`I can see ${T(anA(S.dk))}.`,720,{a:1,left:330,w:900,fs:50}));
    add(starsRow(S.found.length,1000,160,{of:6}));
    NATURE.forEach((k,i)=>{if(S.found.includes(k))add(pk(k,1000+(i%3)*130,280+Math.floor(i/3)*130,110,{ok:1}));});
  }else if(n===6){
    makeFig(cast[0],1450,150,420);
    add(`<div class="box5" style="left:50px;top:140px;width:1180px;height:540px;overflow:hidden;background:#BFE2FF"><div class="tl" style="top:6px">${T(nm?nm+"'s park":'My park')}</div><div style="position:absolute;left:0;right:0;bottom:0;height:300px;background:#9ED36A;border-top:5px solid #1A1A1A"></div></div>`);
    S.mine.forEach(k=>{const p=SPOT[k];add(pk(k,80+p.x*.8,150+(p.y-130)*.8,p.w*.8,{h:p.h*.8,hl:S.hl===k,ok:S.said.includes(k),pop:'mine'+k,attr:`data-act="rm:${k}"`,svgx:'preserveAspectRatio="none"'}));});
    if(!S.mine.length)add(`<div class="idea" style="left:420px;top:380px">Choose three things!</div>`);
    NATURE.forEach((k,i)=>add(pk(k,90+i*190,700,150,{dim:S.mine.includes(k),attr:`data-act="add:${k}"`})));
  }
}
function afterRender(n){}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='p'){set({hl:k});word('w_'+k);}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else{set({hl:k});word('w_'+k);}}
  if(n===3&&t==='p')set({bin:k,fr:0});
  if(n===4&&t==='p'){if(S.mode==='you')set({hl:k,fr:1});else set({hl:k});}
  if(n===5&&t==='fog')fire({t:'shake',sel:'#fog'}); // tapping never opens it: speaking does
  if(n===6){if(t==='add'&&!S.mine.includes(k)&&S.mine.length<3)set({mine:S.mine.concat([k])});if(t==='rm')set({mine:S.mine.filter(x=>x!==k),said:S.said.filter(x=>x!==k)});if(t==='p')set({hl:k});}
  if(n===7&&t==='rk')set({rk:k});
}
function onDone(m){}
function newClue(){const left=NATURE.filter(k=>!S.found.includes(k)&&k!==S.dk);const k=pick(left.length?left:NATURE);set({dk:k,dstate:0});word('clue_'+k);}
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:`${N}: "Let's go to the park!"`,f:()=>sayLine(c,'letsgo')},
    {l:'You ask "What can you see?"',q:1,f:()=>word('n_whatsee'),m:'Accept anything: pointing, names, any language'},
    {l:'Light up a thing and play the word',btns:NATURE.map(k=>({t:'▶ '+k,on:S.hl===k,f:()=>{set({hl:k});word('w_'+k);}}))},
    {l:`${N}: "Look!"`,f:()=>sayLine(c,'look')},
    {l:'Lights off',f:()=>set({hl:null})}];
  if(n===2)return[
    {l:'Play a word (lights it up)',btns:NATURE.map(k=>({t:'▶ '+k,on:S.hl===k&&!S.quiz,f:()=>{set({hl:k,clue:null,quiz:0});word('w_'+k);}}))},
    {l:'Mix it up: "Find the …" (words hide)',btns:[{t:'Random',hot:1,f:()=>{const k=pick(NATURE.filter(x=>x!==S.res));set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}}].concat(NATURE.map(k=>({t:k,on:S.clue===k,q:1,f:()=>{set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}})))},
    {l:S.clue?`Waiting: the clue is "${S.clue}"`:S.res?`Found: ${S.res} ✓ Now they say it`:'Give a clue',note:S.res?'"What can you see?" Wait for the word.':'Wrong taps shake. Replay the clue if needed.'},
    {l:'They said it ✓ show the word',f:()=>{if(S.res){set({rv:1});word('w_'+S.res);}}},
    {l:'Not yet: play the word, they try again',f:()=>{if(S.res)word('w_'+S.res);}},
    {l:'Replay the clue',f:()=>{if(S.clue)word('find_'+S.clue);}},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3){const A=S.cast[3][0],B=S.cast[3][1];return[
    {l:'Move the binoculars (or the child taps a thing)',btns:[{t:'Random',hot:1,f:()=>set({bin:pick(NATURE.filter(x=>x!==S.bin)),fr:0})}].concat(NATURE.map(k=>({t:k,on:S.bin===k,f:()=>set({bin:k,fr:0})})))},
    {l:`Model 1: ${nm(A)} "What can you see?" → ${nm(B)} "I can see ${anA(S.bin)}."`,f:()=>seqLines2([[A,'whatsee'],[B,'see_'+S.bin]])},
    {l:`Model 2 (other answer): ${nm(B)} "I can see a flower. What can you see?"`,f:()=>{set({bin:'flower',fr:0});seqLines2([[A,'whatsee'],[B,'see2']]);}},
    {l:`Child's turn: ${nm(A)} asks + frame "I can see ___."`,q:1,f:()=>{set({fr:1});sayLine(A,'whatsee');}},
    {l:'They said it ✓ show the full sentence',f:()=>{set({fr:2});fire({t:'celebrate'});},m:`"I can see ${anA(S.bin)}."`},
    {l:'Not yet: model once, they try again',f:()=>{set({fr:1});word('m_'+S.bin);}},
    {l:'Hide the frame',f:()=>set({fr:0})}];}
  if(n===4)return[
    {l:'Mode',btns:[{t:'1. Say it (you light it)',on:S.mode==='rep',f:()=>set({mode:'rep',fr:0,hl:null})},{t:'2. Your choice',on:S.mode==='you',f:()=>set({mode:'you',fr:0,hl:null})},{t:'3. Child asks',on:S.mode==='ask',f:()=>set({mode:'ask',fr:3,hl:null})}]},
    ...(S.mode==='rep'?[{l:`Light one + ${N}: "What can you see?"`,btns:NATURE.map(k=>({t:k,on:S.hl===k,q:1,f:()=>{set({hl:k,fr:1});sayLine(c,'whatsee');}}))}]:[]),
    ...(S.mode==='you'?[{l:`${N}: "What can you see?"`,q:1,f:()=>{set({fr:1,hl:null});sayLine(c,'whatsee');}},{l:`${N}: "What else?"`,q:1,f:()=>{set({fr:1,hl:null});sayLine(c,'whatelse');}},
      {l:'They named (tap it) ✓',btns:NATURE.map(k=>({t:k,on:S.seen.includes(k),f:()=>{set({hl:k,fr:2,seen:S.seen.includes(k)?S.seen:S.seen.concat([k])});}}))}]:[]),
    ...(S.mode==='rep'?[{l:'They said it ✓',f:()=>{if(S.hl)set({fr:2,seen:S.seen.includes(S.hl)?S.seen:S.seen.concat([S.hl])});}}]:[]),
    ...(S.mode==='ask'?[{l:`They asked ✓ ${N} answers (lights it up)`,f:()=>{const k=pick(NATURE);set({hl:k,fr:2});sayLine(c,'see_'+k);}},{l:'Show the question frame again',f:()=>set({fr:3,hl:null})}]:[]),
    {l:'Not yet: model once, they try again',f:()=>{if(S.mode==='ask')word('n_whatsee');else if(S.hl)word('m_'+S.hl);}},
    {l:'Clear ticks',f:()=>set({seen:[],hl:null,fr:0})}];
  if(n===5){const k=S.dk;return[
    {l:'Play a clue',btns:[{t:'New clue',hot:1,f:newClue}].concat(k?[{t:'↻ Replay',f:()=>word('clue_'+k)}]:[])},
    {l:!k?'Press New clue':S.dstate===0?`Answer: ${k}. Waiting for "I can see ${anA(k)}."`:S.dstate===1?`Shape showing (${k}). Waiting…`:`Opened: ${k} ✓`,note:k&&S.dstate<2?'Tapping the bush only shakes it.':''},
    {l:'Hint: show the shape',f:()=>{if(k&&S.dstate===0)set({dstate:1});}},
    {l:'They said it ✓ Open + star',f:()=>{if(!k||S.dstate===2)return;set({dstate:2,found:S.found.includes(k)?S.found:S.found.concat([k])});fire({t:'celebrate'});}},
    {l:'Not yet: model it, they try again',f:()=>{if(k)word('m_'+k);},m:k?`Plays "I can see ${anA(k)}."`:''},
    {l:'New game',f:()=>set({found:[],dk:null,dstate:0})}];}
  if(n===6)return[
    {l:'"Tell me about your park."',q:1,f:()=>word('n_tell')},
    {l:`${N}: "What can you see?" / "What else?"`,btns:[{t:'What can you see?',q:1,f:()=>sayLine(c,'whatsee')},{t:'What else?',q:1,f:()=>sayLine(c,'whatelse')}]},
    {l:`Described (${S.said.length}): tap each thing they describe`,btns:S.mine.map(k=>({t:k,on:S.said.includes(k),f:()=>{set({hl:k,said:tog(S.said,k)});if(!S.said.includes(k)&&S.said.length===2)fire({t:'celebrate'});}}))},
    {l:`${N} answers about the park ("I can see a …")`,btns:S.mine.map(k=>({t:k,f:()=>{set({hl:k});sayLine(c,'see_'+k);}}))},
    {l:'Add a thing for them (if they ask)',btns:NATURE.filter(k=>!S.mine.includes(k)).map(k=>({t:'+ '+k,f:()=>{if(S.mine.length<3)set({mine:S.mine.concat([k])});}}))},
    {l:'Empty the park',f:()=>set({mine:[],said:[],hl:null})}];
  return[];
}
// Two characters speak in turn.
async function seqLines2(pairs){const t=++seqTok;for(const [cc,k] of pairs){if(t!==seqTok)return;S.active=cc;sayLine(cc,k);await waitDone(cc,k);await wait(300);}}
