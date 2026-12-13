// SEARCH: An interactive online English lesson for young children: art supplies (paint, paper, chalk, yarn, glue, tape), What's this? This is ..., I need ... and I want ..., with a student screen and a floating teacher panel. Flashcards with audio, a picture-word matching game, an art table challenge, a recap and a goodbye slide.
const LESSON={id:'b1u2l1',title:"Art Supplies",num:1};
const SUP=['paint','paper','chalk','yarn','glue','tape'];
const OR={paint:'glue',glue:'paint',paper:'tape',tape:'paper',chalk:'yarn',yarn:'chalk'}; // "Paint or glue?" two-choice support
// q = a question, r = a meaningful answer (both start the "wait for the student" timer). f = the face shown while saying it.
// who:'narr' = a word in the narrator's voice (American English, no character).
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},
  lookart:{t:"Look! We're making art today.",f:'excited'},whatsee:{t:'What can you see?',q:1},iseepaint:{t:'I can see paint.'},
  whatsthis:{t:"What's this?",q:1},yourturn:{t:'Your turn. Ask me.',q:1},
  needpaper:{t:'I need paper to draw.',r:1},wantblue:{t:'I want blue paint.',r:1,f:'happy'},
  whatneed:{t:'What do you need?',q:1},whatwant:{t:'What do you want?',q:1},
  hereyou:{t:'Here you are.',f:'happy'},goodchoice:{t:'Good choice!',f:'happy'},
  readypic:{t:"Let's get ready to make a picture. What do you need?",q:1},
  lookwhat:{t:'Look what you can do!',f:'excited'},
  bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},
};
SUP.forEach(k=>{
  LINES['w_'+k]={t:k,who:'narr'};
  LINES['which_'+k]={t:`Which one is ${k}?`,q:1};
  LINES['this_'+k]={t:`This is ${k}.`,r:1};
  LINES['need_'+k]={t:`Yes, I need ${k}.`,r:1};
  LINES['want_'+k]={t:`I want ${k}.`,r:1};
  LINES['why_'+k]={t:`Why do you want ${k}?`,q:1};
  LINES['use_'+k]={t:`What will you use the ${k} for?`,q:1};
  LINES['or_'+k]={t:`${cap(k)} or ${OR[k]}?`,q:1};
});
const LINE_ORDER=['hello','lookart','whatsee','iseepaint','whatsthis',...SUP.map(k=>'this_'+k),'yourturn','needpaper','wantblue','whatneed','whatwant','hereyou','goodchoice','readypic','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla'],2:['isla'],3:['alex'],4:['zoe'],5:['leo'],6:['isla'],7:['zoe'],8:['isla'],9:['isla','alex','leo','zoe']};
const STATE0=()=>({hl:null,card:0,heard:[],lab:[],mode:'one',obj:null,reveal:false,hint:null,choice:null,hide:[],picked:[],frameOn:null,turn:'me',
  tray:SUP.slice(),words:shuffle(SUP),matched:[],lock:null,table:[],ask:false});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Check the sound: press a step and make sure the student hears it.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Welcome to the art table',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:1,
  say:'"Look! We\'re making art today." Pause. "What can you see?" Then model: "I can see paint."',does:'Points at something and names or describes it. One word is fine.',goal:'Names or tries to name at least one thing on the table.',
  br:[['Names one thing','React to it: "Yes, paint! I like paint." Light it up.'],['One word or a gesture','Accept it. "Yes! I can see paint." Point together.'],['No answer','Light up one object and model: "I can see paint." Then let them choose one.'],['Says another word','"Yes, I can see that too!" Don\'t add it to the list.']],
  tips:['No labels on this slide. Words come next.','You or the child can click an object to light it up.']},
 {n:2,title:'Meet the six art supplies',stage:'Stage 2 · Vocabulary · 4 min',min:4,slots:1,
  say:'For each card: play the word, point, say it. "Can you say it?" Then: "Say it again." Between cards: "Which one is paint?"',does:'Listens, points and says each word.',goal:'Names or finds all six, with support where needed.',
  br:[['Says it','"Yes! Paint." Next card, keep it brisk.'],['One sound or part of it','Say it once more slowly, then invite again. No drilling.'],['No answer','Play it again and point. Say it together.'],['Says another word','"That\'s a good word too. This one is glue."']],
  tips:['The word appears after the first listen, or when you show it.','No spelling. Listening and saying only.','"Which one is…?" shows all six without words.']},
 {n:3,title:"What's this?",stage:'Stage 3 · Language modeling · 4 min',min:4,slots:1,
  say:'Model with paint: "What\'s this? This is paint." Then a new one: "What\'s this?" Wait. Then swap: "Your turn. Ask me."',does:'Answers "This is ___." Then asks "What\'s this?"',goal:'Answers at least three: "This is ___." (aim for the full frame).',
  br:[['Says "This is paint."','"Yes, this is paint!" Show the words. Next object.'],['Says only "paint"','"Yes, this is paint." Invite the full phrase once, no pressure.'],['No answer','First sound ("p…") or two choices. Don\'t show the word yet.'],['Says another word','"Hmm, this is chalk. Look, it\'s white." Try the next one.']],
  tips:['The answer stays hidden until you show it. The picture stays visible while they speak.','Three or four objects is enough.']},
 {n:4,title:'I need it / I want it',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'"I need paper to draw." "I want blue paint." Then: "What do you need?" "What do you want?"',does:'Chooses an item and says "I need ___" or "I want ___."',goal:'Makes at least one spoken request.',
  br:[['Makes a request','Respond as a partner: "Here you are!" or "Good choice!"'],['Says only the item','"Paint? Yes, I need paint." Hand it over anyway.'],['No answer','Offer two pictures: "Paper or paint?"'],['Wants something else','Accept it: "Here you are!" Then come back to the art things.']],
  tips:['No grammar talk. Both frames stay visible.','Hide one frame to reduce support.','One frame said well is enough.']},
 {n:5,title:'Guided art supply practice',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Your turn first: "What\'s this?" (three objects). Then: "Your turn. Ask me." Answer "This is ___." End: "What do you want?"',does:'Answers, asks "What\'s this?" once, makes one choice.',goal:'A short exchange: asks or answers "What\'s this?" and names an item. A request if ready.',
  br:[['Asks you','Answer clearly: "This is tape." Let them pick the next one.'],['Doesn\'t ask','Point and whisper "What\'s…?" Then wait.'],['One word answer','Recast: "This is glue." Move on.'],['No answer','Two choices, then light up the right one.']],
  tips:['You control whose turn it is. Nothing moves on by itself.','"Mix up the tray" changes the places.']},
 {n:6,title:'Game: Art Supply Match',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'Light up a picture: "What\'s this?" Then: "Find the word." After each match: "What\'s this?"',does:'Says the word, drags it to the picture, then says "This is ___."',goal:'Says at least four matched items aloud. Dragging alone does not count.',
  br:[['Matches and says it','Tap Independent, Prompted or Modeled. The next word unlocks.'],['Matches but says nothing','"What\'s this?" Wait. Model if needed, then tap Modeled.'],['Drags to the wrong picture','It bounces back. "Look again. This is paper."'],['Can\'t read the word','Point to two words and say them. Reading is not the goal.']],
  tips:['After a match the words lock until you record the spoken answer (or press Skip).','The child can drag on screen, or tell you and you drag (or use the panel).','Four pairs is fine if time is short.']},
 {n:7,title:"Challenge: Let's get the art table ready",stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'"Let\'s get ready to make a picture. What do you need?" Follow their choice: "Why do you want paint?" or "Paint or glue?"',does:'Chooses three things and makes at least two requests: "I need ___." "I want ___."',goal:'At least two meaningful requests, and names what they chose.',
  br:[['Makes a request','Put it on the table: "Here you are!" Ask one follow-up.'],['Says only the item','"Yes, I need paint." Put it on the table.'],['Gives a reason','React to the meaning: "Paper to draw a cat? Cool idea!"'],['No answer','"Paint or glue?" Then a choice is fine.']],
  tips:['Not a game: no score, no speed, any three things.','Click an item on the table to take it off.']},
 {n:8,title:'Look what you can do!',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"You named the art supplies. You asked \'What\'s this?\' You asked for what you need!" Then one last object.',does:'Names one more thing and hears what they did well.',goal:'Celebrate what they said. Record the assessment below.',
  br:[['Names it alone','"You said that by yourself!"'],['Needs help','One short model, then celebrate the try.'],['Wants to show a real art thing','Let them show it and name it.']],
  tips:['Record independent, prompted or modeled below.']},
 {n:9,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment below if you didn\'t on the last slide.']},
];
const SKILLS=['Identifies four or more art supplies','Answers "What\'s this?" with "This is ___."','Asks "What\'s this?"','Makes a request with "I need ___" or "I want ___"'];
const WORD_LIST=SUP.concat(["What's this?",'This is ___.','I need ___.','I want ___.']);
const GUIDE=[['No answer','Give the first sound or two picture choices. Don\'t say the answer for them first.'],['Only one word ("paint")','Accept it and recast: "Yes, I need paint." Invite the full phrase once, no pressure.'],['An unexpected word or idea','React to what they mean. Accept an unlisted word naturally, then come back to the target.'],['Mispronounces a word','If you understood it, accept it. Say it back naturally.'],['Wants to show a real object','Great! Ask "What\'s this?" about it.']];
const RECAP=[{k:'paint',t:'Named art supplies'},{k:'ask',t:'Asked "What\'s this?"'},{k:'paper',t:'Asked for things'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Last object',btns:SUP.map(k=>({t:k,on:S.obj===k,f:()=>set({obj:k,reveal:false})}))},
  {l:`${N} asks "What's this?"`,q:1,f:()=>{if(!S.obj)set({obj:'yarn'});sayLine(c,'whatsthis');}},
  {l:'Show the words (after they say it)',f:()=>set({reveal:!S.reveal}),on:S.reveal}];

/* ---------- student screen ---------- */
function tableHtml(x,y,w){return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:34px;background:#C98B4E;border:5px solid #1A1A1A;border-radius:12px;z-index:2"></div>`+
  `<div style="position:absolute;left:${x+30}px;top:${y+34}px;width:22px;height:${640-y+100}px;background:#A86B34;border:5px solid #1A1A1A;border-top:0;z-index:1"></div><div style="position:absolute;left:${x+w-52}px;top:${y+34}px;width:22px;height:${640-y+100}px;background:#A86B34;border:5px solid #1A1A1A;border-top:0;z-index:1"></div>`;}
function easelHtml(x,y,w,inner){return `<div class="easel" style="left:${x}px;top:${y}px;width:${w}px;height:${w*1.2}px"><svg viewBox="0 0 200 240" aria-hidden="true"><path d="M60 230l30-200M140 230l-30-200M100 30v210" stroke="#1A1A1A" stroke-width="12" stroke-linecap="round"/><path d="M60 230l30-200M140 230l-30-200M100 30v210" stroke="#C98B4E" stroke-width="6" stroke-linecap="round"/><rect x="22" y="22" width="156" height="128" rx="6" fill="#fff" stroke="#1A1A1A" stroke-width="5"/><rect x="14" y="150" width="172" height="12" rx="4" fill="#A86B34" stroke="#1A1A1A" stroke-width="4"/></svg>${inner||''}</div>`;}
function renderSlide(n,add,makeFig,cast,nm){
  const act=k=>`data-act="obj:${k}"`;
  if(n===1){
    add(`<div class="room">${CSObj.room()}</div>`);
    add(`<div class="chalk" style="top:230px">Art time!</div>`);
    add(tableHtml(470,600,1080));
    SUP.forEach((k,i)=>add(objHtml(k,490+i*172,430,170,{hl:S.hl===k,attr:act(k)})));
    makeFig(cast[0],250,110,560,{pose:'art'});
  }else if(n===2){
    makeFig(cast[0],260,150,540);
    if(S.mode==='all'){
      add(`<div class="title" style="left:520px;text-align:left">Which one?</div>`);
      SUP.forEach((k,i)=>{const r=i<3?0:1,c=i%3;add(`<div class="tile${S.hl===k?' hl':''}" style="left:${560+c*320}px;top:${200+r*330}px;width:280px;height:280px" data-act="card:${k}">${CSObj.svg(k)}</div>`);});
    }else{
      const k=SUP[S.card],shown=S.heard.includes(k)||S.lab.includes(k);
      add(`<div class="fcard" style="left:600px;top:120px;width:620px;height:660px">${CSObj.svg(k)}<div class="lab${shown?' flip':' hide'}">${shown?T(k):'&nbsp;'}</div></div>`);
      add(spk(1170,90,'play'));
      add(`<div class="dots5" style="left:1280px;top:420px;flex-direction:column">${SUP.map((x,i)=>`<i class="${i===S.card?'on':(S.heard.includes(x)?'done':'')}"></i>`).join('')}</div>`);
    }
  }else if(n===3){
    makeFig(cast[0],300,150,560);
    add(frame("What's this?",640,130,{q:1}));
    if(S.obj){
      add(objHtml(S.obj,700,250,420,{card:1,h:400,pop:1}));
      const hintTxt=S.hint==='sound'?`This is <b>${T(S.obj.charAt(0))}…</b>`:`This is ${GAP}.`;
      add(frame(S.reveal?`This is ${T(S.obj)}.`:hintTxt,700,690,{a:S.reveal}));
      if(S.choice&&!S.reveal)S.choice.forEach((k,i)=>add(objHtml(k,1200,220+i*250,220,{card:1,h:220})));
    }
    if(S.ask)add(frame("What's…?",1170,690,{q:1}));
  }else if(n===4){
    makeFig(cast[0],270,150,540);
    const last=S.picked[S.picked.length-1];
    add(easelHtml(560,130,380));
    S.picked.forEach((k,i)=>add(objHtml(k,610+i*95,260+(i%2)*60,140,{z:4,pop:1,hl:k===last})));
    ['need','want'].forEach((f,i)=>{if(S.hide.includes(f))return;const filled=S.frameOn===f&&last;add(frame(filled?`I ${f} ${T(last)}.`:`I ${f} ${GAP}.`,1000,190+i*150,{a:!!filled}));});
    SUP.forEach((k,i)=>add(objHtml(k,520+i*170,640,150,{card:1,h:150,dim:S.picked.includes(k),attr:act(k)})));
  }else if(n===5){
    makeFig(cast[0],270,150,540);
    add(turnHtml(560,110));
    add(frame("What's this?",1080,104,{q:1,fs:50}));
    add(`<div style="position:absolute;left:560px;top:200px;width:960px;height:580px;background:#FFF8F1;border:6px solid #C98B4E;border-radius:40px;z-index:2"></div>`);
    S.tray.forEach((k,i)=>{const r=i<3?0:1,c=i%3;add(objHtml(k,610+c*310,230+r*270,230,{hl:S.hl===k,lab:S.lab.includes(k)?k:'',attr:act(k)}));});
  }else if(n===6){
    const lock=S.lock;
    add(`<div class="title" style="font-size:52px;top:100px">${lock?"What's this?":'Match the words!'}</div>`);
    SUP.forEach((k,i)=>{const m=S.matched.includes(k);add(`<div class="tile${S.hl===k?' hl':''}${m?' done':''}" style="left:${70+i*250}px;top:160px;width:210px;height:210px" data-drop="${k}" data-act="pic:${k}">${CSObj.svg(k)}${m?`<div class="tw">${T(k)}</div>`:''}</div>`);});
    S.words.forEach((k,i)=>{if(S.matched.includes(k))return;add(`<div class="tile word${lock?' dim':''}" id="wt_${k}" style="left:${330+i*205}px;top:660px;width:185px;height:100px;font-size:44px"${lock?'':` data-drag="${k}"`}>${T(k)}</div>`);});
    if(lock)add(frame(`This is ${GAP}.`,620,480,{}));
    add(`<div class="dots5" style="left:780px;top:800px">${SUP.map(k=>`<i class="${S.matched.includes(k)?'done':''}"></i>`).join('')}</div>`);
    makeFig(cast[0],140,110,300,{tag:false,z:1});
  }else if(n===7){
    add(`<div class="title" style="left:80px;text-align:left;font-size:54px">Let's get ready!</div>`);
    makeFig(cast[0],1370,150,500);
    add(tableHtml(60,540,950));
    [0,1,2].forEach(i=>{const k=S.table[i];add(`<div class="slot" style="left:${100+i*300}px;top:290px;width:260px;height:250px" data-drop="table">${k?'':'?'}</div>`);if(k)add(objHtml(k,120+i*300,300,220,{z:4,pop:1,attr:`data-act="off:${k}"`}));});
    add(`<div style="position:absolute;left:1035px;top:100px;width:150px;height:720px;background:#FFF8F1;border:5px solid #C98B4E;border-radius:30px;z-index:2"></div>`);
    SUP.forEach((k,i)=>{if(S.table.includes(k))return;add(objHtml(k,1050,112+i*118,120,{z:3,attr:`data-drag="${k}" ${act(k)}`}));});
  }else if(n===8){/* recap: drawn by the player */}
}
function afterRender(n){
  if(n===8&&S.obj){const ov=stage.querySelector('#ov');ov.insertAdjacentHTML('beforeend',objHtml(S.obj,640,590,200,{card:1,pop:1})+(S.reveal?frame(`This is ${T(S.obj)}.`,880,640,{a:1}):''));}
}

/* ---------- teacher panel ---------- */
function match(k){if(S.matched.includes(k))return;set({matched:S.matched.concat([k]),lock:k,hl:null});}
function place(k){if(S.table.includes(k)||S.table.length>=3)return;set({table:S.table.concat([k])});}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='obj')set({hl:S.hl===k?null:k});
  if(n===2){if(a.v==='play')word('w_'+SUP[S.card]);if(t==='card')set({hl:S.hl===k?null:k});}
  if(n===4&&t==='obj'&&!S.picked.includes(k))set({picked:S.picked.concat([k]),frameOn:null});
  if(n===5&&t==='obj')set({hl:S.hl===k?null:k});
  if(n===6){
    if(t==='pic')set({hl:S.hl===k?null:k});
    if(a.t==='drop'&&!S.lock){if(a.to===a.v)match(a.v);else fire({t:'shake',sel:'#wt_'+a.v});}
  }
  if(n===7){if(a.t==='drop'&&a.to==='table')place(a.v);else if(t==='obj')place(k);if(t==='off')set({table:S.table.filter(x=>x!==k)});}
}
function onDone(m){
  if(SLIDES[S.slide].n===2&&/^w_/.test(m.line)){const k=m.line.slice(2);if(!S.heard.includes(k))set({heard:S.heard.concat([k])});drawTeacher();}
}
function stepsFor(n,c,N){
  const ob=(list,isOn,f,o)=>list.map(k=>Object.assign({t:k,on:isOn(k),f:()=>f(k)},o||{}));
  if(n===1)return[
    {l:`${N}: "Look! We're making art today."`,f:()=>sayLine(c,'lookart')},
    {l:`${N} asks "What can you see?"`,q:1,f:()=>sayLine(c,'whatsee')},
    {l:'Light up what they pointed at (no words shown)',btns:ob(SUP,k=>S.hl===k,k=>set({hl:S.hl===k?null:k}))},
    {l:`Model one: ${N} "I can see paint."`,f:()=>{set({hl:'paint'});sayLine(c,'iseepaint');},m:'If needed'}];
  if(n===2){const k=SUP[S.card],all=S.mode==='all';return all?[
    {l:'Back to one card at a time',f:()=>set({mode:'one',hl:null})},
    {l:`${N} asks "Which one is …?"`,btns:SUP.map(x=>({t:x,q:1,f:()=>{set({hl:null});sayLine(c,'which_'+x);}}))},
    {l:'Light up the one they pointed at',btns:ob(SUP,x=>S.hl===x,x=>set({hl:S.hl===x?null:x}))},
    {l:'★ Stars',f:()=>fire({t:'celebrate'})}]:[
    {l:'Card',btns:SUP.map((x,i)=>({t:x,on:S.card===i,f:()=>set({card:i})}))},
    {l:`▶ Play "${k}"`,q:1,f:()=>word('w_'+k),m:'The word appears after this'},
    {l:S.heard.includes(k)||S.lab.includes(k)?'Hide the word':'Show the word now',f:()=>{if(S.heard.includes(k)||S.lab.includes(k))set({heard:S.heard.filter(x=>x!==k),lab:S.lab.filter(x=>x!==k)});else set({lab:S.lab.concat([k])});}},
    {l:S.card<5?`Next card: ${SUP[S.card+1]} →`:'Last card done',f:()=>{if(S.card<5)set({card:S.card+1});}},
    {l:'"Which one is …?" (all six, no words)',f:()=>set({mode:'all',hl:null})}];}
  if(n===3){const o=S.obj;return[
    {l:`Model with paint: ${N} "What's this? This is paint."`,f:()=>{set({obj:'paint',reveal:true,hint:null,choice:null});seqLines(c,['whatsthis','this_paint']);}},
    {l:'Choose the next object (answer stays hidden)',btns:ob(SUP,k=>o===k,k=>set({obj:k,reveal:false,hint:null,choice:null}))},
    {l:`${N} asks "What's this?"`,q:1,f:()=>{if(!o)set({obj:'paper'});sayLine(c,'whatsthis');}},
    {l:'Support: first sound',f:()=>set({hint:S.hint==='sound'?null:'sound'}),on:S.hint==='sound'},
    {l:'Support: two picture choices',f:()=>set({choice:S.choice?null:shuffle2(o||'paper',OR[o||'paper'])}),on:!!S.choice},
    {l:o?`Show "This is ${o}." (after they try)`:'Show the answer (pick an object first)',f:()=>{if(o)set({reveal:!S.reveal,hint:null,choice:null});},on:S.reveal},
    o?{l:`${N}: "This is ${o}."`,f:()=>{set({reveal:true,hint:null,choice:null});sayLine(c,'this_'+o);}}:{l:'(model line appears when an object is chosen)',note:''},
    {l:`Swap: ${N} "Your turn. Ask me." + cue card`,q:1,f:()=>{set({ask:true});sayLine(c,'yourturn');},on:!!S.ask}];}
  if(n===4){const last=S.picked[S.picked.length-1];return[
    {l:`${N} models: "I need paper to draw."`,f:()=>{set({picked:S.picked.includes('paper')?S.picked:S.picked.concat(['paper']),frameOn:'need'});sayLine(c,'needpaper');}},
    {l:`${N} models: "I want blue paint."`,f:()=>{set({picked:S.picked.includes('paint')?S.picked:S.picked.concat(['paint']),frameOn:'want'});sayLine(c,'wantblue');}},
    {l:'Clear the easel',f:()=>set({picked:[],frameOn:null})},
    {l:`${N} asks`,row:['whatneed','whatwant']},
    {l:'They chose (puts it on the easel)',btns:ob(SUP,k=>S.picked.includes(k),k=>set({picked:S.picked.includes(k)?S.picked.filter(x=>x!==k):S.picked.concat([k]),frameOn:null}))},
    {l:last?`Show the words (after they say it): "I need ${last}." / "I want ${last}."`:'Show the words (after they choose)',btns:last?[{t:`I need ${last}.`,on:S.frameOn==='need',f:()=>set({frameOn:S.frameOn==='need'?null:'need'})},{t:`I want ${last}.`,on:S.frameOn==='want',f:()=>set({frameOn:S.frameOn==='want'?null:'want'})}]:[]},
    {l:`${N} responds`,row:['hereyou','goodchoice'].concat(last?['need_'+last]:[])},
    {l:'Less support: hide a frame',btns:[{t:'Hide "I need"',on:S.hide.includes('need'),f:()=>set({hide:tog(S.hide,'need')})},{t:'Hide "I want"',on:S.hide.includes('want'),f:()=>set({hide:tog(S.hide,'want')})}]}];}
  if(n===5){const h=S.hl;return[
    {l:'Whose turn?',btns:[{t:"Teacher's turn",on:S.turn==='me',f:()=>set({turn:'me'})},{t:'Your turn',on:S.turn==='you',f:()=>set({turn:'you'})}]},
    {l:'Light up the object you\'re talking about',btns:ob(S.tray,k=>h===k,k=>set({hl:h===k?null:k}))},
    {l:`${N} asks "What's this?"`,q:1,f:()=>{set({turn:'me'});sayLine(c,'whatsthis');}},
    {l:`${N}: "Your turn. Ask me."`,q:1,f:()=>{set({turn:'you'});sayLine(c,'yourturn');}},
    h?{l:`They asked? ${N} answers "This is ${h}."`,f:()=>sayLine(c,'this_'+h)}:{l:'Answer (light up an object first)',note:''},
    {l:'Show the word (after they say it)',f:()=>{if(h)set({lab:tog(S.lab,h)});},on:!!h&&S.lab.includes(h)},
    {l:`End: ${N} "What do you want?"`,q:1,f:()=>sayLine(c,'whatwant')},
    {l:'Mix up the tray',f:()=>set({tray:shuffle(SUP),hl:null,lab:[]})}];}
  if(n===6){const L=S.lock,h=S.hl;return[
    {l:'Before dragging: light up a picture and ask',btns:ob(SUP.filter(k=>!S.matched.includes(k)),k=>h===k,k=>set({hl:h===k?null:k}))},
    {l:`${N} asks "What's this?"`,q:1,f:()=>sayLine(c,'whatsthis')},
    L?{l:`Matched ${L}! Did they say "This is ${L}."?`,btns:[{t:'Independent',hot:1,f:()=>{bump('i');set({lock:null});fire({t:'celebrate'});}},{t:'Prompted',f:()=>{bump('p');set({lock:null});fire({t:'celebrate'});}},{t:'Modeled',f:()=>{bump('m');set({lock:null});}},{t:'Skip',f:()=>set({lock:null})}]}
     :{l:'Waiting for a match (the child drags, or you match for them)',btns:ob(SUP.filter(k=>!S.matched.includes(k)),()=>false,k=>match(k))},
    L?{l:`${N} models "This is ${L}."`,f:()=>sayLine(c,'this_'+L),m:'Only if needed'}:{l:'Match count',note:`${S.matched.length} of 6 matched. Four is enough if time is short.`},
    {l:'Reset the game',f:()=>set({matched:[],lock:null,hl:null,words:shuffle(SUP)})}];}
  if(n===7){const last=S.table[S.table.length-1];return[
    {l:`${N}: "Let's get ready to make a picture. What do you need?"`,q:1,f:()=>sayLine(c,'readypic')},
    {l:'They asked for (puts it on the table)',btns:ob(SUP,k=>S.table.includes(k),k=>{if(S.table.includes(k))set({table:S.table.filter(x=>x!==k)});else place(k);})},
    {l:`${N} responds`,row:['hereyou','goodchoice'].concat(last?['need_'+last]:[])},
    last?{l:`Follow their choice (${last})`,row:['why_'+last,'use_'+last,'or_'+last]}:{l:'Follow-up questions appear after the first choice',note:''},
    {l:`${N} asks again`,row:['whatneed','whatwant']},
    {l:'Clear the table',f:()=>set({table:[]})}];}
  return[];
}
function bump(k){const t=tally[S.slide]||(tally[S.slide]={i:0,p:0,m:0});t[k]++;tallyLog.push({s:S.slide,k});saveT();}
