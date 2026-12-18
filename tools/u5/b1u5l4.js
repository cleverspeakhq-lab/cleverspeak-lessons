// SEARCH: An interactive online English lesson for young children: small creatures (turtle, frog, spider, ant), What can you see? How many frogs? I can see three ants., counting with a magnifier, a Nature Spotter game where naming and counting makes the creatures appear, a mini nature report challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u5l4',title:"Tiny Creatures, Big Discoveries",num:4};
const PLACES=['lake','tree','rock','flower'];
const HOME={turtle:'lake',frog:'lake',spider:'tree',ant:'flower'};
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  whatsee:{t:'What can you see?',q:1},whatelse:{t:'What else?',q:1},look:{t:'Look closely!',f:'excited'},letscount:{t:"Let's count!",f:'excited'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  // narrator (American English)
  n_whatsee:{t:'What can you see?',q:1,who:'narr'},n_whatelse:{t:'What else?',q:1,who:'narr'},n_report:{t:'Tell me about your nature report.',q:1,who:'narr'},
  n_hiding:{t:"Who's hiding? How many?",q:1,who:'narr'},
};
NATURE.forEach(k=>{LINES['w_'+k]={t:k,who:'narr'};LINES['seep_'+k]={t:`I can see ${anA(k)}.`,who:'narr'};});
BUGS.forEach(k=>{
  LINES['w_'+k]={t:k,who:'narr'};LINES['wp_'+k]={t:k+'s',who:'narr'};LINES['find_'+k]={t:`Find the ${k}.`,q:1,who:'narr'};
  LINES['hm_'+k]={t:`How many ${k}s?`,q:1};LINES['nhm_'+k]={t:`How many ${k}s?`,q:1,who:'narr'};
  for(let n=1;n<=5;n++){LINES[`see${n}_${k}`]={t:`I can see ${qty(n,k)}.`,r:1,f:'happy'};LINES[`ans${n}_${k}`]={t:cap(qty(n,k))+'!',f:'excited'};LINES[`m${n}_${k}`]={t:`I can see ${qty(n,k)}.`,who:'narr'};}
});
const LINE_ORDER=['hello','look','whatsee','whatelse','hm_frog','see3_ant','ans2_frog','letscount','wow','cool','great','metoo','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
NATURE.forEach(k=>{SHARED_FROM['w_'+k]='b1u5l1';});
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['leo'],2:['alex'],3:['leo','isla'],4:['zoe'],5:['alex'],6:['isla'],7:['leo'],8:['isla','alex','leo','zoe']};
// Where the creatures hide on the intro slide.
const HIDE={turtle:{x:560,y:560,w:150},frog:{x:330,y:540,w:130},spider:{x:120,y:250,w:120},ant:{x:880,y:640,w:90}};
const STATE0=()=>({cap:null,lit:null,last:{},hl:null,quiz:0,clue:null,res:null,rv:0,
  max:5,mk:'ant',mn:3,fr:0,
  g:[{k:'frog',n:3},{k:'turtle',n:2}],gi:0,cnt:[],gfr:0,
  sk:'frog',sn:2,sopen:false,speek:false,stars:0,
  place:null,pk:null,pn:0,rep:[],
  rk:'spider',rn:2,rq:false,ra:false});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Look closely!',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'Leo: "Look closely!" Tiny creatures are hiding in the park. "What can you see?" Accept pointing, names, any language. Tap to light them up.',does:'Spots creatures, points, names.',goal:'Curious about the tiny creatures.',
  br:[['Says "frog"','"Yes! I can see a frog!"'],['Says "bug"','"Yes! A little bug. It\'s an ant!"'],['Points','Light it up and play the word.'],['No answer','Light up one creature. "Look!"']],
  tips:['No teaching yet. Be explorers together.','Park words from Lesson 1 are welcome too.']},
 {n:2,title:'Tiny creatures',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Play turtle, frog, spider, ant with gestures. Then mix it up: "Find the spider." The words hide. They find it and say it.',does:'Listens, finds and names.',goal:'Recognizes and says the four creatures.',
  br:[['Finds it and says it','"Yes! Spider!" Next.'],['Scared of spiders','"It\'s a friendly spider!" Skip it if needed.'],['Finds the wrong one','"That\'s the ant. Find the frog."'],['No answer','Do the gesture. Play the word.']],
  tips:['Gestures: turtle = slow hands, frog = hop, spider = wiggly fingers, ant = tiny pinch.']},
 {n:3,title:'How many?',stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Leo: "What can you see?" Isla: "I can see three ants." Leo: "How many frogs?" Isla: "Two frogs!" (short answer). Then the child\'s turn with the frame.',does:'Says "I can see ___ ___."',goal:'Hears and says "I can see three ___."',
  br:[['Says "Three."','"Three ants! I can see three ants." Recast.'],['Says "Three ant."','"Three ants!" Recast the plural gently.'],['Says the full sentence','Celebrate. New group.'],['No answer','Count together, then model.']],
  tips:['Count together with a finger first if needed.','Use Max 3 if counting to 5 is hard.']},
 {n:4,title:'Count with me',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Two groups. Zoe: "How many frogs?" The child taps to count, then answers. Then swap: the child asks Zoe "How many…?" and Zoe answers.',does:'Counts, answers, then asks "How many ___?"',goal:'Answers and asks "How many ___?"',
  br:[['Answers "Three frogs."','"Yes! I can see three frogs!"'],['Miscounts','"Let\'s count together!" Tap each one.'],['Asks "How many?"','Zoe answers at once. Praise the question.'],['No answer','Count together. Give the starter "I can see…"']],
  tips:['Tapping a creature counts it (1, 2, 3…).','Singular and plural: recast, never correct.']},
 {n:5,title:'Nature Spotter',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'Shadows hide under the leaves. The child names and counts: "I can see two frogs!" Only then the leaves open. Tapping does nothing.',does:'Names and counts the shadows before they appear.',goal:'Names and counts in a full sentence.',
  rules:'Rule: name and count, then they appear.',
  br:[['Says it right','Leaves open! Star.'],['Right creature, wrong number','"Let\'s count!" Count the shadows together.'],['Says "Two frog."','Open it! "Two frogs!" Recast. Star.'],['No answer','Peek (lighter leaves). Not yet = model and retry.']],
  tips:['Wrong guesses are fine. Count the shadows together.','6 stars finishes the game.']},
 {n:6,title:'Nature Report',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'The child is a nature reporter. They choose a place and tell you: "I can see a lake. I can see two turtles." Ask "How many?" and "What else?" Add each line to their report.',does:'Gives a short report of places and creatures.',goal:'A connected mini report: place, creature, number.',
  br:[['Reports one thing','"Wow! What else?"'],['Asks you "What can you see?"','Answer with a place and a creature. Real exchange.'],['Says only "frogs"','"How many frogs?" Wait.'],['Only taps','"What can you see?" Offer a choice.']],
  tips:['2 or 3 report lines is great.','Any place, any creature, any number they like.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'"How many spiders?" The child answers in a sentence. Then they ask you "How many…?" Praise counting and asking.',does:'Answers once, asks once.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the communication: "You counted and told me!"']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes turtle, frog, spider, ant','Counts and uses the plural ("three ants")','Says "I can see ___ ___."','Asks "How many ___?" / "What can you see?"','Gives a mini nature report'];
const WORD_LIST=BUGS.concat(['What can you see?','How many ___?','I can see three ___.']);
const GUIDE=GUIDE_U5;
const RECAP=[{k:'frog',t:'Named creatures'},{k:'ant',t:'Counted: "I can see three…"'},{k:'ask',t:'Asked "How many?"'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Group',btns:BUGS.map(k=>({t:k,on:S.rk===k,f:()=>set({rk:k,ra:false,rq:false})})).concat([{t:'Count −',f:()=>set({rn:Math.max(1,S.rn-1),ra:false})},{t:'Count +',f:()=>set({rn:Math.min(S.max,S.rn+1),ra:false})}])},
  {l:`${N}: "How many ${S.rk}s?"`,f:()=>{set({rq:true});sayL(c,'hm_'+S.rk);}},
  {l:'They answered ✓ show the sentence',f:()=>set({ra:true}),m:`"I can see ${qty(S.rn,S.rk)}."`},
  {l:'Not yet: model it once',f:()=>word(`m${S.rn}_${S.rk}`)},
  {l:`Child asks you: show "How many ${S.rk}s?"`,f:()=>set({rq:!S.rq}),on:S.rq}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const sayL=(c,k)=>{const L=Object.assign({},S.last);L[c]=k;set({last:L});bbSay(c,k);};
const SKY='#E3F3FF',GRASS='#A6D97E';
const pcard=(k,x,y,w,h,o)=>bbCard(k,x,y,w,h,Object.assign({html:PK(k),t:PWD(k)},o||{}));
function numTag(n,x,y){return `<div class="numchip" style="left:${x}px;top:${y}px">${n}</div>`;}
const meadow=(x,y,w,h,hl)=>`<div class="box5${hl?' hl':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#BFE2FF;overflow:hidden"><div style="position:absolute;left:0;right:0;bottom:0;height:46%;background:#9ED36A;border-top:5px solid #1A1A1A"></div></div>`;
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,SKY,GRASS);
  add(bbFig(face(cast[0],'excited'),30,860,520));
  if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
  add(`<div class="box5" style="left:520px;top:160px;width:640px;height:340px"></div>`+bugGroup(S.rk,S.rn,540,175,600,310,{pop:'rg'+S.rk+S.rn}));
  if(S.rq)add(bbPill(`How many ${S.rk}s?`,530,46,520));
  if(S.ra)add(bbSent(`I can see ${T(qty(S.rn,S.rk))}.`));
}
function renderSlide(n,add,makeFig,cast,nm){
  if(n===1)parkBg(add,{sun:false});else bbRoom(add,SKY,GRASS);
  if(n===1){
    add(pk('tree',60,170,300,{h:380}));add(pk('lake',480,470,420,{h:280}));add(pk('rock',290,560,220,{h:190}));add(pk('flower',860,530,160,{h:190}));
    add(`<div class="pp" style="left:950px;top:150px;width:200px;height:200px;transform:rotate(12deg)">${CSObj.svg('magnifier')}</div>`);
    BUGS.forEach(k=>{const h=HIDE[k];add(pk(k,h.x,h.y,h.w,{hl:S.hl===k,attr:`data-act="p:${k}"`,z:5}));});
    add(bbFig(face(cast[0],'happy'),1250,860,540));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],180));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),30,860,520));
    if(S.last[cast[0]])add(bbLit(S.last[cast[0]],30,160,{tx:80}));
    BUGS.forEach((k,i)=>add(pcard(k,500+(i%2)*540,150+Math.floor(i/2)*290,500,265,{on:S.hl===k,ok:S.res===k,hid:S.quiz&&!(S.res===k&&S.rv),id:'c_'+k,act:'c:'+k})));
  }else if(n===3){
    const [a,b]=cast;
    add(`<div class="box5" style="left:60px;top:150px;width:820px;height:500px;border-radius:50%;border-width:14px;background:rgba(223,240,255,.9)"></div>`);
    add(bugGroup(S.mk,S.mn,140,200,660,400,{pop:'m'+S.mk+S.mn}));
    add(bbFig(face(a,'happy'),940,860,480)+bbFig(face(b,'happy'),1250,860,520));
    if(S.last[a])add(bbLit(S.last[a],890,260,{fs:36,tx:90}));
    if(S.last[b])add(bbLitR(S.last[b],160));
    if(S.fr===1)add(bbPill(`I can see ${GAP} ${GAP}.`,675,46,60));
    if(S.fr===2)add(bbPill(`I can see ${T(qty(S.mn,S.mk))}.`,675,46,60));
    if(S.fr===3)add(bbPill(`How many ${S.mk}s?`,675,46,60));
  }else if(n===4){
    add(bbFig(face(cast[0],'happy'),1290,860,480));
    if(S.last[cast[0]])add(bbLitR(S.last[cast[0]],270,{fs:36}));
    S.g.forEach((g,i)=>{const x=50+i*580;add(`<div class="box5${S.gi===i?' hl':''}" style="left:${x}px;top:150px;width:540px;height:410px" data-act="gi:${i}"></div>`);
      const per=Math.min(g.n,3),rows=Math.ceil(g.n/per),s=Math.min(500/per,370/rows)*.9;
      for(let j=0;j<g.n;j++){const r=Math.floor(j/per),cI=j%per,inRow=Math.min(per,g.n-r*per);const ix=x+270-inRow*s/2+cI*s,iy=165+190-rows*s/2+r*s;
        const ci=S.gi===i?S.cnt.indexOf(j):-1;
        add(`<div class="gi" style="left:${ix}px;top:${iy}px;width:${s}px;height:${s}px;cursor:pointer" data-act="ct:${i}.${j}">${PK(g.k)}</div>`);
        if(ci>=0)add(numTag(ci+1,ix+s/2-45,Math.max(125,iy-70)));}});
    const g=S.g[S.gi];
    if(S.gfr===1)add(bbSent(`I can see ${GAP} ${GAP}.`));
    if(S.gfr===2)add(bbSent(`I can see ${T(qty(g.n,g.k))}.`));
    if(S.gfr===3)add(bbSent(`How many ${GAP}?`));
  }else if(n===5){
    add(bbStars(S.stars,6,980,150));
    add(meadow(120,150,820,520));
    add(pk(HOME[S.sk],330,260,400,{h:340,z:3}));
    add(bugGroup(S.sk,S.sn,170,230,720,400,{sil:!S.sopen,z:5,pop:S.sopen?'sp'+S.stars:null}));
    let lv='';for(let i=0;i<14;i++){lv+=`<i style="left:${(i%5)*170-20+(Math.floor(i/5)%2)*80}px;top:${Math.floor(i/5)*170-10}px;transform:rotate(${(i*47)%90-45}deg)"></i>`;}
    add(`<div class="leaves${S.sopen?' open':''}" id="lv" style="left:120px;top:150px;width:820px;height:520px;${S.sopen?'':S.speek?'opacity:.35;':'opacity:.82;'}" data-act="lv">${lv}</div>`);
    add(bbSent(S.sopen?`I can see ${T(qty(S.sn,S.sk))}.`:`I can see ${GAP} ${GAP}.`));
    add(bbFig(face(cast[0],S.sopen?'excited':'happy'),1300,860,420));
  }else if(n===6){
    PLACES.forEach((p,i)=>add(pk(p,40+i*150,150,120,{hl:S.place===p,attr:`data-act="pl:${p}"`})));
    add(meadow(40,290,620,460));
    if(S.place){add(pk(S.place,180,340,340,{h:290,z:3}));if(S.pk)add(bugGroup(S.pk,S.pn,70,430,560,300,{z:5,pop:'r'+S.place+S.pk+S.pn}));}
    BUGS.forEach((k,i)=>add(pk(k,700+i*150,150,120,{hl:S.pk===k,attr:`data-act="bk:${k}"`})));
    add(`<div class="box5 hl" style="left:700px;top:300px;width:600px;height:450px"><div class="tl">${T(nm?nm+"'s nature report":'My nature report')}</div></div>`);
    S.rep.forEach((r,i)=>{const y=340+i*130;add(pk(r.p,720,y,100,{pop:'rp'+i}));add(numTag(r.n,835,y+5));add(pk(r.k,950,y,100,{pop:'rk'+i}));
      add(`<div style="position:absolute;left:1065px;top:${y+30}px;z-index:6;font:700 30px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap">${T(qty(r.n,r.k))}</div>`);});
    add(bbFig(face(cast[0],'happy'),1330,860,400));
  }
}
function bbQ(){const n=SLIDES[S.slide].n;
  if(n===2&&S.clue)return{t:`Find the ${S.clue}.`,k:'ask'};
  if(n===5&&!S.sopen)return{t:"Who's hiding? How many?",k:'ask'};
  if(n===6&&!S.place)return{t:'Choose a place!',k:'ask'};
  return null;}
