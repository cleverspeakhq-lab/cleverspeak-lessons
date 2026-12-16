// SEARCH: An interactive online English lesson for young children: Where are you? I don't know. Excuse me. I'm sorry. That's OK., staying with your group at the zoo and asking a zookeeper for help, an original calm story, a Find My Group game where a spoken phrase reveals each clue, a lost-and-found role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u6l3',title:"Stay Together at the Zoo",num:3};
const PH=[['whereyou','Where are you?','g_where'],['idk',"I don't know.",'g_idk'],['excuse','Excuse me.','g_excuse'],['sorry',"I'm sorry.",'g_sorry'],['thatsok',"That's OK.",'g_ok']];
const EXTRA=[['wait','Wait!','g_wait'],['look','Look!','g_look']];
const PHT={};PH.concat(EXTRA).forEach(([k,t])=>PHT[k]=t);
const PHI={};PH.concat(EXTRA).forEach(([k,,i])=>PHI[k]=i);
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  whereyou:{t:'Where are you?',q:1,f:'surprised'},idk:{t:"I don't know.",r:1,f:'ok'},excuse:{t:'Excuse me.',r:1,f:'ok'},sorry:{t:"I'm sorry.",r:1,f:'sad'},thatsok:{t:"That's OK.",r:1,f:'happy'},
  wait:{t:'Wait!',f:'surprised'},look:{t:'Look!',f:'excited'},lookp:{t:'Look! Penguins!',f:'excited'},whereleo:{t:'Where is Leo?',q:1,f:'surprised'},
  together:{t:"Let's stay together!",f:'happy'},here:{t:"I'm here!",f:'happy'},thanks:{t:'Thank you!',f:'happy'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // story (narrator, American English)
  s1:{t:'The friends are at the zoo. They stay together.',who:'narr'},
  s2:{t:'Leo looks at the penguins. The friends walk on.',who:'narr'},
  s3:{t:'Isla looks back. Where is Leo?',who:'narr'},
  s4:{t:'Leo stays still. He asks a zookeeper for help.',who:'narr'},
  s5:{t:'The zookeeper takes Leo to his friends.',who:'narr'},
  // zookeeper (narrator voice) and teacher prompts
  k_help:{t:'Hello! Can I help you?',q:1,who:'narr'},k_stay:{t:'Stay here with me. We can find them.',who:'narr'},k_this:{t:'This one?',q:1,who:'narr'},k_here:{t:'Here you are!',who:'narr'},
  n_see:{t:'What can you see?',q:1,who:'narr'},n_whatsay:{t:'What can you say?',q:1,who:'narr'},n_who:{t:'Who can help?',q:1,who:'narr'},
};
PH.concat(EXTRA).forEach(([k,t])=>{LINES['p_'+k]={t,who:'narr'};});
const LINE_ORDER=['hello','whereyou','idk','excuse','sorry','thatsok','wait','look','together','thanks','wow','great','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=3;
const CAST={0:['isla','alex','leo','zoe'],1:['isla','leo'],2:['zoe'],3:['isla','leo'],4:['alex'],5:['isla'],6:['zoe'],7:['isla'],8:['isla','alex','leo','zoe']};
const PANELS=[
  {n:'s1',lines:[['isla','together']]},
  {n:'s2',lines:[['leo','lookp']]},
  {n:'s3',lines:[['isla','wait'],['isla','whereyou'],['leo','idk']]},
  {n:'s4',lines:[['leo','excuse'],['narr','k_help'],['narr','k_stay']]},
  {n:'s5',lines:[['leo','sorry'],['isla','thatsok'],['isla','together']]},
];
// "What do you say?" moments.
const MOM=[{k:'bump',t:'You bump into a friend.',ans:'sorry',back:'thatsok'},{k:'cant',t:'You can\'t see your friend.',ans:'whereyou',back:'here'},{k:'keeper',t:'You need the zookeeper.',ans:'excuse',back:'k_help'},
  {k:'dunno',t:'"Where is the lion?" You don\'t know.',ans:'idk',back:null},{k:'sorry',t:'Your friend says "I\'m sorry."',ans:'thatsok',back:null}];
// Find My Group: stops along the path. Each stop needs one phrase.
const STOPS=[{x:120,y:600,a:'lion',ph:'excuse'},{x:470,y:430,a:'giraffe',ph:'whereyou'},{x:830,y:600,a:'monkey',ph:'excuse'},{x:1080,y:360,a:'elephant',ph:'whereyou'}];
const ITEMS=['bag','ball','kite','doll'];
const STATE0=()=>({hl:null,spk:'zoe',hide:0,said:[],panel:0,mom:0,mst:0,at:0,st:0,stars:0,item:'bag',shown:null,lf:0,role:'child',rph:'excuse',rfr:0});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read each speech bubble aloud (it shows in yellow on this panel). To use computer voices, switch Character voices to On at the bottom.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'A day at the zoo',stage:'Stage 1 · Introduction · 2 min',min:2,slots:0,
  say:'The friends are at the zoo. Leo stops at the penguins. "What can you see? Where is Leo?" Invite a guess about what happens next.',does:'Names animals, points to Leo, guesses.',goal:'Notices Leo is apart from his group.',
  br:[['Points to Leo','"Yes! There\'s Leo. Is he with his friends?"'],['Says "Penguins!"','"Yes! Leo likes penguins!"'],['Guesses "Lost"','"Maybe! Let\'s see."'],['No answer','"Look! Where is Leo?" Point together.']],
  tips:['Keep it calm and light. This is about staying together.']},
 {n:2,title:'Useful words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Tap each card: Zoe says it with a gesture. The child copies voice and gesture. Then hide the words: point to a picture, the child says the phrase, then the words come back.',does:'Copies each phrase with the gesture, then says it from the picture.',goal:'Says the five phrases with gestures.',
  br:[['Says it with the gesture','"Yes! Excuse me!" Show the words.'],['Says part of it','"Excuse…?" Wait, then model.'],['Mixes two phrases','Show the picture again. Play it once.'],['No answer','Do the gesture together, then say it.']],
  tips:['Gestures: hand up = Excuse me. Hand on heart = I\'m sorry. Thumbs up = That\'s OK.','"Wait!" and "Look!" are bonus words. No need to assess them.']},
 {n:3,title:'Where is Leo?',stage:'Stage 3 · Language model · 4 min',min:4,slots:0,
  say:'Play the story picture by picture. Pause at picture 3: "What can Leo say?" At picture 4: "Who can help?" Leo stays still and asks a zookeeper.',does:'Listens, answers "What can he say?"',goal:'Hears the phrases in a calm story.',
  br:[['Says "Excuse me."','"Yes! Leo asks the zookeeper."'],['Says "Mom!"','"Good idea! Ask a grown-up. Here: a zookeeper."'],['Looks worried','"Leo is OK. He stays still and asks for help."'],['No answer','Replay the line, then ask again.']],
  tips:['The message: stay with your group, and if you are lost, stay still and ask a grown-up who works there.']},
 {n:4,title:'What do you say?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Show a moment: "You bump into a friend. What do you say?" The child chooses and says a phrase. Alex answers back. Move through the five moments, then let the child pick the moment.',does:'Chooses and says the right phrase for each moment.',goal:'Chooses a phrase that fits the moment.',
  br:[['Says the phrase','Alex answers. Next moment.'],['Says another kind answer','Accept it if it fits: "Oops! Sorry!" is great.'],['Says "Sorry."','"Yes! I\'m sorry." Model, accept it.'],['No answer','Give two choices with the pictures.']],
  tips:['There can be more than one good answer. React to the meaning.']},
 {n:5,title:'Find My Group',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'The child is looking for their group. At each stop they must speak: "Excuse me." to the zookeeper, or call "Where are you?" Speaking shows the next clue and moves them on. At the end: "I\'m sorry." "That\'s OK."',does:'Says the phrase at each stop to get the next clue.',goal:'Uses the phrases to get a clue and find the group.',
  rules:'Rule: speak to get the next clue.',
  br:[['Says the phrase','Clue! Move on. Star.'],['Says another phrase that fits','Accept it. Star.'],['Only taps','"What can you say?" Wait.'],['Says "Where?"','"Where are you?" Model, let them try again.']],
  tips:['Keep it a calm treasure hunt, not a scary one.']},
 {n:6,title:'Lost and Found',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'You are the zookeeper at the lost-and-found desk. The child lost something. They get your attention ("Excuse me."), say what they lost, and say yes or no to what you show. Then swap: the child is the zookeeper.',does:'Gets attention, explains, answers, thanks.',goal:'Asks for help politely in a real exchange.',
  br:[['Says "Excuse me."','"Hello! Can I help you?"'],['Says "My bag."','"Your bag? This one?" Show a wrong item.'],['Says "No."','"Oh, I\'m sorry! This one?"'],['Says "Thank you!"','"You\'re welcome!"']],
  tips:['Pretend things only. Never ask about real lost experiences.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'Choose one phrase. Set the moment: "You need help. What do you say?" The child says it on their own. Praise asking for help and kind answers.',does:'Says one phrase for a moment on their own.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Finish with the safety idea: stay together, ask a grown-up who works there.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says "Excuse me." to get attention','Asks "Where are you?"','Says "I don\'t know." when unsure','Says "I\'m sorry." and answers "That\'s OK."','Asks for help in the lost-and-found role play'];
const WORD_LIST=PH.map(p=>p[1]);
const GUIDE=[['"Sorry."','"Yes! I\'m sorry." Accept it, model the full phrase.'],['"Help!"','"Yes! Ask for help: Excuse me." Keep it calm.'],['"Where?"','"Where are you?" Model, let them try again.'],['Worried about getting lost','"Stay with your group. A zookeeper can help." Smile.'],['Talks about a real time they got lost','Listen kindly, keep it short, go back to the pretend story.'],['Silence or unsure','Do the gesture. Offer a choice of two phrases.']];
const RECAP=[{k:'g_excuse',t:'Said "Excuse me."'},{k:'g_where',t:'Asked "Where are you?"'},{k:'g_ok',t:'Kind answers'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Phrase',btns:PH.map(([k,t])=>({t,on:S.rph===k,f:()=>set({rph:k,rfr:0})}))},
  {l:'"What can you say?"',q:1,f:()=>{set({rfr:0});word('n_whatsay');}},
  {l:'They said it ✓ show the words',f:()=>set({rfr:1})},
  {l:`${N} answers back`,f:()=>{const m=MOM.find(x=>x.ans===S.rph);if(m&&m.back&&LINES[m.back]&&!LINES[m.back].who)sayLine(c,m.back);else if(m&&m.back)word(m.back);else sayLine(c,'great');}}];

/* ---------- student screen ---------- */
function phCard(k,x,y,w,h,o){o=o||{};return `<div class="pcard${o.hl?' hl':''}${o.ok?' ok':''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:${o.fs||34}px"${o.attr?' '+o.attr:''}>${ZOO.svg(PHI[k])}${o.nolab?'<span style="visibility:hidden">·</span>':`<span>${T(PHT[k])}</span>`}</div>`;}
function keeperHtml(x,y,w){return `<div class="ani" style="left:${x}px;top:${y}px;width:${w}px;height:${w}px;z-index:4"><div class="aw">${ZOO.svg('keeper')}</div></div>`;}
function mini(k){
  if(k==='bump')return faceDot('alex',30,40,120,'surprised')+faceDot('zoe',150,40,120,'surprised')+`<div style="position:absolute;left:125px;top:20px;font:700 50px Fredoka;color:#EF8A68">✶</div>`;
  if(k==='cant')return faceDot('isla',40,40,120,'surprised')+`<div class="ani" style="left:170px;top:30px;width:120px;height:120px"><div class="aw">${ZOO.svg('g_where')}</div></div>`;
  if(k==='keeper')return keeperHtml(160,10,170)+faceDot('leo',30,50,110,'ok');
  if(k==='dunno')return `<div class="ani" style="left:20px;top:30px;width:140px;height:140px"><div class="aw">${ZOO.svg('lion')}</div></div><div style="position:absolute;left:170px;top:30px;font:700 120px Fredoka;color:#2C4A85">?</div>`;
  if(k==='sorry')return faceDot('zoe',40,40,120,'sad')+`<div class="ani" style="left:180px;top:40px;width:110px;height:110px"><div class="aw">${ZOO.svg('g_sorry')}</div></div>`;
  return '';}
function recapStage(add,makeFig,cast,nm){
  zooBg(add);
  add(`<div class="title" style="left:440px;right:auto;text-align:left;font-size:56px">Look what you can do!</div>`);
  makeFig(cast[0],230,150,470);
  PH.forEach(([k],i)=>add(phCard(k,450+(i%3)*280,200+Math.floor(i/3)*270,250,240,{hl:S.rph===k,fs:28,nolab:S.rph===k&&!S.rfr,attr:`data-act="rp:${k}"`})));
  recapBadges(add);
}
function renderSlide(n,add,makeFig,cast,nm){
  zooBg(add);
  if(n===1){
    makeFig('isla',300,170,360);makeFig('zoe',470,170,340);makeFig('alex',150,170,350);
    makeFig('leo',1000,170,380);
    add(placeScene('water',1150,380,320,['penguin','penguin'],{prep:'in'}));
    add(`<div style="position:absolute;left:600px;top:700px;font:700 60px Fredoka;color:#8B5A2B;letter-spacing:30px;z-index:2">· · · · ·</div>`);
  }else if(n===2){
    makeFig(cast[0],1440,150,400);
    PH.forEach(([k],i)=>add(phCard(k,40+(i%3)*420,120+Math.floor(i/3)*330,390,300,{hl:S.hl===k,ok:S.said.includes(k),nolab:S.hide&&!S.said.includes(k),attr:`data-act="ph:${k}"`})));
    EXTRA.forEach(([k],i)=>add(phCard(k,880+i*210,450,190,200,{fs:28,hl:S.hl===k,attr:`data-act="ph:${k}"`})));
  }else if(n===3){
    const P=S.panel;add(`<div class="pno">${P+1} / 5</div>`);
    if(P===0){makeFig('isla',420,190,400);makeFig('leo',600,190,400);add(placeScene('water',1000,300,320,['penguin'],{prep:'in'}));}
    if(P===1){makeFig('isla',260,190,380);makeFig('leo',1100,190,400);add(placeScene('water',1180,300,320,['penguin','penguin'],{prep:'in'}));}
    if(P===2){makeFig('isla',260,190,400);makeFig('leo',1240,190,400);add(placeScene('water',900,360,260,['penguin'],{prep:'in'}));}
    if(P===3){makeFig('leo',600,190,420);makeFig('isla',120,190,240,{tag:false});add(keeperHtml(820,250,420));}
    if(P===4){makeFig('isla',450,190,420);makeFig('leo',780,190,420);add(keeperHtml(1080,250,380));}
    const nl=PANELS[P].n;add(`<div class="cap" id="cap">${T(LINES[nl].t)}</div>`);
  }else if(n===4){
    makeFig(cast[0],1460,150,330,{tag:false});
    MOM.forEach((m,i)=>add(`<div class="scard" style="left:${40+i*275}px;top:120px;width:255px;height:190px${S.mom===i?';border-color:var(--coral);box-shadow:0 0 0 8px var(--coral)':''};cursor:pointer" data-act="m:${i}"><div class="mini" style="transform:scale(.8);transform-origin:0 0">${mini(m.k)}</div></div>`));
    const m=MOM[S.mom];
    add(`<div class="scard" style="left:260px;top:360px;width:420px;height:300px"><div class="mini" style="transform:scale(1.35);transform-origin:0 0">${mini(m.k)}</div></div>`);
    add(`<div class="idea" style="left:720px;top:380px;white-space:normal;width:620px;font-size:40px">${T(m.t)}</div>`);
    add(`<div class="idea" style="left:720px;top:520px;background:#fff">What do you say?</div>`);
    if(S.mst>=1)add(cFrame(T(PHT[m.ans]),700,{a:1,left:260,w:1200}));
  }else if(n===5){
    makeFig(cast[0],1480,150,300,{tag:false});
    add(`<svg class="trail" style="left:0;top:0;width:1600px;height:900px" viewBox="0 0 1600 900"><path d="${'M'+STOPS.map(s=>(s.x+85)+' '+(s.y+20)).join('L')}L1320 300" fill="none" stroke="#F2D9A6" stroke-width="70" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
    STOPS.forEach((s,i)=>{
      add(ani(s.a,s.x,s.y-160,170,{dim:i>S.at+(S.st?1:0)}));
      if(i===S.at&&!S.st)add(s.ph==='excuse'?keeperHtml(s.x+130,s.y-150,140):`<div class="idea" style="left:${s.x+120}px;top:${s.y-120}px">?</div>`);});
    const end={x:1250,y:170};
    if(S.at>=STOPS.length){['isla','alex','zoe'].forEach((c,i)=>add(faceDot(c,end.x-40+i*90,end.y,110,'happy')));}
    else add(`<div class="idea" style="left:${end.x}px;top:${end.y+20}px;font-size:60px">?</div>`);
    const p=S.at>=STOPS.length?{x:end.x-140,y:end.y+120}:{x:STOPS[S.at].x+40,y:STOPS[S.at].y-10};
    add(`<div class="mk" style="left:${p.x}px;top:${p.y}px;width:100px;height:100px">${nm?`<div class="fdot" style="position:absolute;inset:0;background:#FFC83D;display:grid;place-items:center;font:700 38px Fredoka;color:#16223F">${T(nm.slice(0,2))}</div>`:STAR}</div>`);
    add(starsRow(S.stars,40,110,{of:5}));
    if(S.at<STOPS.length&&S.st)add(`<div class="idea" style="left:500px;top:780px;font-size:40px">Clue: go to the ${T(STOPS[S.at+1]?PLW(STOPS[S.at+1].a):'big tree')}!</div>`);
    if(S.at<STOPS.length&&!S.st)add(`<div class="idea" style="left:500px;top:780px;font-size:40px;background:#fff">What can you say?</div>`);
  }else if(n===6){
    makeFig(cast[0],1470,150,320,{tag:false});
    add(`<div class="rep" style="left:380px;top:180px;width:820px;height:420px;background:#FFF3D6"></div>`);
    add(`<div class="idea" style="left:620px;top:150px;background:#fff">Lost and Found</div>`);
    add(keeperHtml(80,220,360));
    ITEMS.forEach((k,i)=>add(`<div class="ani${S.shown===k?' hl':''}" style="left:${420+i*190}px;top:${S.shown===k?400:240}px;width:170px;height:170px" data-act="it:${k}">${CSObj.svg(k)}</div>`));
    add(`<div class="fdot" style="left:1240px;top:640px;width:130px;height:130px"><img src="${faceImg(cast[0],'ok')}" alt=""></div>`);
    add(`<div class="idea" style="left:400px;top:650px;background:#fff">Lost: ${S.lf?T(CSObj.a(S.item)):'?'}</div>`);
  }
}
function afterRender(n){}

/* ---------- teacher panel ---------- */
let storyTok=0;
async function playPanel(P){const t=++storyTok;const p=PANELS[P];
  say('narr',p.n,{cap:1,nb:1});await waitDone('narr',p.n);await wait(400);
  for(const [c,k] of p.lines){if(t!==storyTok)return;if(c==='narr')say('narr',k,{cap:1,nb:1});else sayLine(c,k,{cap:1});await waitDone(c,k);await wait(650);}}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2&&t==='ph'){set({hl:k});if(!S.hide||S.said.includes(k))sayLine(S.active,k);}
  if(n===4&&t==='m')set({mom:+k,mst:0});
  if(n===6&&t==='it')set({shown:k});
  if(n===7&&t==='rp')set({rph:k,rfr:0});
}
function onDone(m){}
function stopSay(){const s=STOPS[S.at];return s?s.ph:null;}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:'"What can you see?"',q:1,f:()=>word('n_see')},
    {l:'Leo: "Look! Penguins!"',f:()=>sayLine('leo','lookp')},
    {l:'Isla: "Where is Leo?"',q:1,f:()=>sayLine('isla','whereleo'),m:'Ask the child: "What do you think?"'}];
  if(n===2)return[
    {l:`${N} says it (do the gesture too)`,btns:PH.concat(EXTRA).map(([k,t])=>({t,on:S.hl===k,f:()=>{set({hl:k});sayLine(c,k);}}))},
    {l:S.hide?'Words are hidden: point, child says it':'Hide the words (say it from the picture)',f:()=>set({hide:S.hide?0:1,said:[]}),on:!!S.hide},
    {l:'They said it ✓ show the words',btns:PH.map(([k,t])=>({t,on:S.said.includes(k),f:()=>{set({said:tog(S.said,k),hl:k});}}))},
    {l:'Not yet: play it, they try again',btns:PH.map(([k,t])=>({t:'▶ '+t,f:()=>{set({hl:k});word('p_'+k);}}))}];
  if(n===3){const P=S.panel,p=PANELS[P];return[
    {l:'Picture',btns:PANELS.map((x,i)=>({t:String(i+1),on:P===i,f:()=>{storyTok++;stopSpeechAll();set({panel:i});}}))},
    {l:`▶ Play picture ${P+1}`,q:1,f:()=>playPanel(P),m:'Words light up'},
    ...(P===2?[{l:'PAUSE: "What can Leo say?"',q:1,f:()=>word('n_whatsay')}]:[]),
    ...(P===3?[{l:'PAUSE: "Who can help?"',q:1,f:()=>word('n_who')}]:[]),
    {l:'Replay one line',btns:p.lines.map(([cc,k])=>({t:`${cc==='narr'?'Zookeeper':nm(cc)}: ${LINES[k].t}`,f:()=>{if(cc==='narr')say('narr',k,{cap:1,nb:1});else sayLine(cc,k,{cap:1});}}))},
    {l:P<4?`Next picture (${P+2}) →`:'Story finished',f:()=>{if(P<4){storyTok++;stopSpeechAll();set({panel:P+1});}}}];}
  if(n===4){const m=MOM[S.mom];return[
    {l:'Moment (or the child taps one)',btns:MOM.map((x,i)=>({t:`${i+1}`,on:S.mom===i,f:()=>set({mom:i,mst:0})}))},
    {l:'"What do you say?"',q:1,f:()=>word('n_whatsay'),m:m.t},
    {l:`They said it ✓ show "${PHT[m.ans]}"`,f:()=>set({mst:1})},
    {l:m.back?`${N} answers: "${LINES[m.back].t}"`:`${N}: "Great!"`,f:()=>{set({mst:1});if(m.back&&LINES[m.back].who)word(m.back);else sayLine(c,m.back||'great');}},
    {l:'Not yet: model once, they try again',f:()=>{set({mst:0});word('p_'+m.ans);}},
    {l:'Next moment →',f:()=>set({mom:(S.mom+1)%MOM.length,mst:0})}];}
  if(n===5){const done=S.at>=STOPS.length,ph=stopSay();return[
    {l:done?'Group found! Now: "I\'m sorry." / "That\'s OK."':S.st?'Clue shown. Move on':`Stop ${S.at+1}: waiting for "${PHT[ph]}"`,note:done?'':'Any fitting phrase counts.'},
    {l:'"What can you say?"',q:1,f:()=>word('n_whatsay')},
    {l:done?'—':S.st?'Go to the next stop →':`They said it ✓ show the clue + star`,f:()=>{if(done)return;if(!S.st){set({st:1,stars:Math.min(5,S.stars+1)});fire({t:'celebrate'});if(ph==='excuse')word('k_help');else sayLine(c,'here');}else set({at:S.at+1,st:0});}},
    {l:'Not yet: model the phrase, they try again',f:()=>{if(ph)word('p_'+ph);}},
    ...(done?[{l:'The child: "I\'m sorry." → Isla: "That\'s OK."',f:()=>{sayLine('isla','thatsok');set({stars:5});fire({t:'celebrate'});}},{l:'Isla: "Let\'s stay together!"',f:()=>sayLine('isla','together')}]:[]),
    {l:'Play again',f:()=>set({at:0,st:0,stars:0})}];}
  if(n===6)return[
    {l:'What did the child lose? (pretend)',btns:ITEMS.map(k=>({t:k,on:S.item===k,f:()=>set({item:k,lf:0,shown:null})}))},
    {l:'They said "Excuse me." ✓ you answer',f:()=>word('k_help')},
    {l:'They said what they lost ✓',f:()=>set({lf:1})},
    {l:'Show a wrong one: "This one?"',btns:ITEMS.filter(k=>k!==S.item).map(k=>({t:k,on:S.shown===k,f:()=>{set({shown:k});word('k_this');}}))},
    {l:`Found it: "Here you are!"`,f:()=>{set({shown:S.item});word('k_here');fire({t:'celebrate'});}},
    {l:`${N}: "Thank you!"`,f:()=>sayLine(c,'thanks')},
    {l:'Swap: the child is the zookeeper',f:()=>set({lf:0,shown:null,item:pick(ITEMS)}),m:'You say "Excuse me." They answer.'}];
  return[];
}
