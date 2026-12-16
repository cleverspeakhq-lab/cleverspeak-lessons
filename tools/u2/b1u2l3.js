// SEARCH: An interactive online English lesson for young children: an original animated story about sharing blue paint, with This is my paint. Let's share. OK. Look! Cool!, narration with highlighted words, three-picture story sequencing, a make-something-together challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u2l3',title:"The Blue Paint",num:3};
const REVIEW=[['paint','paint'],['blue','pot'],['red','pot'],['black','pot'],['paper','paper']];
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},
  mypaint:{t:'This is my paint.',r:1},mypainttoo:{t:'This is my paint, too!',r:1},hey:{t:'Hey!',f:'surprised'},
  letsshare:{t:"Let's share.",r:1,f:'happy'},ok:{t:'OK.',say:'Okay.',r:1,f:'happy'},look:{t:'Look!',r:1,f:'excited'},cool:{t:'Cool!',r:1,f:'excited'},
  canuse:{t:'Can I use it?',q:1},yourturn:{t:'Your turn!',q:1},
  makepic:{t:"Let's make a picture together.",f:'happy'},whatcolor:{t:'What color do you want?',q:1},
  lookwhat:{t:'Look what you can do!',f:'excited'},
  bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},
  // narrator (story and questions in American English)
  n_doing:{t:'What are they doing?',q:1,who:'narr'},n_making:{t:'They are making pictures. They both want to use the paint.',who:'narr'},n_canshare:{t:'Can they share?',q:1,who:'narr'},
  n_paints:{t:'These are the paints. They can share.',who:'narr'},
  n_whathave:{t:'What does he have?',q:1,who:'narr'},n_whatsay:{t:'What can you say?',q:1,who:'narr'},n_whichlike:{t:'Which picture do you like?',q:1,who:'narr'},
  s1:{t:'Alex and Isla are painting.',who:'narr'},s2:{t:'They both want the blue paint.',who:'narr'},s3:{t:'They share the blue paint.',who:'narr'},s4:{t:'They finish their pictures.',who:'narr'},
  n_first:{t:'What happened first?',q:1,who:'narr'},n_next:{t:'What did they do next?',q:1,who:'narr'},n_firstpp:{t:'First, paint or pictures?',q:1,who:'narr'},
};
REVIEW.forEach(([w])=>{LINES['w_'+w]={t:w,who:'narr'};});
['blue','red','black'].forEach(c=>{LINES['find_'+c]={t:`Find ${c}.`,q:1,who:'narr'};});
const LINE_ORDER=['hello','mypaint','mypainttoo','hey','letsshare','ok','look','cool','canuse','yourturn','makepic','whatcolor','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=5;
const CAST={0:['isla','alex','leo','zoe'],1:['alex','isla'],2:['isla'],3:['alex','isla'],4:['alex','isla'],5:['alex','isla'],6:['isla'],7:['isla'],8:['isla'],9:['isla','alex','leo','zoe']};
// Story panels: narration line + the lines spoken in that panel (character, line).
const PANELS=[
  {n:'s1',lines:[]},
  {n:'s2',lines:[['alex','mypaint'],['isla','mypainttoo'],['isla','hey']]},
  {n:'s3',lines:[['alex','letsshare'],['isla','ok']]},
  {n:'s4',lines:[]},
  {n:null,lines:[['isla','look'],['alex','cool']]},
];
const SEQ=['have','share','pics'],SEQ_T={have:'Alex has the paint',share:'They share',pics:'Their pictures'};
const STATE0=()=>({hl:null,pot:'alex',cue:null,panel:0,seen:[],order:shuffle(SEQ),place:[null,null,null],check:false,turn:'me',sel:null,color:null,fills:{},chip:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read each speech bubble aloud (it shows in yellow on this panel). To use computer voices, switch Character voices to On at the bottom.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Two artists, one table',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:2,
  say:'"What are they doing?" Accept "painting" or a gesture. "They are making pictures. They both want to use the paint." "Can they share?"',does:'Answers with a word, a phrase or a gesture.',goal:'Understands that two friends are using the same paint.',
  br:[['Says "painting"','"Yes! They are painting." Light up the paint.'],['Gestures','Say it for them: "Painting!" Move on.'],['No answer','Point to the brush and model: "Painting."'],['Says something else','React to it, then point to the paint.']],
  tips:['No need to explain sharing yet. The story does that.']},
 {n:2,title:'Useful words in the story',stage:'Stage 2 · Vocabulary · 3 min',min:3,slots:1,
  say:'Point: "paint." "Find blue." "Find red." "Find black." Then: "These are the paints. They can share."',does:'Points to paint and finds the colors. Says "paint" and a color.',goal:'Recognizes paint and at least one color before the story.',
  br:[['Finds it','"Yes, blue!" Next one, keep it quick.'],['Finds the wrong one','"That\'s red. Where is blue?"'],['No answer','Play the word and point together.']],
  tips:['A quick reminder, not a new word list. Don\'t reteach all six art supplies.']},
 {n:3,title:'This is my paint',stage:'Stage 3 · Language modeling · 4 min',min:4,slots:0,
  say:'Alex: "This is my paint." Pause. "What does he have?" Then Isla: "This is my paint, too!" "Hey!" Show with your hands: both want it.',does:'Answers your question. Says "This is my paint." if invited.',goal:'Understands, and with support says, "This is my paint."',
  br:[['Says "paint"','"Yes! He has paint. This is my paint."'],['Says "This is my paint."','Great! Hold up something of yours and say it too.'],['No answer','Point to the paint: "Paint!" Then move on.']],
  tips:['One bubble at a time. Each line plays only when you press it.','"Hey!" is just for the story. Don\'t teach it.']},
 {n:4,title:"Let's share. OK.",stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:'Alex: "Let\'s share." Wait. Isla: "OK." Then you, with a real object: "Let\'s share." (child: "OK.") Swap: the child says "Let\'s share."',does:'Says "OK." Then tries "Let\'s share."',goal:'Says "OK." as an answer and tries "Let\'s share." in the swap.',
  br:[['Says "OK."','Share the object for real. "Thank you!"'],['Nods only','"OK!" (thumbs up). Invite them to say it.'],['Says "Let\'s share."','"OK!" Hand it over. Celebrate.'],['Says "No!"','Smile, it\'s honest: "No? OK, my turn later." Try again with a fun object.']],
  tips:['Press each line separately. The child needs time before the answer appears.','Use any safe object near you: a pen, a toy, a book.']},
 {n:5,title:'Story: The Blue Paint',stage:'Stage 5 · Game: animated storybook · 4 min',min:4,slots:0,
  say:'Play each picture. Pause before the last one: "What can you say?" Model "Look!" and "Cool!" Then: "Which picture do you like?"',does:'Listens, answers at the pauses, says "Look!" or "Cool!"',goal:'Uses at least one reaction phrase in the right moment.',
  br:[['Says "Look!" or "Cool!"','React with real joy: "Cool! I like it too!"'],['Says "I like…" or a color','"Yes, the blue one! Cool!" Accept it.'],['No answer','Model "Cool!" with a thumbs up. Invite it once.']],
  tips:['Narration plays only when you press it. The words light up as they are spoken.','One picture at a time. Before the last picture, stop and ask.']},
 {n:6,title:'Story check: what happened?',stage:'Stage 5 · Game: story sequencing · 5 min',min:5,slots:1,
  say:'"What happened first?" Help them put the pictures in order. After each one: "What did they say?" If needed: "First, paint or pictures?"',does:'Puts the three pictures in order and says a phrase for two of them.',goal:'Puts the story in order and tells two moments aloud.',
  br:[['Says a story line','"Yes! \'Let\'s share.\'" Next picture.'],['Orders but says nothing','Point to one: "What did Alex say?" Model if needed.'],['Wrong order','"Hmm, first Alex has the paint." Check together, no "wrong".'],['One word ("paint")','"Yes! This is my paint." Move on.']],
  tips:['Keep it simple: three pictures, a short phrase for each.','The child can drag the pictures, or tell you and you place them.','Full sentences are not needed.']},
 {n:7,title:'Challenge: Make something together',stage:'Stage 6 · Communication challenge · 3 min',min:3,slots:1,
  say:'"Let\'s make a picture together." Take turns: "Let\'s share." (wait for "OK.") They show their part: "Look!" You: "Cool!" "What color do you want?"',does:'Takes two turns, answers "OK.", makes or accepts a request, says "Look!" or "Cool!"',goal:'A short shared exchange with at least two of: Let\'s share, OK, Look!, Cool!',
  br:[['Uses a phrase','React for real and take your turn.'],['Says "Can I use it?"','Wonderful! "Yes, here you are!" (optional extra, not assessed)'],['Just clicks','"Look! What color is it?" Ask for words before your turn.'],['No answer','Light up the "OK." card as a cue.']],
  tips:['Don\'t skip this one: it is the most important part of the lesson.','No script and no score. Follow the child.','The cards at the bottom are small reminders. Light one up only if needed.']},
 {n:8,title:'Look what you can do!',stage:'Quick wrap-up · not timed (the 25 minutes end with the challenge)',min:0,slots:1,
  say:'"You shared! You said OK! You said Look! and Cool!" One last time: "Let\'s share." (child: "OK.")',does:'Answers "OK." and hears what they did well.',goal:'Celebrate. Record the assessment below.',
  br:[['Says it alone','"You said that by yourself!"'],['Needs help','One short model, then celebrate.']],
  tips:['"Can I use it?" is an extra. Don\'t assess it.']},
 {n:9,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment below if you didn\'t on the last slide.']},
];
const SKILLS=['Understands the sharing situation','Answers "Let\'s share." with "OK."','Tries "Let\'s share."','Says "Look!" or "Cool!" as a reaction','Tells two moments of the story'];
const WORD_LIST=['This is my paint.',"Let's share.",'OK.','Look!','Cool!','(extra) Can I use it?'];
const GUIDE=[['No answer','Model the phrase once with a gesture (thumbs up for "OK.", pointing for "Look!"). Then invite.'],['Only one word','Accept it and expand: "Paint! This is my paint."'],['An unexpected answer','React to the meaning. "No!" to sharing is honest: smile and try again later.'],['Says "Hey!"','Fine, but don\'t teach or assess it.'],['Says "Can I use it?"','Great extra! Answer it. Don\'t assess it.']];
const RECAP=[{k:'pot',col:COL.blue,t:'Shared the paint'},{k:'check',t:'Said "OK."'},{k:'ask',t:'Said "Look!" "Cool!"'}];
const RECAP_STEPS=(c,N)=>[{l:`${N}: "Let's share."`,q:1,f:()=>sayLine(c,'letsshare')},{l:`${N} reacts`,row:['ok','cool']}];

