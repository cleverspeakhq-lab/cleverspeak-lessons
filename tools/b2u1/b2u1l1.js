// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): feelings worried, scared, angry, excited, cold, hot, I feel ___. Are you OK?, Isla cannot find her picture in the art room, a Feeling Detective game with covered expression cards that open only after the child names the feeling, a Help Isla conversation, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b2u1l1',title:"More Than Happy",num:1};
// The six new feelings: who shows it on the card, and the picture beside the face.
const FEEL=[
  {k:'worried',c:'isla',p:'folder'},{k:'scared',c:'leo',p:'speaker'},{k:'angry',c:'alex',p:null},
  {k:'excited',c:'zoe',p:'artset'},{k:'cold',c:'alex',p:'snow'},{k:'hot',c:'isla',p:'sun'}];
const FK={};FEEL.forEach(f=>FK[f.k]=f);
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
  great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'},
  // Slide 1 (scene)
  where:{t:'Oh! Where is my picture?',f:'worried'},everything:{t:'Is everything OK, Isla?',q:1,f:'worried'},cantfind:{t:"I can't find it!",f:'worried'},
  // Slide 3 (dialogue)
  ok_isla:{t:'Are you OK, Isla?',q:1,f:'worried'},feel_worried:{t:'I feel worried.',f:'worried'},lookingfor:{t:'What are you looking for?',q:1,f:'ok'},
  mypicture:{t:'My picture!',f:'worried'},dontworry:{t:"Don't worry, Isla. We can help!",f:'happy'},
  areyouok:{t:'Are you OK?',q:1,f:'ok'},ok_alex:{t:'Are you OK, Alex?',q:1,f:'ok'},
  // characters answer "Are you OK?"
  feel_excited:{t:'I feel excited!',f:'excited'},feel_cold:{t:'I feel cold.',f:'cold'},feel_scared:{t:'I feel scared.',f:'scared'},
  // Feeling Detective clues (teacher reads; the button plays it in that character's voice)
  clue1:{t:'I cannot find my picture. I feel worried.',f:'worried'},clue2:{t:'I have a new art set! I feel excited.',f:'excited'},
  clue3:{t:'Brrr! It is very cold.',f:'cold'},clue4:{t:'I hear a loud announcement. I feel scared.',f:'scared'},
  // narrator (American English): teacher prompts
  n_see:{t:'Hello! Look at Isla. What can you see?',q:1,who:'narr'},n_lookfor:{t:'What is Isla looking for?',q:1,who:'narr'},
  n_how_isla:{t:'How do you think she feels?',q:1,who:'narr'},n_wore:{t:'Isla feels worried or excited?',q:1,who:'narr'},
  n_welcome:{t:'Welcome to Feeling Detective!',who:'narr'},n_listen:{t:'Listen to my clue. What feeling is it?',q:1,who:'narr'},
  n_help:{t:"Let's help Isla. You start!",q:1,who:'narr'},n_how_alex:{t:'How does Alex feel?',q:1,who:'narr'},n_how_zoe:{t:'How does Zoe feel?',q:1,who:'narr'},
  n_learned:{t:'Today we learned different feelings!',who:'narr'},n_onemore:{t:'Can you tell me one more feeling?',q:1,who:'narr'},
  n_ask:{t:'Now, ask me. Are you OK?',q:1,who:'narr'},
};
// Slide 2 card prompts (exactly as written in the manuscript)
const CARDQ={worried:['Look at this face. Worried. Say worried.','How does Isla feel?'],scared:['Look! Scared.','Can you say scared?'],angry:['This person feels angry.','Show me the angry face.'],
  excited:['Look at this person. Excited!','Can you say excited?'],cold:['Cold! Brrr!','Is this person cold or hot?'],hot:['Hot! It feels warm.','Cold or hot?']};
FEEL.forEach(f=>{LINES['w_'+f.k]={t:f.k,who:'narr'};LINES['c1_'+f.k]={t:CARDQ[f.k][0],who:'narr'};LINES['c2_'+f.k]={t:CARDQ[f.k][1],q:1,who:'narr'};
  LINES['m_he_'+f.k]={t:`He feels ${f.k}.`,who:'narr'};LINES['m_she_'+f.k]={t:`She feels ${f.k}.`,who:'narr'};LINES['m_i_'+f.k]={t:`I feel ${f.k}.`,who:'narr'};});
