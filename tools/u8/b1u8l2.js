// SEARCH: An interactive online English lesson for young children: fast, slow, noisy, quiet cars, Is that a fast car? Yes, it is. No, it isn't. Are those noisy cars? Yes, they are. No, they aren't., a toy race track, a Vehicle Sound Check game where the child asks or answers before the car comes out of the garage, a choose-the-right-car challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u8l2',title:"Fast, Slow, Noisy, Quiet",num:2};
const ADJ=['fast','slow','noisy','quiet'];
const OPP={fast:'slow',slow:'fast',noisy:'quiet',quiet:'noisy'};
const COLS=['car','car_b','car_g','car_y','car_p'];
const SND={fast:'whoosh',slow:'putput',noisy:'roar',quiet:'hum'};
const qT=(a,n)=>n>1?`Are those ${a} cars?`:`Is that ${AA(a)} car?`;
const ansT=(yes,n)=>n>1?(yes?'Yes, they are.':"No, they aren't."):(yes?'Yes, it is.':"No, it isn't.");
const factT=(a,n)=>n>1?`They're ${a}.`:`It's ${a}.`;
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  look:{t:'Look!',f:'excited'},wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  go:{t:'Ready, set, go!',f:'excited'},which:{t:'Which car?',q:1},
  // narrator (American English)
  n_see:{t:'What can you see?',q:1,who:'narr'},n_whichfast:{t:'Which car is fast?',q:1,who:'narr'},n_listen:{t:'Listen!',who:'narr'},
  n_which:{t:'Which car do you choose?',q:1,who:'narr'},n_ask:{t:'Ask me!',q:1,who:'narr'},
  sit_baby:{t:'The baby is sleeping.',who:'narr'},sit_flag:{t:"It's a race!",who:'narr'},sit_books:{t:"We're in the library.",who:'narr'},sit_party:{t:"It's a party!",who:'narr'},
};
ADJ.forEach(a=>{LINES['w_'+a]={t:a,who:'narr'};LINES['find_'+a]={t:`Find the ${a} car.`,q:1,who:'narr'};
  [1,3].forEach(n=>{const s=n>1?'p':'s';
    LINES[`q_${s}_${a}`]={t:qT(a,n),q:1,f:'surprised'};LINES[`nq_${s}_${a}`]={t:qT(a,n),q:1,who:'narr'};
    LINES[`f_${s}_${a}`]={t:factT(a,n),r:1,f:a==='noisy'?'surprised':'happy'};LINES[`m_f_${s}_${a}`]={t:factT(a,n),who:'narr'};});});
