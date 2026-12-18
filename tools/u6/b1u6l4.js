// SEARCH: An interactive online English lesson for young children: animal actions (run, hop, swim, walk), Can kangaroos hop? Yes, they can. No, they can't. They can swim., moving zoo animals, an Animal Action Lab game where an animal moves only after a full spoken sentence, an animal report challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u6l4',title:"Animal Moves",num:4};
const ANIS=['tiger','kangaroo','penguin','elephant','snake','bear','monkey','lion','zebra','giraffe'];
const REPA={run:'tiger',hop:'kangaroo',swim:'penguin',walk:'elephant'}; // the animal that shows each move
// Can they? y = yes, n = no, ? = not clear: make it a pretend game choice (Jaypee's brief).
const ABL={tiger:{run:'y',walk:'y',swim:'y',hop:'?'},lion:{run:'y',walk:'y',swim:'?',hop:'?'},zebra:{run:'y',walk:'y',swim:'?',hop:'?'},giraffe:{run:'y',walk:'y',swim:'?',hop:'?'},
  elephant:{walk:'y',swim:'y',run:'?',hop:'n'},kangaroo:{hop:'y',run:'?',walk:'?',swim:'?'},penguin:{swim:'y',walk:'y',run:'?',hop:'?'},bear:{walk:'y',run:'y',swim:'y',hop:'?'},
  monkey:{walk:'y',run:'y',swim:'?',hop:'?'},snake:{swim:'y',run:'n',walk:'n',hop:'n'}};
const ABT=v=>v==='y'?'yes':v==='n'?'no':'pretend';
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  yes:{t:'Yes, they can.',r:1,f:'happy'},no:{t:"No, they can't.",r:1,f:'ok'},yeslook:{t:'Yes! Look!',f:'excited'},look:{t:'Look!',f:'excited'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_doing:{t:'What are they doing?',q:1,who:'narr'},n_which:{t:'What can they do?',q:1,who:'narr'},n_tell:{t:'Tell me about your animal.',q:1,who:'narr'},
  m_yes:{t:'Yes, they can.',who:'narr'},m_no:{t:"No, they can't.",who:'narr'},
};
MOVES.forEach(m=>{LINES['w_'+m]={t:m,who:'narr'};LINES['cmd_'+m]={t:CAPW(m)+'!',who:'narr'};LINES['tc_'+m]={t:`They can ${m}.`,r:1,f:'happy'};LINES['m_tc_'+m]={t:`They can ${m}.`,who:'narr'};});
ANIS.forEach(a=>MOVES.forEach(m=>{const P=CAPW(PLW(a));
  LINES[`can_${a}_${m}`]={t:`Can ${PLW(a)} ${m}?`,q:1};LINES[`n_can_${a}_${m}`]={t:`Can ${PLW(a)} ${m}?`,q:1,who:'narr'};
  LINES[`m_s_${a}_${m}`]={t:`${P} can ${m}.`,who:'narr'};LINES[`m_n_${a}_${m}`]={t:`${P} can't ${m}.`,who:'narr'};}));
const LINE_ORDER=['hello','can_kangaroo_hop','yes','no','tc_walk','yeslook','look','wow','cool','great','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['leo'],2:['isla'],3:['zoe','isla'],4:['zoe'],5:['alex'],6:['leo'],7:['zoe'],8:['isla','alex','leo','zoe']};
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,mv:null,hide:0,said:[],play:null,
  ma:'kangaroo',mm:'hop',mfr:0,mact:null,
  ga:'penguin',gm:'swim',gfr:0,gact:null,gpre:{},
  la:null,lane:null,lok:null,stars:0,lfr:0,
  ra:null,rows:[],rcan:'run',rcant:'hop',
  ka:'kangaroo',km:'hop',kfr:0});