// Guided practice scenes (slide 4)
const GSC=[{c:'leo',k:'scared',p:'speaker',q:'Look at Leo. How does he feel?',ch:'Scared or excited?'},{c:'zoe',k:'excited',p:'artset',q:'Look at Zoe. How does she feel?',ch:'Excited or worried?'},
  {c:'alex',k:'cold',p:'snow',q:'Look at Alex. Is he hot or cold?',ch:'Hot or cold?'}];
GSC.forEach((g,i)=>{LINES['gq'+i]={t:g.q,q:1,who:'narr'};LINES['gch'+i]={t:g.ch,q:1,who:'narr'};});
// Feeling Detective rounds: the clue, who it is, the hint drawn on the cover.
const DET=[{c:'isla',k:'worried',clue:'clue1',hint:'folder'},{c:'zoe',k:'excited',clue:'clue2',hint:'artset'},{c:'leo',k:'cold',clue:'clue3',hint:'snow'},{c:'alex',k:'scared',clue:'clue4',hint:'speaker'}];
const DET_POS=[1,3,0,2]; // where each round's card sits (left to right), so the order is not the round order
const LINE_ORDER=['hello','areyouok','feel_worried','feel_excited','feel_cold','feel_scared','dontworry','great','goodidea','wow','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla','alex','zoe'],2:['isla'],3:['isla','alex','zoe'],4:['leo'],5:['zoe'],6:['isla','alex','zoe'],7:['isla'],8:['isla','alex','leo','zoe']};
const FACE0={1:{isla:'worried'},3:{isla:'worried'},4:{leo:'scared'},6:{isla:'worried'}};
const STATE0=()=>({expr:startFaces(),cap:null,lit:null,last:{},
  shown:[],cur:null,lab:[],              // slide 2 cards
  ln:-1,fr:0,                            // slide 3 dialogue
  gi:0,gfr:0,fin:0,                      // slide 4
  dr:0,dsaid:0,dopen:[],stars:0,         // slide 5
  part:0,sup:0,                          // slide 6
  rk:null,rfr:0});                       // slide 7

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Check the sound: press a step and make sure the student hears it.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Set the scene',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:0,
  say:'Let the child look first. "Look at Isla. What can you see?" "What is Isla looking for?" "How do you think she feels?" If needed: "Isla feels worried or excited?"',does:'Looks, names what they see, guesses the feeling.',goal:'Notices Isla\'s feeling from her face.',
  br:[['Says "Isla." / "Picture."','"Yes! Isla can\'t find her picture."'],['Says "Worried."','"Yes! She is worried."'],['Says "Sad."','"Hmm, sad? She\'s looking for her picture. She\'s worried!"'],['No answer','Play Isla\'s line again, then offer "Worried or excited?"']],
  tips:['Accept any relevant attempt. Don\'t ask for the full sentence yet.','No feeling word is shown on screen.']},
 {n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,
  say:'Show the cards one at a time (three at most on screen). Say the prompt, the child says the word, then show it. Words: worried, scared, angry, excited, cold, hot.',does:'Says or repeats each feeling. One word is enough.',goal:'Recognizes and says six new feelings.',
  br:[['Says the word','"Yes! Worried!" Show the word. Next card.'],['Points, no word','"Can you say worried?" Wait.'],['Says the wrong word','Show the picture again, say it naturally, offer two choices.'],['Copies the face','Great! "And the word?"']],
  tips:['If they struggle: show, say it naturally, ask to repeat, two choices, move on. No drilling.','The word appears only after the child has tried.']},
 {n:3,title:'Are you OK?',stage:'Stage 3 · Language in context · 4 min',min:4,slots:0,
  say:'Play one line at a time. Pause after Alex asks "Are you OK, Isla?" and let the child answer as Isla. Then swap: "Now, ask me. Are you OK?" and answer "I feel excited!"',does:'Answers as Isla, then asks "Are you OK?"',goal:'Hears and uses "I feel ___." and "Are you OK?"',
  br:[['Says "Worried."','"Yes! I feel worried." Go on with the talk.'],['Says "I feel worried."','Celebrate. Next line.'],['Asks "Are you OK?"','Answer: "I feel excited!" with a big smile.'],['No answer','Play Isla\'s line, then show the frame.']],
  tips:['The child\'s answer is never shown before they try.','Encourage the full sentence, don\'t require it.']},
 {n:4,title:'How do they feel?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Three scenes: Leo, Zoe, Alex. Ask how each one feels, expand the answer ("Yes! He feels scared."). Last turn: "Are you OK, Alex?" The child answers as Alex: "I feel cold."',does:'Names the feeling, then answers as Alex.',goal:'Says the feeling, then "I feel cold." with less support.',
  br:[['One word','Expand: "Yes! He feels scared."'],['Full sentence','Celebrate. Next scene.'],['No answer','Play the two spoken choices.'],['Mixes he and she','Point and model once, then go on.']],
  tips:['No word labels on the pictures.','The last turn has no frame unless you show it.']},
 {n:5,title:'Feeling Detective',stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,
  say:'"Welcome to Feeling Detective! Listen to my clue. What feeling is it?" Read the clue. The child says the feeling, then taps the card with the matching picture. Only then the face shows.',does:'Says the feeling, then chooses the card.',goal:'Understands a spoken clue and names the feeling.',
  rules:'Rule: say the feeling first. A tap alone does nothing.',
  br:[['Says the feeling','Press "They said it", the child taps the card. Star!'],['Taps first','The card shakes. "What feeling is it?"'],['Says the wrong feeling','"Listen again." Read the clue again.'],['Stuck','Offer two spoken choices.']],
  tips:['Don\'t reward speed. Wait for the word.','You control every reveal. Nothing moves on by itself.']},
 {n:6,title:'Help Isla',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,
  say:'"Let\'s help Isla. You start!" The child asks "Are you OK?" and you answer as Isla. Then ask how Alex feels (cold) and how Zoe feels (excited). Answer naturally.',does:'Asks "Are you OK?" and describes how friends feel.',goal:'Uses at least one target phrase in a real exchange.',
  br:[['Asks "Are you OK?"','Answer as Isla: "I feel worried."'],['Says "Cold."','"Yes! He feels cold. Brrr!"'],['Says something new','React to the idea first, then go on.'],['No answer','Show the feeling pictures as help.']],
  tips:['No multiple choice. React to what the child says.','Stretch: the child asks you "Are you OK?" You: "I feel excited!"']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"Today we learned different feelings! You used the word worried. Excellent! Can you tell me one more feeling?" Finish with "Are you OK?"',does:'Names one more feeling and answers "Are you OK?"',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','Point to a picture and give a choice, then celebrate.']],
  tips:['Praise the talking, not just the right word.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes or says at least two new feelings','Uses "I feel ___." with support or alone','Responds to "Are you OK?"','Asks "Are you OK?"'];
