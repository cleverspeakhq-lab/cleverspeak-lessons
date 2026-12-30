/* =================== BOOK 2 UNITS 4-8: ONE LESSON MAKER (2026-12-19) =================== */
// Every lesson in Units 4-8 has the same 9 slides in the basic style (Marc 2026-12-18): cover, look, words, dialogue,
// practice, game, talk, recap, goodbye. A lesson file is a plain description (SP) and b2xMake(SP) turns it into
// the things the player needs. Everything is on screen at once; only the game waits for the child to speak.

// Clothes on the approved full-body art (fraction of picture width / height), for the ring that points at them.
Object.assign(PART.isla,{shirt:[.56,.47],'T-shirt':[.56,.47],skirt:[.5,.62],socks:[.42,.79],shoes:[.4,.9],sneakers:[.4,.9]});
Object.assign(PART.alex,{hoodie:[.5,.5],shorts:[.5,.71],socks:[.37,.85],shoes:[.36,.93],sneakers:[.36,.93],backpack:[.24,.56]});
Object.assign(PART.leo,{'T-shirt':[.5,.5],pants:[.43,.75],sneakers:[.38,.94],shoes:[.38,.94],glasses:[.5,.21]});
Object.assign(PART.zoe,{'T-shirt':[.3,.45],overalls:[.55,.62],shoes:[.3,.93],sneakers:[.3,.93]});

