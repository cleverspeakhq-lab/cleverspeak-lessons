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
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,hide:0,said:[],panel:0,bi:0,bst:0,brole:'child',
  hs:shuffle(REVIEW).slice(0,4),at:0,hst:0,stars:0,
  sc:0,rst:0,rrole:'child',rph:'excuse',rfr:0});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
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
  {l:`${N} answers back`,f:()=>{const k=S.rph;sayL(c,k==='excuse'?'yes':k==='cantsee'?'sure':k==='sure'?'thanks':'great');}}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);};
const WALL='#EEF4FF';
const wC=(svg,label,x,y,w,h,o)=>{o=o||{};return bbCard('',x,y,w,h,{html:svg,t:o.nol?'':label,on:o.hl,ok:o.ok,hid:o.nolab,act:o.act,id:o.id,fs:o.fs});};
const chipL=(t,x,y)=>`<div style="position:absolute;left:${x}px;top:${y}px;z-index:6;background:#fff;border:4px solid #16223F;border-radius:99px;padding:2px 22px;font:700 32px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap">${T(t)}</div>`;
const tBox=(t,x,y,w,fs)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;z-index:5;background:#fff;border:5px solid #16223F;border-radius:30px;padding:14px 24px;box-sizing:border-box;font:700 ${fs||38}px/1.2 Fredoka,system-ui,sans-serif;color:#16223F">${T(t)}</div>`;
function phCard(k,x,y,w,h,o){o=o||{};return wC(SCI.svg(PHI[k]),PHT[k],x,y,w,h,{fs:o.fs||36,hl:o.hl,ok:o.ok,nolab:o.nolab,act:o.act});}
function foam(x,y){let s='';const cols=['#FF8FB8','#FFC83D','#8EC5F0','#9ED36A','#fff'];for(let i=0;i<9;i++){const r=14+(i%3)*8;s+=`<i style="left:${(i*23)%90}px;top:${40+(i%4)*6}px;width:${r}px;height:${r}px;background:${cols[i%5]};animation-delay:${(i*.17).toFixed(2)}s"></i>`;}return `<div class="foam" style="left:${x}px;top:${y}px;width:110px;height:60px">${s}</div>`;}
function sciShow(add,x,y){add(`<div class="stable" style="left:${x}px;top:${y}px;width:340px"></div><div class="sciobj" style="left:${x+105}px;top:${y-160}px;width:160px;height:160px">${SCI.svg('flask')}</div>`+foam(x+130,y-190));}
function blocker(k,x,y,h,o){o=o||{};if(FRIENDS.includes(k))return chImg(k,o.e||'ok',x,y,h,o);return `<div class="blk7${o.cls?' '+o.cls:''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${h}px;height:${h}px">${SCI.svg(k)}</div>`;}
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL);
  add(bbFig(face(cast[0],'excited'),30,860,520));
  if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
  PH.forEach(([k],i)=>add(phCard(k,520+(i%2)*400,160+Math.floor(i/2)*290,360,260,{hl:S.rph===k,fs:34,nolab:S.rph===k&&!S.rfr,act:'rp:'+k})));
}
// Story bubbles per picture: [x,y] = left-anchored, {r,y} = right-anchored.
const SBUB=[{bubbles:[150,250]},{ohno:[880,300]},{excuse:[800,230],cantsee:[1110,230],yes:{r:700,y:250}},{sure:[250,230],thanks:[760,250]},{both:[880,220],sorrysure:[150,250],thanks:[1180,300]}];
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALL);
  if(n===1){
    sciShow(add,980,600);
    add(bbFig(face('isla','excited'),200,860,420)+bbFig(face('leo','happy'),420,860,440)+bbFig(face('zoe',S.last.zoe?'sad':'ok'),960,860,420)+bbFig(face('alex','happy'),800,860,520));
    if(S.last.isla)add(bbLit(S.last.isla,120,300,{fs:38}));
    if(S.last.zoe)add(bbLitR(S.last.zoe,300,{fs:38,right:1560}));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),30,860,520));
    const sp=S.active&&S.last[S.active]?S.active:cast[0];if(S.last[sp])add(bbLit(S.last[sp],30,160,{tx:80}));
    PH.forEach(([k],i)=>add(phCard(k,420+(i%2)*330,150+Math.floor(i/2)*290,310,260,{hl:S.hl===k,ok:S.said.includes(k),nolab:S.hide&&!S.said.includes(k),act:'ph:'+k,fs:32})));
    add(chipL('Point to your…',1110,150));
    ['eyes','ears','nose','hands'].forEach((w,i)=>add(wC(partSvg(w),w,1110+(i%2)*225,215+Math.floor(i/2)*240,205,220,{fs:28,hl:S.hl==='r_'+w,act:'rv:'+w})));
  }else if(n===3){
    const P=S.panel,p=PANELS[P],nl=p.n;
    add(`<div style="position:absolute;left:60px;top:145px;width:1480px;height:735px;border:6px solid #1A1A1A;border-radius:30px;overflow:hidden;background:linear-gradient(#EEF4FF 0 72%,#E3B27A 72%);z-index:1"></div>`);
    add(`<div style="position:absolute;left:50%;transform:translateX(-50%);top:162px;z-index:9;background:#E0559A;color:#fff;font:700 34px Fredoka,system-ui,sans-serif;border:5px solid #1A1A1A;border-radius:999px;padding:4px 22px">Picture ${P+1} of 5</div>`);
    const F=(c,e,x,h)=>add(bbFig(face(c,e),x,775,h));
    if(P===0){sciShow(add,630,560);F('isla','excited',250,420);F('leo','happy',1150,440);}
    if(P===1||P===2){sciShow(add,1150,560);F('zoe',P===1?'sad':'ok',790,380);F('alex','happy',680,470);}
    if(P===3){sciShow(add,1150,560);F('alex','happy',300,470);F('zoe','excited',760,400);}
    if(P===4){sciShow(add,1150,560);F('leo','surprised',380,440);F('isla','ok',860,400);add(`<div class="blk7" style="left:640px;top:300px;width:300px;height:300px;z-index:7">${SCI.svg('easel')}</div>`);}
    p.lines.forEach(([c,k])=>{const b=SBUB[P][k];if(!b)return;add(Array.isArray(b)?bbLit(k,b[0],b[1],{fs:38,tx:70}):bbLitR(k,b.y,{fs:38,right:b.r}));});
    add(`<div style="position:absolute;left:66px;right:66px;top:790px;height:84px;z-index:8;background:${S.lit===nl?'#FFE9DF':'#fff'};border-top:5px solid #1A1A1A;border-radius:0 0 26px 26px;font:700 40px Nunito,system-ui,sans-serif;color:#16223F;display:flex;align-items:center;justify-content:center">${T(LINES[nl].t)}</div>`);
  }else if(n===4){
    const b=BLOCK[S.bi];
    BLOCK.forEach((x,i)=>add(`<div class="scard" style="left:${40+i*180}px;top:150px;width:160px;height:120px;cursor:pointer${S.bi===i?';border-color:var(--coral);box-shadow:0 0 0 7px var(--coral)':''}" data-act="b:${i}"><div class="sciobj" style="left:30px;top:6px;width:100px;height:100px">${FRIENDS.includes(x.k)?`<img src="${faceImg(x.k,'ok')}" style="height:100%" alt="">`:SCI.svg(x.k)}</div></div>`));
    sciShow(add,780,620);
    add(blocker(b.k,b.k==='leo'?820:780,b.k==='leo'?250:270,b.k==='leo'?440:340,{id:'blk',cls:S.bst?(FRIENDS.includes(b.k)?'aside':'away'):'',z:7}));
    if(b.k==='leo'&&S.last.leo)add(bbLit(S.last.leo,S.bst?1010:820,S.bst?380:160,{fs:36}));
    add(tBox(S.brole==='child'?b.t:`${CH[cast[0]].name} can't see!`,40,310,500,38));
    if(S.bst===1)add(bbSent(S.brole==='child'?"Excuse me. I can't see.":'Sure.'));
    if(S.bst===2)add(bbSent('Thank you.'));
    add(bbFig(face(cast[0],S.bst?'happy':'ok'),1300,860,500));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],230,{fs:36}));
  }else if(n===5){
    S.hs.forEach((w,i)=>{const x=60+i*350,open=i<S.at||(i===S.at&&S.hst>=1),f=FRIENDS[i];
      add(`<div class="frame7${i<S.at?' ok':''}" style="left:${x}px;top:150px;width:300px;height:300px">${open?partSvg(w):''}</div>`);
      if(i<S.at||(i===S.at&&S.hst>=2))add(chipL(w,x+20,470));
      add(chImg(f,i===S.at&&S.hst===0?'ok':'happy',x+40,200,520,{id:'f'+i,cls:open?'aside':(i===S.at?'hl':''),z:6,attr:'data-act="fr:'+i+'"'}));
      if(i===S.at&&S.last[f]&&S.lit===S.last[f])add(bbLit(S.last[f],x+10,520,{fs:34}));});
    add(bbStars(S.stars,4,1150,790));
  }else if(n===6){
    const s=SCENES[S.sc];
    SCENES.forEach((x,i)=>add(`<div class="scard" style="left:${40+i*200}px;top:150px;width:180px;height:130px;cursor:pointer${S.sc===i?';border-color:var(--coral);box-shadow:0 0 0 7px var(--coral)':''}" data-act="sc:${i}"><div class="sciobj" style="left:40px;top:10px;width:100px;height:100px">${SCI.svg(x.k)}</div></div>`));
    add(`<div class="frame7" style="left:330px;top:300px;width:560px;height:420px">${SCI.svg(s.k)}</div>`);
    if(!S.rst)add(`<div style="position:absolute;left:520px;top:320px;width:420px;height:420px;z-index:6;background:#2C4A85;border:6px solid #1A1A1A;border-radius:200px 200px 40px 40px;opacity:.92"></div>`);
    add(tBox(s.t,960,300,360,34));
    add(tBox(S.rrole==='child'?(nm||'You')+" can't see.":"Teacher can't see.",960,440,360,32));
    if(S.rst===1)add(bbSent(S.rrole==='child'?'Sure.':'Thank you.'));
    add(bbFig(face(cast[0],'happy'),1335,860,380));
  }
}
function bbQ(){const n=SLIDES[S.slide].n;
  if(n===4&&S.brole==='child'&&!S.bst)return{t:'What can you say?',k:'ask'};
  if(n===5&&S.at<4){if(S.hst===0)return{t:'What can you say?',k:'ask'};if(S.hst===1)return{t:whatQ(S.hs[S.at]),k:'ask'};return{t:'Thank you!',k:'praise'};}
  if(n===5&&S.at>=4)return{t:'All four found!',k:'praise'};
  return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
let storyTok=0;
async function playPanel(P){const t=++storyTok;const p=PANELS[P];
  set({lit:p.n});say('narr',p.n,{nb:1});await waitDone('narr',p.n);await wait(400);
  for(const [c,k] of p.lines){if(t!==storyTok)return;if(c==='narr'){set({lit:k});say('narr',k,{nb:1});}else bbSay(c,k);await waitDone(c,k);await wait(650);}}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2&&t==='ph'){set({hl:k});if(!S.hide||S.said.includes(k))sayL(S.active,k);}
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
    {l:'Isla: "Look! Bubbles!"',f:()=>sayL('isla','bubbles')},
    {l:'"What can you see?"',q:1,f:()=>word('n_see')},
    {l:'"Can Zoe see?"',q:1,f:()=>word('n_cansee'),m:'Point to Zoe behind Alex'},
    {l:'Zoe: "Oh no!"',f:()=>sayL('zoe','ohno')},
    {l:'"What can you say?"',q:1,f:()=>word('n_whatsay'),m:'Any guess is fine. The story shows it next.'}];
  if(n===2)return[
    {l:`${N} says it (do the gesture too)`,btns:PH.map(([k,t])=>({t,on:S.hl===k,f:()=>{set({hl:k});sayL(c,k);}}))},
    {l:S.hide?'Words are hidden: point, child says it':'Hide the words (say it from the picture)',f:()=>set({hide:S.hide?0:1,said:[]}),on:!!S.hide},
    {l:'They said it ✓ show the words',btns:PH.map(([k,t])=>({t,on:S.said.includes(k),f:()=>{set({said:tog(S.said,k),hl:k});}}))},
    {l:'Not yet: play it, they try again',btns:PH.map(([k,t])=>({t:'▶ '+t,f:()=>{set({hl:k});word('p_'+k);}}))},
    {l:'Review: "Point to your …!"',btns:['eyes','ears','nose','hands'].map(w=>({t:w,on:S.hl==='r_'+w,f:()=>{set({hl:'r_'+w});word('pt_'+w);}}))}];
  if(n===3){const P=S.panel,p=PANELS[P];return[
    {l:'Picture',btns:PANELS.map((x,i)=>({t:String(i+1),on:P===i,f:()=>{storyTok++;stopSpeechAll();set({panel:i,lit:null});}}))},
    {l:`▶ Play picture ${P+1}`,q:1,f:()=>playPanel(P),m:'Words light up'},
    ...(P===1?[{l:'PAUSE: "What can Zoe say?"',q:1,f:()=>word('n_whatsay')}]:[]),
    ...(P===4?[{l:'"What can Isla say?" (before playing)',q:1,f:()=>word('n_whatsay')}]:[]),
    {l:'Replay one line',btns:p.lines.map(([cc,k])=>({t:`${nm(cc)}: ${LINES[k].t}`,f:()=>bbSay(cc,k)}))},
    {l:P<4?`Next picture (${P+2}) →`:'Story finished',f:()=>{if(P<4){storyTok++;stopSpeechAll();set({panel:P+1,lit:null});}}}];}
  if(n===4){const b=BLOCK[S.bi];return[
    {l:'What is in the way? (or the child taps one)',btns:BLOCK.map((x,i)=>({t:x.k==='leo'?'Leo':x.k==='bigbox'?'box':x.k==='easel'?'poster':x.k,on:S.bi===i,f:()=>set({bi:i,bst:0})}))},
    {l:'Who can\'t see?',btns:[{t:'The child',on:S.brole==='child',f:()=>set({brole:'child',bst:0})},{t:`Swap: ${N}`,on:S.brole!=='child',f:()=>set({brole:'char',bst:0})}]},
    ...(S.brole==='child'?[
      {l:'"What can you say?"',q:1,f:()=>word('n_whatsay')},
      {l:`They said both ✓ ${b.k==='leo'?'Leo':N}: "Sure." and it moves`,f:()=>{set({bst:1});sayL(b.k==='leo'?'leo':c,'sure');fire({t:'celebrate'});}},
      {l:'They said "Thank you." ✓',f:()=>{set({bst:2});sayL(c,'great');}},
      {l:'Not yet: model "Excuse me. I can\'t see."',f:()=>word('p_both')}]
    :[{l:`${N}: "Excuse me. I can't see."`,q:1,f:()=>sayL(c,'both')},
      {l:`The child said "Sure." ✓ it moves, ${N}: "Thank you."`,f:()=>{set({bst:1});sayL(c,'thanks');}},
      {l:'Not yet: model "Sure."',f:()=>word('n_sure')}]),
    {l:'Next one →',f:()=>set({bi:(S.bi+1)%BLOCK.length,bst:0})}];}
  if(n===5){const done=S.at>=4,f=FRIENDS[S.at],w=S.hs[S.at];return[
    {l:done?'All four pictures found! ★':S.hst===0?`Picture ${S.at+1}: waiting for "Excuse me. I can't see."`:S.hst===1?`Showing: ${w}. Waiting for the name`:'Named ✓ waiting for "Thank you."',note:done?'':'Tapping a friend only shakes them.'},
    {l:'"What can you say?"',q:1,f:()=>word('n_whatsay')},
    ...(done?[]:[
      {l:`They said both ✓ ${nm(f)}: "Sure." and moves`,f:()=>{if(S.hst!==0)return;set({hst:1});sayL(f,'sure');}},
      {l:`They said "Excuse me." only → ${nm(f)}: "Yes?"`,f:()=>sayL(f,'yes')},
      {l:`They named it ✓ star ("${thisIs(w)}")`,f:()=>{if(S.hst!==1)return;set({hst:2,stars:Math.min(4,S.stars+1)});fire({t:'celebrate'});}},
      {l:'They said "Thank you." ✓ next picture →',hot:1,f:()=>{if(S.hst<1)return;sayL(f,'great');set({at:S.at+1,hst:0});}},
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

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','What can you see? Can Zoe see?'],2:['listen','Listen and say. Do the action!'],3:['story','Listen to the story.'],4:['talk',"Excuse me. I can't see."],5:['play','Ask nicely. Then say what you see!'],6:['talk',"Act it out! I can't see."],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
