// SEARCH: An interactive online English lesson for young children: fast, slow, noisy, quiet (a fast plane, a slow bike, noisy fire trucks, a quiet boat), Is that a fast car? Yes, it is. No, it isn't. Are those noisy cars? Yes, they are. No, they aren't., a toy race track, a Vehicle Sound Check game where the child asks or answers before the car comes out of the garage, a choose-the-right-car challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u8l2',title:"Fast, Slow, Noisy, Quiet",num:2};
const ADJ=['fast','slow','noisy','quiet'];
const OPP={fast:'slow',slow:'fast',noisy:'quiet',quiet:'noisy'};
const COLS=['car','car_b','car_g','car_y','car_p'];
const SND={fast:'whoosh',slow:'putput',noisy:'roar',quiet:'hum'};
const SNDT={fast:'WHOOSH!',slow:'put… put… put…',noisy:'VROOM! VROOM!',quiet:'hmm… (very soft)'}; // the clue on screen, so the game works with no sound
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
const STATE0=()=>({cap:null,hl:null,lit:null,go:0,quiz:0,clue:null,res:null,rv:0,
  mi:0,mfr:0,mgo:0,
  ga:'slow',gn:1,gq:'fast',gfr:0,ggo:0,gcol:'car_y',
  ka:'noisy',kn:3,kcol:'car_b',kq:'quiet',kmode:'ans',kst:0,kgo:0,stars:0,
  sits:['baby','flag'],sit:0,pickd:{},said:[],
  rk:'fast',rn:1,rfr:0,fx:null,kclue:0});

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


/* ---------- Every word on the screen (Marc 2026-12-18: "fast and slow, just show a plane for fast, a bike for slow, be creative") ----------
   fast = a plane, slow = a bike, noisy = fire trucks, quiet = a sailboat. The game (slide 5) keeps the toy cars. */
const VEH={fast:'plane',slow:'bike',noisy:'fire truck',quiet:'boat'};
const VQ=(a,n)=>n>1?`Are those ${a} ${VEH[a]}s?`:`Is that a ${a} ${VEH[a]}?`;
const OL='stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const VSVG={
 fast:`<svg viewBox="0 0 250 160" aria-hidden="true"><g stroke="#8C97A6" stroke-width="7" stroke-linecap="round"><path d="M4 62h22M0 82h26M8 102h18"/></g><path d="M44 72L30 34h20l26 34z" fill="#E53935" ${OL}/><path d="M36 82q0-20 30-20h132q36 0 48 20q-12 20-48 20H66q-30 0-30-20z" fill="#fff" ${OL}/><path d="M112 82L82 140h28l52-58z" fill="#1E6FD9" ${OL}/><path d="M118 70L94 22h24l42 48z" fill="#1E6FD9" ${OL}/><g fill="#5FA8E6" stroke="#1A1A1A" stroke-width="3"><circle cx="150" cy="78" r="6"/><circle cx="170" cy="78" r="6"/><circle cx="190" cy="78" r="6"/></g><path d="M214 70q16 2 24 12h-24z" fill="#5FA8E6" ${OL}/></svg>`,
 slow:`<svg viewBox="0 0 250 160" aria-hidden="true"><circle cx="62" cy="112" r="38" fill="#fff" stroke="#1A1A1A" stroke-width="8"/><circle cx="190" cy="112" r="38" fill="#fff" stroke="#1A1A1A" stroke-width="8"/><circle cx="62" cy="112" r="6" fill="#1A1A1A"/><circle cx="190" cy="112" r="6" fill="#1A1A1A"/><path d="M62 112L110 112L158 60H96zM110 112L190 112M158 60L190 112M96 60L88 40" fill="none" stroke="#29965C" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M70 38h34" stroke="#1A1A1A" stroke-width="10" stroke-linecap="round"/><path d="M158 60l6-26h20" fill="none" stroke="#1A1A1A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="110" cy="112" r="9" fill="#FFC83D" stroke="#1A1A1A" stroke-width="4"/></svg>`,
 noisy:`<svg viewBox="0 0 260 160" aria-hidden="true"><rect x="14" y="56" width="150" height="66" rx="8" fill="#E53935" ${OL}/><path d="M164 70h34l22 26v26h-56z" fill="#E53935" ${OL}/><path d="M172 78h22l14 16h-36z" fill="#BFE2FF" ${OL}/><path d="M24 44h130M24 30h130M34 30v14M64 30v14M94 30v14M124 30v14M154 30v14" stroke="#C9CED6" stroke-width="6" stroke-linecap="round"/><rect x="176" y="56" width="22" height="14" rx="4" fill="#1E6FD9" ${OL}/><path d="M14 96h150" stroke="#FDF1EA" stroke-width="6"/><circle cx="56" cy="124" r="18" fill="#2B2B2B" ${OL}/><circle cx="186" cy="124" r="18" fill="#2B2B2B" ${OL}/><circle cx="56" cy="124" r="6" fill="#C9CED6"/><circle cx="186" cy="124" r="6" fill="#C9CED6"/><g fill="none" stroke="#EF8A68" stroke-width="7" stroke-linecap="round"><path d="M226 50q10 12 0 24"/><path d="M240 40q18 22 0 44"/></g></svg>`,
 quiet:`<svg viewBox="0 0 250 160" aria-hidden="true"><path d="M0 132q30-10 62 0t62 0 62 0 64 0v28H0z" fill="#8EC5F0"/><path d="M40 106h170l-24 28H66z" fill="#C98B4E" ${OL}/><path d="M124 104V18" ${OL}/><path d="M128 22l62 78h-62z" fill="#fff" ${OL}/><path d="M120 34L72 100h48z" fill="#FFC83D" ${OL}/><circle cx="214" cy="34" r="16" fill="#FFF6C9" stroke="#1A1A1A" stroke-width="4"/><text x="28" y="44" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="30" fill="#2C4A85">shh</text></svg>`};
