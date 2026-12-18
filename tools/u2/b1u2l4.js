// SEARCH: An interactive online English lesson for young children: six more colors (green, purple, orange, pink, gray, brown), What color is it? It's ..., Blue and yellow make green, I think ..., with a student screen and a floating teacher panel. Paint mixing animations, a spin-the-wheel color mix game, a color recipe challenge, a recap and a goodbye slide.
const LESSON={id:'b1u2l4',title:"Colors and Mixing",num:4};
const ALL=CORE.concat(MORE);
// The only mixes the lesson states as fact. Everything else is the child's idea.
const MIX={by:['blue','yellow','green'],ry:['red','yellow','orange'],rb:['red','blue','purple']};
const MIXK=['by','ry','rb'];
const mixOf=(a,b)=>MIXK.find(k=>(MIX[k][0]===a&&MIX[k][1]===b)||(MIX[k][0]===b&&MIX[k][1]===a));
const OBJ4=[['crayon','green'],['balloon','purple'],['bag','orange'],['pencil','pink'],['marker','gray'],['pot','brown']];
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},
  whatcolorssee:{t:'What colors can you see?',q:1},whathappen:{t:'What do you think will happen if we mix them?',q:1},
  whatmakesgreen:{t:'What makes green?',q:1},bandy:{t:'Blue and yellow.',r:1},whatmake:{t:'What color do they make?',q:1},
  whatcolor:{t:'What color is it?',q:1},yourturn:{t:'Your turn. Ask me.',q:1},
  spin:{t:'Spin the wheel!',f:'excited'},whatsee:{t:'What colors do you see?',q:1},whatthink:{t:'What do you think they make?',q:1},
  whatthink2:{t:'What do you think?',q:1},recipe:{t:'Tell me your color recipe.',q:1},likecolor:{t:'Do you like that color?',q:1},
  newcolor:{t:'Tell me a new color.',q:1},wow:{t:'Wow!',f:'surprised'},nice:{t:'Nice idea!',f:'happy'},
  lookwhat:{t:'Look what you can do!',f:'excited'},
  bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},
};
ALL.forEach(c=>{
  LINES['w_'+c]={t:c,who:'narr'};
  LINES['where_'+c]={t:`Where is ${c}?`,q:1};
  LINES['its_'+c]={t:`It's ${c}.`,r:1};
  LINES['think_'+c]={t:`I think it's ${c}.`,r:1};
});
MIXK.forEach(k=>{const [a,b,r]=MIX[k];LINES['make_'+k]={t:`${cap(a)} and ${b} make ${r}.`,r:1,f:'happy'};});
const LINE_ORDER=['hello','whatcolorssee','whathappen','make_by','make_ry','make_rb','whatmakesgreen','bandy','whatmake','whatcolor',...MORE.map(c=>'its_'+c),'yourturn','spin','whatsee','whatthink','whatthink2','recipe','likecolor','newcolor','wow','nice','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1',whatcolor:'b1u2l2',yourturn:'b1u2l2'};
['red','yellow','blue','white','black'].forEach(c=>{SHARED_FROM['its_'+c]='b1u2l2';SHARED_FROM['w_'+c]='b1u2l2';});
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['leo'],2:['zoe'],3:['isla'],4:['alex'],5:['leo'],6:['zoe'],7:['isla'],8:['isla'],9:['isla','alex','leo','zoe']};
const STATE0=()=>({cap:null,lit:null,hl:null,mode:'cards',mix:MORE.slice(),mixed:null,choice:null,chunks:0,obj:null,reveal:false,ask:false,
  spin:null,angle:0,combo:null,think:false,a:null,b:null,next:'a',idea:null,sent:false,newc:false,said:false});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'What happens when colors mix?',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:1,
  say:'"What colors can you see?" Then: "What do you think will happen if we mix them?" Accept any guess, even "I don\'t know."',does:'Names blue and yellow, then guesses (or picks one of two).',goal:'Names the two colors and tries a guess. It doesn\'t need to be right.',
  br:[['Guesses green','"Let\'s see!" Mix. "Blue and yellow make green!"'],['Guesses another color','"Maybe! Let\'s see." Mix. No "wrong".'],['"I don\'t know"','That\'s a real answer. Offer two choices, or just mix.'],['Names only one color','"Yes, blue! And this one?"']],
  tips:['The child guesses first. Then you can model "I think it\'s green." Then mix.','We want their own prediction, not repetition.']},
 {n:2,title:'Six more colors',stage:'Stage 2 · Vocabulary · 3 min',min:3,slots:1,
  say:'Play and say each: "Green." "Can you say it?" Then mix them up: "Where is pink?"',does:'Listens, repeats, finds each new color.',goal:'Says or finds at least four of the six (aim for all six).',
  br:[['Says it','"Yes, purple!" Next one.'],['Mixes up two','"That\'s pink. This is purple." Light up both.'],['No answer','Play it again and say it together.'],['Says a Lesson 2 color','"Yes, that\'s blue too!" Don\'t reteach the first five.']],
  tips:['"Blue and yellow make green." fits nicely at the green card.','Gray is spelled the American way.']},
 {n:3,title:'Blue and yellow make green',stage:'Stage 3 · Language modeling · 4 min',min:4,slots:1,
  say:'"Blue and yellow make green." Point to each color as you say it. Say it once together. "What makes green?" "What color do they make?"',does:'Says the sentence with you, answers "Blue and yellow." or "Green."',goal:'Says or builds "Blue and yellow make green." with support.',
  br:[['Says "Green."','"Yes! Blue and yellow make green." Invite the full sentence once.'],['Says "Blue and yellow."','"Yes! They make green."'],['Says the whole sentence','Celebrate! Light up all three parts.'],['No answer','Point to each part as you say it. Try once together.']],
  tips:['No grammar talk about "make".','Light up the three parts in reading order.']},
 {n:4,title:'What color is it? Review and extend',stage:'Stage 4 · Guided practice · 3 min',min:3,slots:1,
  say:'"What color is it?" for several objects. If they say only the color: "It\'s green." Then: "Your turn. Ask me."',does:'Answers three with "It\'s ___." and asks once if ready.',goal:'Names new colors in answers and tries the question.',
  br:[['Says "It\'s pink."','"Yes, it\'s pink!" Next.'],['Says only "pink"','"It\'s pink. Yes!" Invite the full phrase once.'],['No answer','Two color choices.'],['Asks you','Answer it, then let them choose the next one.']],
  tips:['Same question as Lesson 2. Retrieval, not new grammar.']},
 {n:5,title:'Game: Color Mix Wheel',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'"Spin the wheel." "What colors do you see?" "What do you think they make?" The mix opens only after the child says a guess. The star comes when they say the result: "Blue and yellow make green."',
  rules:'Rule: a spoken guess opens the mix, the spoken result wins the star.',does:'Names the two colors, guesses before the reveal, then says the result.',goal:'At least one spoken guess and the result color. For blue and yellow: "Blue and yellow make green."',
  br:[['Guesses right','"Let\'s see… yes!" Show it. Say the sentence together.'],['Guesses another color','"Good idea! Let\'s see." Show it. Not a test.'],['No guess','Show two choices: "Green or orange?"'],['Says only the result','"Yes, purple! Red and blue make purple."']],
  tips:['Only three mixes: blue + yellow, red + yellow, red + blue.','Skip a spin or show the answer any time. Not a speed game.']},
 {n:6,title:'Build a color recipe',stage:'Stage 6 · Communication challenge · 3 min',min:3,slots:1,
  say:'"Choose two colors." Known mix: "Blue and yellow make…?" Other mix: "What do you think?" Accept the idea.',does:'Chooses two colors and tries "___ and ___ make ___." or "I think ___."',goal:'One spoken color combination or one "I think ___." guess.',
  br:[['Says a full sentence','"Yes! Red and blue make purple."'],['A guess for a new mix','"Nice idea!" Show it as their idea, not a fact.'],['Says only colors','Point to the frame and say it together once.'],['No answer','Offer the blue and yellow recipe again.']],
  tips:['Only the three known mixes show a real result. Other mixes show "Your idea".']},
 {n:7,title:'Challenge: Tell me your color recipe',stage:'Stage 6 · Communication challenge · 3 min',min:3,slots:1,
  say:'"Tell me your color recipe." Ask one: "What color do they make?" or "Do you like that color?" End: "Tell me a new color."',does:'Explains one recipe and names one new color.',goal:'One color recipe aloud and one new color. Chunks are fine.',
  br:[['Says the sentence','React for real: "Wow, you\'re a color scientist!"'],['Says chunks','Accept: "Blue, yellow… green!" Then say the sentence once.'],['Wants a new mix','Fine: treat it as their idea.'],['No answer','Point to the three parts of the card one by one.']],
  tips:['Not a quiz: the child explains aloud. The sentence appears only after they try.']},
 {n:8,title:'Look what you can do!',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"You know six new colors! You mixed colors! You told me a color recipe!" Then one last color.',does:'Names one more color and hears what they did well.',goal:'Celebrate. Record the assessment below.',
  br:[['Says it alone','"You said that by yourself!"'],['Needs help','One short model, then celebrate.']],
  tips:['Record independent, prompted or modeled below.']},
 {n:9,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment below if you didn\'t on the last slide.']},
];
const SKILLS=['Identifies at least four new colors','Answers "What color is it?"','Says or builds "Blue and yellow make green."','Makes a guess with "I think ___." (if ready)','Explains a color recipe'];
const WORD_LIST=MORE.concat(['Blue and yellow make green.','I think ___.','What color is it?']);
const GUIDE=[['No answer','Offer two colors to choose from. Mix only after they try.'],['Only one word ("green")','Accept it and recast the sentence once: "Blue and yellow make green."'],['An unexpected guess','"Nice idea!" Guessing is the goal, not science. Never "wrong".'],['Wants another mix','Fine, but show it as their idea, not a fact.'],['Says a Lesson 2 color','Accept it naturally.']];
const RECAP=[{k:'blob',col:COL.green,t:'Six new colors'},{k:'pot',col:COL.purple,t:'Mixed colors'},{k:'ask',t:'Told a recipe'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Last color',btns:MORE.map(x=>({t:x,on:S.obj===x,f:()=>set({obj:x,reveal:false})}))},
  {l:`${N} asks "What color is it?"`,q:1,f:()=>{if(!S.obj)set({obj:'orange'});sayL(c,'whatcolor');}},
  {l:'Show the words (after they say it)',f:()=>set({reveal:!S.reveal}),on:S.reveal}];

/* ---------- student screen ---------- */
function bowl(x,y,w,col,o){o=o||{};return `<div class="bowl${o.cls?' '+o.cls:''}" style="left:${x}px;top:${y}px;width:${w}px;height:${w*.7}px"><svg viewBox="0 0 200 140" aria-hidden="true">
  <ellipse cx="100" cy="40" rx="92" ry="26" fill="${col?COL[col]:'#EEF2F9'}" stroke="#1A1A1A" stroke-width="5"/>
  <path d="M8 40q4 92 92 92t92-92q-10 26-92 26t-92-26z" fill="#fff" stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round"/>
  <path d="M30 70q20 30 50 38" stroke="#DDE5F3" stroke-width="8" fill="none" stroke-linecap="round"/>
  ${col?'':'<text x="100" y="52" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="40" fill="#5b6785">?</text>'}</svg></div>`;}
// Two paints and a bowl. mixed: result shown (animated the first time).
function mixer(a,b,res,mixId,x0){
  x0=x0||0;const anim=mixId&&fresh('mix'+mixId);let h='';
  if(!mixId)h+=objHtml('blob',x0+330,250,260,{col:COL[a]})+objHtml('blob',x0+1010,250,260,{col:COL[b]});
  else{h+=objHtml('blob',x0+380,300,160,{col:COL[a]})+objHtml('blob',x0+1060,300,160,{col:COL[b]});
    if(anim)h+=objHtml('blob',x0+330,250,260,{col:COL[a],cls:'mixa',z:5})+objHtml('blob',x0+1010,250,260,{col:COL[b],cls:'mixb',z:5});}
  h+=`<div style="position:absolute;left:${x0+745}px;top:${mixId?300:330}px;font:700 90px Fredoka,system-ui,sans-serif;color:var(--navy);z-index:3">+</div>`;
  h+=bowl(x0+620,470,360,null);
  if(mixId)h+=`<div class="bowl${anim?' swirl':''}" style="left:${x0+620}px;top:470px;width:360px;height:252px;${anim?'animation-delay:1s;animation-fill-mode:both;':''}z-index:4">${bowl(0,0,360,res).replace(/^<div class="bowl" style="[^"]*"/,'<div style="position:absolute;inset:0"')}</div>`;
  return h;
}
function wheelSvg(){
  const seg=(i)=>{const a0=(i*120-90)*Math.PI/180,a1=((i+1)*120-90)*Math.PI/180,r=270;
    const p=`M280 280L${280+r*Math.cos(a0)} ${280+r*Math.sin(a0)}A${r} ${r} 0 0 1 ${280+r*Math.cos(a1)} ${280+r*Math.sin(a1)}z`;
    const m=(i*120+60-90)*Math.PI/180,cx=280+165*Math.cos(m),cy=280+165*Math.sin(m);const [A,B]=MIX[MIXK[i]];
    return `<path d="${p}" fill="${['#FFF8F1','#EEF2F9','#FDE7DF'][i]}" stroke="#1A1A1A" stroke-width="6"/>
      <g transform="rotate(${i*120+60} ${cx} ${cy})"><circle cx="${cx-46}" cy="${cy}" r="40" fill="${COL[A]}" stroke="#1A1A1A" stroke-width="5"/><text x="${cx}" y="${cy+16}" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="46" fill="#16223F">+</text><circle cx="${cx+46}" cy="${cy}" r="40" fill="${COL[B]}" stroke="#1A1A1A" stroke-width="5"/></g>`;};
  return `<svg viewBox="0 0 560 560" aria-hidden="true">${[0,1,2].map(seg).join('')}<circle cx="280" cy="280" r="40" fill="#16223F" stroke="#1A1A1A" stroke-width="5"/><circle cx="280" cy="280" r="14" fill="#EF8A68"/></svg>`;
}
let wheelAt=0;
function sent(a,b,r){return `${T(cap(a))} and ${T(b)} make ${T(r)}.`;}
const sayL=bbSay,seqL=bbSeq;
function recapStage(add,makeFig,cast,nm){
  bbRoom(add);
  add(bbFig(face(cast[0],'excited'),60,860,560));
  if(S.lit)add(bbLit(S.lit,60,160,{tx:80}));
  if(S.obj){add(swatch(S.obj,600,190,380,420,{}));add(bbSent(S.reveal?`It's ${S.obj}.`:`It's ${GAP}.`));}
  else MORE.forEach((c,i)=>add(swatch(c,440+i*180,260,160,260,{lab:true})));
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add);
  if(n===1){
    add(mixer('blue','yellow','green',S.mixed,-250));
    add(bbFig(face(cast[0],S.mixed?'excited':'happy'),1300,860,520));
    if(S.choice&&!S.mixed)S.choice.forEach((c,i)=>add(swatch(c,1010+i*150,560,130,130,{})));
    if(S.lit)add(bbLit(S.lit,S.lit==='whathappen'?640:1000,150,{r:1,tx:110,fs:34}));
    if(S.mixed)add(bbSent('Blue and yellow make green.'));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),20,860,500));
    if(S.lit)add(bbLit(S.lit,20,160,{tx:80}));
    if(S.mode==='cards')MORE.forEach((c,i)=>{const x=300+i*210;add(swatch(c,x,260,185,320,{lab:true,hl:S.hl===c,attr:`data-act="sw:${c}"`}));add(spk(x+46,610,'play:'+c));});
    else S.mix.forEach((c,i)=>add(swatch(c,300+i*210,280,185,280,{hl:S.hl===c,attr:`data-act="sw:${c}"`})));
  }else if(n===3){
    add(mixer('blue','yellow','green',S.mixed,-250));
    add(bbFig(face(cast[0],S.mixed?'excited':'happy'),1300,860,520));
    if(S.lit)add(bbLit(S.lit,1000,150,{r:1,tx:110,fs:36}));
    const ch=['Blue and yellow','make','green.'];
    if(S.chunks)add(bbSent(ch.map((t,i)=>`<span style="${i<S.chunks?'':'opacity:.2'}">${T(t)}</span>`).join(' ')));
  }else if(n===4){
    add(bbFig(face(cast[0],'happy'),20,860,520));
    if(S.lit)add(bbLit(S.lit,20,160,{tx:80}));
    OBJ4.forEach(([k,c],i)=>{const r=i<3?0:1,col=i%3;add(bbCard(k,470+col*350,175+r*285,300,255,{html:CSObj.svg(k,'',COL[c]),t:'',on:S.hl===i,dim:S.hl!=null&&S.hl!==i,act:'obj:'+i}));});
    if(S.hl!=null){const c=OBJ4[S.hl][1];add(bbSent(S.reveal?`It's ${c}.`:`It's ${GAP}.`));}
    else if(S.ask)add(bbSent('What color is it?'));
  }else if(n===5){
    add(`<div class="wheel" style="left:50px;top:170px;width:540px;height:540px"><div class="disc" id="disc">${wheelSvg()}</div><svg class="ptr" viewBox="0 0 60 70"><path d="M30 66L6 10h48z" fill="#EF8A68" stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round"/></svg></div>`);
    if(S.combo){const [a,b,r]=MIX[S.combo],late=S.spin&&!animSeen.has('cmb'+S.spin)?' style="animation:popin .5s 3s both"':'';
      add(`<div id="cmb"${late}>`+objHtml('blob',650,260,200,{col:COL[a]})+`<div style="position:absolute;left:870px;top:300px;font:700 90px Fredoka,system-ui,sans-serif;color:var(--navy);z-index:3">+</div>`+objHtml('blob',950,260,200,{col:COL[b]})
        +bowl(750,490,300,S.mixed?r:null)+`</div>`);
      if(S.choice&&!S.mixed)S.choice.forEach((c,i)=>add(swatch(c,1080+i*130,520,110,110,{})));
      if(S.think&&!S.mixed)add(bbSent(`I think ${GAP}.`));
      if(S.mixed)add(bbSent(`${cap(a)} and ${b} make ${r}.`));
    }
    add(bbFig(face(cast[0],S.mixed?'excited':'happy'),1320,860,480));
    if(S.lit)add(bbLit(S.lit,1000,150,{r:1,tx:110,fs:34}));
  }else if(n===6){
    add(`<div class="pal" style="left:40px;top:170px;flex-wrap:wrap;width:330px;gap:14px">${ALL.map(c=>`<div class="dab" style="background:${COL[c]};width:84px;height:84px" data-act="col:${c}" title="${c}"></div>`).join('')}</div>`);
    const pot=(c,x,slot)=>`<div class="obj${S.next===slot?" hl":""}" style="left:${x}px;top:250px;width:220px;height:220px" data-act="pot:${slot}">${c?CSObj.svg('pot','',COL[c]):CSObj.svg('pot','','#EEF2F9')}</div>`;
    add(pot(S.a,400,'a')+`<div style="position:absolute;left:635px;top:300px;font:700 90px Fredoka,system-ui,sans-serif;color:var(--navy);z-index:3">+</div>`+pot(S.b,710,'b'));
    const known=S.a&&S.b?mixOf(S.a,S.b):null;
    const res=S.idea?(S.idea==='real'&&known?MIX[known][2]:S.idea):null;
    add(bowl(970,290,300,res&&res!=='real'?res:null));
    if(S.idea&&S.idea!=='real')add(`<div class="idea" style="left:1010px;top:510px">Your idea!</div>`);
    add(bbFig(face(cast[0],'happy'),1330,860,480));
    if(S.lit)add(bbLit(S.lit,1000,150,{r:1,tx:110,fs:34}));
    add(bbPill(S.sent&&res?`${cap(S.a)} and ${S.b} make ${res}.`:`${S.a?T(cap(S.a)):GAP} and ${S.b?T(S.b):GAP} make ${GAP}.`,590,46,400));
    if(S.think)add(bbSent(`I think ${GAP}.`));
  }else if(n===7){
    add(`<div style="position:absolute;left:40px;top:170px;width:1000px;height:400px;background:#fff;border:6px solid var(--navy);border-radius:36px;box-shadow:0 10px 0 rgba(22,34,63,.18);z-index:2"></div>`);
    const circ=(c,x,q)=>`<div style="position:absolute;left:${x}px;top:240px;width:230px;height:230px;border-radius:50%;border:8px solid var(--navy);background:${c?COL[c]:'#EEF2F9'};z-index:3;display:grid;place-items:center;font:700 100px Fredoka,system-ui,sans-serif;color:#5b6785">${c?'':q}</div>`;
    const m=S.combo?MIX[S.combo]:null;
    add(circ(m&&m[0],90,'?')+`<div style="position:absolute;left:335px;top:280px;font:700 100px Fredoka,system-ui,sans-serif;color:var(--navy);z-index:3">+</div>`+circ(m&&m[1],420,'?')+`<div style="position:absolute;left:665px;top:280px;font:700 100px Fredoka,system-ui,sans-serif;color:var(--navy);z-index:3">=</div>`+circ(m&&S.mixed?m[2]:null,760,'?'));
    if(S.newc)add(`<div class="pal" style="left:60px;top:610px">${MORE.map(c=>`<div class="dab${S.hl===c?' on':''}" style="background:${COL[c]}" data-act="new:${c}"></div>`).join('')}</div>`);
    add(bbFig(face(cast[0],'happy'),1310,860,520));
    if(S.lit)add(bbLit(S.lit,1060,150,{r:1,tx:110,fs:34}));
    if(m&&S.sent)add(bbSent(`${cap(m[0])} and ${m[1]} make ${m[2]}.`));
  }
}
function bbQ(){return null;}
function afterRender(n){bbAfter(n);
  if(n===5){const d=stage.querySelector('#disc');if(d){const target=S.angle||0;
    if(S.spin&&fresh('spin'+S.spin)){d.style.transition='none';d.style.transform=`rotate(${wheelAt}deg)`;void d.offsetWidth;d.style.transition='';d.style.transform=`rotate(${target}deg)`;animSeen.add('cmb'+S.spin);}
    else d.style.transform=`rotate(${target}deg)`;wheelAt=target;}}
}