/* ---------- student screen ---------- */
const PIC_I={sky:'blue',sun:'yellow',cloud:'white',crown:'white',walls:'red',roof:'black',door:'yellow'};
function picture(x,y,w,fills){return `<div class="easel" style="left:${x}px;top:${y}px;width:${w}px;height:${w*480/700}px">${picSvg(fills)}</div>`;}
const ALEX_PIC={sky:'blue',sun:'yellow',cloud:'blue',crown:'blue',walls:'blue',roof:'black',door:'white'};
function picSvg(fills){
  const f=a=>fills[a]?COL[fills[a]]:'url(#unp)';const s='stroke="#1A1A1A" stroke-width="6" stroke-linejoin="round"';
  return `<svg viewBox="0 0 700 480" aria-hidden="true"><defs><pattern id="unp" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#fff"/><circle cx="11" cy="11" r="2.5" fill="#DDE5F3"/></pattern></defs>
    <rect x="4" y="4" width="692" height="472" rx="14" fill="#fff" stroke="#1A1A1A" stroke-width="8"/>
    <g data-act="area:sky"><path d="M8 8h684v300H8z" fill="${f('sky')}"/></g>
    <g data-act="area:sun"><circle cx="120" cy="100" r="58" fill="${f('sun')}" ${s}/></g>
    <g data-act="area:cloud"><path d="M410 110a34 34 0 0 1 60-20a40 40 0 0 1 74 14a28 28 0 0 1 4 56h-130a26 26 0 0 1-8-50z" fill="${f('cloud')}" ${s}/></g>
    <g data-act="area:crown"><circle cx="560" cy="250" r="78" fill="${f('crown')}" ${s}/></g>
    <rect x="540" y="318" width="40" height="120" fill="#C98B4E" ${s}/>
    <g data-act="area:walls"><rect x="190" y="250" width="250" height="190" fill="${f('walls')}" ${s}/></g>
    <g data-act="area:roof"><path d="M160 256l155-120 155 120z" fill="${f('roof')}" ${s}/></g>
    <g data-act="area:door"><rect x="285" y="330" width="62" height="110" rx="6" fill="${f('door')}" ${s}/></g>
    <path d="M8 440h684" stroke="#1A1A1A" stroke-width="6"/></svg>`;
}
function stool(x){return `<div style="position:absolute;left:${x}px;top:560px;width:220px;height:26px;background:#C98B4E;border:5px solid #1A1A1A;border-radius:10px;z-index:2"></div><div style="position:absolute;left:${x+96}px;top:586px;width:28px;height:170px;background:#A86B34;border:5px solid #1A1A1A;border-top:0;z-index:1"></div>`;}
// Mini scene for a story card (static pictures, no animation).
function mini(k){
  const im=(src,l,h,ex)=>`<img src="${ex?EXPR_DIR:A}${src}.png" alt="" style="left:${l}%;height:${h}%">`;
  const pot=(l,t,w)=>`<div style="position:absolute;left:${l}%;top:${t}%;width:${w}%;aspect-ratio:1">${CSObj.svg('pot','',COL.blue)}</div>`;
  if(k==='have')return `<div class="mini">${im('alex_front',22,82)}${pot(56,38,30)}</div>`;
  if(k==='share')return `<div class="mini">${im('alex_happy',2,78,1)}${im('isla_happy',58,74,1)}${pot(36,50,28)}</div>`;
  return `<div class="mini">${im('alex_excited',-4,74,1)}${im('isla_excited',66,70,1)}<div style="position:absolute;left:33%;top:28%;width:34%">${picSvg(PIC_I)}</div></div>`;
}
function renderSlide(n,add,makeFig,cast,nm){
  if(n===1){
    makeFig(cast[0],1200,150,520);makeFig(cast[1],380,150,520,{pose:cast[1]==='isla'?'paint':null});
    add(stool(690));add(objHtml('pot',700,350,200,{col:COL.blue,hl:S.hl==='pot',attr:'data-act="pot"'}));
    if(cast[0]!=='isla')add(picture(1340,300,200,{}));
  }else if(n===2){
    makeFig(cast[0],230,150,500);
    add(`<div class="title" style="left:460px;text-align:left">Story words</div>`);
    REVIEW.forEach(([w,d],i)=>add(objHtml(d,460+i*220,270,190,{card:1,h:230,col:d==='pot'?COL[w]:null,hl:S.hl===w,attr:`data-act="w:${w}"`})));
  }else if(n===3||n===4){
    makeFig('isla',1150,150,540);makeFig('alex',430,150,540);
    const potX=S.pot==='alex'?600:(S.pot==='mid'?720:900);
    add(stool(660));add(objHtml('pot',potX,350,200,{col:COL.blue,pop:1}));
    if(S.cue)add(`<div style="position:absolute;left:0;right:0;top:780px;display:flex;justify-content:center;z-index:5">${frame(S.cue,0,0,{q:1}).replace('style="left:0px;top:0px"','style="position:relative"')}</div>`);
  }else if(n===5){
    const P=S.panel;
    add(`<div class="pno">${P+1} / 5</div>`);
    if(P===0){makeFig('isla',420,190,500,{pose:'paint'});makeFig('alex',1200,190,500);add(stool(700));add(objHtml('pot',710,330,200,{col:COL.blue}));add(picture(1330,260,220,{}));}
    if(P===1){makeFig('alex',500,190,500);makeFig('isla',1100,190,500);add(objHtml('pot',700,300,190,{col:COL.blue,pop:1}));}
    if(P===2){makeFig('alex',560,190,500);makeFig('isla',1040,190,500);add(stool(690));add(objHtml('pot',700,330,200,{col:COL.blue}));}
    if(P>=3){makeFig('isla',280,190,480);makeFig('alex',1330,190,480);add(picture(470,200,300,PIC_I));add(picture(810,200,300,ALEX_PIC));}
    const nl=PANELS[P].n;if(nl)add(`<div class="cap" id="cap">${T(LINES[nl].t)}</div>`);
  }else if(n===6){
    makeFig(cast[0],1500,120,330,{tag:false});
    add(`<div class="title" style="font-size:52px;top:100px">What happened first?</div>`);
    const placed=S.place.filter(Boolean);
    S.order.forEach((k,i)=>{if(placed.includes(k))return;add(`<div class="scard" style="left:${170+i*420}px;top:190px;width:360px;height:250px" data-drag="${k}">${mini(k)}</div>`);});
    [0,1,2].forEach(i=>{const k=S.place[i],ok=S.check&&k?k===SEQ[i]:null;
      add(`<div class="slot${ok===true?' ok':ok===false?' no':''}" style="left:${150+i*420}px;top:500px;width:400px;height:290px" data-drop="${i}">${k?'':i+1}</div>`);
      if(k)add(`<div class="scard" style="left:${170+i*420}px;top:520px;width:360px;height:250px;z-index:4" data-drag="${k}">${mini(k)}${ok===true?'<svg class="tick" viewBox="0 0 200 200">'+'<circle cx="100" cy="100" r="80" fill="#29965C" stroke="#1A1A1A" stroke-width="6"/><path d="M62 102l26 26 52-56" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</div>`);});
  }else if(n===7){
    makeFig(cast[0],1430,150,460);
    add(turnHtml(70,104));
    add(`<div class="easel" style="left:60px;top:170px;width:840px;height:576px">${picSvg(S.fills)}</div>`);
    add(`<div class="pal" style="left:950px;top:180px;flex-direction:column">${CORE.map(c=>`<div class="dab${S.color===c?' on':''}" style="background:${COL[c]}" data-act="col:${c}" title="${c}"></div>`).join('')}</div>`);
    add(`<div style="position:absolute;left:60px;top:780px;display:flex;gap:16px;z-index:4">${["Let's share.",'OK.','Look!','Cool!'].map((t,i)=>`<div class="chip${S.chip===i?' on':''}" style="position:relative">${T(t)}</div>`).join('')}</div>`);
  }
}
function afterRender(n){}