const vpic=(a,n)=>n>1?`<div style="display:flex;gap:4%;width:100%;height:100%;align-items:center;justify-content:center">${VSVG[a]}${VSVG[a]}</div>`:VSVG[a];
const vcard=(a,x,y,w,h,o)=>{o=o||{};return bbCard('',x,y,w,h,Object.assign({html:vpic(a,o.n),t:o.t!=null?o.t:a},o));};
// Plain outdoor picture: sky, road, water.
function outside(add){add(`<div style="position:absolute;inset:0;background:#DDF0FF"></div><div style="position:absolute;left:0;right:0;top:640px;bottom:0;background:#A6D97E;border-top:6px solid #1A1A1A"></div><div style="position:absolute;left:0;width:1140px;top:690px;height:90px;background:#8C97A6;border-top:5px solid #1A1A1A;border-bottom:5px solid #1A1A1A"></div><div style="position:absolute;left:1140px;right:0;top:640px;bottom:0;background:#8EC5F0;border-top:6px solid #1A1A1A;border-left:6px solid #1A1A1A"></div>`);}
const vlab=(t,x,y)=>`<div style="position:absolute;left:${x}px;top:${y}px;transform:translateX(-50%);z-index:6;padding:4px 22px;border-radius:99px;background:#fff;border:4px solid #16223F;font:700 36px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap">${T(t)}</div>`;
const vimg=(a,x,y,w,o)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w*.64}px;z-index:5"${o&&o.act?` data-act="${o.act}"`:''}>${VSVG[a]}</div>`;
LINES.lookcan={t:'Look! What can you see?',f:'excited'};
LINES.whichone={t:'Which one do you choose?',q:1,f:'happy'};
[['fast',1],['slow',1],['noisy',3],['quiet',1]].forEach(([a,n])=>{LINES['vq_'+a]={t:VQ(a,n),q:1,f:'surprised'};});
LINES.va_yes={t:'Yes, it is!',f:'happy'};LINES.va_noslow={t:"No, it isn't. It's slow.",f:'ok'};LINES.vq_fastbike={t:'Is that a fast bike?',q:1,f:'surprised'};
ADJ.forEach(a=>{LINES['w_'+a]={t:a,who:'narr'};});

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'What can you see?',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'Point to each picture and name it: "A plane! A bike! A fire truck! A boat!" Ask: "Which one is fast?"',does:'Points, names a vehicle or guesses.',goal:'Fast, slow, noisy, quiet.',
  br:[['Points to the plane','"Yes! The plane is fast!"'],['Says "Car!"','"It\'s a fire truck! Nee-naw!"'],['No answer','Point and say the word. Make the sound.']],
  tips:['Make the sounds: whoosh, ring ring, nee-naw, shh.']},
 {n:2,title:'Fast, slow, noisy, quiet',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Point to each card and say the word with an action: fast hands, slow hands, hands over ears, finger on lips. Then: "Show me fast!" "Which one is quiet?"',does:'Copies the action and says the word.',goal:'Fast, slow, noisy, quiet.',
  br:[['Says the word','"Yes! Noisy!" Do the action together.'],['Does the action only','"Noisy!" Say it together.'],['No answer','Say it, do the action, wait.']],
  tips:['Tap a card if you want the computer to say the word.']},
 {n:3,title:'Is that a fast plane?',stage:'Stage 3 · Language model · 4 min',min:4,slots:2,
  say:'Read the two talks with the child, in two voices: Alex asks, Leo answers. Then the child is Leo and answers.',does:'Listens, then answers.',goal:'Yes, it is. / No, it isn\'t.',
  br:[['Says "Yes."','"Yes, it is!" Accept it, say it together.'],['Says "No."','"No, it isn\'t. It\'s slow!"'],['No answer','Nod or shake your head big, then say it together.']],
  tips:['Point to the picture as you ask.']},
 {n:4,title:'Your turn',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Read Zoe\'s questions. The child answers. Then the child asks you about a picture.',does:'Answers, then asks a question.',goal:'Yes, it is. / Yes, they are.',
  br:[['Says "Yes, it is" for the trucks','Point to each truck: "Yes, they are!"'],['Asks you a question','Answer with the full answer.'],['No answer','Point to the answers at the bottom.']],
  tips:['One thing: it is. Many things: they are.']},
 {n:5,title:'Vehicle Sound Check',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'A car hides in the garage. Show the sound clue and make the sound with your voice. Leo asks: "Is that a noisy car?" The child answers out loud. Only then the door opens and the car comes out. Next round the child asks the question first. Answering and asking both open the door.',does:'Listens, then answers or asks before the car comes out.',goal:'Is that a noisy car? Yes, it is.',
  rules:'Rule: speak to open the garage. Tapping the door does nothing.',
  br:[['Answers or asks','Open the door! Star.'],['Says only "Yes!"','Star, then model "Yes, it is!"'],['Taps, says nothing','The door shakes. "Listen! Is it noisy?"'],['Guess is wrong','Open it anyway: "Oh! No, it isn\'t! It\'s quiet!"']],
  tips:['The sound clue shows on the screen, so you don\'t need audio. It is a clue, not the answer. A wrong guess is still English: praise it.','6 stars finishes the game.']},
 {n:6,title:'Which one do you choose?',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'"The baby is sleeping. Which one do you choose?" The child taps a picture and says it. Then: "It\'s a race!"',does:'Chooses for each picture and says why.',goal:'The quiet boat!',
  br:[['"The quiet boat!"','"Good idea! Shh!"'],['Chooses the noisy fire truck for the baby','Laugh: "Oh no! The baby! Is that a quiet fire truck?"'],['Asks you a question','Answer with the full answer.']],
  tips:['There is no wrong answer. React to the reason.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'Point to a picture: "Is that a fast plane?" The child answers. Then the child asks you one question.',does:'Answers one question and asks one.',goal:'Yes, it is. / No, it isn\'t.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','Say it together, then celebrate.']],
  tips:['Praise asking especially. Asking is hard!']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Recognizes fast, slow, noisy, quiet','Answers "Yes, it is." / "No, it isn\'t."','Answers "Yes, they are." / "No, they aren\'t."','Asks "Is that a ___?" / "Are those ___?"','Chooses and talks about it'];