/* ---------- teacher panel ---------- */
function doSpin(k){
  const i=k?MIXK.indexOf(k):Math.floor(Math.random()*3);
  const base=Math.ceil(((S.angle||0)+1)/360)*360+1440;
  set({spin:uid(),angle:base-(i*120+60),combo:MIXK[i],mixed:null,choice:null,think:false,said:false});
}
function pickCol(c,slot){slot=slot||S.next;const o={idea:null,sent:false};o[slot]=c;o.next=slot==='a'?'b':'a';set(o);}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2){if(t==='play')word('w_'+k);if(t==='sw')set({hl:S.hl===k?null:k});}
  if(n===4&&t==='obj')set({hl:S.hl===+k?null:+k,reveal:false});
  if(n===6){if(t==='col')pickCol(k);if(t==='pot')set({next:k});}
  if(n===7&&t==='new')set({hl:S.hl===k?null:k});
}
function onDone(m){}
function stepsFor(n,c,N){
  const two=(a,b)=>shuffle2(a,b);
  if(n===1)return[
    {l:`${N} asks "What colors can you see?"`,q:1,f:()=>sayL(c,'whatcolorssee')},
    {l:`${N} asks "What do you think will happen if we mix them?"`,q:1,f:()=>sayL(c,'whathappen')},
    {l:'Support: two choices (green or purple)',f:()=>set({choice:S.choice?null:two('green','purple')}),on:!!S.choice},
    {l:'After THEIR guess: model "I think it\'s green."',row:['think_green'],m:'Before the mix'},
    {l:'They guessed? Mix the paint!',f:()=>{set({mixed:S.mixed?null:uid(),choice:null});if(!S.mixed)return;fire({t:'celebrate'});setExprFor(c,'surprised');},on:!!S.mixed},
    {l:`${N}: "Blue and yellow make green."`,f:()=>sayL(c,'make_by')}];
  if(n===2){if(S.mode==='cards')return[
    {l:'Play a color (lights the card)',btns:MORE.map(x=>({t:'▶ '+x,q:1,on:S.hl===x,f:()=>{set({hl:x});word('w_'+x);}}))},
    {l:`At green: ${N} "Blue and yellow make green."`,f:()=>sayL(c,'make_by'),m:'Optional'},
    {l:'Mix them up, no words: "Where is …?"',f:()=>set({mode:'mix',mix:shuffle(MORE),hl:null})}];
    return[
    {l:`${N} asks "Where is …?"`,btns:MORE.map(x=>({t:x,q:1,f:()=>{set({hl:null});sayL(c,'where_'+x);}}))},
    {l:'Light up the one they pointed at',btns:MORE.map(x=>({t:x,on:S.hl===x,f:()=>set({hl:S.hl===x?null:x})}))},
    {l:'Mix again',f:()=>set({mix:shuffle(MORE),hl:null})},
    {l:'Back to the cards with words',f:()=>set({mode:'cards',hl:null})}];}
  if(n===3)return[
    {l:'Mix the paint (blue and yellow → green)',f:()=>set({mixed:S.mixed?null:uid()}),on:!!S.mixed},
    {l:'Light up the parts as you say them',btns:[{t:'"Blue and yellow"',on:S.chunks>=1,f:()=>set({chunks:S.chunks>=1?0:1})},{t:'"make"',on:S.chunks>=2,f:()=>set({chunks:2})},{t:'"green."',on:S.chunks>=3,f:()=>set({chunks:3})}]},
    {l:`${N}: "Blue and yellow make green."`,f:()=>{set({chunks:3,mixed:S.mixed||uid()});sayL(c,'make_by');}},
    {l:`${N} asks`,row:['whatmakesgreen','whatmake']},
    {l:`${N} answers (if you swap roles)`,row:['bandy','its_green']},
    {l:'Start again',f:()=>set({mixed:null,chunks:0})}];
  if(n===4){const i=S.hl,col=i!=null?OBJ4[i][1]:null;return[
    {l:'Light up an object (answer hidden)',btns:OBJ4.map(([k,cc],j)=>({t:`${cc} ${W(k)}`,on:i===j,f:()=>set({hl:i===j?null:j,reveal:false})}))},
    {l:`${N} asks "What color is it?"`,q:1,f:()=>sayL(c,'whatcolor')},
    {l:col?`Show "It's ${col}." (after they try)`:'Show the answer (light one up first)',f:()=>{if(col)set({reveal:!S.reveal});},on:S.reveal},
    col?{l:`${N}: "It's ${col}."`,f:()=>{set({reveal:true});sayL(c,'its_'+col);}}:{l:'(the answer line appears when one is lit)',note:''},
    {l:`Swap: ${N} "Your turn. Ask me." + cue card`,q:1,f:()=>{set({ask:true});sayL(c,'yourturn');},on:S.ask}];}
  if(n===5){const m=S.combo?MIX[S.combo]:null;return[
    {l:`${N}: "Spin the wheel!"`,f:()=>sayL(c,'spin')},
    {l:'Spin (random), or choose the mix',btns:[{t:'🎡 Spin',hot:1,f:()=>doSpin()}].concat(MIXK.map(k=>({t:`${MIX[k][0]} + ${MIX[k][1]}`,on:S.combo===k,f:()=>doSpin(k)})))},
    {l:`${N} asks`,row:['whatsee','whatthink']},
    m?{l:'Support',btns:[{t:'"I think ___." card',on:S.think,f:()=>set({think:!S.think})},{t:'Two choices',on:!!S.choice,f:()=>set({choice:S.choice?null:shuffle2(m[2],MIX[MIXK[(MIXK.indexOf(S.combo)+1)%3]][2])})}]}:{l:'Support (spin first)',note:''},
    m&&!S.mixed?{l:`They said a guess ✓ show the mix (${m[2]})`,f:()=>set({mixed:uid(),choice:null,think:false,said:false}),m:'Any color counts. It\'s a guess, not a test.'}:m?{l:`Mix shown: ${m[2]}`,note:`Now wait for "${sent(m[0],m[1],m[2])}"`}:{l:'Spin first',note:'The mix opens only after a spoken guess.'},
    ...(m&&!S.mixed?[{l:`Not yet (no guess): model "I think it's ${m[2]}.", they try again`,f:()=>sayL(c,'think_'+m[2])}]:[]),
    m&&S.mixed?{l:`They said "${sent(m[0],m[1],m[2])}" ✓ star`,f:()=>{if(S.said)return;set({said:true});fire({t:'celebrate'});},on:!!S.said}:{l:'(the result sentence comes after the mix)',note:''},
    ...(m&&S.mixed?[{l:`Not yet: ${N} says it, they try again`,f:()=>sayL(c,'make_'+S.combo)}]:[]),
    {l:'Skip this one / clear',f:()=>set({combo:null,mixed:null,choice:null,think:false,said:false})}];}
  if(n===6){const known=S.a&&S.b?mixOf(S.a,S.b):null;return[
    {l:'First paint',btns:ALL.map(x=>({t:x,on:S.a===x,f:()=>pickCol(x,'a')}))},
    {l:'Second paint',btns:ALL.map(x=>({t:x,on:S.b===x,f:()=>pickCol(x,'b')}))},
    {l:known?`${N} asks "What color do they make?"`:`${N} asks "What do you think?"`,q:1,f:()=>sayL(c,known?'whatmake':'whatthink2')},
    {l:'"I think ___." card',f:()=>set({think:!S.think}),on:S.think},
    known?{l:`Known mix: show the real result (${MIX[known][2]})`,f:()=>set({idea:S.idea==='real'?null:'real'}),on:S.idea==='real'}
      :{l:'Their idea (shown as "Your idea", not a fact)',btns:ALL.map(x=>({t:x,on:S.idea===x,f:()=>set({idea:S.idea===x?null:x})}))},
    {l:'Show the full sentence (after they try)',f:()=>set({sent:!S.sent}),on:S.sent},
    {l:`${N} reacts`,row:known?['make_'+known,'wow']:['nice','wow']},
    {l:'Clear',f:()=>set({a:null,b:null,next:'a',idea:null,sent:false,think:false})}];}
  if(n===7){const m=S.combo?MIX[S.combo]:null;return[
    {l:`${N}: "Tell me your color recipe."`,q:1,f:()=>sayL(c,'recipe')},
    {l:'They chose (fills the two circles)',btns:MIXK.map(k=>({t:`${MIX[k][0]} + ${MIX[k][1]}`,on:S.combo===k,f:()=>set({combo:k,mixed:null,sent:false})}))},
    {l:m?`Show the result (${m[2]})`:'Show the result (choose first)',f:()=>{if(m)set({mixed:S.mixed?null:uid()});},on:!!S.mixed},
    {l:'Show the sentence (after they try)',f:()=>{if(m)set({sent:!S.sent,mixed:S.mixed||uid()});},on:S.sent},
    {l:`${N} asks one follow-up`,row:['whatmake','likecolor']},
    {l:`End: ${N} "Tell me a new color." (shows the six)`,q:1,f:()=>{set({newc:true});sayL(c,'newcolor');}},
    S.newc?{l:'Light up the color they named',btns:MORE.map(x=>({t:x,on:S.hl===x,f:()=>set({hl:S.hl===x?null:x})}))}:{l:'(the six colors show after step 6)',note:''}];}
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','What happens when we mix them?'],2:['listen','Listen and say the color.'],3:['listen','Blue and yellow make green!'],4:['talk',"What color is it? Say \"It's…\""],5:['play','Spin! Guess the color. Then say it.'],6:['choose','Choose two colors. What do they make?'],7:['talk','Tell me your color recipe!'],8:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
