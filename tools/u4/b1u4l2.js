// SEARCH: An interactive online English lesson for young children: food words (juice, chicken, fish, ice cream), I like chicken. I don't like fish. What about you?, a build-a-lunch-tray game where a spoken preference moves each food, a food preferences chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u4l2',title:"Food I Like",num:2};
const FOODS=FOOD1;
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  whatabout:{t:'What about you?',q:1},yum:{t:'Yum!',f:'excited'},ok:{t:'OK!',f:'happy'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_know:{t:'Which one do you know?',q:1,who:'narr'},
  n_lunch:{t:"Let's make lunch!",who:'narr'},n_whatabout:{t:'What about you?',q:1,who:'narr'},
};
FOODS.forEach(k=>{const w=FW(k);
  LINES['ilike_'+k]={t:`I like ${w}.`,r:1,f:'happy'};LINES['idl_'+k]={t:`I don't like ${w}.`,r:1,f:'ok'};
  LINES['doyou_'+k]={t:`Do you like ${w}?`,q:1};
  LINES['w_'+k]={t:w,who:'narr'};LINES['n_doyou_'+k]={t:`Do you like ${w}?`,q:1,who:'narr'};
  LINES['ml_'+k]={t:`I like ${w}.`,who:'narr'};LINES['md_'+k]={t:`I don't like ${w}.`,who:'narr'};
  LINES['find_'+k]={t:`Find the ${w}.`,q:1,who:'narr'};
});
const LINE_ORDER=['hello','ilike_chicken','idl_fish','whatabout','doyou_juice','yum','ok','wow','cool','great','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla'],2:['alex'],3:['leo'],4:['zoe'],5:['isla'],6:['alex'],7:['zoe'],8:['isla','alex','leo','zoe']};
// Each friend's own preferences (pretend). Nobody likes everything.
const CPREF={isla:{juice:'y',chicken:'y',fish:'n',icecream:'y'},alex:{juice:'y',chicken:'n',fish:'y',icecream:'y'},leo:{juice:'n',chicken:'y',fish:'n',icecream:'y'},zoe:{juice:'y',chicken:'y',fish:'y',icecream:'n'}};
const STATE0=()=>({cap:null,lit:null,hl:null,clue:null,res:null,lp:{},lfr:null,one:'fish',ans:null,ofr:0,zs:false,
  pend:null,tray:{},mode:'you',stars:0,mine:{},tpick:{y:'chicken',n:'juice'},topen:{y:false,n:false},rmine:{}});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'At the table',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'"What can you see?" Invite pointing or naming. Say: "People like different foods."',does:'Points or names a food.',goal:"What can you see?",
  br:[['Names a food','"Yes! Fish!" Light it up.'],['Names another food','"Yum! Today: juice, chicken, fish, ice cream."'],['Points','Light it up and play the word.'],['No answer','Light up one food at a time.']],
  tips:['No teaching yet. Keep it short.']},
 {n:2,title:'Food words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'The child taps, listens and says each word. Ask "Which one do you know?" Then a quick "Find the fish."',does:'Taps, listens and says the words.',goal:"juice, chicken, fish, ice cream",
  br:[['Says a word','"Yes! Chicken!"'],['Says "ice cream" in their language','Fine! "Ice cream!" Play it.'],['Taps the wrong one','"That\'s juice. Find the fish."'],['No answer','Play the word and point together.']],
  tips:['"Ice cream" is two words. Say it as one chunk.']},
 {n:3,title:'I like / I don\'t like',stage:'Stage 3 · Language model · 4 min',min:4,slots:1,
  say:'Leo: "I like chicken." "I don\'t like fish." Use clear thumbs up and down. Don\'t judge the foods.',does:'Listens, copies the thumbs.',goal:"I like ___. / I don't like ___.",
  br:[['Does the thumb','"Yes! Leo likes chicken."'],['Says "Me too!"','"Me too!" Great, real talk.'],['Says "Yuck!"','"You don\'t like fish. OK!"'],['No answer','Model again with the thumbs.']],
  tips:['"I don\'t like" is a fine answer. Never correct a preference.']},
 {n:4,title:'What about you?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:"Read Zoe's question. The child taps 👍 or 👎 and says the sentence. Tap the food for the next one. Then ask \"What about you?\" back.",does:'Answers yes/no, then says the sentence.',goal:"Do you like fish? I like fish. / I don't like fish.",
  br:[['Says "Yes."','"You like fish! Say: I like fish."'],['Says "No."','"You don\'t like fish. OK!" Show the frame.'],['Says "Fish no."','"You don\'t like fish. What about chicken?"'],['No answer','Give the thumbs choice. Model once.']],
  tips:['Accept yes/no first. Then invite the full sentence once.']},
 {n:5,title:'Build a Lunch Tray',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'The child taps a food. It waits until they say "I like ___." (onto the tray) or "I don\'t like ___." (no, thanks). Then make Isla\'s tray: the child asks "Do you like…?"',does:'Picks foods and says a preference for each.',goal:"I like ___. / I don't like ___.",
  rules:'Rule: the food moves only when they say it.',
  br:[['Says "I like juice."','Onto the tray! Star.'],['Says "No fish."','"You don\'t like fish." Model, then move it.'],['Taps, says nothing','"Do you like juice?" Wait.'],['Asks "What about you?"','Great! Answer it.']],
  tips:['There is no right tray.','Round 2: Isla\'s tray. The child asks, Isla answers.']},
 {n:6,title:'Food Preferences Chat',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'The child chooses one food they like and one they don\'t. Your two cards stay hidden until they ask "What about you?"',does:'Shares two preferences and asks you.',goal:"I like ___. I don't like ___. What about you?",
  br:[['Shares one','"Oh, you like ice cream! Me too!"'],['Asks "What about you?"','Open a card and answer.'],['Asks "You?"','Accept it! Model "What about you?" and answer.'],['Only taps','"Tell me! Do you like juice?"']],
  tips:['Your cards are closed so the child has a reason to ask.','A pretend preference is fine.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'The child chooses one food they like and one they don\'t, and says both. Praise sharing preferences and asking about someone else.',does:'Says one like and one dislike.',goal:"I like ___. I don't like ___.",
  br:[['Does it alone','"You told me by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the talking, never the choice of food.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Names juice, chicken, fish, ice cream','Says "I like ___."','Says "I don\'t like ___."','Asks or answers "What about you?"','Shares two preferences in the chat'];
const WORD_LIST=FOODS.map(FW).concat(['I like ___.',"I don't like ___.",'What about you?']);
const GUIDE=GUIDE_U4;
const RECAP=[{k:'chicken',t:'Named foods'},{k:'like',t:'Said "I like…" / "I don\'t like…"'},{k:'ask',t:'Asked "What about you?"'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Child taps a food: like, then don\'t like, then off',note:'Or set it for them below.'},
  {l:'Set',btns:FOODS.map(k=>({t:`${FW(k)}: ${S.rmine[k]==='y'?'👍':S.rmine[k]==='n'?'👎':'–'}`,f:()=>cycle('rmine',k)}))},
  {l:`${N}: "What about you?"`,q:1,f:()=>sayL(c,'whatabout')}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const nextPref=v=>v==='y'?'n':v==='n'?undefined:'y';
function cycle(key,k){const m=Object.assign({},S[key]);const v=nextPref(m[k]);if(v)m[k]=v;else delete m[k];set({[key]:m});}
// A plain room: soft wall, wooden floor. Nothing busy behind the picture.
function room(add){add(`<div style="position:absolute;inset:0;background:#FFF4E6"></div><div style="position:absolute;left:0;right:0;top:700px;bottom:0;background:repeating-linear-gradient(90deg,#E3B27A 0 160px,#D9A56C 160px 320px);border-top:6px solid #1A1A1A"></div>`);}
// A food card: picture + word.
function fcard(k,x,y,w,h,o){o=o||{};return `<div class="bbc${o.on?' on':''}${o.ok?' ok':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.act?` data-act="${o.act}"`:''}${o.id?` id="${o.id}"`:''}>${o.num?`<div class="num">${o.num}</div>`:''}${o.ok?'<div class="tick">✓</div>':''}<div class="pic">${CSObj.svg(k)}</div><div class="lab"${o.fs?` style="font-size:${o.fs}px"`:''}>${T(FW(k))}</div></div>`;}
// A smaller sentence pill at a set height (for two sentences on one slide).
const pillAt=(t,y,fs)=>`<div class="bbs" style="bottom:auto;top:${y}px;font-size:${fs||48}px">${/<span/.test(t)?t:T(t)}</div>`;
const likeS=(v,k)=>(v==='y'?'I like ':"I don't like ")+FW(k)+'.';
const bub=(k,x,y,o)=>bbBub(k,x,y,Object.assign({fs:40,cls:'on'},o||{}));
function recapStage(add,makeFig,cast,nm){
  room(add);
  add(bbFig(face(cast[0],'excited'),40,860,540));
  FOODS.forEach((k,i)=>{add(fcard(k,420+i*285,280,250,290,{fs:38,act:'rc:'+k,on:!!S.rmine[k]}));add(prefMark(S.rmine[k],420+i*285+180,255,84));});
  add(bbBub('whatabout',40,160,{fs:40,tx:80,t:'What do you like?'}));
  const y=FOODS.find(k=>S.rmine[k]==='y'),n=FOODS.find(k=>S.rmine[k]==='n');
  add(pillAt(y?likeS('y',y):`I like ${GAP}.`,600,44));
  add(pillAt(n?likeS('n',n):`I don't like ${GAP}.`,710,44));
}
function renderSlide(n,add,makeFig,cast,nm){
  room(add);
  if(n===1){
    add(`<div class="cloth" style="left:120px;top:500px;width:1000px;height:70px"></div>`+table(100,550,1040));
    FOODS.forEach((k,i)=>add(dish(k,140+i*240,360,220,{hl:S.hl===k,lab:1,attr:`data-act="f:${k}"`})));
    add(bbFig(face(cast[0],'excited'),1240,860,600));
    add(bbBub('n_see',1180,170,{fs:40,r:1,tx:70}));
  }else if(n===2){
    FOODS.forEach((k,i)=>add(fcard(k,40+i*300,200,270,380,{num:i+1,on:S.hl===k,ok:S.res===k,id:'c_'+k,act:'c:'+k})));
    add(bbFig(face(cast[0],'happy'),1250,860,500));
  }else if(n===3){
    add(bbFig(face(cast[0],'happy'),30,860,560));
    FOODS.forEach((k,i)=>{add(fcard(k,420+i*290,300,260,320,{fs:38,on:S.hl===k}));add(prefMark(S.lp[k],420+i*290+180,270,96));});
    {const y=FOODS.find(k=>S.lp[k]==='y'),no=FOODS.find(k=>S.lp[k]==='n');add(bbBub('x',40,160,{fs:34,tx:80,t:`${y?likeS('y',y):''} ${no?likeS('n',no):''}`.trim()}));}
    add(bbSent(`I like ${GAP}. / I don't like ${GAP}.`));
  }else if(n===4){
    add(fcard(S.one,300,170,420,470,{fs:54,act:'nx'}));
    ['y','n'].forEach((v,i)=>add(`<div class="pp${S.ans===v?' hl':''}${S.ans&&S.ans!==v?' dim':''}" style="left:770px;top:${190+i*230}px;width:190px;height:190px" data-act="a:${v}">${CSObj.svg(v==='y'?'like':'nolike')}</div>`));
    add(bbFig(face(cast[0],S.zs?'excited':'happy'),1260,860,600));
    add(bbBub('x',1010,160,{fs:40,r:1,tx:110,t:`Do you like ${FW(S.one)}?`}));
    add(bbSent(S.ans?likeS(S.ans,S.one):`I like ${GAP}. / I don't like ${GAP}.`));
  }else if(n===5){
    const own=S.mode==='you'?(nm?nm+"'s tray":'My tray'):CH[cast[0]].name+"'s tray";
    add(`<div class="tray" style="left:40px;top:150px;width:190px;height:590px"></div>`);
    add(`<div class="ptray" style="left:300px;top:460px;width:620px;height:270px"><div class="tl">${T(own)}</div></div>`);
    add(`<div class="tray" style="left:960px;top:460px;width:300px;height:270px"><div class="tl">No, thanks</div></div>`);
    let iy=0,ino=0;
    FOODS.forEach((k,i)=>{const t=S.tray[k];
      if(!t&&S.pend!==k)add(pp(k,70,165+i*143,130,{attr:`data-act="pick:${k}"`}));
      if(t==='y'){add(pp(k,330+iy*145,520,135,{pop:'ty'+k+S.mode}));iy++;}
      if(t==='n'){add(pp(k,985+(ino%2)*135,490+Math.floor(ino/2)*118,112,{pop:'tn'+k+S.mode}));ino++;}});
    add(bbStars(S.stars,8,270,155));
    if(S.pend)add(pp(S.pend,520,240,170,{hl:1,pop:'pend'+S.pend}));
    add(bbFig(face(cast[0],'happy'),1300,860,520));
    if(S.lit)add(bub(S.lit,930,170,{r:1,tx:110}));
    if(S.pend)add(S.mode==='you'?pillAt(`I like ${GAP}. / I don't like ${GAP}.`,760,46):bbSent(`Do you like ${FW(S.pend)}?`));
  }else if(n===6){
    add(`<div class="tray" style="left:40px;top:180px;width:720px;height:480px"><div class="tl">${T(nm||'You')}</div></div>`);
    add(`<div class="tray" style="left:800px;top:180px;width:540px;height:480px"><div class="tl">Teacher</div></div>`);
    FOODS.forEach((k,i)=>{add(pp(k,70+i*170,210,140,{hl:!!S.mine[k],attr:`data-act="m:${k}"`}));add(prefMark(S.mine[k],70+i*170+86,190,64));});
    const y=FOODS.find(k=>S.mine[k]==='y'),no=FOODS.find(k=>S.mine[k]==='n');
    const row=(v,k,yy)=>add(pp(k,70,yy,120)+prefMark(v,170,yy+40,70)+`<div style="position:absolute;left:260px;top:${yy+30}px;z-index:4;font:700 40px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap">${T(likeS(v,k))}</div>`);
    if(y)row('y',y,380);
    if(no)row('n',no,520);
    ['y','n'].forEach((v,i)=>{const k=S.tpick[v],op=S.topen[v];const x=830+i*255;
      add(`<div class="comp" style="left:${x}px;top:230px;width:225px;height:290px;cursor:pointer" data-act="lid:${v}"><div class="lid${op?' open':''}"><b>?</b></div></div>`);
      if(op){add(pp(k,x+25,260,175,{pop:'tp'+v+k}));add(prefMark(v,x+140,450,80));}});
    add(bbFig(face(cast[0],'happy'),1370,740,330));
    add(`<div class="bbsay">You can say:${['I like juice.',"I don't like fish.",'What about you?'].map(t=>`<span>${T(t)}</span>`).join('')}</div>`);
  }
}
// The line that is playing lights its bubble (S.lit); S.hl stays the food that is lit up.
function sayL(c,k){set({lit:k});sayLine(c,k,{nb:1});}
function seqL(c,ks){ks.forEach((k,i)=>setTimeout(()=>sayL(c,k),i*1800));}
// A listening clue shows in the top bar, never over the picture.
function bbQ(){const n=SLIDES[S.slide].n;return n===2&&S.clue?{t:`Find the ${FW(S.clue)}.`,k:'ask'}:null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function place(k,v){const t=Object.assign({},S.tray);t[k]=v;const done=FOODS.every(x=>t[x]);set({tray:t,pend:null,stars:Math.min(8,S.stars+1)});if(done)setTimeout(()=>fire({t:'celebrate'}),400);}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='f'){set({hl:k});word('w_'+k);}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else{set({hl:k});word('w_'+k);}}
  if(n===4&&t==='a')set({ans:k});
  if(n===4&&t==='nx')set({one:FOODS[(FOODS.indexOf(S.one)+1)%FOODS.length],ans:null});
  if(n===6&&t==='lid'){const o=Object.assign({},S.topen);o[k]=!o[k];set({topen:o});}
  if(n===5&&t==='pick'&&!S.pend)set({pend:k});
  if(n===6&&t==='m'){const m=Object.assign({},S.mine);const v=nextPref(m[k]);FOODS.forEach(x=>{if(v&&m[x]===v&&x!==k)delete m[x];});if(v)m[k]=v;else delete m[k];set({mine:m});}
  if(n===7&&t==='rc'){const m=Object.assign({},S.rmine);const v=nextPref(m[k]);FOODS.forEach(x=>{if(v&&m[x]===v&&x!==k)delete m[x];});if(v)m[k]=v;else delete m[k];set({rmine:m});}
}
function onDone(m){}
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:'"What can you see?"',q:1,f:()=>word('n_see'),m:'Accept pointing or any word'},
    {l:'Light up a food and play the word',btns:FOODS.map(k=>({t:'▶ '+FW(k),on:S.hl===k,f:()=>{set({hl:k});word('w_'+k);}}))},
    {l:`${N}: "Yum!"`,f:()=>sayL(c,'yum')},
    {l:'Lights off',f:()=>set({hl:null})}];
  if(n===2)return[
    {l:'Play a word (lights it up)',btns:FOODS.map(k=>({t:'▶ '+FW(k),on:S.hl===k,f:()=>{set({hl:k,clue:null});word('w_'+k);}}))},
    {l:'"Which one do you know?"',q:1,f:()=>word('n_know')},
    {l:'Quick check: "Find the …"',btns:FOODS.map(k=>({t:FW(k),on:S.clue===k,q:1,f:()=>{set({clue:k,res:null,hl:null});word('find_'+k);}}))},
    {l:S.res?`Found: ${FW(S.res)} ✓ Now they say it`:S.clue?`Waiting for: ${FW(S.clue)}`:'—',note:'Wrong taps shake.'}];
  if(n===3)return[
    {l:`${N}: "I like …" (thumb up)`,btns:FOODS.map(k=>({t:FW(k),on:S.lp[k]==='y',f:()=>{const lp=Object.assign({},S.lp);lp[k]='y';set({lp,hl:k,lfr:{k,v:'y'}});sayL(c,'ilike_'+k);}}))},
    {l:`${N}: "I don't like …" (thumb down)`,btns:FOODS.map(k=>({t:FW(k),on:S.lp[k]==='n',f:()=>{const lp=Object.assign({},S.lp);lp[k]='n';set({lp,hl:k,lfr:{k,v:'n'}});sayL(c,'idl_'+k);}}))},
    {l:`${N}: "What about you?"`,q:1,f:()=>sayL(c,'whatabout')},
    {l:'Clear',f:()=>set({lp:{},lfr:null,hl:null})}];
  if(n===4){const z=CPREF[c][S.one];return[
    {l:'Food',btns:FOODS.map(k=>({t:FW(k),on:S.one===k,f:()=>set({one:k,ans:null,ofr:0,zs:false})}))},
    {l:`"Do you like ${FW(S.one)}?"`,q:1,f:()=>{set({ofr:1});word('n_doyou_'+S.one);}},
    {l:'Their answer (or they tap a thumb)',btns:[{t:'👍 Yes',on:S.ans==='y',f:()=>set({ans:'y'})},{t:'👎 No',on:S.ans==='n',f:()=>set({ans:'n'})}]},
    {l:'Model the full sentence (frame shows)',f:()=>{if(!S.ans)return;set({ofr:2});word((S.ans==='y'?'ml_':'md_')+S.one);},m:'Then invite them to say it'},
    {l:`${N} shares: "${z==='y'?'I like':'I don\'t like'} ${FW(S.one)}." + "What about you?"`,f:()=>{set({zs:true});seqL(c,[(z==='y'?'ilike_':'idl_')+S.one,'whatabout']);}},
    {l:'Next food',f:()=>{const i=FOODS.indexOf(S.one);set({one:FOODS[(i+1)%4],ans:null,ofr:0,zs:false});}}];}
  if(n===5){const p=S.pend,cp=p&&CPREF[c][p];return S.mode==='you'?[
    {l:p?`Waiting for: "I like ${FW(p)}." or "I don't like ${FW(p)}."`:'The child taps a food',note:p?'No words, no move.':'Or ask "Do you like…?"'},
    {l:'They said "I like …" → tray ★',f:()=>{if(p)place(p,'y');}},
    {l:'They said "I don\'t like …" → no, thanks ★',f:()=>{if(p)place(p,'n');}},
    {l:'Not yet: model both, let them choose',f:()=>{if(p)seqLines('narr',['ml_'+p,'md_'+p]);}},
    {l:`Ask "Do you like …?"`,btns:FOODS.filter(k=>!S.tray[k]).map(k=>({t:FW(k),q:1,f:()=>{set({pend:k});word('n_doyou_'+k);}}))},
    {l:`Round 2: ${N}'s tray (the child asks)`,f:()=>set({mode:'char',tray:{},pend:null})},
    {l:'Start again',f:()=>set({tray:{},pend:null,stars:0})}]:[
    {l:p?`The child asks: "Do you like ${FW(p)}?"`:'The child taps a food, then asks',note:p?'Wait for the question.':''},
    {l:p?`They asked ✓ ${N}: "${cp==='y'?'I like':'I don\'t like'} ${FW(p)}."`:'—',f:()=>{if(!p)return;sayL(c,(cp==='y'?'ilike_':'idl_')+p);setTimeout(()=>place(p,cp),1600);}},
    {l:`${N}: "What about you?"`,q:1,f:()=>sayL(c,'whatabout')},
    {l:'Back to the child\'s tray',f:()=>set({mode:'you',tray:{},pend:null})}];}
  if(n===6)return[
    {l:'The child taps foods: like, don\'t like, off',note:'One like and one don\'t like.'},
    {l:'Your hidden cards',btns:FOODS.map(k=>({t:'👍 '+FW(k),on:S.tpick.y===k,f:()=>set({tpick:{y:k,n:S.tpick.n===k?S.tpick.y:S.tpick.n}})})).concat(FOODS.map(k=>({t:'👎 '+FW(k),on:S.tpick.n===k,f:()=>set({tpick:{n:k,y:S.tpick.y===k?S.tpick.n:S.tpick.y}})})))},
    {l:'They asked "What about you?" → open a card',btns:[{t:'Open 👍',on:S.topen.y,f:()=>set({topen:{y:!S.topen.y,n:S.topen.n}})},{t:'Open 👎',on:S.topen.n,f:()=>set({topen:{y:S.topen.y,n:!S.topen.n}})}]},
    {l:`${N}: "What about you?"`,q:1,f:()=>sayL(c,'whatabout')},
    {l:'Start again',f:()=>set({mine:{},topen:{y:false,n:false}})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Look! What food can you see?'],2:['listen','Listen and say. Find the food!'],3:['listen','Listen. Thumbs up or thumbs down?'],4:['talk','Do you like it? Say "I like…" or "I don\'t like…"'],5:['play','Pick a food. Say "I like…" or "I don\'t like…"'],6:['talk','Tell me two foods. Then ask "What about you?"'],7:['review','Look what you can do! Say it.']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,stepsAll(n));}
const BB_INIT={3:c=>{const lp={};lp[FOODS[0]]='y';lp[FOODS[1]]='n';lp[FOODS[2]]='y';return {lp};}};
