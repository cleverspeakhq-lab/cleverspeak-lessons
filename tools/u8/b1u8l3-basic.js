// SEARCH: An interactive online English lesson for young children in the basic book style: polite requests, Please be quiet. OK. I'm sorry. Thanks., noisy and quiet, a two-page comic story, choose-what-you-say practice, a Make it quiet game, a library talk, a review and a goodbye slide, with a student screen and a floating teacher panel.
// BASIC STYLE TRIAL (2026-12-18, Marc): every student slide is a clean book page with a type label, one English
// instruction, one big picture, speech bubbles and the words the child needs. The teacher panel (pen, text box,
// translate, notes) stays the same. Lines show as fixed bubbles on the slide; the panel lights them up and plays audio.
const LESSON={id:'b1u8l3-basic',title:"Please Be Quiet",num:3};
const PH=[['please','Please be quiet.','g_quiet'],['ok','OK.','g_ok'],['sorry',"I'm sorry.",'g_sorry'],['thanks','Thanks.','g_thanks']];
const PHT={},PHI={};PH.forEach(([k,t,i])=>{PHT[k]=t;PHI[k]=i;});
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  please:{t:'Please be quiet.',r:1},please_a:{t:'Alex, please be quiet.',r:1},ok:{t:'OK.',r:1},sorry:{t:"I'm sorry.",r:1},
  oksorry:{t:"OK. I'm sorry.",r:1},oops:{t:"Oops! I'm sorry."},thanks:{t:'Thanks!',r:1},
  lookdrum:{t:'Look! A drum!'},fun:{t:'This is fun!'},readtoo:{t:'Can I read too?',q:1},sure:{t:'Sure!'},
  why:{t:'Why?',q:1},butfun:{t:"But it's fun!"},ohok:{t:'Oh! OK.'},boom:{t:'Boom, boom!'},beep:{t:'Beep, beep!'},
  // narrator (American English)
  s1:{t:'Leo is reading a book. Alex has a drum.',who:'narr'},s2:{t:"Alex plays the drum. Boom, boom! It's noisy.",who:'narr'},
  s3:{t:'Leo smiles. He asks Alex kindly.',who:'narr'},s4:{t:"Now it's quiet. Leo says thanks.",who:'narr'},
  n_see:{t:'What can you see?',q:1,who:'narr'},n_nq:{t:'Is it noisy or quiet?',q:1,who:'narr'},n_whatsay:{t:'What do you say?',q:1,who:'narr'},
  n_leo:{t:'What can Leo say?',q:1,who:'narr'},n_baby:{t:'The baby is sleeping.',who:'narr'},n_now:{t:"Now it's quiet!",who:'narr'},
  n_reading:{t:'Leo is reading.',who:'narr'},t_please:{t:'Please be quiet.',who:'narr'},t_thanks:{t:'Thanks!',who:'narr'},
  p_noisy:{t:'noisy',who:'narr'},p_quiet:{t:'quiet',who:'narr'},r_ok:{t:"Beep! OK. I'm sorry.",who:'narr'},
};
PH.forEach(([k,t])=>{LINES['p_'+k]={t,who:'narr'};});
LINES.p_oksorry={t:"OK. I'm sorry.",who:'narr'};
const LINE_ORDER=['hello','please','please_a','ok','sorry','oksorry','thanks','oops','lookdrum','fun','readtoo','sure','why','butfun','ohok','great','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=-1;
const CAST={0:['isla','alex','leo','zoe'],1:['alex'],2:['zoe'],3:['alex','leo'],4:['leo','alex'],5:['zoe'],6:['zoe'],7:['leo'],8:['alex'],9:['isla'],10:['isla','alex','leo','zoe']};
// The story: two pages, two pictures each. Bubble keys light up as the lines play.
const PANELS=[
  {n:'s1',fx:null,lines:[['alex','lookdrum']]},
  {n:'s2',fx:'drum',lines:[['alex','fun']]},
  {n:'s3',fx:null,lines:[['leo','please_a'],['alex','oksorry']]},
  {n:'s4',fx:null,lines:[['leo','thanks'],['alex','readtoo'],['leo','sure']]},
];
// Game: noisy friends. Who makes the noise, with what, and its sound.
const MAKERS={alex:{toy:'drum',fx:'drum',who:'alex'},zoe:{toy:'car',fx:'horn',who:'zoe'},isla:{toy:null,fx:'la',who:'isla'},robot:{toy:'robot',fx:'beep',who:null}};
const GPOS={alex:[60,200],zoe:[1120,200],isla:[60,470],robot:[1120,470]};
const STATE0=()=>({hl:null,hide:0,said:[],pick:null,ok:0,gs:{alex:0,zoe:0,isla:0,robot:0},gcur:null,stars:0,tk:'boom',fx:null,cap:null});

/* ---------- basic book-page look (student screen only) ---------- */
(function(){const css=`
.stage.bb .top,.stage.bb .floor{display:none!important}
.stage.bb .turnb{left:auto;right:30px;bottom:auto;top:128px;transform:none}
.bbh{position:absolute;left:0;right:0;top:0;height:118px;background:#fff;border-bottom:6px solid #FF8C1A;display:flex;align-items:center;gap:28px;padding:0 44px;z-index:8;box-sizing:border-box}
.bbt{display:flex;align-items:center;gap:12px;color:#fff;font:700 30px Fredoka,system-ui,sans-serif;letter-spacing:1px;padding:12px 26px 12px 18px;border-radius:99px;white-space:nowrap}
.bbt svg{width:44px;height:44px}
.bbi{font:700 52px/1.05 Fredoka,system-ui,sans-serif;color:#16223F;flex:1}
.bbp{font:600 22px Nunito,system-ui,sans-serif;color:#8a93a8;text-align:right;white-space:nowrap}.bbp b{display:block;font:700 40px Fredoka,system-ui,sans-serif;color:#16223F}
.bbt.look{background:#2E86DE}.bbt.listen{background:#8E44AD}.bbt.story{background:#E0559A}.bbt.choose{background:#1FA67A}.bbt.play{background:#F39C12}.bbt.talk{background:#EF6A4C}.bbt.review{background:#2C4A85}
.bbf{position:absolute;z-index:3;pointer-events:none}.bbf img{height:100%;display:block}
.bbo{position:absolute;z-index:3}.bbo svg{width:100%;height:100%;display:block}
.bbb{position:absolute;z-index:6;background:#fff;border:5px solid #1A1A1A;border-radius:36px;padding:14px 30px;font:700 44px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap;box-shadow:0 6px 0 rgba(0,0,0,.12);transition:transform .2s,box-shadow .2s}
.bbb:after{content:"";position:absolute;width:34px;height:34px;background:#fff;border:5px solid #1A1A1A;border-top:0;border-left:0;bottom:-21px;left:var(--tx,50px);transform:rotate(45deg)}
.bbb.r:after{left:auto;right:var(--tx,50px)}
.bbb.on{border-color:#EF8A68;box-shadow:0 0 0 8px #EF8A68;transform:scale(1.06)}.bbb.on:after{border-color:#EF8A68}
.bbb.new{animation:bbpop .3s ease-out}@keyframes bbpop{from{transform:scale(.6);opacity:0}}
.bbs{position:absolute;left:50%;transform:translateX(-50%);bottom:34px;z-index:7;background:#fff;border:6px solid #16223F;border-radius:40px;padding:14px 50px;font:700 64px Fredoka,system-ui,sans-serif;color:#16223F;white-space:nowrap;box-shadow:0 10px 0 rgba(22,34,63,.15)}
.bbc{position:absolute;z-index:5;background:#fff;border:6px solid #1A1A1A;border-radius:34px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:18px;box-sizing:border-box;box-shadow:0 10px 0 rgba(0,0,0,.12);cursor:pointer;transition:transform .2s}
.bbc .pic{flex:1;width:100%;display:flex;align-items:center;justify-content:center;min-height:0}.bbc .pic svg{max-width:100%;max-height:100%;height:100%}
.bbc .lab{font:700 46px Fredoka,system-ui,sans-serif;color:#16223F;margin-top:10px;white-space:nowrap}.bbc .lab.hid{visibility:hidden}
.bbc .num{position:absolute;left:-18px;top:-18px;width:58px;height:58px;border-radius:50%;background:#FF8C1A;color:#fff;font:700 34px Fredoka,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;border:5px solid #1A1A1A}
.bbc.on{border-color:#EF8A68;box-shadow:0 0 0 8px #EF8A68;transform:scale(1.04)}
.bbc.ok{border-color:#29965C;box-shadow:0 0 0 8px #29965C}
.bbc .tick,.bbk{position:absolute;z-index:7;width:76px;height:76px;border-radius:50%;background:#29965C;color:#fff;font:700 50px Fredoka,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;border:5px solid #1A1A1A}
.bbc .tick{right:-20px;top:-20px}
.bbn{position:absolute;top:150px;width:740px;height:620px;border:6px solid #1A1A1A;border-radius:30px;overflow:hidden;background:#EAF3FB;z-index:2}
.bbn .room{position:absolute;inset:0}
.bbn .cap{position:absolute;left:0;right:0;bottom:0;background:#fff;border-top:5px solid #1A1A1A;font:700 34px Nunito,system-ui,sans-serif;color:#16223F;padding:14px 22px;z-index:8;text-align:center}
.bbn .cap.on{background:#FFE9DF}
.bbn .pn{position:absolute;left:16px;top:16px;z-index:9;width:62px;height:62px;border-radius:50%;background:#E0559A;color:#fff;font:700 38px Fredoka,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;border:5px solid #1A1A1A}
.bbn .bbb{font-size:34px;padding:10px 22px}
.bbspot{position:absolute;z-index:2;background:rgba(255,255,255,.85);border:5px solid #1A1A1A;border-radius:36px}
.bbspot.noisy{background:rgba(255,236,224,.95)}.bbspot.sel{border-color:#EF8A68;box-shadow:0 0 0 8px #EF8A68}
.bbspot[data-act]{cursor:pointer}
.bbstars{position:absolute;z-index:7;display:flex;gap:8px}.bbstars i{width:70px;height:70px;display:block;opacity:.25;filter:grayscale(1)}.bbstars i.on{opacity:1;filter:none}.bbstars svg{width:100%;height:100%}
.bbsay{position:absolute;left:0;right:0;bottom:0;height:150px;background:#fff;border-top:6px solid #FF8C1A;z-index:8;display:flex;align-items:center;gap:22px;padding:0 44px;font:700 34px Nunito,system-ui,sans-serif;color:#8a93a8}
.bbsay span{border:5px solid #16223F;border-radius:26px;padding:10px 26px;font:700 42px Fredoka,system-ui,sans-serif;color:#16223F}
.bbz{position:absolute;z-index:4;font:700 70px Fredoka,system-ui,sans-serif;color:#2C4A85;pointer-events:none}
.bbnote{position:absolute;z-index:4;font:700 90px Fredoka,system-ui,sans-serif;color:#EF8A68;pointer-events:none}
.shake{animation:shake .5s}
.bbcap{position:absolute;left:50%;transform:translateX(-50%);top:132px;white-space:nowrap;z-index:20;max-width:760px;display:flex;align-items:center;gap:16px;background:#fff;border:6px solid #1E9BA8;border-radius:34px;padding:12px 30px 12px 12px;font:700 48px/1.15 Fredoka,system-ui,sans-serif;color:#16223F;box-shadow:0 10px 0 rgba(0,0,0,.15);}
.bbcap i{flex:none;width:70px;height:70px;border-radius:50%;background:#1E9BA8;color:#fff;display:grid;place-items:center;font:800 46px Fredoka,system-ui,sans-serif;font-style:normal}
.bbcap.praise{border-color:#29965C}.bbcap.praise i{background:#29965C;font-size:40px}
`;try{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}catch(e){}})();
const BB_ICON={
 look:'<svg viewBox="0 0 48 48"><path d="M4 24q20-22 40 0-20 22-40 0z" fill="none" stroke="#fff" stroke-width="4"/><circle cx="24" cy="24" r="7" fill="#fff"/></svg>',
 listen:'<svg viewBox="0 0 48 48"><path d="M14 20a10 10 0 1 1 20 0c0 7-8 9-8 16a6 6 0 0 1-11 2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M20 21a4 4 0 0 1 8 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
 story:'<svg viewBox="0 0 48 48"><path d="M24 12q-9-5-19-3v28q10-2 19 3 9-5 19-3V9q-10-2-19 3zM24 12v28" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>',
 choose:'<svg viewBox="0 0 48 48"><path d="M18 6v22l-5-4q-4-3-6 1l10 14q3 4 8 4h8q7 0 8-7l2-12q0-4-4-4h-12V6q0-4-4-4t-5 4z" fill="#fff"/></svg>',
 play:'<svg viewBox="0 0 48 48"><path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="#fff"/></svg>',
 talk:'<svg viewBox="0 0 48 48"><path d="M4 8h26v16H14l-7 6v-6H4z" fill="#fff"/><path d="M34 18h10v16h-3v6l-7-6H20v-6h14z" fill="#fff" opacity=".8"/></svg>',
 review:'<svg viewBox="0 0 48 48"><path d="M8 25l10 10L40 12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
const BB_NAME={look:'LOOK',listen:'LISTEN',story:'STORY',choose:'CHOOSE',play:'GAME',talk:'TALK',review:'REVIEW'};
const BB_WAVES='<svg viewBox="0 0 110 130"><path d="M20 40q20 25 0 50" fill="none" stroke="#EF8A68" stroke-width="11" stroke-linecap="round"/><path d="M48 22q34 43 0 86" fill="none" stroke="#EF8A68" stroke-width="11" stroke-linecap="round"/><path d="M76 6q48 59 0 118" fill="none" stroke="#EF8A68" stroke-width="11" stroke-linecap="round"/></svg>';
const LEO_BOOK=A+'leo_book.png';
const face=(c,e)=>EXPR_DIR+c+'_'+e+'.png';
function bbHead(sl){return `<div class="bbh"><div class="bbt ${sl.type}">${BB_ICON[sl.type]}${BB_NAME[sl.type]}</div><div class="bbi">${T(sl.line)}</div><div class="bbp"><b>${S.slide+1}</b>of ${SLIDES.length}</div></div>`;}
const bbFig=(src,x,bot,h)=>`<div class="bbf" style="left:${x}px;top:${bot-h}px;height:${h}px"><img src="${src}" alt=""></div>`;
const bbObj=(k,x,y,w,h,o)=>`<div class="bbo${o&&o.cls?' '+o.cls:''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o&&o.act?` data-act="${o.act}"`:''}${o&&o.id?` id="${o.id}"`:''}>${U8.svg(k)}</div>`;
const bbWaves=(x,y,s)=>`<div class="waves on" style="left:${x}px;top:${y}px;width:${s*.85}px;height:${s}px">${BB_WAVES}</div>`;
// A speech bubble. key = the line it shows; it lights up while that line plays.
const bbBub=(k,x,y,o)=>{o=o||{};const t=o.t||LINES[k].t;return `<div class="bbb${o.r?' r':''}${S.hl===k?' on':''}${o.cls?' '+o.cls:''}" style="left:${x}px;top:${y}px${o.fs?';font-size:'+o.fs+'px':''}${o.tx?';--tx:'+o.tx+'px':''}">${T(t)}</div>`;};
const bbCard=(k,x,y,w,h,o)=>{o=o||{};return `<div class="bbc${o.on?' on':''}${o.ok?' ok':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${o.act?` data-act="${o.act}"`:''}${o.id?` id="${o.id}"`:''}>${o.num?`<div class="num">${o.num}</div>`:''}${o.ok?'<div class="tick">✓</div>':''}<div class="pic">${U8.svg(PHI[k]||k)}</div><div class="lab${o.hid?' hid':''}"${o.fs?` style="font-size:${o.fs}px"`:''}>${T(o.t||PHT[k]||k)}</div></div>`;};
const bbSent=t=>`<div class="bbs">${T(t)}</div>`;
const bbBg=f=>{let s='';f(x=>s+=x);return s;};
const bbStars=(n,of,x,y)=>`<div class="bbstars" style="left:${x}px;top:${y}px">${Array.from({length:of},(_,i)=>`<i class="${i<n?'on':''}">${STAR}</i>`).join('')}</div>`;

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:0,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read the speech bubbles. To use computer voices, open More controls.']},
 {n:1,type:'look',line:'Look. Is it noisy or quiet?',title:'Noisy or quiet?',stage:'Warm-up · 2 min',min:2,slots:0,floor:false,
  say:'Play the drum. "Is it noisy or quiet?" Then: "Leo is reading. What can Leo say?"',does:'Says noisy or quiet, guesses.',goal:'Notices that someone needs quiet.',
  br:[['Says "Noisy!"','"Yes! It\'s noisy!" Cover your ears.'],['Says "Leo sad."','"Hmm, Leo is reading. What can he say?"'],['No answer','Play the drum, cover your ears, point to Leo.']],
  tips:['Keep it light. Nobody is in trouble.']},
 {n:2,type:'listen',line:'Listen and say. Do the action.',title:'Kind words',stage:'New words · 4 min',min:4,slots:0,floor:false,
  say:'Say each card with its action (please be quiet: finger on lips, OK: thumbs up, I\'m sorry: hand on heart, thanks: hand out). The child copies. Then hide the words.',does:'Copies each phrase with the action.',goal:'Says Please be quiet. / OK. / I\'m sorry. / Thanks.',
  br:[['Says it with the action','"Yes!" Next card.'],['Says "Quiet!"','"Please be quiet." Add "please".'],['No answer','Do the action together, then say it.']],
  tips:['A soft, smiling voice for "Please be quiet." Not a shout.']},
 {n:3,type:'story',line:'Listen to the story.',title:'Story, page 1',stage:'Story · 2 min',min:2,slots:0,floor:false,
  say:'Read picture 1, then picture 2. Pause: "Is it noisy or quiet? What can Leo say?"',does:'Listens and guesses.',goal:'Hears that the drum is noisy.',
  br:[['Says "Please be quiet."','"Yes! Let\'s see." Next page.'],['Says "Stop!"','"Hmm. A kind way?"'],['No answer','Point to Leo\'s face. Read it again.']],
  tips:['Read the bubbles in two voices. Point to each one as you read.']},
 {n:4,type:'story',line:'Listen to the story.',title:'Story, page 2',stage:'Story · 2 min',min:2,slots:0,floor:false,
  say:'Read picture 3, then picture 4. Ask: "What does Leo say? What does Alex say?"',does:'Listens, says the lines.',goal:'Hears a kind request, a sorry and a thanks.',
  br:[['Says the line','"Yes! Leo says that!"'],['Says "Sorry."','"Yes! Alex says I\'m sorry."'],['No answer','Read the bubble again, they copy.']],
  tips:['Leo smiles when he asks. Kind voice, kind face.']},
 {n:5,type:'choose',line:'The baby is sleeping. What do you say?',title:'The baby is sleeping',stage:'Practice · 2 min',min:2,slots:0,floor:false,
  say:'Play the noise. "The baby is sleeping. What do you say?" The child says (or points to) "Please be quiet." Zoe says sorry. The child says thanks.',does:'Asks kindly, then says thanks.',goal:'Chooses the right phrase.',
  br:[['Says "Please be quiet."','Zoe says sorry. "And now?" (Thanks!)'],['Points to Thanks','"Hmm. The baby is sleeping. Zoe is noisy."'],['Says "Thank you."','Great! Accept it.']],
  tips:['Pointing is fine, then ask them to say it.']},
 {n:6,type:'choose',line:'Zoe asks you. What do you say?',title:'Your robot is noisy',stage:'Practice · 2 min',min:2,slots:0,floor:false,
  say:'Play the robot. Zoe: "Please be quiet." The child answers "OK. I\'m sorry." Zoe says thanks.',does:'Says "OK. I\'m sorry."',goal:'Answers a kind request.',
  br:[['Says "OK. I\'m sorry."','Zoe: "Thanks!" Celebrate.'],['Says "Sorry."','Accept it, model "OK. I\'m sorry."'],['No answer','Point to the card, say it together.']],
  tips:['"Oops! Sorry!" is great too.']},
 {n:7,type:'play',line:'Make it quiet! Say "Please be quiet."',title:'Make it quiet!',stage:'Game · 5 min',min:5,slots:0,floor:false,
  say:'Leo is reading. The child chooses a noisy friend and says "Please be quiet." Then it goes quiet and they get a star.',does:'Asks each friend kindly.',goal:'Makes polite requests that change the scene.',
  rules:'A kind request makes the noise stop. Tapping only makes more noise.',
  br:[['Asks kindly','✓ The noise stops. Star.'],['Says only "Quiet!"','Model "Please be quiet.", they try again.'],['Taps, says nothing','More noise! "What do you say?"']],
  tips:['Whisper more as the room gets quieter.']},
 {n:8,type:'talk',line:'Leo is reading. Alex is noisy. Help Leo!',title:'Help Leo!',stage:'Talk · 3 min',min:3,slots:0,floor:false,
  say:'You are Alex. The child asks kindly. Answer in different ways: "OK. I\'m sorry." / "Why?" / "But it\'s fun!" The child keeps it kind.',does:'Solves it with kind words.',goal:'Requests, responds and thanks in a short talk.',
  br:[['Asks kindly','Answer "Why?" or "OK. I\'m sorry."'],['Explains ("Leo is reading.")','Great! "Oh! OK."'],['Asks again after "But it\'s fun!"','"Oh, OK. I\'m sorry." It worked!']],
  tips:['"Why?" is a bonus. Accept any simple reason.']},
 {n:9,type:'review',line:'Look what you can do! Point and say.',title:'Review',stage:'Review · 1 min',min:1,slots:0,floor:false,
  say:'Point to a card. The child says it on their own. Tick each one.',does:'Says each phrase on their own.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','Do the action, then celebrate.']],
  tips:['Kind words help everyone.']},
 {n:10,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says "Please be quiet." kindly','Answers "OK. I\'m sorry."','Says "Thanks." after a request','Uses noisy / quiet','Solves a quiet problem in a talk'];
const WORD_LIST=['Please be quiet.','OK.',"I'm sorry.",'Thanks.','noisy','quiet'];
const GUIDE=[['"Quiet!"','"Please be quiet." Smile, add "please".'],['"Shh!"','"Yes! Please be quiet." Model the phrase.'],['"Sorry."','"Yes! I\'m sorry." Accept it.'],['"Thank you."','Great! Same meaning.'],['Sounds bossy','"Let\'s say it in a kind voice."'],['Silence','Do the action. Offer two cards.']];
const RECAP=[{k:'g_quiet',t:'Please be quiet.'},{k:'g_ok',t:'OK.'},{k:'g_sorry',t:"I'm sorry."},{k:'g_thanks',t:'Thanks.'}];
const RECAP_STEPS=(c,N)=>[];

/* ---------- student screen ---------- */
function recapStage(add,makeFig,cast,nm){
  add(bbBg(b=>storeBg(b,{noShelves:1,plain:1})));add(bbHead(SLIDES[S.slide]));
  add(bbFig(face('isla','excited'),60,870,560));
  PH.forEach(([k],i)=>add(bbCard(k,500+(i%2)*560,170+Math.floor(i/2)*370,i%2?480:520,330,{on:S.hl===k,ok:S.badges.includes(i),act:'rp:'+i})));
}
function panel(x,num,inner,capKey){return `<div class="bbn" style="left:${x}px"><div class="pn">${num}</div>${bbBg(readBg)}${inner}<div class="cap${S.hl===capKey?' on':''}">${T(LINES[capKey].t)}</div></div>`;}
function renderSlide(n,add,makeFig,cast,nm){
  const sl=SLIDES[S.slide];
  if(n===1){
    add(bbBg(readBg));add(bbHead(sl));
    add(bbFig(LEO_BOOK,330,760,470)+bbFig(face('alex','excited'),830,760,470)+bbObj('drum',1080,470,220,230,{act:'drum',id:'drum'}));
    if(S.hl==='drum')add(bbWaves(1310,360,170)+bbWaves(1000,330,110)+bbBub('boom',1070,190,{tx:120}));
    add(bbCard('snd_quiet',40,620,300,250,{t:'quiet',act:'w:quiet',on:S.pick==='quiet'})+bbCard('snd_noisy',1260,620,300,250,{t:'noisy',act:'w:noisy',on:S.pick==='noisy'}));
  }else if(n===2){
    add(bbBg(b=>storeBg(b,{noShelves:1,plain:1})));add(bbHead(sl));
    PH.forEach(([k],i)=>add(bbCard(k,i%2?660:60,i<2?170:540,i%2?330:560,330,{num:i+1,on:S.hl===k,ok:S.said.includes(k),hid:S.hide&&!S.said.includes(k),act:'ph:'+k})));
    add(bbFig(face('zoe','happy'),1120,880,640));
    if(S.hl&&PHT[S.hl])add(bbBub(S.hl,1020,220,{fs:40,tx:170,t:PHT[S.hl],cls:'on'}));
  }else if(n===3){
    add(`<div style="position:absolute;inset:0;background:#FFF3F8"></div>`);add(bbHead(sl));
    add(panel(40,1,bbFig(LEO_BOOK,70,530,330)+bbFig(face('alex','excited'),400,530,330)+bbObj('drum',560,380,130,140)+bbBub('lookdrum',330,90,{fs:36,tx:110}),'s1'));
    add(panel(820,2,bbFig(face('leo','tired'),70,530,330)+bbFig(face('alex','excited'),400,530,330)+bbObj('drum',560,380,130,140)+bbWaves(640,300,110)+bbWaves(20,110,80)+bbBub('fun',330,90,{fs:36,tx:110}),'s2'));
  }else if(n===4){
    add(`<div style="position:absolute;inset:0;background:#FFF3F8"></div>`);add(bbHead(sl));
    add(panel(40,3,bbFig(face('leo','happy'),80,530,330)+bbFig(face('alex','ok'),400,530,330)+bbObj('drum',560,410,110,120)+bbBub('please_a',95,30,{fs:32,tx:90})+bbBub('oksorry',380,150,{fs:32,r:1,tx:150}),'s3'));
    add(panel(820,4,bbFig(LEO_BOOK,70,530,330)+bbFig(face('alex','happy'),380,530,330)+bbObj('book',560,330,100,100)+bbBub('thanks',40,60,{fs:36,tx:80})+bbBub('sure',230,60,{fs:30,tx:40})+bbBub('readtoo',330,150,{fs:32,r:1,tx:140}),'s4'));
  }else if(n===5||n===6){
    add(bbBg(b=>storeBg(b,{noShelves:1,plain:1})));add(bbHead(sl));
    add(`<div class="bbspot" style="left:120px;top:160px;width:1360px;height:420px"></div>`);
    const noisy=!S.ok;
    if(n===5){
      add(bbObj('baby',230,200,330,330)+`<div class="bbz" style="left:470px;top:190px">z z z</div>`);
      add(bbFig(face('zoe',S.ok?'ok':'excited'),820,575,400)+bbObj('car',1100,400,280,190,{cls:noisy?'rumble':''}));
      if(noisy&&S.hl==='beep')add(bbWaves(1360,300,140));
      if(noisy)add(bbBub('beep',1040,190,{fs:40,tx:110}));else add(bbBub('oksorry',940,190,{fs:40,tx:110,cls:'new'}));
      [['please',60,560],['thanks',660,400],['ok',1100,440]].forEach(([k,x,w],i)=>add(bbCard(k,x,620,w,250,{num:i+1,fs:42,on:S.pick===k,ok:S.ok&&k==='please',act:'pk:'+k})));
    }else{
      add(bbObj('robot',280,200,300,360,{cls:noisy?'rumble':''}));if(noisy&&S.hl==='beep')add(bbWaves(560,220,140));
      add(bbFig(face('zoe',S.ok?'happy':'ok'),980,575,400));
      add(S.ok?bbBub('thanks',700,200,{fs:44,r:1,tx:30,cls:'new'}):bbBub('please',560,200,{fs:44,r:1,tx:30}));
      [['thanks',60,440,'Thanks.'],['oksorry',540,560,"OK. I'm sorry."],['please',1140,420,'Please be quiet.']].forEach(([k,x,w,t],i)=>add(bbCard(k==='oksorry'?'g_sorry':PHI[k],x,620,w,250,{t,num:i+1,fs:k==='please'?36:42,on:S.pick===k,ok:S.ok&&k==='oksorry',act:'pk:'+k})));
    }
  }else if(n===7){
    const left=Object.values(S.gs).filter(v=>v===0).length;
    add(bbBg(readBg));add(bbHead(sl));
    add(bbStars(S.stars,4,620,140));
    add(bbFig(LEO_BOOK,680,700,470).replace('z-index:3','z-index:4'));
    Object.keys(MAKERS).forEach(m=>{const [x,y]=GPOS[m],q=S.gs[m]>0,M=MAKERS[m];
      add(`<div class="bbspot${q?'':' noisy'}${S.gcur===m?' sel':''}" id="g_${m}" style="left:${x}px;top:${y}px;width:420px;height:230px" data-act="g:${m}"></div>`);
      if(M.who)add(bbFig(face(M.who,q?'happy':'excited'),x+30,y+220,200));
      if(m==='alex')add(bbObj('drum',x+190,y+100,110,110,{cls:q?'':'rumble'}));
      if(m==='zoe')add(bbObj('car',x+170,y+130,160,90,{cls:q?'':'rumble'}));
      if(m==='isla'&&!q)add(`<div class="bbnote" style="left:${x+170}px;top:${y+30}px">♪ ♫</div>`);
      if(m==='robot')add(bbObj('robot',x+50,y+20,150,180,{cls:q?'':'rumble'}));
      if(!q&&(m==='alex'||m==='zoe'||m==='robot'))add(bbWaves(x+(m==='robot'?220:320),y+30,150));
      if(q)add(`<div class="bbk" style="left:${x+340}px;top:${y-22}px">✓</div>`);});
    add(bbSent(left?'Please be quiet.':"Now it's quiet! ★"));
  }else if(n===8){
    add(bbBg(readBg));add(bbHead(sl));
    add(bbFig(LEO_BOOK,330,730,460)+bbFig(face('alex',S.ok?'ok':'excited'),820,730,460)+bbObj('drum',1060,450,200,210,{cls:S.ok?'':'rumble'}));
    if(!S.ok)add(bbWaves(1280,350,160));
    add(bbBub(S.tk,1050,170,{tx:110,cls:S.hl===S.tk?'on':''}));
    add(`<div class="bbsay">You can say:${['Please be quiet.','Leo is reading.','Thanks!'].map(t=>`<span>${T(t)}</span>`).join('')}</div>`);
  }
}
function afterRender(n){const st=document.getElementById('stage');if(st)st.classList.toggle('bb',n>0&&n<LAST);
  const ov=st&&st.querySelector('#ov');if(ov&&S.cap)ov.insertAdjacentHTML('beforeend',`<div class="bbcap ${S.cap.k}"><i>${S.cap.k==='praise'?'★':'?'}</i><span>${T(S.cap.t)}</span></div>`);
  playFx();}

/* ---------- teacher panel ---------- */
let storyTok=0;
async function playPanel(P){const t=++storyTok;const p=PANELS[P];
  set({hl:p.n});say('narr',p.n,{nb:1});if(p.fx)setTimeout(()=>fx(p.fx),1800);await waitDone('narr',p.n);await wait(p.fx?1500:400);
  for(const [c,k] of p.lines){if(t!==storyTok)return;set({hl:k});sayLine(c,k,{nb:1});await waitDone(c,k);await wait(650);}
  if(t===storyTok)set({hl:null});}
// Say a line that is drawn on the slide: light its bubble, play its audio (the engine shows no second bubble).
function lit(c,k){set({hl:k});sayLine(c,k,{nb:1});}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='drum'){set({hl:'drum'});fx('drum');}
  if(n===1&&t==='w'){set({pick:k});word('p_'+k);}
  if(n===2&&t==='ph'){set({hl:k});if(!S.hide||S.said.includes(k))word('p_'+k);}
  if((n===5||n===6)&&t==='pk')set({pick:k});
  if(n===7&&t==='g'){set({gcur:k});if(S.gs[k]===0){fx(MAKERS[k].fx);fire({t:'shake',sel:'#g_'+k});}}
  if(n===9&&t==='rp'){const i=+k;set({hl:PH[i][0]});}
}
function onDone(m){}
function stepsFor0(n,c,N){
  if(n===1)return[
    {l:'Play the drum (or the child taps it)',f:()=>{set({hl:'drum'});fx('drum');}},
    {l:'"Is it noisy or quiet?"',q:1,f:()=>word('n_nq')},
    {l:'They said "Noisy!" ✓',f:()=>{set({pick:'noisy'});fire({t:'celebrate'});}},
    {l:'Not yet: point to the card, say "noisy"',f:()=>word('p_noisy')},
    {l:'"Leo is reading. What can Leo say?"',q:1,f:()=>word('n_leo')}];
  if(n===2)return[
    {l:'You say each card with its action',btns:PH.map(([k,t])=>({t,on:S.hl===k,f:()=>{set({hl:k});word('p_'+k);}}))},
    {l:S.hide?'Show the words again':'Hide the words (say it from the picture)',f:()=>set({hide:S.hide?0:1,said:[]}),on:!!S.hide},
    {l:'They said it ✓ show the words',btns:PH.map(([k,t])=>({t,on:S.said.includes(k),f:()=>set({said:tog(S.said,k),hl:k})}))},
    {l:'Not yet: say it with the action, they try again',btns:PH.map(([k,t])=>({t:'▶ '+t,f:()=>{set({hl:k});word('p_'+k);}}))}];
  if(n===3)return[
    {l:'▶ Read picture 1',f:()=>playPanel(0),m:'The words light up'},
    {l:'▶ Read picture 2',f:()=>playPanel(1),m:'The drum plays'},
    {l:'"Is it noisy or quiet? What can Leo say?"',q:1,f:()=>word('n_leo')},
    {l:'They answered ✓',f:()=>fire({t:'celebrate'})},
    {l:'Not yet: read picture 2 again',f:()=>playPanel(1)}];
  if(n===4)return[
    {l:'▶ Read picture 3',f:()=>playPanel(2),m:'The words light up'},
    {l:'▶ Read picture 4',f:()=>playPanel(3)},
    {l:'Alex: "Oops! I\'m sorry." (another way)',f:()=>sayLine('alex','oops',{nb:1})},
    {l:'"What does Leo say?"',q:1,f:()=>set({hl:'please_a'})},
    {l:'They said "Please be quiet." ✓',f:()=>fire({t:'celebrate'})},
    {l:'Not yet: read Leo\'s bubble, they copy',f:()=>lit('leo','please_a')}];
  if(n===5)return[
    {l:'▶ Play the noise',f:()=>{set({hl:'beep',ok:0});fx('horn');}},
    {l:'"The baby is sleeping. What do you say?"',q:1,f:()=>word('n_whatsay')},
    {l:'They said "Please be quiet." ✓',f:()=>{set({ok:1,pick:'please'});lit('zoe','oksorry');}},
    {l:'Not yet: say "Please be quiet.", they try again',f:()=>word('p_please')},
    {l:'"And now?"',q:1,f:()=>{}},
    {l:'They said "Thanks." ✓',f:()=>fire({t:'celebrate'})},
    {l:'Not yet: say "Thanks.", they try again',f:()=>word('p_thanks')}];
  if(n===6)return[
    {l:'▶ Play the robot',f:()=>{set({hl:'beep',ok:0});fx('beep');}},
    {l:'Zoe: "Please be quiet."',f:()=>lit('zoe','please')},
    {l:'"What do you say?"',q:1,f:()=>word('n_whatsay')},
    {l:'They said "OK. I\'m sorry." ✓',f:()=>{set({ok:1,pick:'oksorry'});lit('zoe','thanks');fire({t:'celebrate'});}},
    {l:'Not yet: say "OK. I\'m sorry.", they try again',f:()=>word('p_oksorry')}];
  if(n===7){const m=S.gcur,setG=(k,v)=>{const g=Object.assign({},S.gs);g[k]=v;return g;};const left=Object.values(S.gs).filter(v=>v===0).length;return[
    {l:'Noisy friend (or the child taps one)',btns:Object.keys(MAKERS).map(k=>({t:(MAKERS[k].who?nm(k):'Robot')+(S.gs[k]?' ✓':''),on:m===k,f:()=>{set({gcur:k});if(S.gs[k]===0)fx(MAKERS[k].fx);}}))},
    {l:left?`Play: ${left} still noisy. The child chooses one and says it.`:'All quiet! Game done.',note:'',loop:1},
    {l:'They said "Please be quiet." ✓ it goes quiet',f:()=>{let k=m&&S.gs[m]===0?m:Object.keys(S.gs).find(x=>S.gs[x]===0);if(!k)return;const g=setG(k,1);set({gs:g,gcur:k,stars:Math.min(4,S.stars+1)});fire({t:'celebrate'});if(!Object.values(g).some(v=>v===0))setTimeout(()=>{fx('ding');word('n_now');},900);}},
    {l:'Not yet: say "Please be quiet.", they try again',f:()=>word('p_please')},
    {l:'Make it noisy again (new game)',f:()=>set({gs:{alex:0,zoe:0,isla:0,robot:0},gcur:null,stars:0})}];}
  if(n===8)return[
    {l:'▶ Make noise',f:()=>{set({ok:0,tk:'boom'});fx('drum');}},
    {l:'"Leo is reading. What do you say?"',q:1,f:()=>word('n_whatsay')},
    {l:'They asked kindly ✓',f:()=>fire({t:'celebrate'})},
    {l:'Not yet: say "Please be quiet.", they try again',f:()=>word('p_please')},
    {l:'You are Alex. Choose an answer',btns:[['why','Why?'],['butfun',"But it's fun!"],['oksorry',"OK. I'm sorry."],['ohok','Oh! OK.']].map(([k,t])=>({t,on:S.tk===k,f:()=>{set({tk:k,hl:k,ok:k==='oksorry'||k==='ohok'?1:0});sayLine('alex',k,{nb:1});}}))},
    {l:'They said "Thanks!" ✓',f:()=>fire({t:'celebrate'})}];
  if(n===9)return[
    {l:'Point to a card: they say it ✓',btns:PH.map(([k,t],i)=>({t,on:S.badges.includes(i),f:()=>set({badges:tog(S.badges,i),hl:k})}))},
    {l:'★ Celebrate',f:()=>{set({badges:[0,1,2,3]});fire({t:'celebrate'});}}];
  return[];
}

