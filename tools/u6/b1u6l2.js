// SEARCH: An interactive online English lesson for young children: zoo animals (snake, giraffe, lion, zebra), in, on, under, Where is the lion? It's under the tree. Where are the penguins? They're in the water., a zoo map, a Zoo Map Mystery game where the child says a place before it is revealed, a guide-the-teacher map challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u6l2',title:"Where Are They?",num:2};
const NEW=ANI2,ANIS=ANIALL;
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  look:{t:'Look!',f:'excited'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_whatsthis:{t:"What's this?",q:1,who:'narr'},n_think:{t:'Where do you think it is?',q:1,who:'narr'},
  n_wherego:{t:'Where do you want to go?',q:1,who:'narr'},n_in:{t:'in',who:'narr'},n_on:{t:'on',who:'narr'},n_under:{t:'under',who:'narr'},
};
ANIS.forEach(k=>{
  LINES['where_'+k]={t:`Where is the ${k}?`,q:1};LINES['wherep_'+k]={t:`Where are the ${PLW(k)}?`,q:1};
  LINES['n_where_'+k]={t:`Where is the ${k}?`,q:1,who:'narr'};LINES['n_wherep_'+k]={t:`Where are the ${PLW(k)}?`,q:1,who:'narr'};
});
NEW.forEach(k=>{LINES['w_'+k]={t:k,who:'narr'};LINES['find_'+k]={t:`Find the ${k}.`,q:1,who:'narr'};});
LOCS.forEach(l=>{LINES['its_'+l]={t:`It's ${locT(l)}.`,r:1,f:'happy'};LINES['they_'+l]={t:`They're ${locT(l)}.`,r:1,f:'happy'};LINES['lookits_'+l]={t:`Look! It's ${locT(l)}!`,f:'excited'};
  LINES['m_its_'+l]={t:`It's ${locT(l)}.`,who:'narr'};LINES['m_they_'+l]={t:`They're ${locT(l)}.`,who:'narr'};});
const LINE_ORDER=['hello','where_lion','its_under_tree','wherep_penguin','they_in_water','look','wow','cool','great','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['alex'],2:['leo'],3:['alex','leo'],4:['zoe'],5:['isla'],6:['leo'],7:['alex'],8:['isla','alex','leo','zoe']};
// The zoo map: where each place is drawn.
const MAP={tree:{x:30,y:130,w:370},bench:{x:470,y:220,w:270},rock:{x:430,y:490,w:270},water:{x:780,y:460,w:340},box:{x:1060,y:210,w:250}};
// A zoo layout: [animal, count, loc] for each place (one group per place).
function newLayout(target){const pl=shuffle(PLACES);const an=shuffle(ANIS.filter(k=>k!==target));if(target)an.unshift(target);
  return pl.map((p,i)=>[an[i],Math.random()<.35?2:1,pick(PREPS[p])+'_'+p]);}
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,quiz:0,clue:null,res:null,rv:0,lay1:[['monkey',1,'in_tree'],['snake',1,'on_rock'],['penguin',2,'in_water'],['kangaroo',1,'in_box'],['zebra',1,'under_bench']],
  dk:'penguin',dn:1,dl:'on_bench',dfr:0,
  gk:'lion',gn:1,gl:'under_tree',gfr:0,
  mlay:newLayout('lion'),mt:0,open:[],mres:null,stars:0,
  tlay:newLayout(),tat:null,tfr:0,tq:null,
  rk:'giraffe',rn:1,rl:'under_tree',rfr:0});
