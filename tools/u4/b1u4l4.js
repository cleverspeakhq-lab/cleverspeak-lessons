// SEARCH: An interactive online English lesson for young children: food words (pizza, rice, cake, bread), What's this? This is pizza. I like pizza., covered plates on a dinner table, a Mystery Plate game where a spoken guess or question lifts the lid, a my-food-talk challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u4l4',title:"Food at Home",num:4};
const FOODS=FOOD2,ALL=FOOD2.concat(FOOD1);
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  whatsthis:{t:"What's this?",q:1},whatabout:{t:'What about you?',q:1},yum:{t:'Yum!',f:'excited'},hmm:{t:'Hmm…',f:'ok'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_think:{t:'What do you think is here?',q:1,who:'narr'},n_whatsthis:{t:"What's this?",q:1,who:'narr'},n_tell:{t:'Tell me about your food.',q:1,who:'narr'},
  n_guess:{t:'What do you think it is?',q:1,who:'narr'},
};
ALL.forEach(k=>{const w=FW(k);
  LINES['this_'+k]={t:`This is ${w}.`,r:1,f:'happy'};LINES['ilike_'+k]={t:`I like ${w}.`,r:1,f:'happy'};LINES['idl_'+k]={t:`I don't like ${w}.`,r:1,f:'ok'};
  LINES['doyou_'+k]={t:`Do you like ${w}?`,q:1};
  LINES['w_'+k]={t:w,who:'narr'};LINES['find_'+k]={t:`Find the ${w}.`,q:1,who:'narr'};LINES['m_'+k]={t:`This is ${w}.`,who:'narr'};
  LINES['ml_'+k]={t:`I like ${w}.`,who:'narr'};LINES['md_'+k]={t:`I don't like ${w}.`,who:'narr'};
});
const LINE_ORDER=['hello','whatsthis','this_pizza','ilike_rice','idl_cake','whatabout','yum','hmm','wow','cool','great','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
FOOD1.forEach(k=>{['w_','ilike_','idl_','doyou_','ml_','md_'].forEach(p=>{SHARED_FROM[p+k]='b1u4l2';});});
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla'],2:['leo'],3:['alex'],4:['zoe'],5:['leo'],6:['zoe'],7:['isla'],8:['isla','alex','leo','zoe']};
// Zoe's own (pretend) preferences: she does not like everything, not even cake.
const ZPREF={pizza:'y',rice:'y',cake:'n',bread:'y'};
const STATE0=()=>({cap:null,lit:null,lids:{},hl:null,mix:false,mixset:shuffle(ALL),clue:null,res:null,one:'pizza',peek:0,fr:0,
  zk:null,cp:{},mk:pick(FOODS),mlid:true,mstage:0,stars:0,
  plate:[],tfood:shuffle(FOODS).slice(0,2),topen:[false,false],tpref:['y','n'],rf:null,rq:false,rpref:null});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:"What's for dinner?",stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'Four covered plates. "What do you think is here?" Accept guesses, then lift a lid (or the child taps one).',does:'Guesses, any word or language.',goal:'Curious about the food. Meets the topic.',
  br:[['Guesses "pizza"','"Maybe! Let\'s look!" Lift a lid.'],['Says a Lesson 2 food','"Fish? Let\'s see!" Great memory.'],['No answer','Lift one lid. "Look! Yum!"']],
  tips:['No teaching yet. Keep the surprise.']},
 {n:2,title:'New food words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'The child taps and says pizza, rice, cake, bread. Then the mixed set: "Find the bread." (old foods are in there too)',does:'Taps, says the words, finds a named food.',goal:'Recognizes and says pizza, rice, cake, bread.',
  br:[['Says the word','"Yes! Bread!"'],['Finds an old food','"That\'s juice! Find the bread."'],['Says "cookie" for cake','"It\'s cake!" Accept, model.'],['No answer','Play the word and point together.']],
  tips:['Mixed set = the four new foods + juice, chicken, fish, ice cream.']},
 {n:3,title:"What's this?",stage:'Stage 3 · Language model · 4 min',min:4,slots:1,
  say:'Alex: "What\'s this?" Lift the lid a little at a time. The child guesses. If they say "rice": "This is rice." Then invite the full answer.',does:'Guesses, then says "This is ___."',goal:'Answers "What\'s this?" with "This is ___."',
  br:[['Says "Rice."','"This is rice!" Show the frame. Invite it.'],['Says "This is rice."','Celebrate. Next plate.'],['Wrong guess','"Hmm! Let\'s look more." Lift a bit more.'],['Asks "What\'s this?"','Great! Answer it. Swap roles.']],
  tips:['Take both roles. Then let the child ask.']},
 {n:4,title:'I like…',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Zoe names a food and says if she likes it ("This is cake. I don\'t like cake."). Then: "What about you?" The child chooses and says.',does:'Chooses a thumb and says "I like ___." or "I don\'t like ___."',goal:'Names the food and shares a preference.',
  br:[['Says "I like pizza."','"You like pizza! Me too!"'],['Says "No."','"You don\'t like cake. OK!" Model it.'],['Says "Yummy!"','"You like it! I like cake." Model.'],['No answer','Thumbs choice, then model once.']],
  tips:['Not everyone likes cake or pizza. Zoe doesn\'t like cake. That\'s fine.']},
 {n:5,title:'Mystery Plate',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'A covered plate. The lid lifts only after the child guesses ("Pizza?") or asks "What\'s this?" Then they say "This is ___." for the star.',does:'Guesses or asks, then names the food.',goal:'Asks or answers "What\'s this?" to reveal and name food.',
  rules:'Rule: a guess or a question lifts the lid.',
  br:[['Guesses','Lift! "Let\'s see!"'],['Asks "What\'s this?"','Lift and praise the question.'],['Names it after','"This is pizza!" Star.'],['No answer','Shake the plate, peek a bit, wait. Not yet = model and retry.']],
  tips:['Guess first, then reveal. Wrong guesses are fine.','6 stars finishes the game.']},
 {n:6,title:'My Food Talk',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'The child puts two foods on their plate and tells you: "This is pizza. I like pizza." Your plate is covered: they ask "What\'s this?" to see your food.',does:'Names two foods, shares preferences, asks about yours.',goal:'A connected talk: name, prefer, ask back.',
  br:[['Names and prefers','"Wow! Do you like rice too?"'],['Only names','"Do you like it?" Wait.'],['Asks "What\'s this?"','Lift one lid: "This is bread. I like bread."'],['Pretend food','Great! Any food talk counts.']],
  tips:['All eight foods are on the menu.','Your plate stays covered so they have a reason to ask.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'The child names one food, asks you "What\'s this?" once, and shares one preference. Praise naming and giving an opinion.',does:'Names a food, asks a question, shares a preference.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the opinion, never the choice of food.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Names pizza, rice, cake, bread','Says "This is ___."','Asks "What\'s this?"','Shares a preference: "I like ___." / "I don\'t like ___."','Connects naming and preference in the food talk'];
const WORD_LIST=FOODS.concat(["What's this?",'This is ___.','I like ___.']);
const GUIDE=GUIDE_U4;
const RECAP=[{k:'pizza',t:'Named food'},{k:'ask',t:'Asked "What\'s this?"'},{k:'like',t:'Shared a preference'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Food (or the child taps one)',btns:FOODS.map(k=>({t:k,on:S.rf===k,f:()=>set({rf:k,rq:false,rpref:null})}))},
  {l:'Question frame "What\'s this?"',f:()=>set({rq:!S.rq}),on:S.rq},
  {l:'They asked ✓ answer',f:()=>{if(S.rf)sayL(c,'this_'+S.rf);}},
  {l:'Their preference',btns:[{t:'👍',on:S.rpref==='y',f:()=>set({rpref:'y'})},{t:'👎',on:S.rpref==='n',f:()=>set({rpref:'n'})}]}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
// A plain room: soft wall, wooden floor. Nothing busy behind the picture.
function room(add){add(`<div style="position:absolute;inset:0;background:#FFF4E6"></div><div style="position:absolute;left:0;right:0;top:700px;bottom:0;background:repeating-linear-gradient(90deg,#E3B27A 0 160px,#D9A56C 160px 320px);border-top:6px solid #1A1A1A"></div>`);}
// A food card: picture + word (o.hid hides the word for listening).
function fcard(k,x,y,w,h,o){o=o||{};return `<div class="bbc${o.on?' on':''}${o.ok?' ok':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.act?` data-act="${o.act}"`:''}${o.id?` id="${o.id}"`:''}>${o.num?`<div class="num">${o.num}</div>`:''}${o.ok?'<div class="tick">✓</div>':''}<div class="pic">${CSObj.svg(k)}</div><div class="lab${o.hid?' hid':''}"${o.fs?` style="font-size:${o.fs}px"`:''}>${T(FW(k))}</div></div>`;}
const pillAt=(t,y,fs)=>`<div class="bbs" style="bottom:auto;top:${y}px;font-size:${fs||48}px">${/<span/.test(t)?t:T(t)}</div>`;
const likeS=(v,k)=>(v==='y'?'I like ':"I don't like ")+FW(k)+'.';
const bub=(k,x,y,o)=>bbBub(k,x,y,Object.assign({fs:40,cls:'on'},o||{}));
function recapStage(add,makeFig,cast,nm){
  room(add);
  add(bbFig(face(cast[0],'excited'),40,860,540));
  FOODS.forEach((k,i)=>add(dish(k,420+i*285,230,250,{hl:S.rf===k,attr:`data-act="rf:${k}"`})));
  if(S.lit)add(bub(S.lit,40,160,{tx:80}));
  if(S.rf){add(pillAt(`This is ${FW(S.rf)}.`,470,44));
    if(S.rq)add(pillAt("What's this?",580,44));
    if(S.rpref)add(pillAt(likeS(S.rpref,S.rf),690,44));}
}
function renderSlide(n,add,makeFig,cast,nm){
  room(add);
  if(n===1){
    add(`<div class="cloth" style="left:120px;top:500px;width:1000px;height:70px"></div>`+table(100,550,1040));
    FOODS.forEach((k,i)=>add(dish(k,140+i*240,360,220,{lid:!S.lids[k],hl:S.hl===k,lab:S.lids[k],attr:`data-act="lid:${k}"`,id:'d_'+k})));
    add(bbFig(face(cast[0],'excited'),1240,860,600));
    if(S.lit)add(bub(S.lit,1280,170,{tx:70}));
  }else if(n===2){
    if(!S.mix)FOODS.forEach((k,i)=>add(fcard(k,40+i*300,200,270,380,{num:i+1,on:S.hl===k,act:'c:'+k})));
    else S.mixset.forEach((k,i)=>add(fcard(k,40+(i%4)*295,160+Math.floor(i/4)*290,265,265,{fs:36,on:S.hl===k,ok:S.res===k,id:'m_'+k,act:'mx:'+k,hid:S.clue||S.res&&S.res!==k})));
    add(bbFig(face(cast[0],'happy'),1260,860,520));
  }else if(n===3){
    add(bbFig(face(cast[0],'happy'),30,860,560));
    const lift=[0,22,48,100][S.peek];
    add(`<div class="dish" style="left:560px;top:230px;width:520px;height:416px">${CSObj.svg('plate')}<div class="food">${CSObj.svg(S.one)}</div><div class="lidc" style="transform:translateY(-${lift}%)${S.peek===3?';opacity:0':''}" data-act="peek">${CSObj.svg('cover')}</div></div>`);
    if(S.lit)add(bub(S.lit,40,160,{tx:80}));
    if(S.fr===1&&S.lit!=='whatsthis')add(bbSent("What's this?"));
    if(S.fr===2)add(bbSent(S.peek===3?`This is ${FW(S.one)}.`:`This is ${GAP}.`));
  }else if(n===4){
    FOODS.forEach((k,i)=>{add(dish(k,60+i*300,280,260,{hl:S.zk===k,attr:`data-act="z:${k}"`}));add(prefMark(S.cp[k],60+i*300+180,240,90));});
    add(bbFig(face(cast[0],S.zk&&ZPREF[S.zk]==='n'?'ok':'happy'),1290,860,600));
    if(S.lit)add(bub(S.lit,1010,160,{r:1,tx:110}));
    if(S.zk){['y','n'].forEach((v,i)=>add(`<div class="pp${S.cp[S.zk]===v?' hl':''}" style="left:${430+i*220}px;top:520px;width:160px;height:160px" data-act="cp:${v}">${CSObj.svg(v==='y'?'like':'nolike')}</div>`));
      if(S.cp[S.zk])add(bbSent(likeS(S.cp[S.zk],S.zk)));}
  }else if(n===5){
    add(`<div class="cloth" style="left:240px;top:620px;width:900px;height:60px"></div>`+table(220,660,940));
    add(dish(S.mk,420,220,520,{lid:S.mlid,id:'mplate',attr:'data-act="mp"'}));
    add(bbStars(S.stars,6,1050,160));
    add(bbFig(face(cast[0],S.mstage===2?'excited':'happy'),1300,860,520));
    if(S.mstage===1)add(bbSent(`This is ${GAP}.`));
  }else if(n===6){
    add(`<div class="tray" style="left:30px;top:270px;width:600px;height:340px"><div class="tl">${T(nm?nm+'\'s food':'My food')}</div></div>`);
    S.plate.forEach((k,i)=>add(dish(k,50+i*290,330,260,{lab:1,attr:`data-act="rm:${k}"`})));
    if(!S.plate.length)add(`<div style="position:absolute;left:90px;top:400px;font:700 50px Fredoka,system-ui,sans-serif;color:#C98B4E;z-index:4;pointer-events:none">Choose two foods!</div>`);
    add(`<div class="tray" style="left:660px;top:270px;width:560px;height:340px"><div class="tl">Teacher's food</div></div>`);
    S.tfood.forEach((k,i)=>{add(dish(k,680+i*270,330,250,{lid:!S.topen[i],lab:S.topen[i],attr:`data-act="tl:${i}"`}));if(S.topen[i])add(prefMark(S.tpref[i],680+i*270+170,300,80));});
    ALL.forEach((k,i)=>add(pp(k,40+i*125,630,105,{dim:S.plate.includes(k),attr:`data-act="add:${k}"`})));
    add(bbFig(face(cast[0],'happy'),1300,740,520));
    if(S.lit)add(bub(S.lit,1000,140,{r:1,tx:110,fs:36}));
    add(`<div class="bbsay">You can say:${['This is pizza.','I like rice.',"What's this?"].map(t=>`<span>${T(t)}</span>`).join('')}</div>`);
  }
}
// The line that is playing lights its bubble (S.lit); S.hl stays the food that is lit up.
function sayL(c,k){set({lit:k});sayLine(c,k,{nb:1});}
function seqL(c,ks){ks.forEach((k,i)=>setTimeout(()=>sayL(c,k),i*1800));}
// A listening clue shows in the top bar, never over the picture.
function bbQ(){const n=SLIDES[S.slide].n;return n===2&&S.mix&&S.clue?{t:`Find the ${FW(S.clue)}.`,k:'ask'}:null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='lid'){const l=Object.assign({},S.lids);l[k]=true;set({lids:l,hl:k});word('w_'+k);}
  if(n===2&&t==='c'){set({hl:k});word('w_'+k);}
  if(n===2&&t==='mx'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#m_'+k});}else{set({hl:k});word('w_'+k);}}
  if(n===3&&t==='peek'&&S.peek<3)set({peek:S.peek+1});
  if(n===4&&t==='z')set({zk:k});
  if(n===4&&t==='cp'&&S.zk){const cp=Object.assign({},S.cp);cp[S.zk]=k;set({cp});}
  if(n===5&&t==='mp'&&S.mlid)fire({t:'shake',sel:'#mplate'}); // tapping alone never opens it
  if(n===6){if(t==='add'&&!S.plate.includes(k)&&S.plate.length<2)set({plate:S.plate.concat([k])});if(t==='rm')set({plate:S.plate.filter(x=>x!==k)});}
  if(n===7&&t==='rf')set({rf:k,rq:false,rpref:null});
}
function onDone(m){}
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:'"What do you think is here?"',q:1,f:()=>word('n_think'),m:'Accept any guess'},
    {l:'Lift a lid (or the child taps one)',btns:FOODS.map(k=>({t:k,on:!!S.lids[k],f:()=>{const l=Object.assign({},S.lids);l[k]=!l[k];set({lids:l,hl:l[k]?k:null});if(l[k])word('w_'+k);}}))},
    {l:`${N}: "Yum!"`,f:()=>sayL(c,'yum')},
    {l:'Cover them all again',f:()=>set({lids:{},hl:null})}];
  if(n===2)return[
    {l:'Play a word (lights it up)',btns:FOODS.map(k=>({t:'▶ '+k,on:S.hl===k,f:()=>{set({hl:k});word('w_'+k);}}))},
    {l:S.mix?'Back to the four cards':'Show the mixed set (8 foods)',f:()=>set({mix:!S.mix,clue:null,res:null,hl:null,mixset:shuffle(ALL)}),on:S.mix},
    ...(S.mix?[{l:'"Find the …"',btns:FOODS.map(k=>({t:k,on:S.clue===k,q:1,f:()=>{set({clue:k,res:null,hl:null});word('find_'+k);}}))},
      {l:S.res?`Found: ${S.res} ✓ Now they say it`:S.clue?`Waiting for: ${S.clue}`:'Give a clue',note:'Wrong taps shake.'}]:[])];
  if(n===3)return[
    {l:'Food under the lid',btns:[{t:'Random',hot:1,f:()=>set({one:pick(FOODS.filter(k=>k!==S.one)),peek:0,fr:0})}].concat(FOODS.map(k=>({t:k,on:S.one===k,f:()=>set({one:k,peek:0,fr:0})})))},
    {l:`${N}: "What's this?"`,q:1,f:()=>{set({fr:1});sayL(c,'whatsthis');}},
    {l:'Lift a bit more',f:()=>set({peek:Math.min(3,S.peek+1)}),m:`Now ${['closed','a little','half','open'][S.peek]}`},
    {l:`Reveal. ${N}: "This is ${FW(S.one)}."`,f:()=>{set({peek:3,fr:2});sayL(c,'this_'+S.one);}},
    {l:'Frame "This is ___." (invite the full answer)',f:()=>set({fr:2})},
    {l:'Swap: the child asks. Show "What\'s this?"',f:()=>set({fr:1,peek:0,lit:null}),on:S.fr===1}];
  if(n===4){const k=S.zk;return[
    {l:`${N} names a food and says her preference`,btns:FOODS.map(f=>({t:`${f} ${ZPREF[f]==='y'?'👍':'👎'}`,on:k===f,f:()=>{set({zk:f});seqL(c,['this_'+f,(ZPREF[f]==='y'?'ilike_':'idl_')+f]);}}))},
    {l:`${N}: "What about you?"`,q:1,f:()=>sayL(c,'whatabout')},
    {l:k?'Child\'s choice (or they tap a thumb)':'Pick a food first',btns:k?[{t:'👍 likes',on:S.cp[k]==='y',f:()=>{const cp=Object.assign({},S.cp);cp[k]='y';set({cp});}},{t:'👎 doesn\'t',on:S.cp[k]==='n',f:()=>{const cp=Object.assign({},S.cp);cp[k]='n';set({cp});}}]:[]},
    {l:'Not yet: model their sentence once',f:()=>{if(k&&S.cp[k])word((S.cp[k]==='y'?'ml_':'md_')+k);}},
    {l:'Clear',f:()=>set({zk:null,cp:{}})}];}
  if(n===5){const st=S.mstage;return[
    {l:st===0?'Waiting for a guess ("Pizza?") or "What\'s this?"':st===1?`Lid up: ${S.mk}. Waiting for "This is ${FW(S.mk)}."`:'Star given. Next plate!',note:st===0?'Tapping the plate only shakes it.':''},
    {l:'"What do you think it is?"',q:1,f:()=>word('n_guess')},
    {l:'Heard a guess or a question ✓ Lift the lid',f:()=>{set({mlid:false,mstage:1});}},
    {l:`They said "This is ${FW(S.mk)}." ✓ Star!`,f:()=>{if(S.mstage!==1)return;set({mstage:2,stars:Math.min(6,S.stars+1)});fire({t:'celebrate'});}},
    {l:'Not yet: model it once, they try again',f:()=>{if(S.mstage===0){set({});word('n_whatsthis');}else word('m_'+S.mk);},m:st===0?'Plays "What\'s this?"':`Plays "This is ${FW(S.mk)}."`},
    {l:'Shake the plate (hint)',f:()=>fire({t:'shake',sel:'#mplate'})},
    {l:'Next plate',f:()=>set({mk:pick(FOODS.filter(x=>x!==S.mk)),mlid:true,mstage:0})},
    {l:'New game',f:()=>set({stars:0,mk:pick(FOODS),mlid:true,mstage:0})}];}
  if(n===6)return[
    {l:'"Tell me about your food."',q:1,f:()=>word('n_tell')},
    {l:`${N}: "Do you like …?"`,btns:S.plate.map(k=>({t:`${FW(k)}?`,q:1,f:()=>sayL(c,'doyou_'+k)}))},
    {l:'They asked "What\'s this?" → lift your lid',btns:S.tfood.map((k,i)=>({t:`${FW(k)} ${S.tpref[i]==='y'?'👍':'👎'}`,on:S.topen[i],f:()=>{const o=S.topen.slice();o[i]=!o[i];set({topen:o});}}))},
    {l:'Your covered food',btns:[{t:'New food',f:()=>set({tfood:shuffle(ALL).slice(0,2),topen:[false,false]})},{t:'Swap 👍/👎',f:()=>set({tpref:S.tpref.slice().reverse()})}]},
    {l:'Empty the child\'s plate',f:()=>set({plate:[]})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','What do you think is under the lids?'],2:['listen','Listen and say. Find the food!'],3:['listen',"What's this? Say \"This is…\""],4:['talk','Do you like it? Say "I like…" or "I don\'t like…"'],5:['play',"Guess the food! Or ask \"What's this?\""],6:['talk','Make your plate! Tell me about your food.'],7:['review','Look what you can do! Say it.']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,stepsAll(n));}
