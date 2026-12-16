// SEARCH: An interactive online English lesson for young children: polite requests, Please be quiet. OK. I'm sorry. Thanks., noisy and quiet, a calm original story in a reading corner, a Sound Level Switch game where a kind spoken request makes each noise stop, a library role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
const LESSON={id:'b1u8l3',title:"Please Be Quiet",num:3};
const PH=[['please','Please be quiet.','g_quiet'],['ok','OK.','g_ok'],['sorry',"I'm sorry.",'g_sorry'],['thanks','Thanks.','g_thanks']];
const REV=[['noisy','noisy','snd_noisy'],['quiet','quiet','snd_quiet']];
const PHT={},PHI={};PH.concat(REV).forEach(([k,t,i])=>{PHT[k]=t;PHI[k]=i;});
const LINES={
  hi:{t:'Hi!'},hello:{t:'Hello!'},bye:{t:'Goodbye!'},seeyou:{t:'See you next time!'},lookwhat:{t:'Look what you can do!',f:'excited'},
  wow:{t:'Wow!',f:'surprised'},cool:{t:'Cool!',f:'excited'},great:{t:'Great!',f:'happy'},metoo:{t:'Me too!',f:'excited'},
  please:{t:'Please be quiet.',r:1,f:'happy'},please_a:{t:'Alex, please be quiet.',r:1,f:'happy'},ok:{t:'OK.',r:1,f:'ok'},sorry:{t:"I'm sorry.",r:1,f:'ok'},
  oksorry:{t:"OK. I'm sorry.",r:1,f:'ok'},oops:{t:"Oops! I'm sorry.",f:'surprised'},thanks:{t:'Thanks!',r:1,f:'happy'},
  lookdrum:{t:'Look! A drum!',f:'excited'},fun:{t:'This is fun!',f:'excited'},readtoo:{t:'Can I read too?',q:1,f:'happy'},sure:{t:'Sure!',f:'happy'},
  why:{t:'Why?',q:1,f:'surprised'},butfun:{t:"But it's fun!",f:'excited'},ohok:{t:'Oh! OK.',f:'ok'},
  // narrator (American English)
  s1:{t:'Leo is reading a book. Alex has a drum.',who:'narr'},s2:{t:"Alex plays the drum. Boom, boom! It's noisy.",who:'narr'},
  s3:{t:'Leo smiles. He asks Alex kindly.',who:'narr'},s4:{t:"Now it's quiet. Leo says thanks.",who:'narr'},
  n_see:{t:'What can you see?',q:1,who:'narr'},n_nq:{t:'Is it noisy or quiet?',q:1,who:'narr'},n_whatsay:{t:'What can you say?',q:1,who:'narr'},
  n_now:{t:"Now it's quiet!",who:'narr'},r_ok:{t:"Beep! OK. I'm sorry.",who:'narr'},
  n_reading:{t:'Leo is reading.',who:'narr'},n_baby:{t:'The baby is sleeping.',who:'narr'},
  t_please:{t:'Please be quiet.',who:'narr'},t_thanks:{t:'Thanks!',who:'narr'},
};
PH.concat(REV).forEach(([k,t])=>{LINES['p_'+k]={t,who:'narr'};});
LINES.p_oksorry={t:"OK. I'm sorry.",who:'narr'};
const LINE_ORDER=['hello','please','please_a','ok','sorry','oksorry','thanks','oops','lookdrum','fun','readtoo','sure','why','butfun','great','lookwhat','bye','seeyou'];
const SHARED_FROM={hi:'b1u1l1',hello:'b1u1l1',bye:'b1u1l1',seeyou:'b1u1l1'};
const STORY_SLIDE=3;
const CAST={0:['isla','alex','leo','zoe'],1:['zoe'],2:['zoe'],3:['leo','alex'],4:['isla'],5:['zoe'],6:['alex'],7:['zoe'],8:['isla','alex','leo','zoe']};
const PANELS=[
  {n:'s1',fx:null,lines:[['alex','lookdrum']]},
  {n:'s2',fx:'drum',lines:[['alex','fun']]},
  {n:'s3',fx:null,lines:[['leo','please_a'],['alex','oksorry']]},
  {n:'s4',fx:null,lines:[['leo','thanks'],['alex','readtoo'],['leo','sure']]},
];
// Noisy things: who makes the noise, with what, and its sound.
const MAKERS={alex:{toy:'drum',fx:'drum',who:'alex'},zoe:{toy:'car',fx:'horn',who:'zoe'},isla:{toy:null,fx:'la',who:'isla'},robot:{toy:'robot',fx:'beep',who:null}};
// Guided practice moments: someone needs quiet.
const MOM=[{k:'read',need:'book',needT:'Leo is reading.',mk:'alex'},{k:'baby',need:'baby',needT:'The baby is sleeping.',mk:'zoe'},{k:'lib',need:'books',needT:'This is the library.',mk:'isla'},{k:'swap',need:'book',needT:'You are noisy!',mk:'robot',swap:1}];
const GPOS={alex:[90,200],zoe:[1000,200],isla:[90,520],robot:[1000,520]};
const STATE0=()=>({hl:null,hide:0,said:[],panel:0,
  mom:0,mst:0,mfx:0,
  gs:{alex:0,zoe:0,isla:0,robot:0},gcur:null,stars:0,
  cmk:'drum',cmode:'child',cst:0,
  rph:'please',rfr:0,fx:null});