const WORD_LIST=['fast','slow','noisy','quiet','Is that a ___?','Are those ___?','Yes, it is.',"No, it isn't.",'Yes, they are.',"No, they aren't."];
const GUIDE=[['"Yes."','"Yes, it is!" Accept it, model the full answer.'],['"No. Slow."','"No, it isn\'t. It\'s slow!" Great thinking, recast.'],['"Yes, it is." for many cars','Point to each car: "Yes, they are!"'],['"Fast car?"','"Is that a fast car?" Model the question, they ask again.'],['Makes the car sound','Great! "Vroom! Is it noisy?" Use it as a prompt.'],['Silence or unsure','Nod or shake your head big. Offer "Yes or no?"']];
const RECAP=[{k:'car',t:'Fast and slow'},{k:'snd_noisy',t:'Noisy and quiet'},{k:'yes',t:'Asked and answered'}];
const RECAP_STEPS=(c,N)=>[];

/* ---------- student screen ---------- */
const STORE=b=>storeBg(b,{noShelves:1,plain:1});
const ANS_FR=n=>n>1?"Yes, they are. / No, they aren't.":"Yes, it is. / No, it isn't.";
const ASK_FR=n=>n>1?`Are those ${GAP} cars?`:`Is that a ${GAP} car?`;
const isAns=k=>/^(yes|no|f)_/.test(k||'');
const lit=(k,x,y,o)=>bbBub(k,x,y,Object.assign({fs:32,cls:S.lit===k?'on':''},o||{}));
const ANSWERS=['Yes, it is.',"No, it isn't.",'Yes, they are.',"No, they aren't."];
function recapStage(add,makeFig,cast,nm){
  bbRoom(add,'#EAF4FF');
  add(bbFig(face(cast[0],'excited'),40,860,520));
  ADJ.forEach((a,i)=>add(vcard(a,420+i*290,160,270,300,{n:a==='noisy'?3:1,on:S.hl===a,act:'v:'+a})));
  add(bbPill(VQ(S.hl||'fast',S.hl==='noisy'?3:1),510,46,420));
  add(bbSayStrip(ANSWERS));
}
function garage(add,x,y,w,h,open,inner){
  add(`<div class="gin" style="left:${x+20}px;top:${y+60}px;width:${w-40}px;height:${h-60}px"></div>`);
  add(inner);
  add(`<div class="gar" style="left:${x-20}px;top:${y-50}px;width:${w+40}px;height:${h+50}px"><svg viewBox="0 0 ${w+40} ${h+50}" preserveAspectRatio="none"><path d="M4 70L${(w+40)/2} 4L${w+36} 70z" fill="#16223F" stroke="#1A1A1A" stroke-width="6" stroke-linejoin="round"/><rect x="12" y="66" width="34" height="${h-16}" fill="#EF8A68" stroke="#1A1A1A" stroke-width="6"/><rect x="${w-6}" y="66" width="34" height="${h-16}" fill="#EF8A68" stroke="#1A1A1A" stroke-width="6"/></svg></div>`);
  add(`<div class="gdoor${open?' open':''}" id="gd" data-act="gd" style="left:${x+20}px;top:${y+60}px;width:${w-40}px;height:${h-60}px"></div>`);}
