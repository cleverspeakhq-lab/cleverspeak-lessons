// SEARCH: An interactive online English lesson for young children: How are you? I'm happy, sad, tired, excited, fine, OK, good, great. Feeling faces, asking back, a Feeling Switch game where the child reacts to a friend's feeling, a How are you today? challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u1l2',title:"How Are You?",num:2};
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},helloiam:{t:"Hello! I'm {c}.",f:'happy'},name:{t:"What's your name?",q:1},
  how:{t:'How are you?',q:1},howtoday:{t:'How are you today?',q:1},hitoday:{t:'Hi! How are you today?',q:1,f:'happy'},
  whatyou:{t:'What about you?',q:1},why:{t:'Why?',q:1},
  happy:{t:"I'm happy!",r:1,f:'happy'},sad:{t:"I'm sad.",r:1,f:'sad'},tired:{t:"I'm tired.",r:1,f:'tired'},excited:{t:"I'm excited!",r:1,f:'excited'},
  fine:{t:"I'm fine.",r:1,f:'happy'},ok:{t:"I'm OK.",say:"I'm okay.",r:1,f:'ok'},good:{t:"I'm good.",r:1,f:'happy'},great:{t:"I'm great!",r:1,f:'excited'},
  bedtime:{t:"It's bedtime. I'm tired.",r:1,f:'tired'},birthday:{t:"It's my birthday. I'm excited!",r:1,f:'excited'},
  thatsgreat:{t:"That's great!",f:'happy'},ohtired:{t:"Oh, you're tired.",f:'ok'},
  ohsad:{t:"Oh, you're sad.",f:'sad'},sorry:{t:"I'm sorry.",f:'sad'},areyouok:{t:'Are you OK?',say:'Are you okay?',q:1,f:'ok'},tellme:{t:'Do you want to tell me?',q:1,f:'ok'},thanks:{t:'Thank you.',f:'happy'},
  lookwhat:{t:'Look what you can do!',f:'excited'},cool:{t:'Cool!',f:'excited'},wow:{t:'Wow!',f:'surprised'},
  bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},
  // narrator (American English)
  n_canyou:{t:'Can you say it?',q:1,who:'narr'},n_how:{t:'How are you today?',q:1,who:'narr'},n_askme:{t:'Ask me: How are you?',q:1,who:'narr'},
  n_listen:{t:'Listen to Alex!',who:'narr'},n_hownow:{t:'How are you now?',q:1,who:'narr'},
};
const LINE_ORDER=['hi','helloiam','how','howtoday','whatyou','why','happy','sad','tired','excited','fine','ok','good','great','thatsgreat','ohtired','ohsad','sorry','areyouok','tellme','thanks','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',name:'b1u1l1',how:'b1u1l1',fine:'b1u1l1',ok:'b1u1l1',good:'b1u1l1',great:'b1u1l1',thanks:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla'],2:['alex'],3:['zoe'],4:['leo'],5:['alex'],6:['isla'],7:['zoe'],8:['isla','alex','leo','zoe']};
const FEEL=['happy','sad','tired','excited'],FAMILIAR=['fine','ok','good','great'],CHOICES3=['happy','sad','tired','excited','fine','ok'];
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,showName:false,feel:null,ctx:null,pick:null,youFr:null,round:1,reacts:[],stars:0,hint:null});
const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from Lesson 1. Check it at the top.']},
 {n:1,title:'Welcome back',min:2,slots:1,say:'"Hi! It\'s good to see you. What\'s your name?" Then: "Let\'s remember. How are you?"',does:'Greets Isla, says their name, tries "I\'m fine."',
  br:[['Says only their name','"Hi, [name]! I\'m happy to see you." Continue.'],['Says "I forgot"','"That\'s okay. I\'m Isla. What\'s your name?" Model only if needed.'],['Says "I\'m fine."','"Great. You remember!" Move on, no drilling.']],
  tips:['A quick reminder, not the whole Lesson 1 again.']},
 {n:2,title:'How do you feel?',min:3,slots:1,say:'"Look at Alex. Alex is happy. Can you say happy?"',does:'Points first, then says the word.',
  br:[['Says the word','"Yes, happy! What makes Alex happy?" Accept an idea or a gesture.'],['Says another word','"Let\'s look at the face. Alex has a big smile. Happy." Try again, no "wrong".'],['Unsure','Give two spoken choices, then model the word.']],
  tips:['Accept pointing first, then invite speech.','Any character works: each one shows all four faces.']},
 {n:3,title:'Answering the question',min:4,slots:1,say:'Zoe asks. You model: "I\'m happy." "I\'m tired." "I\'m fine." Then: "How are you today?"',does:'Chooses an answer and says it.',
  br:[['"happy"','"I\'m happy. Nice! What about you?"'],['"fine"','"I\'m fine. That\'s a good answer too."'],['"I\'m good" / "I\'m great"','Accept it: "You\'re great! That\'s a good answer too." (No card needed.)'],['"I don\'t know"','"That\'s okay. Are you happy, tired, or somewhere in between?" Don\'t force it.'],['Something else','Acknowledge, then connect: "Oh, you played outside. Are you tired now?"']],
  tips:['A single word is fine first. Then gently expand.','Every card is a good answer. Highlight only what the student said.']},
 {n:4,title:'Ask me too',min:4,slots:1,say:'"I\'m excited today. What about you?" Then: "Ask me: How are you?"',does:'Asks "How are you?" and reacts to Leo.',
  br:[['Asks by themselves','Answer naturally: "I\'m good, thanks for asking!"'],['Repeats with help','"That\'s it. You asked me!" Then answer.'],['Doesn\'t ask','Point to Leo. Model only the first word: "How…"'],['After Leo says "I\'m tired."','"Oh, you\'re tired. Let\'s have a quiet moment."']],
  tips:['Pick Leo\'s answer below. Wait after he answers.','"What about you?" is an extra, not a must.']},
 {n:5,title:'Game: Feeling Switch',min:5,slots:1,say:'"Listen to Alex!"',does:'Reacts: "You\'re happy!" / "That\'s great!" / "Oh, you\'re tired." Then answers round 3.',
  br:[['Says "Good!"','"Yes, that\'s friendly. Can you tell me, \'That\'s great!\'?"'],['Repeats only the feeling','"You\'re happy. I heard you! Can you add \'That\'s great\'?"'],['Gives a different feeling','"You feel tired, and Alex feels happy. That\'s okay. We can feel differently."'],['Alex says "I\'m sad."','Any kind reaction counts: "Oh, you\'re sad." "I\'m sorry." "Are you OK?" "Do you want to tell me?"'],['Quiet','Show one or two reactions on screen. Let them choose aloud.']],
  tips:['No right or wrong for the student\'s own feeling.','Reward listening and a reaction that fits, not repeating or picking a card.','Use "More rounds" for sad, excited or great.']},
 {n:6,title:'Challenge: How are you today?',min:4,slots:1,say:'Very little. Let the character and the student talk.',does:'Answers, asks "How are you?", reacts.',
  br:[['"I\'m happy."','"What made you happy today?" If no answer, accept and go on.'],['"I\'m sad."','"I\'m sorry you\'re feeling sad. Would you like to tell me about it, or should we talk about something fun?" Respect the choice.'],['Asks "How are you?"','Pick a feeling below for the character, so the child can react.'],['Only answers','A gesture or a tiny cue to ask back. Cue card only if needed.']],
  tips:['No fixed script: pick any line below.','Ask "Why?" only if the student already gave a reason.','Goal: at least one question and one answer from the student.']},
 {n:7,title:'What can you say now?',min:3,slots:1,say:'"Today you told me how you feel. You asked me how I feel too. Well done!" Then: "How are you now?"',does:'One final answer, or picks a phrase to remember.',
  br:[['Answers alone','"You said that all by yourself!"'],['Needs help','Offer two choices. Celebrate the try.'],['Doesn\'t want to share','"That\'s okay. You can say \'I\'m OK\' or choose not to answer."']],
  tips:['Record below: independent, with help, or not yet.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment below if you didn\'t on the last slide.','Record what the student said without you saying it first.']},
];
const SKILLS=['Answers "How are you?" with a feeling or familiar response','Uses a simple feeling word','Asks "How are you?" or "What about you?"',"Listens and reacts to another person's answer",'Participates in a short exchange'];
const WORD_LIST=['happy','sad','tired','excited',"I'm fine / OK / good / great.",'How are you?','What about you?',"That's great!"];
const GUIDE=GUIDE_U1;
const RECAP=[{k:'check',t:'Told how you feel'},{k:'ask',t:'Asked "How are you?"'},{k:'check',t:'Reacted to a friend'}];
const RECAP_STEPS=(c,N)=>[
  {l:`${N}: "How are you?"`,q:1,f:()=>sayL(c,'how')},
  {l:'"How are you now?"',q:1,f:()=>word('n_hownow')},
  {l:'Light up what they said',btns:[...FEEL,...FAMILIAR].map(k=>({t:LINES[k].t,on:S.pick===k,f:()=>set({pick:S.pick===k?null:k})}))}];
