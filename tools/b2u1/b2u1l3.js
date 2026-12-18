// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): a social story about helping a friend, What's wrong? I'm ___. Can I help? Yes, please. Thank you., Zoe's picture tears and Alex helps her fix it, a Kindness Mission game where the scene moves on only after the child offers help, a Be a Helpful Friend role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u1l3',title:"A Friend Needs Help",num:3};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  ohno:{t:'Oh no! My picture!',f:'sad'},whatswrong_zoe:{t:"What's wrong, Zoe?",q:1,f:'worried'},mypic:{t:'My picture!',f:'sad'},
  torn:{t:'My picture is torn.',f:'sad'},canihelp:{t:'Can I help?',q:1,f:'happy'},yesplease:{t:'Yes, please.',f:'happy'},yesplease2:{t:'Yes, please!',f:'happy'},
  fixit:{t:"Let's fix it together!",f:'excited'},thanks_alex:{t:'Thank you, Alex!',f:'excited'},thankyou:{t:'Thank you!',f:'happy'},
  whatswrong_leo:{t:"What's wrong, Leo?",q:1,f:'worried'},mypencils:{t:'My pencils!',f:'worried'},
  whatswrong_isla:{t:"What's wrong, Isla?",q:1,f:'worried'},cantfindbook:{t:"I can't find my book.",f:'worried'},
  needhelp:{t:'I need help.',f:'worried'},whatswrong:{t:"What's wrong?",q:1,f:'worried'},
  // narrator (American English)
  n_happened:{t:'Look at Zoe. What happened?',q:1,who:'narr'},n_howzoe:{t:'How does she feel?',q:1,who:'narr'},n_alexsay:{t:'What do you think Alex can say?',q:1,who:'narr'},
  n_canhelp:{t:'Look! Alex can help.',who:'narr'},n_sayhelp:{t:'Help. Can you say help?',q:1,who:'narr'},n_howzoe2:{t:'How does Zoe feel?',q:1,who:'narr'},n_sadex:{t:'Sad or excited?',q:1,who:'narr'},
  n_zoesay:{t:'What can Zoe say?',q:1,who:'narr'},
  n_m1:{t:'Zoe needs help. What can Alex say?',q:1,who:'narr'},n_m2:{t:'What can you say to Leo?',q:1,who:'narr'},n_m3:{t:'What can you say?',q:1,who:'narr'},
  n_friend:{t:'What can the friend say?',q:1,who:'narr'},n_cani:{t:'Can I…',q:1,who:'narr'},
  n_alex:{t:"Oh! Look at Alex. What's wrong?",q:1,who:'narr'},n_toalex:{t:'What can you say to Alex?',q:1,who:'narr'},
  n_today:{t:'Today you learned how to help a friend.',who:'narr'},n_when:{t:'What can you say when someone needs help?',q:1,who:'narr'},
  w_help:{t:'help',who:'narr'},w_worried:{t:'worried',who:'narr'},w_sad:{t:'sad',who:'narr'},w_thanks:{t:'Thank you!',who:'narr'},
  m_whatswrong:{t:"What's wrong?",who:'narr'},m_canihelp:{t:'Can I help?',who:'narr'},m_yesplease:{t:'Yes, please.',who:'narr'},m_thankyou:{t:'Thank you!',who:'narr'},
  m_torn:{t:'My picture is torn.',who:'narr'},m_cantfind:{t:"I can't find my book.",who:'narr'},
};
const LINE_ORDER=['hello','whatswrong','canihelp','yesplease','thankyou','needhelp','torn','great','goodidea','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['zoe','alex'],2:['zoe'],3:['zoe','alex'],4:['zoe'],5:['zoe'],6:['alex'],7:['zoe','alex'],8:['isla','alex','leo','zoe']};
const FACE0={1:{zoe:'sad',alex:'worried'},6:{alex:'worried'},7:{zoe:'excited',alex:'happy'}};
// Slide 2 cards (one at a time)
const CARDS=[{k:'help',t:'help',faces:[['alex','happy'],['zoe','ok']],p:'help'},{k:'worried',t:'worried',faces:[['zoe','worried']],p:'torn'},{k:'sad',t:'sad',faces:[['zoe','sad']],p:'torn'},{k:'thanks',t:'Thank you!',faces:[['zoe','happy']],p:'heart'}];
// Slide 3 story: four moments, and the line(s) in each
const MOM=[{faces:[['zoe','sad']],p:'torn',lines:[]},{faces:[['alex','worried'],['zoe','sad']],p:'torn',lines:[['alex','whatswrong_zoe'],['zoe','torn']]},
  {faces:[['alex','happy'],['zoe','ok']],p:'tape',lines:[['alex','canihelp'],['zoe','yesplease']]},{faces:[['alex','excited'],['zoe','excited']],p:'fixed',lines:[['alex','fixit'],['zoe','thanks_alex']]}];
const STORY=[['alex','whatswrong_zoe',1],['zoe','torn',1],['alex','canihelp',2],['zoe','yesplease',2],['alex','fixit',3],['zoe','thanks_alex',3]];
// Slide 4 situations, slide 5 missions
const SIT=[{c:'zoe',e:'sad',p:'torn',ask:'whatswrong_zoe',ans:'mypic',full:'My picture is torn.',m:'m_torn'},
  {c:'leo',e:'worried',p:'pencilsFloor',ask:'whatswrong_leo',ans:'mypencils',full:'My pencils!',then:'Can I help? / Yes, please.'},
  {c:'isla',e:'worried',p:'magnifier',ask:'whatswrong_isla',ans:'cantfindbook',full:"I can't find my book.",m:'m_cantfind',offer:1}];
const MIS=[{c:'zoe',e:'sad',p:'torn',q:'n_m1',help:[['alex','happy'],['zoe','happy']],hp:'tape'},{c:'leo',e:'worried',p:'pencilsFloor',q:'n_m2',help:[['leo','happy'],['isla','happy']],hp:'pencils'},
  {c:'isla',e:'worried',p:'magnifier',q:'n_m3',help:[['isla','happy'],['zoe','happy']],hp:'book'}];
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},
  ck:-1,clab:[],               // slide 2
  mo:0,ln:-1,                  // slide 3
  si:0,sfr:0,                  // slide 4
  mi:0,msaid:[],thx:0,         // slide 5
  ex:1,efr:0,                  // slide 6
  rp:-1});                     // slide 7

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Check the sound: press a step and make sure the student hears it.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Story opening',stage:'Stage 1 · Story opening · 2 min',min:2,slots:0,
  say:'Zoe\'s picture is torn. "Look at Zoe. What happened?" "How does she feel?" "What do you think Alex can say?" Don\'t show the solution yet.',does:'Says what happened, how Zoe feels, guesses what Alex says.',goal:'Understands the problem and predicts.',
  br:[['Says "Picture."','"Yes! Her picture is torn."'],['Says "Sad."','"Yes! She feels sad."'],['Says "What\'s wrong?"','Wow! Play Alex\'s line.'],['No answer','Point to the torn picture: "Oh no!"']],
  tips:['Accept a simple prediction.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'One picture at a time: help, worried, sad, Thank you. "Look! Alex can help. Help. Can you say help?" "How does Zoe feel? Sad or excited?" Last picture: "What can Zoe say?" Model "Thank you!"',does:'Says help, sad, Thank you.',goal:'Knows help and the useful phrases.',
  br:[['Says it','Show the word. Next picture.'],['No answer','Gesture, say it once, wait.'],['Says "Thanks."','Perfect! "Thank you!"']],
  tips:['Use pictures and gestures. Keep it short.','No extra helping phrases.']},
 {n:3,title:'The story',stage:'Stage 3 · Story model · 4 min',min:4,slots:0,
  say:'Play the story in order, four pictures. Pause after "What\'s wrong, Zoe?" (child answers as Zoe), after "Can I help?" (child: "Yes, please."), and at the end (child: "Thank you!").',does:'Answers as Zoe at the pauses.',goal:'Says at least one question or helpful phrase.',
  br:[['Says "My picture."','"Yes! My picture is torn." Go on.'],['Says "Yes, please."','Celebrate! Next picture.'],['Says "Thank you!"','"You\'re a kind friend!"'],['No answer','Play the line, then invite again.']],
  tips:['A one word answer is fine before the full phrase.']},
 {n:4,title:"What's wrong?",stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,
  say:'Three situations: Zoe (torn picture), Leo (pencils on the floor), Isla (can\'t find her book). Ask "What\'s wrong, ___?" The child answers as the friend. With Leo and Isla, the child also offers "Can I help?"',does:'Answers as the friend, offers help.',goal:'Answers "What\'s wrong?" and offers help.',
  br:[['Says "My pencils!"','"Oh no! Can I help?" Wait for "Yes, please."'],['Says "Can I help?"','"Yes, please!" Celebrate.'],['One word','Recast: "My picture is torn."'],['No answer','Offer two answers to choose from.']],
  tips:['The suggested answer appears only after the child tries.']},
 {n:5,title:'Kindness Mission',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'Three friends need help. For each one: "What can you say?" The child says "Can I help?" and only then the helping picture appears. After one mission: "What can the friend say?" (Thank you!)',does:'Says "Can I help?" to move the story on.',goal:'Offers help with Can I help?',
  rules:'Rule: say "Can I help?" A tap does nothing.',
  br:[['Says "Can I help?"','Press it: the friends help. Star!'],['Says "Help!"','"Can I…?" Wait for the rest.'],['Taps, says nothing','It shakes. "What can you say?"'],['Says "Thank you!"','Lovely! "Who says thank you?"']],
  tips:['A silent tap never counts.','If they forget: model "Can I…" and wait.']},
 {n:6,title:'Be a helpful friend',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'Alex\'s box is spilling. "Oh! Look at Alex. What\'s wrong?" The child answers as Alex ("I need help."). "What can you say to Alex?" (Can I help?) You: "Yes, please! Thank you!" Then swap: you need help, the child asks "What\'s wrong?"',does:'Asks or answers What\'s wrong? and offers help.',goal:'A short helping exchange.',
  br:[['Asks "What\'s wrong?"','"My picture is torn."'],['Offers "Can I help?"','"Yes, please! Thank you!"'],['Says only "Help."','"Can I help? Yes, please!"'],['Does the whole exchange','Celebrate! That\'s the stretch.']],
  tips:['Keep it open and conversational. No matching.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"Today you learned how to help a friend. What can you say when someone needs help?" (Can I help?) Finish with "Thank you!"',does:'Says "Can I help?"',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','"Can I…?" then celebrate.']],
  tips:['Praise kindness and talking.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes a simple problem','Asks or answers "What\'s wrong?"','Offers help: "Can I help?"','Responds with "Yes, please." or "Thank you."'];
const WORD_LIST=['help',"What's wrong?","I'm ___.",'Can I help?','Yes, please.','Thank you.'];
const GUIDE=[['"Help!"','"Can I help?" Model the question once.'],['"What wrong?"','"What\'s wrong?" Recast, keep going.'],['"Yes."','"Yes, please!" Smile and model.'],['"Thanks!"','Perfect natural answer!'],['"I\'m sad."','Great! "Oh no. Can I help?"'],['Silence or unsure','"Can I…" and wait.']];
const RECAP=[{f:['zoe','sad'],t:"What's wrong?"},{k:'help',t:'Can I help?'},{k:'heart',t:'Thank you!'}];
const PHR=["What's wrong?",'Can I help?','Yes, please.','Thank you!'];
const RECAP_STEPS=(c,N)=>[
  {l:'"Today you learned how to help a friend."',f:()=>word('n_today')},
  {l:'"What can you say when someone needs help?"',q:1,f:()=>{set({rp:1});word('n_when');},m:'Can I help?'},
  {l:'Light a phrase as the child says it',btns:PHR.map((t,i)=>({t,on:S.rp===i,f:()=>set({rp:i})}))},
  {l:'Finish: Zoe "Thank you!"',f:()=>{set({rp:3});sayL('zoe','thankyou');fire({t:'celebrate'});}}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL2);
  add(figB('alex',40,420)+figB('zoe',340,420));
  add(prop('fixed',230,560,150,{pop:'fx',z:6}));
  PHR.forEach((t,i)=>add(tcard(t,700,160+i*115,420,95,{fs:40,on:S.rp===i})));
  recapBadgesB(add,1160,160,400);
}
function card(sc,W,H){return scene(sc.faces,sc.p,W,H);}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALL2);
  if(n===1){
    add(prop('torn',340,420,260,{rot:-4}));
    add(figB('zoe',650,450)+figB('alex',1250,450));
    add(litC('zoe',600,150,{fs:36,tx:150})+litCR('alex',150,{fs:36}));
  }else if(n===2){
    add(figB('zoe',1290,420));
    const d=CARDS[S.ck];
    if(d)add(pcardB(330,150,820,560,card(d,700,400),{t:S.clab.includes(S.ck)?d.t:'',fs:56}));
  }else if(n===3){
    MOM.forEach((m,i)=>{if(i>S.mo)return;const x=40+i*390;
      add(`<div class="mom${i===S.mo?' on':''}" style="left:${x}px;top:160px;width:360px;height:420px"><div class="mn">${i+1}</div><div style="position:absolute;left:10px;top:40px">${card(m,340,360)}</div></div>`);});
    const L=STORY[S.ln];
    if(L)add(bbSent(`<span><b>${CH[L[0]].name}:</b> ${T(LINES[L[1]].t)}</span>`));
  }else if(n===4){
    const s=SIT[S.si];
    add(figB(s.c,100,600));
    add(litC(s.c,60,150,{fs:36}));
    add(prop(s.p,760,300,300,{pop:'s'+S.si}));
    add(bbStars(SIT.filter((x,i)=>i<S.si||(i===S.si&&S.sfr>=2)).length,SIT.length,1200,170));
    if(S.sfr===2)add(bbSent(s.full));
    if(S.sfr===3)add(bbSent('Can I help?'));
  }else if(n===5){
    add(bbStars(S.msaid.length,3,650,640));
    MIS.forEach((m,i)=>{const done=S.msaid.includes(i),x=50+i*510;
      add(`<div class="mom${i===S.mi?' on':''}${i!==S.mi&&!done?' dim':''}" id="m${i}" data-act="m:${i}" style="left:${x}px;top:160px;width:480px;height:450px;cursor:pointer"><div class="mn">${i+1}</div><div style="position:absolute;left:20px;top:50px">${done?scene(m.help,m.hp,440,360):scene([[m.c,m.e]],m.p,440,360)}</div></div>`);});
    if(S.thx)add(bbSent('Thank you!'));
  }else if(n===6){
    add(figB('alex',490,480));
    add(litC('alex',420,150,{fs:36}));
    add(prop('box',540,430,220,{z:6}));
    if(S.ex===1)add(prop('pencilsFloor',760,600,160,{cls:'fall'}));
    if(S.ex===2)add(prop('torn',1100,300,260,{pop:'t2'}));
    if(S.efr===1)add(bbSent('I need help.'));
    if(S.efr===2)add(bbSent('Can I help?'));
    if(S.efr===3)add(bbSent('Yes, please! Thank you!'));
  }
}
function bbQ(){return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===5&&t==='m'&&!S.msaid.includes(+k))fire({t:'shake',sel:'#m'+k});}
function onDone(m){}
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:'"Look at Zoe. What happened?"',q:1,f:()=>word('n_happened')},
    {l:'Zoe: "Oh no! My picture!"',f:()=>sayL('zoe','ohno')},
    {l:'"How does she feel?"',q:1,f:()=>word('n_howzoe'),m:'Sad.'},
    {l:'"What do you think Alex can say?"',q:1,f:()=>word('n_alexsay'),m:'Accept a simple prediction'},
    {l:'▶ Alex: "What\'s wrong, Zoe?" Zoe: "My picture!"',f:()=>talk([['alex','whatswrong_zoe'],['zoe','mypic']])}];
  if(n===2){const d=CARDS[S.ck],P={help:[['n_canhelp',0],['n_sayhelp',1]],worried:[['n_howzoe2',1]],sad:[['n_howzoe2',1],['n_sadex',1]],thanks:[['n_zoesay',1]]};return[
    {l:'Picture (one at a time)',btns:CARDS.map((x,i)=>({t:x.t,on:S.ck===i,f:()=>{S.expr.zoe=x.faces.find(f=>f[0]==='zoe')[1];set({ck:i});}}))},
    ...(d?[...P[d.k].map(([k,q])=>({l:`"${LINES[k].t}"`,q,f:()=>word(k)})),
      {l:`They said it ✓ show "${d.t}"`,f:()=>{set({clab:S.clab.concat([S.ck])});fire({t:'celebrate'});}},
      {l:'Not yet: model it, they try again',f:()=>word(d.k==='thanks'?'w_thanks':'w_'+d.k)}]:[])];}
  if(n===3)return[
    {l:'Picture 1: Zoe sees her torn picture',on:S.mo===0,f:()=>set({mo:0,ln:-1})},
    {l:'The story, one line at a time (⏸ = pause for the child)',btns:STORY.map(([cc,k,m],i)=>({t:`${[0,2,5].includes(i)?'⏸ ':''}${CH[cc].name}: ${LINES[k].t}`,on:S.ln===i,f:()=>{set({mo:Math.max(S.mo,m),ln:i});sayL(cc,k);}}))},
    {l:'▶ Play the whole story',f:()=>{(async()=>{const t=++seqTok;for(let i=0;i<STORY.length;i++){if(t!==seqTok)return;const [cc,k,m]=STORY[i];set({mo:Math.max(S.mo,m),ln:i});sayL(cc,k);await waitDone(cc,k);await wait(500);}})();}},
    {l:'The child said it ✓ star',f:()=>fire({t:'celebrate'})},
    {l:'Model once',btns:[{t:'▶ My picture is torn.',f:()=>word('m_torn')},{t:'▶ Yes, please.',f:()=>word('m_yesplease')},{t:'▶ Thank you!',f:()=>word('m_thankyou')}]}];
  if(n===4){const s=SIT[S.si];return[
    {l:'Situation',btns:SIT.map((x,i)=>({t:`${'ABC'[i]}: ${CH[x.c].name}`,on:S.si===i,f:()=>{S.cast[4]=[x.c];S.expr[x.c]=x.e;set({si:i,sfr:0});}}))},
    {l:`You (or Alex) ask: "${LINES[s.ask].t}"`,q:1,f:()=>sayL('alex',s.ask),m:'The child answers as '+CH[s.c].name},
    {l:`They answered ✓ show "${s.full}"`,f:()=>{set({sfr:2});fire({t:'celebrate'});}},
    {l:'Not yet: two possible answers',btns:[{t:'▶ '+LINES[s.ans].t,f:()=>sayL(s.c,s.ans)},{t:"▶ I'm sad.",f:()=>word('w_sad')}]},
    ...(s.offer?[{l:'Invite the child to offer: "Can I help?"',q:1,f:()=>word('n_m3')},{l:'They offered ✓ "Can I help?" Isla: "Yes, please!"',f:()=>{set({sfr:3});S.expr.isla='happy';fire({t:'celebrate'});setTimeout(()=>sayL('isla','yesplease2'),900);}}]
      :S.si===1?[{l:'Then ask: "Can I help?"',q:1,f:()=>sayL('alex','canihelp'),m:'Yes, please.'},{l:'They said "Yes, please." ✓',f:()=>{S.expr.leo='happy';set({sfr:2});fire({t:'celebrate'});}}]:[])];}
  if(n===5){const m=MIS[S.mi];return[
    {l:'Mission',btns:MIS.map((x,i)=>({t:`${i+1}: ${CH[x.c].name}`,on:S.mi===i,f:()=>set({mi:i,thx:0})}))},
    {l:`"${LINES[m.q].t}"`,q:1,f:()=>word(m.q)},
    {l:'They said "Can I help?" ✓ show the friends helping + star',hot:1,f:()=>{if(!S.msaid.includes(S.mi)){set({msaid:S.msaid.concat([S.mi])});fire({t:'celebrate'});}}},
    {l:'Not yet: "Can I…" (then wait)',f:()=>word('n_cani')},
    {l:'After a mission: "What can the friend say?"',q:1,f:()=>word('n_friend'),m:'Thank you!'},
    {l:'They said "Thank you!" ✓',f:()=>{set({thx:1});sayL(m.c,'thankyou');}},
    {l:S.mi<2?'Next mission →':'All missions done! ★',f:()=>{if(S.mi<2)set({mi:S.mi+1,thx:0});}}];}
  if(n===6)return[
    {l:'"Oh! Look at Alex. What\'s wrong?"',q:1,f:()=>{set({ex:1,efr:0});word('n_alex');},m:'The child answers as Alex: "I need help."'},
    {l:'They answered ✓ show "I need help."',f:()=>set({efr:1})},
    {l:'"What can you say to Alex?"',q:1,f:()=>word('n_toalex'),m:'Can I help?'},
    {l:'They offered ✓ Alex: "Yes, please!" then "Thank you!"',f:()=>{set({efr:3});S.expr.alex='happy';fire({t:'celebrate'});talk([['alex','yesplease2'],['alex','thankyou']]);}},
    {l:'Swap roles: you need help (torn picture). The child asks "What\'s wrong?"',f:()=>set({ex:2,efr:0}),m:'You: "My picture is torn." Child: "Can I help?" You: "Yes, please!"'},
    {l:'They offered ✓ star',f:()=>{set({efr:2});fire({t:'celebrate'});}}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look',"Look at Zoe. What's wrong?"],2:['listen','Look, listen and say it.'],3:['story','Listen to the story.'],4:['talk',"What's wrong? Can I help?"],5:['play','Kindness Mission! Help your friends.'],6:['talk','Alex needs help. What do you say?'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
