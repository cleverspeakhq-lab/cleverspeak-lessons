// SEARCH: An interactive online English lesson for young children: toys (doll, ball, car, kite), What is it? It's a ball., How many balls? Two balls., a mystery toy bag, a pretend toy shop counting game, a choose-my-toys challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u3l2',title:"Toy Time",num:2};
const TOYS=['doll','ball','car','kite'];
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  whatis:{t:'What is it?',q:1},whattoys:{t:'What toys do you have?',q:1},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_inbag:{t:'What do you think is in the bag?',q:1,who:'narr'},n_which:{t:'Which toy do you like?',q:1,who:'narr'},
  n_favtoy:{t:"What's your favorite toy?",q:1,who:'narr'},n_count:{t:"Let's count!",who:'narr'},
};
TOYS.forEach(k=>{
  LINES['its_'+k]={t:`It's a ${k}.`,r:1,f:'happy'};LINES['hm_'+k]={t:`How many ${k}s?`,q:1};LINES['ilike_'+k]={t:`I like ${k}s!`,f:'happy'};
  LINES['w_'+k]={t:k,who:'narr'};LINES['wp_'+k]={t:k+'s',who:'narr'};LINES['n_like_'+k]={t:`Do you like ${k}s?`,q:1,who:'narr'};
  for(let n=1;n<=6;n++){LINES[`cnt_${n}_${k}`]={t:capQ(n,k)+'.',r:1,f:'happy'};LINES[`want_${n}_${k}`]={t:`I want ${qty(n,k)}.`,q:1,who:'narr'};}
});
const LINE_ORDER=['hello','whatis','its_ball','its_car','hm_ball','cnt_2_ball','whattoys','ilike_kite','wow','cool','great','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['alex'],2:['zoe'],3:['leo'],4:['isla'],5:['zoe'],6:['alex'],7:['leo'],8:['isla','alex','leo','zoe']};
const rndToy=not=>{const a=TOYS.filter(k=>k!==not);return a[Math.floor(Math.random()*a.length)];};
const restock=()=>{const s={};TOYS.forEach(k=>s[k]=2+Math.floor(Math.random()*4));return s;};
const STATE0=()=>({cap:null,lit:null,toy:'ball',sil:true,rev:false,hl:null,liked:null,peek:0,fr:false,n:2,flip:Math.random()<.5,ans:null,asked:false,
  stock:restock(),basket:{},req:null,stars:0,swap:false,box:{},fav:null,rn:2,rq:false});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Toy bag',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:"Ask \"What's in the bag?\" The child guesses. Tap the bag to show the toy. Tap again for the next toy.",does:'Guesses (any word, any language, or pointing).',goal:"What is it? It's a ball.",
  br:[['Guesses right','"Yes! It\'s a ball!" Reveal it.'],['Guesses something else','"Maybe! Let\'s look." Reveal: "It\'s a ball."'],['Uses their own language','Fine. Reveal and say it in English.'],['No answer','Shake the bag, show the shadow, then reveal.']],
  tips:['Play two or three toys if there is time. Don\'t teach yet.']},
 {n:2,title:'Toy words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:"Point to each toy and say it: doll, ball, car, kite. The child says it after you. Ask \"Which toy do you like?\"",does:'Taps and names toys. Says which toy they like.',goal:"ball, car, doll, kite",
  br:[['Names a toy','"Yes, a car! Do you like cars?"'],['Says "Yes" / "No"','Accept it: "Me too!" or "No? OK!"'],['Points to a toy','"The kite! I like kites!"'],['No answer','Play the word and point together.']],
  tips:['Model "I like ___s" but don\'t make them repeat it.','No grammar talk about the "s". Just use it.']},
 {n:3,title:'What is it?',stage:'Stage 3 · Language model · 4 min',min:4,slots:1,
  say:"Read Leo's question. Tap the picture to show a bit more. The child guesses: \"It's a car!\"",does:'Guesses the toy, then says "It\'s a ___."',goal:"What is it? It's a ___.",
  br:[['Says "Car."','"Yes, it\'s a car!" Show the frame and invite the full phrase.'],['Says "It\'s a car."','Celebrate. New toy.'],['Wrong guess','"Hmm, let\'s look more." Peek.'],['No answer','Peek more, then give two choices: "Car or kite?"']],
  tips:['The child can tap the picture to see more.','Each new toy is a fresh chance to say the full phrase.']},
 {n:4,title:'How many?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:"Read Isla's question. The child counts and taps the answer. Tap the toys for a new picture.",does:'Counts, taps the answer and says it.',goal:"One ball. Two balls.",
  br:[['Says "Two ball."','"Two balls! Great." Then the next group.'],['Says "Two."','"Two balls! Yes!" Point to the answer.'],['Taps the wrong one','Count together: "One, two. Two balls."'],['Asks "How many?"','Great! Answer it and swap roles.']],
  tips:['Model the plural gently. Never explain the grammar.','Let the child ask "How many?" once too.']},
 {n:5,title:'Toy Shop Count',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'You: "I want two kites." The child finds them, puts them in the basket and says "Two kites." Then swap: the child asks you.',does:'Listens, counts toys into the basket, says how many.',goal:"I want two cars.",
  br:[['Counts right and says it','Star! "Thank you!" New order.'],['Counts right, says nothing','"How many kites?" Wait for the words.'],['Wrong toy or number','"Hmm, I want two kites." Say it again.'],['Wants to be the shopper','Swap! They say "I want…". You count.']],
  tips:['The shelves change every round, so they must listen and count.','Accept "Two kite." Model "Two kites!" and move on.']},
 {n:6,title:'Choose My Toys',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'The child chooses toys for their box. Ask "What toys do you have?" and "How many cars?" React to what they choose.',does:'Builds a toy box and tells you about it.',goal:"Two cars. One ball.",
  br:[['Says "Cars."','"Cars! How many cars?"'],['Says "Three cars."','"Wow, three cars! Do you like cars?"'],['Only taps','"Tell me! What toys do you have?"'],['Asks you','Great! Tell them about your toys.']],
  tips:['Follow the child. There is no right box.','Let them add and take away. Ask about what changes.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"What\'s your favorite toy?" Show some of that toy: "How many ___?" Praise them for telling you what they like and how many.',does:'Names a favorite toy and answers how many.',goal:"Two cars. I like kites!",
  br:[['Does it alone','"You told me all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise something specific: "You told me you like kites, and how many!"']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Names familiar toys (doll, ball, car, kite)','Says "It\'s a ___."','Counts a small group: "One ___." / "Two ___s."','Asks or answers "How many ___?"','Talks about their own toys in the challenge'];
const WORD_LIST=['doll','ball','car','kite',"It's a ___.",'How many ___?','Two ___s.'];
const GUIDE=GUIDE_U3;
const RECAP=[{k:'ball',t:'Named toys'},{k:'kite',t:'Said how many'},{k:'ask',t:'Talked about toys'}];
const RECAP_STEPS=(c,N)=>[
  {l:'"What\'s your favorite toy?"',q:1,f:()=>word('n_favtoy')},
  {l:'Their favorite (they tap it, or you choose)',btns:TOYS.map(k=>({t:k,on:S.fav===k,f:()=>set({fav:k})}))},
  {l:'Show how many',btns:[1,2,3].map(n=>({t:String(n),on:S.rn===n,f:()=>set({rn:n})}))},
  {l:`${N}: "How many ${S.fav||'ball'}s?"`,q:1,f:()=>{set({rq:true});sayL(c,'hm_'+(S.fav||'ball'));}},
  {l:`${N} reacts`,row:['wow','cool','great']}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=bbSay,seqL=bbSeq;
const WALL='#FFF1F6';
function shelfItems(k,x,yb,n){let o='';for(let i=0;i<n;i++)o+=`<div class="gi" style="left:${x+i*100}px;top:${yb-100}px;width:96px;height:96px" data-act="take:${k}">${CSObj.svg(k)}</div>`;return o;}
function basketHtml(x,y,w,h,b,lab){let o=`<div class="tray" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="tl">${lab}</div></div>`;let r=0;
  TOYS.forEach(k=>{const n=b[k]||0;if(!n)return;for(let i=0;i<n;i++)o+=`<div class="gi" style="left:${x+14+i*Math.min(64,(w-90)/Math.max(1,n-1))}px;top:${y+24+r*76}px;width:70px;height:70px" data-act="back:${k}">${CSObj.svg(k)}</div>`;r++;});return o;}
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,WALL);
  add(bbFig(face(cast[0],'excited'),20,860,500));
  add(bbLit('n_favtoy',20,160,{tx:80,fs:26,t:'Your favorite toy?'}));
  TOYS.forEach((k,i)=>add(bbCard(k,400+i*240,190,210,220,{fs:36,on:S.fav===k,act:'fav:'+k})));
  if(S.fav)add(`<div class="tray" style="left:400px;top:450px;width:930px;height:200px"></div>`+toyGroup(S.fav,S.rn,410,460,910,180,{pop:'r'+S.fav+S.rn}));
  add(bbSent(S.fav?`I like ${S.fav}s! ${capQ(S.rn,S.fav)}.`:`I like ${GAP}s!`));
}
function renderSlide(n,add,makeFig,cast,nm){
  bbRoom(add,WALL);
  if(n===1){
    add(bbFig(face(cast[0],S.rev?'excited':'happy'),30,860,540));
    add(bbLit('n_inbag',30,160,{tx:90,t:"What's in the bag?"}));
    if(S.sil&&!S.rev)add(`<div class="obj sil" style="left:560px;top:170px;width:200px;height:200px;z-index:2;transform:rotate(-12deg)">${CSObj.svg(S.toy)}</div>`);
    add(objHtml('bag',450,280,400,{col:'#EF8A68',attr:'id="bag" data-act="bag"',z:3}));
    if(S.rev)add(bbCard(S.toy,980,190,360,420,{fs:50}));
    add(bbSent(S.rev?`It's a ${S.toy}.`:`It's a ${GAP}.`));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),20,860,500));
    add(bbLit('n_which',20,160,{tx:80,fs:34}));
    TOYS.forEach((k,i)=>add(bbCard(k,330+i*300,260,270,340,{fs:48,on:S.hl===k,ok:S.liked===k,act:'w:'+k})));
  }else if(n===3){
    add(bbFig(face(cast[0],S.peek>=3?'excited':'happy'),1300,860,520));
    add(bbLitR('whatis',160));
    const cov=[74,52,30,0][S.peek];
    add(`<div class="pcard" style="left:330px;top:165px;width:540px;height:540px;padding:40px" data-act="peek">${CSObj.svg(S.toy)}<div class="peek"><div class="pcov" style="height:${cov}%"></div></div></div>`);
    add(bbSent(S.peek>=3?`It's a ${S.toy}.`:`It's a ${GAP}.`));
  }else if(n===4){
    add(bbFig(face(cast[0],'happy'),20,860,500));
    add(bbLit('hm_'+S.toy,20,160,{tx:80}));
    add(`<div class="tray" style="left:430px;top:200px;width:560px;height:420px;cursor:pointer" data-act="ng"></div>`+toyGroup(S.toy,S.n,450,220,520,380,{pop:'g'+S.toy+S.n}));
    const opts=S.flip?[2,1]:[1,2];
    opts.forEach((k,i)=>add(`<div class="pcard${S.ans===k?(k===S.n?' ok':' hl'):''}" id="opt${k}" style="left:1040px;top:${220+i*220}px;width:400px;height:180px;font-size:56px;grid-template-rows:1fr;padding:10px" data-act="a:${k}">${T(capQ(k,S.toy))}.</div>`));
  }else if(n===5){
    TOYS.forEach((k,i)=>{const x=60+(i%2)*530,yb=i<2?400:660;add(shelfItems(k,x,yb,S.stock[k]||0));add(`<div class="shelf" style="left:${x-20}px;top:${yb}px;width:510px"></div>`);});
    add(basketHtml(1110,360,270,320,S.basket,'Basket'));
    add(bbStars(S.stars,6,1090,160));
    add(bbFig(face(cast[0],'happy'),1400,860,440));
    if(S.lit)add(bbLitR(S.lit,245,{fs:32}));
  }else if(n===6){
    TOYS.forEach((k,i)=>add(bbCard(k,40,160+i*140,160,125,{t:'',act:'add:'+k})));
    add(`<div class="tray" style="left:240px;top:270px;width:1000px;height:450px"><div class="tl">${T(nm?nm+'\'s toys':'My toys')}</div></div>`);
    TOYS.forEach((k,i)=>{const c=S.box[k]||0;for(let j=0;j<c;j++)add(`<div class="gi pop" style="left:${270+j*112}px;top:${285+i*108}px;width:100px;height:100px" data-act="rm:${k}">${CSObj.svg(k)}</div>`);
      if(c)add(`<div class="cnt" style="left:1160px;top:${300+i*108}px">${c}</div>`);});
    add(bbFig(face(cast[0],'happy'),1290,740,440));
    add(bbLitR('whattoys',160,{fs:30}));
    add(bbSayStrip(['Two cars.','One ball.','I like kites!']));
  }
}
function bbQ(){const n=SLIDES[S.slide].n;return n===5&&S.req&&!S.swap?{t:`I want ${qty(S.req.n,S.req.k)}.`,k:'ask'}:null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function take(k){if(!(S.stock[k]>0))return;const st=Object.assign({},S.stock),b=Object.assign({},S.basket);st[k]--;b[k]=(b[k]||0)+1;set({stock:st,basket:b});}
function back(k){if(!(S.basket[k]>0))return;const st=Object.assign({},S.stock),b=Object.assign({},S.basket);st[k]++;b[k]--;set({stock:st,basket:b});}
function addBox(k,d){const b=Object.assign({},S.box);b[k]=Math.max(0,Math.min(6,(b[k]||0)+d));set({box:b});}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='bag'){if(!S.rev)set({rev:true});else set({rev:false,toy:TOYS[(TOYS.indexOf(S.toy)+1)%TOYS.length]});}
  if(n===4&&t==='ng')set({toy:pick(TOYS),n:Math.random()<.5?1:2,flip:Math.random()<.5,ans:null});
  if(n===2&&t==='w'){set({hl:k});word('w_'+k);}
  if(n===3&&t==='peek'&&S.peek<3)set({peek:S.peek+1});
  if(n===4&&t==='a'){const v=+k;set({ans:v});if(v===S.n){fire({t:'celebrate'});}else fire({t:'shake',sel:'#opt'+v});}
  if(n===5){if(t==='take')take(k);if(t==='back')back(k);}
  if(n===6){if(t==='add')addBox(k,1);if(t==='rm')addBox(k,-1);}
  if(n===7&&t==='fav')set({fav:k});
}
function onDone(m){}
function basketMatches(){if(!S.req)return null;const b=S.basket;return TOYS.every(k=>(b[k]||0)===(k===S.req.k?S.req.n:0));}
function newOrder(k,n){k=k||TOYS[Math.floor(Math.random()*4)];n=n||1+Math.floor(Math.random()*Math.min(4,S.stock[k]||1));set({req:{k,n}});word(`want_${n}_${k}`);}
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:'Toy in the bag',btns:TOYS.map(k=>({t:k,on:S.toy===k,f:()=>set({toy:k,rev:false})}))},
    {l:'"What do you think is in the bag?"',q:1,f:()=>word('n_inbag'),m:'Accept any guess'},
    {l:S.sil?'Hide the shadow clue':'Show the shadow clue',f:()=>set({sil:!S.sil}),on:S.sil},
    {l:'Shake the bag',f:()=>fire({t:'shake',sel:'#bag'})},
    {l:`Reveal! ${N}: "It's a ${S.toy}."`,f:()=>{set({rev:true});sayL(c,'its_'+S.toy);}},
    {l:'Next toy',f:()=>set({toy:rndToy(S.toy),rev:false,sil:true})}];
  if(n===2)return[
    {l:'Play a word (lights it up)',btns:TOYS.map(k=>({t:'▶ '+k,on:S.hl===k,f:()=>{set({hl:k});word('w_'+k);}}))},
    {l:'"Do you like …?"',btns:TOYS.map(k=>({t:`${k}s?`,q:1,f:()=>{set({hl:k});bbAsk('n_like_'+k);}}))},
    {l:'"Which toy do you like?"',q:1,f:()=>word('n_which')},
    {l:`Child likes … (${N} models "I like ___s!")`,btns:TOYS.map(k=>({t:k,on:S.liked===k,f:()=>{set({liked:k});sayL(c,'ilike_'+k);}}))},
    {l:`${N} reacts`,row:['metoo','cool','great']}];
  if(n===3)return[
    {l:`${N}: "What is it?"`,q:1,f:()=>sayL(c,'whatis')},
    {l:'Peek a little more',f:()=>set({peek:Math.min(3,S.peek+1)}),m:`Now ${['a tiny bit','half','most'][Math.min(2,S.peek)]} shows`},
    {l:`Reveal. ${N}: "It's a ${S.toy}."`,f:()=>{set({peek:3,fr:true});sayL(c,'its_'+S.toy);}},
    {l:'Frame "It\'s a ___." (invite the full phrase)',f:()=>set({fr:!S.fr}),on:S.fr},
    {l:'New hidden toy',btns:TOYS.map(k=>({t:k,on:S.toy===k,f:()=>set({toy:k,peek:0,fr:false})})).concat([{t:'Random',hot:1,f:()=>set({toy:rndToy(S.toy),peek:0,fr:false})}])}];
  if(n===4)return[
    {l:`${N}: "How many ${S.toy}s?"`,q:1,f:()=>{set({asked:true});sayL(c,'hm_'+S.toy);}},
    {l:'Child taps an answer and says it. Or say it for them',btns:[1,2].map(k=>({t:capQ(k,S.toy)+'.',on:S.ans===k,f:()=>{set({ans:k});sayL(c,`cnt_${k}_${S.toy}`);}}))},
    {l:'"Let\'s count!" (count together)',f:()=>word('n_count')},
    {l:'New group',btns:[{t:'Random',hot:1,f:()=>set({toy:TOYS[Math.floor(Math.random()*4)],n:1+Math.floor(Math.random()*2),flip:Math.random()<.5,ans:null,asked:false})}].concat(TOYS.map(k=>({t:k,on:S.toy===k,f:()=>set({toy:k,ans:null,asked:false})})))},
    {l:'How many',btns:[1,2].map(k=>({t:String(k),on:S.n===k,f:()=>set({n:k,ans:null})}))}];
  if(n===5){const m=basketMatches();return[
    {l:S.swap?'Child orders. You fill the basket':'Give an order: "I want …"',btns:[{t:'Random order',hot:1,f:()=>newOrder()}].concat(TOYS.map(k=>({t:`2 ${k}s`,f:()=>newOrder(k,2)})))},
    {l:S.req?`Order: ${qty(S.req.n,S.req.k)}. Basket ${m?'matches ✓':'does not match yet'}`:'No order yet',note:S.req?'When it matches, wait for "Two kites." Then give the star.':'Say an order yourself or press one above.'},
    {l:'Repeat the order',f:()=>{if(S.req)word(`want_${S.req.n}_${S.req.k}`);}},
    {l:'They said it: ★ Star! (next round)',f:()=>{fire({t:'celebrate'});set({stars:Math.min(6,S.stars+1),basket:{},req:null,stock:restock()});}},
    {l:`Not yet: ${N} models it, they try again`,f:()=>{if(S.req)sayL(c,`cnt_${S.req.n}_${S.req.k}`);},m:S.req?`"${capQ(S.req.n,S.req.k)}."`:''},
    {l:'Put a toy in or back',btns:TOYS.map(k=>({t:`+ ${k}`,f:()=>take(k)})).concat(TOYS.map(k=>({t:`− ${k}`,f:()=>back(k)})))},
    {l:'Swap roles (child is the shopper)',f:()=>set({swap:!S.swap,basket:{},req:null}),on:S.swap},
    {l:'Empty the basket',f:()=>{const st=Object.assign({},S.stock);TOYS.forEach(k=>st[k]+=S.basket[k]||0);set({stock:st,basket:{}});}}];}
  if(n===6)return[
    {l:`${N}: "What toys do you have?"`,q:1,f:()=>sayL(c,'whattoys')},
    {l:`${N}: "How many …?"`,btns:TOYS.map(k=>({t:`${k}s?`,q:1,f:()=>sayL(c,'hm_'+k)}))},
    {l:`${N} reacts`,row:['wow','cool','metoo'].concat(TOYS.map(k=>'ilike_'+k))},
    {l:'Add or take away a toy (if the child asks you)',btns:TOYS.map(k=>({t:`+ ${k}`,f:()=>addBox(k,1)})).concat(TOYS.map(k=>({t:`− ${k}`,f:()=>addBox(k,-1)})))},
    {l:'Empty the box',f:()=>set({box:{}})}];
  return[];
}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look',"What's in the bag?"],2:['listen','Which toy do you like?'],3:['listen','What is it? Say "It\'s a…"'],4:['talk','How many? Count and say!'],5:['play','Listen, count, say it!'],6:['talk','Make your toy box! Tell me.'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
