// SEARCH: An interactive online English lesson for young children: five colors (red, yellow, blue, white, black), What color is it? It's ..., My ... is ..., with a student screen and a floating teacher panel. Color flashcards with audio, a listen-and-click color game, a choose-colors-for-my-picture challenge, a recap and a goodbye slide.
const LESSON={id:'b1u2l2',title:"Colors",num:2};
// Familiar objects with one clear color (slide 4). noun -> color
const MYOBJ=[['pencil','red'],['bag','blue'],['crayon','yellow'],['marker','black'],['paper','white']];
const DRAW={pencil:'pencil',bag:'bag',crayon:'crayon',marker:'marker',paper:'sheet'};
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},
  lookcolors:{t:'Look at all these colors!',f:'excited'},whatcolors:{t:'What colors can you see?',q:1},
  whatcolor:{t:'What color is it?',q:1},yourturn:{t:'Your turn. Ask me.',q:1},
  listen:{t:'Listen and click!'},again:{t:'Listen again.'},
  whatwant:{t:'What color do you want?',q:1},greatchoice:{t:'Great choice!',f:'happy'},likeit:{t:'I like it!',f:'happy'},why:{t:'Why?',q:1},
  lookwhat:{t:'Look what you can do!',f:'excited'},
  bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},
};
CORE.forEach(c=>{
  LINES['w_'+c]={t:c,who:'narr'};
  LINES['where_'+c]={t:`Where is ${c}?`,q:1};
  LINES['its_'+c]={t:`It's ${c}.`,r:1};
  LINES['yes_'+c]={t:`Yes, it is ${c}.`,f:'happy'};
  LINES['like_'+c]={t:`Do you like ${c}?`,q:1};
  LINES['want_'+c]={t:`I want ${c}.`,r:1};
});
MYOBJ.forEach(([o,c])=>{LINES['my_'+o]={t:`My ${o} is ${c}.`,r:1};LINES['the_'+o]={t:`The ${o} is ${c}.`,r:1};});
const LINE_ORDER=['hello','lookcolors','whatcolors','whatcolor',...CORE.map(c=>'its_'+c),'yourturn',...MYOBJ.map(m=>'my_'+m[0]),'listen','again','whatwant','greatchoice','likeit','why','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla'],2:['alex'],3:['leo'],4:['zoe'],5:['isla'],6:['alex'],7:['zoe'],8:['isla'],9:['isla','alex','leo','zoe']};
const SET5=()=>shuffle(['crayon','balloon','bag','pencil','marker','pot']).slice(0,5).map((k,i)=>[k,shuffle(CORE)[0]]);
const newRounds=()=>shuffle(CORE).map(c=>({c,ch:shuffle([c].concat(shuffle(CORE.filter(x=>x!==c)).slice(0,3)))}));
const STATE0=()=>({cap:null,lit:null,hl:null,mode:'cards',lab:true,obj:null,reveal:false,choice:null,ask:false,frameOn:false,the:false,turn:'me',set:SET5(),
  rounds:newRounds(),round:0,got:null,miss:[],res:{},spoken:{},showWord:false,sel:null,color:null,fills:{},mix:CORE.slice()});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'A colorful art room',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:1,
  say:'"Look at all these colors!" "What colors can you see?" If they don\'t know one, point and model it.',does:'Points and names any color they know. One word is fine.',goal:'Names or tries to name at least one color.',
  br:[['Names a color','"Yes, red! The house is red." Light it up.'],['Names a color from Lesson 4 (green…)','"Yes!" Accept it naturally. Today\'s five come next.'],['No answer','Light up the sun and model: "Yellow." Invite a repeat.'],['Points only','Say the color as they point. Invite them to say it.']],
  tips:['No color labels on this slide.','You or the child can click part of the picture to light it up.']},
 {n:2,title:'Five core colors',stage:'Stage 2 · Vocabulary · 3 min',min:3,slots:1,
  say:'Play each word, say it once: "Red." "Can you say it?" Then mix them up: "Where is blue?"',does:'Listens, repeats, then points to the color you name.',goal:'Says or finds all five colors.',
  br:[['Says it','"Yes! Red." Next one.'],['Points to the wrong one','"That\'s yellow. Where is blue?" Light up both.'],['No answer','Play it again and say it together.'],['Says a Lesson 4 color','"Yes, that\'s green! Today: red, yellow, blue, white, black."']],
  tips:['Only these five today. Green, purple and the rest are in Lesson 4.','"Mix them up" hides the words for the pointing check.']},
 {n:3,title:'What color is it?',stage:'Stage 3 · Language modeling · 4 min',min:4,slots:1,
  say:'Model red: "What color is it? It\'s red." Then yellow, blue, white, black: ask first, show the answer after. Swap once: "Your turn. Ask me."',does:'Answers "It\'s ___." Then asks "What color is it?" once.',goal:'Answers at least three: "It\'s ___."',
  br:[['Says "It\'s blue."','"Yes, it\'s blue!" Show the words.'],['Says only "blue"','"It\'s blue. Yes!" Invite the full phrase once.'],['No answer','Two color choices. Don\'t play the answer first.'],['Says the wrong color','"Hmm, look again. Is it red or black?"']],
  tips:['The question stays on screen. The answer shows only when you press it.']},
 {n:4,title:'My ___ is ___',stage:'Stage 4 · Guided practice · 3 min',min:3,slots:1,
  say:'Model: "My pencil is red." Then light up another: "Tell me about it." Ask about real things nearby too.',does:'Describes two things: "My bag is blue."',goal:'At least two descriptions with "My ___ is ___."',
  br:[['Says "My bag is blue."','"Yes! Your bag is blue." Next one.'],['Says "The bag is blue."','Perfect, accept it.'],['Says only "blue"','"Yes, my bag is blue." Invite the full sentence once.'],['Shows a real object','"Your pencil is yellow! Cool." Use it.']],
  tips:['The child doesn\'t need to own it. "The pencil is red." is fine too.']},
 {n:5,title:'Color question practice',stage:'Stage 4 · Guided practice · 3 min',min:3,slots:1,
  say:'Ask about one: "What color is it?" React: "Yes, it is blue." Then: "Your turn. Ask me." Change the object each turn.',does:'Answers, asks "What color is it?", describes one thing: "My ___ is ___."',goal:'Two question-and-answer turns and one description.',
  br:[['Answers','"Yes, it is blue!" Optional: "Do you like blue?"'],['Asks you','Answer: "It\'s yellow." Let them pick the next one.'],['Doesn\'t ask','Whisper "What color…?" and wait.'],['Talks about something else','Follow it, then back to the objects.']],
  tips:['Only the current prompt is on screen, not a script.','"Do you like blue?" only if they are comfortable.']},
 {n:6,title:'Game: Listen and Click',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'Play the color. "Listen and click!" After the click: "What color is it?" The round ends only when the child says "It\'s ___." Then the star and the next round.',does:'Listens, clicks the color, then says "It\'s ___."',goal:'Finds four of five by ear, and says the color after every click.',
  rules:'Rule: click it, then say it. Saying it wins the star.',
  br:[['Clicks right and says it','Tap Independent, Prompted or After a model: star, then next round.'],['Clicks right, says nothing','"What color is it?" Wait. Then model.'],['Clicks wrong','It wobbles. Play it once more and let them try again.'],['Can\'t click','They point or say it; you click on the panel.']],
  tips:['No timer, no speed. Five rounds if there is time.','The word isn\'t shown until you choose to.']},
 {n:7,title:'Challenge: Choose colors for my picture',stage:'Stage 6 · Communication challenge · 3 min',min:3,slots:1,
  say:'"What color do you want?" for two or three parts. Prompt: "The sun is ___." or "I want ___." Optional: "Why?"',does:'Chooses colors and says two sentences: "The sun is yellow." "I want a blue house."',goal:'At least two spoken color choices or descriptions.',
  br:[['Says a sentence','Color it. React: "A blue house! I like it!"'],['Says only a color','"Blue? The house is blue." Color it.'],['Picks an unusual color','Accept it happily. Never "wrong" here.'],['No answer','"Red or yellow?" Then let them choose.']],
  tips:['Not a coloring test: any color is a good choice, no score.','The child can click a part and a color, or tell you.']},
 {n:8,title:'Look what you can do!',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"You know five colors! You asked \'What color is it?\' You told me about your things!" Then one last color.',does:'Names one more color and hears what they did well.',goal:'Celebrate. Record the assessment below.',
  br:[['Says it alone','"You said that by yourself!"'],['Needs help','One short model, then celebrate.']],
  tips:['Record independent, prompted or modeled below.']},
 {n:9,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment below if you didn\'t on the last slide.']},
];
const SKILLS=['Identifies the five colors by ear and sight','Answers "What color is it?" with "It\'s ___."','Asks "What color is it?"','Describes two objects ("My ___ is ___.")','Says the color after each click in the game'];
const WORD_LIST=CORE.concat(['What color is it?',"It's ___.",'My ___ is ___.']);
const GUIDE=[['No answer','Two color choices, or the first sound. Don\'t play the answer before they try.'],['Only one word ("blue")','Accept it and recast: "It\'s blue." Invite the full phrase once.'],['An unexpected color or idea','React to the meaning. Any color is fine in the picture challenge.'],['Says a Lesson 4 color','Accept it naturally. Keep today\'s focus on the five.'],['Only clicks, no words','Ask "What color is it?" before moving on.']];
const RECAP=[{k:'blob',col:COL.red,t:'Named colors'},{k:'ask',t:'Asked "What color is it?"'},{k:'pencil',col:COL.blue,t:'Told me about things'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Last color',btns:CORE.map(x=>({t:x,on:S.obj===x,f:()=>set({obj:x,reveal:false})}))},
  {l:`${N} asks "What color is it?"`,q:1,f:()=>{if(!S.obj)set({obj:'blue'});sayL(c,'whatcolor');}},
  {l:'Show the words (after they say it)',f:()=>set({reveal:!S.reveal}),on:S.reveal}];

/* ---------- student screen ---------- */
const UNP='#FFFFFF';
// A simple picture: sun, house (roof, walls, door), tree. fills: area -> color name. Areas are clickable when act is set.
function picSvg(fills,hl,act,areas){
  const f=a=>fills[a]?COL[fills[a]]:'url(#unp)';
  const A2=(a,shape)=>`<g class="area${hl===a?' hl':''}"${act&&areas.includes(a)?` data-act="area:${a}"`:''}>${shape.replace('FILL',f(a))}</g>`;
  const s='stroke="#1A1A1A" stroke-width="6" stroke-linejoin="round"';
  return `<svg viewBox="0 0 700 480" aria-hidden="true"><defs><pattern id="unp" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#fff"/><circle cx="11" cy="11" r="2.5" fill="#DDE5F3"/></pattern></defs>
    <rect x="4" y="4" width="692" height="472" rx="14" fill="#fff" stroke="#1A1A1A" stroke-width="8"/>
    ${A2('sky','<path d="M8 8h684v300H8z" fill="FILL"/>')}
    ${A2('sun',`<circle cx="120" cy="100" r="58" fill="FILL" ${s}/>`)}
    ${A2('cloud',`<path d="M410 110a34 34 0 0 1 60-20a40 40 0 0 1 74 14a28 28 0 0 1 4 56h-130a26 26 0 0 1-8-50z" fill="FILL" ${s}/>`)}
    ${A2('crown',`<circle cx="560" cy="250" r="78" fill="FILL" ${s}/>`)}
    <rect x="540" y="318" width="40" height="120" fill="#C98B4E" ${s}/>
    ${A2('walls',`<rect x="190" y="250" width="250" height="190" fill="FILL" ${s}/>`)}
    ${A2('roof',`<path d="M160 256l155-120 155 120z" fill="FILL" ${s}/>`)}
    ${A2('door',`<rect x="285" y="330" width="62" height="110" rx="6" fill="FILL" ${s}/>`)}
    <path d="M8 440h684" stroke="#1A1A1A" stroke-width="6"/></svg>`;
}
const PIC1={sky:'blue',sun:'yellow',cloud:'white',crown:null,walls:'red',roof:'black',door:'yellow'};
const AREA_WORD={sky:'sky',sun:'sun',cloud:'cloud',walls:'house',roof:'roof',door:'door',crown:'tree'};
const PIC7=['sun','roof','walls','crown'];
const sayL=bbSay,seqL=bbSeq;
function recapStage(add,makeFig,cast,nm){
  bbRoom(add);
  add(bbFig(face(cast[0],'excited'),60,860,560));
  if(S.lit)add(bbLit(S.lit,60,160,{tx:80}));
  if(S.obj)add(bbCard('balloon',560,170,460,470,{html:CSObj.svg('balloon','',COL[S.obj]),t:S.reveal?S.obj:'',fs:54}));
  else CORE.forEach((c,i)=>add(swatch(c,470+i*210,240,180,260,{lab:true})));
  if(S.obj)add(bbSent(S.reveal?`It's ${S.obj}.`:`It's ${GAP}.`));
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add);
  if(n===1){
    add(`<div style="position:absolute;left:60px;top:160px;width:820px;height:562px;z-index:3">${picSvg(Object.assign({},PIC1,{crown:'white'}),S.hl,1,['sky','sun','cloud','walls','roof','door'])}</div>`);
    add(bbFig(face(cast[0],'excited'),1240,860,600));
    if(S.lit)add(bbLit(S.lit,920,160,{r:1,tx:140}));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),30,860,500));
    if(S.lit)add(bbLit(S.lit,30,160,{tx:90}));
    if(S.mode==='cards')CORE.forEach((c,i)=>{const x=430+i*225;add(swatch(c,x,270,195,330,{lab:true,hl:S.hl===c,attr:`data-act="sw:${c}"`}));add(spk(x+52,620,'play:'+c));});
    else S.mix.forEach((c,i)=>add(swatch(c,430+i*225,290,195,280,{hl:S.hl===c,attr:`data-act="sw:${c}"`})));
  }else if(n===3){
    add(bbFig(face(cast[0],'happy'),30,860,540));
    if(S.lit)add(bbLit(S.lit,30,160,{tx:90}));
    if(S.obj){
      add(bbCard('balloon',580,170,440,470,{html:CSObj.svg('balloon','',COL[S.obj]),t:S.reveal?S.obj:'',fs:54}));
      if(S.choice&&!S.reveal)S.choice.forEach((c,i)=>add(swatch(c,1150,190+i*230,180,190,{})));
      add(bbSent(S.reveal?`It's ${S.obj}.`:(S.ask&&S.lit!=='yourturn'?'What color is it?':`It's ${GAP}.`)));
    }else if(S.ask)add(bbSent('What color is it?'));
  }else if(n===4){
    add(bbFig(face(cast[0],'happy'),20,860,520));
    if(S.lit)add(bbLit(S.lit,20,160,{tx:80}));
    const o=S.hl,oc=o?MYOBJ.find(m=>m[0]===o)[1]:null;
    MYOBJ.forEach(([k,c],i)=>add(bbCard(DRAW[k],320+i*250,270,220,260,{html:CSObj.svg(DRAW[k],'',COL[c]),t:'',on:o===k,dim:!!o&&o!==k,act:'obj:'+k})));
    const w=S.the?'The':'My';
    add(bbSent(S.frameOn&&o?`${w} ${o} is ${oc}.`:`${w} ${GAP} is ${GAP}.`));
  }else if(n===5){
    add(bbFig(face(cast[0],'happy'),30,860,540));
    if(S.lit)add(bbLit(S.lit,30,160,{tx:80}));
    add(bbTurn(1150,150));
    S.set.forEach(([k,c],i)=>{const r=i<3?0:1,col=r?i-3:i;add(bbCard(k,(r?660:490)+col*350,230+r*250,310,225,{html:CSObj.svg(k,'',COL[c]),t:'',on:S.hl===i,act:'obj:'+i}));});
    if(S.frameOn)add(bbSent(`My ${GAP} is ${GAP}.`));
  }else if(n===6){
    const R=S.rounds[S.round];
    add(bbFig(face(cast[0],S.got?'excited':'happy'),30,860,500));
    if(S.lit)add(bbLit(S.lit,30,160,{tx:90}));
    add(spk(1450,150,'replay'));
    R.ch.forEach((c,i)=>add(swatch(c,420+i*265,250,230,320,{ok:S.got===c,dim:!!S.got&&S.got!==c,lab:S.got===c&&S.showWord,attr:S.got?'':`data-act="pick:${c}" id="sw_${c}"`})));
    add(bbStars(Object.keys(S.spoken).length,5,640,600));
    if(S.got)add(bbSent(`It's ${GAP}.`));
  }else if(n===7){
    add(`<div style="position:absolute;left:40px;top:160px;width:820px;height:562px;z-index:3">${picSvg(S.fills,S.sel,1,PIC7)}</div>`);
    add(`<div class="pal" style="left:900px;top:190px;flex-direction:column;gap:12px">${CORE.map(c=>`<div class="dab${S.color===c?' on':''}" style="background:${COL[c]}" data-act="col:${c}" title="${c}"></div>`).join('')}</div>`);
    add(bbFig(face(cast[0],'happy'),1290,860,600));
    if(S.lit)add(bbLit(S.lit,1060,160,{r:1,tx:110,fs:36}));
    add(bbSent(S.sel?`The ${AREA_WORD[S.sel]} is ${GAP}.`:`I want ${GAP}.`));
  }
}
function bbQ(){return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function pick(c){
  if(S.got)return;const R=S.rounds[S.round];
  if(c===R.c){const res=Object.assign({},S.res);if(!res[S.round])res[S.round]=S.miss.length?'retry':'first';set({got:c,res});}
  else{set({miss:S.miss.concat([c])});fire({t:'shake',sel:'#sw_'+c});}
}
function fill(area,c){if(!area||!c)return;const f=Object.assign({},S.fills);f[area]=c;set({fills:f,sel:area,color:c});}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='area')set({hl:S.hl===k?null:k});
  if(n===2){if(t==='play')word('w_'+k);if(t==='sw')set({hl:S.hl===k?null:k});}
  if(n===4&&t==='obj')set({hl:S.hl===k?null:k,frameOn:false});
  if(n===5&&t==='obj')set({hl:S.hl===+k?null:+k});
  if(n===6){if(t==='pick')pick(k);if(t==='replay')word('w_'+S.rounds[S.round].c);}
  if(n===7){if(t==='area'){if(S.color&&S.sel!==k)fill(k,S.color);else set({sel:S.sel===k?null:k});}if(t==='col'){if(S.sel)fill(S.sel,k);else set({color:k});}}
}
function onDone(m){}
function stepsFor(n,c,N){
  const cb=(isOn,f)=>CORE.map(x=>({t:x,on:isOn(x),f:()=>f(x)}));
  if(n===1)return[
    {l:`${N}: "Look at all these colors!"`,f:()=>sayL(c,'lookcolors')},
    {l:`${N} asks "What colors can you see?"`,q:1,f:()=>sayL(c,'whatcolors')},
    {l:'Light up the part they point at',btns:['walls','sun','sky','roof','cloud','door'].map(a=>({t:`${AREA_WORD[a]} (${PIC1[a]})`,on:S.hl===a,f:()=>set({hl:S.hl===a?null:a})}))},
    {l:'Model one color word (if they don\'t know it)',row:CORE.map(x=>'w_'+x),c:'narr'}];
  if(n===2){if(S.mode==='cards')return[
    {l:'Play a color (highlights the card)',btns:CORE.map(x=>({t:'▶ '+x,q:1,on:S.hl===x,f:()=>{set({hl:x});word('w_'+x);}}))},
    {l:'Mix them up, no words: "Where is …?"',f:()=>set({mode:'mix',mix:shuffle(CORE),hl:null})}];
    return[
    {l:`${N} asks "Where is …?"`,btns:CORE.map(x=>({t:x,q:1,f:()=>{set({hl:null});sayL(c,'where_'+x);}}))},
    {l:'Light up the one they pointed at',btns:cb(x=>S.hl===x,x=>set({hl:S.hl===x?null:x}))},
    {l:'Mix again',f:()=>set({mix:shuffle(CORE),hl:null})},
    {l:'Back to the cards with words',f:()=>set({mode:'cards',hl:null})}];}
  if(n===3){const o=S.obj;return[
    {l:`Model red: ${N} "What color is it? It's red."`,f:()=>{set({obj:'red',reveal:true,choice:null});seqL(c,['whatcolor','its_red']);}},
    {l:'Next color (answer stays hidden)',btns:cb(x=>o===x,x=>set({obj:x,reveal:false,choice:null}))},
    {l:`${N} asks "What color is it?"`,q:1,f:()=>{if(!o)set({obj:'yellow'});sayL(c,'whatcolor');}},
    {l:'Support: two color choices',f:()=>set({choice:S.choice?null:shuffle2(o||'yellow',(o||'yellow')==='black'?'white':'black')}),on:!!S.choice},
    {l:o?`Show "It's ${o}." (after they try)`:'Show the answer (choose a color first)',f:()=>{if(o)set({reveal:!S.reveal,choice:null});},on:S.reveal},
    o?{l:`${N}: "It's ${o}."`,f:()=>{set({reveal:true,choice:null});sayL(c,'its_'+o);}}:{l:'(the model line appears when a color is chosen)',note:''},
    {l:`Swap: ${N} "Your turn. Ask me." + cue card`,q:1,f:()=>{set({ask:true});sayL(c,'yourturn');},on:S.ask}];}
  if(n===4){const o=S.hl;return[
    {l:`Model: ${N} "My pencil is red."`,f:()=>{set({hl:'pencil',frameOn:true});sayL(c,'my_pencil');}},
    {l:'Light up the next one ("Tell me about it.")',btns:MYOBJ.map(([k,cc])=>({t:`${cc} ${k}`,on:o===k,f:()=>set({hl:o===k?null:k,frameOn:false})}))},
    {l:o?`Show "${S.the?'The':'My'} ${o} is …" (after they try)`:'Show the words (light one up first)',f:()=>{if(o)set({frameOn:!S.frameOn});},on:S.frameOn},
    {l:'Frame: "My" or "The"',btns:[{t:'My ___ is ___.',on:!S.the,f:()=>set({the:false})},{t:'The ___ is ___.',on:S.the,f:()=>set({the:true})}]},
    o?{l:`${N} models`,row:['my_'+o,'the_'+o]}:{l:'(model lines appear when one is lit)',note:''}];}
  if(n===5){const i=S.hl,cur=i!=null&&S.set[i]?S.set[i][1]:null;return[
    {l:'Whose turn?',btns:[{t:"Teacher's turn",on:S.turn==='me',f:()=>set({turn:'me'})},{t:'Your turn',on:S.turn==='you',f:()=>set({turn:'you'})}]},
    {l:'Light up the object',btns:S.set.map(([k,cc],j)=>({t:`${cc} ${W(k)}`,on:i===j,f:()=>set({hl:i===j?null:j})}))},
    {l:`${N} asks "What color is it?"`,q:1,f:()=>{set({turn:'me'});sayL(c,'whatcolor');}},
    cur?{l:`${N} reacts or answers (${cur})`,row:['yes_'+cur,'its_'+cur,'like_'+cur]}:{l:'(reactions appear when one is lit)',note:''},
    {l:`${N}: "Your turn. Ask me."`,q:1,f:()=>{set({turn:'you'});sayL(c,'yourturn');}},
    {l:'Show "My ___ is ___." (for one description)',f:()=>set({frameOn:!S.frameOn}),on:S.frameOn},
    {l:'New objects',f:()=>set({set:SET5(),hl:null})}];}
  if(n===6){const R=S.rounds[S.round];return[
    {l:`Round ${S.round+1} of 5: ▶ Play the color (${R.c})`,q:1,f:()=>word('w_'+R.c),m:'Replay any time'},
    {l:`${N}: "Listen and click!"`,f:()=>sayL(c,'listen'),m:'First round only'},
    S.got?{l:`Found ${R.c}${S.miss.length?' (second try)':''}! They said "It's ${R.c}." ✓ star`,btns:[{t:'Independent',hot:1,on:S.spoken[S.round]==='i',f:()=>rec('i')},{t:'Prompted',on:S.spoken[S.round]==='p',f:()=>rec('p')},{t:'After a model',on:S.spoken[S.round]==='m',f:()=>rec('m')}]}
      :{l:'They point but can\'t click? Click for them',btns:R.ch.map(x=>({t:x,f:()=>pick(x)}))},
    S.got?{l:`${N} asks "What color is it?"`,q:1,f:()=>sayL(c,'whatcolor')}:{l:`Wrong click? ${N}: "Listen again." + replay`,f:()=>{seqLinesThen(c,'again',()=>word('w_'+R.c));}},
    S.got?{l:`Show the word "${R.c}" (after they say it)`,f:()=>set({showWord:!S.showWord}),on:S.showWord}:{l:'Score so far (panel only)',note:`Found first try: ${Object.values(S.res).filter(v=>v==='first').length} · Spoken after the click: ${Object.keys(S.spoken).length}`},
    ...(S.got&&!S.spoken[S.round]?[{l:`Not yet: ${N} models "It's ${R.c}.", they try again`,f:()=>sayL(c,'its_'+R.c)}]:[]),
    !S.spoken[S.round]?{l:'Next round opens after they say it',note:S.got?'Waiting for "It\'s '+R.c+'."':'Waiting for a click.'}:
    {l:S.round<4?`Next round →`:'Last round. New game?',f:()=>{if(S.round<4)set({round:S.round+1,got:null,miss:[],showWord:false});else set({rounds:newRounds(),round:0,got:null,miss:[],res:{},spoken:{},showWord:false});}}];}
  if(n===7){return[
    {l:`${N} asks "What color do you want?"`,q:1,f:()=>sayL(c,'whatwant')},
    {l:'Part of the picture',btns:PIC7.map(a=>({t:AREA_WORD[a],on:S.sel===a,f:()=>set({sel:S.sel===a?null:a})}))},
    {l:S.sel?`Color the ${AREA_WORD[S.sel]}`:'Color (choose a part first)',btns:CORE.map(x=>({t:x,on:!!S.sel&&S.fills[S.sel]===x,f:()=>{if(S.sel)fill(S.sel,x);else set({color:x});}}))},
    {l:`${N} reacts`,row:['greatchoice','likeit','why']},
    {l:'Start a new picture',f:()=>set({fills:{},sel:null,color:null})}];}
  return[];
}
function rec(k){if(S.spoken[S.round])return;const t=tally[S.slide]||(tally[S.slide]={i:0,p:0,m:0});t[k]++;tallyLog.push({s:S.slide,k});saveT();const sp=Object.assign({},S.spoken);sp[S.round]=k;set({spoken:sp,showWord:true});fire({t:'celebrate'});}
async function seqLinesThen(c,k,then){sayL(c,k);await waitDone(c,k);await wait(200);then();}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Look! What colors can you see?'],2:['listen','Listen and say the color.'],3:['talk',"What color is it? Say \"It's…\""],4:['talk','Tell me! "My pencil is red."'],5:['talk',"Ask \"What color is it?\" Then answer!"],6:['play','Listen and click! Then say the color.'],7:['choose','Color my picture! What color do you want?'],8:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
