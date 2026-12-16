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
const MAP={tree:{x:30,y:110,w:370},bench:{x:470,y:200,w:270},rock:{x:430,y:470,w:270},water:{x:780,y:440,w:340},box:{x:1060,y:190,w:250}};
// A zoo layout: [animal, count, loc] for each place (one group per place).
function newLayout(target){const pl=shuffle(PLACES);const an=shuffle(ANIS.filter(k=>k!==target));if(target)an.unshift(target);
  return pl.map((p,i)=>[an[i],Math.random()<.35?2:1,pick(PREPS[p])+'_'+p]);}
const STATE0=()=>({hl:null,quiz:0,clue:null,res:null,rv:0,lay1:[['monkey',1,'in_tree'],['snake',1,'on_rock'],['penguin',2,'in_water'],['kangaroo',1,'in_box'],['zebra',1,'under_bench']],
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
  tips:['Character voices are off: you read each speech bubble aloud (it shows in yellow on this panel). To use computer voices, switch Character voices to On at the bottom.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Back at the zoo',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'"Look at the zoo! What can you see?" Point and wonder: "Where is the monkey?" Accept pointing. Don\'t teach in/on/under yet.',does:'Names animals, points to where they are.',goal:'Notices where the animals are.',
  br:[['Names an animal','"Yes! A monkey!" Light it up.'],['Points to it','"There! Yes!" Play the word.'],['Says "tree"','"Yes! The monkey is in the tree!"'],['No answer','Light up one animal at a time.']],
  tips:['The animals from Lesson 1 come back. Praise every word they remember.']},
 {n:2,title:'New animals',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Play snake, giraffe, lion, zebra with gestures (snake: wiggle arm, giraffe: tall neck). Then "Find the …" with the words hidden. Then in, on, under with your hand and a cup.',does:'Listens, copies the gesture, finds and names the animal.',goal:'Recognizes and says snake, giraffe, lion, zebra.',
  br:[['Finds it and says it','"Yes! Zebra!" Next clue.'],['Finds it, says nothing','"What\'s this?" Wait for the word.'],['Finds the wrong one','"That\'s a lion. Find the zebra."'],['Says an old animal','"Yes! A monkey! Good memory!"']],
  tips:['Show in, on and under with a real object at home too (cup, book).']},
 {n:3,title:'Where is it?',stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Alex: "Where is the penguin?" Leo: "It\'s on the bench." Move it: under the bench, in the box. Then two: "Where are the penguins?" "They\'re in the water." Another answer: "Look! It\'s in the box!"',does:'Listens, points, then answers.',goal:'Hears in / on / under, "Where is…?" and "Where are…?"',
  br:[['Points','"Yes! It\'s on the bench." Show the frame.'],['Says "Bench."','"It\'s on the bench!" Recast.'],['Says "It\'s on the bench."','Celebrate. Move the animal.'],['Mixes is / are','Model once: "Two penguins: They\'re…"']],
  tips:['One animal: "It\'s…". Two animals: "They\'re…". Hold up one or two fingers.']},
 {n:4,title:'Tell me where',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'An animal (or two) appears somewhere. Zoe: "Where is the zebra?" The child answers. Then the child decides: they say where it goes and you move it there.',does:'Says where the animal is, then chooses a place.',goal:'Says "It\'s / They\'re in / on / under the ___."',
  br:[['Says "Zebra tree."','"The zebra is under the tree." Recast, point.'],['Says "Under the tree."','"Yes! It\'s under the tree!"'],['Chooses a place','Move it there at once. "Wow!"'],['No answer','Give two choices: "In the water or under the tree?"']],
  tips:['Use clear positions. Point while you say the place.']},
 {n:5,title:'Zoo Map Mystery',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'The animals hide under the clouds. "Where is the lion?" The child says a place: "It\'s under the tree!" Open the cloud they said. Found it: star! Another animal: name it and say where it is, then keep looking.',does:'Says a place before the cloud opens.',goal:'Gives a location clue: "It\'s in / on / under the ___."',
  rules:'Rule: say a place to open a cloud. Tapping does nothing.',
  br:[['Says a place','Open that cloud.'],['Found it','Star! "It\'s under the tree!"'],['Another animal is there','"It\'s a zebra! Where is the zebra?" Then keep looking.'],['Only points','"Under the…?" Wait for the place word.']],
  tips:['Accept "Tree!" then recast: "Under the tree?" and open it.','6 stars finishes the game.']},
 {n:6,title:'Guide Me!',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'You are lost in the zoo (the hat). "I want to see the giraffe. Where is the giraffe?" The child tells you and your hat goes there. Then the child asks you, and you sometimes get it wrong so they can help.',does:'Tells you where animals are and asks you.',goal:'Guides someone with real location answers and questions.',
  br:[['Tells you the place','Go there! "Thank you! Wow, a giraffe!"'],['Says "There!"','"Where? In the water?" Let them say it.'],['Asks "Where is the lion?"','Answer, sometimes wrong: "In the box?"'],['Corrects you','Celebrate! That\'s real communication.']],
  tips:['Let the child lead. Their questions count more than yours.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"Where is the giraffe?" The child answers. Change to two animals: "Where are the giraffes?" Then the child asks you one. Praise saying where things are.',does:'Answers about one and two animals, asks one question.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the communication, not speed.']},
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
  {l:`${N} asks`,q:1,f:()=>{set({rfr:1});sayLine(c,qKey(S.rk,S.rn));}},
  {l:'They answered ✓ show the sentence',f:()=>set({rfr:2})},
  {l:'Child asks you: show the question',f:()=>set({rfr:1})}];

/* ---------- student screen ---------- */
function mapLayout(add,lay,o){o=o||{};lay.forEach((g,i)=>{const p=g[2].split('_')[1],m=MAP[p];
  add(placeScene(p,m.x,m.y,m.w,o.hidden&&!o.hidden(i)?[]:grp(g),{prep:g[2].split('_')[0],hla:o.hl===g[0],pattr:`data-act="pl:${p}"`}));});}
function recapStage(add,makeFig,cast,nm){
  zooBg(add);
  add(`<div class="title" style="left:440px;right:auto;text-align:left;font-size:56px">Look what you can do!</div>`);
  makeFig(cast[0],230,150,470);
  const p=S.rl.split('_')[1];add(placeScene(p,560,170,440,Array(S.rn).fill(S.rk),{prep:S.rl.split('_')[0]}));
  if(S.rfr===1)add(cFrame(ques(S.rk,S.rn),660,{q:1,left:450,w:1300}));
  if(S.rfr===2)add(cFrame(sent(S.rk,S.rn,S.rl),660,{a:1,left:450,w:1300}));
  recapBadges(add);
}
function renderSlide(n,add,makeFig,cast,nm){
  zooBg(add);
  if(n===1){
    makeFig(cast[0],1460,150,400,{tag:false});
    mapLayout(add,S.lay1,{hl:S.hl});
    S.lay1.forEach(g=>{const p=g[2].split('_')[1],m=MAP[p];add(`<div style="position:absolute;left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.w}px;z-index:7;cursor:pointer" data-act="a:${g[0]}"></div>`);});
  }else if(n===2){
    makeFig(cast[0],1420,150,420);
    NEW.forEach((k,i)=>add(aCard(k,60+i*330,130,300,330,{hl:S.hl===k,ok:S.res===k,id:'c_'+k,attr:`data-act="c:${k}"`,nolab:S.quiz&&!(S.res===k&&S.rv)})));
    ANI1.forEach((k,i)=>add(ani(k,70+i*215,520,170,{hl:S.hl===k,id:'c_'+k,attr:`data-act="c:${k}"`,lab:!S.quiz})));
    if(S.clue)add(`<div class="idea" style="left:500px;top:790px;font-size:40px">Listen and find!</div>`);
  }else if(n===3){
    makeFig(cast[0],250,150,440);makeFig(cast[1],1350,150,440);
    const p=S.dl.split('_')[1];add(placeScene(p,560,160,460,Array(S.dn).fill(S.dk),{prep:S.dl.split('_')[0]}));
    if(S.dfr===1)add(cFrame(ques(S.dk,S.dn),660));
    if(S.dfr===2)add(cFrame(sent(S.dk,S.dn,S.dl),660,{a:1}));
    if(S.dfr===3)add(cFrame(`${S.dn>1?"They're":"It's"} ${GAP} the ${GAP}.`,660,{q:1}));
  }else if(n===4){
    makeFig(cast[0],1360,150,460);
    const p=S.gl.split('_')[1];add(placeScene(p,380,160,480,Array(S.gn).fill(S.gk),{prep:S.gl.split('_')[0]}));
    if(S.gfr===1)add(cFrame(ques(S.gk,S.gn),680,{left:260,w:1150}));
    if(S.gfr===2)add(cFrame(sent(S.gk,S.gn,S.gl),680,{a:1,left:260,w:1150}));
    if(S.gfr===3)add(cFrame(`${S.gn>1?"They're":"It's"} ${GAP} the ${GAP}.`,680,{q:1,left:260,w:1150}));
  }else if(n===5){
    makeFig(cast[0],1470,150,320,{tag:false});
    const tg=S.mlay[S.mt];
    mapLayout(add,S.mlay,{hidden:i=>S.open.includes(i)});
    S.mlay.forEach((g,i)=>{const p=g[2].split('_')[1],m=MAP[p];add(`<div class="cloud${S.open.includes(i)?' open':''}" id="cl_${i}" style="left:${m.x+m.w*.1}px;top:${m.y+m.w*.1}px;width:${m.w*.8}px;height:${m.w*.8}px" data-act="cl:${i}">?</div>`);});
    add(starsRow(S.stars,1150,100,{of:6}));
    add(`<div class="idea" style="left:40px;top:770px;font-size:40px;display:flex;align-items:center;gap:12px"><span style="display:inline-block;width:70px;height:70px">${ZOO.svg(tg[0])}</span>${T(ques(tg[0],tg[1]))}</div>`);
    if(S.mres)add(cFrame(S.mres,770,{a:1,left:640,w:1450,fs:44}));
  }else if(n===6){
    makeFig(cast[0],1470,150,320,{tag:false});
    mapLayout(add,S.tlay,{hl:S.tq});
    const at=S.tat?MAP[S.tat]:{x:1160,y:620,w:160};
    add(`<div class="mk" style="left:${at.x+at.w/2-55}px;top:${S.tat?at.y-60:at.y}px">${ZOO.svg('hat')}</div>`);
    if(S.tfr===1&&S.tq){const g=S.tlay.find(x=>x[0]===S.tq);add(cFrame(ques(g[0],g[1]),780,{q:1,left:40,w:1400,fs:46}));}
    if(S.tfr===2&&S.tq){const g=S.tlay.find(x=>x[0]===S.tq);add(cFrame(sent(g[0],g[1],g[2]),780,{a:1,left:40,w:1400,fs:46}));}
  }
}
function afterRender(n){}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='a'){set({hl:k});if(LINES['w_'+k])word('w_'+k);}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else if(!S.quiz){set({hl:k});if(LINES['w_'+k])word('w_'+k);}}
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
    {l:`${N} wonders: "Where is the …?"`,btns:S.lay1.map(g=>({t:ques(g[0],g[1]),q:1,f:()=>{set({hl:g[0]});sayLine(c,qKey(g[0],g[1]));}}))},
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
    {l:`▶ ${nm(a)} asks, ${nm(b)} answers`,q:1,f:()=>{set({dfr:1});(async()=>{const t=++seqTok;const q=qKey(S.dk,S.dn),r=aKey(S.dn,S.dl);sayLine(a,q);await waitDone(a,q);if(t!==seqTok)return;await wait(300);set({dfr:2});sayLine(b,r);})();}},
    {l:`Another answer: ${nm(b)} "Look! It's ${locT(S.dl)}!"`,f:()=>{set({dfr:2,dn:1});sayLine(b,'lookits_'+S.dl);}},
    {l:`Child's turn: ${nm(a)} asks, frame "___ the ___."`,q:1,f:()=>{set({dfr:3});sayLine(a,qKey(S.dk,S.dn));}},
    {l:'They said it ✓ show the full sentence',f:()=>set({dfr:2})},
    {l:'Not yet: model once, they try again',f:()=>{set({dfr:3});word(mKey(S.dn,S.dl));}}];}
  if(n===4)return[
    {l:'New picture',btns:[{t:'Random',hot:1,f:()=>set({gk:pick(ANIS.filter(k=>k!==S.gk)),gn:Math.random()<.4?2:1,gl:pick(LOCS),gfr:0})},{t:S.gn>1?'Make it one':'Make it two',f:()=>set({gn:S.gn>1?1:2,gfr:0})}]},
    {l:`${N}: "${ques(S.gk,S.gn)}"`,q:1,f:()=>{set({gfr:1});sayLine(c,qKey(S.gk,S.gn));}},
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
