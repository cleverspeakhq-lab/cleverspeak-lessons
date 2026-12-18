// SEARCH: An interactive online English lesson for young children: healthy habits (wash my face, wash my hands, brush my hair, brush my teeth), I wash my hands. I brush my teeth. I can brush my hair., a morning in the bathroom, a Routine Builder game where the child says the action before each card is placed, a challenge where the child tells a short morning or bedtime routine, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u7l4',title:"Healthy Habits",num:4};
const ACTS=[['wash_face','wash my face'],['wash_hands','wash my hands'],['brush_hair','brush my hair'],['brush_teeth','brush my teeth']];
const AK=ACTS.map(a=>a[0]),APH={};ACTS.forEach(([k,p])=>APH[k]=p);
const ITEMS=[['soap','wash_hands'],['towel','wash_face'],['toothbrush','brush_teeth'],['hairbrush','brush_hair']];
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  goodmorning:{t:'Good morning!',f:'happy'},whatmorning:{t:'What do you do in the morning?',q:1,f:'happy'},whatbed:{t:'What do you do at bedtime?',q:1,f:'happy'},
  whatcan:{t:'What can you do?',q:1,f:'happy'},myself:{t:'All by myself!',f:'excited'},look:{t:'Look!',f:'excited'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_guess:{t:'What does Isla do?',q:1,who:'narr'},n_whatdo:{t:'What do you do?',q:1,who:'narr'},n_whatcan:{t:'What can you do?',q:1,who:'narr'},
  n_first:{t:'Say it first!',who:'narr'},n_morning:{t:'Good morning!',who:'narr'},n_bedtime:{t:"It's bedtime!",who:'narr'},
  n_tell:{t:'Tell me about your morning.',q:1,who:'narr'},n_tellbed:{t:'Tell me about your bedtime.',q:1,who:'narr'},n_next:{t:'What next?',q:1,who:'narr'},
};
ACTS.forEach(([k,p])=>{
  LINES['i_'+k]={t:`I ${p}.`,r:1,f:'happy'};LINES['can_'+k]={t:`I can ${p}!`,r:1,f:'excited'};
  LINES['w_'+k]={t:p,who:'narr'};LINES['find_'+k]={t:`Find: ${p}.`,q:1,who:'narr'};LINES['m_i_'+k]={t:`I ${p}.`,who:'narr'};LINES['m_can_'+k]={t:`I can ${p}.`,who:'narr'};
});
const LINE_ORDER=['hello','goodmorning','whatmorning','whatbed','whatcan','i_wash_face','i_brush_teeth','can_brush_hair','myself','look','wow','cool','great','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla'],2:['leo'],3:['leo','zoe'],4:['alex'],5:['leo'],6:['zoe'],7:['isla'],8:['isla','alex','leo','zoe']};
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,item:null,quiz:0,clue:null,res:null,rv:0,
  m:'wash_face',mfr:0,g:'wash_hands',gfr:0,pair:['brush_hair','brush_teeth'],gpick:null,
  night:0,tray:shuffle(AK),placed:[],rk:0,stars:0,
  cn:0,mine:[],cfr:1,rw:'brush_teeth',rfr:0});