/* ---------- Toolbox teacher panel (2026-12-18, Marc: a guide of what you CAN do, not orders) ---------- */
// ask: shows the question on the student screen (tap again to hide) and plays its recording if there is one.
// praise: shows the praise with a little sparkle. stuck: ideas only (no button). Rewards are added by the player.
const ask=(t,k)=>({t,on:!!(S.cap&&S.cap.t===t),f:()=>{if(S.cap&&S.cap.t===t){set({cap:null});return;}set({cap:{t,k:'ask'}});if(k)word(k);}});
let praiseT=null;
const praise=(t,extra)=>({t,f:()=>{clearTimeout(praiseT);set({cap:{t,k:'praise'}});fire({t:'celebrate'});if(extra)extra();praiseT=setTimeout(()=>{if(S.cap&&S.cap.k==='praise'){set({cap:null});drawTeacher();}},4000);}});
const tip=t=>({t});
const playIt=(t,f,on)=>({t,f,on});
function toolbox(n){
  const setG=(k,v)=>{const g=Object.assign({},S.gs);g[k]=v;return g;};
  if(n===0)return[
    {g:'ask',items:[ask('Hello! How are you?'),ask('Are you ready?')]},
    {g:'play',items:[playIt('Everyone waves',()=>ORDER.forEach((x,i)=>setTimeout(()=>wave(x),i*250))),playIt('Isla: "Hello!"',()=>{wave('isla');sayLine('isla','hello');})]}];
  if(n===LAST)return[
    {g:'play',items:[playIt('Everyone waves',()=>ORDER.forEach((x,i)=>setTimeout(()=>wave(x),300+i*250))),playIt('Each friend says "Goodbye!"',()=>byes()),playIt('Isla: "See you next time!"',()=>{wave('isla');sayLine('isla','seeyou');})]},
    {g:'ask',items:[ask('Did you have fun?'),ask('What can you say now?')]}];
  if(n===1)return[
    {g:'ask',items:[ask('Is it noisy or quiet?','n_nq'),ask('What can you see?','n_see'),ask('What can Leo say?','n_leo')]},
    {g:'play',items:[playIt('Drum',()=>{set({hl:'drum'});fx('drum');}),playIt('"noisy"',()=>{set({pick:'noisy'});word('p_noisy');},S.pick==='noisy'),playIt('"quiet"',()=>{set({pick:'quiet'});word('p_quiet');},S.pick==='quiet')]},
    {g:'praise',items:[praise("Yes! It's noisy!"),praise('Great listening!')]},
    {g:'stuck',items:[tip('Cover your ears'),tip('Point to the two cards'),tip('Give a choice: noisy or quiet?')]}];
  if(n===2)return[
    {g:'ask',items:[ask("What's this?"),ask('Can you do the action?')]},
    {g:'play',items:PH.map(([k,t])=>playIt(t,()=>{set({hl:k});word('p_'+k);},S.hl===k)).concat([playIt(S.hide?'Show the words':'Hide the words',()=>set({hide:S.hide?0:1,said:[]}),!!S.hide)])},
    {g:'praise',t:'You can praise (and tick the card)',items:PH.map(([k,t])=>praise('Yes! '+t,()=>set({said:S.said.includes(k)?S.said:S.said.concat([k]),hl:k})))},
    {g:'stuck',items:[tip('Do the action together'),tip('Say it slowly, they copy'),tip('Show the words again')]}];
  if(n===3)return[
    {g:'ask',items:[ask('Is it noisy or quiet?','n_nq'),ask('What can Leo say?','n_leo'),ask('How does Leo feel?')]},
    {g:'play',items:[playIt('Read picture 1',()=>playPanel(0)),playIt('Read picture 2',()=>playPanel(1)),playIt('Drum',()=>fx('drum'))]},
    {g:'praise',items:[praise("Yes! It's noisy!"),praise('Good idea!')]},
    {g:'stuck',items:[tip("Point to Leo's face"),tip('Read the bubble again'),tip('Play the drum and cover your ears')]}];
  if(n===4)return[
    {g:'ask',items:[ask('What does Leo say?'),ask('What does Alex say?'),ask('Is it quiet now?')]},
    {g:'play',items:[playIt('Read picture 3',()=>playPanel(2)),playIt('Read picture 4',()=>playPanel(3)),playIt('Alex: "Oops! I\'m sorry."',()=>sayLine('alex','oops',{nb:1}))]},
    {g:'praise',items:[praise('Yes! Leo says that!'),praise('Kind words!')]},
    {g:'stuck',items:[tip('Point to the bubble and read it'),tip('They copy you, one bubble at a time')]}];
  if(n===5)return[
    {g:'ask',items:[ask('The baby is sleeping. What do you say?','n_whatsay'),ask('And now?')]},
    {g:'play',items:[playIt('Car noise',()=>{set({hl:'beep',ok:0});fx('horn');}),playIt('Zoe: "OK. I\'m sorry."',()=>{set({ok:1});lit('zoe','oksorry');},!!S.ok)]},
    {g:'praise',items:[praise('Yes! Please be quiet.',()=>set({pick:'please'})),praise('Thanks! Great!')]},
    {g:'stuck',items:[tip('Point to card 1'),tip('Say it together, softly'),tip('Pointing is fine, then they say it')]}];
  if(n===6)return[
    {g:'ask',items:[ask('What do you say?','n_whatsay'),ask('Is your robot noisy?')]},
    {g:'play',items:[playIt('Robot noise',()=>{set({hl:'beep',ok:0});fx('beep');}),playIt('Zoe: "Please be quiet."',()=>lit('zoe','please')),playIt('Zoe: "Thanks!"',()=>{set({ok:1});lit('zoe','thanks');},!!S.ok)]},
    {g:'praise',items:[praise("Yes! OK. I'm sorry.",()=>set({pick:'oksorry'})),praise('Kind words!')]},
    {g:'stuck',items:[tip('Point to card 2'),tip('"Oops! Sorry!" is fine too')]}];
  if(n===7){const noisy=Object.keys(MAKERS).filter(k=>S.gs[k]===0),name=k=>MAKERS[k].who?nm(k):'the robot';return[
    {g:'ask',items:[ask('Who is noisy?'),ask('What do you say?','n_whatsay')]},
    {g:'game',t:'Game: when they say it, make that friend quiet',items:(noisy.length?noisy.map(k=>playIt(`✓ Make ${name(k)} quiet`,()=>{const g=setG(k,1);set({gs:g,gcur:k,stars:Math.min(4,S.stars+1)});fire({t:'celebrate'});if(!Object.values(g).some(v=>v===0))setTimeout(()=>{fx('ding');word('n_now');},900);})):[]).concat([playIt('Make it noisy again',()=>set({gs:{alex:0,zoe:0,isla:0,robot:0},gcur:null,stars:0}))])},
    {g:'play',items:Object.keys(MAKERS).filter(k=>S.gs[k]===0).map(k=>playIt(`${MAKERS[k].who?nm(k):'Robot'} noise`,()=>{set({gcur:k});fx(MAKERS[k].fx);},S.gcur===k))},
    {g:'praise',items:[praise('Yes! Please be quiet!'),praise("Shh… now it's quiet!")]},
    {g:'stuck',items:[tip('Say it together'),tip('Tapping makes more noise. Words make it quiet!')]}];}
  if(n===8)return[
    {g:'ask',items:[ask('Leo is reading. What do you say?','n_whatsay'),ask('Why?'),ask('What can you say now?')]},
    {g:'play',t:'You can play Alex',items:[playIt('Drum',()=>{set({ok:0,tk:'boom'});fx('drum');})].concat([['why','Why?'],['butfun',"But it's fun!"],['oksorry',"OK. I'm sorry."],['ohok','Oh! OK.']].map(([k,t])=>playIt('Alex: "'+t+'"',()=>{set({tk:k,hl:k,ok:k==='oksorry'||k==='ohok'?1:0});sayLine('alex',k,{nb:1});},S.tk===k)))},
    {g:'praise',items:[praise('Kind words!'),praise('Good reason!'),praise('Thanks!')]},
    {g:'stuck',items:[tip('Point to "You can say" at the bottom'),tip('Any simple reason is great: "Leo is reading."')]}];
  if(n===9)return[
    {g:'ask',items:[ask("What's this?"),ask('What do you say?')]},
    {g:'praise',t:'You can praise (and tick the card)',items:PH.map(([k,t],i)=>praise('Yes! '+t,()=>set({badges:S.badges.includes(i)?S.badges:S.badges.concat([i]),hl:k})))},
    {g:'stuck',items:[tip('Do the action'),tip('Say the first word, they finish')]}];
  return null;
}