const WAVES='<svg viewBox="0 0 110 130"><path d="M20 40q20 25 0 50" fill="none" stroke="#EF8A68" stroke-width="11" stroke-linecap="round"/><path d="M48 22q34 43 0 86" fill="none" stroke="#EF8A68" stroke-width="11" stroke-linecap="round"/><path d="M76 6q48 59 0 118" fill="none" stroke="#EF8A68" stroke-width="11" stroke-linecap="round"/></svg>';
function noiseMark(x,y,s,sing){return sing?`<div class="noise" style="left:${x}px;top:${y}px;font-size:${s*.6}px">♪ ♫</div>`:`<div class="waves on" style="left:${x}px;top:${y}px;width:${s*.7}px;height:${s*.8}px">${WAVES}</div>`;}
// A noisy maker: the friend's face (or the robot), the toy, and noise marks while noisy.
function maker(m,x,y,noisy,o){o=o||{};const M=MAKERS[m];let s='';
  if(M.who)s+=faceDot(M.who,x,y,130,noisy?'excited':o.face||'ok');
  if(M.toy)s+=toy(M.toy,x+(M.who?140:20),y+(M.who?10:-10),M.who?130:170,{cls:noisy?'rumble':'',attr:o.attr});
  if(noisy)s+=noiseMark(x+(M.who?(M.toy?280:140):200),y,120,!M.toy);
  else if(o.zz)s+=`<div class="zz" style="left:${x+(M.who?(M.toy?270:140):190)}px;top:${y}px">✓</div>`;
  return s;}