function renderSlide(n,add,makeFig,cast,nm){
  if(n!==5)bbRoom(add,'#EAF4FF');
  if(n===1){
    outside(add);
    add(bbFig(face(cast[0],'excited'),30,860,470));
    add(lit('lookcan',30,150,{fs:36,tx:120}));
    add(vimg('fast',560,170,340)+vlab('plane',730,400));
    add(vimg('slow',420,505,230)+vlab('bike',535,660));
    add(vimg('noisy',760,470,300)+vlab('fire truck',910,670));
    add(vimg('quiet',1200,455,330)+vlab('boat',1365,690));
  }else if(n===2){
    add(bbFig(face(cast[0],'happy'),1300,860,500));
    ADJ.forEach((a,i)=>add(vcard(a,50+(i%2)*610,160+Math.floor(i/2)*275,580,255,{num:i+1,on:S.hl===a,act:'c:'+a})));
  }else if(n===3){
    const [a,b]=cast;
    add(bbFig(face(a,'surprised'),10,860,400)+bbFig(face(b,'happy'),1325,860,400));
    [['fast','vq_fast','va_yes'],['slow','vq_fastbike','va_noslow']].forEach(([v,q,r],i)=>{const x=290+i*525;
      add(`<div style="position:absolute;left:${x}px;top:150px;width:495px;height:560px;background:#fff;border:6px solid #1A1A1A;border-radius:30px;z-index:2"></div>`);
      add(`<div style="position:absolute;left:${x+90}px;top:175px;width:315px;height:202px;z-index:3">${VSVG[v]}</div>`);
      add(`<div style="position:absolute;left:${x+20}px;top:405px;z-index:4;font:700 24px Fredoka,system-ui,sans-serif;color:#0C57C8">${CH[a].name}</div>`+lit(q,x+14,435,{fs:30,tx:60}));
      add(`<div style="position:absolute;right:${1600-x-480}px;top:545px;z-index:4;font:700 24px Fredoka,system-ui,sans-serif;color:#29965C">${CH[b].name}</div>`+bbLitR(r,575,{fs:30,right:x+482,cls:S.lit===r?'on':''}));});
  }else if(n===4){
    const c=cast[0];
    add(bbFig(face(c,'happy'),1300,860,480));
    [['noisy',3,'vq_noisy'],['quiet',1,'vq_quiet']].forEach(([v,m,q],i)=>{const x=40+i*630;
      add(`<div style="position:absolute;left:${x}px;top:150px;width:600px;height:500px;background:#fff;border:6px solid #1A1A1A;border-radius:30px;z-index:2"></div>`);
      add(`<div style="position:absolute;left:${x+40}px;top:170px;width:520px;height:250px;z-index:3">${vpic(v,m)}</div>`);
      add(`<div style="position:absolute;left:${x+20}px;top:440px;z-index:4;font:700 24px Fredoka,system-ui,sans-serif;color:#914FA8">${CH[c].name}</div>`+lit(q,x+14,470,{fs:34,tx:60}));});
    add(bbSayStrip(ANSWERS));
  }else if(n===5){
    const s=S.kn>1?'p':'s';
    add(bbFig(face(cast[0],S.kst?'happy':'surprised'),40,800,520));
    add(bbStars(S.stars,6,1050,150));
    add(`<div class="track" style="left:560px;top:600px;width:1000px;height:110px"><div class="fin"></div></div>`);
    const g=goState(S.kgo?'k'+S.kgo:0);
    garage(add,520,240,460,380,S.kst>0,carHtml(S.ka,S.kcol,S.kn>1?560:600,S.kn>1?380:330,S.kn>1?380:270,{n:S.kn,go:g,dx:S.kn>1?560:680,loud:!!g,z:3,nocue:S.kst===0}));
    if(S.kclue&&S.kst===0)add(`<div style="position:absolute;left:540px;top:290px;width:420px;z-index:8;text-align:center;font:700 ${S.ka==='quiet'?40:56}px/1.1 Fredoka,system-ui,sans-serif;color:${S.ka==='quiet'?'#5FA8E6':'#EF8A68'};background:#fff;border:6px solid #1A1A1A;border-radius:28px;padding:18px 10px;transform:rotate(-4deg)">🔊 ${SNDT[S.ka]}</div>`);
    if(isAns(S.hl))add(bbBub(S.hl,220,170,{fs:40,tx:80,t:LINES[S.hl].t}));
    else if(S.kst===0)add(S.kmode==='ans'?bbBub(`q_${s}_${S.kq}`,220,170,{fs:40,tx:80}):bbBub('n_ask',220,170,{fs:40,tx:80}));
    if(S.kst===0)add(bbSent(S.kmode==='ans'?ANS_FR(S.kn):ASK_FR(S.kn)));
    else add(bbSent(factT(S.ka,S.kn)));
  }else if(n===6){
    add(bbFig(face(cast[0],'happy'),1320,860,460));
    S.sits.forEach((k,i)=>{const x=40+i*640,on=S.sit===i,pk=S.pickd[k];
      add(`<div class="bbspot${on?' sel':''}" style="left:${x}px;top:150px;width:610px;height:330px" data-act="sit:${i}"></div>`);
      add(`<div class="bbo" style="left:${x+20}px;top:165px;width:230px;height:230px;z-index:4;pointer-events:none">${U8.svg(k)}</div>`);
      add(`<div class="chip" style="left:${x+20}px;top:415px;font-size:32px;padding:4px 18px;opacity:1;z-index:4">${T(LINES['sit_'+k].t)}</div>`);
      if(pk)add(`<div style="position:absolute;left:${x+280}px;top:190px;width:300px;height:200px;z-index:4">${VSVG[pk]}</div>`);
      else add(`<div style="position:absolute;left:${x+380}px;top:170px;font:700 160px Fredoka,system-ui,sans-serif;color:#EF8A68;z-index:3;pointer-events:none">?</div>`);});
    ADJ.forEach((a,i)=>add(vcard(a,40+i*315,505,290,190,{act:'pk:'+a,t:`${a} ${VEH[a]}`,fs:30})));
    add(bbSayStrip(['The quiet boat!','Is that a fast plane?','Yes, it is.']));
  }
}
function sayL(c,k){set({lit:k});sayLine(c,k,{nb:1});}
function seqL(c,ks){set({hl:ks[0]});seqLines(c,ks);}
function bbQ(){return null;}
function afterRender(n){bbAfter(n);playFx();}