/* ---------- teacher panel ---------- */
function fillArea(a,c){if(!a||!c)return;const f=Object.assign({},S.fills);f[a]=c;set({fills:f,sel:a,color:c});}
function placeCard(k,slot){const p=S.place.map(x=>x===k?null:x);p[slot]=k;set({place:p,check:false});}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='pot')set({hl:S.hl==='pot'?null:'pot'});
  if(n===2&&t==='w'){set({hl:k});word('w_'+k);}
  if(n===6&&a.t==='drop'){if(a.to!=null)placeCard(a.v,+a.to);else set({place:S.place.map(x=>x===a.v?null:x),check:false});}
  if(n===7){if(t==='area'){if(S.color)fillArea(k,S.color);}if(t==='col')set({color:k});}
}
function onDone(m){}
let storyTok=0;
async function playPanel(P){
  const t=++storyTok;const p=PANELS[P];
  if(p.n){word2(p.n);await waitDone('narr',p.n);await wait(400);}
  for(const [c,k] of p.lines){if(t!==storyTok)return;sayLine(c,k,{cap:1});await waitDone(c,k);await wait(700);}
}
function word2(k){say('narr',k,{cap:1,nb:1});}
function stepsFor(n,c,N){
  if(n===1){const [a,b]=stageCast();return[
    {l:'You ask "What are they doing?"',q:1,f:()=>word('n_doing'),m:'Or say it yourself'},
    {l:'Light up the paint',f:()=>set({hl:S.hl==='pot'?null:'pot'}),on:S.hl==='pot'},
    {l:'"They are making pictures. They both want to use the paint."',f:()=>{set({hl:'pot'});word('n_making');}},
    {l:'"Can they share?"',q:1,f:()=>word('n_canshare')},
    {l:'Both paint (a little wiggle)',f:()=>{fire({t:'wiggle',c:a});setTimeout(()=>fire({t:'wiggle',c:b}),300);}}];}
  if(n===2)return[
    {l:'Play a word (lights it up)',btns:REVIEW.map(([w])=>({t:'▶ '+w,on:S.hl===w,f:()=>{set({hl:w});word('w_'+w);}}))},
    {l:'"Find …"',row:['find_blue','find_red','find_black'],c:'narr'},
    {l:'Light up what they found',btns:REVIEW.map(([w])=>({t:w,on:S.hl===w,f:()=>set({hl:S.hl===w?null:w})}))},
    {l:'"These are the paints. They can share."',f:()=>word('n_paints')}];
  if(n===3)return[
    {l:'Alex: "This is my paint."',f:()=>{set({pot:'alex'});sayLine('alex','mypaint',{cap:1});}},
    {l:'Pause. You ask "What does he have?"',q:1,f:()=>word('n_whathave')},
    {l:'Isla: "This is my paint, too!"',f:()=>sayLine('isla','mypainttoo',{cap:1})},
    {l:'Isla: "Hey!" (surprised face)',f:()=>sayLine('isla','hey',{cap:1}),m:'Not a target'},
    {l:'Invite them: "This is my paint." (cue card)',f:()=>set({cue:S.cue?null:'This is my paint.'}),on:!!S.cue}];
  if(n===4)return[
    {l:'Alex: "Let\'s share." (paint moves to the middle)',f:()=>{set({pot:'mid',cue:null});sayLine('alex','letsshare',{cap:1});}},
    {l:'Wait for the child. Then Isla: "OK."',f:()=>sayLine('isla','ok',{cap:1})},
    {l:'Your turn with a real object. Cue card for the child',btns:[{t:'"OK."',on:S.cue==='OK.',f:()=>set({cue:S.cue==='OK.'?null:'OK.'})},{t:'"Let\'s share."',on:S.cue==="Let's share.",f:()=>set({cue:S.cue==="Let's share."?null:"Let's share."})}]},
    {l:'Replay a line',btns:[['alex','letsshare'],['isla','ok']].map(([cc,k])=>({t:`${nm(cc)}: ${LINES[k].t}`,f:()=>sayLine(cc,k,{cap:1})}))},
    {l:'Start again (paint back with Alex)',f:()=>set({pot:'alex',cue:null})}];
  if(n===5){const P=S.panel,p=PANELS[P];return[
    {l:'Picture',btns:PANELS.map((x,i)=>({t:String(i+1),on:P===i,f:()=>{storyTok++;stopSpeechAll();set({panel:i});}}))},
    {l:P===4?'▶ Play: "Look!" "Cool!"':`▶ Play picture ${P+1}`,q:1,f:()=>playPanel(P),m:'Words light up'},
    ...(P===3?[{l:'PAUSE before the last picture: "What can you say?"',q:1,f:()=>word('n_whatsay')}]:[]),
    ...(p.lines.length?[{l:'Replay one line',btns:p.lines.map(([cc,k])=>({t:`${nm(cc)}: ${LINES[k].t}`,f:()=>sayLine(cc,k,{cap:1})}))}]:[]),
    ...(P===4?[{l:'After: "Which picture do you like?"',q:1,f:()=>word('n_whichlike'),m:'Optional'}]:[]),
    {l:P<4?`Next picture (${P+2}) →`:'Story finished',f:()=>{if(P<4){storyTok++;stopSpeechAll();set({panel:P+1});}}}];}
  if(n===6){return[
    {l:'You ask',row:['n_first','n_next','n_firstpp'],c:'narr'},
    {l:'Place a picture for them (1st, 2nd, 3rd)',btns:[].concat(...SEQ.map(k=>[0,1,2].map(i=>({t:`${SEQ_T[k]} → ${i+1}`,on:S.place[i]===k,f:()=>placeCard(k,i)}))))},
    {l:'They said what the friends said ✓ star',f:()=>fire({t:'celebrate'})},
    {l:'Not yet: play the phrase, they try again',row:['mypaint','letsshare','ok','look']},
    {l:'Check the order',f:()=>set({check:!S.check}),on:S.check},
    {l:'Reveal the right order',f:()=>set({place:SEQ.slice(),check:true})},
    {l:'Reset and mix',f:()=>set({place:[null,null,null],order:shuffle(SEQ),check:false})}];}
  if(n===7){const N2=N;return[
    {l:`${N2}: "Let's make a picture together."`,f:()=>sayLine(c,'makepic')},
    {l:'Whose turn?',btns:[{t:"Teacher's turn",on:S.turn==='me',f:()=>set({turn:'me'})},{t:'Your turn',on:S.turn==='you',f:()=>set({turn:'you'})}]},
    {l:`${N2} says`,row:['letsshare','ok','look','cool','whatcolor','canuse']},
    {l:'Paint a part (choose a color, then a part)',btns:CORE.map(x=>({t:x,on:S.color===x,f:()=>set({color:x})})).concat([{t:'—',f:()=>{}}])},
    {l:S.color?`Part to paint ${S.color}`:'Part (choose a color first)',btns:['sky','sun','cloud','roof','walls','door','crown'].map(a=>({t:a==='walls'?'house':a==='crown'?'tree':a,f:()=>fillArea(a,S.color)}))},
    {l:'Light up a reminder card (only if needed)',btns:["Let's share.",'OK.','Look!','Cool!'].map((t,i)=>({t,on:S.chip===i,f:()=>set({chip:S.chip===i?null:i})}))},
    {l:'New picture',f:()=>set({fills:{},color:null})}];}
  return[];
}