const isYes=(a,m,pre)=>{const v=(pre&&pre[a+'_'+m])||ABL[a][m];return v==='y';};
const qT=(a,m)=>`Can ${PLW(a)} ${m}?`;
const LANE={run:'#E9B97A',hop:'#9ED36A',swim:'#8EC5F0',walk:'#F2D9A6'};

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Busy zoo',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'The animals are moving! "What can you see? What are they doing?" The child taps an animal to see it move. Accept any word or a gesture.',does:'Names animals, copies the moves.',goal:'Notices that animals move in different ways.',
  br:[['Names an animal','"Yes! The kangaroo! Look!" Tap it.'],['Copies the move','"Yes! Like this!" Do it too.'],['Says a move word','"Yes! It can hop!"'],['No answer','Tap one and do the move together.']],
  tips:['Stand up and move together. This is a moving lesson.']},
 {n:2,title:'Move words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Tap each card: the animal moves and the word plays. Do it together: run, hop, swim, walk. Then hide the words: an animal moves, the child says the word.',does:'Does the moves and says run, hop, swim, walk.',goal:'Recognizes and says run, hop, swim, walk.',
  br:[['Says the word','"Yes! Hop!" Show the word.'],['Does the move only','Great! "And the word?" Wait.'],['Mixes run and walk','Do both, slow and fast. Model once.'],['No answer','Play the word and move together.']],
  tips:['"Show me hop!" Let the child move before they speak.']},
 {n:3,title:'Can they?',stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Zoe: "Can kangaroos hop?" Isla: "Yes, they can." The kangaroo hops. Then: "Can elephants hop?" "No, they can\'t. They can walk." The elephant tries and shakes its head.',does:'Listens, nods or shakes, then answers.',goal:'Hears "Can ___?" "Yes, they can." "No, they can\'t."',
  br:[['Nods / shakes','"Yes, they can!" Show the frame.'],['Says "Yes."','"Yes, they can!" Model, accept it.'],['Laughs at the elephant','Great! "No, they can\'t!"'],['No answer','Play it again with a big nod or shake.']],
  tips:['Use a big nod for "Yes, they can." and a big head shake for "No, they can\'t."']},
 {n:4,title:'Your turn',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Zoe asks: "Can penguins swim?" The child answers. The animal tries the move. Then the child picks an animal and a move and asks Zoe.',does:'Answers, then asks "Can ___?"',goal:'Answers and asks with can / can\'t.',
  br:[['Says "Yes."','"Yes, they can! They can swim."'],['Says "Yes, they can."','Celebrate. Tap the animal to move.'],['Unsure (pretend)','"In our game, you choose!"'],['Asks "Can bears swim?"','Zoe answers. Praise the question.']],
  tips:['If you are not sure about an animal, make it a pretend choice, not a test.']},
 {n:5,title:'Animal Action Lab',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'The child taps an animal. It moves only after a full sentence: "Penguins can swim." or "Snakes can\'t walk." Then it shows the move (or shakes its head). Each full sentence earns a star.',does:'Chooses an animal and says a full sentence.',goal:'Says "___ can / can\'t ___." to make the animal move.',
  rules:'Rule: a full sentence makes the animal move.',
  br:[['Full sentence','It moves! Star.'],['Says "Penguin swim."','"Penguins can swim!" Model, they try again.'],['Taps, says nothing','The animal waits. "What can it do?"'],['Asks "Can lions hop?"','Answer, then let them say it.']],
  tips:['Pretend answers are OK (marked "pretend" on the teacher panel).','6 stars finishes the game.']},
 {n:6,title:'Animal Report',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'The child chooses an animal and gives a short report: "It\'s a lion. They can run. They can\'t hop. I like lions." Each line lights up as they say it. Ask one real question: "Can lions swim?"',does:'Chooses an animal and says 2 to 4 things about it.',goal:'Gives a short animal report with can / can\'t.',
  br:[['Says a line','Light it up. "Wow! What else?"'],['Asks you something','Answer! Real talk.'],['Says a wrong fact','"In your report, yes!" or ask "Can they?" gently.'],['Stops after one','Ask: "Can they swim?"']],
  tips:['Two lines is a good report. Don\'t require all four.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"Can kangaroos hop?" The child answers. Then they ask you one "Can ___?" question. Praise asking and answering.',does:'Answers and asks one can question.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise full answers: "Yes, they can."']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes run, hop, swim, walk','Answers "Yes, they can." / "No, they can\'t."','Asks "Can ___ ___?"','Says "They can ___." / "___ can\'t ___."','Gives a short animal report'];
const WORD_LIST=MOVES.concat(['Can ___?','Yes, they can.',"No, they can't.",'They can ___.']);
const GUIDE=GUIDE_U6;
const RECAP=[{k:'kangaroo',t:'Move words'},{k:'yes',t:'Answered can / can\'t'},{k:'ask',t:'Asked "Can…?"'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Animal',btns:ANIS.slice(0,6).map(a=>({t:a,on:S.ka===a,f:()=>set({ka:a,kfr:0})}))},
  {l:'Move',btns:MOVES.map(m=>({t:m+' ('+ABT(ABL[S.ka][m])+')',on:S.km===m,f:()=>set({km:m,kfr:0})}))},
  {l:`${N}: "${qT(S.ka,S.km)}"`,q:1,f:()=>{set({kfr:1});sayL(c,`can_${S.ka}_${S.km}`);}},
  {l:'They answered ✓ show the answer',f:()=>set({kfr:2})},
  {l:'Child asks you: show the question frame',f:()=>set({kfr:1})}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);};
const SKY='#E6F4FF',GRASS='#A3D483';
function lab(add){MOVES.forEach((m,i)=>{add(`<div class="lane${S.lane===m?' hl':''}" style="left:330px;top:${140+i*160}px;width:980px;height:140px;background:${LANE[m]}"><div class="ic">${ZOO.svg(REPA[m])}</div></div>`);});}
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,SKY,GRASS);
  add(bbFig(face(cast[0],'excited'),30,860,520));
  if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80,fs:36}));
  const yes=isYes(S.ka,S.km);
  add(ani(S.ka,620,170,380,{cls:S.kfr===2?(yes?'loop m-'+S.km:'m-no'):''}));
  if(S.kfr===1)add(bbSent(qT(S.ka,S.km)));
  if(S.kfr===2)add(bbSent(yes?'Yes, they can.':"No, they can't."));
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,SKY,GRASS);
  if(n===1){
    add(placeScene('water',880,380,340,[]));
    // Each animal has its own lane, so nobody runs into anybody (Marc 2026-12-18).
    const P={run:[40,540,200],hop:[560,240,230],swim:[920,420,190],walk:[520,500,260]};
    MOVES.forEach(m=>{const a=REPA[m],p=P[m];add(ani(a,p[0],p[1],p[2],{hl:S.hl===a,cls:S.play===m?'loop m-'+m:'',attr:`data-act="a:${m}"`,z:m==='swim'?3:5}));});
    add(`<div class="ani" style="left:880px;top:380px;width:340px;height:340px;z-index:4;clip-path:inset(70% 0 0 0);pointer-events:none"><div class="aw">${ZOO.svg('water')}</div></div>`);
    add(bbFig(face(cast[0],'happy'),1260,860,540));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],180));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),30,860,520));
    if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
    MOVES.forEach((m,i)=>add(`<div class="pcard${S.hl===m?' hl':''}${S.said.includes(m)?' ok':''}" style="left:${440+(i%2)*560}px;top:${150+Math.floor(i/2)*300}px;width:520px;height:280px;font-size:48px;background:${LANE[m]};overflow:hidden" data-act="mv:${m}"><div class="ani${S.mv===m?' loop m-'+m:''}" style="position:relative;left:auto;top:auto;width:180px;height:180px">${'<div class="aw">'+ZOO.svg(REPA[m])+'</div>'}</div>${S.hide&&!S.said.includes(m)?'<span style="visibility:hidden">·</span>':`<span>${m}</span>`}</div>`));
  }else if(n===3){
    const [a,b]=cast,yes=isYes(S.ma,S.mm);
    add(bbFig(face(a,'happy'),40,860,520)+bbFig(face(b,'happy'),1250,860,520));
    if(S.last[a])add(bbLit(S.last[a],40,160,{tx:80,fs:36}));
    if(S.last[b])add(bbLitR(S.last[b],160,{fs:38}));
    add(`<div class="lane" style="left:480px;top:170px;width:660px;height:400px;background:${LANE[S.mm]}"></div>`);
    add(ani(S.ma,640,210,320,{cls:S.mact==='go'?(yes?'loop m-'+S.mm:'m-no'):'',pop:'ma'+S.ma}));
    if(S.mfr===1)add(bbSent(qT(S.ma,S.mm)));
    if(S.mfr===2)add(bbSent(yes?'Yes, they can.':"No, they can't."));
    if(S.mfr===3)add(bbPill(`No, they can't. They can ${S.ma==='elephant'?'walk':Object.keys(ABL[S.ma]).find(m=>ABL[S.ma][m]==='y')}.`,630,48));
  }else if(n===4){
    const yes=isYes(S.ga,S.gm,S.gpre);
    add(bbFig(face(cast[0],'happy'),1290,860,520));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],160,{fs:36}));
    add(`<div class="lane" style="left:140px;top:170px;width:960px;height:400px;background:${LANE[S.gm]}"></div>`);
    add(ani(S.ga,400,200,340,{cls:S.gact==='go'?(yes?'loop m-'+S.gm:'m-no'):'',pop:'ga'+S.ga+S.gm}));
    if(S.gfr===1)add(bbPill(qT(S.ga,S.gm),610,50,140));
    if(S.gfr===2)add(bbPill(yes?`Yes, they can. They can ${S.gm}.`:"No, they can't.",610,50,140));
  }else if(n===5){
    lab(add);
    if(S.la&&S.lane){const i=MOVES.indexOf(S.lane);add(ani(S.la,520,140+i*160,140,{cls:S.lok==='y'?'loop m-'+S.lane:'m-no',z:6}));}
    else if(S.la)add(ani(S.la,720,300,220,{hl:1,pop:'la'+S.la,z:6}));
    ANIS.forEach((a,i)=>add(ani(a,30+(i%2)*140,140+Math.floor(i/2)*145,120,{dim:S.la===a,attr:`data-act="la:${a}"`})));
    add(bbStars(S.stars,6,830,780));
    add(bbFig(face(cast[0],'happy'),1340,860,380));
  }else if(n===6){
    add(`<div class="rep" style="left:380px;top:150px;width:920px;height:540px"></div>`);
    if(S.ra){add(ani(S.ra,410,190,300,{pop:'ra'+S.ra}));
      const R=[['name',S.ra,`It's ${AW(S.ra)}.`],['can',REPA[S.rcan],`They can ${S.rcan}.`],['cant','no',`They can't ${S.rcant}.`],['like','g_sorry',`I like ${PLW(S.ra)}.`]];
      R.forEach(([k,ic,t],i)=>add(`<div class="rep" style="border:0;box-shadow:none;background:none;left:740px;top:${180+i*120}px;width:550px;height:110px"><div class="row6${S.rows.includes(k)?'':' off'}" style="top:10px;left:0"><span class="ic">${ZOO.svg(ic)}</span>${T(t)}</div></div>`));}
    ANIS.forEach((a,i)=>add(ani(a,40+i*128,715,115,{hl:S.ra===a,attr:`data-act="ra:${a}"`})));
    add(bbFig(face(cast[0],'happy'),1340,860,380));
  }
}
function bbQ(){const n=SLIDES[S.slide].n;
  if(n===5&&S.la&&!S.lane)return{t:`What can ${PLW(S.la)} do?`,k:'ask'};
  if(n===5&&S.la&&S.lane&&S.lfr)return{t:`${CAPW(PLW(S.la))} ${S.lok==='y'?'can':"can't"} ${S.lane}.`,k:'praise'};
  if(n===6&&!S.ra)return{t:'Choose an animal!',k:'ask'};
  return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='a'){set({play:S.play===k?null:k,hl:REPA[k]});word('w_'+k);}
  if(n===2&&t==='mv'){set({mv:k,hl:k});if(!S.hide||S.said.includes(k))word('w_'+k);}
  if(n===5&&t==='la')set({la:k,lane:null,lok:null,lfr:0});
  if(n===6&&t==='ra')set({ra:k,rows:[],rcan:MOVES.find(m=>ABL[k][m]==='y')||'run',rcant:MOVES.find(m=>ABL[k][m]==='n')||'hop'});
  if(n===7&&t==='rk')set({ka:k,kfr:0});
}
function onDone(m){}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:'"What can you see? What are they doing?"',q:1,f:()=>{word('n_doing');}},
    {l:'Make an animal move (or the child taps one)',btns:MOVES.map(m=>({t:`${REPA[m]} (${m})`,on:S.play===m,f:()=>{set({play:S.play===m?null:m,hl:REPA[m]});word('w_'+m);}}))},
    {l:`${N}: "Look!"`,f:()=>sayL(c,'look')},
    {l:'Everyone stops',f:()=>set({play:null,hl:null})}];
  if(n===2)return[
    {l:'Play a word (the animal moves)',btns:MOVES.map(m=>({t:'▶ '+m,on:S.mv===m,f:()=>{set({mv:m,hl:m});word('w_'+m);}}))},
    {l:'"Show me!" (the child moves)',btns:MOVES.map(m=>({t:CAPW(m)+'!',f:()=>word('cmd_'+m)}))},
    {l:S.hide?'Words hidden: make one move, the child says it':'Hide the words',f:()=>set({hide:S.hide?0:1,said:[],mv:null,hl:null}),on:!!S.hide},
    {l:'Silent move (no word)',btns:MOVES.map(m=>({t:m,on:S.mv===m,f:()=>set({mv:m,hl:m})}))},
    {l:'They said it ✓ show the word',f:()=>{if(S.mv){set({said:S.said.concat([S.mv])});word('w_'+S.mv);}}},
    {l:'Not yet: play the word, they try again',f:()=>{if(S.mv)word('w_'+S.mv);}}];
  if(n===3){const [a,b]=cast,yes=isYes(S.ma,S.mm);return[
    {l:'Example',btns:[['kangaroo','hop'],['elephant','hop'],['penguin','swim'],['snake','walk']].map(([x,m])=>({t:qT(x,m),on:S.ma===x&&S.mm===m,f:()=>set({ma:x,mm:m,mfr:0,mact:null})}))},
    {l:`▶ ${nm(a)} asks, ${nm(b)} answers, the animal tries`,q:1,f:()=>{set({mfr:1,mact:null});(async()=>{const t=++seqTok;const q=`can_${S.ma}_${S.mm}`;sayL(a,q);await waitDone(a,q);if(t!==seqTok)return;await wait(300);set({mfr:2,mact:'go'});sayL(b,yes?'yes':'no');if(!yes){await waitDone(b,'no');if(t!==seqTok)return;await wait(250);const ok=MOVES.find(m=>ABL[S.ma][m]==='y');set({mfr:3});sayL(b,'tc_'+ok);}})();}},
    {l:`Another answer: ${nm(b)} "Yes! Look!"`,f:()=>{set({mfr:2,mact:'go'});sayL(b,'yeslook');},m:'Only for a "yes" example'},
    {l:`Child's turn: ${nm(a)} asks`,q:1,f:()=>{set({mfr:1,mact:null});sayL(a,`can_${S.ma}_${S.mm}`);}},
    {l:'They answered ✓ the animal tries + answer shows',f:()=>set({mfr:2,mact:'go'})},
    {l:'Not yet: model once, they try again',f:()=>word(yes?'m_yes':'m_no')}];}
  if(n===4){const v=S.gpre[S.ga+'_'+S.gm]||ABL[S.ga][S.gm];return[
    {l:'Animal',btns:[{t:'Random',hot:1,f:()=>set({ga:pick(ANIS),gm:pick(MOVES),gfr:0,gact:null})}].concat(ANIS.map(a=>({t:a,on:S.ga===a,f:()=>set({ga:a,gfr:0,gact:null})})))},
    {l:'Move',btns:MOVES.map(m=>({t:`${m} (${ABT(ABL[S.ga][m])})`,on:S.gm===m,f:()=>set({gm:m,gfr:0,gact:null})}))},
    ...(ABL[S.ga][S.gm]==='?'?[{l:'Pretend: the child decides',btns:[['y','Yes, they can'],['n',"No, they can't"]].map(([x,t])=>({t,on:v===x,f:()=>{const p=Object.assign({},S.gpre);p[S.ga+'_'+S.gm]=x;set({gpre:p});}}))}]:[]),
    {l:`${N}: "${qT(S.ga,S.gm)}"`,q:1,f:()=>{set({gfr:1,gact:null});sayL(c,`can_${S.ga}_${S.gm}`);}},
    {l:'They answered ✓ the animal tries',f:()=>set({gfr:2,gact:'go'}),m:v==='y'?'Yes, they can.':v==='n'?"No, they can't.":'Pretend: choose above'},
    {l:'Not yet: model once, they try again',f:()=>word(v==='y'?'m_yes':'m_no')},
    {l:`Swap: the child asks → ${N} answers`,f:()=>{set({gfr:2,gact:'go'});sayL(c,v==='y'?'yes':'no');}}];}
  if(n===5){const a=S.la;return[
    {l:a?`Animal: ${a}. Waiting for a full sentence`:'The child taps an animal',note:a?MOVES.map(m=>`${m}: ${ABT(ABL[a][m])}`).join(' · '):'Or pick one for them below.'},
    {l:'Pick for them',btns:ANIS.map(x=>({t:x,on:a===x,f:()=>set({la:x,lane:null,lok:null,lfr:0})}))},
    {l:'"What can they do?"',q:1,f:()=>word('n_which')},
    {l:'Full sentence ✓ "___ can ___." → it moves + star',btns:a?MOVES.map(m=>({t:`can ${m}`,on:S.lane===m&&S.lok==='y',f:()=>{set({lane:m,lok:'y',lfr:1,stars:Math.min(6,S.stars+1)});fire({t:'celebrate'});}})):[]},
    {l:'Full sentence ✓ "___ can\'t ___." → head shake + star',btns:a?MOVES.map(m=>({t:`can't ${m}`,on:S.lane===m&&S.lok==='n',f:()=>{set({lane:m,lok:'n',lfr:1,stars:Math.min(6,S.stars+1)});fire({t:'celebrate'});}})):[]},
    {l:'Not yet: model one sentence, they try again',btns:a?MOVES.map(m=>({t:ABL[a][m]==='n'?`${PLW(a)} can't ${m}`:`${PLW(a)} can ${m}`,f:()=>word((ABL[a][m]==='n'?'m_n_':'m_s_')+a+'_'+m)})):[]},
    {l:'Next animal',hot:1,f:()=>set({la:null,lane:null,lok:null,lfr:0})},
    {l:'New game',f:()=>set({la:null,lane:null,lok:null,lfr:0,stars:0})}];}
  if(n===6){const a=S.ra;return[
    {l:'"Tell me about your animal."',q:1,f:()=>word('n_tell')},
    {l:'Their "can" move',btns:MOVES.map(m=>({t:m,on:S.rcan===m,f:()=>set({rcan:m})}))},
    {l:'Their "can\'t" move',btns:MOVES.map(m=>({t:m,on:S.rcant===m,f:()=>set({rcant:m})}))},
    {l:'They said it ✓ light up the line',btns:a?[['name',`It's ${AW(a)}.`],['can','They can…'],['cant',"They can't…"],['like','I like…']].map(([k,t])=>({t,on:S.rows.includes(k),f:()=>{set({rows:tog(S.rows,k)});if(!S.rows.includes(k)&&S.rows.length===1)fire({t:'celebrate'});}})):[]},
    {l:'You ask one real question',btns:a?MOVES.map(m=>({t:qT(a,m),q:1,f:()=>word(`n_can_${a}_${m}`)})):[]},
    {l:'Clear the report',f:()=>set({ra:null,rows:[]})}];}
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','What are they doing?'],2:['listen','Run, hop, swim, walk! Say and show.'],3:['listen','Can they? Yes, they can. No, they can\'t.'],4:['talk','Can they? Tell me!'],5:['play','Say it and the animal moves!'],6:['talk','Make an animal report! Tell me.'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