function phCard(k,x,y,w,h,o){o=o||{};return `<div class="pcard${o.hl?' hl':''}${o.ok?' ok':''}"${o.id?` id="${o.id}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:${o.fs||36}px"${o.attr?' '+o.attr:''}><div class="cpic">${U8.svg(PHI[k])}</div>${o.nolab?'<span style="visibility:hidden">·</span>':`<span>${T(PHT[k])}</span>`}</div>`;}

const SLIDES=[
 {n:0,title:'Welcome',min:0,slots:4,say:'"Hello! Welcome back!"',does:'Says "Hello!" back.',
  tips:['Character voices are off: you read each speech bubble aloud (it shows in yellow on this panel). To use computer voices, switch Character voices to On at the bottom.','The student\'s name carries over from earlier lessons. Check it at the top.']},
 {n:1,title:'Reading time',stage:'Stage 1 · Introduction · 2 min',min:2,slots:1,
  say:'The reading corner. Leo is reading. Alex has a drum. "What can you see? Is it noisy or quiet?" Play the drum. "How does Leo feel?" Invite a guess about what Leo can say.',does:'Names things, says noisy or quiet, guesses.',goal:'Notices that someone needs quiet.',
  br:[['Says "Noisy!"','"Yes! It\'s noisy!" Cover your ears.'],['Says "Drum!"','"Yes! A drum! Boom, boom!"'],['Says "Leo sad."','"Hmm, Leo is reading. What can he say?"'],['No answer','Play the drum, cover your ears, point to Leo.']],
  tips:['Keep it light and kind. Nobody is in trouble.']},
 {n:2,title:'Kind words',stage:'Stage 2 · Discover words · 4 min',min:4,slots:1,
  say:'Tap each card: Zoe says it with a gesture (please: hands together, be quiet: finger on lips, OK: thumbs up, I\'m sorry: hand on heart, thanks: smile and hand out). The child copies. Then hide the words: point to a picture, the child says it.',does:'Copies each phrase with the gesture, then says it from the picture.',goal:'Says Please be quiet. / OK. / I\'m sorry. / Thanks.',
  br:[['Says it with the gesture','"Yes! Thanks!" Show the words.'],['Says "Quiet!"','"Please be quiet." Add "please" with the gesture.'],['Mixes OK and thanks','Show both pictures. Play them once.'],['No answer','Do the gesture together, then say it.']],
  tips:['A soft, smiling voice for "Please be quiet." Not a shout.','Noisy and quiet are review words. Use them for a quick warm-up.']},
 {n:3,title:'Leo is reading',stage:'Stage 3 · Language model · 4 min',min:4,slots:0,
  say:'Play the story picture by picture. Pause at picture 2: "Is it noisy or quiet? What can Leo say?" Picture 3: Leo asks kindly, Alex says sorry. Picture 4: thanks. Play the other answer: "Oops! I\'m sorry."',does:'Listens, answers "What can Leo say?"',goal:'Hears a kind request, an apology and thanks.',
  br:[['Says "Please be quiet."','"Yes! Leo says that!" Play picture 3.'],['Says "Stop!"','"Hmm. A kind way? Please be quiet."'],['Says "Sorry."','"Yes! Alex says I\'m sorry."'],['No answer','Replay the line, then ask again.']],
  tips:['Leo smiles when he asks. Kind voices, kind faces.']},
 {n:4,title:'What do you say?',stage:'Stage 4 · Guided practice · 4 min',min:4,slots:1,
  say:'Show a moment: someone is reading, a baby is sleeping, the library. Play the noise. "What can you say?" The child asks kindly. The friend says "OK. I\'m sorry." The child says "Thanks." Moment 4 swaps: the robot is the child\'s, and you ask them to be quiet.',does:'Asks kindly, says thanks, then says sorry when asked.',goal:'Chooses the right phrase for the moment.',
  br:[['Says "Please be quiet."','The friend says sorry. "And now?" (Thanks!)'],['Says "Shh!"','Smile: "Please be quiet." Model, they try.'],['Says "Thank you."','Great! Accept it.'],['No answer','Give two pictures to choose from.']],
  tips:['More than one kind answer is right. "Oops! Sorry!" is great.']},
 {n:5,title:'Sound Level Switch',stage:'Stage 5 · Game · 5 min',min:5,slots:1,
  say:'Everything is noisy and Leo is reading. The child chooses a noisy friend and asks: "Please be quiet." Only then the noise stops ("OK. I\'m sorry."). The child says "Thanks." and earns a star. When everything is quiet, the scene changes.',does:'Asks each friend kindly, then says thanks.',goal:'Makes polite requests that change the scene.',
  rules:'Rule: a kind request makes the noise stop. Tapping only makes more noise!',
  br:[['Asks kindly','The noise stops. "Thanks!" Star.'],['Says only "Quiet!"','Stop it anyway, then model "Please be quiet."'],['Taps, says nothing','More noise! "What can you say?"'],['Forgets "Thanks"','The friend waits. "What do you say?"']],
  tips:['Use a whisper voice as the room gets quieter.']},
 {n:6,title:'Quiet, please!',stage:'Stage 6 · Communication challenge · 4 min',min:4,slots:1,
  say:'The library. Leo is reading. You play a noisy friend. The child solves it: they ask kindly, you answer in different ways (OK / Why? / But it\'s fun!), and they keep it kind. Then swap: the child is noisy and you ask them.',does:'Solves the problem with kind words in a real exchange.',goal:'Requests, responds and thanks in a short exchange.',
  br:[['Asks kindly','React: "OK. I\'m sorry." or "Why?"'],['Explains why','"Leo is reading." Great! "Oh! OK."'],['Asks again after "But it\'s fun!"','"Oh, OK. I\'m sorry." Smile, it worked.'],['When asked, says "OK. I\'m sorry."','"Thanks!" Celebrate.']],
  tips:['Never scold. The goal is kind words that work.','"Why?" is a bonus. Accept any simple reason.']},
 {n:7,title:'Recap',stage:'Stage 7 · Feedback and recap · 2 min',min:2,slots:1,
  say:'Choose a phrase. Set the moment: "Your friend is reading. Your brother is noisy. What do you say?" The child says it on their own. Praise kind words.',does:'Says one phrase for a moment on their own.',goal:'Celebrate. Record the assessment below.',
  br:[['Does it alone','"You did it all by yourself!"'],['Needs help','Do the gesture, then celebrate.']],
  tips:['Finish with the idea: kind words help everyone.']},
 {n:8,title:'See you next time!',min:0,slots:4,say:'"Great job! Goodbye! See you next time!"',does:'Waves and says "Goodbye!"',
  tips:['Finish the assessment if you didn\'t on the last slide.']},
];
const SKILLS=['Says "Please be quiet." kindly','Answers "OK. I\'m sorry."','Says "Thanks." after a request','Uses noisy / quiet to describe a situation','Solves a quiet problem in a role play'];
const WORD_LIST=['Please be quiet.','OK.',"I'm sorry.",'Thanks.','noisy','quiet'];
const GUIDE=[['"Quiet!"','"Please be quiet." Smile, add "please" with the gesture.'],['"Shh!"','"Yes! Please be quiet." Accept the idea, model the phrase.'],['"Sorry."','"Yes! I\'m sorry." Accept it, model the full phrase.'],['"Thank you."','Great! Same meaning. Accept it.'],['Sounds bossy','"Let\'s say it in a kind voice." Model it softly.'],['Silence or unsure','Do the gesture. Offer a choice of two pictures.']];
const RECAP=[{k:'g_quiet',t:'Asked kindly'},{k:'g_sorry',t:'Said sorry'},{k:'g_thanks',t:'Said thanks'}];
const RECAP_STEPS=(c,N)=>[
  {l:'Phrase',btns:PH.map(([k,t])=>({t,on:S.rph===k,f:()=>set({rph:k,rfr:0})}))},
  {l:'"What can you say?"',q:1,f:()=>{set({rfr:0});word('n_whatsay');}},
  {l:'They said it ✓ show the words',f:()=>{set({rfr:1});fire({t:'celebrate'});}},
  {l:`${N} answers`,f:()=>sayLine(c,S.rph==='please'?'oksorry':S.rph==='sorry'||S.rph==='ok'?'thanks':'great')}];

/* ---------- student screen ---------- */
function recapStage(add,makeFig,cast,nm){
  storeBg(add,{noShelves:1,plain:1});
  add(`<div class="title" style="left:440px;right:auto;text-align:left;font-size:56px">Look what you can do!</div>`);
  makeFig(cast[0],230,150,470);
  PH.forEach(([k],i)=>add(phCard(k,450+(i%2)*400,200+Math.floor(i/2)*270,370,240,{hl:S.rph===k,fs:34,nolab:S.rph===k&&!S.rfr,attr:`data-act="rp:${k}"`})));
  recapBadges(add);
}
function storyScene(add,makeFig,P){
  if(P===0){makeFig('leo',500,170,420,{pose:'book'});makeFig('alex',1050,170,420);add(toy('drum',1180,420,170,{pop:'d0'}));}
  if(P===1){makeFig('leo',500,170,420,{pose:'book'});makeFig('alex',1050,170,420);add(toy('drum',1180,420,170,{cls:'rumble'}));add(noiseMark(1340,330,150));add(noiseMark(1000,280,110));}
  if(P===2){makeFig('leo',560,170,420);makeFig('alex',1050,170,420);add(toy('drum',1180,440,150));}
  if(P===3){makeFig('leo',560,170,420,{pose:'book'});makeFig('alex',900,170,420);add(toy('drum',1300,560,110));add(toy('book',1040,430,120));}
}
function renderSlide(n,add,makeFig,cast,nm){
  if(n===1||n===3||n===6)readBg(add);else storeBg(add,{noShelves:1,plain:n===5});
  if(n===1){
    makeFig(cast[0],1460,150,380,{tag:false});
    makeFig('leo',420,170,420,{pose:'book'});makeFig('alex',900,170,420);
    add(toy('drum',1020,420,170,{cls:S.hl==='drum'?'rumble':'',attr:'data-act="drum"',id:'drum'}));
    if(S.hl==='drum')add(noiseMark(1190,330,150));
  }else if(n===2){
    makeFig(cast[0],1440,150,400);
    PH.forEach(([k],i)=>add(phCard(k,40+(i%2)*420,120+Math.floor(i/2)*320,390,290,{hl:S.hl===k,ok:S.said.includes(k),nolab:S.hide&&!S.said.includes(k),attr:`data-act="ph:${k}"`})));
    REV.forEach(([k],i)=>add(phCard(k,900+(i%2)*0,120+i*320,300,290,{fs:40,hl:S.hl===k,ok:S.said.includes(k),nolab:S.hide&&!S.said.includes(k),attr:`data-act="ph:${k}"`})));
  }else if(n===3){
    const P=S.panel;add(`<div class="pno">${P+1} / 4</div>`);storyScene(add,makeFig,P);
    add(`<div class="cap" id="cap">${T(LINES[PANELS[P].n].t)}</div>`);
  }else if(n===4){
    makeFig(cast[0],1470,150,320,{tag:false});
    MOM.forEach((m,i)=>add(`<div class="scard" style="left:${40+i*330}px;top:110px;width:300px;height:130px${S.mom===i?';border-color:var(--coral);box-shadow:0 0 0 8px var(--coral)':''};cursor:pointer" data-act="m:${i}"><div class="mini" style="transform:scale(.55);transform-origin:0 0">${momMini(m,i===S.mom&&S.mfx&&S.mst===0)}</div></div>`));
    const m=MOM[S.mom];
    add(`<div class="scard" style="left:120px;top:290px;width:560px;height:240px"><div class="mini">${momMini(m,S.mfx&&S.mst===0)}</div></div>`);
    add(`<div class="idea" style="left:740px;top:300px;white-space:normal;width:600px;font-size:40px">${T(m.needT)}</div>`);
    if(S.mst===0)add(`<div class="idea" style="left:740px;top:440px;background:#fff">${m.swap?'Listen!':'What can you say?'}</div>`);
    const fr=m.swap?[[1,"OK. I'm sorry."],[2,'']]:[[1,'Please be quiet.'],[2,'Thanks.']];
    if(S.mst>=1)add(cFrame(T(fr[0][1]),600,{a:1,left:120,w:1300}));
    if(S.mst>=2&&!m.swap)add(cFrame(T(fr[1][1]),720,{a:1,left:120,w:1300}));
  }else if(n===5){
    const left=Object.values(S.gs).filter(v=>v===0).length,all=!left;
    if(all)add(`<div class="night"></div>`);
    add(`<div class="ani" style="left:560px;top:300px;width:300px;height:300px;z-index:2"><div class="aw">${U8.svg('book')}</div></div>`);
    add(faceDot('leo',620,200,180,all?'happy':left>2?'tired':'ok'));
    Object.keys(MAKERS).forEach(m=>{const [x,y]=GPOS[m],st=S.gs[m];
      add(`<div class="spot${S.gcur===m?' hl':''}" style="left:${x-20}px;top:${y-20}px;width:${MAKERS[m].who&&MAKERS[m].toy?440:320}px;height:200px;border-radius:30px;background:rgba(255,255,255,${st?'.9':'.6'})" data-act="g:${m}" id="g_${m}"></div>`);
      add(maker(m,x,y,st===0,{zz:st>0,face:st===2?'happy':'ok'}));});
    add(`<div class="meter" style="left:1470px;top:150px"><div class="mi">${U8.svg('snd_noisy')}</div>${[0,1,2,3].map(i=>`<i class="${i<left?'on':''}" style="--c:${['#29965C','#FFC83D','#FF8C1A','#E5533A'][i]}"></i>`).join('')}<div class="mi">${U8.svg('snd_quiet')}</div></div>`);
    add(starsRow(S.stars,560,110,{of:4}));
    if(all)add(`<div class="idea" style="left:540px;top:640px;font-size:44px">Now it's quiet! ★</div>`);
    else if(S.gcur&&S.gs[S.gcur]===1)add(cFrame('Thanks!',720,{q:1,left:300,w:1000}));
    else add(`<div class="idea" style="left:520px;top:640px;background:#fff">What can you say?</div>`);
  }else if(n===6){
    makeFig('leo',1380,170,400,{pose:'book'});
    makeFig(cast[0],700,170,420);
    const noisy=S.cst===0,you=S.cmode==='you',bx=you?300:870,by=you?420:440;
    if(you)add(`<div class="spot" style="left:${bx-30}px;top:${by-40}px;width:240px;height:240px"></div>`);
    if(S.cmk==='sing'){if(noisy)add(noiseMark(bx,by-120,140,1));}
    else{add(toy(S.cmk,bx,by,170,{cls:noisy?'rumble':''}));if(noisy)add(noiseMark(bx+170,by-90,130));}
    add(`<div class="idea" style="left:60px;top:130px;background:#fff;white-space:normal;width:460px;font-size:34px">${S.cmode==='child'?'Leo is reading. Help him!':'Now you are noisy!'}</div>`);
    if(S.cst===1)add(cFrame(S.cmode==='child'?'Please be quiet.':"OK. I'm sorry.",740,{a:1,left:60,w:1100}));
    if(S.cst===2)add(cFrame('Thanks!',740,{a:1,left:60,w:1100}));
  }
}
function momMini(m,loud){let s=`<div class="ani" style="left:330px;top:20px;width:200px;height:200px"><div class="aw">${U8.svg(m.need)}</div></div>`;
  if(m.need==='book')s+=faceDot('leo',380,-10,110,'ok');
  if(m.swap)s+=toy('robot',40,20,190,{cls:loud?'rumble':''})+(loud?noiseMark(220,20,120):'');
  else s+=maker(m.mk,10,40,!!loud);
  return s;}