// Several drawings in one picture: items = [[key,x,y,w,h]] in a 200 x 200 box.
function comp(items,o){o=o||{};return `<svg viewBox="0 0 200 200" aria-hidden="true">${o.bg||''}${items.map(([k,x,y,w,h])=>`<svg x="${x}" y="${y}" width="${w}" height="${h||w}" viewBox="0 0 200 200">${B2.raw(k)||B2.svg(k).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`).join('')}</svg>`;}
// Full-body friends side by side (optional ring on a piece of clothing), with an optional big prop.
function figsRow(figs,p,W,H){const hs=H*.98;let x=0,h='';
  const ws=figs.map(f=>hs*FIG_ASP[f.c]),pw=p?Math.min(H*.8,W*.36):0,tot=ws.reduce((a,b)=>a+b,0)+pw+(p?20:0),x0=Math.max(0,(W-tot)/2);x=x0;
  figs.forEach((f,i)=>{const w=ws[i],rs=[].concat(f.ring||[]),sz=[].concat(f.s||.16);
    h+=`<div style="position:absolute;left:${x}px;top:${(H-hs)/2}px"><div class="bodyp" style="width:${w}px;height:${hs}px"><img src="${face(f.c,f.e||'happy')}" alt="">${rs.map((r,j)=>{const [fx,fy]=PART[f.c][r],s=hs*(sz[j]||sz[0]);return `<div class="ring" style="left:${fx*w-s/2}px;top:${fy*hs-s/2}px;width:${s}px;height:${s}px"></div>`;}).join('')}</div></div>`;x+=w;});
  if(p)h+=`<div class="pp" style="left:${x+20}px;top:${(H-pw)/2}px;width:${pw}px;height:${pw}px">${pic(p,pw,pw)}</div>`;
  return `<div class="scn" style="width:${W}px;height:${H}px;position:relative">${h}</div>`;}
// A picture from a short description:
//  'key' = one drawing; {comp:[...]} = several drawings; {f:[[c,e],..], p:'key'} = faces + a big drawing;
//  {figs:[{c,ring,e}], p} = full-body friends; {clock:3}; {html:(W,H)=>...}
function pic(s,W,H){if(s==null)return '';if(typeof s==='string')return B2.svg(s);
  if(s.html)return s.html(W,H);
  if(s.comp)return comp(s.comp,s);
  if(s.figs)return figsRow(s.figs,s.p,W,H);
  if(s.f)return faceProp(s.f,s.p,W,H,s.pr);
  return '';}
// Faces (close-ups) with a big picture: side by side when there is room, else faces on top and the picture under them.
function faceProp(F,p,W,H,pr){if(!pr&&p&&p.comp&&F.length===1)pr=.55;const n=F.length,pp=(x,y,w,h)=>p?`<div class="pp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${pic(p,w,h)}</div>`:'';let h='';
  if(n===1||W/H>=1.7){const pw=p?Math.min(H*(pr?1:.9),W*(pr||(n>1?.36:.42))):0,s=Math.min(H*.86,(W-pw-16)/n),x0=(W-(n*s+(p?pw+16:0)))/2;
    F.forEach(([c,e],i)=>h+=fp(c,e,s,{x:x0+i*s,y:(H-s)/2}));h+=pp(x0+n*s+16,(H-pw)/2,pw,pw);}
  else{const s=Math.min(H*.5,W/n*.98),ph=H-s-8;F.forEach(([c,e],i)=>h+=fp(c,e,s,{x:(W-n*s)/2+i*s,y:0}));h+=pp((W-ph)/2,s+8,ph,ph);}
  return `<div class="scn" style="width:${W}px;height:${H}px">${h}</div>`;}
const pbox=(s,W,H)=>`<div style="width:${W}px;height:${H}px;position:relative;display:flex;align-items:center;justify-content:center">${pic(s,W,H)}</div>`;
// A little "?" next to a picture.
const QM=`<div class="bbz" style="position:relative;left:0;top:0">?</div>`;

function b2xMake(SP){
  const L={hi:{t:'Hi!',f:'happy'},hello:{t:'Hello!',f:'happy'},bye:{t:'Goodbye!',f:'happy'},seeyou:{t:'See you next time!',f:'happy'},lookwhat:{t:'Look what you can do!',f:'excited'},
    great:{t:'Great!',f:'happy'},goodidea:{t:'Good idea!',f:'happy'},wow:{t:'Wow!',f:'surprised'},metoo:{t:'Me too!',f:'excited'}};
  const q=t=>/\?$/.test(t)?1:0;
  (SP.s1.bub||[]).forEach((b,i)=>L['s1_'+i]={t:b[1],f:b.f||'happy',q:q(b[1])});
  SP.dia.panels.forEach((d,j)=>d.lines.forEach((ln,i)=>L[`d${j}_${i}`]={t:ln[1],f:ln[2]||'happy',q:q(ln[1])}));
  (SP.talk.replies||[]).forEach((r,i)=>L['r_'+i]={t:r[1],f:'happy',q:q(r[1])});
  SP.words.concat(SP.review||[]).forEach(w=>L['w_'+w.k]={t:w.t||w.k,who:'narr'});
  SP.game.rounds.forEach((g,i)=>{L['m_'+i]={t:g.say,who:'narr'};if(g.reply)L['g_'+i]={t:g.reply,f:'excited'};});
  L.n_ask={t:SP.game.ask,q:1,who:'narr'};L.n_tell={t:SP.recap.ask,q:1,who:'narr'};
  const NT=SP.notes||{},def=(n,o)=>Object.assign(o,NT[n]||{});
  const BR1=[['Says one word','Recast it in the full sentence, then move on.'],['No answer','Two spoken choices, then model once.']];
  const SLIDES=[
    {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',tips:["The student's name carries over from earlier lessons. Check it at the top."]},
    def(1,{n:1,title:'Set the scene',stage:'Stage 1 · Set the scene · 2 min',min:2,slots:0,say:'Ask: "What can you see? What is happening?" Point to the picture.',does:'Says a word or a short guess.',goal:'What can you see?',br:[['Says a word','"Yes!" Point to it.'],['No answer','Two choices.']],tips:['Any word is a good start.']}),
    def(2,{n:2,title:'Discover the words',stage:'Stage 2 · Discover the words · 4 min',min:4,slots:1,say:'Point and say each word. The child says it after you. Then a quick mix: "Where is…?"',does:'Says the new words.',goal:SP.words.map(w=>w.t||w.k).join(', '),br:[['Says it','"Yes!" Next one.'],['Points, no word','Great! "And the word?"'],['No answer','Two choices.']],tips:['No extra words.']}),
    def(3,{n:3,title:SP.dia.title||'Listen and say',stage:'Stage 3 · Language in context · 4 min',min:4,slots:0,say:'Read the lines in picture 1, then picture 2. Pause so the child can say a line. Then the child takes one role.',does:'Says the target line in a role.',goal:SP.goal,br:BR1,tips:['Model once, then pause and wait.']}),
    def(4,{n:4,title:SP.prac.title||'Practice',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:0,say:'Point to each picture: "What can you say?" Wait. Give the sentence starter only after a little wait.',does:'Says the target line for each picture.',goal:SP.goal,br:BR1,tips:['Two or three pictures is enough.']}),
    def(5,{n:5,title:SP.game.name,stage:'Stage 5 · Speaking game · 5 min',min:5,slots:0,say:`"${SP.game.ask}" The child says it first, and only then taps the card.`,does:'Speaks before each card opens.',goal:SP.goal,
      rules:'Rule: say it first. A tap alone does nothing.',br:[['Says it','Unlock, the child taps. Star!'],['Taps first','The card shakes. Ask again.'],['Stuck','Two choices, or model once.']],tips:['The spoken line opens the card, never a silent tap.']}),
    def(6,{n:6,title:SP.talk.title||'Your turn',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:0,say:'Make it a real little chat. The child chooses and tells you. Answer naturally, then swap roles.',does:'Uses the target language in their own way.',goal:SP.goal,br:[['Answers','React: "Cool!" "Me too!"'],['Points only','Ask a choice question.'],['No answer','Point to the "You can say" strip.']],tips:['Pretend answers are always fine.']}),
    def(7,{n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,say:`"${SP.recap.ask}"`,does:'Says one thing from today.',goal:SP.goal,br:[['Does it alone','"You did it all by yourself!"'],['Needs help','Start the sentence, then celebrate.']],tips:['Praise one clear thing they said.']}),
    {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',tips:["Finish the assessment if you didn't on the last slide."]},
  ];
  const BB_TYPE={1:['look',SP.s1.line],2:['listen','Look, listen and say the word.'],3:['listen',SP.dia.line],4:['talk',SP.prac.line],5:['play',SP.game.line],6:['talk',SP.talk.line],7:['review','Look what you can do!']};
  SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
  const all=['isla','alex','leo','zoe'],CAST={};for(let i=0;i<9;i++)CAST[i]=all;
  const G=SP.game.rounds.map((g,i)=>Object.assign({},g,{name:g.name||g.c||String(i+1),
    before:pbox(g.before,(SP.game.w||350)-36,(SP.game.h||460)-110),after:pbox(g.after||g.before,(SP.game.w||350)-36,(SP.game.h||460)-110),lab:g.lab||g.say}));
  const RI=SP.recap.items||SP.words.map(w=>w.k);
  return {LESSON:{id:SP.id,title:SP.title,num:SP.num},LINES:L,LINE_ORDER:['hello','great','goodidea','wow','lookwhat','bye','seeyou'],
    SHARED_FROM:{hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'},STORY_SLIDE:-1,CAST,FACE0:SP.face0||{},
    STATE0:()=>({expr:startFaces(),cap:null,lit:null,last:{},cur:null,sel:[],pick:{},dr:0,dsaid:0,dopen:[],stars:0,rk:null}),
    SLIDES,SKILLS:SP.skills,WORD_LIST:SP.words.map(w=>w.t||w.k).concat(SP.frames),
    GUIDE:SP.guide||[['One word','Accept, then say the full sentence once.'],['Says it in their language','"Yes! In English: …"'],['Silence or unsure','Start the sentence and wait.']],
    RECAP:SP.recap.badges.map((t,i)=>({k:'talk',t})),
    RECAP_STEPS:(c,N)=>[{l:'Light a picture as the child says it',btns:RI.map(a=>({t:a,on:S.rk===a,f:()=>set({rk:a})}))},{l:`"${SP.recap.ask}"`,q:1,f:()=>word('n_tell')}],
    BB_TYPE,BB_INIT:{},G};
}

/* ---------- student screen ---------- */
function wordGrid(add,items,o){o=o||{};const n=items.length,per=o.per||(n<=5?n:Math.ceil(n/2)),rows=Math.ceil(n/per),gap=o.gap||22,
  W=o.W||1600,x0=o.x||0,y0=o.y||130,ch=o.ch||(rows>1?280:420),cw=o.cw||Math.min(o.maxw||400,(W-60-(per-1)*gap)/per);
  for(let r=0;r<rows;r++){const row=items.slice(r*per,(r+1)*per),rx=x0+(W-(row.length*cw+(row.length-1)*gap))/2;
    row.forEach((w,i)=>add(pcardB(rx+i*(cw+gap),y0+r*(ch+gap),cw,ch,pbox(w.p||w.k,cw-30,ch-(o.nolab?30:80)),{t:o.nolab?'':(w.t||w.k),on:(o.on||S.cur)===w.k,act:(o.act||'c')+':'+w.k,fs:Math.min(o.fs||99,ch>300?50:38,Math.floor(cw/Math.max(6,Math.max(...items.map(w=>String(w.t||w.k).length))*.56)))})));}}
function b2xRender(SP,n,add){
  const bg=SP.bg||(a=>bbRoom(a,WALL2));
  if(SP.render&&SP.render[n]){SP.render[n](add);return;}
  if(n===1){(SP.s1.bg||bg)(add);SP.s1.draw(add);(SP.s1.bub||[]).forEach((b,i)=>add(nbub('s1_'+i,b[2],b[3],i+1,{tx:b[4]||90})));return;}
  bg(add);
  if(n===2){const R=SP.review||[];
    if(R.length){const nw=SP.words.length;wordGrid(add,SP.words,{y:130,ch:nw>5?250:350,fs:nw>5?36:46});
      wordGrid(add,R,{per:R.length,y:nw>5?680:520,ch:nw>5?160:200,cw:Math.min(200,1500/R.length-20),fs:26,act:'c'});}
    else wordGrid(add,SP.words,{y:SP.words.length>4?130:160});
  }else if(n===3){const D=SP.dia,h=D.ph||330,cy=140+h+18;
    D.panels.forEach((d,j)=>{const x=j?820:40;add(panel(j+1,x,140,740,h,pbox(d.pic,700,h-30),false));
      add(chips(d.lines.map((ln,i)=>[ln[0],`d${j}_${i}`]),x,cy,740,D.fs||36));});
  }else if(n===4){const P=SP.prac,m=P.items.length,gap=30,w=(1540-(m-1)*gap)/m,h=P.h||450;
    P.items.forEach((it,i)=>add(pcardB(30+i*(w+gap),130,w,h,pbox(it.p,w-30,h-(it.t?90:40)),{t:it.t||'',on:S.cur==='p'+i,act:'c:p'+i,fs:34})));
    if(P.pills.length===1)add(bbSent(P.pills[0].replace(/___/g,GAP)));
    else P.pills.forEach((t,i)=>add(bbPill(t.replace(/___/g,GAP),Math.max(604,154+h)+i*114,46)));
  }else if(n===5){const w=SP.game.w||350,ml=Math.max(...G.map(g=>String(g.lab).length));gameCards(add,G,{w,h:SP.game.h||460,fs:SP.game.fs||Math.min(32,Math.floor((w-40)/(ml*.5)))});
  }else if(n===6){const T6=SP.talk;
    if(T6.draw){T6.draw(add);}else{
      const it=T6.items,m=it.length,cw=Math.min(190,(1540-(m-1)*14)/m);
      const ch=T6.ch||210,ty=130+ch+50,F=rowLab(it,cw,24);
      it.forEach((w,i)=>add(pcardB(30+i*(cw+14)+(1540-(m*cw+(m-1)*14))/2,130,cw,ch,pbox(w.p||w.k,cw-24,ch-80-F.less),{t:w.t||w.k,on:S.sel.includes(w.k),act:'s:'+w.k,fs:F.fs})));
      (T6.figs||[]).forEach((c,i)=>add(figB(c,i?1310:40,Math.min(380,640-ty+250),{bot:700})));
      add(`<div class="tray" style="left:390px;top:${ty}px;width:820px;height:${680-ty}px;display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap">${S.sel.map(k=>{const w=it.find(x=>x.k===k);const z=(SP.talk.max||4)===1?270:170;return `<div style="width:${z}px;height:${z}px">${pic(w.p||w.k,z,z)}</div>`;}).join('')}</div>`);}
    if(T6.bub)add(bbLit('r_0',T6.bub[0],T6.bub[1],{t:LINES.r_0.t,tx:T6.bub[2]||80}));
    add(bbSayStrip(T6.strip));
  }
}
/* card labels: when the longest one is too wide for its card, the whole row gets a two-line label area so the pictures stay level */
function rowLab(ws,cw,fs){const long=Math.max(...ws.map(w=>String(w.t||w.k).length))*fs*.47>cw-20;
  return long?{less:Math.round(fs*1.2),fs:`${fs}px;white-space:normal;text-align:center;line-height:1.1;height:2.2em;display:flex;align-items:center;justify-content:center;--lines:2`}:{less:0,fs};}
function b2xRecap(SP,add){const RI=SP.recap.items||SP.words.map(w=>w.k),all=SP.words.concat(SP.review||[]),m=RI.length,per=m>6?Math.ceil(m/2):(m===4?4:Math.min(m,3)),rows=Math.ceil(m/per),cw=Math.min(250,(1080-(per-1)*18)/per),ch=rows>1?200:300;
  (SP.bg||(a=>bbRoom(a,WALL2)))(add);
  const F=rowLab(RI.map(k=>all.find(x=>x.k===k)||{k}),cw,28);
  RI.forEach((k,i)=>{const w=all.find(x=>x.k===k)||{k};add(pcardB(30+(i%per)*(cw+18),130+Math.floor(i/per)*(ch+18),cw,ch,pbox(w.p||w.k,cw-24,ch-70-F.less),{t:w.t||w.k,on:S.rk===k,act:'rk:'+k,fs:F.fs}));});
  SP.recap.pills.forEach((t,i)=>add(bbPill(t.replace(/___/g,GAP),rows>1?574+i*108:470+i*110,42,40)));
  recapBadgesB(add,1150,160,420);}
function b2xQ(SP){if(SLIDES[S.slide].n===5)return gameQ(G,{done:SP.game.done,ask:SP.game.ask});return null;}
function b2xAct(SP,a){const n=SLIDES[S.slide].n,p=String(a.v).split(':'),t=p[0],k=p.slice(1).join(':');
  if((n===2||n===4)&&t==='c')set({cur:k});
  if(n===6&&t==='s')set({sel:S.sel.includes(k)?S.sel.filter(x=>x!==k):S.sel.concat([k]).slice(-(SP.talk.max||4))});
  if(n===6&&SP.talk.act)SP.talk.act(t,k);
  if(n===5)gameAct(G,t,k,r=>b2xOpen(SP,r));
  if(n===7&&t==='rk')set({rk:k});}
function b2xOpen(SP,r){const g=SP.game.rounds[r];if(g&&g.reply&&g.rc)setTimeout(()=>sayL(g.rc,'g_'+r),700);}
function b2xSteps(SP,n){
  if(n===1&&SP.s1.bub)return[{l:'Play the lines',btns:chipBtns(SP.s1.bub.map((b,i)=>[b[0],'s1_'+i]))}];
  if(n===2)return[{l:'Say the word',btns:SP.words.map(a=>({t:a.t||a.k,on:S.cur===a.k,f:()=>{set({cur:a.k});word('w_'+a.k);}}))}];
  if(n===3){const D=[];SP.dia.panels.forEach((d,j)=>d.lines.forEach((ln,i)=>D.push([ln[0],`d${j}_${i}`])));return[{l:'Play one line',btns:chipBtns(D)},{l:'▶ Play all',f:()=>playAll(D)}];}
  if(n===5)return gameSteps(G,{intro:{l:`"${SP.game.ask}"`,q:1,f:()=>word('n_ask')},stuck:g=>({l:'Not yet: model it, they try again',f:()=>word('m_'+SP.game.rounds.indexOf(SP.game.rounds.find(x=>x.say===g.say)))}),after:r=>b2xOpen(SP,r)});
  if(n===6&&SP.talk.replies)return[{l:'A friend answers',btns:SP.talk.replies.map((r,i)=>({t:`${CH[r[0]].name}: ${r[1]}`,f:()=>sayL(r[0],'r_'+i)}))},...(SP.talk.draw?[]:[{l:'Clear the picks',f:()=>set({sel:[]})}])];
  return[];}