const WORD_LIST=['worried','scared','angry','excited','cold','hot','I feel ___.','Are you OK?'];
const GUIDE=[['"Worried!"','"Yes! I feel worried." Accept the word, expand it.'],['"I worried."','"I feel worried!" Recast, smile, move on.'],['"I\'m good."','Great natural answer! "You feel good. Isla feels worried."'],['Mixes cold and hot','Shiver for cold, fan your face for hot.'],['Says it in their language','"Yes! In English: scared."'],['Silence or unsure','Offer two spoken choices. Wait.']];
const RECAP=[{f:['isla','worried'],t:'New feelings'},{k:'talk',t:'I feel ___.'},{k:'heart',t:'Are you OK?'}];
const RECAP_STEPS=(c,N)=>[
  {l:'"Today we learned different feelings!"',f:()=>word('n_learned')},
  {l:'Point to a feeling (or the child taps one)',btns:FEEL.map(f=>({t:f.k,on:S.rk===f.k,f:()=>set({rk:f.k,rfr:0})}))},
  {l:'"Can you tell me one more feeling?"',q:1,f:()=>word('n_onemore')},
  {l:'They said it ✓ show the word',f:()=>{if(S.rk){set({rfr:1});fire({t:'celebrate'});}}},
  {l:'Finish: "Are you OK?"',q:1,f:()=>sayL(c,'areyouok'),m:'Any short answer is great'}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
function feelPic(f,W,H,face){return scene([[f.c,face||f.k]],f.p,W,H);}
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL2);
  FEEL.forEach((f,i)=>add(pcardB(60+(i%3)*330,160+Math.floor(i/3)*290,300,270,feelPic(f,250,170),{t:S.rk===f.k&&S.rfr?f.k:'',on:S.rk===f.k,act:'rk:'+f.k})));
  recapBadgesB(add,1080,170,480);
  add(figB(cast[0],1290,300));
  if(S.rk&&S.rfr)add(bbSent(`I feel ${S.rk}.`));
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALL2);
  if(n===1){
    add(prop('folder',420,560,150));add(prop('pencils',1000,580,120));
    add(figB('alex',80,460)+figB('isla',640,480)+figB('zoe',1200,460));
    add(litC('alex',40,160,{fs:34,tx:190})+litC('isla',600,160,{fs:34,tx:200}));
  }else if(n===2){
    add(figB('isla',1280,460));
    add(litCR('isla',160,{fs:34}));
    const page=S.cur!=null&&FEEL.findIndex(f=>f.k===S.cur)>=3?1:0;
    FEEL.slice(page*3,page*3+3).forEach((f,i)=>{if(!S.shown.includes(f.k))return;
      add(pcardB(50+i*400,170,370,500,feelPic(f,320,330),{t:S.lab.includes(f.k)?f.k:'',on:S.cur===f.k,act:'c:'+f.k}));});
  }else if(n===3||n===6){
    add(prop('folder',1000,560,140));
    add(figB('alex',80,460)+figB('isla',620,480)+figB('zoe',1220,460));
    add(litC('alex',40,160,{fs:34,tx:190})+litC('isla',560,160,{fs:34,tx:230})+litCR('zoe',290,{fs:34}));
    if(n===3){if(S.fr===1)add(bbSent('I feel '+GAP+'.'));if(S.fr===2)add(bbSent('I feel worried.'));if(S.fr===3)add(bbSent('Are you OK?'));}
    if(n===6){
      if(S.part===2)add(prop('snow',60,250,200,{cls:'shiver',z:6}));
      if(S.part===3)add(prop('artset',1380,620,170,{pop:'art'}));
      if(S.sup)FEEL.forEach((f,i)=>add(fp(f.c,f.k,110,{x:420+i*130,y:740,cls:'z6'})));
    }
  }else if(n===4){
    const g=GSC[S.gi];
    add(figB(g.c,120,600));
    add(litC(g.c,60,160,{fs:36}));
    add(prop(g.p,800,250,320,{pop:'g'+S.gi,cls:g.k==='cold'?'shiver':''}));
    if(S.fin){if(S.gfr===1)add(bbSent('I feel '+GAP+'.'));if(S.gfr===2)add(bbSent('I feel cold.'));}
    else{if(S.gfr===1)add(bbSent(`${HEC(g.c)} feels ${GAP}.`));if(S.gfr===2)add(bbSent(`Yes! ${HEC(g.c)} feels ${g.k}.`));}
    add(bbStars(GSC.filter((x,i)=>i<S.gi||(i===S.gi&&S.gfr===2)).length,3,1220,170));
  }else if(n===5){
    add(bbStars(S.stars,4,620,700));
    DET.forEach((d,r)=>{const x=50+DET_POS[r]*385,open=S.dopen.includes(r);
      add(pcardB(x,160,355,500,open?scene([[d.c,d.k]],null,300,330):`<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#E9E2FF;border-radius:20px">${B2.svg(d.hint,{style:'width:70%;height:70%'})}</div>`,{t:open?d.k:'',ok:open,on:!open&&S.dr===r&&S.dsaid,act:'d:'+r,id:'d'+r}));});
  }
}
function bbQ(){const n=SLIDES[S.slide].n;if(n===5){if(S.dr>=DET.length)return{t:'Great detective work!',k:'praise'};if(!S.dsaid)return{t:'Listen to the clue! What feeling is it?',k:'ask'};return{t:'Tap the card!',k:'ask'};}return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2&&t==='c')set({cur:k});
  if(n===5&&t==='d'){const r=+k;if(r!==S.dr||!S.dsaid||S.dopen.includes(r)){fire({t:'shake',sel:'#d'+r});return;}openCard(r);}
  if(n===7&&t==='rk')set({rk:k,rfr:0});
}
function onDone(m){}
function openCard(r){const d=DET[r];set({dopen:S.dopen.concat([r]),stars:S.stars+1,dsaid:0,dr:r+1});fire({t:'celebrate'});word('w_'+d.k);}
const DIA=[['alex','ok_isla'],['isla','feel_worried'],['alex','lookingfor'],['isla','mypicture'],['zoe','dontworry']];
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:'"Look at Isla. What can you see?"',q:1,f:()=>word('n_see'),m:'Give the child time to look and answer'},
    {l:'▶ Play the scene: Isla, Alex, Isla',f:()=>talk([['isla','where'],['alex','everything'],['isla','cantfind']])},
    {l:'One line',btns:[{t:'Isla: Oh! Where is my picture?',f:()=>sayL('isla','where')},{t:'Alex: Is everything OK, Isla?',q:1,f:()=>sayL('alex','everything')},{t:"Isla: I can't find it!",f:()=>sayL('isla','cantfind')}]},
    {l:'"What is Isla looking for?"',q:1,f:()=>word('n_lookfor')},
    {l:'"How do you think she feels?"',q:1,f:()=>word('n_how_isla')},
    {l:'If needed, two spoken choices: "Worried or excited?"',q:1,f:()=>word('n_wore')}];
  if(n===2){const nx=FEEL.find(f=>!S.shown.includes(f.k)),cur=S.cur&&FK[S.cur];return[
    {l:nx?`Show the next card: ${nx.k}`:'All six cards shown',hot:1,f:()=>{if(nx)set({shown:S.shown.concat([nx.k]),cur:nx.k});}},
    {l:'Or choose a card',btns:FEEL.map(f=>({t:f.k,on:S.cur===f.k,f:()=>set({shown:S.shown.includes(f.k)?S.shown:S.shown.concat([f.k]),cur:f.k})}))},
    ...(cur?[{l:`"${CARDQ[cur.k][0]}"`,f:()=>word('c1_'+cur.k)},{l:`"${CARDQ[cur.k][1]}"`,q:1,f:()=>word('c2_'+cur.k)},
      {l:`They said it ✓ show "${cur.k}"`,f:()=>{if(!S.lab.includes(cur.k))set({lab:S.lab.concat([cur.k])});fire({t:'celebrate'});}},
      {l:'Not yet: play the word, they try again',f:()=>word('w_'+cur.k)}]:[])];}
  if(n===3)return[
    {l:'One line at a time (pause where marked ⏸)',btns:DIA.map(([cc,k],i)=>({t:`${i===0?'⏸ ':''}${CH[cc].name}: ${LINES[k].t}`,on:S.ln===i,q:!!LINES[k].q,f:()=>{set({ln:i,fr:0});sayL(cc,k);}}))},
    {l:'⏸ Child answers as Isla: frame "I feel ___."',q:1,f:()=>set({fr:1})},
    {l:'They said it ✓ show "I feel worried."',f:()=>{set({fr:2});fire({t:'celebrate'});}},
    {l:'Not yet: Isla says it, they try again',f:()=>{set({fr:1});sayL('isla','feel_worried');}},
    {l:'Swap roles: "Now, ask me. Are you OK?"',q:1,f:()=>{set({fr:3});word('n_ask');}},
    {l:'You answer: "I feel excited!" (or press for Zoe)',f:()=>{set({fr:0});sayL('zoe','feel_excited');}}];
  if(n===4){const g=GSC[S.gi];return[
    {l:'Scene',btns:GSC.map((x,i)=>({t:`${'ABC'[i]}: ${CH[x.c].name}`,on:S.gi===i&&!S.fin,f:()=>{S.cast[4]=[x.c];S.expr[x.c]=x.k;set({gi:i,gfr:0,fin:0});}})).concat([{t:'Final turn: Alex',on:S.fin===1,f:()=>{S.cast[4]=['alex'];S.expr.alex='cold';set({gi:2,gfr:0,fin:1});}}])},
    ...(S.fin?[
      {l:'Isla asks: "Are you OK, Alex?"',q:1,f:()=>sayL('isla','ok_alex'),m:'The child answers as Alex'},
      {l:'Frame "I feel ___." (only if needed)',q:1,f:()=>set({gfr:1})},
      {l:'They said it ✓ show "I feel cold."',f:()=>{set({gfr:2});fire({t:'celebrate'});}},
      {l:'Not yet: Alex says it, they try again',f:()=>sayL('alex','feel_cold')}]:[
      {l:`"${g.q}"`,q:1,f:()=>word('gq'+S.gi)},
      {l:`Frame "${HEC(g.c)} feels ___." (only if needed)`,q:1,f:()=>set({gfr:1})},
      {l:`They said it ✓ expand: "Yes! ${HEC(g.c)} feels ${g.k}."`,f:()=>{set({gfr:2});fire({t:'celebrate'});word('m_'+HE(g.c)+'_'+g.k);}},
      {l:`No answer: two choices "${g.ch}"`,q:1,f:()=>word('gch'+S.gi)}])];}
  if(n===5){const d=DET[S.dr];return[
    {l:'"Welcome to Feeling Detective! Listen to my clue. What feeling is it?"',f:()=>talk([['narr','n_welcome'],['narr','n_listen']])},
    {l:'Round',btns:DET.map((x,i)=>({t:`${i+1}: ${x.k}`,on:S.dr===i,f:()=>set({dr:i,dsaid:0,dopen:S.dopen.filter(r=>r<i),stars:S.dopen.filter(r=>r<i).length})}))},
    ...(d?[
      {l:`Read the clue: "${LINES[d.clue].t}"`,q:1,f:()=>{set({dsaid:0});sayL(d.c,d.clue);},m:'Read it yourself, or press to play it'},
      {l:S.dsaid?`Unlocked: the child taps the card (or you press Open)`:`They said "${d.k}" ✓ unlock the card`,hot:1,f:()=>set({dsaid:1})},
      {l:'Open the card for them',f:()=>{if(!S.dsaid)set({dsaid:1});openCard(S.dr);}},
      {l:'Not yet: two spoken choices, then wait',btns:[{t:`▶ ${d.k}`,f:()=>word('w_'+d.k)},{t:'Read the clue again',f:()=>sayL(d.c,d.clue)}]}]:
      [{l:'All four found! ★',note:'Play again: choose round 1.'}])];}
  if(n===6)return[
    {l:'Part 1: "Let\'s help Isla. You start!"',q:1,f:()=>{set({part:1});word('n_help');},m:'The child asks "Are you OK?"'},
    {l:'Isla answers: "I feel worried."',f:()=>sayL('isla','feel_worried')},
    {l:'Part 2: Alex looks cold. "How does Alex feel?"',q:1,f:()=>{S.expr.alex='cold';set({part:2});word('n_how_alex');},m:'He feels cold. (Accept "Cold.")'},
    {l:'Alex: "I feel cold."',f:()=>sayL('alex','feel_cold')},
    {l:'Part 3: Zoe looks excited. "How does Zoe feel?"',q:1,f:()=>{S.expr.zoe='excited';set({part:3});word('n_how_zoe');},m:'She feels excited.'},
    {l:'Zoe: "I feel excited!"',f:()=>sayL('zoe','feel_excited')},
    {l:S.sup?'Hide the feeling pictures':'Show the six feeling pictures (optional help)',on:!!S.sup,f:()=>set({sup:S.sup?0:1})},
    {l:'Stretch: the child asks you "Are you OK?" You: "I feel excited!"',note:'Answer in your own voice, with a big smile.'}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Look at Isla. How does she feel?'],2:['listen','Look, listen and say the feeling.'],3:['listen','Are you OK? Say "I feel…"'],4:['talk','How do they feel? Tell me!'],5:['play','Feeling Detective! Listen, say, then tap.'],6:['talk',"Let's help Isla! You start."],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
