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
const STATE0=()=>({hl:null,order:N12.slice(),done:[],fav:null,nowords:false,pick:null,showCh:false,showFr:false,
  asking:null,ages:{},fr:0,target:null,picked:null,popped:[],stars:0,round:0,swap:false,me:null,picks:[],ex:0,age:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read each speech bubble aloud (it shows in yellow on this panel). To use computer voices, switch Character voices to On at the bottom.','The student\'s name carries over from earlier lessons. Check it at the top.']},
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
  {l:`${N}: "How old are you?"`,q:1,f:()=>{set({ex:1});sayLine(c,'howold');}},
  {l:'Child answers: their number',btns:N12.map(n=>({t:String(n),on:S.age===n,f:()=>set({age:n,ex:2})}))},
  {l:`Child asks back. ${N}: "I'm ${NUMW[AGE[c]]}."`,f:()=>{set({ex:3});sayLine(c,'im'+AGE[c]);}}];
function pickRecap(n){let p=S.picks.includes(n)?S.picks.filter(x=>x!==n):S.picks.concat([n]);if(p.length>3)p=p.slice(-3);set({picks:p});if(p.includes(n))word('num_'+n);}

/* ---------- student screen ---------- */
function recapStage(add,makeFig,cast,nm){
  add(`<div class="title" style="left:440px;right:auto;text-align:left;font-size:56px">Look what you can do!</div>`);
  makeFig(cast[0],230,150,470);
  N12.forEach((n,i)=>add(nTile(n,440+(i%6)*140,200+Math.floor(i/6)*140,124,124,{hl:S.picks.includes(n),star:S.picks.includes(n),word:false,attr:`data-act="pk:${n}"`})));
  if(S.ex>=1)add(cFrame('How old are you?',500,{q:1,left:440,w:1300}));
  if(S.ex>=2)add(cFrame(`I'm ${S.age?NUMW[S.age]:GAP}.`,600,{a:1,left:440,w:1300}));
  RECAP.forEach((b,i)=>{const on=S.badges.includes(i);add(objHtml(b.k,1380,160+i*200,120,{card:1,h:120,col:b.col,hl:on,dim:!on,pop:on}));if(on)add(`<div class="idea" style="left:1300px;top:${292+i*200}px;font-size:22px;width:280px;text-align:center;white-space:normal;padding:2px 8px">${T(b.t)}</div>`);});
}
function renderSlide(n,add,makeFig,cast,nm){
  if(n===1){
    add(bunting());
    N12.forEach((k,i)=>add(nBalloon(k,40+i*128,170+(i%2)*70,118,{float:1,hl:S.hl==='all'||S.hl===k,attr:`data-act="b:${k}"`})));
    cast.forEach((c,i)=>makeFig(c,260+i*360,150,390));
  }else if(n===2){
    add(bunting());makeFig(cast[0],230,150,480);
    S.order.forEach((k,i)=>add(nTile(k,470+(i%4)*250,190+Math.floor(i/4)*175,220,158,{hl:S.hl===k,done:S.done.includes(k),star:S.fav===k,word:!S.nowords,attr:`data-act="n:${k}"`})));
  }else if(n===3){
    makeFig(cast[0],400,150,520);makeFig(cast[1],1200,150,520);
    if(S.showCh)[5,6,7,8].forEach((k,i)=>add(`<div class="nchip${S.pick===k?' on':''}" style="left:${660+(i%2)*150}px;top:${250+Math.floor(i/2)*150}px" data-act="c:${k}">${k}</div>`));
    if(S.showFr||S.pick)add(cFrame(`I'm ${S.pick?NUMW[S.pick]:GAP}.`,770,{a:!!S.pick}));
  }else if(n===4){
    const pos=[440,1160];
    cast.forEach((c,i)=>{makeFig(c,pos[i],150,480);const a=S.ages[c];
      add(`<div class="agec${a?(a===AGE[c]?' ok':''):' q'}${S.asking===c&&!a?' on':''}" id="age_${c}" style="left:${i?pos[i]+140:pos[i]-290}px;top:200px">${a||'?'}</div>`);});
    [5,6,7,8].forEach((k,i)=>add(`<div class="nchip" style="left:${660+(i%2)*160}px;top:${300+Math.floor(i/2)*160}px" data-act="c:${k}">${k}</div>`));
    if(S.fr)add(cFrame(S.fr===1?'How old…?':'How old are you?',770,{q:1}));
  }else if(n===5){
    add(bunting());makeFig(cast[0],1480,150,330,{tag:false});
    N12.forEach((k,i)=>{const p=BPOS[i];add(nBalloon(k,p.x,p.y,150,{float:1,hl:S.picked===k,out:S.popped.includes(k),round:S.round,attr:`id="bal${k}" data-act="b:${k}"`}));});
    add(starsRow(S.stars,40,800,{of:12}));
    add(`<div class="idea" style="left:1150px;top:812px">${S.swap?'Your clue!':'Find it, say it, pop it!'}</div>`);
  }else if(n===6){
    makeFig(cast[0],300,150,460);makeFig(cast[1],760,150,460);
    const rows=[cast[0],cast[1],'me'];
    add(`<div class="board2" style="left:1010px;top:110px;width:560px;height:500px">${rows.map((c,i)=>{const me=c==='me';const a=me?S.me:S.ages[c];
      return `<div class="brow" style="top:${16+i*156}px">${me?`<div class="ph" style="display:grid;place-items:center">${STAR}</div>`:`<div class="ph"><img src="${faceImg(c)}" alt=""></div>`}<div class="nmx">${me?T(nm||'Me'):CH[c].name}</div><div class="agec${a?' ok':' q'}">${a||'?'}</div></div>`;}).join('')}</div>`);
    if(S.fr)add(cFrame(S.fr===1?'How old…?':'How old are you?',770,{q:1,left:60,w:1000}));
    if(S.showCh)N12.forEach((k,i)=>add(`<div class="nchip${S.me===k?' on':''}" style="left:${1010+(i%6)*94}px;top:${630+Math.floor(i/6)*96}px;width:84px;height:84px;font-size:46px;border-radius:20px" data-act="me:${k}">${k}</div>`));
  }
}
function afterRender(n){}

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
    {l:'Everyone waves. Isla: "Come and look!"',f:()=>{ORDER.forEach((x,i)=>setTimeout(()=>wave(x),i*250));setTimeout(()=>sayLine('isla','comelook'),900);}},
    {l:'You ask "What can you see?"',q:1,f:()=>word('n_see'),m:'Or say it yourself'},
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
    {l:`${nm(a)} asks ${nm(b)}: "How old are you?"`,q:1,f:()=>sayLine(a,'howold')},
    {l:`${nm(b)}: "I'm ${NUMW[AGE[b]]}."`,f:()=>sayLine(b,'im'+AGE[b])},
    {l:`${nm(b)} asks ${nm(a)}: "How old are you?"`,q:1,f:()=>sayLine(b,'howold')},
    {l:`${nm(a)}: "I'm ${NUMW[AGE[a]]}."`,f:()=>sayLine(a,'im'+AGE[a])},
    {l:`${nm(a)} asks the child: "How old are you?"`,q:1,f:()=>sayLine(a,'howold')},
    {l:'Help (only if needed)',btns:[{t:'Number choices',on:S.showCh,f:()=>set({showCh:!S.showCh})},{t:'"I\'m ___." frame',on:S.showFr,f:()=>set({showFr:!S.showFr})}]},
    {l:'Child said a number (fills the frame)',btns:N12.map(k=>({t:String(k),on:S.pick===k,f:()=>set({pick:S.pick===k?null:k,showFr:true})}))},
    {l:`${nm(a)} reacts`,row:['metoo','cool','great'],c:a}];}
  if(n===4){return[
    {l:'Prompt the child',btns:cast.map(x=>({t:`"Ask ${nm(x)}."`,q:1,f:()=>{set({asking:x});word('n_ask_'+x);}}))},
    {l:'Show the question (if needed)',btns:[{t:'Hide',on:!S.fr,f:()=>set({fr:0})},{t:'"How old…?"',on:S.fr===1,f:()=>set({fr:1})},{t:'"How old are you?"',on:S.fr===2,f:()=>set({fr:2})}]},
    {l:'Child asked. The friend answers by voice only',btns:cast.map(x=>({t:`${nm(x)}: "I'm ${NUMW[AGE[x]]}."`,f:()=>{set({asking:x});sayLine(x,'im'+AGE[x],{nb:1});}}))},
    {l:'Child taps the number. Or place it for them',btns:cast.map(x=>({t:`${nm(x)} is ${AGE[x]}`,on:S.ages[x]===AGE[x],f:()=>{const ages=Object.assign({},S.ages);ages[x]=AGE[x];set({ages});}}))},
    {l:'Then: "Now ask me!" Answer with your own age.',note:'Expand "How old?" into "How old are you?" before you answer.'},
    {l:'Start again',f:()=>set({ages:{},asking:null,fr:0})}];}
  if(n===5){const left=N12.filter(k=>!S.popped.includes(k));const rnd=()=>{const k=left[Math.floor(Math.random()*left.length)];if(k)clue(k);};return[
    {l:S.swap?'Child gives the clue. You find it':'Give a clue: "Find …"',btns:[{t:'Random clue',hot:1,f:rnd}].concat(left.map(k=>({t:String(k),on:S.target===k,f:()=>S.swap?set({target:k,picked:k}):clue(k)})))},
    {l:S.picked?`Picked: ${S.picked}${S.target?(S.picked===S.target?' ✓ matches the clue':` (clue was ${S.target})`):''}`:'Waiting for the child to tap a balloon',note:S.picked?'Ask "What number?" and wait for the word.':'They tap a balloon on their screen.'},
    {l:'You ask "What number?"',q:1,f:()=>word('n_whatnum')},
    {l:'They said it: Pop! ★',f:popIt},
    {l:'Not yet: play the number, they try again',f:()=>{const k=S.picked||S.target;if(k)word('num_'+k);},m:(S.picked||S.target)?`Plays "${NUMW[S.picked||S.target]}"`:''},
    {l:'Not that one: "Listen again"',f:()=>{if(S.picked)fire({t:'shake',sel:'#bal'+S.picked});set({picked:null});if(S.target)word('find_'+S.target);}},
    {l:'Swap roles (child gives the clue)',f:()=>set({swap:!S.swap,picked:null,target:null}),on:S.swap},
    {l:'New round: all balloons back',f:()=>set({popped:[],picked:null,target:null,round:S.round+1})}];}
  if(n===6){const [a,b]=cast;return[
    {l:'Question starter (only if needed)',btns:[{t:'Hide',on:!S.fr,f:()=>set({fr:0})},{t:'"How old…?"',on:S.fr===1,f:()=>set({fr:1})},{t:'"How old are you?"',on:S.fr===2,f:()=>set({fr:2})}]},
    {l:'Child asked. The friend answers (fills the board)',btns:[a,b].map(x=>({t:`${nm(x)}: "I'm ${NUMW[AGE[x]]}."`,on:S.ages[x]===AGE[x],f:()=>{const ages=Object.assign({},S.ages);ages[x]=AGE[x];set({ages});sayLine(x,'im'+AGE[x]);}}))},
    {l:'A friend asks the child: "How old are you?"',btns:[a,b].map(x=>({t:nm(x),q:1,f:()=>sayLine(x,'howold')}))},
    {l:'Child\'s answer (pretend is fine)',btns:[{t:S.showCh?'Hide numbers':'Child taps a number',on:S.showCh,f:()=>set({showCh:!S.showCh})}].concat(N12.map(k=>({t:String(k),on:S.me===k,f:()=>set({me:k})})))},
    {l:'React',btns:[a,b].map(x=>[['metoo','Me too!'],['cool','Cool!']].map(([k,t])=>({t:`${nm(x)}: ${t}`,f:()=>sayLine(x,k)}))).reduce((p,q)=>p.concat(q),[])},
    {l:'Clear the board',f:()=>set({ages:{},me:null,fr:0})}];}
  return[];
}
