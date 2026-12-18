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
const STATE0=()=>({cap:null,lit:null,cgive:false,hl:null,spk:'zoe',panel:0,mom:0,ans:{},okm:{},at:0,st:0,stars:0,item:'cookie',holder:'me',first:'you',chip:null,rx:{h:'me',st:0}});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Cookie time',stage:'Stage 1 · Introduction · 2 min',min:2,slots:2,
  say:'Zoe has cookies. Alex notices. "What do you think they will do?" Sharing is an invitation, not a must.',does:'Guesses or points.',goal:"Here you are. Thank you.",
  br:[['Says "eat"','"Maybe! Let\'s see."'],['Says "give" / "share"','"Yes! Maybe Zoe gives Alex a cookie."'],['No answer','Point to the cookies and to Alex.']],
  tips:['Keep it short. The story comes soon.']},
 {n:2,title:'Phrase discovery',stage:'Stage 2 · Discover words · 4 min',min:4,slots:2,
  say:'Say each phrase with its action: Here you are (hold it out), Thank you (take it, smile), You\'re welcome (nod). Ask "Who says it?"',does:'Copies the action, chooses who speaks.',goal:"Here you are. Thank you. You're welcome.",
  br:[['Does the action','"Yes!" Do it together and say it.'],['Taps a friend','That friend says it.'],['Says "Thanks"','"Thank you! Yes!" Accept it.'],['No answer','Do the action, play it once, move on.']],
  tips:['The cookie moves when someone says "Here you are."']},
 {n:3,title:'Story: Cookies to Share',stage:'Stage 3 · Language model · 4 min',min:4,slots:0,
  say:'Read each picture, then tap › for the next one. Pause before picture 4: "What can they say?" Keep it warm. Nobody is in trouble when the cookie falls.',does:'Listens and suggests a phrase at the pause.',goal:"Here you are. Thank you.",
  br:[['Says "Here you are"','"Yes!" Play picture 4.'],['Says "Thank you"','"Yes! Alex can say thank you."'],['Laughs at the fall','"Oops! It\'s OK." Keep it kind.'],['No answer','Model it, then play.']],
  tips:['Narration plays only when you press it. The words light up.']},
 {n:4,title:'What would you say?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Three moments with the child in them: getting something, giving something, hearing "Thank you." "What can you say?" Accept "Thanks", model "Thank you."',does:'Says the phrase for each moment.',goal:"Here you are. / Thank you. / You're welcome.",
  br:[['Says "Thanks"','"Thanks! Yes. Thank you." Accept it.'],['Says the right phrase','"Yes!" Isla answers naturally.'],['Mixes them up','"Hmm. You give it. What can you say?"'],['No answer','Show two phrase cards to choose from.']],
  tips:['The child can tap a moment and a phrase card.']},
 {n:5,title:'Pass the Cookie',stage:'Stage 5 · Game · 5 min',min:5,slots:2,
  say:'The cookie goes round: child, Isla, you, Leo. Each pass needs three phrases: "Here you are." "Thank you." "You\'re welcome." The cookie moves only after "Here you are."',does:'Says the phrase for their part of each pass.',goal:'Uses all three phrases at the right moment.',
  rules:'Rule: the right words move the cookie.',
  br:[['Says the right phrase','Next step! Star after each full pass.'],['Says "Thanks"','Accept it, model "Thank you."'],['Says the wrong one','"Hmm, you have the cookie. What can you say?"'],['No answer','Not yet: model it once, they try again.']],
  tips:['You and the friends model your parts.','8 passes is a great game. Nobody loses.']},
 {n:6,title:'Share Together',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'Pretend snack or toy. The child chooses what, and who offers first. Pass it back and forth naturally. Never real food, never pressure.',does:'Chooses, offers and receives with the phrases.',goal:"Here you are. Thank you. You're welcome.",
  br:[['Offers with "Here you are."','"Thank you!" Take it, then offer something back.'],['Takes it, says nothing','Wait a moment. Smile. "Thank you…?"'],['Keeps it','That\'s fine! "Can I have the ball?" is not needed. Just offer something else.'],['Says "You\'re welcome" first','Laugh with them and swap.']],
  tips:['Follow the child. Not a recital.','The phrase reminders light up only if you press them.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'One last exchange with Isla: the child gives or gets the cookie and uses the phrases. Praise kind and polite talk.',does:'Completes one offer and response.',goal:"Here you are. Thank you. You're welcome.",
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
  {l:S.rx.h==='isla'?`${N}: "Here you are."`:'Child says "Here you are." ✓',f:()=>{if(S.rx.h==='isla')sayL(c,'hereyou');set({rx:{h:S.rx.h==='isla'?'you':'isla',st:1,from:S.rx.h}});}},
  {l:S.rx.from==='isla'?'Child says "Thank you." ✓':`${N}: "Thank you."`,f:()=>{if(S.rx.from!=='isla')sayL(c,'thanks');set({rx:Object.assign({},S.rx,{st:2})});}},
  {l:S.rx.from==='isla'?`${N}: "You're welcome."`:'Child says "You\'re welcome." ✓',f:()=>{if(S.rx.from==='isla')sayL(c,'welcome');set({rx:Object.assign({},S.rx,{st:3})});fire({t:'celebrate'});}}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
function room(add){add(`<div style="position:absolute;inset:0;background:#FFF4E6"></div><div style="position:absolute;left:0;right:0;top:720px;bottom:0;background:repeating-linear-gradient(90deg,#E3B27A 0 160px,#D9A56C 160px 320px);border-top:6px solid #1A1A1A"></div>`);}
function phIcon(k){
  if(k==='hereyou')return CSObj.svg('give');
  if(k==='thanks'||k==='thanks2')return `<svg viewBox="0 0 200 200"><path d="M100 172C30 120 22 86 40 60s52-20 60 8c8-28 42-34 60-8s10 60-60 112z" fill="#FF6B8B" stroke="#1A1A1A" stroke-width="7" stroke-linejoin="round"/><path d="M58 74q8-12 22-12" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/></svg>`;
  return `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="#FFC83D" stroke="#1A1A1A" stroke-width="7"/><circle cx="74" cy="84" r="9" fill="#1A1A1A"/><circle cx="126" cy="84" r="9" fill="#1A1A1A"/><path d="M62 116q38 40 76 0" stroke="#1A1A1A" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`;
}
// A phrase card: picture + words.
function phCard(k,x,y,w,h,o){o=o||{};return `<div class="bbc${o.on?' on':''}${o.ok?' ok':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.act?` data-act="${o.act}"`:''}>${o.num?`<div class="num">${o.num}</div>`:''}<div class="pic">${phIcon(k)}</div><div class="lab" style="font-size:${o.fs||42}px">${T(PHT[k])}</div></div>`;}
function steps3(st,x,y,col){return `<div class="steps3" style="left:${x}px;top:${y}px${col?';flex-direction:column':''}">${PH.map(([k,t],i)=>`<span class="${i<st?'done':i===st?'on':''}">${T(t)}</span>`).join('')}</div>`;}
function ck(x,y,s,o){o=o||{};return `<div class="ck${o.ghost?' ghost':''}" style="left:${x}px;top:${y}px${s?';width:'+s+'px;height:'+s+'px':''}${o.rot?';transform:rotate('+o.rot+'deg)':''}${o.op?';opacity:'+o.op:''}"${o.attr?' '+o.attr:''}>${CSObj.svg(o.k||'cookie')}</div>`;}
function mini(k){const im=(c,e,l,hh)=>`<img src="${faceImg(c,e)}" alt="" style="left:${l}%;height:${hh}%">`;
  const you=(l)=>`<div style="position:absolute;left:${l}%;bottom:8px;background:var(--navy);color:#fff;border-radius:999px;padding:0 14px;font:700 26px Fredoka,system-ui,sans-serif">You</div>`;
  const c=(l,t,s)=>`<div style="position:absolute;left:${l}%;top:${t}%;width:${s}%;aspect-ratio:1">${CSObj.svg('cookie')}</div>`;
  const ar=(l,dir)=>`<div style="position:absolute;left:${l}%;top:28%;font:700 50px Fredoka;color:#EF8A68">${dir}</div>`;
  if(k==='get')return im('isla','happy',2,80)+c(40,40,18)+ar(42,'→')+you(68);
  if(k==='give')return you(6)+c(40,40,18)+ar(42,'→')+im('leo','happy',58,80);
  return im('leo','happy',2,80)+`<div class="frame" style="left:24%;top:10%;font-size:24px;padding:2px 12px">Thank you.</div>`+c(14,50,16)+you(68);}
// The bubble of the line that is playing (S.lit), above who says it.
const litB=(k,x,y,o)=>bbBub(k,x,y,Object.assign({cls:S.lit===k?'on':''},o||{}));
function recapStage(add,makeFig,cast,nm){
  room(add);
  add(bbFig(face(cast[0],S.rx.st===3?'excited':'happy'),120,860,560));
  add(`<div class="seat on" style="left:1000px;top:260px"><div class="tl">${T(nm||'You')}</div></div>`);
  add(ck(S.rx.h==='isla'?480:1060,S.rx.h==='isla'?440:320,130));
  if(S.lit&&PHT[S.lit])add(litB(S.lit,80,170,{fs:42,tx:100}));
  add(steps3(S.rx.st,420,770));
}
function renderSlide(n,add,makeFig,cast,nm){
  room(add);
  if(n===1){
    const [z,a]=cast;
    add(bbFig(face(z,'happy'),170,860,560)+bbFig(face(a,S.cgive?'excited':'surprised'),1150,860,560));
    add(table(560,600,480));add(dish(null,640,510,300));
    add(`<div style="position:absolute;left:${S.cgive?1010:700}px;top:${S.cgive?400:510}px;width:180px;height:140px;z-index:4;transition:left .9s,top .9s">${CSObj.svg('cookie').replace('<svg','<svg style="position:absolute;left:0;top:20px;width:110px;height:110px"')}${S.cgive?'':CSObj.svg('cookie').replace('<svg','<svg style="position:absolute;left:60px;top:0;width:110px;height:110px"')}</div>`);
    if(S.cgive)add(ck(760,500,110));
    add(litB('hereyou',100,170,{fs:44,tx:120}));
    add(litB('thanks',1100,170,{fs:44,r:1,tx:120}));
  }else if(n===2){
    const [z,a]=cast,sp=S.active;
    add(bbFig(face(z,'happy'),40,860,520)+bbFig(face(a,'happy'),1300,860,520));
    PH.forEach(([k],i)=>add(phCard(k,330+i*320,160,300,300,{num:i+1,fs:34,on:S.hl===k,act:'ph:'+k})));
    add(ck(S.cgive?1180:330,650,110));
    cast.forEach((c,i)=>add(`<div style="position:absolute;left:${[40,1300][i]}px;top:340px;width:260px;height:520px;z-index:6;cursor:pointer" data-act="who:${c}"></div>`));
    if(S.lit&&PHT[S.lit])add(litB(S.lit,sp===a?980:330,520,{fs:48,r:sp===a,tx:120}));
  }else if(n===3){
    const P=S.panel,p=PANELS[P],nl=p.n;
    add(`<div style="position:absolute;left:60px;top:145px;width:1480px;height:735px;border:6px solid #1A1A1A;border-radius:30px;background:#FFF8EE;z-index:1"></div>`);
    add(`<div style="position:absolute;left:50%;transform:translateX(-50%);top:162px;z-index:9;background:#E0559A;color:#fff;font:700 34px Fredoka,system-ui,sans-serif;border:5px solid #1A1A1A;border-radius:999px;padding:4px 22px">Picture ${P+1} of 5</div>`);
    add(bbFig(face('zoe',P===2?'surprised':'happy'),230,775,440)+bbFig(face('alex',P===2?'sad':P===4?'excited':'happy'),1130,775,440));
    add(table(560,640,480));add(dish(null,640,550,300));
    if(P===0)add(ck(680,540,110)+ck(760,530,110));
    if(P===1)add(ck(1020,420,110)+ck(740,540,110));
    if(P===2)add(ck(1160,660,100,{rot:40})+ck(740,540,110));
    if(P===3)add(ck(1160,660,100,{rot:40,op:.5})+ck(1020,420,110));
    if(P===4)add(ck(470,430,100)+ck(1020,420,100));
    // Bubbles sit in a row above the heads: Zoe's from the left, Alex's from the right.
    const slot={zoe:[[100,0],[450,0]],alex:[[1080,1],[720,1]]},used={zoe:0,alex:0};
    p.lines.forEach(([c,k])=>{const [x,r]=slot[c][used[c]++];add(litB(k,x,225,{fs:40,r,tx:r?90:70}));});
    add(bbPager(P,PANELS.length,440));
    add(`<div style="position:absolute;left:66px;right:66px;top:790px;height:84px;z-index:8;background:${S.lit===nl?'#FFE9DF':'#fff'};border-top:5px solid #1A1A1A;border-radius:0 0 26px 26px;font:700 40px Nunito,system-ui,sans-serif;color:#16223F;display:flex;align-items:center;justify-content:center">${T(LINES[nl].t)}</div>`);
  }else if(n===4){
    add(bbFig(face(cast[0],'happy'),20,880,360));
    MOM.forEach((m,i)=>{add(`<div class="scard${S.mom===i?' hl':''}" style="left:${330+i*410}px;top:150px;width:380px;height:240px${S.mom===i?';border-color:var(--coral);box-shadow:0 0 0 8px var(--coral)':''}" data-act="m:${i}"><div class="mini">${mini(m.k)}</div></div>`);
      const a=S.ans[i];add(`<div class="frame${S.okm[i]?' a':a?'':' dim'}" style="left:${330+i*410}px;top:410px;width:380px;font-size:38px;padding:8px 10px;text-align:center;white-space:normal">${a?T(PHT[a]):'…'}</div>`);});
    PH.forEach(([k],i)=>add(phCard(k,400+i*340,550,300,280,{num:i+1,fs:36,act:'p:'+k})));
  }else if(n===5){
    const XY={you:{x:300,y:500},isla:{x:620,y:240},me:{x:940,y:500},leo:{x:620,y:660}};
    SEATS.forEach(s=>{const p=XY[s];const on=SEATS[S.at]===s||SEATS[(S.at+1)%4]===s;
      const lab=s==='you'?(nm||'You'):s==='me'?'Teacher':CH[s].name;
      const fc=s==='isla'||s==='leo'?`<div class="ph"><img src="${faceImg(s,'happy')}" alt=""></div>`:'';
      add(`<div class="seat${on?' on':''}" style="left:${p.x}px;top:${p.y-110}px;width:220px;height:220px">${fc}<div class="tl">${T(lab)}</div></div>`);});
    const from=XY[SEATS[S.at]],to=XY[SEATS[(S.at+1)%4]];const moved=S.st>=1;const p=moved?to:from;
    add(ck(p.x+140,p.y+30,110));
    if(!moved)add(ck(to.x+140,to.y+30,110,{ghost:1}));
    add(steps3(S.st,1230,250,1));
    add(bbStars(S.stars,8,960,790));
  }else if(n===6){
    add(bbFig(face(cast[0],'happy'),1340,740,480));
    add(`<div class="side${S.holder==='me'?' on':''}" style="left:40px;top:160px;width:620px;height:380px"><div class="tl">Teacher</div></div><div class="side${S.holder==='you'?' on':''}" style="left:700px;top:160px;width:620px;height:380px"><div class="tl">${T(nm||'You')}</div></div>`);
    add(`<div class="pp pop" style="left:${S.holder==='me'?230:890}px;top:210px;width:240px;height:240px;transition:left .9s" data-act="give">${CSObj.svg(S.item)}</div>`);
    ITEMS.forEach((k,i)=>add(pp(k,100+i*190,570,140,{hl:S.item===k,attr:`data-act="it:${k}"`})));
    add(`<div class="bbsay">You can say:${PH.map(([k,t],i)=>`<span style="${S.chip===i?'background:#FFE9DF;border-color:#EF8A68':''}">${T(t)}</span>`).join('')}</div>`);
  }
}
function sayL(c,k,o){set({lit:k});sayLine(c,k,Object.assign({nb:1},o||{}));}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
let storyTok=0;
async function playPanel(P){const t=++storyTok;const p=PANELS[P];
  set({lit:p.n});say('narr',p.n,{nb:1});await waitDone('narr',p.n);await wait(400);
  for(const [c,k] of p.lines){if(t!==storyTok)return;sayL(c,k);await waitDone(c,k);await wait(650);}}
function passSpeaker(){const g=SEATS[S.at],r=SEATS[(S.at+1)%4];return S.st===1?r:g;}
function passNext(){const k=PH[S.st][0];if(S.st<2)set({st:S.st+1});else{set({st:0,at:(S.at+1)%4,stars:Math.min(8,S.stars+1)});fire({t:'celebrate'});}return k;}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2&&t==='who'){S.active=k;pushState();}
  if(n===2&&t==='ph'){set({hl:k});if(k==='hereyou')set({cgive:!S.cgive});sayL(S.active,k);}
  if(n===4&&t==='m')set({mom:+k});
  if(n===4&&t==='p'){const ans=Object.assign({},S.ans);ans[S.mom]=k;const okm=Object.assign({},S.okm);delete okm[S.mom];set({ans,okm});}
  if(n===6&&t==='it')set({item:k});
  if(n===6&&t==='give')set({holder:S.holder==='me'?'you':'me'});
  if(n===3&&t==='pg'){const P=Math.max(0,Math.min(PANELS.length-1,S.panel+(+k)));if(P!==S.panel){if(typeof storyTok!=='undefined')storyTok++;stopSpeechAll();set({panel:P,lit:null});}}
}
function onDone(m){}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1){const [z,a]=cast;return[
    {l:`${nm(a)} looks at the cookies`,f:()=>fire({t:'wiggle',c:a})},
    {l:'You ask "What do you think they will do?"',q:1,f:()=>word('n_think'),m:'Accept any guess'},
    {l:`${nm(z)}: "Here you are." (cookie moves)`,f:()=>{set({cgive:true});sayL(z,'hereyou');}},
    {l:`${nm(a)}: "Thank you."`,f:()=>sayL(a,'thanks')},
    {l:'Start again',f:()=>set({cgive:false})}];}
  if(n===2)return[
    {l:'Who speaks? (the child can tap a friend)',btns:cast.map(x=>({t:nm(x),on:S.active===x,f:()=>{S.active=x;pushState();}}))},
    {l:`${nm(S.active)} says (do the action with it)`,btns:PH.map(([k,t])=>({t,on:S.hl===k,f:()=>{set({hl:k});if(k==='hereyou')set({cgive:!S.cgive});sayL(S.active,k);}}))},
    {l:'"Who says it?"',q:1,f:()=>word('n_who')},
    {l:'Play a phrase in the narrator voice',btns:PH.map(([k,t])=>({t:'▶ '+t,f:()=>{set({hl:k});word('p_'+k);}}))}];
  if(n===3){const P=S.panel,p=PANELS[P];return[
    {l:'Picture',btns:PANELS.map((x,i)=>({t:String(i+1),on:P===i,f:()=>{storyTok++;stopSpeechAll();set({panel:i});}}))},
    {l:`▶ Play picture ${P+1}`,q:1,f:()=>playPanel(P),m:'Words light up'},
    ...(P===3?[{l:'PAUSE first: "What can they say?"',q:1,f:()=>word('n_whatsay')}]:[]),
    ...(p.lines.length?[{l:'Replay one line',btns:p.lines.map(([cc,k])=>({t:`${nm(cc)}: ${LINES[k].t}`,f:()=>sayL(cc,k)}))}]:[]),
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
    {l:sp==='you'?`Child said "${ph[1]}" ✓`:sp==='me'?`You said "${ph[1]}" ✓`:`▶ ${nm(sp)}: "${ph[1]}"`,f:()=>{if(sp!=='you'&&sp!=='me')sayL(sp,ph[0]);passNext();},m:'Moves the game on'},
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

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Look! Zoe has cookies. What will she do?'],2:['listen','Listen, do the action, and say it!'],3:['story','Listen to the story. What can they say?'],4:['choose','Look at each picture. What do you say?'],5:['play','Pass the cookie! Say the words to move it.'],6:['talk','Pick something. Give it and say "Here you are."'],7:['review','Give the cookie to Isla. What do you say?']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,stepsAll(n));}
