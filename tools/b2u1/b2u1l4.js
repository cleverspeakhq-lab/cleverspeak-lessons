// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): feelings and simple suggestions, I'm ___. Let's ___., sit, rest, drink water, play, talk, friends decide what to do, a Feel Better Plan game where each scene changes only after the child suggests an action, a Make a Plan Together challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u1l4',title:"What Can We Do?",num:4};
// The five actions: picture = faces + a drawing (sit uses Isla's approved sitting sprite).
const ACT=[{k:'sit',t:'sit'},{k:'rest',t:'rest'},{k:'drink',t:'drink water'},{k:'play',t:'play'},{k:'talk',t:'talk'}];
const AK={};ACT.forEach(a=>AK[a.k]=a);
function actPic(k,W,H){
  if(k==='sit')return `<div class="scn" style="width:${W}px;height:${H}px">${`<div class="pp" style="left:${W/2-H*.35}px;top:${H*.3}px;width:${H*.7}px;height:${H*.7}px">${B2.svg('chair')}</div>`}<img src="${POSE_DIR}isla_sit.png" alt="" style="position:absolute;left:50%;bottom:${H*.33}px;height:${H*.67}px;transform:translateX(-50%);z-index:4"></div>`;
  if(k==='rest')return scene([['leo','calm']],'rest',W,H);
  if(k==='drink')return scene([['zoe','happy']],'glass',W,H);
  if(k==='play')return scene([['alex','excited'],['leo','excited']],'ball',W,H,{propUnder:1});
  return scene([['isla','happy'],['zoe','happy']],'talk',W,H,{propUnder:1});
}
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  letsplay:{t:"Let's play!",f:'excited'},imtired:{t:"I'm tired.",f:'tired'},whatcando:{t:'What can we do?',q:1,f:'ok'},
  ok_leo:{t:'Are you OK, Leo?',q:1,f:'worried'},letsrest:{t:"Let's rest.",f:'happy'},nowplay:{t:"Now let's play!",f:'excited'},okk:{t:'OK!',f:'happy'},
  imthirsty:{t:"I'm thirsty.",f:'hot'},letsdrink:{t:"Let's drink water.",f:'happy'},imexcited:{t:"I'm excited!",f:'excited'},
  // narrator (American English)
  n_look:{t:'Look at the friends.',who:'narr'},n_howleo:{t:'How does Leo feel?',q:1,who:'narr'},n_zoewant:{t:'What does Zoe want to do?',q:1,who:'narr'},n_helpleo:{t:'Can we help Leo?',q:1,who:'narr'},
  n_sit:{t:'Look! Sit.',who:'narr'},n_saysit:{t:'Can you say sit?',q:1,who:'narr'},n_rest:{t:'Rest. What is this person doing?',q:1,who:'narr'},n_drink:{t:'Drink water!',who:'narr'},n_play:{t:'Play!',who:'narr'},n_talk:{t:'Talk!',who:'narr'},
  n_cando:{t:'What can this person do?',q:1,who:'narr'},n_wecan:{t:'What can we do?',q:1,who:'narr'},
  n_howzoe:{t:'How does Zoe feel?',q:1,who:'narr'},n_alone:{t:'Alex is alone. What can we do?',q:1,who:'narr'},
  n_r1:{t:'Leo feels tired. What can we do?',q:1,who:'narr'},n_r2:{t:'Zoe feels thirsty. What can we do?',q:1,who:'narr'},n_r3:{t:'Alex wants to play. What can we do?',q:1,who:'narr'},
  n_plan:{t:"Let's make a plan together!",who:'narr'},n_choose:{t:'Now you choose. What can we do together?',q:1,who:'narr'},n_dothat:{t:"Great idea! Let's do that!",who:'narr'},
  n_today:{t:'Today we talked about feelings and what we can do.',who:'narr'},n_howyou:{t:'How do you feel?',q:1,who:'narr'},n_lets:{t:"Let's…",q:1,who:'narr'},
};
ACT.forEach(a=>{LINES['w_'+a.k]={t:a.t,who:'narr'};LINES['m_'+a.k]={t:`Let's ${a.t}.`,who:'narr'};});
const LINE_ORDER=['hello','imtired','imthirsty','imexcited','whatcando','letsrest','letsdrink','letsplay','goodidea','okk','great','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla','alex','leo','zoe'],2:['isla'],3:['zoe','leo','alex'],4:['leo'],5:['leo'],6:['isla','alex','leo','zoe'],7:['leo'],8:['isla','alex','leo','zoe']};
const FACE0={1:{leo:'tired',zoe:'excited',alex:'calm'},3:{leo:'tired'},4:{leo:'tired'},6:{leo:'tired',zoe:'excited'},7:{leo:'happy'}};
// Slide 4 scenes, slide 5 rounds (problem picture, then the picture after the child's idea)
const GS=[{c:'leo',e:'tired',p:'chair',q:'n_howleo',feel:"He's tired.",act:'rest'},{c:'zoe',e:'hot',p:'glassE',q:'n_howzoe',feel:"She's thirsty.",act:'drink'},{c:'alex',e:'sad',p:'ball',q:'n_alone',act:'play',alt:'talk'}];
const RD=[{c:'leo',e:'tired',p:'chair',q:'n_r1',act:'rest'},{c:'zoe',e:'hot',p:'glassE',q:'n_r2',act:'drink'},{c:'alex',e:'sad',p:'ball',q:'n_r3',act:'play'},{c:'isla',e:'ok',p:'talk',q:'n_wecan',act:'talk'}];
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},
  ak:-1,alab:[],rev:0,            // slide 2
  ln:-1,fr:0,thirsty:0,           // slide 3
  gi:0,gfr:0,frame:1,             // slide 4
  ri:0,rdone:[],                  // slide 5
  who:null,pick:null,sup:1,       // slide 6
  rk:null});                      // slide 7

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Check the sound: press a step and make sure the student hears it.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Set the scene',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:0,
  say:'The friends decide what to do. Zoe: "Let\'s play!" Leo: "I\'m tired." Alex: "What can we do?" Ask: "How does Leo feel?" "What does Zoe want to do?" "Can we help Leo?"',does:'Names feelings and ideas.',goal:'Notices different feelings and possible actions.',
  br:[['Says "Tired."','"Yes! Leo is tired."'],['Says "Play."','"Yes! Zoe wants to play!"'],['Says "Rest." / "Sleep."','Great idea! Accept it.'],['No answer','Yawn like Leo and point.']],
  tips:['No action words on screen before the child tries.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'Five action cards, one at a time: sit, rest, drink water, play, talk. Then connect: show a tired person ("What can this person do?" Rest.) and a thirsty person (Drink water.)',does:'Says or repeats the five actions.',goal:'Recognizes sit, rest, drink water, play, talk.',
  br:[['Says it','Show the word. Next card.'],['Does the action','Great! "And the word?"'],['No answer','Say it with the gesture, wait.']],
  tips:['No extra action words.','The word appears after the child tries.']},
 {n:3,title:"I'm tired. Let's rest.",stage:'Stage 3 · Language in context · 4 min',min:4,slots:0,
  say:'One bubble at a time. Pause after Leo: "I\'m tired." Ask "What can we do?" (Let\'s rest.) Then show Zoe thirsty: "What can we do?" (Let\'s drink water.)',does:'Says a feeling or suggests an action.',goal:'Hears and uses I\'m ___ / Let\'s ___.',
  br:[['Says "Rest."','"Let\'s rest! Good idea!"'],['Says "Let\'s rest."','Celebrate.'],['Says "Sleep."','"Good idea! Let\'s rest."'],['No answer','"Let\'s…" and wait.']],
  tips:['Keep it natural. No grammar talk.']},
 {n:4,title:'What can we do?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:'Leo (tired), Zoe (thirsty), Alex (alone). "How does ___ feel?" "What can we do?" Keep the frame "Let\'s ___." at first, hide it for the last turn.',does:'Says the feeling and suggests an action.',goal:'Suggests an action with Let\'s ___.',
  br:[['Says "Rest."','"Let\'s rest!" Accept, expand.'],['Another sensible idea','Acknowledge it, then return to the five actions.'],['Alex: play or talk','Both are right!'],['No answer','"Let\'s…" and wait.']],
  tips:['Accept the action without the full sentence at first.']},
 {n:5,title:'Feel Better Plan',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'Four friends need a plan. "Leo feels tired. What can we do?" The child suggests an action ("Let\'s rest.") and only then the scene changes: Leo rests. Then Zoe (drink water), Alex (play), Isla (talk).',does:'Suggests an action before each scene changes.',goal:'Suggests a matching action for each feeling.',
  rules:'Rule: suggest an idea, then the scene changes.',
  br:[['Suggests it','The scene changes. Star!'],['Says only the action','Star! Model "Let\'s rest."'],['Taps, says nothing','It shakes. "What can we do?"'],['Stuck','Offer two spoken choices.']],
  tips:['Praise the idea and its meaning, not speed.']},
 {n:6,title:'Make a plan together',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'"Let\'s make a plan together!" Leo: "How does Leo feel?" (I\'m tired.) "What can we do?" (Let\'s rest.) Zoe: excited, let\'s play. Then: "Now you choose. What can we do together?" The child picks any action: "Great idea! Let\'s do that!"',does:'Says a feeling and suggests an action, then chooses freely.',goal:'Combines a feeling and an action in a short exchange.',
  br:[['Chooses an action','"Great idea! Let\'s do that!"'],['Gives a reason','React to the reason.'],['Suggests two actions','Wonderful: that\'s the stretch.'],['No answer','Point to the pictures at the bottom.']],
  tips:['More than one answer is right. Let the child choose.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"Today we talked about feelings and what we can do. How do you feel?" (personal or pretend answer) "What can we do?" One final idea.',does:'Says a feeling and an idea.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','"I\'m…" / "Let\'s…" then celebrate.']],
  tips:['Personal answers are optional. A pretend answer is fine.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes the five action phrases','Says a feeling: "I\'m ___."','Suggests an action: "Let\'s ___."','Combines a feeling and an action in a short exchange'];
