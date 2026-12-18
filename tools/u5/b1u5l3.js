// SEARCH: An interactive online English lesson for young children: asking for help (Please help me. Can you help me? Sure. Thank you. You're welcome.), kite and park words, an original story about a kite stuck in a tree, a Windy Day Rescue game where asking for help brings each kite piece back, a park-problem role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u5l3',title:"The Kite Needs Help",num:3};
const WORDS3=['kiteobj','help','tree','rock','lake','flower'];
const PHR=[['pleasehelp','Please help me.'],['canyouhelp','Can you help me?'],['sure','Sure.'],['thanks','Thank you.'],['welcome',"You're welcome."]];
const PHT={};PHR.forEach(([k,t])=>{PHT[k]=t;});
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  pleasehelp:{t:'Please help me!',r:1,f:'sad'},canyouhelp:{t:'Can you help me?',q:1,f:'sad'},sure:{t:'Sure!',f:'happy'},surehelp:{t:'Sure! I can help.',f:'happy'},
  thanks:{t:'Thank you!',f:'happy'},welcome:{t:"You're welcome!",f:'happy'},
  ohno:{t:'Oh no! My kite!',f:'sad'},ohno2:{t:'Oh no!',f:'sad'},mykite:{t:'Look! My kite!',f:'excited'},yay:{t:'Yay!',f:'excited'},itsok:{t:"It's OK!",f:'happy'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_what:{t:'What happened?',q:1,who:'narr'},n_whatsay:{t:'What can she say?',q:1,who:'narr'},n_whatyou:{t:'What can you say?',q:1,who:'narr'},n_who:{t:'Who can help?',q:1,who:'narr'},
  s1:{t:"It's windy at the park. Zoe flies her kite.",who:'narr'},s2:{t:'Oh no! The kite is in the tree.',who:'narr'},s3:{t:'Leo can help.',who:'narr'},
  s4:{t:'Leo gets the kite. Zoe is happy.',who:'narr'},s5:{t:"Now Leo's ball is in the lake.",who:'narr'},
};
WORDS3.forEach(k=>{LINES['w_'+k]={t:PWD(k),who:'narr'};LINES['find_'+k]={t:`Find the ${PWD(k)}.`,q:1,who:'narr'};});
LINES.find_help={t:'Find help.',q:1,who:'narr'};
PHR.forEach(([k,t])=>{LINES['m_'+k]={t,who:'narr'};});
const LINE_ORDER=['hello','pleasehelp','canyouhelp','sure','surehelp','thanks','welcome','ohno2','itsok','yay','wow','great','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=3;
const CAST={0:['isla','alex','leo','zoe'],1:['zoe'],2:['leo'],3:['zoe','leo'],4:['isla'],5:['alex'],6:['leo'],7:['zoe'],8:['isla','alex','leo','zoe']};
const PANELS=[
  {n:'s1',lines:[['zoe','mykite']]},
  {n:'s2',lines:[['zoe','ohno'],['zoe','pleasehelp']]},
  {n:'s3',lines:[['leo','sure']]},
  {n:'s4',lines:[['zoe','thanks'],['leo','welcome']]},
  {n:'s5',lines:[['leo','canyouhelp'],['zoe','sure'],['leo','thanks'],['zoe','welcome']]},
];
// Park problems. f = where it is, it = what is stuck. Guided practice uses the first three, the challenge the last three.
const PROB={kite:{f:'tree',it:'kiteobj'},ball:{f:'lake',it:'ball'},bag:{f:'hill',it:'bag'},car:{f:'river',it:'car'},ball2:{f:'tree',it:'ball'},kite2:{f:'rock',it:'kiteobj'}};
const GUIDED=['kite','ball','bag'],CHAL=['car','ball2','kite2'],TOOLS=['ladder','stick','net'];
// Dialogue turns: the asker, then the helper.
const DLG_ASK=[['a','pleasehelp'],['h','sure'],['a','thanks'],['h','welcome']];
// Windy Day Rescue: where each kite piece blew to.
const WSPOT={sail:{x:70,y:190,w:150,h:180,on:'tree'},bow1:{x:395,y:560,w:110,h:60,on:'rock'},bow2:{x:110,y:590,w:110,h:60,on:'flower'},tail:{x:650,y:500,w:90,h:150,on:'lake'},string:{x:670,y:200,w:130,h:200,on:'hill'}};
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,quiz:0,clue:null,res:null,rv:0,kitein:'tree',
  panel:0,
  gp:'kite',role:'help',said:[],
  have:[],sel:null,wstate:0,stars:0,
  cp:null,ctool:null,csolved:false,chelper:'leo',crole:'ask',csaid:[],
  rp:null,rsaid:[]});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'A windy day',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'Zoe\'s kite is stuck in the tree. "What happened?" "What can she say?" Accept any idea or language.',does:'Notices the problem, guesses.',goal:'Curious about the problem. Predicts.',
  br:[['Says "kite" or "tree"','"Yes! The kite is in the tree!"'],['Says "Help!"','"Yes! Zoe needs help!" Great idea.'],['Looks worried','"It\'s OK! Let\'s see." Keep it light.'],['No answer','Zoe: "Oh no! My kite!" Point to the tree.']],
  tips:['Keep it reassuring. The kite is fine.']},
 {n:2,title:'Kite and help',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Play kite, help and the park words. Gesture: help = hands up. Then mix it up: "Find the kite." The words hide. They find it and say it.',does:'Listens, finds and names.',goal:'Says kite and help; remembers park words.',
  br:[['Finds it and says it','"Yes! Kite!" Next.'],['Says "Help me!"','"Yes! Help!" Great.'],['Finds the wrong one','"That\'s the rock. Find the lake."'],['No answer','Play the word. Point together.']],
  tips:['Park words are review. Quick and fun.']},
 {n:3,title:'The story',stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Play each picture. Pause at picture 2: "What can she say?" Picture 5 shows the other way to ask: "Can you help me?"',does:'Listens, guesses the words, joins in.',goal:'Hears the help exchange in a story.',
  br:[['Says "Help!"','"Yes! Please help me!" Model it.'],['Joins in a line','Celebrate. Keep the story going.'],['Worried for Zoe','"Leo can help! It\'s OK."'],['No answer','Replay the line, then ask again.']],
  tips:['Two ways to ask: "Please help me." and "Can you help me?"']},
 {n:4,title:'Can you help me?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'A park problem. First the child helps: Isla asks, the child says "Sure!" and "You\'re welcome." Then swap: the child asks Isla for help (they choose how to ask) and says "Thank you."',does:'Answers "Sure!", then asks for help and thanks.',goal:'Uses both roles; chooses how to ask.',
  br:[['Says "Help!"','"Sure! I can help." Then model "Please help me."'],['Says "OK!"','"Sure!" Accept it. Model once.'],['Says "Thank you"','Isla: "You\'re welcome!" Tick it.'],['No answer','Point to the empty bubble. Model once.']],
  tips:['Tick each line they say. Empty bubbles show whose turn it is.']},
 {n:5,title:'Windy Day Rescue',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'The wind blew the kite apart. The child points to a piece and asks Alex for help ("Please help me!" or "Can you help me?"). Only then Alex says "Sure!" and the piece comes back.',does:'Asks for help for each piece; says thank you.',goal:'Asks for help politely, every time.',
  rules:'Rule: ask for help, then the piece comes back.',
  br:[['Asks for help','Piece comes back! Star.'],['Says only "Help!"','Alex: "Sure! I can help." Then model "Please help me." Star.'],['Says "Thank you!"','Alex: "You\'re welcome!"'],['No answer','Not yet: model "Please help me." Try again.']],
  tips:['Tapping a piece only picks it.','5 pieces build the kite.']},
 {n:6,title:'Park Problems',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'The child chooses a new problem and a friend to ask. They ask, the friend says "Sure!", the child picks how to fix it. Then swap: a friend has a problem and asks the child.',does:'Asks and helps in a new situation.',goal:'Solves a new problem through talk.',
  br:[['Asks a friend','"Sure!" Let them choose a tool.'],['Chooses a funny tool','It works! Keep it playful.'],['Friend asks them','Wait for "Sure!" Celebrate.'],['Only taps','"What can you say?" Wait.']],
  tips:['Any tool works. The talk matters, not the fix.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'The child asks for help once and says "Thank you." Then Zoe asks them and they answer "Sure!" Praise asking and helping.',does:'Asks, thanks, answers.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise being polite and helping.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says kite and help; names park words','Asks "Please help me." / "Can you help me?"','Answers "Sure."','Says "Thank you." / "You\'re welcome."','Solves a new problem through talk'];
const WORD_LIST=['kite','help','Please help me.','Can you help me?','Sure.','Thank you.',"You're welcome."];
const GUIDE=GUIDE_U5;
const RECAP=[{k:'help',t:'Asked for help'},{k:'can',t:'Said "Sure!"'},{k:'kiteobj',t:'Said "Thank you."'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Problem',btns:CHAL.concat(GUIDED).map(p=>({t:`${PWD(PROB[p].it)} / ${PROB[p].f}`,on:S.rp===p,f:()=>set({rp:p,rsaid:[]})}))},
  {l:'Tick what they say',btns:PHR.map(([k,t])=>({t,on:S.rsaid.includes(k),f:()=>set({rsaid:tog(S.rsaid,k)})}))},
  {l:`${N} answers`,btns:[{t:'"Sure!"',f:()=>sayL(c,'sure')},{t:'"You\'re welcome!"',f:()=>sayL(c,'welcome')}]},
  {l:`${N} asks them: "Can you help me?"`,f:()=>sayL(c,'canyouhelp')}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);};
const SKY='#E3F3FF',GRASS='#A6D97E';
const pcard=(k,x,y,w,h,o)=>bbCard(k,x,y,w,h,Object.assign({html:PK(k),t:PWD(k)},o||{}));
const chipL=(t,x,y)=>`<div style="position:absolute;left:${x}px;top:${y}px;z-index:6;background:#fff;border:4px solid #16223F;border-radius:99px;padding:2px 22px;font:700 32px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap">${T(t)}</div>`;
function itemOn(p,x,y,w,h){const P=PROB[p],it=P.it,s=w*.34;const pos={tree:[.5,.18],lake:[.5,.45],hill:[.5,.12],river:[.45,.42],rock:[.55,.18]}[P.f];
  return `<div style="position:absolute;left:${x+w*pos[0]-s/2}px;top:${y+h*pos[1]}px;width:${s}px;height:${s}px;transform:rotate(${it==='kiteobj'?-14:0}deg)">${PK(it,'style="width:100%;height:100%"')}</div>`;}
// A park problem in a frame (positions inside are relative to the card). o.solved hides the stuck thing.
function probCard(p,x,y,w,h,o){o=o||{};const P=PROB[p],fx=w*.18,fy=h*.08,fw=w*.64,fh=h*.86;
  return `<div class="ccard${o.hl?' hl':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.attr?' '+o.attr:''}><div class="sc"></div><div class="gr"></div>
  <div style="position:absolute;left:${fx}px;top:${fy}px;width:${fw}px;height:${fh}px">${PK(P.f,'style="width:100%;height:100%" preserveAspectRatio="none"')}</div>${o.solved?'':itemOn(p,fx,fy,fw,fh)}</div>`;}
// The dialogue strip: four turns, the child's turns stay empty until they say them.
function dlgStrip(turns,kid,said,x,y,names,o){o=o||{};const fs=o.fs||36,gap=o.gap||92;return turns.map(([w,k],i)=>{const isKid=w===kid,done=!isKid||said.includes(i);
  const who=isKid?(names.kid):names.other;
  return `<div class="frame${isKid?(done?' a':' q'):''}" style="left:${x}px;top:${y+i*gap}px;font-size:${fs}px;padding:4px 26px"><b style="font-size:${Math.round(fs*.66)}px;opacity:.75;margin-right:10px">${T(who)}</b>${done?T(PHT[k]):GAP}</div>`;}).join('');}
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,SKY,GRASS);
  add(bbFig(face(cast[0],'excited'),30,860,520));
  if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
  if(S.rp)add(probCard(S.rp,520,170,360,300,{}));
  PHR.forEach(([k,t],i)=>add(`<div class="frame${S.rsaid.includes(k)?' a':''}" style="left:930px;top:${170+i*96}px;font-size:36px;padding:4px 26px">${T(t)}</div>`));
}
function renderSlide(n,add,makeFig,cast,nm){
  if(n===1||n===5)parkBg(add,{wind:1,sun:false});else bbRoom(add,SKY,GRASS);
  if(n===1){
    add(pk('tree',300,150,520,{h:600}));
    add(`<div class="pp${S.hl==='kite'?' hl':''}" style="left:470px;top:180px;width:200px;height:200px;transform:rotate(-20deg);z-index:4" data-act="kite">${PK('kiteobj')}</div>`);
    add(bbFig(face(cast[0],S.last[cast[0]]?'sad':'happy'),1250,860,540));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],180));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),30,860,520));
    if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
    WORDS3.forEach((k,i)=>add(pcard(k,420+(i%3)*390,150+Math.floor(i/3)*285,360,260,{on:S.hl===k,ok:S.res===k,hid:S.quiz&&!(S.res===k&&S.rv),id:'c_'+k,act:'c:'+k})));
  }else if(n===3){
    const P=S.panel,p=PANELS[P],nl=p.n;
    add(`<div style="position:absolute;left:60px;top:145px;width:1480px;height:735px;border:6px solid #1A1A1A;border-radius:30px;overflow:hidden;background:linear-gradient(#E3F3FF 0 62%,#A6D97E 62%);z-index:1"></div>`);
    add(`<div style="position:absolute;left:50%;transform:translateX(-50%);top:162px;z-index:9;background:#E0559A;color:#fff;font:700 34px Fredoka,system-ui,sans-serif;border:5px solid #1A1A1A;border-radius:999px;padding:4px 22px">Picture ${P+1} of 5</div>`);
    const fz=P===1?'sad':P===3?'excited':'happy',fl=P===4?'sad':P===3?'happy':'happy';
    add(bbFig(face('zoe',fz),110,775,440)+bbFig(face('leo',fl),1190,775,440));
    if(P<4)add(pk('tree',640,330,320,{h:390}));
    if(P===0)add(`<div class="pp" style="left:980px;top:250px;width:170px;height:170px;transform:rotate(-14deg);z-index:4">${PK('kiteobj')}</div>`);
    if(P===1||P===2)add(`<div class="pp" style="left:720px;top:350px;width:150px;height:150px;transform:rotate(-30deg);z-index:4">${PK('kiteobj')}</div>`);
    if(P===3)add(`<div class="pp pop" style="left:440px;top:430px;width:160px;height:160px;transform:rotate(-10deg);z-index:4">${PK('kiteobj')}</div>`);
    if(P===4){add(pk('lake',560,420,480,{h:280}));add(`<div class="pp" style="left:740px;top:490px;width:110px;height:110px;z-index:4">${PK('ball')}</div>`);}
    const used={leo:0,zoe:0};
    p.lines.forEach(([c,k])=>{const u=used[c]++;add(c==='zoe'?bbLit(k,[90,470][u],230,{fs:38,tx:70}):bbLitR(k,230,{fs:38,right:[1520,1100][u]}));});
    add(`<div style="position:absolute;left:66px;right:66px;top:790px;height:84px;z-index:8;background:${S.lit===nl?'#FFE9DF':'#fff'};border-top:5px solid #1A1A1A;border-radius:0 0 26px 26px;font:700 40px Nunito,system-ui,sans-serif;color:#16223F;display:flex;align-items:center;justify-content:center">${T(LINES[nl].t)}</div>`);
  }else if(n===4){
    add(bbFig(face(cast[0],'happy'),1290,860,520));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],160,{fs:38}));
    GUIDED.forEach((p,i)=>add(probCard(p,60+i*230,150,210,170,{hl:S.gp===p,attr:`data-act="gp:${p}"`})));
    add(probCard(S.gp,60,345,500,400,{solved:S.said.includes(2)||S.said.includes(3)}));
    const kid=S.role==='help'?'h':'a';
    add(chipL(S.role==='help'?'You help!':'You ask!',620,345));
    add(dlgStrip(DLG_ASK,kid,S.said,620,420,{kid:nm||'You',other:CH[cast[0]].name},{gap:88}));
  }else if(n===5){
    add(pk('tree',30,170,240,{h:330}));add(pk('hill',560,170,360,{h:260}));add(pk('lake',480,460,400,{h:260}));add(pk('rock',330,540,220,{h:200}));add(pk('flower',70,520,160,{h:180}));
    KP.forEach(p=>{if(S.have.includes(p))return;const w=WSPOT[p];add(`<div class="kpiece wob${S.sel===p?' hl':''}" id="kp_${p}" style="left:${w.x}px;top:${w.y}px;width:${w.w}px;height:${w.h}px" data-act="kp:${p}">${pieceSvg(p)}</div>`);});
    add(`<div class="box5" style="left:930px;top:150px;width:280px;height:560px"><div class="tl">Zoe's kite</div></div>`);
    add(`<div class="kbuild${fresh('kb'+S.have.length)&&S.have.length?' pop':''}" style="left:940px;top:200px;width:260px;height:480px">${kiteSvg(S.have,{ghost:1})}</div>`);
    add(bbStars(S.stars,5,900,730));
    add(bbFig(face(cast[0],'happy'),1320,860,400));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],360,{fs:34,right:1570}));
  }else if(n===6){
    const h=S.chelper;
    add(bbFig(face(h,S.csolved?'excited':'happy'),1330,860,400));
    CHAL.forEach((p,i)=>add(probCard(p,40+i*200,150,180,140,{hl:S.cp===p,attr:`data-act="cp:${p}"`})));
    ORDER.forEach((c,i)=>add(faceDot(c,660+i*130,160,110,{hl:h===c,attr:`data-act="hp:${c}"`})));
    if(S.crole==='help')add(chipL(CH[h].name+' needs help!',1180,190));
    if(S.last[h])add(bbLitR(S.last[h],360,{fs:34,right:1570}));
    if(S.cp){add(probCard(S.cp,40,320,520,420,{solved:S.csolved}));
      if(S.csolved)add(`<div class="pp pop" style="left:400px;top:580px;width:140px;height:140px;z-index:6">${PK(PROB[S.cp].it)}</div>`);
      TOOLS.forEach((t,i)=>add(pk(t,620+i*190,590,150,{hl:S.ctool===t,attr:`data-act="tool:${t}"`})));
      const kid=S.crole==='ask'?'a':'h';
      add(dlgStrip(DLG_ASK,kid,S.csaid,620,320,{kid:nm||'You',other:CH[h].name},{fs:30,gap:64}));}
  }
}
function bbQ(){const n=SLIDES[S.slide].n;
  if(n===2&&S.clue)return{t:`Find ${S.clue==='help'?'help':'the '+PWD(S.clue)}.`,k:'ask'};
  if(n===5&&S.sel&&S.wstate===0)return{t:`Ask ${CH[stageCast()[0]].name} for help!`,k:'ask'};
  if(n===6&&S.crole==='ask'&&!S.cp)return{t:'Choose a problem!',k:'ask'};
  if(n===6&&S.crole==='ask')return{t:'Who can help?',k:'ask'};
  return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
let storyTok=0;
async function playPanel(P){const t=++storyTok;const p=PANELS[P];
  set({lit:p.n});say('narr',p.n,{nb:1});await waitDone('narr',p.n);await wait(400);
  for(const [c,k] of p.lines){if(t!==storyTok)return;bbSay(c,k);await waitDone(c,k);await wait(650);}}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='kite'){set({hl:'kite'});word('w_kiteobj');}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else{set({hl:k});word('w_'+k);}}
  if(n===4&&t==='gp')set({gp:k,said:[]});
  if(n===5&&t==='kp'&&!S.have.includes(k))set({sel:k,wstate:0});
  if(n===6&&t==='cp')set({cp:k,ctool:null,csolved:false,csaid:[]});
  if(n===6&&t==='hp')set({chelper:k});
  if(n===6&&t==='tool'&&S.cp)set({ctool:k});
}
function onDone(m){}
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:'"What happened?"',q:1,f:()=>word('n_what'),m:'Accept any idea'},
    {l:`${N}: "Oh no! My kite!"`,f:()=>sayL(c,'ohno')},
    {l:'"What can she say?"',q:1,f:()=>word('n_whatsay')},
    {l:'Light up the kite and play the word',f:()=>{set({hl:'kite'});word('w_kiteobj');}},
    {l:`They said "Help!" → ${N}: "Please help me!"`,f:()=>sayL(c,'pleasehelp')}];
  if(n===2)return[
    {l:'Play a word (lights it up)',btns:WORDS3.map(k=>({t:'▶ '+PWD(k),on:S.hl===k&&!S.quiz,f:()=>{set({hl:k,clue:null,quiz:0});word('w_'+k);}}))},
    {l:'Mix it up: "Find the …" (words hide)',btns:[{t:'Random',hot:1,f:()=>{const k=pick(WORDS3.filter(x=>x!==S.res));set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}}].concat(WORDS3.map(k=>({t:PWD(k),on:S.clue===k,q:1,f:()=>{set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}})))},
    {l:S.clue?`Waiting: "${PWD(S.clue)}"`:S.res?`Found: ${PWD(S.res)} ✓ Now they say it`:'Give a clue',note:S.res?'Wait for the word.':'Wrong taps shake. Replay if needed.'},
    {l:'They said it ✓ show the word',f:()=>{if(S.res){set({rv:1});word('w_'+S.res);}}},
    {l:'Not yet: play the word, they try again',f:()=>{if(S.res)word('w_'+S.res);}},
    {l:'Replay the clue',f:()=>{if(S.clue)word('find_'+S.clue);}},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3){const P=S.panel,p=PANELS[P];return[
    {l:'Picture',btns:PANELS.map((x,i)=>({t:String(i+1),on:P===i,f:()=>{storyTok++;stopSpeechAll();set({panel:i,lit:null});}}))},
    {l:`▶ Play picture ${P+1}`,q:1,f:()=>playPanel(P),m:'Words light up'},
    ...(P===1?[{l:'PAUSE first: "What can she say?"',q:1,f:()=>word('n_whatsay')}]:[]),
    ...(P===2?[{l:'"Who can help?"',q:1,f:()=>word('n_who')}]:[]),
    ...(p.lines.length?[{l:'Replay one line',btns:p.lines.map(([cc,k])=>({t:`${nm(cc)}: ${LINES[k].t}`,f:()=>sayL(cc,k)}))}]:[]),
    {l:P<4?`Next picture (${P+2}) →`:'Story finished',f:()=>{if(P<4){storyTok++;stopSpeechAll();set({panel:P+1,lit:null});}}}];}
  if(n===4){const kid=S.role==='help'?'h':'a',nxt=DLG_ASK.findIndex((d,i)=>d[0]===kid&&!S.said.includes(i));return[
    {l:'Problem (or the child taps one)',btns:GUIDED.map(p=>({t:`${PWD(PROB[p].it)} in the ${PROB[p].f}`,on:S.gp===p,f:()=>set({gp:p,said:[]})}))},
    {l:'Who asks?',btns:[{t:`1. ${N} asks, child helps`,on:S.role==='help',f:()=>set({role:'help',said:[]})},{t:`2. Child asks ${N}`,on:S.role==='ask',f:()=>set({role:'ask',said:[]})}]},
    ...(S.role==='help'?[
      {l:`${N} asks`,btns:[{t:'"Please help me!"',q:1,f:()=>sayL(c,'pleasehelp')},{t:'"Can you help me?"',q:1,f:()=>sayL(c,'canyouhelp')}]},
      {l:'Child said "Sure!" ✓',f:()=>{set({said:S.said.concat([1])});sayL(c,'thanks');},m:`${N} then says "Thank you!"`},
      {l:'Child said "You\'re welcome!" ✓',f:()=>{set({said:S.said.concat([3])});fire({t:'celebrate'});}}]
    :[
      {l:'"What can you say?"',q:1,f:()=>word('n_whatyou')},
      {l:'Child asked for help ✓',f:()=>{set({said:S.said.concat([0])});sayL(c,'sure');},m:'Either way of asking is right'},
      {l:`Child said "Help!" → ${N}: "Sure! I can help."`,f:()=>{sayL(c,'surehelp');},m:'Then model "Please help me."'},
      {l:'Child said "Thank you!" ✓',f:()=>{set({said:S.said.concat([2])});sayL(c,'welcome');fire({t:'celebrate'});}}]),
    {l:'Not yet: model their line once',f:()=>{if(nxt>=0)word('m_'+DLG_ASK[nxt][1]);},m:nxt>=0?`Plays "${PHT[DLG_ASK[nxt][1]]}"`:'All done'},
    {l:'Start again',f:()=>set({said:[]})}];}
  if(n===5){const p=S.sel;return[
    {l:!p?'The child taps a piece (it only lights up)':S.wstate===0?`Piece: ${KPW[p]} (by the ${WSPOT[p].on}). Waiting for "Please help me!"`:'Back ✓ Next piece',note:p&&S.wstate===0?'Either way of asking is right.':''},
    {l:`They asked ✓ ${N}: "Sure!" and the piece comes back`,f:()=>{if(!p||S.wstate!==0)return;sayL(c,'sure');set({have:S.have.concat([p]),sel:null,wstate:1,stars:Math.min(5,S.stars+1)});fire({t:'celebrate'});}},
    {l:`They said only "Help!" ✓ ${N}: "Sure! I can help."`,f:()=>{if(!p||S.wstate!==0)return;sayL(c,'surehelp');set({have:S.have.concat([p]),sel:null,wstate:1,stars:Math.min(5,S.stars+1)});fire({t:'celebrate'});},m:'Then model "Please help me."'},
    {l:`They said "Thank you!" → ${N}: "You're welcome!"`,f:()=>sayL(c,'welcome')},
    {l:'Not yet: model it, they try again',btns:[{t:'"Please help me!"',f:()=>word('m_pleasehelp')},{t:'"Can you help me?"',f:()=>word('m_canyouhelp')}]},
    {l:'Pick a piece for them',btns:KP.filter(x=>!S.have.includes(x)).map(x=>({t:`${KPW[x]} (${WSPOT[x].on})`,on:p===x,f:()=>set({sel:x,wstate:0})}))},
    {l:'New game (blow it apart again)',f:()=>set({have:[],sel:null,wstate:0,stars:0})}];}
  if(n===6){const h=S.chelper,kid=S.crole==='ask'?'a':'h';return[
    {l:'Who has the problem?',btns:[{t:'The child (asks a friend)',on:S.crole==='ask',f:()=>set({crole:'ask',csaid:[],csolved:false,ctool:null})},{t:'A friend (asks the child)',on:S.crole==='help',f:()=>set({crole:'help',csaid:[],csolved:false,ctool:null})}]},
    {l:'Problem (or the child taps one)',btns:CHAL.map(p=>({t:`${PWD(PROB[p].it)} / ${PROB[p].f}`,on:S.cp===p,f:()=>set({cp:p,csaid:[],csolved:false,ctool:null})}))},
    {l:'Friend (or the child taps a face)',btns:ORDER.map(x=>({t:CH[x].name,on:h===x,f:()=>set({chelper:x})}))},
    ...(S.crole==='ask'?[
      {l:'Child asked ✓ friend: "Sure!"',f:()=>{set({csaid:S.csaid.concat([0])});sayL(h,'sure');}},
      {l:'They chose a tool: fix it!',f:()=>{set({csolved:true});fire({t:'celebrate'});},m:S.ctool?`Tool: ${S.ctool}`:'Any tool works'},
      {l:'Child said "Thank you!" ✓ friend: "You\'re welcome!"',f:()=>{set({csaid:S.csaid.concat([2])});sayL(h,'welcome');}}]
    :[
      {l:'Friend asks',btns:[{t:'"Can you help me?"',q:1,f:()=>sayL(h,'canyouhelp')},{t:'"Please help me!"',q:1,f:()=>sayL(h,'pleasehelp')}]},
      {l:'Child said "Sure!" ✓ (they choose a tool, then fix it)',f:()=>set({csaid:S.csaid.concat([1])})},
      {l:'Fixed! Friend: "Thank you!"',f:()=>{set({csolved:true});fire({t:'celebrate'});sayL(h,'thanks');}},
      {l:'Child said "You\'re welcome!" ✓',f:()=>set({csaid:S.csaid.concat([3])})}]),
    {l:'Not yet: model their line once',f:()=>{const i=DLG_ASK.findIndex((d,j)=>d[0]===kid&&!S.csaid.includes(j));if(i>=0)word('m_'+DLG_ASK[i][1]);}},
    {l:'Next problem',f:()=>{const left=CHAL.filter(x=>x!==S.cp);set({cp:pick(left),csaid:[],csolved:false,ctool:null});}}];}
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','What happened? What can she say?'],2:['listen','Listen, find and say!'],3:['story','Listen to the story.'],4:['talk','Can you help me? Sure!'],5:['play','Ask for help. Build the kite!'],6:['talk','Park problems! Ask and help.'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