const grp=g=>Array(g[1]).fill(g[0]);
const sent=(k,n,l)=>n>1?`They're ${locT(l)}.`:`It's ${locT(l)}.`;
const ques=(k,n)=>n>1?`Where are the ${PLW(k)}?`:`Where is the ${k}?`;
const qKey=(k,n)=>(n>1?'wherep_':'where_')+k,aKey=(n,l)=>(n>1?'they_':'its_')+l,mKey=(n,l)=>(n>1?'m_they_':'m_its_')+l;

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Back at the zoo',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:"Look at the zoo map together. Ask \"What can you see?\" Tap an animal to light it up.",does:'Names animals, points to where they are.',goal:"What can you see?",
  br:[["Names one", "\"Yes! A monkey!\""], ["No answer", "Point: \"Look! A snake!\""]],
  tips:[]},
 {n:2,title:'New animals',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:"Point to each new animal and say it: snake, giraffe, lion, zebra. The child says it after you. Then: \"Find the zebra.\" The child points and says it.",does:'Listens, copies the gesture, finds and names the animal.',goal:"snake, giraffe, lion, zebra",
  br:[["Says it", "\"Yes!\""], ["Points, says nothing", "\"What's this?\" Wait."]],
  tips:[]},
 {n:3,title:'Where is it?',stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:"Read the bubbles: Alex asks \"Where is it?\", Leo answers. Then you ask, the child answers. Tap the picture for a new one.",does:'Listens, points, then answers.',goal:"Where is the ___? It's in / on / under the ___.",
  br:[["Says \"Tree.\"", "\"It's under the tree!\" Point to the sentence."], ["Full sentence", "Great! New picture."], ["No answer", "Read Leo's bubble together."]],
  tips:["One animal: It's. Two animals: They're."]},
 {n:4,title:'Tell me where',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:"Read Zoe's question. The child answers. Then the child asks you. Tap the picture for a new one.",does:'Says where the animal is, then chooses a place.',goal:"It's ___ the ___.",
  br:[["Says it", "Great! New picture."], ["Says only \"under\"", "\"It's under the tree!\" Point to the sentence."]],
  tips:[]},
 {n:5,title:'Zoo Map Mystery',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'The animals hide under the clouds. "Where is the lion?" The child says a place: "It\'s under the tree!" Open the cloud they said. Found it: star! Another animal: name it and say where it is, then keep looking.',does:'Says a place before the cloud opens.',goal:"It's under the tree!",
  rules:'Rule: say a place to open a cloud. Tapping does nothing.',
  br:[['Says a place','Open that cloud.'],['Found it','Star! "It\'s under the tree!"'],['Another animal is there','"It\'s a zebra! Where is the zebra?" Then keep looking.'],['Only points','"Under the…?" Wait for the place word.']],
  tips:['Accept "Tree!" then recast: "Under the tree?" and open it.','6 stars finishes the game.']},
 {n:6,title:'Guide Me!',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:"The child is the zoo guide. Ask \"Where is the lion?\" The child answers and taps the place. The hat goes there. Then the child asks you.",does:'Tells you where animals are and asks you.',goal:"Where is the ___? It's ___ the ___.",
  br:[["Answers", "The hat goes there. Ask another."], ["Asks you", "Answer and tap the place."]],
  tips:[]},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:"Ask the question in the bubble. The child answers. Tap the picture for a new one.",does:'Answers about one and two animals, asks one question.',goal:"Where is the ___? It's ___ the ___.",
  br:[["Does it alone", "\"You did it all by yourself!\""], ["Needs help", "Read the sentence together."]],
  tips:[]},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes snake, giraffe, lion, zebra','Says where one animal is: "It\'s in / on / under the ___."','Says where two animals are: "They\'re ___."','Asks "Where is / Where are the ___?"','Guides someone around the zoo map'];
const WORD_LIST=NEW.concat(['in','on','under','Where is the ___?','Where are the ___?',"It's ___.","They're ___."]);
const GUIDE=GUIDE_U6;
const RECAP=[{k:'tree',t:'Said where'},{k:'penguin',t:'One and two animals'},{k:'ask',t:'Asked "Where is…?"'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Animal',btns:ANIS.map(k=>({t:k,on:S.rk===k,f:()=>set({rk:k,rfr:0})}))},
  {l:'One or two',btns:[1,2].map(x=>({t:String(x),on:S.rn===x,f:()=>set({rn:x,rfr:0})}))},
  {l:'Place',btns:LOCS.map(l=>({t:locT(l),on:S.rl===l,f:()=>set({rl:l,rfr:0})}))},
  {l:`${N} asks`,q:1,f:()=>{set({rfr:1});sayL(c,qKey(S.rk,S.rn));}},
  {l:'They answered ✓ show the sentence',f:()=>set({rfr:2})},
  {l:'Child asks you: show the question',f:()=>set({rfr:1})}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);};
