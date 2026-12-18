// SEARCH: An interactive online English lesson for young children: zoo animals (monkey, elephant, tiger, bear, kangaroo, penguin), What's this? It's a monkey. I like monkeys., a peek-a-boo zoo, a Zoo Guess Who game where the child names the animal before it is revealed, a dream zoo challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u6l1',title:"Meet the Zoo Animals",num:1};
const ANIS=ANI1;
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  whatsthis:{t:"What's this?",q:1},look:{t:'Look!',f:'excited'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_whatsthis:{t:"What's this?",q:1,who:'narr'},n_guess:{t:'What do you think it is?',q:1,who:'narr'},
  n_which:{t:'Which animals do you like?',q:1,who:'narr'},n_tell:{t:'Tell me about your zoo.',q:1,who:'narr'},n_welcome:{t:'Welcome to the zoo!',who:'narr'},
};
ANIS.forEach(k=>{
  LINES['its_'+k]={t:`It's ${AW(k)}.`,r:1,f:'happy'};LINES['like_'+k]={t:`I like ${PLW(k)}.`,r:1,f:'excited'};LINES['wow_'+k]={t:`Wow! ${CAPW(AW(k))}!`,f:'surprised'};
  LINES['w_'+k]={t:k,who:'narr'};LINES['find_'+k]={t:`Find the ${k}.`,q:1,who:'narr'};
  LINES['m_its_'+k]={t:`It's ${AW(k)}.`,who:'narr'};LINES['m_like_'+k]={t:`I like ${PLW(k)}.`,who:'narr'};
});
const LINE_ORDER=['hello','whatsthis','its_monkey','like_monkey','look','wow','cool','great','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['zoe'],2:['isla'],3:['isla','alex'],4:['leo'],5:['zoe'],6:['alex'],7:['isla'],8:['isla','alex','leo','zoe']};
// Zoo Guess Who: the part of each animal you see first (percent of the drawing).
const PEEK={monkey:[50,30],elephant:[88,74],tiger:[55,46],bear:[76,32],kangaroo:[52,10],penguin:[50,42]};
const ZOOMS=[3.4,2.2,1.5,1];
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,bush:{},quiz:0,clue:null,res:null,rv:0,
  m:'monkey',mfr:0,who:'tiger',wfr:0,pair:['lion','bear'],
  gk:pick(ANIS),gz:0,gst:0,stars:0,gdone:[],
  dz:[],said:[],dfr:0,rk:'penguin',rfr:0});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Welcome to the zoo',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'"Welcome to the zoo! What can you see?" Animals are hiding behind the bushes. The child guesses, then taps a bush to see.',does:'Guesses, points or names an animal.',goal:'Curious about the zoo animals.',
  br:[['Names an animal','"Yes! A monkey!" Open that bush.'],['Names it in their language','"Yes! In English: monkey!"'],['Points or taps','Open the bush and play the word.'],['No answer','"Look! Ears! What is it?" Open one together.']],
  tips:['Don\'t teach yet. Just guess and meet the animals.']},
 {n:2,title:'Zoo animals',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Play each word and do a gesture (monkey: scratch, elephant: trunk arm). Then mix it up: "Find the tiger." The words hide, so the child must listen. They find it and say the word.',does:'Listens, copies the gesture, finds and names the animal.',goal:'Recognizes and says the six animal words.',
  br:[['Finds it and says it','"Yes! Tiger!" Next clue.'],['Finds it, says nothing','"What\'s this?" Wait for the word.'],['Finds the wrong one','"That\'s a bear. Find the tiger."'],['Does the gesture only','Great! "And the word?" Wait.']],
  tips:['Gestures help the word stick. Do them together.']},
 {n:3,title:"What's this?",stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Isla and Alex talk at the zoo: "What\'s this?" "It\'s a monkey. I like monkeys." "Me too!" Then a second animal with another answer: "Wow! A bear!"',does:'Listens, then answers "It\'s a ___."',goal:'Hears "What\'s this?" "It\'s a ___." "I like ___."',
  br:[['Says "Monkey."','"It\'s a monkey!" Show the frame.'],['Says the full sentence','Celebrate. Next animal.'],['Says "Me too!"','Real talk! Smile and go on.'],['No answer','Play the model again, then the frame.']],
  tips:['Two examples, then hand it over.','"I like monkeys." Accept "I like monkey."']},
 {n:4,title:'Your turn',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'An animal pops up. Leo: "What\'s this?" The child answers. Then two animals: "Which one do you like?" The child chooses: "I like ___." Then swap: the child asks "What\'s this?"',does:'Answers, chooses a favorite, then asks.',goal:'Says "It\'s a ___." and "I like ___." by choice.',
  br:[['Says "Tiger!"','"Yes! It\'s a tiger!" Expand it.'],['Says "Tiger. Like."','"You like tigers! Me too!"'],['Asks "What\'s this?"','Leo answers at once. Praise the question.'],['No answer','Give two choices: "A tiger or a bear?"']],
  tips:['No animal facts needed. Any favorite is right.']},
 {n:5,title:'Zoo Guess Who',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'An animal hides behind the round window. The child sees only a small part. "What\'s this?" The child guesses out loud. Every spoken guess opens the window a bit more. The right answer shows the animal and earns a star.',does:'Looks and guesses: "It\'s a ___!"',goal:'Names an animal before it is revealed.',
  rules:'Rule: say a guess to see more. Tapping does nothing.',
  br:[['Guesses right','Reveal! Star!'],['Guesses wrong','"Hmm, let\'s see more!" Peek bigger. Praise the guess.'],['Taps, says nothing','The window shakes. "What\'s this?" Wait.'],['Says only "tiger"','Star! Then model "It\'s a tiger."']],
  tips:['A wrong guess is still English. Always praise it.','6 stars finishes the game.']},
 {n:6,title:'My Dream Zoo',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'"Which animals do you like?" The child chooses three for their dream zoo and tells you why: "I like lions." React to each choice, then ask about one: "What\'s this?"',does:'Chooses three animals and says why.',goal:'Shares choices: "I like ___." Talks about their own zoo.',
  br:[['Says "I like lions."','"Lions! Cool! Me too!"'],['Names only','"You like elephants!" Show the frame.'],['Says a different animal','Great! Accept it. "Is it in your zoo?"'],['Asks you','Answer with your own favorite.']],
  tips:['Any three are fine. React to the choice, don\'t correct it.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'Point to an animal: "What\'s this?" The child answers and says one animal they like. Then they ask you "What\'s this?" Praise naming and sharing.',does:'Names an animal, says one like, asks a question.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the talking, not the answer choice.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes the six zoo animals','Names an animal: "It\'s a ___."','Asks "What\'s this?"','Says "I like ___."','Chooses and explains dream-zoo animals'];
const WORD_LIST=ANIS.concat(["What's this?","It's a ___.",'I like ___.']);
const GUIDE=GUIDE_U6;
const RECAP=[{k:'lion',t:'Named animals'},{k:'ask',t:'Asked "What\'s this?"'},{k:'like',t:'Said "I like…"'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Animal (or the child taps one)',btns:ANIS.map(k=>({t:k,on:S.rk===k,f:()=>set({rk:k,rfr:0})}))},
  {l:`${N}: "What's this?"`,q:1,f:()=>{set({rfr:1});sayL(c,'whatsthis');}},
  {l:'They answered ✓ show "It\'s a ___."',f:()=>set({rfr:2})},
  {l:'Frame "I like ___."',f:()=>set({rfr:3})},
  {l:'Child asks you: show "What\'s this?"',f:()=>set({rfr:1})}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);};
const SKY='#E6F4FF',GRASS='#A3D483';
const zcard=(k,x,y,w,h,o)=>bbCard(k,x,y,w,h,Object.assign({html:ZOO.svg(k),t:k},o||{}));
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,SKY,GRASS);
  add(bbFig(face(cast[0],'excited'),30,860,520));
  if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
  ANIS.forEach((k,i)=>add(zcard(k,520+(i%3)*300,160+Math.floor(i/3)*235,270,215,{on:S.rk===k,act:'rk:'+k,fs:38})));
  if(S.rfr===1)add(bbSent("What's this?"));
  if(S.rfr===2)add(bbSent(`It's ${T(AW(S.rk))}.`));
  if(S.rfr===3)add(bbSent(`I like ${GAP}.`));
}
const BUSH=ANIS.map((k,i)=>({x:60+(i%3)*390,y:170+Math.floor(i/3)*290}));
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,SKY,GRASS);
  if(n===1){
    BUSH.forEach((b,i)=>{const k=ANIS[i],open=!!S.bush[k];
      add(ani(k,b.x+40,open?b.y-20:b.y+70,220,{hl:S.hl===k,z:3,id:'b_'+k}));
      add(`<div style="position:absolute;left:${b.x}px;top:${b.y+110}px;width:300px;height:170px;z-index:4;transition:transform .6s;${open?'transform:translateY(70px) scale(.8);':''}cursor:pointer" data-act="bush:${k}"><svg viewBox="0 0 300 170" style="width:100%;height:100%"><path d="M20 160q-20-60 30-80q0-60 60-60q40-20 80 10q60-10 70 50q40 20 20 80z" fill="#3FA34D" stroke="#1A1A1A" stroke-width="6" stroke-linejoin="round"/><path d="M80 80q20-14 40 0M170 60q20-10 36 4" fill="none" stroke="#2C7A37" stroke-width="6" stroke-linecap="round"/></svg></div>`);});
    add(bbFig(face(cast[0],'happy'),1230,860,540));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],180));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),30,860,520));
    if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
    ANIS.forEach((k,i)=>add(zcard(k,420+(i%3)*390,150+Math.floor(i/3)*285,360,260,{on:S.hl===k,ok:S.res===k,hid:S.quiz&&!(S.res===k&&S.rv),id:'c_'+k,act:'c:'+k})));
  }else if(n===3){
    const [a,b]=cast;
    add(bbFig(face(a,'happy'),40,860,540)+bbFig(face(b,'happy'),1210,860,540));
    if(S.last[a])add(bbLit(S.last[a],40,160,{tx:80}));
    if(S.last[b])add(bbLitR(S.last[b],160));
    add(`<div class="encl on" style="left:520px;top:150px;width:560px;height:420px"></div>`);
    add(ani(S.m,580,170,440,{pop:'m'+S.m}));
    if(S.mfr===1)add(bbSent("What's this?"));
    if(S.mfr===2)add(bbSent(`It's ${T(AW(S.m))}.`));
    if(S.mfr===3)add(bbSent(`I like ${T(PLW(S.m))}.`));
    if(S.mfr===4)add(bbSent(`It's ${GAP}.`));
  }else if(n===4){
    add(bbFig(face(cast[0],'happy'),1290,860,520));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],160));
    if(!S.pair.length||S.wfr<3){add(`<div class="encl on" style="left:330px;top:150px;width:560px;height:440px"></div>`);add(ani(S.who,390,170,440,{pop:'w'+S.who}));}
    else S.pair.forEach((k,i)=>add(ani(k,160+i*460,170,380,{hl:S.hl===k,attr:`data-act="p:${k}"`,pop:'p'+k})));
    if(S.wfr===1)add(bbSent("What's this?"));
    if(S.wfr===2)add(bbSent(`It's ${T(AW(S.who))}.`));
    if(S.wfr===3)add(bbSent(S.hl?`I like ${T(PLW(S.hl))}.`:`I like ${GAP}.`));
  }else if(n===5){
    const z=ZOOMS[S.gz],f=PEEK[S.gk];
    add(`<div class="peekw" id="peek" style="left:330px;top:150px;width:560px;height:560px" data-act="peek"><div class="in" style="transform:translate(${(50-f[0])*(z-1)}%,${(50-f[1])*(z-1)}%) scale(${z})">${ZOO.svg(S.gk)}</div></div>`);
    add(bbStars(S.stars,6,960,150));
    if(S.gst===1)add(bbSent(`It's ${T(AW(S.gk))}!`));
    add(bbFig(face(cast[0],S.gst===1?'excited':'happy'),1300,860,440));
  }else if(n===6){
    [0,1,2].forEach(i=>{const k=S.dz[i];add(`<div class="encl${k&&S.said.includes(k)?' on':''}" style="left:${60+i*400}px;top:160px;width:370px;height:330px"></div>`);
      if(k)add(ani(k,115+i*400,180,260,{ok:S.said.includes(k),hl:S.hl===k,pop:'dz'+k,attr:`data-act="rm:${k}"`}));
      else add(`<div style="position:absolute;left:${215+i*400}px;top:270px;z-index:4;font:700 90px Fredoka,system-ui,sans-serif;color:#9AA8C2">${i+1}</div>`);});
    ANIS.forEach((k,i)=>add(ani(k,90+i*190,690,150,{dim:S.dz.includes(k),attr:`data-act="add:${k}"`})));
    if(S.dfr)add(bbPill(S.hl?`I like ${T(PLW(S.hl))}.`:`I like ${GAP}.`,515,46,60));
    add(bbFig(face(cast[0],'happy'),1330,860,400));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],370,{fs:34,right:1570}));
  }
}
function bbQ(){const n=SLIDES[S.slide].n;
  if(n===2&&S.clue)return{t:`Find the ${S.clue}.`,k:'ask'};
  if(n===5&&S.gst===0)return{t:"What's this?",k:'ask'};
  return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='bush'){const b=Object.assign({},S.bush);b[k]=true;set({bush:b,hl:k});word('w_'+k);}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else if(!S.quiz){set({hl:k});word('w_'+k);}}
  if(n===4&&t==='p')set({hl:k});
  if(n===5&&t==='peek')fire({t:'shake',sel:'#peek'}); // tapping alone never opens it
  if(n===6){if(t==='add'&&!S.dz.includes(k)&&S.dz.length<3)set({dz:S.dz.concat([k]),hl:k});if(t==='rm')set({dz:S.dz.filter(x=>x!==k),said:S.said.filter(x=>x!==k),hl:null});}
  if(n===7&&t==='rk')set({rk:k,rfr:0});
}
function onDone(m){}
function newGuess(){const left=ANIS.filter(k=>k!==S.gk);set({gk:pick(left),gz:0,gst:0});}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:'"Welcome to the zoo! What can you see?"',q:1,f:()=>{word('n_see');},m:'Accept guesses, pointing, any word'},
    {l:`${N}: "Look!"`,f:()=>sayL(c,'look')},
    {l:'Open a bush (or the child taps one) and play the word',btns:ANIS.map(k=>({t:k,on:!!S.bush[k],f:()=>{const b=Object.assign({},S.bush);b[k]=!b[k];set({bush:b,hl:b[k]?k:null});if(b[k])word('w_'+k);}}))},
    {l:`${N}: "Wow!"`,f:()=>sayL(c,'wow')},
    {l:'Hide them all again',f:()=>set({bush:{},hl:null})}];
  if(n===2)return[
    {l:'Play a word (lights it up)',btns:ANIS.map(k=>({t:'▶ '+k,on:S.hl===k,f:()=>{set({hl:k,clue:null,quiz:0});word('w_'+k);}}))},
    {l:'Mix it up: "Find the …" (words hide)',btns:[{t:'Random',hot:1,f:()=>{const k=pick(ANIS.filter(x=>x!==S.res));set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}}].concat(ANIS.map(k=>({t:k,on:S.clue===k,q:1,f:()=>{set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}})))},
    {l:S.clue?`Waiting: the clue is "${S.clue}"`:S.res?`Found: ${S.res} ✓ Now they say it`:'Give a clue',note:S.res?'"What\'s this?" Wait for the word.':'Wrong taps shake. Replay the clue if needed.'},
    {l:'"What\'s this?"',q:1,f:()=>word('n_whatsthis')},
    {l:'They said it ✓ show the word',f:()=>{if(S.res){set({rv:1});word('w_'+S.res);}}},
    {l:'Not yet: play the word, they try again',f:()=>{if(S.res)word('w_'+S.res);}},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3){const [a,b]=cast;return[
    {l:'Animal',btns:ANIS.map(k=>({t:k,on:S.m===k,f:()=>set({m:k,mfr:0})}))},
    {l:`▶ Play the talk: ${nm(a)} asks, ${nm(b)} answers`,q:1,f:()=>{set({mfr:1});(async()=>{const t=++seqTok;sayL(a,'whatsthis');await waitDone(a,'whatsthis');if(t!==seqTok)return;await wait(300);set({mfr:2});sayL(b,'its_'+S.m);await waitDone(b,'its_'+S.m);if(t!==seqTok)return;await wait(250);set({mfr:3});sayL(b,'like_'+S.m);await waitDone(b,'like_'+S.m);if(t!==seqTok)return;await wait(250);sayL(a,'metoo');})();}},
    {l:`Another answer: ${nm(b)} "Wow! ${CAPW(AW(S.m))}!"`,f:()=>{set({mfr:0});sayL(b,'wow_'+S.m);}},
    {l:'One line at a time',btns:[{t:`${nm(a)}: What's this?`,f:()=>{set({mfr:1});sayL(a,'whatsthis');}},{t:`${nm(b)}: It's…`,f:()=>{set({mfr:2});sayL(b,'its_'+S.m);}},{t:`${nm(b)}: I like…`,f:()=>{set({mfr:3});sayL(b,'like_'+S.m);}},{t:`${nm(a)}: Me too!`,f:()=>sayL(a,'metoo')}]},
    {l:`Child's turn: ${nm(a)} asks, frame "It's ___."`,q:1,f:()=>{set({mfr:4});sayL(a,'whatsthis');}},
    {l:'They said it ✓ show the full sentence',f:()=>set({mfr:2})},
    {l:'Not yet: model once, they try again',f:()=>{set({mfr:4});word('m_its_'+S.m);}}];}
  if(n===4)return[
    {l:'Animal in the frame',btns:[{t:'Random',hot:1,f:()=>set({who:pick(ANIS.filter(k=>k!==S.who)),wfr:0,hl:null})}].concat(ANIS.map(k=>({t:k,on:S.who===k,f:()=>set({who:k,wfr:0,hl:null})})))},
    {l:`${N}: "What's this?"`,q:1,f:()=>{set({wfr:1});sayL(c,'whatsthis');}},
    {l:'They answered ✓ show "It\'s a ___."',f:()=>set({wfr:2}),m:`"It's ${AW(S.who)}."`},
    {l:'Not yet: model once, they try again',f:()=>{set({wfr:1});word('m_its_'+S.who);}},
    {l:'Choose: two animals + "I like ___."',f:()=>set({pair:shuffle(ANIS).slice(0,2),wfr:3,hl:null})},
    {l:'"Which one do you like?" → they chose and said it',btns:S.pair.map(k=>({t:`I like ${PLW(k)}`,on:S.hl===k,f:()=>set({hl:k,wfr:3})}))},
    {l:`Swap: the child asks "What's this?" → ${N} answers`,f:()=>{set({wfr:2});sayL(c,'its_'+S.who);}}];
  if(n===5){const st=S.gst;return[
    {l:st===0?`Hidden: ${S.gk}. Waiting for a spoken guess`:`Shown: ${S.gk} ✓`,note:st===0?'Tapping the window only shakes it.':'Star given. Next animal!'},
    {l:'"What\'s this?"',q:1,f:()=>word('n_whatsthis')},
    {l:'Heard a wrong guess ✓ peek a bit more',f:()=>{if(S.gst===0)set({gz:Math.min(2,S.gz+1)});},m:`Now: ${['tiny','small','big'][S.gz]} peek`},
    {l:`They said "${S.gk}" ✓ show it + star`,f:()=>{if(S.gst!==0)return;set({gz:3,gst:1,stars:Math.min(6,S.stars+1),gdone:S.gdone.concat([S.gk])});fire({t:'celebrate'});word('m_its_'+S.gk);}},
    {l:'Not yet (no guess): "What do you think it is?"',f:()=>word('n_guess')},
    {l:'Next animal',hot:1,f:newGuess},
    {l:'New game',f:()=>set({stars:0,gdone:[],gk:pick(ANIS),gz:0,gst:0})}];}
  if(n===6)return[
    {l:'"Which animals do you like?"',q:1,f:()=>word('n_which')},
    {l:'Frame "I like ___." on/off',f:()=>set({dfr:S.dfr?0:1}),on:!!S.dfr},
    {l:`They said it ✓ (tap each animal they talk about)`,btns:S.dz.map(k=>({t:`I like ${PLW(k)}`,on:S.said.includes(k),f:()=>{set({said:tog(S.said,k),hl:k,dfr:1});if(!S.said.includes(k))fire({t:'celebrate'});}}))},
    {l:`${N} reacts with an own favorite`,btns:S.dz.map(k=>({t:`"I like ${PLW(k)}!"`,f:()=>sayL(c,'like_'+k)}))},
    {l:'"Tell me about your zoo."',q:1,f:()=>word('n_tell')},
    {l:'Add an animal for them (if they ask)',btns:ANIS.filter(k=>!S.dz.includes(k)).map(k=>({t:'+ '+k,f:()=>{if(S.dz.length<3)set({dz:S.dz.concat([k])});}}))},
    {l:'Empty the zoo',f:()=>set({dz:[],said:[],hl:null})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Welcome to the zoo! What can you see?'],2:['listen','Listen, find and say!'],3:['listen','What\'s this? Say "It\'s a…"'],4:['talk','What\'s this? Which one do you like?'],5:['play','What\'s this? Guess and say!'],6:['talk','Make your dream zoo! Tell me.'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
