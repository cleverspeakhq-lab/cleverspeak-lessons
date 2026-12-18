// SEARCH: An interactive online English lesson for young children: classroom objects (notebook, desk, chair, pen, pencil, eraser, ruler), It's a… / It isn't a…, Is this a pen?, a Find It! game with playful mistakes the child corrects, a you're-the-teacher challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u1l4',title:"Let's Find It",num:4};
const OBJ=['notebook','desk','chair'];
const OBJ_ALL=['pen','pencil','eraser','ruler','notebook','desk','chair'];
const LINES={
  hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},
  remember:{t:'Do you remember this?',q:1},what:{t:'What is it?',q:1},whatthis:{t:'What is this?',q:1},
  letsfind:{t:"Today we're going to find things!",f:'excited'},
  noisnt:{t:"No, it isn't.",r:1},
  gotsomething:{t:"I've got something. What do you want to ask?",q:1,f:'excited'},
  foundit:{t:'You found it!',f:'excited'},howknow:{t:'How did you know?',q:1,f:'surprised'},
  youteacher:{t:"Now you're the teacher. Tell me what to find.",q:1,f:'happy'},
  isthisone:{t:'Is this the one?',q:1},right:{t:"You're right! I found the wrong thing.",f:'surprised'},
  lookwhat:{t:'You found the objects. You asked questions. You even helped me find the right thing!',f:'excited'},
  great:{t:'Great!',f:'happy'},cool:{t:'Cool!',f:'excited'},wow:{t:'Wow!',f:'surprised'},
  bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},
};
OBJ_ALL.forEach(k=>{
  LINES['its_'+k]={t:`It's ${AN(k)}.`,r:1,f:'happy'};
  LINES['isthis_'+k]={t:`Is this ${AN(k)}?`,q:1};
  LINES['isit_'+k]={t:`Is it ${AN(k)}?`,q:1};
  LINES['noisnt_'+k]={t:`No, it isn't ${AN(k)}.`,r:1};
  LINES['find_'+k]={t:`Find the ${W(k)}.`,q:1};
  LINES['w_'+k]={t:W(k),who:'narr'};
});
const LINE_ORDER=['hello','remember','what','whatthis','letsfind',...OBJ_ALL.map(k=>'its_'+k),'noisnt',...OBJ_ALL.map(k=>'isit_'+k),'gotsomething','foundit','howknow','youteacher','isthisone','right','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1',what:'b1u1l3',howknow:'b1u1l3'};
OBJ_ALL.forEach(k=>{SHARED_FROM['its_'+k]='b1u1l3';});
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['leo'],2:['isla'],3:['zoe'],4:['alex'],5:['isla'],6:['leo'],7:['isla'],8:['isla','alex','leo','zoe']};
const PAIR={pen:'pencil',pencil:'pen',eraser:'ruler',ruler:'eraser',notebook:'desk',desk:'chair',chair:'desk'};
const SETS=[['pencil','pen','ruler'],['eraser','pencil','notebook'],['desk','chair','notebook']];
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,obj:null,reveal:false,choice:null,mission:false,set:null,label:[],mode:'me',mystery:null,hint:false,target:null,mag:false,spot:false,stars:0});
const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Ready to find it?',min:2,slots:1,say:'"Hi, [name]! Do you remember this?" (show the pencil) Leo: "What is it?" Then: "Today we\'re going to find things!"',does:'Greets, names the pencil, joins the search.',
  br:[['Names it','"Yes, it\'s a pencil. Let\'s find more!"'],['Forgets','Show two choices, then move on.'],['Brings a real object','Use it as the first find! (The pen\'s text tool can write its name.)']],
  tips:['A quick reminder of Lesson 3, not a review.']},
 {n:2,title:"It's a… / It isn't a…",min:4,slots:1,say:'Light up the pencil: "Is this a pen?" "No, it isn\'t a pen. It\'s a pencil." Then the ruler: "It\'s a ruler."',does:'Listens and answers: yes, no, or the word.',
  br:[['Says yes to the wrong one','"Let\'s check. Is it a pen? No, it\'s a pencil." Keep it playful.'],['Says the word only','"A ruler. Yes, it\'s a ruler."'],['Unsure','Show two pictures side by side and compare.']],
  tips:['Two or three objects at a time. Light up the one you mean.','No grammar talk and no written rule.']},
 {n:3,title:'What is it?',min:4,slots:1,say:'Zoe: "What is it?" You: "It\'s a notebook." Show the desk. You: "Is it a chair?" Zoe: "No, it isn\'t. It\'s a desk."',does:'Asks or answers. Hears how "It isn\'t a…" helps.',
  br:[['Gets it right','"Yes, it\'s a chair!"'],['A fair mistake','"Good try. It isn\'t a chair. It\'s a desk." Repeat only if they want to.'],['Says only "no"','Expand: "No, it isn\'t a pen."']],
  tips:['They don\'t need to say "It isn\'t…" perfectly. Understanding is the goal.','The words appear only when you press "Show the words".']},
 {n:4,title:'Your turn to ask',min:4,slots:1,say:'"I\'ve got something. What do you want to ask?" They ask, you reveal: "It\'s a notebook." Then ask about one they choose.',does:'Asks "What is it?" and answers about an object they pick.',
  br:[['Asks by themselves','Answer clearly and let them choose the next object.'],['Needs a cue','Say "What…" and wait.'],['Asks a different question','Answer if you can, then back to the object.']],
  tips:['Pick your hidden object first. Only you can see it.','Wait for the question before you reveal.']},
 {n:5,title:'Game: Find It!',min:4,slots:1,say:'"Find the ruler." Then: "What is it?" Next round: name one wrong on purpose.',does:'Finds it, names it, can correct you: "It isn\'t a pen. It\'s a pencil."',
  br:[['Finds it','"You found it! How did you know?"'],['Points at another one','"That\'s a pencil. Can you find the ruler?"'],['Corrects you','Celebrate the correction! Ask how they knew.'],['Stuck','Light up the area as a clue, not the answer.']],
  tips:['Pointing is fine for finding. Then ask "What is it?" for the words.','Stars for listening, finding and correcting, not for clicking.']},
 {n:6,title:"Challenge: You're the teacher",min:4,slots:1,say:'"Now you\'re the teacher. Tell me what to find." Then pick the wrong one: "Is this a ruler?"',does:'Tells you what to find, checks, corrects you.',
  br:[['One-word instruction','Do it, then model naturally: "Find the ruler."'],['Corrects you','"You\'re right! I found the wrong thing."'],['Doesn\'t correct','A playful pause: "Is this the one?" Don\'t push for a sentence.']],
  tips:['Follow the child\'s lead. The mistake is a game, not a test.']},
 {n:7,title:'Look what you can do!',min:3,slots:1,say:'"You found the objects. You asked questions. You even helped me find the right thing!" Then: "What is this?"',does:'Names one last object, says what they can do.',
  br:[['Does it alone','"You did that by yourself!"'],['Needs help','One short model, then celebrate the try.'],['Wants to show a real object','Let them show it before goodbye.']],
  tips:['Record below whether they can ask, find and correct.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment below if you didn\'t on the last slide.','Record what the student said without you saying it first.']},
];
const SKILLS=['Recognizes notebook, desk, chair','Names an object: "It\'s a ___."','Understands "It isn\'t a ___."','Asks "What is it?"','Corrects a mistake: "It isn\'t a ___."'];
const WORD_LIST=OBJ.concat(['What is it?',"It's a ___.","It isn't a ___."]);
const GUIDE=GUIDE_U1;
const RECAP=[{k:'magnifier',t:'Found things'},{k:'ask',t:'Asked "What is it?"'},{k:'check',t:'Helped fix a mistake'}];
const RECAP_STEPS=(c,N)=>[
  {l:`${N}: "You found the objects. You asked questions…"`,f:()=>{set({badges:RECAP.map((b,i)=>i)});fire({t:'celebrate'});sayL(c,'lookwhat');}},
  {l:'Last object',btns:OBJ_ALL.map(k=>({t:W(k),on:S.obj===k,f:()=>set({obj:k,reveal:false})}))},
  {l:`${N}: "What is this?"`,q:1,f:()=>{if(!S.obj)set({obj:'chair'});sayL(c,'whatthis');}},
  {l:'They said it ✓ show the words',f:()=>{set({reveal:true});fire({t:'celebrate'});}}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);};