// Possible reactions for the game. Any kind, fitting reaction counts.
function reactionsFor(f){if(f==='sad')return["Oh, you're sad.","I'm sorry.","Are you OK?"];if(f==='tired')return["Oh, you're tired."];if(FEEL.includes(f))return[`You're ${f}!`,"That's great!"];return["That's great!"];}

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);};
const fx=c=>(S.last[c]&&LINES[S.last[c]].f)||'happy';
const fcard=(k,c,x,y,w,h,o)=>bbCard(k,x,y,w,h,Object.assign({t:FEEL.includes(k)?k:`I'm ${WORDF(k)}.`,html:feelPic(k,c)},o||{}));
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL1);const c=cast[0];
  add(bbFig(face(c,S.pick&&FEEL_ART.includes(S.pick)?S.pick:fx(c)),40,860,560));
  add(litC(c,40,160,{fs:36}));
  RECAP.forEach((b,i)=>{const on=S.badges.includes(i);add(tcard(b.t,500+i*360,160,340,100,{fs:32,on,ok:on}));});
  [...FEEL,...FAMILIAR].forEach((k,i)=>add(fcard(k,c,500+(i%4)*265,295+Math.floor(i/4)*205,245,190,{on:S.pick===k,fs:30})));
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALL1);const c=cast[0];
  if(n===1){
    add(bbFig(face(c,fx(c)),80,860,600));
    add(litC(c,40,160));
    add(youBox(880,170,500,470,S.showName&&nm?nm:'You'));
  }else if(n===2){
    add(bbFig(face(c,S.feel||fx(c)),40,860,600));
    add(litC(c,40,160,{fs:36}));
    FEEL.forEach((k,i)=>add(fcard(k,c,520+(i%2)*440,255+Math.floor(i/2)*230,400,215,{on:S.feel===k,act:'f:'+k})));
  }else if(n===3){
    add(bbFig(face(c,S.pick&&FEEL_ART.includes(S.pick)?S.pick:fx(c)),40,860,600));
    add(litC(c,40,160,{fs:34}));
    CHOICES3.forEach((k,i)=>add(fcard(k,c,500+(i%3)*360,160+Math.floor(i/3)*275,330,255,{on:S.pick===k,act:'p:'+k})));
  }else if(n===4){
    add(bbFig(face(c,fx(c)),80,860,600));
    add(litC(c,40,160));
    add(youBox(880,170,500,470,nm||'You',{on:!!S.youFr}));
    if(S.youFr)add(bbSent('How…?'));
  }else if(n===5){
    add(bbFig(face(c,S.feel||fx(c)),60,860,600));
    add(litC(c,40,160));
    add(`<div style="position:absolute;left:640px;top:170px;z-index:4;padding:8px 28px;border-radius:99px;background:#FF8C1A;color:#fff;font:700 40px Fredoka,system-ui,sans-serif">${S.round>3?'Bonus round':'Round '+S.round}</div>`);
    add(tcard(S.round===3?'Listen and answer!':'Listen! Then say something kind.',640,260,820,130,{fs:48}));
    S.reacts.slice(0,3).forEach((r,i)=>add(tcard(r,640+i*280,420,260,120,{fs:34,on:true})));
    add(bbStars(S.stars,6,700,600));
  }else if(n===6){
    add(bbFig(face(c,fx(c)),80,860,600));
    add(litC(c,40,160));
    add(youBox(880,170,500,470,nm||'You'));
    if(S.hint)add(bbSent(LINES[S.hint].t));
  }
}
function bbQ(){return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2&&t==='f')set({feel:k});
  if(n===3&&t==='p')set({pick:k});
}
function onDone(m){}
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:`${N}: "Hello! I'm ${N}."`,f:()=>{wave(c);sayL(c,'helloiam');}},
    {l:`${N}: "What's your name?"`,q:1,f:()=>sayL(c,'name')},
    {l:S.name.trim()?`They said it ✓ show "${S.name.trim()}"`:'They said it ✓ (type their name at the top to show it)',f:()=>{set({showName:true});fire({t:'celebrate'});}},
    {l:`${N}: "How are you?"`,q:1,f:()=>sayL(c,'how')}];
  if(n===2)return[
    {l:`${N} feels… (card + face + line)`,btns:FEEL.map(k=>({t:k,on:S.feel===k&&!S.ctx,f:()=>{set({feel:k,ctx:null});sayL(c,k);}}))},
    {l:'"Can you say it?"',q:1,f:()=>word('n_canyou')},
    {l:'Why? A little story',btns:[{t:"It's bedtime. I'm tired.",on:S.ctx==='bedtime',f:()=>{set({feel:'tired',ctx:'bedtime'});sayL(c,'bedtime');}},{t:"It's my birthday. I'm excited!",on:S.ctx==='birthday',f:()=>{set({feel:'excited',ctx:'birthday'});sayL(c,'birthday');}}]},
    {l:'They said the word ✓',f:()=>fire({t:'celebrate'})},
    {l:'Lights off',f:()=>set({feel:null,ctx:null})}];
  if(n===3)return[
    {l:`${N}: "How are you?"`,q:1,f:()=>{set({pick:null});sayL(c,'how');}},
    {l:'You model one (lights the card)',btns:['happy','tired','fine'].map(k=>({t:LINES[k].t,on:S.pick===k,f:()=>set({pick:S.pick===k?null:k})}))},
    {l:`${N}: "How are you today?"`,q:1,f:()=>{set({pick:null});sayL(c,'howtoday');}},
    {l:'Light up what they said',btns:CHOICES3.map(k=>({t:FEEL.includes(k)?k:`I'm ${WORDF(k)}.`,on:S.pick===k,f:()=>set({pick:k})}))},
    {l:`Said "I'm good" / "I'm great" ✓ ${N}: "That's great!"`,f:()=>{set({pick:null});sayL(c,'thatsgreat');}}];
  if(n===4)return[
    {l:'"Ask me: How are you?"',q:1,f:()=>word('n_askme')},
    {l:`${N} answers`,btns:[...FEEL,...FAMILIAR].map(k=>({t:LINES[k].t,f:()=>sayL(c,k)}))},
    {l:`${N}: "What about you?"`,q:1,f:()=>sayL(c,'whatyou')},
    {l:`${N}: "Thank you."`,f:()=>sayL(c,'thanks')},
    {l:'Not yet: show "How…?" under the child',f:()=>set({youFr:S.youFr?null:1})}];
  if(n===5){const rd=(r,k)=>{set({round:r,feel:FEEL.includes(k)?k:null,reacts:[]});sayL(c,k);};return[
    {l:'"Listen to Alex!"',f:()=>word('n_listen')},
    {l:'Rounds',btns:[{t:'1: "I\'m happy!"',on:S.round===1,f:()=>rd(1,'happy')},{t:'2: "I\'m tired."',on:S.round===2,f:()=>rd(2,'tired')},{t:'3: "How are you?"',on:S.round===3,f:()=>rd(3,'how')}]},
    {l:'More rounds',btns:['sad','excited','great'].map(k=>({t:LINES[k].t,f:()=>rd(4,k)}))},
    {l:'A kind reaction ✓ Star!',f:()=>{set({stars:Math.min(6,S.stars+1)});fire({t:'celebrate'});}},
    {l:'Not yet: show a reaction, say it together',f:()=>set({reacts:reactionsFor(S.feel)})},
    {l:'New game (stars back to 0)',f:()=>set({stars:0,round:1,reacts:[],feel:null})}];}
  if(n===6)return[
    {l:`${N}: "Hi! How are you today?"`,q:1,f:()=>{wave(c);set({hint:null});sayL(c,'hitoday');}},
    {l:`When asked, ${N} answers`,btns:['excited','happy','tired','sad','fine','good','great'].map(k=>({t:LINES[k].t,f:()=>sayL(c,k)}))},
    {l:'Follow-ups (only if they fit)',btns:['whatyou','why','thatsgreat','thanks'].map(k=>({t:LINES[k].t,f:()=>sayL(c,k)}))},
    {l:'They asked back ✓',f:()=>fire({t:'celebrate'})},
    {l:'Not yet: show "How are you?"',f:()=>set({hint:S.hint?null:'how'})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Hello again! How are you?'],2:['listen','How does Alex feel? Say it!'],3:['listen','How are you today? Choose and say.'],4:['talk','Ask Leo: "How are you?"'],5:['play','Listen to Alex. Say something kind!'],6:['talk','How are you today? Talk with Isla!'],7:['review','Look what you can say now!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