const WORD_LIST=['sit','rest','drink water','play','talk',"I'm ___.","Let's ___."];
const GUIDE=[['"Rest!"','"Let\'s rest! Good idea!" Accept, expand.'],['"Let\'s sleep."','Good idea! "Let\'s rest."'],['"I tired."','"I\'m tired." Recast, keep going.'],['"Let\'s eat."','Acknowledge, then: "Or let\'s drink water?"'],['Silence or unsure','"Let\'s…" Point to a picture. Wait.']];
const RECAP=[{f:['leo','tired'],t:"I'm ___."},{k:'ball',t:"Let's ___."},{k:'heart',t:'Feelings + actions'}];
const RECAP_STEPS=(c,N)=>[
  {l:'"Today we talked about feelings and what we can do."',f:()=>word('n_today')},
  {l:'"How do you feel?" (personal or pretend answer)',q:1,f:()=>word('n_howyou')},
  {l:'"What can we do?"',q:1,f:()=>word('n_wecan')},
  {l:'Light the action they chose',btns:ACT.map(a=>({t:a.t,on:S.rk===a.k,f:()=>{set({rk:a.k});fire({t:'celebrate'});}}))}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const FX4={alex:60,leo:420,zoe:780,isla:1140};
function four(add,o){o=o||{};ORDER.forEach(c=>{const x=FX4[c];
  if(o.sel===c)add(`<div style="position:absolute;left:${x-10}px;top:800px;width:290px;height:70px;border-radius:50%;background:#FFC83D;opacity:.8;z-index:1"></div>`);
  add(figB(c,x,400));});}
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL2);
  ACT.forEach((a,i)=>add(pcardB(40+i*225,160,210,260,actPic(a.k,170,170),{t:a.t,on:S.rk===a.k,fs:28})));
  [['leo','tired'],['zoe','excited'],['zoe','hot'],['alex','sad']].forEach(([c,e],i)=>add(fp(c,e,100,{x:60+i*120,y:460})));
  add(bbPill("I'm "+GAP+'.',600,44,80)+bbPill("Let's "+GAP+'.',600,44,560));
  recapBadgesB(add,1180,160,390);
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALL2);
  if(n===1){
    add(prop('artset',1430,600,140));
    four(add);
    add(litC('alex',30,150,{fs:32,tx:120})+litC('leo',400,150,{fs:32,tx:120})+litC('zoe',770,150,{fs:32,tx:120}));
  }else if(n===2){
    add(figB('isla',1290,420));
    if(S.rev){const r=S.rev===1?['leo','tired','rest']:['zoe','hot','glassE'];
      add(pcardB(330,150,800,560,scene([[r[0],r[1]]],r[2],680,420),{t:''}));}
    else{const a=ACT[S.ak];if(a)add(pcardB(330,150,800,560,actPic(a.k,680,420),{t:S.alab.includes(S.ak)?a.t:'',fs:56}));}
  }else if(n===3){
    add(figB('zoe',60,440)+figB('leo',600,460)+figB('alex',1160,440));
    if(S.thirsty)add(prop('glassE',380,560,120,{pop:'gl'}));
    add(litC('zoe',30,150,{fs:34,tx:140})+litC('leo',560,150,{fs:34,tx:150})+litCR('alex',150,{fs:34}));
    if(S.fr===1)add(bbSent("Let's "+GAP+'.'));if(S.fr===2)add(bbSent(S.thirsty?"Let's drink water.":"Let's rest."));
  }else if(n===4){
    const g=GS[S.gi];
    add(figB(g.c,100,600));
    add(litC(g.c,60,150,{fs:36}));
    add(prop(g.p,760,320,280,{pop:'g'+S.gi}));
    add(bbStars(GS.filter((x,i)=>i<S.gi||(i===S.gi&&S.gfr===2)).length,3,1200,170));
    if(S.gfr===1&&g.feel)add(bbSent(g.feel));
    if(S.gfr===2)add(bbSent(`Let's ${AK[S.pick||g.act].t}.`));
    else if(S.frame&&S.gfr!==1)add(bbSent("Let's "+GAP+'.'));
  }else if(n===5){
    const r=RD[S.ri],done=S.rdone.includes(S.ri);
    add(`<div class="mom on" id="rc" data-act="rc" style="left:330px;top:160px;width:940px;height:520px;cursor:pointer;background:#FFF8F1"><div style="position:absolute;left:70px;top:40px">${done?actPic(r.act,800,440):scene([[r.c,r.e]],r.p,800,440)}</div></div>`);
    add(bbStars(S.rdone.length,4,1300,170));
    if(done)add(bbSent(`Let's ${AK[r.act].t}!`));
  }else if(n===6){
    four(add,{sel:S.who});
    if(S.sup)ACT.forEach((a,i)=>add(`<div class="spot${S.pick===a.k?' hl':''}" style="left:${200+i*250}px;top:160px;width:200px;height:190px;border-radius:26px;padding:6px;z-index:6;background:#fff" data-act="pk:${a.k}">${actPic(a.k,180,170)}</div>`));
  }
}
function bbQ(){return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===5&&t==='rc'&&!S.rdone.includes(S.ri))fire({t:'shake',sel:'#rc'});
  if(n===6&&t==='pk')set({pick:k});}