function afterRender(n){playFx();}

/* ---------- teacher panel ---------- */
let storyTok=0;
async function playPanel(P){const t=++storyTok;const p=PANELS[P];
  say('narr',p.n,{cap:1,nb:1});if(p.fx)setTimeout(()=>fx(p.fx),1800);await waitDone('narr',p.n);await wait(p.fx?1500:400);
  for(const [c,k] of p.lines){if(t!==storyTok)return;sayLine(c,k,{cap:1});await waitDone(c,k);await wait(650);}}
function onAct(a){
  const n=SLIDES[S.slide].n,[t,k]=String(a.v).split(':');
  if(n===1&&t==='drum'){set({hl:'drum'});fx('drum');}
  if(n===2&&t==='ph'){set({hl:k});if(!S.hide||S.said.includes(k)){if(k==='noisy'||k==='quiet')word('p_'+k);else sayLine(S.active,k);}}
  if(n===4&&t==='m')set({mom:+k,mst:0,mfx:0});
  if(n===5&&t==='g'){set({gcur:k});if(S.gs[k]===0){fx(MAKERS[k].fx);fire({t:'shake',sel:'#g_'+k});}} // tapping only makes more noise
  if(n===7&&t==='rp')set({rph:k,rfr:0});
}
function onDone(m){}
function makerSays(m,k){const who=MAKERS[m].who;if(who)sayLine(who,k);else word(k==='oksorry'?'r_ok':'t_thanks');}
function stepsFor0(n,c,N){
  const cast=stageCast();
  if(n===1)return[
    {l:'"What can you see?"',q:1,f:()=>word('n_see')},
    {l:'Play the drum (or the child taps it)',f:()=>{set({hl:'drum'});fx('drum');}},
    {l:'"Is it noisy or quiet?"',q:1,f:()=>word('n_nq')},
    {l:'"What can Leo say?" (guess)',q:1,f:()=>word('n_whatsay')},
    {l:'Stop the drum',f:()=>set({hl:null})}];
  if(n===2)return[
    {l:`${N} says it (do the gesture too)`,btns:PH.map(([k,t])=>({t,on:S.hl===k,f:()=>{set({hl:k});sayLine(c,k);}})).concat(REV.map(([k,t])=>({t:'▶ '+t,on:S.hl===k,f:()=>{set({hl:k});word('p_'+k);fx(k==='noisy'?'drum':'hum');}})))},
    {l:S.hide?'Words are hidden: point, child says it':'Hide the words (say it from the picture)',f:()=>set({hide:S.hide?0:1,said:[]}),on:!!S.hide},
    {l:'They said it ✓ show the words',btns:PH.concat(REV).map(([k,t])=>({t,on:S.said.includes(k),f:()=>set({said:tog(S.said,k),hl:k})}))},
    {l:'Not yet: play it, they try again',btns:PH.concat(REV).map(([k,t])=>({t:'▶ '+t,f:()=>{set({hl:k});word('p_'+k);}}))}];
  if(n===3){const P=S.panel,p=PANELS[P];return[
    {l:'Picture',btns:PANELS.map((x,i)=>({t:String(i+1),on:P===i,f:()=>{storyTok++;stopSpeechAll();set({panel:i});}}))},
    {l:`▶ Play picture ${P+1}`,q:1,f:()=>playPanel(P),m:'Words light up'},
    ...(P===1?[{l:'PAUSE: "Is it noisy or quiet? What can Leo say?"',q:1,f:()=>word('n_whatsay')}]:[]),
    ...(P===2?[{l:'Another answer: Alex "Oops! I\'m sorry."',f:()=>sayLine('alex','oops',{cap:1})}]:[]),
    {l:'Replay one line',btns:p.lines.map(([cc,k])=>({t:`${nm(cc)}: ${LINES[k].t}`,f:()=>sayLine(cc,k,{cap:1})}))},
    {l:P<3?`Next picture (${P+2}) →`:'Story finished',f:()=>{if(P<3){storyTok++;stopSpeechAll();set({panel:P+1});}}}];}
  if(n===4){const m=MOM[S.mom];return[
    {l:'Moment (or the child taps one)',btns:MOM.map((x,i)=>({t:`${i+1}${x.swap?' (swap)':''}`,on:S.mom===i,f:()=>set({mom:i,mst:0,mfx:0})}))},
    {l:'▶ Play the noise',f:()=>{set({mfx:1,mst:0});fx(MAKERS[m.mk].fx);}},
    ...(m.swap?[
      {l:`${N}: "Please be quiet." (kindly)`,q:1,f:()=>sayLine(c,'please')},
      {l:'They said "OK. I\'m sorry." ✓',f:()=>{set({mst:1,mfx:0});fire({t:'celebrate'});}},
      {l:`${N}: "Thanks!"`,f:()=>{set({mst:1});sayLine(c,'thanks');}},
      {l:'Not yet: model "OK. I\'m sorry."',f:()=>word('p_oksorry')}]:[
      {l:'"What can you say?"',q:1,f:()=>word('n_whatsay')},
      {l:'They asked kindly ✓ the friend says sorry',f:()=>{set({mst:1,mfx:0});makerSays(m.mk,'oksorry');}},
      {l:'They said "Thanks." ✓',f:()=>{set({mst:2});fire({t:'celebrate'});}},
      {l:'Not yet: model, they try again',btns:[{t:'▶ Please be quiet.',f:()=>word('p_please')},{t:'▶ Thanks.',f:()=>word('p_thanks')}]}]),
    {l:'Next moment →',f:()=>set({mom:(S.mom+1)%MOM.length,mst:0,mfx:0})}];}
  if(n===5){const m=S.gcur,st=m?S.gs[m]:-1,setG=(k,v)=>{const g=Object.assign({},S.gs);g[k]=v;return g;};
    const left=Object.values(S.gs).filter(v=>v===0).length;return[
    {l:'Noisy friend (or the child taps one)',btns:Object.keys(MAKERS).map(k=>({t:(MAKERS[k].who?nm(k):'Robot')+(S.gs[k]?' ✓':''),on:m===k,f:()=>{set({gcur:k});if(S.gs[k]===0)fx(MAKERS[k].fx);}}))},
    {l:!m?'Choose a noisy friend':st===0?`Waiting: "Please be quiet." to ${MAKERS[m].who?nm(m):'the robot'}`:st===1?'Waiting: "Thanks."':'Done ✓',note:left?`${left} still noisy`:'All quiet! The scene has changed.'},
    {l:'"What can you say?"',q:1,f:()=>word('n_whatsay')},
    {l:'They asked kindly ✓ the noise stops',hot:1,f:()=>{if(!m||st!==0)return;set({gs:setG(m,1)});makerSays(m,'oksorry');}},
    {l:'They said "Thanks." ✓ star',f:()=>{if(!m||st!==1)return;const g=setG(m,2);const done=!Object.values(g).some(v=>v===0);set({gs:g,stars:Math.min(4,S.stars+1)});fire({t:'celebrate'});if(done)setTimeout(()=>{fx('ding');word('n_now');},900);}},
    {l:'Not yet: model, they try again',f:()=>word(st===1?'p_thanks':'p_please')},
    {l:'Make it noisy again (new game)',f:()=>set({gs:{alex:0,zoe:0,isla:0,robot:0},gcur:null,stars:0})}];}
  if(n===6){const you=S.cmode==='you';return[
    {l:'Noise',btns:[['drum','drum'],['car','toy car'],['robot','robot'],['sing','singing']].map(([k,t])=>({t,on:S.cmk===k,f:()=>set({cmk:k,cst:0})}))},
    {l:'Who is noisy?',btns:[{t:`${N} (the child asks)`,on:!you,f:()=>set({cmode:'child',cst:0})},{t:'The child (you ask)',on:you,f:()=>set({cmode:'you',cst:0})}]},
    {l:'▶ Make noise',f:()=>{set({cst:0});fx({drum:'drum',car:'horn',robot:'beep',sing:'la'}[S.cmk]);}},
    ...(!you?[
      {l:'They asked kindly ✓ show it',f:()=>set({cst:1})},
      {l:`${N} answers (choose)`,btns:[['oksorry',"OK. I'm sorry."],['why','Why?'],['butfun',"But it's fun!"],['ohok','Oh! OK.'],['oops',"Oops! I'm sorry."]].map(([k,t])=>({t,f:()=>sayLine(c,k)}))},
      {l:'They said "Thanks." ✓',f:()=>{set({cst:2});fire({t:'celebrate'});}},
      {l:'Not yet: model a kind request',btns:[{t:'▶ Please be quiet.',f:()=>word('p_please')},{t:'▶ Leo is reading.',f:()=>word('n_reading')},{t:'▶ Thanks.',f:()=>word('p_thanks')}]}]:[
      {l:'You: "Please be quiet." (kindly)',q:1,f:()=>word('t_please')},
      {l:'They said "OK. I\'m sorry." ✓',f:()=>set({cst:1})},
      {l:'You: "Thanks!"',f:()=>{set({cst:2});word('t_thanks');fire({t:'celebrate'});}},
      {l:'Not yet: model "OK. I\'m sorry."',f:()=>word('p_oksorry')}])];}
  return[];
}