function afterRender(n){bbAfter(n);}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='p'){set({hl:k});word('w_'+k);}
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else{set({hl:k});word('w_'+k);}}
  if(n===4&&t==='gi')set({gi:+k,cnt:[],gfr:0});
  if(n===4&&t==='ct'){const [i,j]=k.split('.').map(Number);if(i!==S.gi)set({gi:i,cnt:[j],gfr:0});else if(!S.cnt.includes(j)){set({cnt:S.cnt.concat([j])});word('w_'+['','one','two','three','four','five'][S.cnt.length]);}}
  if(n===5&&t==='lv')fire({t:'shake',sel:'#lv'});
  if(n===6&&t==='pl')set({place:k,pk:null,pn:0});
  if(n===6&&t==='bk'&&S.place)set({pk:k,pn:S.pn||rnd(1,Math.min(3,S.max))});
}
function onDone(m){}
// Number words for the counting taps (narrator).
['one','two','three','four','five'].forEach(w=>{LINES['w_'+w]={t:w,who:'narr'};});
function newSpot(){const k=pick(BUGS.filter(x=>x!==S.sk)),nn=rnd(1,S.max);set({sk:k,sn:nn,sopen:false,speek:false});word('n_hiding');}
function newGroups(){const ks=shuffle(BUGS).slice(0,2);set({g:ks.map(k=>({k,n:rnd(1,S.max)})),gi:0,cnt:[],gfr:0});}
function stepsFor0(n,c,N){
  const maxRow={l:'Counting range',btns:[{t:'Up to 3',on:S.max===3,f:()=>set({max:3,mn:Math.min(S.mn,3),sn:Math.min(S.sn,3),rn:Math.min(S.rn,3)})},{t:'Up to 5',on:S.max===5,f:()=>set({max:5})}]};
  if(n===1)return[
    {l:`${N}: "Look closely!"`,f:()=>sayL(c,'look')},
    {l:'"What can you see?"',q:1,f:()=>word('n_whatsee'),m:'Accept pointing, names, any language'},
    {l:'Light up a creature and play the word',btns:BUGS.map(k=>({t:'▶ '+k,on:S.hl===k,f:()=>{set({hl:k});word('w_'+k);}}))},
    {l:`${N}: "What else?"`,q:1,f:()=>sayL(c,'whatelse')},
    {l:'Lights off',f:()=>set({hl:null})}];
  if(n===2)return[
    {l:'Play a word (lights it up)',btns:BUGS.map(k=>({t:'▶ '+k,on:S.hl===k&&!S.quiz,f:()=>{set({hl:k,clue:null,quiz:0});word('w_'+k);}}))},
    {l:'Mix it up: "Find the …" (words hide)',btns:[{t:'Random',hot:1,f:()=>{const k=pick(BUGS.filter(x=>x!==S.res));set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}}].concat(BUGS.map(k=>({t:k,on:S.clue===k,q:1,f:()=>{set({clue:k,res:null,hl:null,quiz:1,rv:0});word('find_'+k);}})))},
    {l:S.clue?`Waiting: "${S.clue}"`:S.res?`Found: ${S.res} ✓ Now they say it`:'Give a clue',note:S.res?'Wait for the word.':'Wrong taps shake. Replay if needed.'},
    {l:'They said it ✓ show the word',f:()=>{if(S.res){set({rv:1});word('w_'+S.res);}}},
    {l:'Not yet: play the word, they try again',f:()=>{if(S.res)word('w_'+S.res);}},
    {l:'Replay the clue',f:()=>{if(S.clue)word('find_'+S.clue);}},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3){const A=S.cast[3][0],B=S.cast[3][1];return[
    maxRow,
    {l:'Group under the magnifier',btns:[{t:'Random',hot:1,f:()=>set({mk:pick(BUGS),mn:rnd(1,S.max),fr:0})}].concat(BUGS.map(k=>({t:k,on:S.mk===k,f:()=>set({mk:k,fr:0})}))).concat([{t:'−',f:()=>set({mn:Math.max(1,S.mn-1),fr:0})},{t:'+',f:()=>set({mn:Math.min(S.max,S.mn+1),fr:0})}])},
    {l:`Model 1: ${nm(A)} "What can you see?" → ${nm(B)} "I can see ${qty(S.mn,S.mk)}."`,f:()=>seqLines2([[A,'whatsee'],[B,`see${S.mn}_${S.mk}`]])},
    {l:`Model 2 (short answer): ${nm(A)} "How many ${S.mk}s?" → ${nm(B)} "${cap(qty(S.mn,S.mk))}!"`,f:()=>{set({fr:3});seqLines2([[A,'hm_'+S.mk],[B,`ans${S.mn}_${S.mk}`]]);}},
    {l:`Child's turn: ${nm(A)} asks + frame`,q:1,f:()=>{set({fr:1});sayL(A,'whatsee');}},
    {l:'They said it ✓ show the full sentence',f:()=>{set({fr:2});fire({t:'celebrate'});},m:`"I can see ${qty(S.mn,S.mk)}."`},
    {l:'Not yet: model once, they try again',f:()=>{set({fr:1});word(`m${S.mn}_${S.mk}`);}}];}
  if(n===4){const g=S.g[S.gi];return[
    maxRow,
    {l:'Group (or the child taps a box)',btns:S.g.map((x,i)=>({t:`${x.n} ${x.k}s`,on:S.gi===i,f:()=>set({gi:i,cnt:[],gfr:0})})).concat([{t:'New groups',hot:1,f:newGroups}])},
    {l:`${N}: "How many ${g.k}s?"`,q:1,f:()=>{set({gfr:1,cnt:[]});sayL(c,'hm_'+g.k);},m:'The child taps each one to count'},
    {l:'They answered ✓ show the sentence',f:()=>{set({gfr:2});fire({t:'celebrate'});},m:`"I can see ${qty(g.n,g.k)}."`},
    {l:'Swap: the child asks. Show "How many ___?"',f:()=>set({gfr:3}),on:S.gfr===3},
    {l:`They asked ✓ ${N} answers`,f:()=>{set({gfr:2});sayL(c,`see${g.n}_${g.k}`);}},
    {l:'Not yet: model once, they try again',f:()=>{if(S.gfr===3)word('nhm_'+g.k);else word(`m${g.n}_${g.k}`);}},
    {l:'Clear the counting',f:()=>set({cnt:[]})}];}
  if(n===5)return[
    maxRow,
    {l:'New hiding spot ("Who\'s hiding? How many?")',hot:1,f:newSpot},
    {l:S.sopen?`Open ✓ ${qty(S.sn,S.sk)}`:`Hiding: ${qty(S.sn,S.sk)}. Waiting for "I can see ${qty(S.sn,S.sk)}."`,note:S.sopen?'':'Tapping the leaves only shakes them.'},
    {l:'Peek: lighter leaves (hint)',f:()=>set({speek:true})},
    {l:'They said it ✓ Open + star',f:()=>{if(S.sopen)return;set({sopen:true,stars:Math.min(6,S.stars+1)});fire({t:'celebrate'});}},
    {l:'Not yet: model it, they try again',f:()=>word(`m${S.sn}_${S.sk}`)},
    {l:'New game',f:()=>{set({stars:0});newSpot();}}];
  if(n===6)return[
    maxRow,
    {l:'"Tell me about your nature report."',q:1,f:()=>word('n_report')},
    {l:'Place (or the child taps one)',btns:PLACES.map(p=>({t:p,on:S.place===p,f:()=>{set({place:p,pk:null,pn:0});word('seep_'+p);}}))},
    {l:'Creature + number they choose',btns:BUGS.map(k=>({t:k,on:S.pk===k,f:()=>set({pk:k,pn:S.pn||rnd(1,Math.min(3,S.max))})})).concat([{t:'−',f:()=>set({pn:Math.max(1,S.pn-1)})},{t:'+',f:()=>set({pn:Math.min(S.max,S.pn+1)})}])},
    {l:'"How many?" / "What else?"',btns:[{t:S.pk?`How many ${S.pk}s?`:'How many?',q:1,f:()=>{if(S.pk)word('nhm_'+S.pk);}},{t:'What else?',q:1,f:()=>word('n_whatelse')}]},
    {l:'They reported it ✓ add a report line',f:()=>{if(!S.place||!S.pk)return;set({rep:S.rep.concat([{p:S.place,k:S.pk,n:S.pn}]).slice(-3),pk:null,pn:0});fire({t:'celebrate'});}},
    {l:'Not yet: model the line once',f:()=>{if(S.pk)word(`m${S.pn}_${S.pk}`);else if(S.place)word('seep_'+S.place);}},
    {l:'Clear the report',f:()=>set({rep:[],place:null,pk:null,pn:0})}];
  return[];
}
async function seqLines2(pairs){const t=++seqTok;for(const [cc,k] of pairs){if(t!==seqTok)return;S.active=cc;sayL(cc,k);await waitDone(cc,k);await wait(300);}}

/* ---------- Basic style + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={1:['look','Look closely! What can you see?'],2:['listen','Listen, find and say!'],3:['listen','How many? Say "I can see…"'],4:['talk','Count them! How many?'],5:['play',"Who's hiding? Say it to open!"],6:['talk','Make a nature report! Tell me.'],7:['review','Look what you can do!']};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