/* ---------- teacher panel ---------- */
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===2&&t==='c'){set({hl:k});word('w_'+k);}
  if(n===5&&t==='gd')fire({t:'shake',sel:'#gd'}); // tapping alone never opens it
  if(n===6&&t==='sit')set({sit:+k});
  if(n===6&&t==='pk'){const p=Object.assign({},S.pickd);p[S.sits[S.sit]]=k;set({pickd:p});}
  if(n===7&&t==='v')set({hl:k});
}
function onDone(m){}
function newGarage(mode){const a=pick(ADJ),q=Math.random()<.5?a:OPP[a];set({ka:a,kq:q,kn:Math.random()<.4?3:1,kcol:pick(COLS),kst:0,kgo:0,kclue:0,kmode:mode||(S.kmode==='ans'?'ask':'ans')});}
function stepsFor0(n,c,N){
  if(n===5){const s=S.kn>1?'p':'s',yes=S.ka===S.kq;return[
    {l:S.kst?`Out: ${factT(S.ka,S.kn)} ✓`:`Hidden: ${S.kn>1?'many':'one'} ${S.ka} ${S.kn>1?'cars':'car'}. ${S.kmode==='ans'?'The child answers.':'The child asks.'}`,note:S.kst?'Star given. Next car!':'Tapping the door only shakes it.'},
    {l:`Show the sound clue: "${SNDT[S.ka]}" (make the sound too)`,hot:1,f:()=>{set({kclue:1});fx(SND[S.ka]);}},
    ...(S.kmode==='ans'?[{l:`${N}: "${qT(S.kq,S.kn)}"`,q:1,f:()=>sayL(c,`q_${s}_${S.kq}`),m:`Answer: ${ansT(yes,S.kn)}`}]:[{l:'"Ask me!"',q:1,f:()=>word('n_ask'),m:'Any "Is that…?" / "Are those…?" question counts'}]),
    {l:S.kmode==='ans'?'They answered ✓ open the door + star':'They asked ✓ open the door + star',f:()=>{if(S.kst)return;set({kst:1,kgo:(S.kgo||0)+1,stars:Math.min(6,S.stars+1)});fire({t:'celebrate'});fx(SND[S.ka]);
      if(S.kmode==='ask')setTimeout(()=>seqL(c,['yes_'+s,`f_${s}_${S.ka}`]),900);else setTimeout(()=>word(`m_f_${s}_${S.ka}`),900);}},
    {l:'Not yet: model, they try again',f:()=>word(S.kmode==='ans'?(yes?'m_yes_'+s:'m_no_'+s):`nq_${s}_${S.ka}`)},
    {l:'Next car (the child answers / asks in turn)',hot:1,f:()=>newGarage()},
    {l:'New game',f:()=>{set({stars:0});newGarage('ans');}}];}
  return[];
}

/* ---------- Basic style header + teacher notes (2026-12-18, Marc) ---------- */
const BB_TYPE={"1": ["look", "Look! What can you see?"], "2": ["listen", "Fast, slow, noisy, quiet. Say it and do it!"], "3": ["listen", "Listen to Alex and Leo. Then you answer."], "4": ["talk", "Zoe asks. You answer. Then you ask!"], "5": ["play", "Guess the car! Answer to open the garage."], "6": ["choose", "Which one do you choose?"], "7": ["review", "Look what you can do! Ask and answer."]};
SLIDES.forEach(sl=>{const t=BB_TYPE[sl.n];if(t){sl.type=t[0];sl.line=t[1];}});
function toolbox(n){return bbToolbox(n,stepsAll(n));}
