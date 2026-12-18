// SEARCH: An interactive online English lesson for young children: describing toys with big, small, old, new, long, short, It's a big teddy bear. It's small. That's an old car. Those are new balls., a toy store with mystery boxes, a Toy Shop Sort game where the child describes each toy before it is sorted, a presents-for-friends challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u8l1',title:"Big and Small",num:1};
const NOUN={teddy:'teddy bear',ball:'ball',doll:'doll',robot:'robot',car:'car',kite:'kite',block:'block',train:'train',pencil:'pencil'};
const PLN=k=>NOUN[k]+'s';
const DIMS={size:['big','small'],age:['old','new'],len:['long','short']};
const DIM_OF={big:'size',small:'size',old:'age',new:'age',long:'len',short:'len'};
// Every toy the lesson can show: adjective + toy (+ n: 3 = a group, "Those are …").
const ITEMS=[];
['teddy','ball','robot','doll'].forEach(k=>['big','small'].forEach(adj=>ITEMS.push({k,adj})));
['car','teddy','kite','doll'].forEach(k=>['old','new'].forEach(adj=>ITEMS.push({k,adj})));
['ball','car','block'].forEach(k=>['old','new'].forEach(adj=>ITEMS.push({k,adj,n:3})));
['train','pencil'].forEach(k=>['long','short'].forEach(adj=>ITEMS.push({k,adj})));
const iid=it=>`${it.adj}_${it.k}${it.n>1?'_p':''}`;
const IT={};ITEMS.forEach(it=>IT[iid(it)]=it);
const sent=it=>it.n>1?`Those are ${it.adj} ${PLN(it.k)}.`:`It's ${AA(it.adj)} ${NOUN[it.k]}.`;
const sentGap=it=>it.n>1?`Those are ${GAP} ${GAP}.`:`It's ${it.adj==='old'?'an':'a'} ${GAP} ${GAP}.`;
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  look:{t:'Look!',f:'excited'},wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // model talk (characters)
  look_big:{t:"Look! It's a big teddy bear!",f:'excited'},this_small:{t:"And this one? It's small!",f:'happy'},wow_big:{t:"Wow! It's big!",f:'surprised'},
  thats_old:{t:"That's an old car.",f:'ok'},those_new:{t:'Those are new cars!',f:'excited'},oh_old:{t:"Oh! It's old.",f:'surprised'},
  look_long:{t:"Look! It's a long train!",f:'excited'},this_short:{t:"And this one? It's short!",f:'happy'},wow_long:{t:"Wow! It's long!",f:'surprised'},
  q_size:{t:'Is it big or small?',q:1},q_age:{t:'Is it old or new?',q:1},q_len:{t:'Is it long or short?',q:1},q_agep:{t:'Are they old or new?',q:1},
  tell:{t:'Tell me about it.',q:1},tellp:{t:'Tell me about those.',q:1},
  thanks:{t:'Thank you! I like it!',f:'excited'},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_box:{t:"What's in the box?",q:1,who:'narr'},n_tell:{t:'Tell me about it.',q:1,who:'narr'},n_tellp:{t:'Tell me about those.',q:1,who:'narr'},
  n_who:{t:'Who is it for?',q:1,who:'narr'},n_welcome:{t:'Welcome to the toy store!',who:'narr'},
};
['big','small','old','new','long','short'].forEach(a=>{LINES['w_'+a]={t:a,who:'narr'};LINES['find_'+a]={t:`Find the ${a} one.`,q:1,who:'narr'};LINES['m_s_'+a]={t:`It's ${a}.`,who:'narr'};});
Object.keys(NOUN).forEach(k=>LINES['n_'+k]={t:CAPW(AA(NOUN[k]))+'!',who:'narr'});
ITEMS.forEach(it=>{LINES['m_'+iid(it)]={t:sent(it),who:'narr'};});
const LINE_ORDER=['hello','look_big','this_small','thats_old','those_new','look_long','this_short','q_size','tell','thanks','wow','great','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['isla'],2:['zoe'],3:['isla','zoe'],4:['leo'],5:['alex'],6:['isla'],7:['zoe'],8:['isla','alex','leo','zoe']};
// Slide 1 mystery boxes: each box is the size of what is inside.
const BOXES=[{id:'big_teddy',w:250,h:250},{id:'small_teddy',w:120,h:120},{id:'long_train',w:400,h:150},{id:'short_train',w:180,h:150},{id:'old_car',w:190,h:160}];
const CARDS=['big_teddy','small_teddy','old_car','new_car','long_train','short_train'];
const MODEL={size:{A:'big_teddy',B:'small_teddy',a:'look_big',b:'this_small',alt:'wow_big'},age:{A:'old_car',B:'new_car_p',a:'thats_old',b:'those_new',alt:'oh_old'},len:{A:'long_train',B:'short_train',a:'look_long',b:'this_short',alt:'wow_long'}};
// Game rounds: the toys that come down the belt.
const ROUND={size:['big_teddy','small_ball','big_robot','small_doll','small_teddy','big_ball'],age:['old_car','new_kite','new_ball_p','old_teddy','new_doll','old_block_p'],len:['long_train','short_pencil','long_pencil','short_train']};
const SHOP=['big_teddy','small_teddy','old_kite','new_kite','long_train','short_train','new_ball_p','old_doll'];
const RTOYS=['big_robot','small_ball','old_car','new_kite_p','long_pencil','short_train'];
['new_kite_p'].forEach(id=>{const [adj,k]=id.split('_');const it={k,adj,n:3};IT[id]=it;LINES['m_'+id]={t:sent(it),who:'narr'};});
const STATE0=()=>({cap:null,hl:null,bx:{},quiz:0,clue:null,res:null,rv:0,
  md:'size',mfr:0,
  gi:'big_ball',gfr:0,
  sr:'size',si:0,sst:0,bins:{},stars:0,
  cur:null,gz:[],ga:[],said:[],dfr:0,
  rk:'big_robot',rfr:0,fx:null});

// Where an item sits inside a W x H area: size, length and old / new all come from the item.
function ikey(it){return it.k==='train'||it.k==='pencil'?it.k+(it.adj==='long'?'L':'S'):it.k;}
function geom(it,W,H){const key=ikey(it),n=it.n||1,f=n>1?n*.78+.22:1,vb=U8.box(key);let one;
  if(it.adj==='short'||it.adj==='long'){const ref=U8.box(key.replace(/S$/,'L'));const s=Math.min(W/ref[0],H/ref[1]);one=vb[0]*s;}
  else{one=Math.min(W/f,H*vb[0]/vb[1]);if(it.adj==='small')one*=.5;}
  return {key,w:one*f,h:one*vb[1]/vb[0]};}
function itemAt(id,x,y,W,H,o){const it=IT[id],g=geom(it,W,H);o=Object.assign({n:it.n,old:it.adj==='old',nw:it.adj==='new'},o||{});return toy(g.key,x+(W-g.w)/2,y+H-g.h,g.w,o);}
function pic(id,W,H){return `<div style="position:relative;width:${W}px;height:${H}px">${itemAt(id,0,0,W,H)}</div>`;}

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'The toy store',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'"Welcome to the toy store! What\'s in the box?" The boxes are big, small, long and short. The child guesses, then taps a box to open it.',does:'Guesses, points, names a toy.',goal:'Notices that the toys are different sizes.',
  br:[['Names a toy','"Yes! A teddy bear!" Open the box.'],['Says it in their language','"Yes! In English: teddy bear!"'],['Says "Big!"','Great! "Yes, it\'s big!"'],['No answer','"Look! A big box! What\'s in it?" Open it together.']],
  tips:['Don\'t teach yet. Just guess and notice big and small.']},
 {n:2,title:'Describing words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Play each word in pairs with a gesture (big: arms wide, small: fingers close, long: hands apart, short: hands close, old: slow and bent, new: jazz hands). Then mix it up: "Find the small one." The words hide, so the child must listen.',does:'Copies the gesture, finds and says the word.',goal:'Recognizes and says big, small, old, new, long, short.',
  br:[['Finds it and says it','"Yes! Small!" Next clue.'],['Finds it, says nothing','"Is it big or small?" Wait.'],['Finds the opposite','"That\'s big. Find the small one."'],['Does the gesture only','Great! "And the word?" Wait.']],
  tips:['Teach the words in pairs: big and small together, then old and new, then long and short.']},
 {n:3,title:"It's a big teddy bear!",stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Isla and Zoe look at two toys: "Look! It\'s a big teddy bear!" "And this one? It\'s small!" Then old and new cars: "That\'s an old car." "Those are new cars!" Play the other answer too.',does:'Listens, then describes a toy.',goal:'Hears "It\'s a big ___." "It\'s small." "That\'s an old ___." "Those are new ___."',
  br:[['Says "Big."','"Yes! It\'s a big teddy bear!" Show the frame.'],['Says the full sentence','Celebrate. Next pair.'],['Says "Old car."','"That\'s an old car!" Recast.'],['No answer','Play the talk again, then the frame.']],
  tips:['Point at one toy for "It\'s" and "That\'s", sweep your hand over the group for "Those are".']},
 {n:4,title:'Your turn',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'A toy pops up. Leo asks a choice: "Is it big or small?" The child answers "It\'s big." Then Leo asks "Tell me about it." and the child chooses the words: "It\'s a big ball."',does:'Answers the choice, then describes on their own.',goal:'Says "It\'s ___." then "It\'s a ___ ___." by choice.',
  br:[['Says "Big."','"Yes! It\'s big!" Then: "Tell me about it."'],['Says "It\'s a big ball."','Celebrate. Next toy.'],['Says "Ball big."','"It\'s a big ball!" Recast, they try again.'],['No answer','Do the gesture, offer the choice again.']],
  tips:['Accept one correct word first, then invite the full sentence.']},
 {n:5,title:'Toy Shop Sort',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'Toys come down the belt. The child describes each toy ("It\'s a big teddy bear.", "Those are new balls."). Only then it goes into its basket. Three rounds: big / small, old / new, long / short.',does:'Describes the toy before it is sorted.',goal:'Describes toys with size, age and length words.',
  rules:'Rule: describe the toy to sort it. Tapping does nothing.',
  br:[['Describes it','It goes into the basket. Star!'],['Says one word ("Big!")','Star for the word, then model the sentence.'],['Taps, says nothing','The toy shakes. "Tell me about it." Wait.'],['Says the wrong word','"Hmm, look! Is it big or small?"']],
  tips:['The basket words appear only after the child says them.','Use "Not yet" to model, then let them say it again.']},
 {n:6,title:'Presents for friends',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'"Choose a present for Zoe and a present for Alex." The child picks toys and tells you about each one: "It\'s a big teddy bear." "For Zoe!" React to the choice, ask "Why?" if they are ready, and let the friends say thank you.',does:'Chooses two presents and describes them.',goal:'Describes and explains choices in a real exchange.',
  br:[['Says "A big teddy."','"A big teddy bear! For Zoe? Cool!"'],['Says only "Zoe."','"For Zoe! Tell me about it."'],['Explains ("Zoe likes…")','Great! React to the reason.'],['Asks you','Choose one too and describe it.']],
  tips:['Any choice is right. React to the reason, don\'t correct it.','"Because" is a bonus, never required.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'Point to a toy: "Tell me about it." The child describes it on their own. Praise describing and choosing.',does:'Describes one toy on their own.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','Give the choice "big or small?", then celebrate.']],
  tips:['Praise the talking, not just the right word.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes big / small, old / new, long / short','Answers a choice: "It\'s big."','Describes a toy: "It\'s a big ___."','Uses "That\'s an old ___." / "Those are new ___."','Chooses and describes presents for friends'];
const WORD_LIST=['big','small','old','new','long','short',"It's a ___ ___.","That's ___.",'Those are ___.'];
const GUIDE=[['"Big!"','"Yes! It\'s a big teddy bear!" Accept the word, expand it.'],['"Ball big."','"It\'s a big ball!" Recast, smile, move on.'],['"It\'s old car."','"It\'s an old car." Model "an" lightly, never stop the talk.'],['Mixes long and big','Show with your hands: long (apart), big (arms round).'],['Says a color too ("a big red ball")','Great! Accept every extra word.'],['Silence or unsure','Offer a choice: "Big or small?" Use the gesture. Wait.']];
const RECAP=[{k:'teddy',t:'Big and small'},{k:'block',t:'Old and new'},{k:'trainL',t:'Long and short'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Toy (or the child taps one)',btns:RTOYS.map(id=>({t:id.replace(/_p$/,'s').replace('_',' '),on:S.rk===id,f:()=>set({rk:id,rfr:0})}))},
  {l:`${N}: "Tell me about it."`,q:1,f:()=>{set({rfr:1});sayL(c,IT[S.rk].n>1?'tellp':'tell');}},
  {l:'They said it ✓ show the sentence',f:()=>{set({rfr:2});fire({t:'celebrate'});}},
  {l:'Not yet: model once, they try again',f:()=>{set({rfr:1});word('m_'+S.rk);}}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
// A picture card: the toy drawn to size, its word underneath (hidden in a quiz).
function icd(id,t,x,y,w,h,o){o=o||{};return `<div class="bbc${o.on?' on':''}${o.ok?' ok':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.act?` data-act="${o.act}"`:''}${o.id?` id="${o.id}"`:''}>${o.num?`<div class="num">${o.num}</div>`:''}${o.ok?'<div class="tick">✓</div>':''}<div class="pic">${pic(id,w-60,h-(t!=null?110:50))}</div>${t!=null?`<div class="lab${o.hid?' hid':''}"${o.fs?` style="font-size:${o.fs}px"`:''}>${T(t)}</div>`:''}</div>`;}
const STORE=b=>storeBg(b,{noShelves:1,plain:1});
const shelf=(x,y,w)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:34px;background:#C98B4E;border:5px solid #1A1A1A;border-radius:8px;z-index:2"></div>`;
const FACE={isla:'excited',zoe:'happy',alex:'happy',leo:'happy'};
function recapStage(add,makeFig,cast,nm){
  add(bbBg(STORE));
  add(bbFig(face(cast[0],'excited'),40,800,560));
  RTOYS.forEach((id,i)=>add(icd(id,null,480+(i%3)*360,150+Math.floor(i/3)*300,330,270,{on:S.rk===id,act:'rk:'+id})));
  if(S.rfr===1)add(bbSent(sentGap(IT[S.rk])));
  if(S.rfr===2)add(bbSent(sent(IT[S.rk])));
}
function giftBox(x,y,w,h,act){return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:4;cursor:pointer" data-act="${act}" id="${act.replace(':','_')}"><svg viewBox="0 0 ${w} ${h}" style="width:100%;height:100%;overflow:visible" preserveAspectRatio="none"><rect x="3" y="3" width="${w-6}" height="${h-6}" rx="12" fill="#5FA8E6" stroke="#1A1A1A" stroke-width="6"/><rect x="${w/2-14}" y="3" width="28" height="${h-6}" fill="#EF8A68" stroke="#1A1A1A" stroke-width="4"/><rect x="3" y="${h/2-12}" width="${w-6}" height="24" fill="#EF8A68" stroke="#1A1A1A" stroke-width="4"/><path d="M${w/2} 6q-34-34-40-6t40 6q34-34 40-6t-40 6z" fill="#EF8A68" stroke="#1A1A1A" stroke-width="4"/><text x="${w/2}" y="${h/2+(h>140?60:44)}" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="${Math.min(70,h*.4)}" fill="#fff" stroke="#1A1A1A" stroke-width="3">?</text></svg></div>`;}
function renderSlide(n,add,makeFig,cast,nm){
  if(n===1){
    add(bbBg(b=>storeBg(b,{noShelves:1})));
    add(shelf(40,640,1250));
    let x=60;BOXES.forEach(b=>{const open=!!S.bx[b.id],y=640-b.h;
      if(open)add(itemAt(b.id,x-10,y-10,b.w+20,b.h+10,{hl:S.hl===b.id,pop:'bx'+b.id}));
      else add(giftBox(x,y,b.w,b.h,'bx:'+b.id));x+=b.w+20;});
    add(bbFig(face(cast[0],'excited'),1300,840,600));
    add(bbBub('n_welcome',640,170,{r:1,tx:60,t:"Welcome to the toy store! What's in the box?",fs:40}));
  }else if(n===2){
    add(bbBg(STORE));
    [0,1,2].forEach(p=>add(`<div style="position:absolute;left:${40+p*410}px;top:150px;width:390px;height:720px;border-radius:40px;background:rgba(255,255,255,.55);border:4px dashed #C98B4E;z-index:1"></div>`));
    CARDS.forEach((id,i)=>{const adj=IT[id].adj;add(icd(id,adj,55+Math.floor(i/2)*410,i%2?520:170,360,330,{num:i+1,on:S.hl===id,ok:S.res===id,id:'c_'+id,act:'c:'+id,hid:S.quiz&&!(S.res===id&&S.rv)}));});
    add(bbFig(face(cast[0],'happy'),1265,880,560));
  }else if(n===3){
    const m=MODEL[S.md],[a,b]=cast,alt=S.hl===m.alt;
    add(bbBg(STORE));
    add(bbFig(face(a,'excited'),60,800,500)+bbFig(face(b,alt?'surprised':'happy'),1260,800,500));
    add(shelf(400,600,800));
    add(itemAt(m.A,420,230,360,370,{hl:S.mfr===1||S.mfr===3,pop:'A'+m.A}));
    add(itemAt(m.B,820,230,360,370,{hl:S.mfr===2,pop:'B'+m.B}));
    add(bbBub(m.a,150,150,{fs:40,tx:60}));
    add(bbBub(alt?m.alt:m.b,880,150,{fs:40,r:1,tx:60}));
    add(S.mfr===3?bbSent(sentGap(IT[m.A])):bbSent(sent(IT[S.mfr===2?m.B:m.A])));
  }else if(n===4){
    const it=IT[S.gi],d=DIM_OF[it.adj],qk='q_'+d+(it.n>1&&d==='age'?'p':''),tk=it.n>1?'tellp':'tell';
    add(bbBg(STORE));
    add(`<div class="bbspot" style="left:330px;top:160px;width:680px;height:470px"></div>`);
    add(itemAt(S.gi,380,190,580,410,{pop:'g'+S.gi}));
    DIMS[d].forEach((adj,i)=>{const ex=CARDS.find(id=>IT[id].adj===adj);add(icd(ex,adj,40,180+i*330,250,300,{fs:44,on:S.gfr>=2&&it.adj===adj}));});
    add(bbFig(face(cast[0],'happy'),1180,800,560));
    const fr=S.gfr;
    add(bbBub(fr>=3?tk:qk,1040,170,{fs:40,r:1,tx:150}));
    if(fr===2)add(bbSent(it.n>1?`They're ${it.adj}.`:`It's ${it.adj}.`));
    if(fr===3)add(bbSent(sentGap(it)));
    if(fr===4)add(bbSent(sent(it)));
  }else if(n===5){
    add(bbBg(STORE));
    const q=ROUND[S.sr],[a,b]=DIMS[S.sr],cur=q[S.si];
    add(bbStars(S.stars,q.length,800-q.length*39,140));
    [[a,50],[b,1150]].forEach(([adj,x])=>{const inb=(S.bins[S.sr]||[]).filter(id=>IT[id].adj===adj);const ex=ROUND[S.sr].find(id=>IT[id].adj===adj);
      add(`<div class="bin${cur&&S.sst&&IT[cur].adj===adj?' on':''}" style="left:${x}px;top:330px;width:400px;height:360px"><div class="bi">${pic(ex,140,100)}</div>${inb.length?`<span class="tl">${T(adj)}</span>`:''}</div>`);
      inb.forEach((id,i)=>add(itemAt(id,x+15+(i%3)*125,350+Math.floor(i/3)*150,120,120,{pop:'in'+id})));});
    add(`<div class="belt" style="left:520px;top:640px;width:560px"></div>`);
    if(cur&&!S.sst)add(itemAt(cur,540,240,520,400,{id:'gt',attr:'data-act="gt"',pop:'gt'+cur}));
    if(!cur)add(bbSent('All sorted! ★'));
    else add(S.sst?bbSent(sent(IT[cur])):bbSent(sentGap(IT[cur])));
  }else if(n===6){
    add(bbBg(STORE));
    [['zoe',60],['alex',560]].forEach(([f,x])=>{const id=(f==='zoe'?S.gz:S.ga)[0],ok=S.said.includes(f);
      add(`<div class="bbspot${id?' sel':''}" style="left:${x}px;top:150px;width:460px;height:340px" data-act="to:${f}"></div>`);
      add(bbFig(face(f,ok?'excited':'happy'),x+20,480,310));
      if(id)add(itemAt(id,x+210,190,230,270,{ok,pop:'gift'+f+id}));
      else add(`<div style="position:absolute;left:${x+280}px;top:200px;font:700 140px Fredoka,system-ui,sans-serif;color:#EF8A68;z-index:3;pointer-events:none">?</div>`);
      add(`<div class="chip" style="left:${x+130}px;top:455px;font-size:34px;padding:6px 22px;z-index:4;opacity:1">For ${CH[f].name}</div>`);
      if(ok)add(bbBub('thanks',x+40,160,{fs:30,tx:60,cls:'new'}));});
    add(bbFig(face(cast[0],'happy'),1220,740,560));
    SHOP.forEach((id,i)=>add(`<div class="bbspot${S.cur===id?' sel':''}" style="left:${40+i*145}px;top:540px;width:130px;height:150px;border-radius:24px" data-act="pk:${id}"></div>`+itemAt(id,50+i*145,552,110,126)));
    const say=[S.cur?sent(IT[S.cur]):"It's a big teddy bear.",'For Zoe!','For Alex!'];
    add(`<div class="bbsay">You can say:${say.map(t=>`<span>${T(t)}</span>`).join('')}</div>`);
  }
}
function sayL(c,k){set({hl:k});sayLine(c,k,{nb:1});}
// A listening clue shows in the top bar, never over the cards.
function bbQ(){return S.clue&&SLIDES[S.slide].n===2&&LINES['find_'+S.clue]?{t:LINES['find_'+S.clue].t,k:'ask'}:null;}
function afterRender(n){bbAfter(n);playFx();}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='bx'){const b=Object.assign({},S.bx);b[k]=true;set({bx:b,hl:k});word('n_'+IT[k].k);}
  if(n===2&&t==='c'){if(S.clue){if(IT[k].adj===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else if(!S.quiz){set({hl:k});word('w_'+IT[k].adj);}}
  if(n===5&&t==='gt')fire({t:'shake',sel:'#gt'}); // tapping alone never sorts it
  if(n===6&&t==='pk')set({cur:k,dfr:1});
  if(n===6&&t==='to'&&S.cur){if(k==='zoe')set({gz:[S.cur],said:S.said.filter(x=>x!=='zoe')});else set({ga:[S.cur],said:S.said.filter(x=>x!=='alex')});}
  if(n===7&&t==='rk')set({rk:k,rfr:0});
}
function onDone(m){}
function sortNow(){const q=ROUND[S.sr],cur=q[S.si];if(!cur||S.sst)return;const b=Object.assign({},S.bins);b[S.sr]=(b[S.sr]||[]).concat([cur]);
  set({sst:1,bins:b,stars:Math.min(q.length,S.stars+1)});fire({t:'celebrate'});word('m_'+cur);
  setTimeout(()=>{if(SLIDES[S.slide].n===5&&ROUND[S.sr][S.si]===cur&&S.sst)set({si:S.si+1,sst:0});},2600);}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:'"Welcome to the toy store! What\'s in the box?"',q:1,f:()=>{set({hl:'n_welcome'});word('n_box');},m:'Accept guesses, pointing, any word'},
    {l:`${N}: "Look!"`,f:()=>sayL(c,'look')},
    {l:'Open a box (or the child taps one)',btns:BOXES.map(b=>({t:b.id.replace('_',' '),on:!!S.bx[b.id],f:()=>{const x=Object.assign({},S.bx);x[b.id]=!x[b.id];set({bx:x,hl:x[b.id]?b.id:null});if(x[b.id])word('n_'+IT[b.id].k);}}))},
    {l:`${N}: "Wow!"`,f:()=>sayL(c,'wow')},
    {l:'Close them all again',f:()=>set({bx:{},hl:null})}];
  if(n===2)return[
    {l:'Play a word (in pairs)',btns:CARDS.map(id=>({t:'▶ '+IT[id].adj,on:S.hl===id,f:()=>{set({hl:id,clue:null,quiz:0});word('w_'+IT[id].adj);}}))},
    {l:'Mix it up: "Find the … one" (words hide)',btns:[{t:'Random',hot:1,f:()=>{const a=pick(CARDS.map(id=>IT[id].adj).filter(x=>!S.res||x!==IT[S.res].adj));set({clue:a,res:null,hl:null,quiz:1,rv:0});word('find_'+a);}}].concat(CARDS.map(id=>{const a=IT[id].adj;return {t:a,on:S.clue===a,q:1,f:()=>{set({clue:a,res:null,hl:null,quiz:1,rv:0});word('find_'+a);}};}))},
    {l:S.clue?`Waiting: the clue is "${S.clue}"`:S.res?`Found: ${IT[S.res].adj} ✓ Now they say it`:'Give a clue',note:S.res?'"Is it big or small?" Wait for the word.':'Wrong taps shake. Replay the clue if needed.'},
    {l:'They said it ✓ show the word',f:()=>{if(S.res){set({rv:1});word('w_'+IT[S.res].adj);}}},
    {l:'Not yet: play the word, they try again',f:()=>{if(S.res)word('w_'+IT[S.res].adj);}},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3){const [a,b]=cast,m=MODEL[S.md];return[
    {l:'Pair',btns:[['size','big / small'],['age','old / new'],['len','long / short']].map(([k,t])=>({t,on:S.md===k,f:()=>set({md:k,mfr:0})}))},
    {l:`▶ Play the talk: ${nm(a)}, then ${nm(b)}`,q:1,f:()=>{(async()=>{const t=++seqTok;set({mfr:1});const pt=!!CH[a].poses.point;if(pt)fire({t:'pose',c:a,pose:'point'});sayL(a,m.a);await waitDone(a,m.a);if(t!==seqTok)return;if(pt)fire({t:'pose',c:a,pose:'point'});await wait(300);set({mfr:2});sayL(b,m.b);})();}},
    {l:`Another answer: ${nm(b)} "${LINES[m.alt].t}"`,f:()=>{set({mfr:1});sayL(b,m.alt);}},
    {l:'One line at a time',btns:[{t:`${nm(a)}: ${LINES[m.a].t}`,f:()=>{set({mfr:1});sayL(a,m.a);}},{t:`${nm(b)}: ${LINES[m.b].t}`,f:()=>{set({mfr:2});sayL(b,m.b);}}]},
    {l:`Child's turn: frame "${sentGap(IT[m.A]).replace(/<[^>]+>&nbsp;<\/span>/g,'___')}"`,q:1,f:()=>set({mfr:3})},
    {l:'They said it ✓ show the full sentence',f:()=>{set({mfr:1});fire({t:'celebrate'});}},
    {l:'Not yet: model once, they try again',f:()=>{set({mfr:3});word('m_'+m.A);}}];}
  if(n===4){const it=IT[S.gi],d=DIM_OF[it.adj],qk='q_'+d+(it.n>1&&d==='age'?'p':'');return[
    {l:'Toy',btns:[{t:'Random',hot:1,f:()=>set({gi:pick(ITEMS.map(iid).filter(x=>x!==S.gi)),gfr:0})}].concat(['big_ball','small_robot','old_teddy','new_kite','new_car_p','long_pencil'].map(id=>({t:id.replace(/_p$/,'s').replace('_',' '),on:S.gi===id,f:()=>set({gi:id,gfr:0})})))},
    {l:`${N}: "${LINES[qk].t}"`,q:1,f:()=>{set({gfr:1});sayL(c,qk);}},
    {l:`They answered ✓ show "${it.n>1?"They're":"It's"} ${it.adj}."`,f:()=>set({gfr:2})},
    {l:`${N}: "${LINES[it.n>1?'tellp':'tell'].t}" (frame)`,q:1,f:()=>{set({gfr:3});sayL(c,it.n>1?'tellp':'tell');}},
    {l:'They said it ✓ show the full sentence',f:()=>{set({gfr:4});fire({t:'celebrate'});},m:sent(it)},
    {l:'Not yet: model once, they try again',f:()=>{set({gfr:3});word('m_'+S.gi);}}];}
  if(n===5){const q=ROUND[S.sr],cur=q[S.si];return[
    {l:'Round',btns:[['size','big / small'],['age','old / new'],['len','long / short']].map(([k,t])=>({t,on:S.sr===k,f:()=>set({sr:k,si:0,sst:0,stars:0})}))},
    {l:cur?(S.sst?`Sorted: ${sent(IT[cur])} ✓`:`Waiting: ${sent(IT[cur])}`):'Round finished! Choose the next round.',note:cur&&!S.sst?'Tapping the toy only shakes it.':''},
    {l:`"${LINES[cur&&IT[cur].n>1?'n_tellp':'n_tell'].t}"`,q:1,f:()=>word(cur&&IT[cur].n>1?'n_tellp':'n_tell')},
    {l:'They described it ✓ sort it + star',hot:1,f:sortNow},
    {l:'Not yet: model the sentence, they try again',f:()=>{if(cur)word('m_'+cur);}},
    {l:'Next toy →',f:()=>{if(cur)set({si:S.si+1,sst:0});}},
    {l:'Play this round again',f:()=>{const b=Object.assign({},S.bins);b[S.sr]=[];set({bins:b,si:0,sst:0,stars:0});}}];}
  if(n===6){const placed=[['zoe',S.gz[0]],['alex',S.ga[0]]].filter(x=>x[1]);return[
    {l:'"Choose a present. Who is it for?"',q:1,f:()=>word('n_who'),m:'The child taps a toy, then a box (or you do it)'},
    {l:'Put the chosen toy in a box',btns:[{t:'For Zoe',f:()=>{if(S.cur)set({gz:[S.cur]});}},{t:'For Alex',f:()=>{if(S.cur)set({ga:[S.cur]});}}]},
    {l:'"Tell me about it." (frame on/off)',q:1,f:()=>{set({dfr:S.dfr?0:1});if(!S.dfr)word('n_tell');},on:!!S.dfr},
    {l:'They described it ✓ the friend says thank you',btns:placed.map(([f,id])=>({t:`${CH[f].name}: ${sent(IT[id])}`,on:S.said.includes(f),f:()=>{if(!S.said.includes(f)){set({said:S.said.concat([f])});fire({t:'celebrate'});}word('m_'+id);setTimeout(()=>sayL(f,'thanks'),2200);}}))},
    {l:'Not yet: model the sentence, they try again',btns:placed.map(([f,id])=>({t:'▶ '+sent(IT[id]),f:()=>word('m_'+id)}))},
    {l:'Empty the presents',f:()=>set({gz:[],ga:[],said:[],cur:null})}];}
  return[];
}

/* ---------- Basic style header + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={"1": ["look", "Look! What's in the box?"], "2": ["listen", "Listen and say. Do the action."], "3": ["listen", "Listen. Then you say it."], "4": ["choose", "Look at the toy. Answer Leo."], "5": ["play", "Tell me about it! Then it goes in the basket."], "6": ["talk", "Choose a present for Zoe and Alex."], "7": ["review", "Look what you can do! Point and tell me about it."]};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,stepsAll(n));}
