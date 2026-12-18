// SEARCH: An interactive online English lesson for young children: numbers 1 to 12 at a birthday party, How old are you? I'm seven., number balloons, a listening and speaking balloon game, a birthday interview, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u3l1',title:"Birthday Numbers",num:1};
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  comelook:{t:'Come and look!',f:'happy'},
  howold:{t:'How old are you?',q:1},
  metoo:{t:'Me too!',f:'excited'},cool:{t:'Cool!',f:'excited'},wow:{t:'Wow!',f:'surprised'},great:{t:'Great!',f:'happy'},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_isee:{t:'I see balloons.',who:'narr'},
  n_fav:{t:"What's your favorite number?",q:1,who:'narr'},n_whatnum:{t:'What number?',q:1,who:'narr'},
  n_tap:{t:'Tap a number and say it.',who:'narr'},
};
N12.forEach(n=>{LINES['im'+n]={t:`I'm ${NUMW[n]}.`,r:1,f:'happy'};LINES['num_'+n]={t:NUMW[n],who:'narr'};LINES['find_'+n]={t:`Find ${NUMW[n]}.`,q:1,who:'narr'};});
ORDER.forEach(c=>{LINES['n_ask_'+c]={t:`Ask ${CH[c].name}.`,q:1,who:'narr'};});
const LINE_ORDER=['hello','comelook','howold','im6','im7','metoo','cool','wow','great','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla','alex','leo','zoe'],2:['isla'],3:['alex','isla'],4:['isla','alex'],5:['leo'],6:['leo','zoe'],7:['isla'],8:['isla','alex','leo','zoe']};
// Balloon positions for the game (slide 5), 12 balloons in 3 rows.
const BPOS=N12.map((n,i)=>({x:70+(i%6)*215+(Math.floor(i/6)%2)*60,y:150+Math.floor(i/6)*250}));
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,order:N12.slice(),done:[],fav:null,nowords:false,pick:null,showCh:false,showFr:false,
  asking:null,ages:{},fr:0,target:null,picked:null,popped:[],stars:0,round:0,swap:false,me:null,picks:[],ex:0,age:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Birthday scene',stage:'Stage 1 · Introduction · 2 min',min:2,slots:4,
  say:'"What can you see?" Accept pointing or a word. Then: "I see balloons."',does:'Points, or says a word ("balloons", a number).',goal:'Notices the balloons and numbers. Feels invited in.',
  br:[['Points','"Yes! Balloons! I see balloons." Say the number they point to.'],['Says a number','"Yes, seven! I see seven!"'],['Says "balloon"','"Yes! I see balloons." Move on.'],['No answer','Light up the balloons and model "I see balloons."']],
  tips:['Don\'t teach birthday words. The balloons are just the way in.']},
 {n:2,title:'Number discovery',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Play the numbers, then mix the order. "Tap a number and say it." End with "What\'s your favorite number?"',does:'Taps a number and says it. Chooses a favorite number.',goal:'Recognizes and says several numbers from 1 to 12.',
  br:[['Says the number','"Yes, nine!" Let them choose the next one.'],['Taps but says nothing','Play it, then point: "What number?"'],['Says the wrong number','"That\'s eight." Play it once. No "wrong".'],['Chooses a favorite','Star it: "Seven! Cool! I like seven too."']],
  tips:['Vary the order early so it isn\'t just counting.','Hide the words to make it harder for a strong student.']},
 {n:3,title:'How old are you?',stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Play both roles: "How old are you?" "I\'m seven." Then ask the child: "How old are you?" Offer numbers first if needed.',does:'Says a number, then "I\'m ___."',goal:'Answers "How old are you?" with "I\'m ___."',
  br:[['Says "Six."','"You\'re six! I\'m six." Then show the frame for "I\'m six."'],['Says "I\'m six."','Celebrate: "Me too!" or "Cool!"'],['Doesn\'t want to say','Fine. "Pretend! How old is Isla?" Never push for real details.'],['No answer','Show the number choices, then the frame.']],
  tips:['A pretend age is fine.','Numbers first, then the full sentence. Don\'t drill.']},
 {n:4,title:'Ask me',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:2,
  say:'"Ask Alex." When the child asks, Alex answers (only by voice). The child listens and taps the matching number. Then: "Now ask me!"',does:'Asks "How old are you?" and taps the number they hear.',goal:'Asks the age question with support and understands the answer.',
  br:[['Says "How old?"','"How old are you?" Show the question, then let Alex answer.'],['Asks the full question','Play the answer straight away. Praise the question.'],['Taps the wrong number','Replay the answer: "Listen!"'],['Asks you','Answer with your age (or a fun pretend one).']],
  tips:['The answer has no bubble here, so the child must listen.','Swap the characters with the menus to ask Leo or Zoe too.']},
 {n:5,title:'Balloon Number Pop',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'Give a clue: "Find seven." The child finds it and SAYS the number. "What number?" Pop it only after they say it.',does:'Listens, finds the balloon, says the number, then pops it.',goal:'Recognizes numbers by ear and says them.',
  rules:'Rule: find it, say it, pop it.',
  br:[['Finds it and says it','Pop! A star. Next clue.'],['Finds it, no word','"What number?" Wait. Pop when they say it.'],['Wrong balloon','"Listen again." Replay the clue.'],['Wants to give clues','Swap! They say "Find …", you find it.']],
  tips:['Reward listening and saying, not speed.','The stars count balloons popped together. There is no losing.']},
 {n:6,title:'Birthday Interview',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:2,
  say:'Let the child lead: they ask Leo and Zoe "How old are you?" Then the friends ask the child. Show the question starter only if needed.',does:'Asks two friends their age, then answers for themselves.',goal:'Leads a short exchange: asks twice and answers "I\'m ___."',
  br:[['Asks the question','The friend answers at once. Fill the board.'],['Just points at a friend','Show "How old…?" and wait.'],['Says "I\'m six" or "I\'m seven"','"Me too!" or "Cool!" Fill in their card.'],['Asks you too','Great initiative! Answer for real.']],
  tips:['The child decides who to ask first.','This is about asking, not counting.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"Choose three numbers. Say them!" Then one last exchange: "How old are you?" "I\'m ___." Let the child ask back.',does:'Says three numbers and completes one age exchange.',goal:'Celebrate one real success, like asking the age question. Record the assessment below.',
  br:[['Does it alone','"You asked by yourself!" Name it.'],['Needs help','One model, then celebrate.']],
  tips:['Praise something specific: "You asked Leo how old he is!"']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes several numbers 1 to 12','Finds a number from a spoken clue','Says an age phrase "I\'m ___."','Asks "How old are you?"','Leads the interview (asks two friends)'];
const WORD_LIST=['1 to 5','6 to 12',"I'm ___.",'How old are you?'];
const GUIDE=GUIDE_U3;
const RECAP=[{k:'balloon',col:'#EF8A68',t:'Said numbers'},{k:'ask',t:'Asked "How old are you?"'},{k:'check',t:'Said "I\'m ___."'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Child taps three numbers (or set them)',btns:N12.map(n=>({t:String(n),on:S.picks.includes(n),f:()=>pickRecap(n)}))},
  {l:`${N}: "How old are you?"`,q:1,f:()=>{set({ex:1});sayL(c,'howold');}},
  {l:'Child answers: their number',btns:N12.map(n=>({t:String(n),on:S.age===n,f:()=>set({age:n,ex:2})}))},
  {l:`Child asks back. ${N}: "I'm ${NUMW[AGE[c]]}."`,f:()=>{set({ex:3});sayL(c,'im'+AGE[c]);}}];
function pickRecap(n){let p=S.picks.includes(n)?S.picks.filter(x=>x!==n):S.picks.concat([n]);if(p.length>3)p=p.slice(-3);set({picks:p});if(p.includes(n))word('num_'+n);}

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);},seqL=bbSeq;
const WALL='#FFF1F6';
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL);
  add(bbFig(face(cast[0],'excited'),30,860,520));
  if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
  N12.forEach((n,i)=>add(nTile(n,400+(i%6)*170,180+Math.floor(i/6)*165,150,145,{hl:S.picks.includes(n),star:S.picks.includes(n),word:false,attr:`data-act="pk:${n}"`})));
  if(S.ex>=1)add(bbPill('How old are you?',530,48,400));
  if(S.ex>=2)add(bbSent(`I'm ${S.age?NUMW[S.age]:GAP}.`));
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALL);
  if(n===1){
    N12.forEach((k,i)=>add(nBalloon(k,40+i*128,160+(i%2)*60,118,{float:1,hl:S.hl==='all'||S.hl===k,attr:`data-act="b:${k}"`})));
    cast.forEach((c,i)=>{add(bbFig(face(c,'happy'),110+i*380,860,360));if(S.last[c])add(bbLit(S.last[c],80+i*380,410,{fs:34,tx:70}));});
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),30,860,520));
    if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
    S.order.forEach((k,i)=>add(nTile(k,390+(i%4)*290,170+Math.floor(i/4)*185,260,165,{hl:S.hl===k,done:S.done.includes(k),star:S.fav===k,word:!S.nowords,attr:`data-act="n:${k}"`})));
  }else if(n===3){
    const [a,b]=cast;
    add(bbFig(face(a,'happy'),60,860,540)+bbFig(face(b,'happy'),1250,860,540));
    if(S.last[a])add(bbLit(S.last[a],60,160,{tx:90}));
    if(S.last[b])add(bbLitR(S.last[b],160));
    if(S.showCh)[5,6,7,8].forEach((k,i)=>add(`<div class="nchip${S.pick===k?' on':''}" style="left:${660+(i%2)*160}px;top:${270+Math.floor(i/2)*160}px" data-act="c:${k}">${k}</div>`));
    if(S.showFr||S.pick)add(bbSent(`I'm ${S.pick?NUMW[S.pick]:GAP}.`));
  }else if(n===4){
    const [a,b]=cast;
    add(bbFig(face(a,'happy'),60,860,520)+bbFig(face(b,'happy'),1260,860,520));
    [[a,400],[b,1050]].forEach(([c,x])=>{const g=S.ages[c];add(`<div class="agec${g?(g===AGE[c]?' ok':''):' q'}${S.asking===c&&!g?' on':''}" id="age_${c}" style="left:${x}px;top:200px">${g||'?'}</div>`);});
    if(S.last[a])add(bbLit(S.last[a],40,160,{tx:90,fs:36}));
    [5,6,7,8].forEach((k,i)=>add(`<div class="nchip" style="left:${650+(i%2)*170}px;top:${280+Math.floor(i/2)*170}px" data-act="c:${k}">${k}</div>`));
    if(S.fr)add(bbSent(S.fr===1?'How old…?':'How old are you?'));
  }else if(n===5){
    N12.forEach((k,i)=>{const p=BPOS[i];add(nBalloon(k,p.x,p.y+10,150,{float:1,hl:S.picked===k,out:S.popped.includes(k),round:S.round,attr:`id="bal${k}" data-act="b:${k}"`}));});
    add(bbStars(S.stars,12,60,650));
    add(bbFig(face(cast[0],S.picked?'excited':'happy'),1360,860,460));
    if(S.last[cast[0]])add(bbLit(S.last[cast[0]],1120,330,{r:1,tx:90,fs:34}));
  }else if(n===6){
    const [a,b]=cast;
    add(bbFig(face(a,'happy'),40,860,400)+bbFig(face(b,'happy'),360,860,400));
    if(S.last[a])add(bbLit(S.last[a],20,370,{fs:30,tx:70}));
    if(S.last[b])add(bbLit(S.last[b],360,280,{fs:30,tx:70}));
    const rows=[a,b,'me'];
    add(`<div class="board2" style="left:720px;top:160px;width:560px;height:480px">${rows.map((c,i)=>{const me=c==='me';const g=me?S.me:S.ages[c];
      return `<div class="brow" style="top:${12+i*152}px">${me?`<div class="ph" style="display:grid;place-items:center">${STAR}</div>`:`<div class="ph"><img src="${faceImg(c)}" alt=""></div>`}<div class="nmx">${me?T(nm||'Me'):CH[c].name}</div><div class="agec${g?' ok':' q'}">${g||'?'}</div></div>`;}).join('')}</div>`);
    if(S.fr)add(bbPill(S.fr===1?'How old…?':'How old are you?',670,46,720));
    if(S.showCh)N12.forEach((k,i)=>add(`<div class="nchip${S.me===k?' on':''}" style="left:${1310+(i%2)*100}px;top:${160+Math.floor(i/2)*96}px;width:84px;height:84px;font-size:46px;border-radius:20px" data-act="me:${k}">${k}</div>`));
  }
}
function bbQ(){const n=SLIDES[S.slide].n;return n===5&&S.target&&!S.swap?{t:`Find ${NUMW[S.target]}.`,k:'ask'}:null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,v]=String(a.v).split(':'),k=+v;
  if(n===1&&t==='b'){set({hl:k});}
  if(n===2&&t==='n'){set({hl:k,done:S.done.includes(k)?S.done:S.done.concat([k])});word('num_'+k);}
  if(n===3&&t==='c')set({pick:k,showFr:true});
  if(n===4&&t==='c'){const c=S.asking;if(!c)return;const ages=Object.assign({},S.ages);
    if(k===AGE[c]){ages[c]=k;set({ages});fire({t:'celebrate'});}else fire({t:'shake',sel:'#age_'+c});}
  if(n===5&&t==='b'&&!S.popped.includes(k))set({picked:k});
  if(n===6&&t==='me')set({me:k});
  if(n===7&&t==='pk')pickRecap(k);
}
function onDone(m){}
function popIt(){if(!S.picked)return;set({popped:S.popped.concat([S.picked]),stars:S.stars+1,picked:null,target:null});}
function clue(k){set({target:k,picked:null});word('find_'+k);}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:'Everyone waves. Isla: "Come and look!"',f:()=>{ORDER.forEach((x,i)=>setTimeout(()=>wave(x),i*250));setTimeout(()=>sayL('isla','comelook'),900);}},
    {l:'"What can you see?"',q:1,f:()=>word('n_see'),m:'Or say it yourself'},
    {l:'Light up the balloons',f:()=>set({hl:S.hl==='all'?null:'all'}),on:S.hl==='all'},
    {l:'Model: "I see balloons."',f:()=>{set({hl:'all'});word('n_isee');}},
    ...(typeof S.hl==='number'?[{l:`Child points at ${S.hl}. Play "${NUMW[S.hl]}"`,f:()=>word('num_'+S.hl)}]:[])];
  if(n===2)return[
    {l:'Play a number (lights it up)',btns:S.order.map(k=>({t:String(k),on:S.hl===k,f:()=>{set({hl:k,done:S.done.includes(k)?S.done:S.done.concat([k])});word('num_'+k);}}))},
    {l:'Mix the order',btns:[{t:'Mix',f:()=>set({order:shuffle(N12),hl:null})},{t:'Back to 1 to 12',f:()=>set({order:N12.slice()})}]},
    {l:'"Tap a number and say it."',f:()=>word('n_tap')},
    {l:'"What\'s your favorite number?"',q:1,f:()=>word('n_fav')},
    {l:S.hl?`Star ${S.hl} as their favorite`:'Star their favorite (light it up first)',f:()=>{if(S.hl)set({fav:S.fav===S.hl?null:S.hl});},on:!!S.fav&&S.fav===S.hl},
    {l:`${N} reacts`,row:['cool','metoo','great']},
    {l:S.nowords?'Show the words again':'Hide the words (harder)',f:()=>set({nowords:!S.nowords}),on:S.nowords}];
  if(n===3){const [a,b]=cast;return[
    {l:`${nm(a)} asks ${nm(b)}: "How old are you?"`,q:1,f:()=>sayL(a,'howold')},
    {l:`${nm(b)}: "I'm ${NUMW[AGE[b]]}."`,f:()=>sayL(b,'im'+AGE[b])},
    {l:`${nm(b)} asks ${nm(a)}: "How old are you?"`,q:1,f:()=>sayL(b,'howold')},
    {l:`${nm(a)}: "I'm ${NUMW[AGE[a]]}."`,f:()=>sayL(a,'im'+AGE[a])},
    {l:`${nm(a)} asks the child: "How old are you?"`,q:1,f:()=>sayL(a,'howold')},
    {l:'Help (only if needed)',btns:[{t:'Number choices',on:S.showCh,f:()=>set({showCh:!S.showCh})},{t:'"I\'m ___." frame',on:S.showFr,f:()=>set({showFr:!S.showFr})}]},
    {l:'Child said a number (fills the frame)',btns:N12.map(k=>({t:String(k),on:S.pick===k,f:()=>set({pick:S.pick===k?null:k,showFr:true})}))},
    {l:`${nm(a)} reacts`,row:['metoo','cool','great'],c:a}];}
  if(n===4){return[
    {l:'Prompt the child',btns:cast.map(x=>({t:`"Ask ${nm(x)}."`,q:1,f:()=>{set({asking:x,cap:{t:`Ask ${nm(x)}.`,k:'ask'}});word('n_ask_'+x);}}))},
    {l:'Show the question (if needed)',btns:[{t:'Hide',on:!S.fr,f:()=>set({fr:0})},{t:'"How old…?"',on:S.fr===1,f:()=>set({fr:1})},{t:'"How old are you?"',on:S.fr===2,f:()=>set({fr:2})}]},
    {l:'Child asked. The friend answers by voice only',btns:cast.map(x=>({t:`${nm(x)}: "I'm ${NUMW[AGE[x]]}."`,f:()=>{set({asking:x});sayLine(x,'im'+AGE[x],{nb:1});}}))},
    {l:'Child taps the number. Or place it for them',btns:cast.map(x=>({t:`${nm(x)} is ${AGE[x]}`,on:S.ages[x]===AGE[x],f:()=>{const ages=Object.assign({},S.ages);ages[x]=AGE[x];set({ages});}}))},
    {l:'Then: "Now ask me!" Answer with your own age.',note:'Expand "How old?" into "How old are you?" before you answer.'},
    {l:'Start again',f:()=>set({ages:{},asking:null,fr:0})}];}
  if(n===5){const left=N12.filter(k=>!S.popped.includes(k));const rnd=()=>{const k=left[Math.floor(Math.random()*left.length)];if(k)clue(k);};return[
    {l:S.swap?'Child gives the clue. You find it':'Give a clue: "Find …"',btns:[{t:'Random clue',hot:1,f:rnd}].concat(left.map(k=>({t:String(k),on:S.target===k,f:()=>S.swap?set({target:k,picked:k}):clue(k)})))},
    {l:S.picked?`Picked: ${S.picked}${S.target?(S.picked===S.target?' ✓ matches the clue':` (clue was ${S.target})`):''}`:'Waiting for the child to tap a balloon',note:S.picked?'Ask "What number?" and wait for the word.':'They tap a balloon on their screen.'},
    {l:'"What number?"',q:1,f:()=>word('n_whatnum')},
    {l:'They said it: Pop! ★',f:popIt},
    {l:'Not yet: play the number, they try again',f:()=>{const k=S.picked||S.target;if(k)word('num_'+k);},m:(S.picked||S.target)?`Plays "${NUMW[S.picked||S.target]}"`:''},
    {l:'Not that one: "Listen again"',f:()=>{if(S.picked)fire({t:'shake',sel:'#bal'+S.picked});set({picked:null});if(S.target)word('find_'+S.target);}},
    {l:'Swap roles (child gives the clue)',f:()=>set({swap:!S.swap,picked:null,target:null}),on:S.swap},
    {l:'New round: all balloons back',f:()=>set({popped:[],picked:null,target:null,round:S.round+1})}];}
  if(n===6){const [a,b]=cast;return[
    {l:'Question starter (only if needed)',btns:[{t:'Hide',on:!S.fr,f:()=>set({fr:0})},{t:'"How old…?"',on:S.fr===1,f:()=>set({fr:1})},{t:'"How old are you?"',on:S.fr===2,f:()=>set({fr:2})}]},
    {l:'Child asked. The friend answers (fills the board)',btns:[a,b].map(x=>({t:`${nm(x)}: "I'm ${NUMW[AGE[x]]}."`,on:S.ages[x]===AGE[x],f:()=>{const ages=Object.assign({},S.ages);ages[x]=AGE[x];set({ages});sayL(x,'im'+AGE[x]);}}))},
    {l:'A friend asks the child: "How old are you?"',btns:[a,b].map(x=>({t:nm(x),q:1,f:()=>sayL(x,'howold')}))},
    {l:'Child\'s answer (pretend is fine)',btns:[{t:S.showCh?'Hide numbers':'Child taps a number',on:S.showCh,f:()=>set({showCh:!S.showCh})}].concat(N12.map(k=>({t:String(k),on:S.me===k,f:()=>set({me:k})})))},
    {l:'React',btns:[a,b].map(x=>[['metoo','Me too!'],['cool','Cool!']].map(([k,t])=>({t:`${nm(x)}: ${t}`,f:()=>sayL(x,k)}))).reduce((p,q)=>p.concat(q),[])},
    {l:'Clear the board',f:()=>set({ages:{},me:null,fr:0})}];}
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Look! What can you see?'],2:['listen','Tap a number and say it.'],3:['listen','How old are you? Say "I\'m…"'],4:['talk','Ask "How old are you?" Listen!'],5:['play','Find it, say it, pop it!'],6:['talk','Ask your friends: "How old are you?"'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
