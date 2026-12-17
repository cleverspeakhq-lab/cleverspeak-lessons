// SEARCH: An interactive online English lesson for young children: polite phrases Here you are. Thank you. You're welcome., cookies, an original story about two friends sharing cookies, a pass-the-cookie game where each handoff needs the right phrase, a pretend sharing role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u4l3',title:"Here You Are!",num:3};
const PH=[['hereyou','Here you are.'],['thanks','Thank you.'],['welcome',"You're welcome."]];
const PHT={};PH.forEach(([k,t])=>{PHT[k]=t;});PHT.thanks2='Thanks!';
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  hereyou:{t:'Here you are.',r:1,f:'happy'},thanks:{t:'Thank you.',r:1,f:'happy'},thanks2:{t:'Thanks!',f:'happy'},welcome:{t:"You're welcome.",r:1,f:'happy'},
  ohno:{t:'Oh no!',f:'sad'},itsok:{t:"It's OK!",f:'happy'},yum:{t:'Yum!',f:'excited'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_think:{t:'What do you think they will do?',q:1,who:'narr'},n_whatsay:{t:'What can they say?',q:1,who:'narr'},n_whatyou:{t:'What can you say?',q:1,who:'narr'},
  n_who:{t:'Who says it?',q:1,who:'narr'},n_choose:{t:'What do you want to give?',q:1,who:'narr'},
  s1:{t:'Zoe has cookies. Alex looks at them.',who:'narr'},s2:{t:'Zoe gives Alex a cookie.',who:'narr'},s3:{t:'Oops! The cookie falls.',who:'narr'},
  s4:{t:'Zoe helps.',who:'narr'},s5:{t:'They eat the cookies together.',who:'narr'},
};
PH.forEach(([k,t])=>{LINES['p_'+k]={t,who:'narr'};});
const LINE_ORDER=['hello','hereyou','thanks','welcome','thanks2','itsok','yum','wow','great','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=3;
const CAST={0:['isla','alex','leo','zoe'],1:['zoe','alex'],2:['zoe','alex'],3:['zoe','alex'],4:['isla'],5:['isla','leo'],6:['leo'],7:['isla'],8:['isla','alex','leo','zoe']};
const PANELS=[
  {n:'s1',lines:[]},
  {n:'s2',lines:[['zoe','hereyou'],['alex','thanks'],['zoe','welcome']]},
  {n:'s3',lines:[['alex','ohno'],['zoe','itsok']]},
  {n:'s4',lines:[['zoe','hereyou'],['alex','thanks'],['zoe','welcome']]},
  {n:'s5',lines:[['alex','yum'],['zoe','yum']]},
];
// "What would you say?" moments: you are in the picture.
const MOM=[{k:'get',t:'A friend gives you a cookie.',target:'thanks',ok:['thanks','thanks2']},{k:'give',t:'You give a friend a cookie.',target:'hereyou',ok:['hereyou']},{k:'thanked',t:'Your friend says "Thank you."',target:'welcome',ok:['welcome']}];
// Pass the Cookie seats, in passing order.
const SEATS=['you','isla','me','leo'];
const SEATXY={you:{x:300,y:430},isla:{x:620,y:170},me:{x:940,y:430},leo:{x:620,y:600}};
const ITEMS=['cookie','juice','pizza','ball','pencil','crayon'];
const STATE0=()=>({cgive:false,hl:null,spk:'zoe',panel:0,mom:0,ans:{},okm:{},at:0,st:0,stars:0,item:'cookie',holder:'me',first:'you',chip:null,rx:{h:'me',st:0}});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Cookie time',line:'Look! Zoe has cookies. What will she do?',lineTag:'Look',stage:'Stage 1 · Introduction · 2 min',min:2,slots:2,
  say:'Zoe has cookies. Alex notices. "What do you think they will do?" Sharing is an invitation, not a must.',does:'Guesses or points.',goal:'Curious about what the friends will do.',
  br:[['Says "eat"','"Maybe! Let\'s see."'],['Says "give" / "share"','"Yes! Maybe Zoe gives Alex a cookie."'],['No answer','Point to the cookies and to Alex.']],
  tips:['Keep it short. The story comes soon.']},
 {n:2,title:'Phrase discovery',line:'Listen, do the action, and say it too!',lineTag:'Listen',how:{t:'Kind Words',icon:'🍪',sub:'Listen. Do the action. Say it too!',steps:[['🤲','Give it.','Here you are.'],['🙂','Take it.','Thank you.'],['👍','Nod.',"You're welcome."]],foot:'Tap a friend: who says it?'},stage:'Stage 2 · Discover words · 4 min',min:4,slots:2,
  say:'Play each phrase with its action: Here you are (hold it out), Thank you (take it, smile), You\'re welcome (nod). Ask "Who says it?"',does:'Copies the action, chooses who speaks.',goal:'Matches each phrase to its moment.',
  br:[['Does the action','"Yes!" Do it together and say it.'],['Taps a friend','That friend says it.'],['Says "Thanks"','"Thank you! Yes!" Accept it.'],['No answer','Do the action, play it once, move on.']],
  tips:['The cookie moves when someone says "Here you are."']},
 {n:3,title:'Story: Cookies to Share',line:'Listen to the story. What can they say?',lineTag:'Story',stage:'Stage 3 · Language model · 4 min',min:4,slots:0,
  say:'Play each picture. Pause before picture 4: "What can they say?" Keep it warm. Nobody is in trouble when the cookie falls.',does:'Listens and suggests a phrase at the pause.',goal:'Sees the three phrases used kindly in a story.',
  br:[['Says "Here you are"','"Yes!" Play picture 4.'],['Says "Thank you"','"Yes! Alex can say thank you."'],['Laughs at the fall','"Oops! It\'s OK." Keep it kind.'],['No answer','Model it, then play.']],
  tips:['Narration plays only when you press it. The words light up.']},
 {n:4,title:'What would you say?',line:'Look at the picture. What do you say?',lineTag:'Your turn',how:{t:'What Do You Say?',icon:'💬',sub:'Three pictures. You are in every one!',steps:[['👀','Look at the picture.'],['👆','Tap the words.'],['🗣️','Say it!']],foot:'Getting something? Giving something? Choose the right words.'},stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Three moments with the child in them: getting something, giving something, hearing "Thank you." "What can you say?" Accept "Thanks", model "Thank you."',does:'Says the phrase for each moment.',goal:'Chooses the right phrase for each moment.',
  br:[['Says "Thanks"','"Thanks! Yes. Thank you." Accept it.'],['Says the right phrase','"Yes!" Isla answers naturally.'],['Mixes them up','"Hmm. You give it. What can you say?"'],['No answer','Show two phrase cards to choose from.']],
  tips:['The child can tap a moment and a phrase card.']},
 {n:5,title:'Pass the Cookie',line:'Pass the cookie! Give it and say "Here you are."',lineTag:'Game',how:{t:'Pass the Cookie',icon:'🍪',sub:'The cookie goes round: You → Isla → Teacher → Leo',steps:[['🤲','Give the cookie.','Here you are.'],['🙂','Take the cookie.','Thank you.'],['👍','Then say:',"You're welcome."]],foot:'Say the words, and the cookie moves! ⭐'},stage:'Stage 5 · Game · 5 min',min:5,slots:2,
  say:'The cookie goes round: child, Isla, you, Leo. Each pass needs three phrases: "Here you are." "Thank you." "You\'re welcome." The cookie moves only after "Here you are."',does:'Says the phrase for their part of each pass.',goal:'Uses all three phrases at the right moment.',
  rules:'Rule: the right words move the cookie.',
  br:[['Says the right phrase','Next step! Star after each full pass.'],['Says "Thanks"','Accept it, model "Thank you."'],['Says the wrong one','"Hmm, you have the cookie. What can you say?"'],['No answer','Not yet: model it once, they try again.']],
  tips:['You and the friends model your parts.','8 passes is a great game. Nobody loses.']},
 {n:6,title:'Share Together',line:'Pick something. Give it to me and say "Here you are."',lineTag:'Share',how:{t:'Share Together',icon:'🎁',sub:'Pretend snack or toy. You choose!',steps:[['👆','Pick something.'],['🤲','Give it.','Here you are.'],['🙂','Take it.','Thank you.']],foot:'Then we swap!'},stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'Pretend snack or toy. The child chooses what, and who offers first. Pass it back and forth naturally. Never real food, never pressure.',does:'Chooses, offers and receives with the phrases.',goal:'A natural offer and response exchange.',
  br:[['Offers with "Here you are."','"Thank you!" Take it, then offer something back.'],['Takes it, says nothing','Wait a moment. Smile. "Thank you…?"'],['Keeps it','That\'s fine! "Can I have the ball?" is not needed. Just offer something else.'],['Says "You\'re welcome" first','Laugh with them and swap.']],
  tips:['Follow the child. Not a recital.','The phrase reminders light up only if you press them.']},
 {n:7,title:'Recap',line:'Give the cookie to Isla. What do you say?',lineTag:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'One last exchange with Isla: the child gives or gets the cookie and uses the phrases. Praise kind and polite talk.',does:'Completes one offer and response.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You were so kind and polite!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the kindness, not just the words.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says "Here you are." when giving','Says "Thank you." when receiving','Says "You\'re welcome." after thanks','Uses the phrases at the right moment','Completes a full offer and response exchange'];