const SKY='#E6F4FF',GRASS='#A3D483';
const zcard=(k,x,y,w,h,o)=>bbCard(k,x,y,w,h,Object.assign({html:ZOO.svg(k),t:k},o||{}));
// Slide 1 map is narrower: the guide stands on the right.
const MAP1={tree:{x:30,y:140,w:330},bench:{x:420,y:230,w:240},rock:{x:380,y:490,w:250},water:{x:680,y:450,w:320},box:{x:760,y:170,w:230}};
function mapLayout(add,lay,o){o=o||{};const M=o.m||MAP;lay.forEach((g,i)=>{const p=g[2].split('_')[1],m=M[p];
  add(placeScene(p,m.x,m.y,m.w,o.hidden&&!o.hidden(i)?[]:grp(g),{prep:g[2].split('_')[0],hla:o.hl===g[0],pattr:`data-act="pl:${p}"`}));});}
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,SKY,GRASS);
  add(bbFig(face(cast[0],'excited'),30,860,520));
  add(bbLit('x',30,160,{tx:80,fs:36,t:ques(S.rk,S.rn)}));
  const p=S.rl.split('_')[1];add(placeScene(p,600,160,440,Array(S.rn).fill(S.rk),{prep:S.rl.split('_')[0]}));
  add(`<div style="position:absolute;left:600px;top:160px;width:440px;height:440px;z-index:9;cursor:pointer" data-act="nr"></div>`);
  add(bbSent(`${S.rn>1?"They're":"It's"} ${GAP} the ${GAP}.`));
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,SKY,GRASS);
  if(n===1){
    mapLayout(add,S.lay1,{hl:S.hl,m:MAP1});
    S.lay1.forEach(g=>{const p=g[2].split('_')[1],m=MAP1[p];add(`<div style="position:absolute;left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.w}px;z-index:7;cursor:pointer" data-act="a:${g[0]}"></div>`);});
    add(bbFig(face(cast[0],'happy'),1260,860,520));
    add(bbLitR('n_see',170,{fs:38}));
  }else if(n===2){
    NEW.forEach((k,i)=>add(zcard(k,40+i*310,150,290,300,{on:S.hl===k,id:'c_'+k,act:'c:'+k})));
    ANI1.forEach((k,i)=>add(ani(k,50+i*200,500,170,{hl:S.hl===k,id:'c_'+k,attr:`data-act="c:${k}"`,lab:1})));
    add(bbFig(face(cast[0],'happy'),1300,860,520));
    add(bbLitR('n_whatsthis',230));
  }else if(n===3){
    const [a,b]=cast;
    add(bbFig(face(a,'happy'),40,860,520)+bbFig(face(b,'happy'),1250,860,520));
    add(bbLit('x',40,160,{tx:80,fs:36,t:ques(S.dk,S.dn)}));
    add(bbLitR('x',250,{fs:36,t:sent(S.dk,S.dn,S.dl)}));
    const p=S.dl.split('_')[1];add(placeScene(p,570,160,450,Array(S.dn).fill(S.dk),{prep:S.dl.split('_')[0]}));
    add(`<div style="position:absolute;left:570px;top:160px;width:450px;height:450px;z-index:9;cursor:pointer" data-act="nd"></div>`);
    add(bbSent(`${S.dn>1?"They're":"It's"} in / on / under the ${GAP}.`));
  }else if(n===4){
    add(bbFig(face(cast[0],'happy'),1290,860,520));
    add(bbLitR('x',160,{fs:36,t:ques(S.gk,S.gn)}));
    const p=S.gl.split('_')[1];add(placeScene(p,380,160,470,Array(S.gn).fill(S.gk),{prep:S.gl.split('_')[0]}));
    add(`<div style="position:absolute;left:380px;top:160px;width:470px;height:470px;z-index:9;cursor:pointer" data-act="ng"></div>`);
    add(bbSent(`${S.gn>1?"They're":"It's"} ${GAP} the ${GAP}.`));
  }else if(n===5){
    mapLayout(add,S.mlay,{hidden:i=>S.open.includes(i)});
    S.mlay.forEach((g,i)=>{const p=g[2].split('_')[1],m=MAP[p];add(`<div class="cloud${S.open.includes(i)?' open':''}" id="cl_${i}" style="left:${m.x+m.w*.1}px;top:${m.y+m.w*.1}px;width:${m.w*.8}px;height:${m.w*.8}px" data-act="cl:${i}">?</div>`);});
    add(bbStars(S.stars,6,30,790));
    add(bbFig(face(cast[0],'happy'),1325,860,400));
  }else if(n===6){
    mapLayout(add,S.tlay,{hl:S.tq});
    const at=S.tat?MAP[S.tat]:{x:1160,y:640,w:160};
    add(`<div class="mk" style="left:${at.x+at.w/2-55}px;top:${S.tat?at.y-60:at.y}px">${ZOO.svg('hat')}</div>`);
    S.tlay.forEach(g=>{const p=g[2].split('_')[1],m=MAP[p];add(`<div style="position:absolute;left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.w}px;z-index:7;cursor:pointer" data-act="ta:${g[0]}"></div>`);});
    add(bbFig(face(cast[0],'happy'),1325,860,400));
    {const g=S.tlay.find(x=>x[0]===S.tq)||S.tlay[0];add(bbLitR('x',128,{fs:26,t:ques(g[0],g[1])}));add(bbSent(`${g[1]>1?"They're":"It's"} ${GAP} the ${GAP}.`));}
  }
}
function bbQ(){const n=SLIDES[S.slide].n;
  if(n===2&&S.clue)return{t:`Find the ${S.clue}.`,k:'ask'};
  if(n===5){if(S.mres)return{t:S.mres,k:'praise'};const tg=S.mlay[S.mt];return{t:ques(tg[0],tg[1]),k:'ask'};}
  if(n===6&&S.tq){const g=S.tlay.find(x=>x[0]===S.tq);if(S.tfr===1)return{t:ques(g[0],g[1]),k:'ask'};if(S.tfr===2)return{t:sent(g[0],g[1],g[2]),k:'praise'};}
  return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='a'){set({hl:k});if(LINES['w_'+k])word('w_'+k);}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else if(!S.quiz){set({hl:k});if(LINES['w_'+k])word('w_'+k);}}
  const rk=()=>[pick(ANIS),Math.random()<.4?2:1,pick(LOCS)];
  if(n===3&&t==='nd'){const [a,b,c]=rk();set({dk:a,dn:b,dl:c});}
  if(n===4&&t==='ng'){const [a,b,c]=rk();set({gk:a,gn:b,gl:c});}
  if(n===7&&t==='nr'){const [a,b,c]=rk();set({rk:a,rn:b,rl:c});}
  if(n===6&&t==='ta'){const g=S.tlay.find(x=>x[0]===k);if(g)set({tq:k,tat:g[2].split('_')[1]});}
  if(n===5&&t==='cl')fire({t:'shake',sel:'#cl_'+k}); // tapping alone never opens a cloud
}
function onDone(m){}
function openCloud(i){if(S.open.includes(i))return;const g=S.mlay[i],tg=S.mlay[S.mt];const hit=i===S.mt;
  set({open:S.open.concat([i]),mres:sent(g[0],g[1],g[2])});word(mKey(g[1],g[2]));
  if(hit){set({stars:Math.min(6,S.stars+1)});fire({t:'celebrate'});}}