const acard=(k,x,y,w,h,o)=>wCard(SCI.svg(k),APH[k],x,y,w,h,Object.assign({fs:30},o||{}));

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Good morning!',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'"Good morning!" Isla is in the bathroom. "What can you see? What does Isla do?" Tap a thing (soap, towel, toothbrush, hairbrush): a picture shows what Isla does. The child guesses.',does:'Names things, guesses or mimes the action.',goal:'Curious about morning habits.',
  br:[['Mimes brushing teeth','"Yes! Brush my teeth!" Do it together.'],['Names a thing','"Yes! Soap! What does Isla do?"'],['Says it in their language','"Yes! In English: wash my hands."'],['No answer','Tap the toothbrush. Mime it together.']],
  tips:['Don\'t teach yet. Just look, guess and mime.']},
 {n:2,title:'Healthy habits',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Play each card and mime it (wash your face, wash your hands, brush your hair, brush your teeth). Then mix it up: "Find: brush my teeth." The words hide. The child finds it and says it.',does:'Listens, mimes, finds and says the action.',goal:'Recognizes and says the four actions.',
  br:[['Finds it and says it','"Yes! Brush my teeth!" Mime it.'],['Says "Teeth!"','"Brush my teeth!" Model, they repeat.'],['Finds the wrong one','"That\'s wash my face. Find brush my hair."'],['Mimes only','Great! "And the words?" Wait.']],
  tips:['Miming helps the words stick.']},
 {n:3,title:'I brush my teeth',stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Leo asks Zoe: "What do you do in the morning?" Zoe: "I wash my face. I brush my teeth." Leo: "Me too!" Then another answer: "I can brush my hair! All by myself!"',does:'Listens, then says "I ___."',goal:'Hears "I wash my ___." / "I brush my ___." / "I can ___."',
  br:[['Says "Brush teeth."','"I brush my teeth!" Show the frame.'],['Says the full sentence','Celebrate. Next card.'],['Says "Me too!"','Real talk! Smile and go on.'],['No answer','Play the model again, then the frame.']],
  tips:['Two examples, then hand it over.','Wash = water and soap. Brush = a brush.']},
 {n:4,title:'Your turn',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'A card pops up. Alex: "What do you do in the morning?" The child answers with the card. Then two cards: "What can you do?" The child chooses: "I can ___." Then swap: the child asks Alex.',does:'Says "I ___.", chooses "I can ___.", then asks.',goal:'Says the actions by choice.',
  br:[['Says "I wash my hands."','"Me too!" Next card.'],['Says "Wash hands."','"I wash my hands!" Model, they repeat.'],['Asks Alex','Alex answers at once. Praise the question.'],['No answer','Mime it. Give the first word: "I w…"']],
  tips:['Any choice is right. No judging routines.']},
 {n:5,title:'Routine Builder',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'Build Leo\'s morning (or bedtime). The child says an action out loud: "I brush my teeth." Then that card jumps into the next box. Four cards fill the routine and earn stars. Any order is fine.',does:'Says each action before the card moves.',goal:'Says the action before placing each card.',
  rules:'Rule: say it to place it. Tapping a card only shakes it.',
  br:[['Says the action','The card jumps in! Star.'],['Says only "teeth"','"I brush my teeth!" Model, they try again.'],['Taps, says nothing','The card shakes. "What do you do?" Wait.'],['Says "I can…"','Great! Accept it. The card jumps in.']],
  tips:['There is no right order. The child decides.','Play once for the morning, once for bedtime.']},
 {n:6,title:'My routine',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'"Tell me about your morning." (or bedtime) The child tells their own short routine. Tap each card they say, in their order. Zoe reacts: "Me too!" Ask "What can you do all by yourself?"',does:'Tells a short morning or bedtime routine.',goal:'Describes their own routine and what they can do.',
  br:[['Says "I wash my face."','"Me too!" Tap the card.'],['Says something else','Great! Accept it (the "?" card). Recast simply.'],['Says "I can brush my hair."','"All by yourself? Wow!"'],['Unsure','Offer two cards: "Wash your face? Brush your teeth?"']],
  tips:['Routines differ. Never judge. Pretend is fine.','Accept other actions ("I eat breakfast"). Only the four are assessed.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"What do you do in the morning?" The child answers on their own with one or two actions. Then "What can you do?" Praise telling and choosing.',does:'Says one or two actions on their own.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the talking, not the routine.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes the four actions','Says "I wash my ___."','Says "I brush my ___."','Says "I can ___."','Tells a short morning or bedtime routine'];
const WORD_LIST=ACTS.map(a=>a[1]).concat(['I wash my ___.','I brush my ___.','I can ___.']);
const GUIDE=[['"Teeth!"','"I brush my teeth!" Accept the word, expand it.'],['"I wash hands."','"I wash my hands." Recast once, move on.'],['"I don\'t…"','Accept it kindly. "That\'s OK!" Go on.'],['Talks about their own home','Listen, smile, keep it short. No judging.'],['Says it in their language','"Yes! In English: brush my hair."'],['Silence or unsure','Mime it. Offer a choice of two cards.']];
const RECAP=[{k:'brush_teeth',t:'Said "I brush my…"'},{k:'wash_hands',t:'Said "I wash my…"'},{k:'sun',t:'Told a routine'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Action (lights up)',btns:AK.map(k=>({t:APH[k],on:S.rw===k,f:()=>set({rw:k,rfr:0})}))},
  {l:`${N}: "What do you do in the morning?"`,q:1,f:()=>{set({rfr:1});sayL(c,'whatmorning');}},
  {l:`They answered ✓ show "I ${APH[S.rw]}."`,f:()=>set({rfr:2})},
  {l:`${N}: "What can you do?" → frame "I can ___."`,q:1,f:()=>{set({rfr:3});sayL(c,'whatcan');}}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);};
const WALL='#E8F6F8';
const bbSentS=t=>bbSent(t).replace('class="bbs"','class="bbs" style="font-size:46px"');
const wC=(svg,label,x,y,w,h,o)=>{o=o||{};return bbCard('',x,y,w,h,{html:svg,t:o.nol?'':label,on:o.hl,ok:o.ok,hid:o.nolab,act:o.act,id:o.id,fs:o.fs,dim:o.dim});};
const acardB=(k,x,y,w,h,o)=>{o=o||{};const h2=wC(SCI.svg(k),APH[k],x,y,w,h,Object.assign({fs:30},o));return o.cls?h2.replace('class="bbc','class="bbc '+o.cls):h2;};
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL);
  add(bbFig(face(cast[0],'excited'),30,860,520));
  if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80,fs:34}));
  AK.forEach((k,i)=>add(acardB(k,520+(i%2)*400,160+Math.floor(i/2)*280,360,250,{hl:S.rw===k,act:'rk:'+k})));
  if(S.rfr===1)add(bbSentS('What do you do in the morning?'));
  if(S.rfr===2)add(bbSent(`I ${APH[S.rw]}.`));
  if(S.rfr===3)add(bbSent(`I can ${GAP}.`));
}
function renderSlide(n,add,makeFig,cast,nm){
  if(n===1)bathBg(add,0);else bbRoom(add,WALL);
  if(n===1){
    ITEMS.forEach(([it,ac],i)=>add(`<div class="sciobj${S.item===it?' pop':''}" style="left:${120+i*190}px;top:540px;width:170px;height:170px;cursor:pointer;z-index:5${S.item===it?';filter:drop-shadow(0 0 12px #EF8A68)':''}" data-act="it:${it}">${SCI.svg(it)}</div>`));
    add(`<div class="stable" style="left:90px;top:700px;width:800px"></div>`);
    if(S.item){const ac=ITEMS.find(x=>x[0]===S.item)[1];add(`<div class="frame7" style="left:900px;top:180px;width:300px;height:300px;border-radius:50%;border-color:#2C4A85">${SCI.svg(ac)}</div>`);
      if(S.hl===ac)add(`<div style="position:absolute;left:870px;top:500px;width:360px;text-align:center;z-index:6"><span style="background:#fff;border:4px solid #16223F;border-radius:99px;padding:4px 22px;font:700 36px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap">${T(APH[ac])}</span></div>`);}
    add(bbFig(face(cast[0],'happy'),1250,860,540));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],170,{fs:38}));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),30,860,520));
    if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
    AK.forEach((k,i)=>add(acardB(k,440+(i%2)*560,150+Math.floor(i/2)*300,520,280,{fs:40,hl:S.hl===k,ok:S.res===k,id:'c_'+k,act:'c:'+k,nolab:S.quiz&&!(S.res===k&&S.rv)})));
  }else if(n===3){
    const [a,b]=cast;
    add(bbFig(face(a,'happy'),40,860,520)+bbFig(face(b,'happy'),1250,860,520));
    if(S.last[a])add(bbLit(S.last[a],40,160,{tx:80,fs:32}));
    if(S.last[b])add(bbLitR(S.last[b],160,{fs:38}));
    add(acardB(S.m,640,250,420,400,{fs:40}));
    if(S.mfr===1)add(bbSentS('What do you do in the morning?'));
    if(S.mfr===2)add(bbSent(`I ${APH[S.m]}.`));
    if(S.mfr===3)add(bbSent(`I can ${APH[S.m]}!`));
    if(S.mfr===4)add(bbSent(`I ${GAP} my ${GAP}.`));
  }else if(n===4){
    add(bbFig(face(cast[0],'happy'),1290,860,520));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],160,{fs:34}));
    if(S.gfr<3)add(acardB(S.g,300,170,520,440,{fs:40}));
    else S.pair.forEach((k,i)=>add(acardB(k,60+i*460,170,420,420,{fs:36,hl:S.gpick===k,act:'p:'+k})));
    if(S.gfr===1)add(bbSentS('What do you do in the morning?'));
    if(S.gfr===2)add(bbSent(`I ${APH[S.g]}.`));
    if(S.gfr===3)add(bbSent(S.gpick?`I can ${APH[S.gpick]}!`:`I can ${GAP}.`));
  }else if(n===5){
    add(`<div class="sciobj" style="left:40px;top:180px;width:130px;height:130px">${SCI.svg(S.night?'moon':'sun')}</div>`);
    [0,1,2,3].forEach(i=>{add(`<div class="slot7${i===S.placed.length?' on':''}" style="left:${200+i*290}px;top:150px;width:260px;height:250px">${i+1}</div>`);
      const k=S.placed[i];if(k)add(acardB(k,200+i*290,150,260,250,{ok:1,cls:fresh('pl'+i+k+S.rk)?'pop':''}));});
    S.tray.filter(k=>!S.placed.includes(k)).forEach((k,j)=>add(acardB(k,200+j*290,450,260,250,{id:'t_'+k,act:'t:'+k})));
    add(bbStars(S.stars,4,200,760));
    add(bbFig(face(cast[0],S.placed.length>=4?'excited':'happy'),1340,860,380));
  }else if(n===6){
    add(`<div class="sciobj" style="left:1220px;top:160px;width:90px;height:90px">${SCI.svg(S.night?"moon":"sun")}</div>`);
    [0,1,2,3].forEach(i=>{const k=S.mine[i];add(`<div class="slot7${k?' on':''}" style="left:${60+i*290}px;top:150px;width:270px;height:270px">${k?'':i+1}</div>`);
      if(k)add(k==='other'?`<div class="rcard ok" style="left:${60+i*290}px;top:150px;width:270px;height:270px"><div style="font:700 140px/1 Fredoka">?</div><span>something else</span></div>`:acardB(k,60+i*290,150,270,270,{ok:1,act:'rm:'+i,fs:26}));});
    AK.forEach((k,i)=>add(acardB(k,60+i*250,470,230,190,{fs:22,dim:S.mine.includes(k),act:'add:'+k})));
    if(S.cfr)add(bbSent(`I ${GAP} my ${GAP}.`));
    add(bbFig(face(cast[0],'happy'),1310,860,420));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],330,{fs:36}));
  }
}
function bbQ(){const n=SLIDES[S.slide].n;
  if(n===2&&S.clue)return{t:`Find: ${APH[S.clue]}.`,k:'ask'};
  if(n===5){if(S.placed.length>=4)return{t:S.night?'Good night!':'Ready for the day!',k:'praise'};return{t:S.night?'What do you do at bedtime?':'What do you do in the morning?',k:'ask'};}
  return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function place(k){if(S.placed.includes(k)||S.placed.length>=4)return;const placed=S.placed.concat([k]);set({placed,stars:Math.min(4,S.stars+1),rk:S.rk+1});fire({t:'celebrate'});}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='it'){const ac=ITEMS.find(x=>x[0]===k)[1];set({item:k,hl:null});}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else if(!S.quiz){set({hl:k});word('w_'+k);}}
  if(n===4&&t==='p')set({gpick:k});
  if(n===5&&t==='t')fire({t:'shake',sel:'#t_'+k}); // tapping alone never places a card
  if(n===6){if(t==='add'&&S.mine.length<4)set({mine:S.mine.concat([k])});if(t==='rm')set({mine:S.mine.filter((x,i)=>i!==+k)});}
  if(n===7&&t==='rk')set({rw:k,rfr:0});
}
function onDone(m){}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1){const ac=S.item?ITEMS.find(x=>x[0]===S.item)[1]:null;return[
    {l:`${N}: "Good morning!"`,f:()=>sayL(c,'goodmorning')},
    {l:'"What can you see?"',q:1,f:()=>word('n_see')},
    {l:'Show a thing (or the child taps one): a picture shows the action',btns:ITEMS.map(([it])=>({t:it,on:S.item===it,f:()=>set({item:it,hl:null})}))},
    {l:'"What does Isla do?"',q:1,f:()=>word('n_guess'),m:'Accept miming and any guess'},
    {l:ac?`Say it: "${APH[ac]}"`:'Say it (choose a thing first)',f:()=>{if(ac){set({hl:ac});word('w_'+ac);}}}];}
  if(n===2)return[
    {l:'Play a card (lights it up). Mime it!',btns:AK.map(k=>({t:'▶ '+APH[k],on:S.hl===k,f:()=>{set({hl:k,clue:null,quiz:0});word('w_'+k);}}))},
    {l:'Mix it up: "Find: …" (words hide)',btns:[{t:'Random',hot:1,f:()=>{const k=pick(AK.filter(x=>x!==S.res));set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}}].concat(AK.map(k=>({t:APH[k],on:S.clue===k,q:1,f:()=>{set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}})))},
    {l:S.clue?`Waiting: the clue is "${APH[S.clue]}"`:S.res?`Found: ${APH[S.res]} ✓ Now they say it`:'Give a clue',note:S.res?'"What do you do?" Wait for the words.':'Wrong taps shake. Replay the clue if needed.'},
    {l:'"What do you do?"',q:1,f:()=>word('n_whatdo')},
    {l:'They said it ✓ show the words',f:()=>{if(S.res){set({rv:1});word('w_'+S.res);}}},
    {l:'Not yet: play it, they try again',f:()=>{if(S.res)word('w_'+S.res);}},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3){const [a,b]=cast,k=S.m;return[
    {l:'Action',btns:AK.map(x=>({t:APH[x],on:S.m===x,f:()=>set({m:x,mfr:0})}))},
    {l:`▶ Play the talk: ${nm(a)} asks, ${nm(b)} answers`,q:1,f:()=>{set({mfr:1});(async()=>{const t=++seqTok;sayL(a,'whatmorning');await waitDone(a,'whatmorning');if(t!==seqTok)return;await wait(300);set({mfr:2});sayL(b,'i_'+k);await waitDone(b,'i_'+k);if(t!==seqTok)return;await wait(250);sayL(a,'metoo');})();}},
    {l:`Another answer: ${nm(b)} "I can ${APH[k]}! All by myself!"`,f:()=>{set({mfr:3});(async()=>{const t=++seqTok;sayL(b,'can_'+k);await waitDone(b,'can_'+k);if(t!==seqTok)return;await wait(250);sayL(b,'myself');await waitDone(b,'myself');if(t!==seqTok)return;sayL(a,'great');})();}},
    {l:'One line at a time',btns:[{t:`${nm(a)}: What do you do…?`,f:()=>{set({mfr:1});sayL(a,'whatmorning');}},{t:`${nm(b)}: I ${APH[k]}.`,f:()=>{set({mfr:2});sayL(b,'i_'+k);}},{t:`${nm(b)}: I can…`,f:()=>{set({mfr:3});sayL(b,'can_'+k);}},{t:`${nm(a)}: Me too!`,f:()=>sayL(a,'metoo')}]},
    {l:`Child's turn: ${nm(a)} asks, frame "I ___ my ___."`,q:1,f:()=>{set({mfr:4});sayL(a,'whatmorning');}},
    {l:'They said it ✓ show the full sentence',f:()=>set({mfr:2})},
    {l:'Not yet: model once, they try again',f:()=>{set({mfr:4});word('m_i_'+k);}}];}
  if(n===4)return[
    {l:'Card',btns:[{t:'Random',hot:1,f:()=>set({g:pick(AK.filter(k=>k!==S.g)),gfr:0,gpick:null})}].concat(AK.map(k=>({t:APH[k],on:S.g===k&&S.gfr<3,f:()=>set({g:k,gfr:0,gpick:null})})))},
    {l:`${N}: "What do you do in the morning?"`,q:1,f:()=>{set({gfr:1});sayL(c,'whatmorning');}},
    {l:`They answered ✓ show "I ${APH[S.g]}."`,f:()=>set({gfr:2})},
    {l:'Not yet: model once, they try again',f:()=>{set({gfr:1});word('m_i_'+S.g);}},
    {l:`Choose: two cards + ${N} "What can you do?"`,q:1,f:()=>{set({pair:shuffle(AK).slice(0,2),gfr:3,gpick:null});sayL(c,'whatcan');}},
    {l:'They chose and said it ✓',btns:S.pair.map(k=>({t:`I can ${APH[k]}`,on:S.gpick===k,f:()=>set({gpick:k,gfr:3})}))},
    {l:`Swap: the child asks → ${N} answers`,f:()=>{set({gfr:2});sayL(c,'i_'+S.g);}}];
  if(n===5){const left=S.tray.filter(k=>!S.placed.includes(k)),done=S.placed.length>=4;return[
    {l:done?'Routine built! ★':`Box ${S.placed.length+1}: waiting for a spoken action`,note:done?'':'Tapping a card only shakes it.'},
    {l:S.night?`${N}: "What do you do at bedtime?"`:`${N}: "What do you do in the morning?"`,q:1,f:()=>sayL(c,S.night?'whatbed':'whatmorning')},
    {l:'They said it ✓ that card jumps in + star',btns:left.map(k=>({t:`I ${APH[k]}`,f:()=>place(k)}))},
    {l:'Not yet: "Say it first!" then model',btns:left.map(k=>({t:'▶ '+APH[k],f:()=>{word('n_first');setTimeout(()=>word('m_i_'+k),1300);}}))},
    {l:'"What next?"',q:1,f:()=>word('n_next')},
    {l:'Play again',btns:[{t:'☀ Morning',on:!S.night,f:()=>{set({night:0,placed:[],stars:0,tray:shuffle(AK)});word('n_morning');}},{t:'☾ Bedtime',on:!!S.night,f:()=>{set({night:1,placed:[],stars:0,tray:shuffle(AK)});word('n_bedtime');}}]}];}
  if(n===6)return[
    {l:'Morning or bedtime? (the child chooses)',btns:[{t:'☀ Morning',on:!S.night,f:()=>set({night:0,mine:[]})},{t:'☾ Bedtime',on:!!S.night,f:()=>set({night:1,mine:[]})}]},
    {l:S.night?'"Tell me about your bedtime."':'"Tell me about your morning."',q:1,f:()=>word(S.night?'n_tellbed':'n_tell')},
    {l:'They said it ✓ tap the card (in their order)',btns:AK.filter(k=>!S.mine.includes(k)).map(k=>({t:`I ${APH[k]}`,f:()=>{if(S.mine.length<4)set({mine:S.mine.concat([k])});}})).concat([{t:'Something else ✓',f:()=>{if(S.mine.length<4)set({mine:S.mine.concat(['other'])});}}])},
    {l:`${N}: "Me too!"`,f:()=>sayL(c,'metoo')},
    {l:`${N}: "What can you do?" (all by yourself)`,q:1,f:()=>sayL(c,'whatcan')},
    {l:'Frame "I ___ my ___." on/off',f:()=>set({cfr:S.cfr?0:1}),on:!!S.cfr},
    {l:'Empty the boxes',f:()=>set({mine:[]})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Good morning! What does Isla do?'],2:['listen','Listen, find and say!'],3:['listen','What do you do in the morning?'],4:['talk','What do you do? What can you do?'],5:['play','Say it and build the routine!'],6:['talk','Tell me about your morning!'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