[1,3].forEach(n=>{const s=n>1?'p':'s';LINES['yes_'+s]={t:ansT(1,n),r:1,f:'happy'};LINES['no_'+s]={t:ansT(0,n),r:1,f:'ok'};LINES['m_yes_'+s]={t:ansT(1,n),who:'narr'};LINES['m_no_'+s]={t:ansT(0,n),who:'narr'};});
const LINE_ORDER=['hello','q_s_fast','yes_s','no_s','f_s_slow','q_p_noisy','yes_p','no_p','f_p_quiet','go','wow','great','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['alex'],2:['zoe'],3:['alex','leo'],4:['zoe'],5:['leo'],6:['isla'],7:['zoe'],8:['isla','alex','leo','zoe']};
const CARD_COL={fast:'car',slow:'car_g',noisy:'car_b',quiet:'car_p'};
// Model talk: what is on the track, the question and the answer.
const MODEL=[{a:'fast',n:1,q:'fast'},{a:'slow',n:1,q:'fast'},{a:'noisy',n:3,q:'noisy'},{a:'quiet',n:3,q:'noisy'}];
const SITS=[{k:'baby',best:['quiet','slow']},{k:'flag',best:['fast']},{k:'books',best:['quiet']},{k:'party',best:['noisy','fast']}];
const STATE0=()=>({cap:null,hl:null,go:0,quiz:0,clue:null,res:null,rv:0,
  mi:0,mfr:0,mgo:0,
  ga:'slow',gn:1,gq:'fast',gfr:0,ggo:0,gcol:'car_y',
  ka:'noisy',kn:3,kcol:'car_b',kq:'quiet',kmode:'ans',kst:0,kgo:0,stars:0,
  sits:['baby','flag'],sit:0,pickd:{},said:[],
  rk:'fast',rn:1,rfr:0,fx:null});

// A car (or a group of cars) with its picture cue: speed lines, a snail, sound waves, or "shh".
const SNAIL='<svg viewBox="0 0 100 80"><path d="M8 70q0-10 14-10h56q12 0 14 10z" fill="#9ED36A" stroke="#1A1A1A" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="40" r="26" fill="#E0A84E" stroke="#1A1A1A" stroke-width="4"/><path d="M50 40m-12 0a12 12 0 1 1 12 12a6 6 0 1 1-6-6" fill="none" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round"/><path d="M80 62l4-26M90 62l6-22" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round"/><circle cx="84" cy="34" r="4" fill="#1A1A1A"/><circle cx="96" cy="38" r="4" fill="#1A1A1A"/></svg>';
const WAVES='<svg viewBox="0 0 110 130"><path d="M20 40q20 25 0 50" fill="none" stroke="#EF8A68" stroke-width="11" stroke-linecap="round"/><path d="M48 22q34 43 0 86" fill="none" stroke="#EF8A68" stroke-width="11" stroke-linecap="round"/><path d="M76 6q48 59 0 118" fill="none" stroke="#EF8A68" stroke-width="11" stroke-linecap="round"/></svg>';
function carHtml(a,col,x,y,w,o){o=o||{};const n=o.n||1,h=toyH(col,w,{n});let cue='';
  if(a==='fast')cue=`<div class="speed" style="left:${-w*.32}px;top:${h*.45}px;width:${w*.3}px;height:${h*.4}px"><i style="left:0;top:0;width:100%"></i><i style="left:20%;top:35%;width:80%"></i><i style="left:5%;top:70%;width:95%"></i></div>`;
  if(a==='slow')cue=`<div class="vcue" style="left:${-w*.26}px;top:${h*.62}px;width:${w*.24}px;height:${w*.19}px">${SNAIL}</div>`;
  if(a==='noisy')cue=`<div class="waves${o.loud?' on':''}" style="left:${w*.98}px;top:${h*.38}px;width:${w*.22}px;height:${h*.42}px">${WAVES}</div>`;
  if(a==='quiet')cue=`<div class="vcue" style="left:${w*.86}px;top:${h*.2}px;width:${w*.3}px;height:${w*.3}px">${U8.svg('snd_quiet')}</div>`;
  const dur={fast:'1.2s',slow:'6s',noisy:'3s',quiet:'3s'}[a],ease=a==='slow'?'linear':'cubic-bezier(.5,0,.3,1)';
  return `<div class="cwrap${o.cls?' '+o.cls:''}${o.hl?' hl':''}${o.go?(o.go===2?' at':' go'):''}${o.go&&a==='noisy'?' rumble':''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--dx:${o.dx||0}px;--dur:${dur};--ease:${ease}${o.z?';z-index:'+o.z:''}"${o.attr?' '+o.attr:''}>${toy(col,0,0,w,{n})}${o.nocue?'':cue}</div>`;}
// Drive only once: a re-drawn screen shows the car where it stopped.
const goState=id=>id?(fresh(id)?1:2):0;

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Race day',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'Three toy cars on the race track. "What can you see? Which car is fast?" The child guesses. Then: "Ready, set, go!" Watch and listen. Was the guess right?',does:'Guesses, points, says a color or "That one!"',goal:'Notices fast, slow and noisy cars.',
  br:[['Points to a car','"That one? Let\'s see!"'],['Says a color','"The red car? Let\'s see!"'],['Says "Fast!"','Great! "Yes! It\'s fast!"'],['No answer','"Look! Ready, set, go!" Watch together.']],
  tips:['Don\'t teach yet. Just guess, watch and listen.']},
 {n:2,title:'Car words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Tap each card: the word plays and the car shows it (fast: whoosh, slow: put-put, noisy: vroom, quiet: hum). Do a gesture: fast hands, slow hands, hands over ears, finger on lips. Then mix it up: "Find the noisy car." The words hide.',does:'Copies the gesture, finds and says the word.',goal:'Recognizes and says fast, slow, noisy, quiet.',
  br:[['Finds it and says it','"Yes! Noisy!" Next clue.'],['Finds it, says nothing','"Is it noisy or quiet?" Wait.'],['Finds the opposite','"That\'s quiet. Find the noisy car."'],['Covers their ears','Great! "Noisy!" Say it together.']],
  tips:['Sounds help, but the word is the goal. Wait for the word.']},
 {n:3,title:'Is that a fast car?',stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Alex asks, Leo answers. "Is that a fast car?" "Yes, it is!" Then a slow car: "No, it isn\'t. It\'s slow." Then a group: "Are those noisy cars?" "Yes, they are!" / "No, they aren\'t. They\'re quiet."',does:'Listens, nods or shakes, then answers.',goal:'Hears the questions and the four short answers.',
  br:[['Nods or shakes','"Yes, it is!" Show the frame.'],['Says "Yes."','"Yes, it is!" Model, accept it.'],['Says "Yes, it is" for many cars','"Many cars: Yes, they are!" Point to each car.'],['No answer','Play it again with a big nod or shake.']],
  tips:['One car: it is / it isn\'t. Many cars: they are / they aren\'t. Point to show one or many.']},
 {n:4,title:'Your turn',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'A car (or cars) drives. Zoe asks: "Is that a slow car?" The child answers. Then swap: the child chooses a word and asks Zoe: "Is that a noisy car?" Zoe answers.',does:'Answers yes / no, then asks a question.',goal:'Answers and asks yes / no questions about cars.',
  br:[['Says "No."','"No, it isn\'t! It\'s fast!" Model, they try again.'],['Says "No, it isn\'t."','Celebrate. Next car.'],['Asks a question','Zoe answers at once. Praise the question.'],['No answer','Play the car again, then the frame.']],
  tips:['"Because" is a bonus, never required.']},
 {n:5,title:'Vehicle Sound Check',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'A car hides in the garage. Play its sound. Leo asks: "Is that a noisy car?" The child answers out loud. Only then the door opens and the car comes out. Next round the child asks the question first. Answering and asking both open the door.',does:'Listens, then answers or asks before the car comes out.',goal:'Asks and answers about a car from its sound.',
  rules:'Rule: speak to open the garage. Tapping the door does nothing.',
  br:[['Answers or asks','Open the door! Star.'],['Says only "Yes!"','Star, then model "Yes, it is!"'],['Taps, says nothing','The door shakes. "Listen! Is it noisy?"'],['Guess is wrong','Open it anyway: "Oh! No, it isn\'t! It\'s quiet!"']],
  tips:['The sound is a clue, not the answer. A wrong guess is still English: praise it.','6 stars finishes the game.']},
 {n:6,title:'Pick a car',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'Two situations: "The baby is sleeping." and "It\'s a race!" "Which car do you choose?" The child chooses and talks about it. Ask about their choice: "Is that a fast car?" Let them ask you too.',does:'Chooses a car for each situation and talks about it.',goal:'Uses fast / slow / noisy / quiet in a real choice.',
  br:[['Says "Quiet car!"','"A quiet car! Good idea! Is that a fast car?"'],['Chooses a noisy car for the baby','"Oh! Is that a quiet car?" Laugh, let them choose again.'],['Explains ("baby sleeping")','Great! React to the reason.'],['Asks you a question','Answer with the full short answer.']],
  tips:['There is no wrong car. React to the reason, then ask about it.','Change the situations: library, party.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'Point to a car: "Is that a fast car?" The child answers. Then they ask you one question. Praise asking and answering.',does:'Answers one question and asks one.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','One model, then celebrate.']],
  tips:['Praise the questions especially. Asking is hard!']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes fast, slow, noisy, quiet','Answers "Yes, it is." / "No, it isn\'t."','Answers "Yes, they are." / "No, they aren\'t."','Asks "Is that a ___ car?" / "Are those ___ cars?"','Chooses a car and talks about it'];
const WORD_LIST=['fast','slow','noisy','quiet','Is that a ___ car?','Are those ___ cars?','Yes, it is.',"No, it isn't.",'Yes, they are.',"No, they aren't."];
const GUIDE=[['"Yes."','"Yes, it is!" Accept it, model the full answer.'],['"No. Slow."','"No, it isn\'t. It\'s slow!" Great thinking, recast.'],['"Yes, it is." for many cars','Point to each car: "Yes, they are!"'],['"Fast car?"','"Is that a fast car?" Model the question, they ask again.'],['Makes the car sound','Great! "Vroom! Is it noisy?" Use it as a prompt.'],['Silence or unsure','Nod or shake your head big. Offer "Yes or no?"']];
const RECAP=[{k:'car',t:'Fast and slow'},{k:'snd_noisy',t:'Noisy and quiet'},{k:'yes',t:'Asked and answered'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Car(s)',btns:ADJ.map(a=>({t:a,on:S.rk===a,f:()=>set({rk:a,rfr:0})})).concat([{t:S.rn>1?'many cars':'one car',f:()=>set({rn:S.rn>1?1:3,rfr:0})}])},
  {l:`${N} asks`,btns:[S.rk,OPP[S.rk]].map(q=>({t:qT(q,S.rn),q:1,f:()=>{set({rfr:1});sayL(c,`q_${S.rn>1?'p':'s'}_${q}`);}}))},
  {l:'They answered ✓ show the answer',f:()=>{set({rfr:2});fire({t:'celebrate'});}},
  {l:'Child asks you: show the question frame',f:()=>set({rfr:3})},
  {l:`${N} answers: "${ansT(1,S.rn)} ${factT(S.rk,S.rn)}"`,f:()=>{const s=S.rn>1?'p':'s';seqL(c,['yes_'+s,`f_${s}_${S.rk}`]);}}];

/* ---------- student screen: basic book-page style (2026-12-18, Marc) ---------- */
const STORE=b=>storeBg(b,{noShelves:1,plain:1});
const ANS_FR=n=>n>1?"Yes, they are. / No, they aren't.":"Yes, it is. / No, it isn't.";
const ASK_FR=n=>n>1?`Are those ${GAP} cars?`:`Is that a ${GAP} car?`;
const isAns=k=>/^(yes|no|f)_/.test(k||'');
// An empty picture card (the car is drawn on top of it, so it can drive).
const ccard=(a,x,y,w,h,o)=>{o=o||{};return `<div class="bbc${o.on?' on':''}${o.ok?' ok':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.act?` data-act="${o.act}"`:''}${o.id?` id="${o.id}"`:''}>${o.num?`<div class="num">${o.num}</div>`:''}${o.ok?'<div class="tick">✓</div>':''}<div class="pic"></div>${o.nolab?'':`<div class="lab${o.hid?' hid':''}">${T(a)}</div>`}</div>`;};
function recapStage(add,makeFig,cast,nm){
  add(bbBg(STORE));
  add(bbFig(face(cast[0],'excited'),40,800,560));
  ADJ.forEach((a,i)=>{const x=480+(i%2)*520,y=150+Math.floor(i/2)*300,many=S.rk===a&&S.rn>1;
    add(ccard(a,x,y,480,270,{on:S.rk===a,act:'rk:'+a,nolab:1}));
    add(carHtml(a,CARD_COL[a],x+(many?60:110),y+40,many?360:260,{n:S.rk===a?S.rn:1,z:6,attr:`data-act="rk:${a}"`}));});
  if(S.rfr===1)add(bbSent(ANS_FR(S.rn)));
  if(S.rfr===2)add(bbSent(ansT(true,S.rn)+' '+factT(S.rk,S.rn)));
  if(S.rfr===3)add(bbSent(ASK_FR(S.rn)));
  if(isAns(S.hl))add(bbBub(S.hl,140,170,{fs:40,tx:80}));
}
function garage(add,x,y,w,h,open,inner){
  add(`<div class="gin" style="left:${x+20}px;top:${y+60}px;width:${w-40}px;height:${h-60}px"></div>`);
  add(inner);
  add(`<div class="gar" style="left:${x-20}px;top:${y-50}px;width:${w+40}px;height:${h+50}px"><svg viewBox="0 0 ${w+40} ${h+50}" preserveAspectRatio="none"><path d="M4 70L${(w+40)/2} 4L${w+36} 70z" fill="#16223F" stroke="#1A1A1A" stroke-width="6" stroke-linejoin="round"/><rect x="12" y="66" width="34" height="${h-16}" fill="#EF8A68" stroke="#1A1A1A" stroke-width="6"/><rect x="${w-6}" y="66" width="34" height="${h-16}" fill="#EF8A68" stroke="#1A1A1A" stroke-width="6"/></svg></div>`);
  add(`<div class="gdoor${open?' open':''}" id="gd" data-act="gd" style="left:${x+20}px;top:${y+60}px;width:${w-40}px;height:${h-60}px"></div>`);}
function renderSlide(n,add,makeFig,cast,nm){
  add(bbBg(STORE));
  if(n===1){
    add(bbFig(face(cast[0],S.go?'surprised':'excited'),1270,840,600));
    const L=[['fast','car'],['slow','car_g'],['noisy','car_b']];
    const g=goState(S.go?'race'+S.go:0);
    L.forEach(([a,col],i)=>{const y=200+i*190;add(`<div class="track" style="left:40px;top:${y+60}px;width:1200px;height:120px"><div class="fin"></div></div>`);
      add(carHtml(a,col,60,y-20,190,{go:g,dx:960,nocue:!S.go,hl:S.hl===a,attr:`data-act="r:${a}"`}));});
    add(S.hl==='go'?bbBub('go',900,150,{r:1,tx:120}):bbBub('n_whichfast',900,150,{r:1,tx:120}));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),1265,880,560));
    ADJ.forEach((a,i)=>{const x=50+(i%2)*600,y=160+Math.floor(i/2)*350;
      add(ccard(a,x,y,560,320,{num:i+1,on:S.hl===a,ok:S.res===a,id:'c_'+a,act:'c:'+a,hid:S.quiz&&!(S.res===a&&S.rv)}));
      const anim=S.hl===a&&S.go?goState('c'+a+S.go):0;
      add(carHtml(a,CARD_COL[a],x+(a==='quiet'||a==='noisy'?130:190),y+30,240,{z:6,go:anim,dx:a==='fast'?120:a==='slow'?60:0,loud:anim&&a==='noisy',attr:`data-act="c:${a}"`}));});
  }else if(n===3){
    const [a,b]=cast,m=MODEL[S.mi],g=goState(S.mgo?'m'+S.mgo:0),s=m.n>1?'p':'s',yes=m.a===m.q;
    const ans=yes?['yes_'+s]:['no_'+s,`f_${s}_${m.a}`];
    add(bbFig(face(a,'surprised'),60,800,500)+bbFig(face(b,yes?'happy':'ok'),1260,800,500));
    add(`<div class="track" style="left:380px;top:470px;width:840px;height:130px"><div class="fin"></div></div>`);
    add(carHtml(m.a,CARD_COL[m.a],400,m.n>1?350:300,m.n>1?380:250,{n:m.n,go:g,dx:m.n>1?380:520,loud:!!g,nocue:!S.mgo&&m.a!=='slow'&&m.a!=='fast',pop:'m'+S.mi}));
    add(bbBub(`q_${s}_${m.q}`,140,160,{fs:40,tx:60}));
    if(S.mfr!==3)add(bbBub(ans[0],880,160,{fs:40,r:1,tx:60,t:ans.map(k=>LINES[k].t).join(' '),cls:ans.includes(S.hl)?'on':''}));
    add(S.mfr===3?bbSent(ANS_FR(m.n)):S.mfr===2?bbSent(ans.map(k=>LINES[k].t).join(' ')):bbSent(qT(m.q,m.n)));
  }else if(n===4){
    const g=goState(S.ggo?'g'+S.ggo:0),yes=S.ga===S.gq,s=S.gn>1?'p':'s';
    add(bbFig(face(cast[0],isAns(S.hl)?'happy':'surprised'),1250,800,540));
    add(`<div class="track" style="left:40px;top:470px;width:1140px;height:130px"><div class="fin"></div></div>`);
    add(carHtml(S.ga,S.gcol,70,S.gn>1?350:300,S.gn>1?380:250,{n:S.gn,go:g,dx:S.gn>1?680:820,loud:!!g,nocue:!S.ggo}));
    if(isAns(S.hl))add(bbBub(S.hl,900,170,{fs:40,r:1,tx:150,t:(LINES[S.hl].t+(S.hl.startsWith('no_')?' '+factT(S.ga,S.gn):''))}));
    else if(S.gfr===1||S.gfr===2)add(bbBub(`q_${s}_${S.gq}`,900,170,{fs:40,r:1,tx:150}));
    if(S.gfr===1)add(bbSent(ANS_FR(S.gn)));
    if(S.gfr===2)add(bbSent(ansT(yes,S.gn)+(yes?'':' '+factT(S.ga,S.gn))));
    if(S.gfr===3)add(bbSent(ASK_FR(S.gn)));
  }else if(n===5){
    const s=S.kn>1?'p':'s';
    add(bbFig(face(cast[0],S.kst?'happy':'surprised'),40,800,520));
    add(bbStars(S.stars,6,1050,150));
    add(`<div class="track" style="left:560px;top:600px;width:1000px;height:110px"><div class="fin"></div></div>`);
    const g=goState(S.kgo?'k'+S.kgo:0);
    garage(add,520,240,460,380,S.kst>0,carHtml(S.ka,S.kcol,S.kn>1?560:600,S.kn>1?380:330,S.kn>1?380:270,{n:S.kn,go:g,dx:S.kn>1?560:680,loud:!!g,z:3,nocue:S.kst===0}));
    if(isAns(S.hl))add(bbBub(S.hl,220,170,{fs:40,tx:80,t:LINES[S.hl].t}));
    else if(S.kst===0)add(S.kmode==='ans'?bbBub(`q_${s}_${S.kq}`,220,170,{fs:40,tx:80}):bbBub('n_ask',220,170,{fs:40,tx:80}));
    if(S.kst===0)add(bbSent(S.kmode==='ans'?ANS_FR(S.kn):ASK_FR(S.kn)));
    else add(bbSent(factT(S.ka,S.kn)));
  }else if(n===6){
    add(bbFig(face(cast[0],'happy'),1290,740,540));
    S.sits.forEach((k,i)=>{const x=50+i*620,on=S.sit===i,pk=S.pickd[k];
      add(`<div class="bbspot${on?' sel':''}" style="left:${x}px;top:150px;width:590px;height:330px" data-act="sit:${i}"></div>`);
      add(`<div class="bbo" style="left:${x+20}px;top:170px;width:240px;height:240px;z-index:4;pointer-events:none">${U8.svg(k)}</div>`);
      add(`<div class="chip" style="left:${x+20}px;top:420px;font-size:30px;padding:4px 18px;opacity:1;z-index:4">${T(LINES['sit_'+k].t)}</div>`);
      if(pk)add(carHtml(pk,CARD_COL[pk],x+290,200,260,{z:4,hl:S.said.includes(k),pop:'pk'+k+pk}));
      else add(`<div style="position:absolute;left:${x+370}px;top:180px;font:700 160px Fredoka,system-ui,sans-serif;color:#EF8A68;z-index:3;pointer-events:none">?</div>`);});
    ADJ.forEach((a,i)=>add(ccard(a,50+i*300,520,270,210,{act:'pk:'+a,nolab:1})+carHtml(a,CARD_COL[a],90+i*300,550,190,{z:6,attr:`data-act="pk:${a}"`})));
    const pk=S.pickd[S.sits[S.sit]];
    add(`<div class="bbsay">You can say:${[pk?`The ${pk} car!`:'The quiet car!',pk?qT(pk,1):'Is that a fast car?','Yes, it is.'].map(t=>`<span>${T(t)}</span>`).join('')}</div>`);
  }
}
function sayL(c,k){set({hl:k});sayLine(c,k,{nb:1});}
function seqL(c,ks){set({hl:ks[0]});seqLines(c,ks);}
// A listening clue shows in the top bar, never over the cards.
function bbQ(){return S.clue&&SLIDES[S.slide].n===2&&LINES['find_'+S.clue]?{t:LINES['find_'+S.clue].t,k:'ask'}:null;}
function afterRender(n){bbAfter(n);playFx();}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='r')set({hl:k});
  if(n===2&&t==='c'){if(S.clue){if(k===S.clue){set({res:k,clue:null,hl:k});fire({t:'celebrate'});}else fire({t:'shake',sel:'#c_'+k});}else if(!S.quiz)playCard(k);}
  if(n===5&&t==='gd')fire({t:'shake',sel:'#gd'}); // tapping alone never opens it
  if(n===6&&t==='sit')set({sit:+k});
  if(n===6&&t==='pk'){const p=Object.assign({},S.pickd);p[S.sits[S.sit]]=k;set({pickd:p,said:S.said.filter(x=>x!==S.sits[S.sit])});}
  if(n===7&&t==='rk')set({rk:k,rfr:0});
}
function onDone(m){}
function playCard(a){set({hl:a,go:(S.go||0)+1});word('w_'+a);setTimeout(()=>fx(SND[a]),700);}
function newGarage(mode){const a=pick(ADJ),q=Math.random()<.5?a:OPP[a];set({ka:a,kq:q,kn:Math.random()<.4?3:1,kcol:pick(COLS),kst:0,kgo:0,kmode:mode||(S.kmode==='ans'?'ask':'ans')});}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:'"What can you see? Which car is fast?"',q:1,f:()=>{set({hl:'n_whichfast'});word('n_whichfast');},m:'Let the child guess first'},
    {l:`${N}: "Ready, set, go!" (cars race)`,hot:1,f:()=>{sayL(c,'go');setTimeout(()=>{set({go:(S.go||0)+1});fx('roar');},1600);}},
    {l:`${N}: "Wow!"`,f:()=>sayL(c,'wow')},
    {l:'Play a word (after the race)',btns:['fast','slow','noisy'].map(a=>({t:'▶ '+a,f:()=>{set({hl:a});word('w_'+a);}}))},
    {l:'Back to the start',f:()=>set({go:0,hl:null})}];
  if(n===2)return[
    {l:'Play a word (the car shows it)',btns:ADJ.map(a=>({t:'▶ '+a,on:S.hl===a,f:()=>{set({clue:null,quiz:0});playCard(a);}}))},
    {l:'Mix it up: "Find the … car" (words hide)',btns:[{t:'Random',hot:1,f:()=>{const a=pick(ADJ.filter(x=>x!==S.res));set({clue:a,res:null,hl:null,quiz:1,rv:0});word('find_'+a);}}].concat(ADJ.map(a=>({t:a,on:S.clue===a,q:1,f:()=>{set({clue:a,res:null,hl:null,quiz:1,rv:0});word('find_'+a);}})))},
    {l:S.clue?`Waiting: the clue is "${S.clue}"`:S.res?`Found: ${S.res} ✓ Now they say it`:'Give a clue',note:S.res?'"Is it fast or slow?" Wait for the word.':'Wrong taps shake. Replay the clue if needed.'},
    {l:'They said it ✓ show the word + sound',f:()=>{if(S.res){set({rv:1});playCard(S.res);}}},
    {l:'Not yet: play the word, they try again',f:()=>{if(S.res)word('w_'+S.res);}},
    {l:S.quiz?'Show all the words again':'Words are showing',f:()=>set({quiz:0,clue:null,res:null})}];
  if(n===3){const [a,b]=cast,m=MODEL[S.mi],s=m.n>1?'p':'s',yes=m.a===m.q;
    const ans=yes?['yes_'+s]:['no_'+s,`f_${s}_${m.a}`];return[
    {l:'Example',btns:MODEL.map((x,i)=>({t:`${x.a}${x.n>1?' cars':' car'}`,on:S.mi===i,f:()=>set({mi:i,mfr:0,mgo:0})}))},
    {l:`▶ Play: the car goes, ${nm(a)} asks, ${nm(b)} answers`,q:1,f:()=>{(async()=>{const t=++seqTok;set({mgo:(S.mgo||0)+1,mfr:0});fx(SND[m.a]);await wait(1500);if(t!==seqTok)return;
      set({mfr:1});sayL(a,`q_${s}_${m.q}`);await waitDone(a,`q_${s}_${m.q}`);if(t!==seqTok)return;await wait(300);set({mfr:2});
      for(const k of ans){if(t!==seqTok)return;sayL(b,k);await waitDone(b,k);await wait(200);}})();}},
    {l:'One line at a time',btns:[{t:`${nm(a)}: ${qT(m.q,m.n)}`,f:()=>{set({mfr:1});sayL(a,`q_${s}_${m.q}`);}},{t:`${nm(b)}: ${ans.map(k=>LINES[k].t).join(' ')}`,f:()=>{set({mfr:2});seqL(b,ans);}}]},
    {l:'Sound only (the car\'s sound)',f:()=>fx(SND[m.a])},
    {l:`Child's turn: ${nm(a)} asks, frame for the answer`,q:1,f:()=>{set({mfr:3});sayL(a,`q_${s}_${m.q}`);}},
    {l:'They said it ✓ show the answer',f:()=>{set({mfr:2});fire({t:'celebrate'});}},
    {l:'Not yet: model once, they try again',f:()=>{set({mfr:3});word(yes?'m_yes_'+s:'m_no_'+s);}}];}
  if(n===4){const s=S.gn>1?'p':'s',yes=S.ga===S.gq;return[
    {l:'Car on the track',btns:[{t:'Random',hot:1,f:()=>{const a=pick(ADJ);set({ga:a,gq:Math.random()<.5?a:OPP[a],gn:Math.random()<.4?3:1,gcol:pick(COLS),gfr:0,ggo:0});}}].concat(ADJ.map(a=>({t:a,on:S.ga===a,f:()=>set({ga:a,gfr:0,ggo:0})}))).concat([{t:S.gn>1?'many cars':'one car',f:()=>set({gn:S.gn>1?1:3,gfr:0,ggo:0})}])},
    {l:'▶ The car goes (with its sound)',f:()=>{set({ggo:(S.ggo||0)+1});fx(SND[S.ga]);}},
    {l:`${N} asks`,btns:[S.ga,OPP[S.ga]].map(q=>({t:qT(q,S.gn),q:1,on:S.gq===q&&S.gfr===1,f:()=>{set({gq:q,gfr:1});sayL(c,`q_${s}_${q}`);}}))},
    {l:`They answered ✓ show "${ansT(yes,S.gn)}${yes?'':' '+factT(S.ga,S.gn)}"`,f:()=>{set({gfr:2});fire({t:'celebrate'});}},
    {l:'Not yet: model once, they try again',f:()=>{set({gfr:1});word(yes?'m_yes_'+s:'m_no_'+s);}},
    {l:'Swap: the child asks (frame)',f:()=>set({gfr:3})},
    {l:`${N} answers the child's question`,btns:ADJ.map(q=>({t:`"${q}?" → ${q===S.ga?'yes':'no'}`,f:()=>{const k=q===S.ga?['yes_'+s]:['no_'+s,`f_${s}_${S.ga}`];seqL(c,k);}}))}];}
  if(n===5){const s=S.kn>1?'p':'s',yes=S.ka===S.kq;return[
    {l:S.kst?`Out: ${factT(S.ka,S.kn)} ✓`:`Hidden: ${S.kn>1?'many':'one'} ${S.ka} ${S.kn>1?'cars':'car'}. ${S.kmode==='ans'?'The child answers.':'The child asks.'}`,note:S.kst?'Star given. Next car!':'Tapping the door only shakes it.'},
    {l:'▶ Play the sound (clue)',hot:1,f:()=>fx(SND[S.ka])},
    ...(S.kmode==='ans'?[{l:`${N}: "${qT(S.kq,S.kn)}"`,q:1,f:()=>sayL(c,`q_${s}_${S.kq}`),m:`Answer: ${ansT(yes,S.kn)}`}]:[{l:'"Ask me!"',q:1,f:()=>word('n_ask'),m:'Any "Is that…?" / "Are those…?" question counts'}]),
    {l:S.kmode==='ans'?'They answered ✓ open the door + star':'They asked ✓ open the door + star',f:()=>{if(S.kst)return;set({kst:1,kgo:(S.kgo||0)+1,stars:Math.min(6,S.stars+1)});fire({t:'celebrate'});fx(SND[S.ka]);
      if(S.kmode==='ask')setTimeout(()=>seqL(c,['yes_'+s,`f_${s}_${S.ka}`]),900);else setTimeout(()=>word(`m_f_${s}_${S.ka}`),900);}},
    {l:'Not yet: model, they try again',f:()=>word(S.kmode==='ans'?(yes?'m_yes_'+s:'m_no_'+s):`nq_${s}_${S.ka}`)},
    {l:'Next car (the child answers / asks in turn)',hot:1,f:()=>newGarage()},
    {l:'New game',f:()=>{set({stars:0});newGarage('ans');}}];}
  if(n===6){const k=S.sits[S.sit],pk=S.pickd[k];return[
    {l:'Situations (choose two)',btns:SITS.map(x=>({t:LINES['sit_'+x.k].t,on:S.sits.includes(x.k),f:()=>{const a=S.sits.includes(x.k)?S.sits:[S.sits[1],x.k];set({sits:a,sit:a.indexOf(x.k)});}}))},
    {l:`▶ "${LINES['sit_'+k].t}" "Which car do you choose?"`,q:1,f:()=>{(async()=>{const t=++seqTok;word('sit_'+k);await waitDone('narr','sit_'+k);if(t!==seqTok)return;await wait(250);word('n_which');})();}},
    {l:'The car they chose (or the child taps one)',btns:ADJ.map(a=>({t:a,on:pk===a,f:()=>{const p=Object.assign({},S.pickd);p[k]=a;set({pickd:p});}}))},
    {l:'Ask about their car',btns:pk?[pk,OPP[pk]].map(q=>({t:qT(q,1),q:1,f:()=>word('nq_s_'+q)})):[]},
    {l:'They talked about it ✓',f:()=>{if(pk&&!S.said.includes(k)){set({said:S.said.concat([k])});fire({t:'celebrate'});}}},
    {l:'Not yet: model, they try again',f:()=>{if(pk)word('m_f_s_'+pk);}},
    {l:'Next situation →',f:()=>set({sit:S.sit?0:1})}];}
  return[];
}

/* ---------- Basic style header + Toolbox panel (2026-12-18, Marc) ---------- */
const BB_TYPE={"1": ["look", "Look! Which car is fast?"], "2": ["listen", "Listen and say. Do the action."], "3": ["listen", "Listen. Then you answer."], "4": ["talk", "Zoe asks. You answer. Then you ask!"], "5": ["play", "Listen! Answer to open the garage."], "6": ["choose", "Which car do you choose? Tell me about it."], "7": ["review", "Look what you can do! Ask and answer."]};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return autoToolbox(n,stepsAll(n));}