function nextTarget(){const left=S.mlay.map((g,i)=>i).filter(i=>!S.open.includes(i));if(!left.length){const lay=newLayout();set({mlay:lay,open:[],mt:rnd(0,4),mres:null});}else set({mt:pick(left),mres:null});const g=S.mlay[S.mt];word('n_'+qKey(g[0],g[1]));}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:'"What can you see?"',q:1,f:()=>word('n_see'),m:'Accept names and pointing'},
    {l:'Light up an animal (or the child taps one)',btns:S.lay1.map(g=>({t:g[0],on:S.hl===g[0],f:()=>{set({hl:g[0]});}}))},
    {l:`${N} wonders: "Where is the …?"`,btns:S.lay1.map(g=>({t:ques(g[0],g[1]),q:1,f:()=>{set({hl:g[0]});sayL(c,qKey(g[0],g[1]));}}))},
    {l:'Lights off',f:()=>set({hl:null})}];
  if(n===2)return[
    {l:'Play a new word (lights it up)',btns:NEW.map(k=>({t:'▶ '+k,on:S.hl===k,f:()=>{set({hl:k,clue:null,quiz:0});word('w_'+k);}}))},
    {l:'Mix it up: "Find the …" (words hide)',btns:[{t:'Random',hot:1,f:()=>{const k=pick(NEW.filter(x=>x!==S.res));set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}}].concat(NEW.map(k=>({t:k,on:S.clue===k,q:1,f:()=>{set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}})))},
    {l:S.clue?`Waiting: the clue is "${S.clue}"`:S.res?`Found: ${S.res} ✓ Now they say it`:'Give a clue',note:S.res?'"What\'s this?" Wait for the word.':'Wrong taps shake. The review animals at the bottom are a bonus.'},
    {l:'They said it ✓ show the word',f:()=>{if(S.res){set({rv:1});word('w_'+S.res);}}},
    {l:'Not yet: play the word, they try again',f:()=>{if(S.res)word('w_'+S.res);}},
    {l:'Place words (show with your hand)',btns:['in','on','under'].map(x=>({t:'▶ '+x,f:()=>word('n_'+x)}))},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3){const [a,b]=cast;return[
    {l:'Animal',btns:['penguin','monkey','zebra','snake'].map(k=>({t:k,on:S.dk===k,f:()=>set({dk:k,dfr:0})}))},
    {l:'One or two',btns:[1,2].map(x=>({t:x===1?'one':'two',on:S.dn===x,f:()=>set({dn:x,dfr:0})}))},
    {l:'Move it',btns:LOCS.map(l=>({t:locT(l),on:S.dl===l,f:()=>set({dl:l,dfr:0})}))},
    {l:`▶ ${nm(a)} asks, ${nm(b)} answers`,q:1,f:()=>{set({dfr:1});(async()=>{const t=++seqTok;const q=qKey(S.dk,S.dn),r=aKey(S.dn,S.dl);sayL(a,q);await waitDone(a,q);if(t!==seqTok)return;await wait(300);set({dfr:2});sayL(b,r);})();}},
    {l:`Another answer: ${nm(b)} "Look! It's ${locT(S.dl)}!"`,f:()=>{set({dfr:2,dn:1});sayL(b,'lookits_'+S.dl);}},
    {l:`Child's turn: ${nm(a)} asks, frame "___ the ___."`,q:1,f:()=>{set({dfr:3});sayL(a,qKey(S.dk,S.dn));}},
    {l:'They said it ✓ show the full sentence',f:()=>set({dfr:2})},
    {l:'Not yet: model once, they try again',f:()=>{set({dfr:3});word(mKey(S.dn,S.dl));}}];}
  if(n===4)return[
    {l:'New picture',btns:[{t:'Random',hot:1,f:()=>set({gk:pick(ANIS.filter(k=>k!==S.gk)),gn:Math.random()<.4?2:1,gl:pick(LOCS),gfr:0})},{t:S.gn>1?'Make it one':'Make it two',f:()=>set({gn:S.gn>1?1:2,gfr:0})}]},
    {l:`${N}: "${ques(S.gk,S.gn)}"`,q:1,f:()=>{set({gfr:1});sayL(c,qKey(S.gk,S.gn));}},
    {l:'Frame "___ the ___." (if they need it)',f:()=>set({gfr:3})},
    {l:'They answered ✓ show the sentence',f:()=>set({gfr:2}),m:sent(S.gk,S.gn,S.gl)},
    {l:'Not yet: model once, they try again',f:()=>{set({gfr:3});word(mKey(S.gn,S.gl));}},
    {l:'Child decides: they say a place, move it there',btns:LOCS.map(l=>({t:locT(l),on:S.gl===l,f:()=>set({gl:l,gfr:2})}))}];
  if(n===5){const tg=S.mlay[S.mt];return[
    {l:`Looking for: ${tg[1]>1?'the '+PLW(tg[0]):'the '+tg[0]} (${locT(tg[2])})`,note:'Wait for a spoken place. Tapping a cloud only shakes it.'},
    {l:`"${ques(tg[0],tg[1])}"`,q:1,f:()=>word('n_'+qKey(tg[0],tg[1]))},
    {l:'They said a place ✓ open that cloud',btns:S.mlay.map((g,i)=>({t:(S.open.includes(i)?'✓ ':'')+g[2].split('_')[1],on:S.open.includes(i),f:()=>openCloud(i)}))},
    {l:'Not yet (only pointing): "Where do you think it is?"',f:()=>word('n_think')},
    {l:'Next animal to find',hot:1,f:nextTarget},
    {l:'New game (new hiding places)',f:()=>{const lay=newLayout();set({mlay:lay,open:[],mt:rnd(0,4),mres:null,stars:0});}}];}
  if(n===6){const g=S.tq?S.tlay.find(x=>x[0]===S.tq):null;return[
    {l:'You ask about an animal',btns:S.tlay.map(x=>({t:ques(x[0],x[1]),q:1,on:S.tq===x[0],f:()=>{set({tq:x[0],tfr:1});word('n_'+qKey(x[0],x[1]));}}))},
    {l:'They told you ✓ your hat goes there',f:()=>{if(g)set({tat:g[2].split('_')[1],tfr:2});},m:g?sent(g[0],g[1],g[2]):''},
    {l:'Wrong on purpose: hat goes somewhere else',btns:PLACES.map(p=>({t:p,on:S.tat===p,f:()=>set({tat:p,tfr:0})}))},
    {l:'"Where do you want to go?" (child leads)',q:1,f:()=>word('n_wherego')},
    {l:'New zoo map',f:()=>set({tlay:newLayout(),tat:null,tq:null,tfr:0})}];}
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Look at the zoo! What can you see?'],2:['listen','Listen, find and say!'],3:['listen','Where is it? In, on or under?'],4:['talk','Where is it? Tell me!'],5:['play','Where is it? Say the place!'],6:['talk','Be the zoo guide! Where is it?'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