function onDone(m){}
const DIA=[['zoe','ok_leo'],['leo','imtired'],['alex','letsrest'],['leo','goodidea'],['zoe','nowplay'],['leo','okk']];
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:'▶ Play: Zoe, Leo, Alex',f:()=>talk([['zoe','letsplay'],['leo','imtired'],['alex','whatcando']])},
    {l:'"Look at the friends."',f:()=>word('n_look')},
    {l:'"How does Leo feel?"',q:1,f:()=>word('n_howleo'),m:'Tired.'},
    {l:'"What does Zoe want to do?"',q:1,f:()=>word('n_zoewant'),m:'Play.'},
    {l:'"Can we help Leo?"',q:1,f:()=>word('n_helpleo'),m:'Rest. (Accept any idea)'}];
  if(n===2){const a=ACT[S.ak],P={sit:['n_sit','n_saysit'],rest:['n_rest'],drink:['n_drink'],play:['n_play'],talk:['n_talk']};return[
    {l:'Action card (one at a time)',btns:ACT.map((x,i)=>({t:x.t,on:S.ak===i&&!S.rev,f:()=>set({ak:i,rev:0})}))},
    ...(a&&!S.rev?[...P[a.k].map(k=>({l:`"${LINES[k].t}"`,q:!!LINES[k].q,f:()=>word(k)})),
      {l:`They said it ✓ show "${a.t}"`,f:()=>{set({alab:S.alab.concat([S.ak])});fire({t:'celebrate'});}},
      {l:'Not yet: play the word, they try again',f:()=>word('w_'+a.k)}]:[]),
    {l:'Review: a tired person. "What can this person do?" (Rest.)',q:1,on:S.rev===1,f:()=>{set({rev:1});word('n_cando');}},
    {l:'Review: a thirsty person. "What can this person do?" (Drink water.)',q:1,on:S.rev===2,f:()=>{set({rev:2});word('n_cando');}}];}
  if(n===3)return[
    {l:'One bubble at a time (⏸ = pause)',btns:DIA.map(([cc,k],i)=>({t:`${i===1?'⏸ ':''}${CH[cc].name}: ${LINES[k].t}`,on:S.ln===i,f:()=>{set({ln:i,fr:0});sayL(cc,k);}}))},
    {l:'⏸ "What can we do?" (frame "Let\'s ___.")',q:1,f:()=>{set({fr:1});word('n_wecan');}},
    {l:'They said it ✓ show the sentence',f:()=>{set({fr:2});fire({t:'celebrate'});}},
    {l:'Show Zoe thirsty: "I\'m thirsty." "What can we do?"',q:1,f:()=>{S.expr.zoe='hot';set({thirsty:1,fr:0});talk([['zoe','imthirsty'],['narr','n_wecan']],()=>set({fr:1}));}},
    {l:'Not yet: model once, they try again',btns:[{t:"▶ Let's rest.",f:()=>word('m_rest')},{t:"▶ Let's drink water.",f:()=>word('m_drink')}]}];
  if(n===4){const g=GS[S.gi];return[
    {l:'Scene',btns:GS.map((x,i)=>({t:`${'ABC'[i]}: ${CH[x.c].name}`,on:S.gi===i,f:()=>{S.cast[4]=[x.c];S.expr[x.c]=x.e;set({gi:i,gfr:0,pick:null,frame:i<2?1:0});}}))},
    {l:`"${LINES[g.q].t}"`,q:1,f:()=>word(g.q),m:g.feel||''},
    ...(g.feel?[{l:`They said it ✓ show "${g.feel}"`,f:()=>set({gfr:1})}]:[]),
    {l:'"What can we do?"',q:1,f:()=>{set({gfr:0});word('n_wecan');}},
    {l:'They suggested it ✓',btns:[g.act].concat(g.alt?[g.alt]:[]).map(k=>({t:`Let's ${AK[k].t}.`,f:()=>{set({gfr:2,pick:k});fire({t:'celebrate'});}}))},
    {l:S.frame?'Frame "Let\'s ___." is on: hide it':'Show the frame "Let\'s ___."',on:!!S.frame,f:()=>set({frame:S.frame?0:1})},
    {l:'Not yet: "Let\'s…" and wait',f:()=>word('n_lets')}];}
  if(n===5){const r=RD[S.ri];return[
    {l:'Round',btns:RD.map((x,i)=>({t:`${i+1}: ${CH[x.c].name}`,on:S.ri===i,f:()=>set({ri:i})}))},
    {l:`"${LINES[r.q].t}"`,q:1,f:()=>word(r.q),m:`Let's ${AK[r.act].t}.`},
    {l:'They suggested it ✓ the scene changes + star',hot:1,f:()=>{if(!S.rdone.includes(S.ri)){set({rdone:S.rdone.concat([S.ri])});fire({t:'celebrate'});word('m_'+r.act);}}},
    {l:'Not yet: two spoken choices',btns:[r.act,r.act==='rest'?'play':'rest'].map(k=>({t:'▶ '+AK[k].t,f:()=>word('w_'+k)}))},
    {l:S.ri<3?'Next friend →':'Plan finished! ★',f:()=>{if(S.ri<3)set({ri:S.ri+1});}}];}
  if(n===6)return[
    {l:'"Let\'s make a plan together!"',f:()=>word('n_plan')},
    {l:'Show Leo: "How does Leo feel?"',q:1,f:()=>{set({who:'leo'});word('n_howleo');},m:"I'm tired."},
    {l:'"What can we do?"',q:1,f:()=>word('n_wecan'),m:"Let's rest."},
    {l:'Show Zoe: "How does Zoe feel?"',q:1,f:()=>{set({who:'zoe'});word('n_howzoe');},m:"I'm excited!"},
    {l:'"What can we do?"',q:1,f:()=>word('n_wecan'),m:"Let's play!"},
    {l:'Final: "Now you choose. What can we do together?"',q:1,f:()=>{set({who:null,pick:null});word('n_choose');},m:'The child taps or says any action'},
    {l:'They chose ✓ "Great idea! Let\'s do that!"',f:()=>{fire({t:'celebrate'});word('n_dothat');}},
    {l:S.sup?'Hide the action pictures':'Show the action pictures (optional help)',on:!!S.sup,f:()=>set({sup:S.sup?0:1})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Look at the friends. How do they feel?'],2:['listen','What can we do? Look and say.'],3:['listen',"Leo is tired. Let's rest!"],4:['talk','How do they feel? What can we do?'],5:['play','Feel Better Plan! Say what we can do.'],6:['talk',"Let's make a plan together!"],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
