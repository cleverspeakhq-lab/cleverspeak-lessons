// SEARCH: An interactive online English lesson for young children: family words (mother, father, brother, sister, grandmother, grandfather), Who's this? This is my mother., a family picture, a Family Picture Detective game where naming the person earns a star, a meet-my-people challenge with pretend or real people, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u4l1',title:"My Family",num:1};
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  whosthis:{t:"Who's this?",q:1},look:{t:'Look!',f:'excited'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_whocan:{t:'Who can you see?',q:1,who:'narr'},n_whosthis:{t:"Who's this?",q:1,who:'narr'},n_tell:{t:'Tell me about your picture.',q:1,who:'narr'},
};
FAM.forEach(k=>{
  LINES['this_'+k]={t:`This is my ${k}.`,r:1,f:'happy'};LINES['yes_'+k]={t:`Yes! This is my ${k}.`,f:'excited'};
  LINES['w_'+k]={t:k,who:'narr'};LINES['find_'+k]={t:`Find the ${k}.`,q:1,who:'narr'};LINES['m_'+k]={t:`This is my ${k}.`,who:'narr'};
});
const LINE_ORDER=['hello','whosthis','this_mother','this_grandfather','look','wow','cool','great','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla'],2:['zoe'],3:['alex'],4:['leo'],5:['isla'],6:['zoe'],7:['alex'],8:['isla','alex','leo','zoe']};
const OWNERS=['you','isla','alex','leo','zoe'];
const STATE0=()=>({cap:null,hl:null,lit:null,quiz:0,rv:0,wfam:'leo',dfam:pick(ORDER),clue:null,res:null,said:[],fr:0,pair:['mother','father'],who:'mother',wfr:0,
  pos:shuffle(FAM),open:null,found:[],dclue:null,mine:[],owner:'you',intro:[],rp:['mother','father'],rfr:0});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Welcome home',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'Isla\'s family photo. "Who can you see?" Accept pointing, names or short answers. Isla can say "This is my mother."',does:'Points, names a person or a friend.',goal:'Curious about the family picture.',
  br:[['Says "Isla"','"Yes! Isla is at home."'],['Says "mom" or "grandma"','"Yes! Mother. Grandmother."'],['Points','Light up that person and play the word.'],['No answer','Light up one person at a time.']],
  tips:['Don\'t teach yet. Just meet the people.']},
 {n:2,title:'Family words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Play each word (words show). Then mix it up: "Find the grandfather." The words hide, so the child must listen. They find the person and say the word.',does:'Listens, finds the person and names them.',goal:'Recognizes and says the six family words.',
  br:[['Finds it and says it','"Yes! Grandfather!" Next clue.'],['Finds it, says nothing','"Who\'s this?" Wait for the word.'],['Finds the wrong one','"That\'s the father. Find the grandfather."'],['Says "grandpa" / "mom"','"Yes! Grandfather." Accept it and model.']],
  tips:['Families are all different. These are just pictures.']},
 {n:3,title:'This is my…',stage:'Stage 3 · Language model · 4 min',min:4,slots:1,
  say:'Alex shows his family: "This is my mother." "This is my father." Then the child completes the sentence with a picture choice: "This is my ___."',does:'Chooses a picture and says "This is my ___."',goal:'Hears and says "This is my ___."',
  br:[['Says "Mother."','"This is my mother!" Show the full frame.'],['Says the full sentence','Celebrate. New pair.'],['Taps a picture only','"This is my…?" Wait.'],['No answer','Model once with the frame, then offer the choice again.']],
  tips:['Model two examples only, then hand it over.']},
 {n:4,title:"Who's this?",stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'A parent appears. Leo: "Who\'s this?" The child answers. Then swap: the child asks and Leo answers. Switch to another friend\'s family to keep it fresh.',does:'Answers, then asks "Who\'s this?"',goal:'Asks and answers "Who\'s this?"',
  br:[['Says "Grandma."','"Yes, this is my grandmother!" Accept it, model the target.'],['Says "This is grandmother."','"Yes! This is my grandmother."'],['Asks "Who\'s this?"','Leo answers at once. Praise the question.'],['No answer','Show the frame. Give two choices.']],
  tips:['Take both roles. Accept natural wording while you model.']},
 {n:5,title:'Family Picture Detective',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'Give a clue: "Find the grandmother." The child opens a window. Ask "Who\'s this?" Naming the person earns the star.',does:'Opens a window and names who they find.',goal:'Understands a family word and names the person.',
  rules:'Rule: name the person to get the star.',
  br:[['Finds the right one and names them','Star! Next clue.'],['Opens the wrong window','"Who\'s this?" They name that person too. Then "Find the…" again.'],['Opens it, says nothing','"Who\'s this?" Wait. No words, no star.'],['Says "grandma"','Accept it: "Yes, the grandmother!" Star.']],
  tips:['Every opened window is a speaking chance, right or wrong.','6 stars finishes the game.']},
 {n:6,title:'Meet My People',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'The child chooses whose picture: their own pretend picture or a Cleverspeak friend\'s. They put people in and introduce two: "This is my…" Ask "Who\'s this?" about one.',does:'Chooses people and introduces two of them.',goal:'Introduces two people by choice. Real family is never required.',
  br:[['Introduces someone','"Wow! Who\'s this?" (point to another)'],['Picks a friend\'s family','Great. They speak as that friend.'],['Asks you "Who\'s this?"','Answer about your pretend picture.'],['Seems unsure about family','Switch to a friend\'s picture or pretend people.']],
  tips:['Never ask for a real family or a photo.','Any people are fine. No right picture.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"Who\'s this?" The child names two people. Then they ask you one "Who\'s this?" Praise introducing people and asking a question.',does:'Names two people and asks one question.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the communication, not the family details.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes the six family words','Names a person: "mother", "grandfather"…','Says "This is my ___."','Asks "Who\'s this?"','Introduces two people in the challenge'];
const WORD_LIST=FAM.concat(["Who's this?",'This is my ___.']);
const GUIDE=GUIDE_U4;
const RECAP=[{k:'picture',t:'Named people'},{k:'mother',t:'Said "This is my…"'},{k:'ask',t:'Asked "Who\'s this?"'}];
const RECAP_STEPS=(c,N)=>[
  {l:`${N} points: "Who's this?"`,btns:S.rp.map(k=>({t:k,q:1,f:()=>{set({hl:k,rfr:1});sayL(c,'whosthis');}}))},
  {l:'Frame',btns:[{t:'Hide',on:!S.rfr,f:()=>set({rfr:0})},{t:'"This is my ___."',on:S.rfr===1,f:()=>set({rfr:1})},{t:'"Who\'s this?"',on:S.rfr===2,f:()=>set({rfr:2,hl:null})}]},
  {l:'Child asks you: show the question frame',f:()=>set({rfr:2,hl:null})},
  {l:'Swap the two',f:()=>set({rp:S.rp.slice().reverse(),hl:null,rfr:0})}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
// A plain room: soft wall, wooden floor. Nothing busy behind the picture.
function room(add){add(`<div style="position:absolute;inset:0;background:#FFF4E6"></div><div style="position:absolute;left:0;right:0;top:700px;bottom:0;background:repeating-linear-gradient(90deg,#E3B27A 0 160px,#D9A56C 160px 320px);border-top:6px solid #1A1A1A"></div>`);}
// A person card: picture + word (hidden in a quiz).
function pcard(k,fam,x,y,w,h,o){o=o||{};return `<div class="bbc${o.on?' on':''}${o.ok?' ok':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.act?` data-act="${o.act}"`:''}${o.id?` id="${o.id}"`:''}>${o.num?`<div class="num">${o.num}</div>`:''}${o.ok?'<div class="tick">✓</div>':''}<div class="pic">${personArt(k,fam)}</div><div class="lab${o.hid?' hid':''}"${o.fs?` style="font-size:${o.fs}px"`:''}>${T(k)}</div></div>`;}
const isMine=k=>/^(this|yes)_/.test(k||'');
function recapStage(add,makeFig,cast,nm){
  room(add);
  add(bbFig(face(cast[0],'excited'),40,860,560));
  add(`<div class="fframe" style="left:420px;top:170px;width:900px;height:460px"><div class="in"></div></div>`);
  S.rp.forEach((k,i)=>add(pp(k,480+i*420,220,360,{fam:cast[0],hl:S.hl===k,attr:`data-act="p:${k}"`})));
  if(S.rfr===1&&S.hl)add(bbBub('whosthis',330,150,{fs:40,tx:60,cls:S.lit==='whosthis'?'on':''}));
  if(S.rfr===1)add(bbSent(`This is my ${GAP}.`));
  if(S.rfr===2)add(bbSent("Who's this?"));
}
// Detective house: six windows with curtains.
const WIN=Array.from({length:6},(_,i)=>({x:330+(i%3)*250,y:350+Math.floor(i/3)*200}));
function house(add){
  add(`<svg style="position:absolute;left:260px;top:140px;width:900px;height:680px;z-index:2" viewBox="0 0 900 680"><path d="M40 200L450 10l410 190z" fill="#E5533A" stroke="#1A1A1A" stroke-width="8" stroke-linejoin="round"/><rect x="70" y="190" width="760" height="480" fill="#FFE8B0" stroke="#1A1A1A" stroke-width="8"/><circle cx="450" cy="130" r="36" fill="#BFE2FF" stroke="#1A1A1A" stroke-width="6"/></svg>`);
  WIN.forEach((w,i)=>{const k=S.pos[i],open=S.open===i||S.found.includes(k);
    add(`<div style="position:absolute;left:${w.x}px;top:${w.y}px;width:200px;height:180px;z-index:3;background:#BFE2FF;border:6px solid #1A1A1A;border-radius:14px;overflow:hidden;cursor:pointer" data-act="w:${i}" id="w_${i}">
      ${open?`<div class="pp" style="left:25px;top:8px;width:150px;height:150px${S.found.includes(k)?';filter:drop-shadow(0 0 10px #29965C)':''}">${personArt(k,S.dfam)}</div>`:''}
      <div style="position:absolute;left:0;top:0;bottom:0;width:${open?16:102}px;background:#FF8FB8;border-right:5px solid #1A1A1A;transition:width .6s"></div>
      <div style="position:absolute;right:0;top:0;bottom:0;width:${open?16:102}px;background:#FF8FB8;border-left:5px solid #1A1A1A;transition:width .6s"></div></div>`);
    if(S.found.includes(k))add(`<div style="position:absolute;left:${w.x+150}px;top:${w.y-20}px;width:64px;height:64px;z-index:5">${STAR}</div>`);});
}
function renderSlide(n,add,makeFig,cast,nm){
  room(add);
  if(n===1){
    add(photo('isla',60,180,1000,{hl:S.hl,act:1,tl:"Isla's family"}));
    add(bbFig(face(cast[0],'excited'),1230,860,620));
    add(isMine(S.lit)?bbBub(S.lit,1090,150,{fs:40,r:1,tx:120,cls:'on'}):bbBub('n_family',1090,150,{fs:40,r:1,tx:120,t:'This is my family!'}));
  }else if(n===2){
    FAM.forEach((k,i)=>add(pcard(k,cast[0],50+(i%3)*380,160+Math.floor(i/3)*350,350,320,{num:i+1,on:S.hl===k,ok:S.res===k,id:'c_'+k,act:'c:'+k,hid:S.quiz&&!(S.res===k&&S.rv)})));
    add(bbFig(face(cast[0],'happy'),1250,880,600));
  }else if(n===3){
    add(bbFig(face(cast[0],'excited'),30,860,560));
    add(photo(cast[0],330,190,820,{hl:S.fr===1?null:S.hl,act:1,tl:CH[cast[0]].name+"'s family"}));
    if(isMine(S.lit))add(bbBub(S.lit,40,150,{fs:36,tx:80,cls:'on'}));
    if(S.fr===1)S.pair.forEach((k,i)=>add(pcard(k,cast[0],1210,170+i*270,340,250,{num:i+1,fs:38,act:'ch:'+k,on:S.hl===k})));
    if(S.fr===1)add(bbSent(S.hl?`This is my ${S.hl}.`:`This is my ${GAP}.`));
    else if(S.fr===2&&S.hl)add(bbSent(`This is my ${S.hl}.`));
    else if(S.hl&&S.hl!=='self')add(bbSent(`This is my ${S.hl}.`));
  }else if(n===4){
    add(`<div class="fframe" style="left:330px;top:170px;width:560px;height:500px"><div class="in"></div></div>`);
    add(pp(S.who,420,230,380,{fam:cast[0],pop:'who'+S.who+cast[0]+S.slide}));
    add(bbFig(face(cast[0],S.wfr===2?'excited':'happy'),1180,860,600));
    if(isMine(S.lit))add(bbBub(S.lit,930,150,{fs:40,r:1,tx:150,cls:'on'}));
    else if(S.wfr===1&&S.lit!=='ask')add(bbBub('whosthis',1000,150,{fs:44,r:1,tx:150,cls:S.lit==='whosthis'?'on':''}));
    if(S.wfr===1)add(bbSent(S.lit==='ask'?"Who's this?":`This is my ${GAP}.`));
    if(S.wfr===2)add(bbSent(`This is my ${S.who}.`));
  }else if(n===5){
    house(add);
    add(bbStars(S.found.length,6,1100,150));
    add(bbFig(face(cast[0],S.open!=null?'surprised':'happy'),1250,860,540));
    if(S.open!=null)add(bbBub('whosthis',1200,260,{fs:44,tx:80}));
  }else if(n===6){
    const own=S.owner==='you'?(nm?nm+"'s picture":'My picture'):CH[S.owner].name+"'s picture";
    add(`<div class="fframe" style="left:50px;top:180px;width:1020px;height:380px"><div class="tl">${T(own)}</div><div class="in"></div></div>`);
    const ff=S.owner==='you'?null:S.owner;
    S.mine.forEach((k,i)=>add(pp(k,100+i*240,230,220,{fam:ff,hl:S.hl===k,ok:S.intro.includes(k),pop:'mine'+k,attr:`data-act="rm:${k}"`})));
    if(!S.mine.length)add(`<div style="position:absolute;left:300px;top:330px;font:700 56px Fredoka,system-ui,sans-serif;color:#C98B4E;z-index:4;pointer-events:none">Choose your people!</div>`);
    FAM.forEach((k,i)=>add(pp(k,60+i*170,580,150,{fam:ff,dim:S.mine.includes(k),attr:`data-act="add:${k}"`})));
    add(bbFig(face(S.owner==='you'?cast[0]:S.owner,'happy'),1200,740,580));
    add(`<div class="bbsay">You can say:${['This is my mother.',"Who's this?",'This is my brother.'].map(t=>`<span>${T(t)}</span>`).join('')}</div>`);
  }
}
// The line that is playing lights its bubble (S.lit); S.hl stays the person that is lit up.
function sayL(c,k){set({lit:k});sayLine(c,k,{nb:1});}
// A listening clue shows in the top bar, never over the picture.
function bbQ(){const n=SLIDES[S.slide].n;const k=n===2?S.clue:n===5?S.dclue:null;return k?{t:`Find the ${k}.`,k:'ask'}:null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='p'){set({hl:k});if(k!=='self')word('w_'+k);}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else{set({hl:k});word('w_'+k);}}
  if(n===3&&t==='p'&&k!=='self')set({hl:k});
  if(n===3&&t==='ch')set({hl:k});
  if(n===5&&t==='w'){const i=+k;if(!S.found.includes(S.pos[i]))set({open:i});}
  if(n===6){if(t==='add'&&!S.mine.includes(k)&&S.mine.length<4)set({mine:S.mine.concat([k])});if(t==='rm')set({mine:S.mine.filter(x=>x!==k),intro:S.intro.filter(x=>x!==k)});if(t==='p')set({hl:k});}
  if(n===7&&t==='p')set({hl:k});
}
function onDone(m){}
function newClue(){const left=FAM.filter(k=>!S.found.includes(k));if(!left.length)return;const k=pick(left);set({dclue:k,open:null});word('find_'+k);}
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:'You ask "Who can you see?"',q:1,f:()=>word('n_whocan'),m:'Accept names, pointing, anything'},
    {l:`${N}: "Look!"`,f:()=>sayL(c,'look')},
    {l:'Light up a person and play the word',btns:PARENTS.map(k=>({t:'▶ '+k,on:S.hl===k,f:()=>{set({hl:k});word('w_'+k);}})).concat([{t:'Isla',on:S.hl==='self',f:()=>set({hl:'self'})}])},
    {l:`${N}: "This is my mother." / "This is my father."`,btns:PARENTS.map(k=>({t:`my ${k}`,f:()=>{set({hl:k});sayL(c,'this_'+k);}}))},
    {l:'Lights off',f:()=>set({hl:null})}];
  if(n===2)return[
    {l:'Play a word (lights it up)',btns:FAM.map(k=>({t:'▶ '+k,on:S.hl===k,f:()=>{set({hl:k,clue:null,quiz:0});word('w_'+k);}}))},
    {l:'Mix it up: "Find the …"',btns:[{t:'Random',hot:1,f:()=>{const k=pick(FAM.filter(x=>x!==S.res));set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}}].concat(FAM.map(k=>({t:k,on:S.clue===k,q:1,f:()=>{set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}})))},
    {l:S.clue?`Waiting: the clue is "${S.clue}"`:S.res?`Found: ${S.res} ✓ Now they say it`:'Give a clue',note:S.res?'"Who\'s this?" Wait for the word.':'Wrong taps shake. Replay the clue if needed.'},
    {l:'"Who\'s this?"',q:1,f:()=>word('n_whosthis')},
    {l:'They said it ✓ show the word',f:()=>{if(S.res){set({rv:1});word('w_'+S.res);}}},
    {l:'Replay the clue',f:()=>{if(S.clue)word('find_'+S.clue);}},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3)return[
    {l:`${N} models (lights up the person)`,btns:PARENTS.map(k=>({t:`my ${k}`,on:S.hl===k&&!S.fr,f:()=>{set({hl:k,fr:0});sayL(c,'this_'+k);}}))},
    {l:'Child\'s turn: two pictures to choose from + "This is my ___."',f:()=>{set({pair:shuffle(PARENTS),fr:1,hl:null});}},
    {l:'They chose one and said it: show the full sentence',f:()=>{if(!S.hl)set({hl:S.pair[0]});set({fr:2});},m:S.hl?`"This is my ${S.hl}."`:''},
    {l:'Not yet: model once and let them try again',f:()=>{const k=S.hl||S.pair[0];set({hl:k,fr:1});word('m_'+k);}},
    {l:'Hide the frame',f:()=>set({fr:0,hl:null})}];
  if(n===4)return[
    {l:'Whose family? (the friend on screen changes)',btns:ORDER.map(f=>({t:CH[f].name,on:c===f,f:()=>{S.cast[4]=[f];S.active=f;set({wfr:0});drawTeacher();}}))},
    {l:'Person in the frame',btns:[{t:'Random',hot:1,f:()=>{const f=pick(ORDER);S.cast[4]=[f];S.active=f;set({who:pick(PARENTS),wfr:0});}}].concat(PARENTS.map(k=>({t:k,on:S.who===k,f:()=>set({who:k,wfr:0})})))},
    {l:`${N}: "Who's this?"`,q:1,f:()=>{set({wfr:1});sayL(c,'whosthis');}},
    {l:`They answered. ${N}: "Yes! This is my ${S.who}."`,f:()=>{set({wfr:2});sayL(c,'yes_'+S.who);}},
    {l:'Swap: the child asks. Show the question frame',f:()=>set({wfr:1,lit:'ask'}),on:S.wfr===1&&S.lit==='ask'},
    {l:`They asked! ${N} answers: "This is my ${S.who}."`,f:()=>{set({wfr:2});sayL(c,'this_'+S.who);}},
    {l:'Hide the frame',f:()=>set({wfr:0})}];
  if(n===5){const o=S.open!=null?S.pos[S.open]:null,right=o&&o===S.dclue;return[
    {l:'Give a clue: "Find the …"',btns:[{t:'Random clue',hot:1,f:newClue}].concat(FAM.filter(k=>!S.found.includes(k)).map(k=>({t:k,on:S.dclue===k,q:1,f:()=>{set({dclue:k,open:null});word('find_'+k);}})))},
    {l:o?`Window open: ${o}${S.dclue?(right?' ✓ right one':` (clue was ${S.dclue})`):''}`:'The child taps a window to open it',note:o?`Ask "Who's this?" Wait for "${o}".`:'Replay the clue if needed.'},
    {l:'"Who\'s this?"',q:1,f:()=>word('n_whosthis')},
    {l:right?'Named it ✓ Star!':'Named it ✓ (close the window, keep looking)',f:()=>{if(o==null)return;if(right){set({found:S.found.concat([o]),open:null,dclue:null});fire({t:'celebrate'});}else set({open:null});},m:'Only words earn the star'},
    {l:'Not yet: model the word, let them try again',f:()=>{if(o)word('m_'+o);}},
    {l:'Replay the clue',f:()=>{if(S.dclue)word('find_'+S.dclue);}},
    {l:'New game (mix the windows, new family)',f:()=>set({pos:shuffle(FAM),open:null,found:[],dclue:null,dfam:pick(ORDER)})}];}
  if(n===6)return[
    {l:'Whose picture? (child chooses)',btns:OWNERS.map(o=>({t:o==='you'?'Child\'s own (pretend is fine)':CH[o].name+"'s",on:S.owner===o,f:()=>set({owner:o})}))},
    {l:'"Tell me about your picture."',q:1,f:()=>word('n_tell')},
    {l:'Point to one: "Who\'s this?"',btns:S.mine.map(k=>({t:k,on:S.hl===k,q:1,f:()=>{set({hl:k});word('n_whosthis');}}))},
    {l:`Introduced (${S.intro.length}): tap each person they introduce`,btns:S.mine.map(k=>({t:k,on:S.intro.includes(k),f:()=>{set({intro:tog(S.intro,k)});if(!S.intro.includes(k)&&S.intro.length===1)fire({t:'celebrate'});}}))},
    {l:'Add a person for them (if they ask)',btns:FAM.filter(k=>!S.mine.includes(k)).map(k=>({t:'+ '+k,f:()=>{if(S.mine.length<4)set({mine:S.mine.concat([k])});}}))},
    {l:'Empty the picture',f:()=>set({mine:[],intro:[],hl:null})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Look! Who can you see?'],2:['listen','Listen and say. Who is it?'],3:['listen','Listen. Then you say it.'],4:['talk',"Who's this? Answer. Then you ask!"],5:['play','Find the person! Then say who it is.'],6:['talk','Make your picture! Tell me about your people.'],7:['review','Look what you can do! Point and say.']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,stepsAll(n));}