const seqL=(c,ks)=>ks.forEach((k,i)=>setTimeout(()=>sayL(c,k),i*1800));
const fx=c=>(S.last[c]&&LINES[S.last[c]].f)||'happy';
const WALLC='#F3F7EC';
const qbox=(x,y,w,h)=>`<div class="bbc" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#FFE8B0"><div class="pic" style="font:700 ${Math.round(h*.55)}px Fredoka,system-ui,sans-serif;color:#EF8A68">?</div></div>`;
const GPOS=OBJ_ALL.map((k,i)=>[520+(i%4)*265,250+Math.floor(i/4)*235]);
// The 7 objects on a board (game slides). Lit = the one being pointed at; spot = a yellow ring as a hint.
function board(add,o){OBJ_ALL.forEach((k,i)=>{const [x,y]=GPOS[i];
  if(o.spot===k)add(`<div class="bbspot" style="position:absolute;left:${x-18}px;top:${y-18}px;width:276px;height:251px;border:8px dashed #FFC83D;border-radius:44px;z-index:4"></div>`);
  add(bbCard(k,x,y,240,215,{t:S.label.includes(k)&&o.hl===k?W(k):'',on:o.hl===k,ok:o.ok===k,act:'o:'+k,id:'o_'+k}));});}
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALLC);const c=cast[0];
  add(bbFig(face(c,fx(c)),40,860,560));
  add(litC(c,40,160,{fs:30}));
  RECAP.forEach((b,i)=>{const on=S.badges.includes(i);add(tcard(b.t,500+i*360,270,340,100,{fs:32,on,ok:on}));});
  if(S.obj)add(bbCard(S.obj,830,400,300,290,{t:''}));
  if(S.obj&&S.reveal)add(bbSent(`It's ${AN(S.obj)}.`));
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALLC);const c=cast[0];
  add(bbFig(face(c,fx(c)),40,860,580));
  const big=t=>add(bbSent(t));
  if(n===1){
    add(litC(c,40,160,{fs:34}));
    if(S.obj&&!S.choice)add(bbCard(S.obj,640,255,400,400,{t:''}));
    if(S.choice)S.choice.forEach((k,i)=>add(bbCard(k,560+i*400,255,360,380,{t:W(k)})));
    if(S.reveal&&S.obj)big(`It's ${AN(S.obj)}.`);else if(S.mission)big('Let\'s find things!');
  }else if(n===2){
    add(litC(c,40,160,{fs:38}));
    const s3=S.set||SETS[0];
    s3.forEach((k,i)=>add(bbCard(k,520+i*340,240,310,330,{t:S.label.includes(k)?W(k):'',on:S.hl===k,act:'o:'+k})));
  }else if(n===3){
    add(litC(c,40,160,{fs:38}));
    if(S.obj&&!S.choice)add(bbCard(S.obj,640,190,420,420,{t:''}));
    if(S.choice)S.choice.forEach((k,i)=>add(bbCard(k,560+i*400,200,360,380,{t:W(k)})));
    if(S.reveal&&S.obj)big(`It's ${AN(S.obj)}.`);
  }else if(n===4){
    add(litC(c,40,160,{fs:30}));
    if(S.mode==='choose')OBJ_ALL.forEach((k,i)=>{const [x,y]=GPOS[i];add(bbCard(k,x,y+10,240,200,{t:'',on:S.hl===k,act:'o:'+k}));});
    else{if(S.reveal&&S.mystery)add(bbCard(S.mystery,640,260,400,400,{t:'',ok:true}));else add(qbox(640,260,400,400));
      if(S.reveal&&S.mystery)big(`It's ${AN(S.mystery)}.`);else if(S.hint)big('What…?');}
  }else if(n===5||n===6){
    add(litC(c,40,140,{fs:34}));
    board(add,{hl:S.hl,spot:S.spot?S.target:null,ok:n===5&&S.hl&&S.hl===S.target&&!S.mag?S.hl:null});
    if(n===5)add(bbStars(S.stars,6,1010,730));
  }
}
function bbQ(){const n=SLIDES[S.slide].n;return (n===5||n===6)&&S.target?{t:n===5?`Find the ${W(S.target)}.`:`You said: find the ${W(S.target)}.`,k:'ask'}:null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(t==='o'){if(n===5&&S.target&&k!==S.target&&!S.mag){set({hl:k});fire({t:'shake',sel:'#o_'+k});return;}set({hl:S.hl===k?null:k,mag:false});}
}
function onDone(m){}
function stepsFor0(n,c,N){
  const objBtns=(list,isOn,f)=>list.map(k=>({t:W(k),on:isOn(k),f:()=>f(k)}));
  if(n===1)return[
    {l:`${N}: "Hello!"`,f:()=>{wave(c);sayL(c,'hello');}},
    {l:'Show the object',btns:objBtns(['pencil','pen','eraser','ruler'],k=>S.obj===k,k=>{set({obj:k,reveal:false,choice:null,mission:false});sayL(c,'remember');})},
    {l:`${N}: "What is it?"`,q:1,f:()=>{if(!S.obj)set({obj:'pencil'});sayL(c,'what');}},
    {l:'They said it ✓ show the words',f:()=>{set({reveal:true,choice:null});fire({t:'celebrate'});}},
    {l:'Not yet: show two choices',f:()=>{const k=S.obj||'pencil';set({obj:k,choice:S.choice?null:shuffle2(k,PAIR[k])});}},
    {l:`${N}: "Today we're going to find things!"`,f:()=>{set({mission:true,reveal:false});sayL(c,'letsfind');}}];
  if(n===2){const s3=S.set||SETS[0],h=S.hl;return[
    {l:'Objects on screen',btns:SETS.map(s=>({t:s.map(W).join(', '),on:s3.join()===s.join(),f:()=>set({set:s,hl:null,label:[]})}))},
    {l:'Light up one and play the word',btns:objBtns(s3,k=>h===k,k=>{set({hl:k});word('w_'+k);})},
    {l:h?`${N} asks about the lit ${W(h)}`:'Light one up, then ask about it',btns:h?s3.map(k=>({t:`"Is this ${AN(k)}?"`,q:1,f:()=>sayL(c,'isthis_'+k)})):[]},
    {l:h?`${N} answers`:'(answers appear when one is lit)',btns:h?[{t:`It's ${AN(h)}.`,f:()=>{set({label:S.label.includes(h)?S.label:S.label.concat([h])});sayL(c,'its_'+h);}},
      ...s3.filter(k=>k!==h).map(k=>({t:`No, it isn't ${AN(k)}.`,f:()=>{set({label:S.label.includes(h)?S.label:S.label.concat([h])});seqL(c,['noisnt_'+k,'its_'+h]);}}))]:[]},
    {l:'Show the word (after they say it)',btns:objBtns(s3,k=>S.label.includes(k),k=>set({label:tog(S.label,k)}))}];}
  if(n===3){const o=S.obj;return[
    {l:'Choose the object (no words on screen)',btns:objBtns(OBJ_ALL,k=>o===k,k=>set({obj:k,reveal:false,choice:null}))},
    {l:`${N}: "What is it?"`,q:1,f:()=>{if(!o)set({obj:'notebook'});sayL(c,'what');}},
    {l:`${N} asks "Is it a …?"`,btns:OBJ_ALL.map(k=>({t:`Is it ${AN(k)}?`,q:1,f:()=>sayL(c,'isit_'+k)}))},
    {l:o?`${N}: "No, it isn't. It's ${AN(o)}."`:'Pick an object first',f:()=>{if(!o)return;set({reveal:true,choice:null});seqL(c,['noisnt','its_'+o]);}},
    {l:'They said it ✓ show the words',f:()=>{set({reveal:true,choice:null});fire({t:'celebrate'});}},
    {l:'Not yet: show two choices',f:()=>{const k=o||'notebook';set({obj:k,choice:S.choice?null:shuffle2(k,PAIR[k])});}}];}
  if(n===4)return[
    {l:'Your hidden object (only you see this)',btns:objBtns(OBJ_ALL,k=>S.mode==='me'&&S.mystery===k,k=>set({mode:'me',mystery:k,reveal:false}))},
    {l:`${N}: "I've got something. What do you want to ask?"`,f:()=>{set({mode:'me'});sayL(c,'gotsomething');}},
    {l:S.mystery?`They asked ✓ reveal "It's ${AN(S.mystery)}."`:'They asked ✓ reveal (pick the object first)',f:()=>{if(S.mystery){set({mode:'me',reveal:true,hint:false});fire({t:'celebrate'});}}},
    {l:'Not yet: show "What…?"',f:()=>set({hint:!S.hint})},
    {l:'Now you ask: show all the objects',f:()=>set({mode:S.mode==='choose'?'me':'choose',hl:null,hint:false}),on:S.mode==='choose'},
    {l:`${N}: "What is it?"`,q:1,f:()=>sayL(c,'what')}];
  if(n===5){const t=S.target,h=S.hl;return[
    {l:'Give a clue: "Find the …"',btns:[{t:'Random',f:()=>{const k=pick(OBJ_ALL.filter(x=>x!==t));set({target:k,hl:null,mag:false,spot:false});word('w_'+k);}}].concat(OBJ_ALL.map(k=>({t:W(k),on:t===k,f:()=>{set({target:k,hl:null,mag:false,spot:false});word('w_'+k);}})))},
    {l:'They pointed at',btns:objBtns(OBJ_ALL,k=>h===k&&!S.mag,k=>set({hl:h===k&&!S.mag?null:k,mag:false}))},
    {l:`Found it ✓ ${N}: "You found it!" + star`,f:()=>{set({hl:t,mag:false,stars:Math.min(6,S.stars+1)});fire({t:'celebrate'});sayL(c,'foundit');}},
    {l:`${N}: "What is it?"`,q:1,f:()=>sayL(c,'what')},
    {l:'Show the word (after they say it)',f:()=>{if(h)set({label:tog(S.label,h)});},on:!!h&&S.label.includes(h)},
    {l:h?`Playful mistake: ${N} says the wrong word for the ${W(h)}`:'Playful mistake (after they find one)',btns:h?OBJ_ALL.filter(k=>k!==h).map(k=>({t:`"It's ${AN(k)}!"`,f:()=>{set({mag:true});sayL(c,'its_'+k);}})):[]},
    {l:'Not yet: light up the area',f:()=>{if(t)set({spot:!S.spot});}},
    {l:`${N} reacts`,row:['howknow','foundit']}];}
  if(n===6){const t=S.target,h=S.hl;return[
    {l:`${N}: "Now you're the teacher. Tell me what to find."`,f:()=>sayL(c,'youteacher')},
    {l:'They asked you to find',btns:objBtns(OBJ_ALL,k=>t===k,k=>set({target:t===k?null:k,hl:null,mag:false}))},
    {l:t?`${N} points at the wrong one: "Is this ${AN(t)}?"`:'Choose what they asked for first',btns:t?OBJ_ALL.filter(k=>k!==t).map(k=>({t:W(k),on:h===k,f:()=>{set({hl:k,mag:true});sayL(c,'isthis_'+t);}})):[]},
    {l:`${N}: "Is this the one?"`,q:1,f:()=>sayL(c,'isthisone')},
    {l:t?`They corrected ✓ ${N} finds the ${W(t)}`:'They corrected ✓ (choose the word first)',f:()=>{if(!t)return;set({hl:t,mag:false});fire({t:'celebrate'});sayL(c,'right');}},
    {l:'Show the word',f:()=>{if(h)set({label:tog(S.label,h)});},on:!!h&&S.label.includes(h)}];}
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Do you remember this? What is it?'],2:['listen',"Is this a pen? Yes or no?"],3:['listen',"What is it? It's a… It isn't a…"],4:['talk','Ask "What is it?" Then you answer!'],5:['play','Find it! Then say what it is.'],6:['talk',"You're the teacher! Tell me what to find."],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
