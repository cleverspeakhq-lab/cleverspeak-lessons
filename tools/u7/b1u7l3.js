// SEARCH: An interactive online English lesson for young children: Excuse me. I can't see. Sure. Thank you., getting attention politely and asking for help at a Science Day show, an original story, review of body and face words, a Help Me See game where the child says "Excuse me. I can't see." before a clue appears, a role play challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u7l3',title:"Excuse Me, I Can't See",num:3};
const PH=[['excuse','Excuse me.','g_excuse'],['cantsee',"I can't see.",'g_cantsee'],['sure','Sure.','g_sure'],['thanks','Thank you.','g_thanks']];
const PHT={},PHI={};PH.forEach(([k,t,i])=>{PHT[k]=t;PHI[k]=i;});
const REVIEW=['eyes','ears','nose','mouth','hands','feet','arms','toes'];
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  excuse:{t:'Excuse me.',r:1,f:'ok'},cantsee:{t:"I can't see.",r:1,f:'ok'},sure:{t:'Sure.',r:1,f:'happy'},thanks:{t:'Thank you.',r:1,f:'happy'},
  both:{t:"Excuse me. I can't see.",r:1,f:'ok'},yes:{t:'Yes?',q:1,f:'surprised'},sorrysure:{t:'Oh, sorry! Sure.',f:'surprised'},sithere:{t:'Sit here!',f:'happy'},
  bubbles:{t:'Look! Bubbles!',f:'excited'},ohno:{t:'Oh no!',f:'sad'},nowsee:{t:'Now I can see!',f:'excited'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // story (narrator, American English)
  s1:{t:"It's Science Day. The friends watch a science show.",who:'narr'},
  s2:{t:"Zoe sits behind Alex. She can't see the show.",who:'narr'},
  s3:{t:'Zoe asks Alex. She is polite.',who:'narr'},
  s4:{t:'Alex moves. Now Zoe can see!',who:'narr'},
  s5:{t:"Leo has a big poster. Isla can't see.",who:'narr'},
  // teacher prompts (narrator)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_cansee:{t:'Can Zoe see?',q:1,who:'narr'},n_whatsay:{t:'What can you say?',q:1,who:'narr'},
  n_whatsthis:{t:"What's this?",q:1,who:'narr'},n_whatsthese:{t:'What are these?',q:1,who:'narr'},n_say2:{t:'Say it with me!',who:'narr'},
  n_sure:{t:'Sure.',who:'narr'},n_thanks:{t:'Thank you.',who:'narr'},n_welcome:{t:"You're welcome!",who:'narr'},
};
PH.forEach(([k,t])=>{LINES['p_'+k]={t,who:'narr'};});
LINES.p_both={t:"Excuse me. I can't see.",who:'narr'};
REVIEW.forEach(w=>{LINES['w_'+w]={t:w,who:'narr'};LINES['pt_'+w]={t:`Point to your ${w}!`,who:'narr'};LINES['m_is_'+w]={t:thisIs(w),who:'narr'};});
const LINE_ORDER=['hello','excuse','cantsee','both','yes','sure','sorrysure','thanks','nowsee','ohno','wow','great','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=3;
const CAST={0:['isla','alex','leo','zoe'],1:['zoe'],2:['isla'],3:['zoe','alex'],4:['isla'],5:['alex'],6:['isla'],7:['zoe'],8:['isla','alex','leo','zoe']};
const PANELS=[
  {n:'s1',lines:[['isla','bubbles']]},
  {n:'s2',lines:[['zoe','ohno']]},
  {n:'s3',lines:[['zoe','excuse'],['alex','yes'],['zoe','cantsee']]},
  {n:'s4',lines:[['alex','sure'],['zoe','thanks']]},
  {n:'s5',lines:[['isla','both'],['leo','sorrysure'],['isla','thanks']]},
];
// Guided practice: what is in the way.
const BLOCK=[{k:'leo',t:'Leo is in front of you.'},{k:'plant',t:'A big plant is in the way.'},{k:'bigbox',t:'A big box is in the way.'},{k:'easel',t:'A big poster is in the way.'}];
// Role play scenes.
const SCENES=[{k:'flask',t:'The science show'},{k:'easel',t:'The board'},{k:'magnifier',t:'The magnifier'}];
const FRIENDS=['leo','isla','alex','zoe'];
const STATE0=()=>({hl:null,hide:0,said:[],panel:0,bi:0,bst:0,brole:'child',
  hs:shuffle(REVIEW).slice(0,4),at:0,hst:0,stars:0,
  sc:0,rst:0,rrole:'child',rph:'excuse',rfr:0});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read each speech bubble aloud (it shows in yellow on this panel). To use computer voices, switch Character voices to On at the bottom.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'The science show',stage:'Stage 1 · Introduction · 2 min',min:2,slots:0,
  say:'It\'s Science Day: a science show with bubbles! Zoe sits behind Alex. "What can you see? Can Zoe see?" Invite a guess: what can Zoe do?',does:'Names what they see, says Zoe can\'t see, guesses.',goal:'Notices a problem: Zoe can\'t see.',
  br:[['Says "No!"','"No! Zoe can\'t see. What can she say?"'],['Says "Bubbles!"','"Yes! Bubbles! Can Zoe see them?"'],['Says "Move!"','"Good idea! Let\'s ask nicely." Smile.'],['No answer','Point to Zoe: "Can Zoe see? Yes or no?"']],
  tips:['Keep it light: a small problem with a kind fix.']},
 {n:2,title:'Polite words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Tap each card: Isla says it with a gesture. The child copies voice and gesture. Then hide the words: point to a picture, the child says it. Quick review: "Point to your eyes!"',does:'Copies each phrase with the gesture, then says it from the picture.',goal:'Says the four phrases with gestures.',
  br:[['Says it with the gesture','"Yes! Excuse me!" Show the words.'],['Says "Thanks!"','Great! "Thank you." Both are fine.'],['Mixes two phrases','Show the picture again. Play it once.'],['No answer','Do the gesture together, then say it.']],
  tips:['Gestures: hand up = Excuse me. Hand near eyes = I can\'t see. Thumbs up = Sure. Hand on heart = Thank you.','Review: point to your own eyes, ears, nose, hands.']},
 {n:3,title:'Zoe can\'t see',stage:'Stage 3 · Language model · 4 min',min:4,slots:0,
  say:'Play the story picture by picture. Pause at picture 2: "What can Zoe say?" Picture 5 shows another answer: "Oh, sorry! Sure."',does:'Listens, answers "What can Zoe say?"',goal:'Hears the phrases in a short, kind exchange.',
  br:[['Says "Excuse me."','"Yes! Zoe says Excuse me."'],['Says "I can\'t see!"','"Yes! First: Excuse me." Model both.'],['Says "Move!"','"Hmm, a kind way? Excuse me…"'],['No answer','Replay the line, then ask again.']],
  tips:['"I\'m sorry" may come up. It is fine, not a target.']},
 {n:4,title:'What do you say?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Something is in the way. "What can you say?" The child says "Excuse me. I can\'t see." Leo (or Isla) says "Sure." and it moves. The child says "Thank you." Then swap: Isla can\'t see, and the child answers "Sure."',does:'Asks politely and explains, then answers "Sure."',goal:'Uses all four phrases by choice.',
  br:[['Says both phrases','"Sure!" Move it. Wait for "Thank you."'],['Says only "Excuse me."','"Yes?" Wait. Then "I can…"'],['Says "Thank you" first','Smile. Model the order once.'],['No answer','Do the hand up gesture. Offer the first word.']],
  tips:['Let the child choose: "Thanks!" and "OK!" are fine answers too.']},
 {n:5,title:'Help Me See',stage:'Stage 5 · Game · 5 min',min:5,slots:0,
  say:'Four pictures on the wall. A friend stands in front of each one. The child must say "Excuse me. I can\'t see." Then the friend says "Sure." and moves, and the picture (a body or face part) appears. The child names it for a star, then says "Thank you."',does:'Asks politely, explains, names the picture, thanks.',goal:'Says "Excuse me" and the problem before the clue appears.',
  rules:'Rule: ask politely to see the picture. Tapping does nothing.',
  br:[['Says both phrases','The friend moves! "What are these?"'],['Says only "Excuse me."','The friend: "Yes?" Wait for "I can\'t see."'],['Names the part','Star! Wait for "Thank you."'],['Taps, says nothing','The friend shakes. "What can you say?"']],
  tips:['The pictures review body and face words from Lessons 1 and 2.']},
 {n:6,title:'Role play',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'Real role play on camera. Stand or put your hand in front of the camera: the child says "Excuse me. I can\'t see." You say "Sure." and move. Then swap: the child blocks the view and you ask. Try all three scenes.',does:'Asks for help politely, then helps you.',goal:'A real polite exchange in both roles.',
  br:[['Asks politely','"Oh! Sure!" Move away. Wait for thanks.'],['Says "Move!"','"Hmm, can you ask nicely?" Smile.'],['Answers your request','"Thank you!" Celebrate the help.'],['Laughs and blocks more','Play along once, then ask again.']],
  tips:['Keep it playful. Use your hand or a book in front of the camera.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"You can\'t see. What can you say?" The child says it on their own. You answer "Sure." Then they thank you. Praise polite words.',does:'Says the phrases on their own.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise kindness and asking politely.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says "Excuse me." to get attention','Explains "I can\'t see."','Answers "Sure." to help','Says "Thank you."','Asks for help in the role play'];
const WORD_LIST=PH.map(p=>p[1]);
const GUIDE=[['"Move!"','"Let\'s ask nicely: Excuse me. I can\'t see." Model, then retry.'],['"Excuse me."','"Yes?" Wait for the problem.'],['"I no see."','"I can\'t see." Recast once, move on.'],['"Sorry!"','Fine and natural. Smile and go on.'],['"Thanks!"','Accept it: "You\'re welcome!"'],['Silence or unsure','Do the gesture. Offer the first word.']];
const RECAP=[{k:'g_excuse',t:'Said "Excuse me."'},{k:'g_cantsee',t:'Said "I can\'t see."'},{k:'g_thanks',t:'Said "Sure." and "Thank you."'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Phrase',btns:PH.map(([k,t])=>({t,on:S.rph===k,f:()=>set({rph:k,rfr:0})}))},
  {l:'"What can you say?"',q:1,f:()=>{set({rfr:0});word('n_whatsay');}},
  {l:'They said it ✓ show the words',f:()=>set({rfr:1})},
  {l:`${N} answers back`,f:()=>{const k=S.rph;sayLine(c,k==='excuse'?'yes':k==='cantsee'?'sure':k==='sure'?'thanks':'great');}}];

/* ---------- student screen ---------- */
function phCard(k,x,y,w,h,o){o=o||{};return wCard(SCI.svg(PHI[k]),PHT[k],x,y,w,h,Object.assign({fs:o.fs||36},o));}
function foam(x,y){let s='';const cols=['#FF8FB8','#FFC83D','#8EC5F0','#9ED36A','#fff'];for(let i=0;i<9;i++){const r=14+(i%3)*8;s+=`<i style="left:${(i*23)%90}px;top:${40+(i%4)*6}px;width:${r}px;height:${r}px;background:${cols[i%5]};animation-delay:${(i*.17).toFixed(2)}s"></i>`;}return `<div class="foam" style="left:${x}px;top:${y}px;width:110px;height:60px">${s}</div>`;}
function sciShow(add,x,y){add(`<div class="stable" style="left:${x}px;top:${y}px;width:340px"></div><div class="sciobj" style="left:${x+105}px;top:${y-160}px;width:160px;height:160px">${SCI.svg('flask')}</div>`+foam(x+130,y-190));}
function blocker(k,x,y,h,o){o=o||{};if(FRIENDS.includes(k))return chImg(k,o.e||'ok',x,y,h,o);return `<div class="blk7${o.cls?' '+o.cls:''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${h}px;height:${h}px">${SCI.svg(k)}</div>`;}
function recapStage(add,makeFig,cast,nm){
  sciBg(add,{table:false});
  add(`<div class="title" style="left:400px;right:auto;top:100px;text-align:left;font-size:52px;background:#fff;border:5px solid var(--navy);border-radius:999px;padding:10px 34px">Look what you can do!</div>`);
  makeFig(cast[0],230,150,470);
  PH.forEach(([k],i)=>add(phCard(k,450+(i%2)*400,220+Math.floor(i/2)*290,360,260,{hl:S.rph===k,fs:34,nolab:S.rph===k&&!S.rfr,attr:`data-act="rp:${k}"`})));
  recapBadges(add);
}
function renderSlide(n,add,makeFig,cast,nm){
  sciBg(add,{table:false});
  if(n===1){
    sciShow(add,980,600);
    makeFig('isla',300,170,380);makeFig('leo',560,170,400);
    makeFig('alex',900,150,470,{z:5});makeFig('zoe',1000,190,380,{z:3});
  }else if(n===2){
    makeFig(cast[0],1440,150,420);
    PH.forEach(([k],i)=>add(phCard(k,60+(i%2)*420,120+Math.floor(i/2)*330,390,300,{hl:S.hl===k,ok:S.said.includes(k),nolab:S.hide&&!S.said.includes(k),attr:`data-act="ph:${k}"`})));
    add(`<div class="idea" style="left:920px;top:130px;background:#fff">Point to your…</div>`);
    ['eyes','ears','nose','hands'].forEach((w,i)=>add(wCard(partSvg(w),w,920+(i%2)*200,200+Math.floor(i/2)*230,180,210,{fs:28,hl:S.hl==='r_'+w,attr:`data-act="rv:${w}"`})));
  }else if(n===3){
    const P=S.panel;add(`<div class="pno">${P+1} / 5</div>`);
    if(P===0){sciShow(add,630,600);makeFig('isla',350,190,400);makeFig('leo',1250,190,420);}
    if(P===1||P===2){sciShow(add,1150,600);makeFig('alex',700,170,470,{z:5});makeFig('zoe',790,210,380,{z:3});}
    if(P===3){sciShow(add,1150,600);makeFig('alex',350,170,470);makeFig('zoe',800,210,380);}
    if(P===4){sciShow(add,1150,600);makeFig('leo',420,170,440);makeFig('isla',860,210,380,{z:3});add(`<div class="blk7" style="left:680px;top:220px;width:330px;height:330px;z-index:7">${SCI.svg('easel')}</div>`);}
    const nl=PANELS[P].n;add(`<div class="cap" id="cap">${T(LINES[nl].t)}</div>`);
  }else if(n===4){
    makeFig(cast[0],1450,150,400,{tag:false});
    const b=BLOCK[S.bi];
    BLOCK.forEach((x,i)=>add(`<div class="scard" style="left:${40+i*180}px;top:110px;width:160px;height:120px;cursor:pointer${S.bi===i?';border-color:var(--coral);box-shadow:0 0 0 7px var(--coral)':''}" data-act="b:${i}"><div class="sciobj" style="left:30px;top:6px;width:100px;height:100px">${FRIENDS.includes(x.k)?`<img src="${faceImg(x.k,'ok')}" style="height:100%" alt="">`:SCI.svg(x.k)}</div></div>`));
    sciShow(add,560,620);
    add(blocker(b.k,b.k==='leo'?620:560,b.k==='leo'?190:250,b.k==='leo'?460:340,{id:'blk',cls:S.bst?(FRIENDS.includes(b.k)?'aside':'away'):'',z:7}));
    add(`<div class="idea" style="left:40px;top:270px;white-space:normal;width:480px;font-size:36px">${T(S.brole==='child'?b.t:`${CAPW(cast[0])} can't see!`)}</div>`);
    if(S.brole==='child'&&!S.bst)add(`<div class="idea" style="left:40px;top:420px;background:#fff">What can you say?</div>`);
    if(S.bst===1)add(cFrame(S.brole==='child'?"Excuse me. I can't see.":'Sure.',740,{a:1,left:100,w:1250}));
    if(S.bst===2)add(cFrame('Thank you.',740,{a:1,left:100,w:1250}));
  }else if(n===5){
    S.hs.forEach((w,i)=>{const x=60+i*350,open=i<S.at||(i===S.at&&S.hst>=1);
      add(`<div class="frame7${i<S.at?' ok':''}" style="left:${x}px;top:150px;width:300px;height:300px">${open?partSvg(w):''}</div>`);
      if(i<S.at||(i===S.at&&S.hst>=2))add(`<div class="idea" style="left:${x+20}px;top:470px;font-size:30px">${T(w)}</div>`);
      add(chImg(FRIENDS[i],i===S.at&&S.hst===0?'ok':'happy',x+40,200,520,{id:'f'+i,cls:open?'aside':(i===S.at?'hl':''),z:6,attr:'data-act="fr:'+i+'"'}));});
    add(starsRow(S.stars,1150,790,{of:4}));
    if(S.at<4&&S.hst===0)add(`<div class="idea" style="left:500px;top:800px;font-size:40px;background:#fff">What can you say?</div>`);
    if(S.at<4&&S.hst===1)add(`<div class="idea" style="left:500px;top:800px;font-size:40px">${T(whatQ(S.hs[S.at]))}</div>`);
    if(S.at<4&&S.hst===2)add(`<div class="idea" style="left:500px;top:800px;font-size:40px;background:#fff">Thank you!</div>`);
  }else if(n===6){
    makeFig(cast[0],1470,150,330,{tag:false});
    const s=SCENES[S.sc];
    SCENES.forEach((x,i)=>add(`<div class="scard" style="left:${40+i*200}px;top:110px;width:180px;height:130px;cursor:pointer${S.sc===i?';border-color:var(--coral);box-shadow:0 0 0 7px var(--coral)':''}" data-act="sc:${i}"><div class="sciobj" style="left:40px;top:10px;width:100px;height:100px">${SCI.svg(x.k)}</div></div>`));
    add(`<div class="frame7" style="left:330px;top:280px;width:560px;height:440px">${SCI.svg(s.k)}</div>`);
    if(!S.rst)add(`<div style="position:absolute;left:520px;top:300px;width:420px;height:440px;z-index:6;background:#2C4A85;border:6px solid #1A1A1A;border-radius:200px 200px 40px 40px;opacity:.92"></div>`);
    add(`<div class="idea" style="left:960px;top:300px;white-space:normal;width:440px;font-size:34px">${T(s.t)}</div>`);
    add(`<div class="idea" style="left:960px;top:420px;background:#fff;white-space:normal;width:440px;font-size:32px">${T(S.rrole==='child'?(nm||'You')+" can't see.":'Teacher can\'t see.')}</div>`);
    if(S.rst===1)add(cFrame(S.rrole==='child'?'Sure.':'Thank you.',760,{a:1,left:330,w:1000}));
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
  if(n===2&&t==='rv'){set({hl:'r_'+k});word('pt_'+k);}
  if(n===4&&t==='b')set({bi:+k,bst:0});
  if(n===5&&t==='fr'&&+k===S.at&&S.hst===0)fire({t:'shake',sel:'#f'+k}); // tapping alone never moves the friend
  if(n===6&&t==='sc')set({sc:+k,rst:0});
  if(n===7&&t==='rp')set({rph:k,rfr:0});
}
function onDone(m){}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:'Isla: "Look! Bubbles!"',f:()=>sayLine('isla','bubbles')},
    {l:'"What can you see?"',q:1,f:()=>word('n_see')},
    {l:'"Can Zoe see?"',q:1,f:()=>word('n_cansee'),m:'Point to Zoe behind Alex'},
    {l:'Zoe: "Oh no!"',f:()=>sayLine('zoe','ohno')},
    {l:'"What can you say?"',q:1,f:()=>word('n_whatsay'),m:'Any guess is fine. The story shows it next.'}];
  if(n===2)return[
    {l:`${N} says it (do the gesture too)`,btns:PH.map(([k,t])=>({t,on:S.hl===k,f:()=>{set({hl:k});sayLine(c,k);}}))},
    {l:S.hide?'Words are hidden: point, child says it':'Hide the words (say it from the picture)',f:()=>set({hide:S.hide?0:1,said:[]}),on:!!S.hide},
    {l:'They said it ✓ show the words',btns:PH.map(([k,t])=>({t,on:S.said.includes(k),f:()=>{set({said:tog(S.said,k),hl:k});}}))},
    {l:'Not yet: play it, they try again',btns:PH.map(([k,t])=>({t:'▶ '+t,f:()=>{set({hl:k});word('p_'+k);}}))},
    {l:'Review: "Point to your …!"',btns:['eyes','ears','nose','hands'].map(w=>({t:w,on:S.hl==='r_'+w,f:()=>{set({hl:'r_'+w});word('pt_'+w);}}))}];
  if(n===3){const P=S.panel,p=PANELS[P];return[
    {l:'Picture',btns:PANELS.map((x,i)=>({t:String(i+1),on:P===i,f:()=>{storyTok++;stopSpeechAll();set({panel:i});}}))},
    {l:`▶ Play picture ${P+1}`,q:1,f:()=>playPanel(P),m:'Words light up'},
    ...(P===1?[{l:'PAUSE: "What can Zoe say?"',q:1,f:()=>word('n_whatsay')}]:[]),
    ...(P===4?[{l:'"What can Isla say?" (before playing)',q:1,f:()=>word('n_whatsay')}]:[]),
    {l:'Replay one line',btns:p.lines.map(([cc,k])=>({t:`${nm(cc)}: ${LINES[k].t}`,f:()=>sayLine(cc,k,{cap:1})}))},
    {l:P<4?`Next picture (${P+2}) →`:'Story finished',f:()=>{if(P<4){storyTok++;stopSpeechAll();set({panel:P+1});}}}];}
  if(n===4){const b=BLOCK[S.bi];return[
    {l:'What is in the way? (or the child taps one)',btns:BLOCK.map((x,i)=>({t:x.k==='leo'?'Leo':x.k==='bigbox'?'box':x.k==='easel'?'poster':x.k,on:S.bi===i,f:()=>set({bi:i,bst:0})}))},
    {l:'Who can\'t see?',btns:[{t:'The child',on:S.brole==='child',f:()=>set({brole:'child',bst:0})},{t:`Swap: ${N}`,on:S.brole!=='child',f:()=>set({brole:'char',bst:0})}]},
    ...(S.brole==='child'?[
      {l:'"What can you say?"',q:1,f:()=>word('n_whatsay')},
      {l:`They said both ✓ ${b.k==='leo'?'Leo':N}: "Sure." and it moves`,f:()=>{set({bst:1});sayLine(b.k==='leo'?'leo':c,'sure');fire({t:'celebrate'});}},
      {l:'They said "Thank you." ✓',f:()=>{set({bst:2});sayLine(c,'great');}},
      {l:'Not yet: model "Excuse me. I can\'t see."',f:()=>word('p_both')}]
    :[{l:`${N}: "Excuse me. I can't see."`,q:1,f:()=>sayLine(c,'both')},
      {l:`The child said "Sure." ✓ it moves, ${N}: "Thank you."`,f:()=>{set({bst:1});sayLine(c,'thanks');}},
      {l:'Not yet: model "Sure."',f:()=>word('n_sure')}]),
    {l:'Next one →',f:()=>set({bi:(S.bi+1)%BLOCK.length,bst:0})}];}
  if(n===5){const done=S.at>=4,f=FRIENDS[S.at],w=S.hs[S.at];return[
    {l:done?'All four pictures found! ★':S.hst===0?`Picture ${S.at+1}: waiting for "Excuse me. I can't see."`:S.hst===1?`Showing: ${w}. Waiting for the name`:'Named ✓ waiting for "Thank you."',note:done?'':'Tapping a friend only shakes them.'},
    {l:'"What can you say?"',q:1,f:()=>word('n_whatsay')},
    ...(done?[]:[
      {l:`They said both ✓ ${nm(f)}: "Sure." and moves`,f:()=>{if(S.hst!==0)return;set({hst:1});sayLine(f,'sure');}},
      {l:`They said "Excuse me." only → ${nm(f)}: "Yes?"`,f:()=>sayLine(f,'yes')},
      {l:`They named it ✓ star ("${thisIs(w)}")`,f:()=>{if(S.hst!==1)return;set({hst:2,stars:Math.min(4,S.stars+1)});fire({t:'celebrate'});}},
      {l:'They said "Thank you." ✓ next picture →',hot:1,f:()=>{if(S.hst<1)return;sayLine(f,'great');set({at:S.at+1,hst:0});}},
      {l:'Not yet: "Say it with me!" then model',f:()=>{word('n_say2');setTimeout(()=>word(S.hst===0?'p_both':S.hst===1?'w_'+w:'p_thanks'),1300);}}]),
    {l:'Play again (new pictures)',f:()=>set({hs:shuffle(REVIEW).slice(0,4),at:0,hst:0,stars:0})}];}
  if(n===6)return[
    {l:'Scene (or the child taps one)',btns:SCENES.map((x,i)=>({t:x.t,on:S.sc===i,f:()=>set({sc:i,rst:0})}))},
    {l:'Who can\'t see?',btns:[{t:'The child',on:S.rrole==='child',f:()=>set({rrole:'child',rst:0})},{t:'Swap: you (teacher)',on:S.rrole!=='child',f:()=>set({rrole:'teacher',rst:0})}]},
    {l:S.rrole==='child'?'Block the camera. Wait for "Excuse me. I can\'t see."':'The child blocks. You say "Excuse me. I can\'t see."',note:''},
    {l:S.rrole==='child'?'They asked ✓ you say "Sure." and move (the view opens)':'They said "Sure." ✓ the view opens, you say "Thank you."',f:()=>{set({rst:1});fire({t:'celebrate'});}},
    ...(S.rrole==='child'?[{l:'They said "Thank you." ✓ "You\'re welcome!"',f:()=>word('n_welcome')}]:[]),
    {l:'Not yet: model the phrase',f:()=>word(S.rrole==='child'?'p_both':'n_sure')},
    {l:'Next scene →',f:()=>set({sc:(S.sc+1)%SCENES.length,rst:0})}];
  return[];
}