const WORD_LIST=['cookie'].concat(PH.map(p=>p[1]));
const GUIDE=GUIDE_U4;
const RECAP=[{k:'cookie',t:'Gave and got'},{k:'give',t:'Said "Here you are."'},{k:'check',t:'Said "Thank you." / "You\'re welcome."'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Who has the cookie?',btns:[{t:`${N}`,on:S.rx.h==='isla',f:()=>set({rx:{h:'isla',st:0}})},{t:'Child',on:S.rx.h==='you',f:()=>set({rx:{h:'you',st:0}})}]},
  {l:S.rx.h==='isla'?`${N}: "Here you are."`:'Child says "Here you are." ✓',f:()=>{if(S.rx.h==='isla')sayLine(c,'hereyou');set({rx:{h:S.rx.h==='isla'?'you':'isla',st:1,from:S.rx.h}});}},
  {l:S.rx.from==='isla'?'Child says "Thank you." ✓':`${N}: "Thank you."`,f:()=>{if(S.rx.from!=='isla')sayLine(c,'thanks');set({rx:Object.assign({},S.rx,{st:2})});}},
  {l:S.rx.from==='isla'?`${N}: "You're welcome."`:'Child says "You\'re welcome." ✓',f:()=>{if(S.rx.from==='isla')sayLine(c,'welcome');set({rx:Object.assign({},S.rx,{st:3})});fire({t:'celebrate'});}}];

/* ---------- student screen ---------- */
function phIcon(k){
  if(k==='hereyou')return CSObj.svg('give');
  if(k==='thanks'||k==='thanks2')return `<svg viewBox="0 0 200 200"><path d="M100 172C30 120 22 86 40 60s52-20 60 8c8-28 42-34 60-8s10 60-60 112z" fill="#FF6B8B" stroke="#1A1A1A" stroke-width="7" stroke-linejoin="round"/><path d="M58 74q8-12 22-12" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/></svg>`;
  return `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="#FFC83D" stroke="#1A1A1A" stroke-width="7"/><circle cx="74" cy="84" r="9" fill="#1A1A1A"/><circle cx="126" cy="84" r="9" fill="#1A1A1A"/><path d="M62 116q38 40 76 0" stroke="#1A1A1A" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`;
}
function phCard(k,x,y,w,h,o){o=o||{};return `<div class="pcard${o.hl?' hl':''}${o.dim?' dim':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:${o.fs||36}px"${o.attr?' '+o.attr:''}>${phIcon(k)}<span>${T(PHT[k])}</span></div>`;}
function chips(x,y){return `<div style="position:absolute;left:${x}px;right:${x}px;top:${y}px;display:flex;gap:12px;justify-content:center;z-index:4">${PH.map(([k,t],i)=>`<div class="chip${S.chip===i?' on':''}" style="position:relative;font-size:30px">${T(t)}</div>`).join('')}</div>`;}
function steps3(st,x,y){return `<div class="steps3" style="left:${x}px;top:${y}px">${PH.map(([k,t],i)=>`<span class="${i<st?'done':i===st?'on':''}">${T(t)}</span>`).join('')}</div>`;}
function ck(x,y,s,o){o=o||{};return `<div class="ck${o.ghost?' ghost':''}" style="left:${x}px;top:${y}px${s?';width:'+s+'px;height:'+s+'px':''}"${o.attr?' '+o.attr:''}>${CSObj.svg(o.k||'cookie')}</div>`;}
function mini(k){const im=(c,e,l,hh)=>`<img src="${faceImg(c,e)}" alt="" style="left:${l}%;height:${hh}%">`;
  const you=(l)=>`<div style="position:absolute;left:${l}%;bottom:8px;background:var(--navy);color:#fff;border-radius:999px;padding:0 14px;font:700 26px Fredoka,system-ui,sans-serif">You</div>`;
  const c=(l,t,s)=>`<div style="position:absolute;left:${l}%;top:${t}%;width:${s}%;aspect-ratio:1">${CSObj.svg('cookie')}</div>`;
  const ar=(l,dir)=>`<div style="position:absolute;left:${l}%;top:28%;font:700 50px Fredoka;color:#EF8A68">${dir}</div>`;
  if(k==='get')return im('isla','happy',2,80)+c(40,40,18)+ar(42,'→')+you(68);
  if(k==='give')return you(6)+c(40,40,18)+ar(42,'→')+im('leo','happy',58,80);
  return im('leo','happy',2,80)+`<div class="frame" style="left:24%;top:10%;font-size:24px;padding:2px 12px">Thank you.</div>`+c(14,50,16)+you(68);}
function recapStage(add,makeFig,cast,nm){
  homeBg(add);
  add(`<div class="title" style="left:440px;right:auto;text-align:left;font-size:56px">Look what you can do!</div>`);
  makeFig(cast[0],230,150,470);
  add(`<div class="seat on" style="left:930px;top:300px"><div class="tl">${T(nm||'You')}</div></div>`);
  add(ck(S.rx.h==='isla'?440:990,S.rx.h==='isla'?420:360,130));
  if(S.rx.st)add(steps3(S.rx.st,440,650));
  recapBadges(add);
}
function renderSlide(n,add,makeFig,cast,nm){
  homeBg(add);
  if(n===1){
    makeFig(cast[0],420,150,500);makeFig(cast[1],1200,150,500);
    add(table(560,560,480));add(dish(null,640,470,300));
    add(`<div style="position:absolute;left:${S.cgive?1000:700}px;top:${S.cgive?380:470}px;width:180px;height:140px;z-index:4;transition:left .9s,top .9s">${CSObj.svg('cookie').replace('<svg','<svg style="position:absolute;left:0;top:20px;width:110px;height:110px"')}${CSObj.svg('cookie').replace('<svg','<svg style="position:absolute;left:60px;top:0;width:110px;height:110px"')}</div>`);
  }else if(n===2){
    makeFig(cast[0],330,150,360);makeFig(cast[1],1270,150,360);
    PH.forEach(([k],i)=>add(phCard(k,330+i*330,120,300,280,{hl:S.hl===k,attr:`data-act="ph:${k}"`})));
    add(ck(S.cgive?1130:440,S.cgive?560:560,120));
    cast.forEach((c,i)=>add(`<div style="position:absolute;left:${[330,1270][i]-120}px;top:440px;width:240px;height:360px;z-index:6;cursor:pointer" data-act="who:${c}"></div>`));
    add(`<div class="idea" style="left:620px;top:560px">Who says it? Tap a friend.</div>`);
  }else if(n===3){
    const P=S.panel;add(`<div class="pno">${P+1} / 5</div>`);
    makeFig('zoe',420,190,470);makeFig('alex',1180,190,470);
    add(table(560,600,480));add(dish(null,640,510,300));
    if(P===0)add(ck(680,500,110)+ck(760,490,110));
    if(P===1)add(ck(1010,360,110)+ck(740,500,110));
    if(P===2)add(`<div class="ck" style="left:1100px;top:700px;width:110px;height:110px;transform:rotate(40deg)">${CSObj.svg('cookie')}</div>`+ck(740,500,110));
    if(P===3)add(`<div class="ck" style="left:1100px;top:700px;width:110px;height:110px;transform:rotate(40deg);opacity:.5">${CSObj.svg('cookie')}</div>`+ck(1010,360,110));
    if(P===4)add(ck(500,370,100)+ck(1010,360,100));
    const nl=PANELS[P].n;add(`<div class="cap" id="cap">${T(LINES[nl].t)}</div>`);
  }else if(n===4){
    makeFig(cast[0],170,150,300,{tag:false});
    MOM.forEach((m,i)=>{add(`<div class="scard${S.mom===i?' hl':''}" style="left:${330+i*400}px;top:110px;width:370px;height:250px${S.mom===i?';border-color:var(--coral);box-shadow:0 0 0 8px var(--coral)':''}" data-act="m:${i}"><div class="mini">${mini(m.k)}</div></div>`);
      const a=S.ans[i];add(`<div class="frame${S.okm[i]?' a':a?'':' dim'}" style="left:${330+i*400}px;top:390px;width:370px;font-size:38px;padding:8px 10px;text-align:center;white-space:normal">${a?T(PHT[a]):'…'}</div>`);});
    PH.forEach(([k],i)=>add(phCard(k,400+i*330,520,290,250,{fs:30,attr:`data-act="p:${k}"`})));
  }else if(n===5){
    SEATS.forEach(s=>{const p=SEATXY[s];const on=SEATS[S.at]===s||SEATS[(S.at+1)%4]===s;
      const lab=s==='you'?(nm||'You'):s==='me'?'Teacher':CH[s].name;
      const face=s==='isla'||s==='leo'?`<div class="ph"><img src="${faceImg(s,'happy')}" alt=""></div>`:'';
      add(`<div class="seat${on?' on':''}" style="left:${p.x}px;top:${p.y-60}px">${face}<div class="tl">${T(lab)}</div></div>`);});
    const from=SEATXY[SEATS[S.at]],to=SEATXY[SEATS[(S.at+1)%4]];const moved=S.st>=1;const p=moved?to:from;
    add(ck(p.x+150,p.y+90,120));
    if(!moved)add(ck(to.x+150,to.y+90,120,{ghost:1}));
    add(steps3(S.st,0,0).replace(/style="[^"]*"/,'style="flex-direction:column;left:1260px;top:200px"'));
    add(starsRow(S.stars,1080,780,{of:8}));
  }else if(n===6){
    makeFig(cast[0],1460,150,380,{tag:false});
    add(`<div class="side${S.holder==='me'?' on':''}" style="left:40px;top:200px;width:620px;height:460px"><div class="tl">Teacher</div></div><div class="side${S.holder==='you'?' on':''}" style="left:720px;top:200px;width:620px;height:460px"><div class="tl">${T(nm||'You')}</div></div>`);
    add(`<div class="pp pop" style="left:${S.holder==='me'?220:900}px;top:300px;width:260px;height:260px;transition:left .9s" data-act="give">${CSObj.svg(S.item)}</div>`);
    ITEMS.forEach((k,i)=>add(pp(k,180+i*170,700,130,{hl:S.item===k,attr:`data-act="it:${k}"`})));
    add(chips(40,110));
  }
}
function afterRender(n){}

/* ---------- teacher panel ---------- */
let storyTok=0;
async function playPanel(P){const t=++storyTok;const p=PANELS[P];
  say('narr',p.n,{cap:1,nb:1});await waitDone('narr',p.n);await wait(400);
  for(const [c,k] of p.lines){if(t!==storyTok)return;sayLine(c,k,{cap:1});await waitDone(c,k);await wait(650);}}
function passSpeaker(){const g=SEATS[S.at],r=SEATS[(S.at+1)%4];return S.st===1?r:g;}
function passNext(){const k=PH[S.st][0];if(S.st<2)set({st:S.st+1});else{set({st:0,at:(S.at+1)%4,stars:Math.min(8,S.stars+1)});fire({t:'celebrate'});}return k;}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2&&t==='who'){S.active=k;pushState();}
  if(n===2&&t==='ph'){set({hl:k});if(k==='hereyou')set({cgive:!S.cgive});sayLine(S.active,k);}
  if(n===4&&t==='m')set({mom:+k});
  if(n===4&&t==='p'){const ans=Object.assign({},S.ans);ans[S.mom]=k;const okm=Object.assign({},S.okm);delete okm[S.mom];set({ans,okm});}
  if(n===6&&t==='it')set({item:k});
}
function onDone(m){}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1){const [z,a]=cast;return[
    {l:`${nm(a)} looks at the cookies`,f:()=>fire({t:'wiggle',c:a})},
    {l:'You ask "What do you think they will do?"',q:1,f:()=>word('n_think'),m:'Accept any guess'},
    {l:`${nm(z)}: "Here you are." (cookie moves)`,f:()=>{set({cgive:true});sayLine(z,'hereyou');}},
    {l:`${nm(a)}: "Thank you."`,f:()=>sayLine(a,'thanks')},
    {l:'Start again',f:()=>set({cgive:false})}];}
  if(n===2)return[
    {l:'Who speaks? (the child can tap a friend)',btns:cast.map(x=>({t:nm(x),on:S.active===x,f:()=>{S.active=x;pushState();}}))},
    {l:`${nm(S.active)} says (do the action with it)`,btns:PH.map(([k,t])=>({t,on:S.hl===k,f:()=>{set({hl:k});if(k==='hereyou')set({cgive:!S.cgive});sayLine(S.active,k);}}))},
    {l:'"Who says it?"',q:1,f:()=>word('n_who')},
    {l:'Play a phrase in the narrator voice',btns:PH.map(([k,t])=>({t:'▶ '+t,f:()=>{set({hl:k});word('p_'+k);}}))}];
  if(n===3){const P=S.panel,p=PANELS[P];return[
    {l:'Picture',btns:PANELS.map((x,i)=>({t:String(i+1),on:P===i,f:()=>{storyTok++;stopSpeechAll();set({panel:i});}}))},
    {l:`▶ Play picture ${P+1}`,q:1,f:()=>playPanel(P),m:'Words light up'},
    ...(P===3?[{l:'PAUSE first: "What can they say?"',q:1,f:()=>word('n_whatsay')}]:[]),
    ...(p.lines.length?[{l:'Replay one line',btns:p.lines.map(([cc,k])=>({t:`${nm(cc)}: ${LINES[k].t}`,f:()=>sayLine(cc,k,{cap:1})}))}]:[]),
    {l:P<4?`Next picture (${P+2}) →`:'Story finished',f:()=>{if(P<4){storyTok++;stopSpeechAll();set({panel:P+1});}}}];}
  if(n===4){const m=MOM[S.mom],a=S.ans[S.mom];return[
    {l:'Moment',btns:MOM.map((x,i)=>({t:`${i+1}. ${x.t}`,on:S.mom===i,f:()=>set({mom:i})}))},
    {l:'"What can you say?"',q:1,f:()=>word('n_whatyou')},
    {l:a?`Child chose: "${PHT[a]}"${m.ok.includes(a)?' (fits)':' (doesn\'t fit yet)'}`:'Child says it or taps a phrase',note:a&&!m.ok.includes(a)?`Gently: "Hmm. ${m.t} What can you say?"`:`Target: "${PHT[m.target]}"`},
    {l:'They said it ✓ (the frame lights up)',f:()=>{const okm=Object.assign({},S.okm),ans=Object.assign({},S.ans);okm[S.mom]=1;ans[S.mom]=m.target;set({okm,ans});fire({t:'celebrate'});}},
    {l:'They said "Thanks!" ✓ Accept it, model "Thank you."',f:()=>{const okm=Object.assign({},S.okm),ans=Object.assign({},S.ans);okm[S.mom]=1;ans[S.mom]='thanks2';set({okm,ans});word('p_thanks');}},
    {l:'Not yet: model the phrase, let them try again',f:()=>word('p_'+m.target)},
    {l:`${N} answers back naturally`,row:['thanks','welcome','great']},
    {l:'Next moment →',f:()=>set({mom:(S.mom+1)%3})}];}
  if(n===5){const sp=passSpeaker(),ph=PH[S.st];const g=SEATS[S.at],r=SEATS[(S.at+1)%4];
    const who=sp==='you'?'Child':sp==='me'?'You':nm(sp);return[
    {l:`Pass: ${g==='you'?'child':g==='me'?'you':nm(g)} → ${r==='you'?'child':r==='me'?'you':nm(r)}. Now: ${who} ${who==="You"?"say":"says"} "${ph[1]}"`,loop:1,note:sp==='you'?'Wait for the child. No words, no move.':sp==='me'?'Say it yourself, then press.':'Press to play it.'},
    {l:sp==='you'?`Child said "${ph[1]}" ✓`:sp==='me'?`You said "${ph[1]}" ✓`:`▶ ${nm(sp)}: "${ph[1]}"`,f:()=>{if(sp!=='you'&&sp!=='me')sayLine(sp,ph[0]);passNext();},m:'Moves the game on'},
    ...(sp==='you'&&S.st===1?[{l:'Child said "Thanks!" ✓ (accept, model "Thank you.")',f:()=>{passNext();}}]:[]),
    {l:'Not yet: model it once, they try again',f:()=>word('p_'+ph[0])},
    {l:'Light up a reminder (only if needed)',btns:PH.map(([k,t],i)=>({t,on:S.chip===i,f:()=>set({chip:S.chip===i?null:i})}))},
    {l:'New game',f:()=>set({at:0,st:0,stars:0})}];}
  if(n===6)return[
    {l:'"What do you want to give?" (child taps a thing)',q:1,f:()=>word('n_choose')},
    {l:'Who offers first?',btns:[{t:'Child',on:S.holder==='you',f:()=>set({holder:'you'})},{t:'Teacher',on:S.holder==='me',f:()=>set({holder:'me'})}]},
    {l:'Pass it over (after "Here you are.")',f:()=>set({holder:S.holder==='me'?'you':'me'})},
    {l:'Light up a reminder (only if needed)',btns:PH.map(([k,t],i)=>({t,on:S.chip===i,f:()=>set({chip:S.chip===i?null:i})}))}];
  return[];
}
