// SEARCH: An interactive online English lesson for young children: taking turns, It's your turn. It's my turn. Thank you. Good job! Let's play together., an original animated story about two friends sharing a ball game, a pass-the-turn token game, a build-a-tower-together challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u3l3',title:"Let's Play Together",num:3};
const PH=[['yourturn',"It's your turn."],['myturn',"It's my turn."],['thanks','Thank you.'],['goodjob','Good job!'],['letsplay',"Let's play together."]];
const PHT={};PH.forEach(([k,t])=>{PHT[k]=t;});
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  yourturn:{t:"It's your turn.",r:1,f:'happy'},myturn:{t:"It's my turn.",r:1,f:'excited'},myturn_x:{t:"It's my turn!",f:'surprised'},
  thanks:{t:'Thank you.',r:1,f:'happy'},goodjob:{t:'Good job!',r:1,f:'excited'},letsplay:{t:"Let's play together.",r:1,f:'happy'},
  goahead:{t:'Go ahead!',f:'happy'},redblue:{t:'Red or blue?',q:1},yay:{t:'Yay!',f:'excited'},great:{t:'Great!',f:'happy'},cool:{t:'Cool!',f:'excited'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_whatplay:{t:'What are they going to play?',q:1,who:'narr'},n_ballgame:{t:'They want to play a ball game.',who:'narr'},
  n_who:{t:'Who says it?',q:1,who:'narr'},n_whatsay:{t:'What can they say?',q:1,who:'narr'},n_whatshould:{t:'What should they say?',q:1,who:'narr'},
  s1:{t:'Leo and Zoe want to play.',who:'narr'},s2:{t:'They both want a turn.',who:'narr'},s3:{t:'Zoe stops. She has an idea.',who:'narr'},
  s4:{t:'They take turns.',who:'narr'},s5:{t:'They play together.',who:'narr'},
};
PH.forEach(([k,t])=>{LINES['p_'+k]={t,who:'narr'};});
const LINE_ORDER=['hello','yourturn','myturn','thanks','goodjob','letsplay','goahead','redblue','yay','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=3;
const CAST={0:['isla','alex','leo','zoe'],1:['leo','zoe'],2:['leo','zoe'],3:['leo','zoe'],4:['leo','zoe'],5:['zoe'],6:['zoe'],7:['zoe'],8:['isla','alex','leo','zoe']};
const PANELS=[
  {n:'s1',lines:[]},
  {n:'s2',lines:[['leo','myturn_x'],['zoe','myturn_x']]},
  {n:'s3',lines:[['zoe','yourturn'],['leo','thanks']]},
  {n:'s4',lines:[['zoe','goodjob'],['leo','yourturn'],['zoe','thanks']],toss:'leo'},
  {n:'s5',lines:[['zoe','letsplay'],['leo','goodjob']]},
];
// "What should they say?" moments: the target phrase, and sensible alternatives the teacher can accept.
const MOM=[{k:'wait',t:'Zoe waited. Now…',target:'myturn',ok:['myturn','yourturn'],who:'zoe'},{k:'give',t:'Leo gives the ball.',target:'thanks',ok:['thanks'],who:'zoe'},{k:'goal',t:'Zoe gets it in!',target:'goodjob',ok:['goodjob','yay'],who:'leo'}];
const BCOL={red:'#E53935',blue:'#2467C9'};
const STATE0=()=>({cap:null,lit:null,reach:false,hl:null,panel:0,toss:0,tossBy:null,score:0,mom:0,ans:{},okm:{},tok:'t',want:false,kind:0,chip:null,turn:'you',tower:[],ph:null,rtok:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Game time',stage:'Stage 1 · Introduction · 2 min',min:2,slots:2,
  say:'"What are they going to play?" Invite a guess. Leo reaches for the ball first. Zoe: "Let\'s play together."',does:'Guesses ("ball", "game") or points.',goal:"Let's take turns!",
  br:[['Says "ball"','"Yes! A ball game!"'],['Guesses something else','"Maybe! Look, a ball and a basket."'],['No answer','Point to the ball and the basket. Model "A ball game!"']],
  tips:['Keep it short. The story comes soon.']},
 {n:2,title:'Phrase discovery',stage:'Stage 2 · Discover words · 4 min',min:4,slots:2,
  say:"Say each phrase with a gesture: your turn (open hand out), my turn (hand on chest), thank you (smile), good job (thumbs up). The child copies. Ask \"Who says it?\"",does:'Copies the gesture, chooses who speaks, tries a phrase.',goal:"It's your turn. My turn. Thank you. Good job!",
  br:[['Does the gesture','"Yes!" Do it together and say the phrase.'],['Chooses a friend','That friend says it. Next phrase.'],['Says a phrase','React for real: "Thank you!"'],['No answer','Do the gesture, play the phrase once, move on.']],
  tips:['The child taps Leo or Zoe to choose who speaks, then taps a phrase.','No long drill. One or two rounds of each.']},
 {n:3,title:'Story: My Turn!',stage:'Stage 3 · Language model · 4 min',min:4,slots:0,
  say:"Read each picture, then tap › for the next one. Pause before picture 3: \"What can they say?\"",does:'Listens and suggests a phrase at the pause.',goal:"It's your turn.",
  br:[['Says "Your turn"','"Yes! It\'s your turn!" Play picture 3.'],['Says "Share"','"Yes! They can take turns. It\'s your turn!"'],['Says "No!"','"Hmm, both want it. What can Zoe say?"'],['No answer','Model it with the gesture, then play.']],
  tips:['Nobody is bad here. Both friends just want to play.','Narration plays only when you press it. The words light up.']},
 {n:4,title:'What should they say?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:2,
  say:'Show each moment: "What should they say?" The child says or taps a phrase. Accept sensible answers and model the target.',does:'Says or chooses a phrase for each moment.',goal:"It's your turn. / Thank you. / Good job!",
  br:[['Says "You play."','"Yes, it\'s your turn!" Accept it.'],['Taps a phrase that fits','"Yes!" Accept, the friend says it.'],['Taps one that doesn\'t fit','"Hmm. Leo gives the ball. What can Zoe say?"'],['No answer','Light up two phrases to choose from.']],
  tips:['Accept any phrase that makes sense, then model the target.']},
 {n:5,title:'Pass the Turn',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'The star token moves only with words: "It\'s your turn." passes it, "It\'s my turn." takes it. The one with the token throws the ball. Use "Thank you" and "Good job" naturally.',does:'Says a turn phrase to move the token, then throws.',goal:"It's my turn!",
  rules:'Rule: no words, no token.',
  br:[['Says "My turn!"','"Yes, it\'s your turn. Go ahead!" Move the token.'],['Just taps the token','"What can you say?" Wait.'],['Says "Thank you" or "Good job"','Add a heart. React for real.'],['Forgets to pass it back','"Can I have a turn?" Wait for "It\'s your turn."']],
  tips:['10 balls in the basket together wins. Nobody loses.','The child taps the token when they want it. It pulses until they say the words.']},
 {n:6,title:"Let's Play Together",stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'Build a tower together. Take turns. On each turn the child chooses: "Red or blue?" You take turns too. Let the child start, wait and respond.',does:'Takes turns, chooses a block, uses the phrases with you.',goal:"It's your turn. My turn.",
  br:[['Says a phrase','React for real and take your turn.'],['Chooses but says nothing','"Red! Good job! Whose turn is it?"'],['Takes two turns','"Hmm, it\'s my turn!" Smile.'],['Says "Let\'s play together"','Yes! New tower.']],
  tips:['No score. Follow the child and enjoy it.','The phrase cards at the bottom are reminders. Light one up only if needed.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"Which phrase do you like?" Then use it once for real: pass the token, say thank you or good job. Praise waiting, inviting and taking turns.',does:'Chooses a phrase and uses it once.',goal:"It's your turn. Thank you.",
  br:[['Uses it alone','"You said it by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the behavior: "You waited! You said thank you!"']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Understands the turn-taking in the story','Says "It\'s my turn." at the right moment','Says "It\'s your turn." to pass a turn','Says "Thank you." or "Good job!" to a partner','Uses at least two phrases in the shared game'];
const WORD_LIST=PH.map(p=>p[1]);
const GUIDE=GUIDE_U3;
const RECAP=[{k:'token',t:'Took turns'},{k:'ask',t:'Said "It\'s your turn."'},{k:'check',t:'Said "Thank you." / "Good job!"'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Child chooses a phrase (or light it up)',btns:PH.map(([k,t])=>({t,on:S.ph===k,f:()=>{set({ph:k});word('p_'+k);}}))},
  {l:'Make the moment',btns:[{t:'Token: me',on:S.rtok==='t',f:()=>set({rtok:'t'})},{t:'Token: child',on:S.rtok==='s',f:()=>set({rtok:'s'})}]},
  {l:`${N} reacts`,row:['thanks','goodjob','yourturn']}];

/* ---------- student screen ---------- */
function phIcon(k){
  const tok='<circle cx="100" cy="100" r="26" fill="#FFC83D" stroke="#1A1A1A" stroke-width="5"/><path d="M100 84l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#fff" stroke="#1A1A1A" stroke-width="2"/>';
  const arrow=(x1,x2)=>`<path d="M${x1} 140H${x2}" stroke="#EF8A68" stroke-width="10" stroke-linecap="round"/><path d="M${x2} 140l${x2>x1?-16:16}-14v28z" fill="#EF8A68"/>`;
  const person=(x,c)=>`<g transform="translate(${x} 60) scale(.8)"><circle cx="50" cy="30" r="17" fill="${c}" stroke="#1A1A1A" stroke-width="5"/><path d="M20 92q0-36 30-36t30 36z" fill="${c}" stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round"/></g>`;
  if(k==='yourturn')return `<svg viewBox="0 0 200 200">${person(0,'#DDE5F3')}${person(120,'#EF8A68')}${tok}${arrow(70,150)}</svg>`;
  if(k==='myturn')return `<svg viewBox="0 0 200 200">${person(0,'#EF8A68')}${person(120,'#DDE5F3')}${tok}${arrow(130,50)}</svg>`;
  if(k==='thanks')return `<svg viewBox="0 0 200 200"><path d="M100 172C30 120 22 86 40 60s52-20 60 8c8-28 42-34 60-8s10 60-60 112z" fill="#FF6B8B" stroke="#1A1A1A" stroke-width="7" stroke-linejoin="round"/><path d="M58 74q8-12 22-12" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/></svg>`;
  if(k==='goodjob')return STAR;
  return `<svg viewBox="0 0 200 200">${person(10,'#EF8A68')}${person(110,'#2467C9')}<path d="M80 150q20 14 40 0" stroke="#1A1A1A" stroke-width="6" fill="none" stroke-linecap="round"/>${CSObj.svg('ball').replace('<svg','<svg x="76" y="128" width="48" height="48"')}</svg>`;
}
function phCard(k,x,y,w,h,o){o=o||{};return `<div class="bbc${o.on||o.hl?' on':''}${o.ok?' ok':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.act?` data-act="${o.act}"`:o.attr?' '+o.attr:''}><div class="pic">${phIcon(k)}</div><div class="lab" style="font-size:${o.fs||36}px">${T(PHT[k])}</div></div>`;}
const chipStrip=()=>`<div class="bbsay">You can say:${PH.slice(0,4).map(([k,t],i)=>`<span style="font-size:34px;padding:8px 18px;${S.chip===i?'background:#FFE9DF;border-color:#EF8A68':''}">${T(t)}</span>`).join('')}</div>`;
const BASKET={x:700,y:340,w:200};
function basketWithBalls(n){let o=objHtml('basket',BASKET.x,BASKET.y,BASKET.w,{attr:'data-act="throw"'});
  if(n)o+=`<div class="cnt" style="left:${BASKET.x+BASKET.w-30}px;top:${BASKET.y-10}px">${n}</div>`;return o;}
function tossHtml(fromX,fromY){if(!S.toss)return '';const go=fresh('toss'+S.toss+'_'+S.slide+'_'+S.panel);const tx=BASKET.x+45,ty=BASKET.y+40;
  if(!go)return '';return `<div class="tossb go" style="left:${fromX}px;top:${fromY}px;--dx:${tx-fromX}px;--dy:${ty-fromY}px">${CSObj.svg('ball')}</div>`;}
function mom(k,x,y,w,h,o){o=o||{};
  const im=(c,e,l,hh)=>`<img src="${faceImg(c,e)}" alt="" style="left:${l}%;height:${hh}%">`;
  const ball=(l,t,s)=>`<div style="position:absolute;left:${l}%;top:${t}%;width:${s}%;aspect-ratio:1">${CSObj.svg('ball')}</div>`;
  let in_='';
  if(k==='wait')in_=im('leo','ok',4,80)+ball(30,40,18)+im('zoe','happy',58,78);
  if(k==='give')in_=im('leo','happy',4,80)+ball(44,36,18)+im('zoe','excited',58,78);
  if(k==='goal')in_=im('leo','excited',2,80)+`<div style="position:absolute;left:38%;top:44%;width:26%;aspect-ratio:1">${CSObj.svg('basket')}</div>`+ball(44,34,14)+im('zoe','excited',62,78);
  return `<div class="scard${o.hl?' hl':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px${o.hl?';border-color:var(--coral);box-shadow:0 0 0 8px var(--coral)':''}"${o.attr?' '+o.attr:''}><div class="mini">${in_}</div></div>`;}
const WALL='#FFF1F6';
const sayL=(c,k)=>bbSay(c,k);
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL);
  add(bbFig(face(cast[0],'excited'),30,860,520));
  add(bbLit('x',30,160,{tx:80,fs:26,t:'Which one do you like?'}));
  PH.forEach(([k],i)=>add(phCard(k,400+(i%3)*300,160+Math.floor(i/3)*250,270,225,{fs:28,hl:S.ph===k,act:'ph:'+k})));
  if(S.rtok)add(`<div class="token" style="left:${S.rtok==='t'?1020:720}px;top:430px;width:150px;height:150px">${CSObj.svg('token')}</div>`);
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALL);
  if(n===1){
    const [a,b]=cast;
    add(bbFig(face(a,S.reach?'excited':'happy'),120,860,540)+bbFig(face(b,'happy'),1230,860,540));
    add(basketWithBalls(0));
    add(objHtml('ball',S.reach?520:760,S.reach?560:600,110,{hl:S.hl==='ball',attr:'data-act="ball"'}));
    add(bbLitR('x',160,{t:"Let's take turns!"}));
  }else if(n===2){
    const [a,b]=cast,sp=S.active;
    add(bbFig(face(a,'happy'),30,860,500)+bbFig(face(b,'happy'),1320,860,500));
    PH.slice(0,4).forEach(([k],i)=>add(phCard(k,320+i*245,160,230,270,{fs:28,hl:S.hl===k,act:'ph:'+k})));
    cast.forEach((c,i)=>add(`<div style="position:absolute;left:${[30,1320][i]}px;top:360px;width:260px;height:500px;z-index:6;cursor:pointer" data-act="who:${c}"></div>`));
    {const k=S.hl&&PHT[S.hl]?S.hl:PH[0][0];add(sp===b?bbLitR(k,500,{right:1300,fs:44,t:PHT[k]}):bbLit(k,300,500,{fs:44,tx:60,t:PHT[k]}));}
  }else if(n===3){
    const P=S.panel,p=PANELS[P],nl=p.n;
    add(`<div style="position:absolute;left:60px;top:145px;width:1480px;height:735px;border:6px solid #1A1A1A;border-radius:30px;background:#FFF8EE;z-index:1"></div>`);
    add(`<div style="position:absolute;left:50%;transform:translateX(-50%);top:162px;z-index:9;background:#E0559A;color:#fff;font:700 34px Fredoka,system-ui,sans-serif;border:5px solid #1A1A1A;border-radius:999px;padding:4px 22px">Picture ${P+1} of 5</div>`);
    add(bbFig(face('leo',P===1?'surprised':P>=3?'excited':'happy'),200,775,440)+bbFig(face('zoe',P===1?'surprised':P>=3?'excited':'happy'),1150,775,440));
    add(basketWithBalls(P>=3?Math.max(1,S.score):0));
    if(P<=2)add(objHtml('ball',P===0?760:(P===1?745:520),P===1?560:590,110,{}));
    if(P>=3)add(tossHtml(520,520));
    const slot={leo:[[100,0],[450,0]],zoe:[[1080,1],[720,1]]},used={leo:0,zoe:0};
    p.lines.forEach(([c,k])=>{const [x,r]=slot[c][used[c]++];add(bbLit(k,x,225,{fs:38,r,tx:r?90:70}));});
    add(bbPager(P,PANELS.length,440));
    add(`<div style="position:absolute;left:66px;right:66px;top:790px;height:84px;z-index:8;background:${S.lit===nl?'#FFE9DF':'#fff'};border-top:5px solid #1A1A1A;border-radius:0 0 26px 26px;font:700 40px Nunito,system-ui,sans-serif;color:#16223F;display:flex;align-items:center;justify-content:center">${T(LINES[nl].t)}</div>`);
  }else if(n===4){
    add(bbFig(face(cast[0],'happy'),20,880,360));
    add(bbLit('x',20,430,{fs:30,tx:70,t:'What can they say?'}));
    MOM.forEach((m,i)=>{add(mom(m.k,330+i*410,150,380,240,{hl:S.mom===i,attr:`data-act="m:${i}"`}));
      const a=S.ans[i];add(`<div class="frame${S.okm[i]?' a':a?'':' dim'}" style="left:${330+i*410}px;top:410px;width:380px;font-size:36px;padding:8px 10px;text-align:center;white-space:normal">${a?T(PHT[a]||'Yay!'):'…'}</div>`);});
    PH.slice(0,4).forEach(([k],i)=>add(phCard(k,350+i*300,520,270,250,{fs:28,act:'p:'+k})));
  }else if(n===5){
    add(`<div class="side${S.tok==='t'?' on':''}" style="left:40px;top:190px;height:400px"><div class="tl">Teacher</div></div><div class="side${S.tok==='s'?' on':''}" style="left:940px;top:190px;width:430px;height:400px"><div class="tl">${T(nm||'You')}</div></div>`);
    add(basketWithBalls(S.score));
    add(`<div class="token${S.want?' want':''}" style="left:${S.tok==='t'?240:1070}px;top:330px" data-act="token">${CSObj.svg('token')}</div>`);
    if(S.tossBy)add(tossHtml(S.tossBy==='t'?260:1090,280));
    add(bbStars(Math.min(10,S.score),10,40,630));
    add(`<div style="position:absolute;left:850px;top:640px;z-index:6;display:flex;gap:6px">${Array.from({length:Math.min(8,S.kind)},()=>`<div style="width:50px;height:50px">${phIcon('thanks')}</div>`).join('')}</div>`);
    add(bbFig(face(cast[0],'happy'),1400,740,420));
    if(S.lit&&!LINES[S.lit].who)add(bbLitR(S.lit,250,{fs:32}));
    add(chipStrip());
  }else if(n===6){
    add(bbTurn(60,150));
    add(`<div class="shelf" style="left:470px;top:700px;width:460px"></div>`);
    S.tower.forEach((c,i)=>add(`<div class="blk${i===S.tower.length-1&&fresh('blk'+i+S.tower.length)?' pop':''}" style="left:${625+(i%2?14:-14)}px;top:${612-i*78}px;background:${BCOL[c]}"></div>`));
    ['red','blue'].forEach((c,i)=>add(`<div class="bbc" style="left:80px;top:${220+i*240}px;width:230px;height:210px" data-act="b:${c}"><div class="pic"><div class="blk" style="position:relative;background:${BCOL[c]};width:130px;height:80px"></div></div><div class="lab">${c}</div></div>`));
    if(S.tower.length>=6)add(`<div class="idea" style="left:900px;top:560px;font-size:44px">We did it together!</div>`);
    add(bbFig(face(cast[0],'happy'),1330,740,560));
    add(bbLitR('x',160,{fs:36,t:S.turn==='you'?"It's your turn!":'My turn!'}));
    add(chipStrip());
  }
}
function bbQ(){return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
let storyTok=0;
async function playPanel(P){
  const t=++storyTok;const p=PANELS[P];
  set({lit:p.n});say('narr',p.n,{nb:1});await waitDone('narr',p.n);await wait(400);
  for(const [c,k] of p.lines){if(t!==storyTok)return;
    if(p.toss===c&&k==='goodjob'){set({toss:S.toss+1,score:S.score+1});await wait(1200);}
    bbSay(c,k);await waitDone(c,k);await wait(650);}
}
function word2(k){say('narr',k,{cap:1,nb:1});}
function toss(by,force){if(S.tok!==by&&!force)return;set({toss:S.toss+1,tossBy:by,score:S.score+1});setTimeout(()=>fire({t:'hop',c:stageCast()[0]}),1100);}
function addBlock(c){if(S.tower.length>=6)return;set({tower:S.tower.concat([c]),turn:S.turn==='me'?'you':'me'});if(S.tower.length===6)setTimeout(()=>fire({t:'celebrate'}),500);}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='ball')set({hl:S.hl==='ball'?null:'ball'});
  if(n===2&&t==='who'){S.active=k;pushState();}
  if(n===2&&t==='ph'){set({hl:k});sayL(S.active,k);}
  if(n===3&&t==='pg'){const P=Math.max(0,Math.min(PANELS.length-1,S.panel+(+k)));if(P!==S.panel){if(typeof storyTok!=='undefined')storyTok++;stopSpeechAll();set({panel:P,lit:null});}}
  if(n===4&&t==='m')set({mom:+k});
  if(n===4&&t==='p'){const ans=Object.assign({},S.ans);ans[S.mom]=k;const okm=Object.assign({},S.okm);delete okm[S.mom];set({ans,okm});}
  if(n===5&&t==='token'&&S.tok==='t')set({want:true});
  if(n===5&&t==='throw')toss('s');
  if(n===6&&t==='b'&&S.turn==='you')addBlock(k);
  if(n===7&&t==='ph'){set({ph:k});word('p_'+k);}
}
function onDone(m){}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1){const [a,b]=cast;return[
    {l:'"What are they going to play?"',q:1,f:()=>word('n_whatplay'),m:'Accept a guess'},
    {l:`${nm(a)} reaches for the ball first`,f:()=>{set({reach:true});fire({t:'wiggle',c:a});}},
    {l:'"They want to play a ball game."',f:()=>{set({hl:'ball'});word('n_ballgame');}},
    {l:`${nm(b)}: "Let's play together."`,f:()=>sayL(b,'letsplay')},
    {l:'Start again',f:()=>set({reach:false,hl:null})}];}
  if(n===2)return[
    {l:'Who speaks? (the child can tap a friend)',btns:cast.map(x=>({t:nm(x),on:S.active===x,f:()=>{S.active=x;pushState();}}))},
    {l:`${nm(S.active)} says (do the gesture with it)`,btns:PH.slice(0,4).map(([k,t])=>({t,on:S.hl===k,f:()=>{set({hl:k});sayL(S.active,k);}}))},
    {l:'"Who says it?"',q:1,f:()=>word('n_who')},
    {l:'Play a phrase in the narrator voice',btns:PH.slice(0,4).map(([k,t])=>({t:'▶ '+t,f:()=>{set({hl:k});word('p_'+k);}}))}];
  if(n===3){const P=S.panel,p=PANELS[P];return[
    {l:'Picture',btns:PANELS.map((x,i)=>({t:String(i+1),on:P===i,f:()=>{storyTok++;stopSpeechAll();set({panel:i,lit:null});}}))},
    {l:`▶ Play picture ${P+1}`,q:1,f:()=>playPanel(P),m:'Words light up'},
    ...(P===1?[{l:'"What can they say?" (pause here)',q:1,f:()=>word('n_whatsay')}]:[]),
    ...(p.lines.length?[{l:'Replay one line',btns:p.lines.map(([cc,k])=>({t:`${nm(cc)}: ${LINES[k].t}`,f:()=>sayL(cc,k)}))}]:[]),
    {l:P<4?`Next picture (${P+2}) →`:'Story finished',f:()=>{if(P<4){storyTok++;stopSpeechAll();set({panel:P+1,lit:null});}}}];}
  if(n===4){const m=MOM[S.mom],a=S.ans[S.mom],who=m.who;return[
    {l:'Moment',btns:MOM.map((x,i)=>({t:`${i+1}. ${x.t}`,on:S.mom===i,f:()=>set({mom:i})}))},
    {l:'"What should they say?"',q:1,f:()=>word('n_whatshould')},
    {l:a?`Child chose: "${PHT[a]}"${m.ok.includes(a)?' (fits)':' (doesn\'t fit)'}`:'Child says it or taps a phrase',note:a&&!m.ok.includes(a)?`Gently: "Hmm. ${m.t} What can ${nm(who)} say?"`:`Target: "${PHT[m.target]}"`},
    {l:`Accept. ${nm(who)} says "${PHT[m.target]}"`,f:()=>{const okm=Object.assign({},S.okm),ans=Object.assign({},S.ans);okm[S.mom]=1;if(!ans[S.mom]||!m.ok.includes(ans[S.mom]))ans[S.mom]=m.target;set({okm,ans});sayL(who,m.target);}},
    {l:'They said something sensible in their own words',f:()=>{const okm=Object.assign({},S.okm),ans=Object.assign({},S.ans);okm[S.mom]=1;ans[S.mom]=m.target;set({okm,ans});sayL(who,m.target);},m:'e.g. "You play." Then model the target'},
    {l:'Next moment →',f:()=>set({mom:(S.mom+1)%3})}];}
  if(n===5)return[
    {l:S.tok==='t'?'You have the token':'The child has the token',note:S.want?'The child wants it! Wait for "It\'s my turn."':(S.tok==='t'?'Throw, then pass it with "It\'s your turn."':'They throw (tap the basket), then pass it back with words.')},
    {l:'Heard "It\'s my turn." or you said "It\'s your turn." → token to child',f:()=>set({tok:'s',want:false}),on:S.tok==='s'},
    {l:'Heard "It\'s your turn." or you asked for it → token to you',f:()=>set({tok:'t',want:false}),on:S.tok==='t'},
    {l:'Your throw (when you have the token)',f:()=>toss('t')},
    {l:'Child throws (or they tap the basket)',f:()=>toss('s',1)},
    {l:'Heard "Thank you." or "Good job!" → add a heart',f:()=>set({kind:S.kind+1})},
    {l:'Not yet: play the phrase, they try again',f:()=>word(S.tok==='t'?'p_myturn':'p_yourturn'),m:S.tok==='t'?'Plays "It\'s my turn."':'Plays "It\'s your turn."'},
    {l:`${N} cheers`,row:['goodjob','yay','goahead']},
    {l:'Light up a reminder (only if needed)',btns:PH.map(([k,t],i)=>({t,on:S.chip===i,f:()=>set({chip:S.chip===i?null:i})}))},
    {l:'New game',f:()=>set({score:0,kind:0,toss:0,tossBy:null,tok:'t',want:false})}];
  if(n===6)return[
    {l:'Whose turn?',btns:[{t:"Teacher's turn",on:S.turn==='me',f:()=>set({turn:'me'})},{t:'Your turn',on:S.turn==='you',f:()=>set({turn:'you'})}]},
    {l:`${N}: "Red or blue?"`,q:1,f:()=>sayL(c,'redblue')},
    {l:S.turn==='me'?'Your block (it\'s your turn)':'Place the child\'s block (they can tap it)',btns:['red','blue'].map(x=>({t:x,f:()=>addBlock(x)}))},
    {l:`${N} says`,row:['yourturn','myturn','thanks','goodjob','letsplay']},
    {l:'Light up a reminder (only if needed)',btns:PH.map(([k,t],i)=>({t,on:S.chip===i,f:()=>set({chip:S.chip===i?null:i})}))},
    {l:'New tower',f:()=>set({tower:[]})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','What are they going to play?'],2:['listen','Who says it? Tap a friend.'],3:['story','Story: My Turn!'],4:['talk','What should they say?'],5:['play','Say it to pass the turn!'],6:['talk',"Let's build a tower together!"],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
