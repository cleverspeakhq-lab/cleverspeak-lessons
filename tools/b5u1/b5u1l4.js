// SEARCH: An interactive online English lesson for older beginners (Book 5, comic style): What's your name? How are you? Where are you from? What about you? The crew get together and the student joins a real first conversation, a comic about asking back, an Interview Cam speaking game, a meet-the-crew challenge, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 5 Unit 1 Lesson 4 "Our First Conversation" (Jaypee's brief, 2026-12-19). Unit review: no new words except "What about you?"
// Game: INTERVIEW CAM (Marc 2026-12-20: a different game in every lesson). The student is a reporter with a mic; Nell is on camera. Each line the student says plays the next answer, and Nell asks back so the student answers too.
const IV=[{say:"What's your name?",tag:'ASK',ans:"I'm Nell. Nice to meet you."},{say:'How are you?',tag:'ASK',ans:"I'm great, thanks. What about you?"},
 {say:"I'm ___. Where are you from?",tag:'ANSWER + ASK',ans:"I'm from London. What about you?"},{say:"I'm from ___.",tag:'ANSWER',ans:'Cool! Thanks for the interview!'}];
const SP={id:'b5u1l4',title:"Our First Conversation",num:4,
 goal:"What's your name? / How are you? / Where are you from? / What about you?",frames:["What's your name?",'How are you?','Where are you from?','What about you?'],
 words:[{k:'name',t:"What's your name?"},{k:'how',t:'How are you?'},{k:'from',t:'Where are you from?'}],
 s1:{line:'The crew gets together! Say hi.',bub:[['lucy','Hi!'],['june',"What's your name?"],['mark','How are you?']]},
 dia:{line:'Read the comic. "What about you?"',panels:[
  {lines:[['mark',"I'm from New York. What about you?"]]},{lines:[['nell',"I'm from London."]]},{lines:[['mj',"I'm great, thanks. What about you?"],['june',"I'm tired."]]}]},
 prac:{line:'Build a conversation with Lucy.',items:[],pills:[]},
 game:{name:'Interview Cam',line:"You're the reporter! Interview Nell.",ask:'Your turn: speak!',done:"That's a wrap!",
  rounds:IV.map((r,i)=>({c:'nell',name:`${i+1}: ${r.tag.toLowerCase()}`,say:r.say,before:{html:()=>''}}))},
 talk:{line:"You're meeting the crew. Start a conversation!",strip:['Hi!',"What's your name?",'How are you?','Where are you from?','What about you?'],
  replies:[['lucy','Hi!'],['lucy',"I'm Lucy. What's your name?"],['lucy',"I'm great, thanks. What about you?"],['june',"I'm from Tokyo. What about you?"],['mark','Nice to meet you!']]},
 recap:{ask:'What is your favorite question from this unit?',items:["What's your name?",'How are you?','Where are you from?','What about you?'],pills:[],badges:['Greeted and said their name','Answered the questions','Asked a question','Used "What about you?"']},
 skills:['Greets and introduces themselves','Answers "What\'s your name?"','Answers "How are you?"','Answers "Where are you from?"','Asks at least one familiar question','Uses "What about you?" to return a turn, if ready','Sustains a short connected exchange'],
 notes:{
  1:{say:'Read Lucy: "Hi!" and pause for the child. Then June\'s and Mark\'s questions, one at a time, with natural pauses.',does:'Greets the crew and answers one question.',tips:['Warm-up only: no new words.']},
  2:{say:'Read each question and ask the child at least two. Model a short answer only if needed.',does:'Says "I\'m ___.", a feeling and "I\'m from ___."',tips:['Pretend places are fine.','If stuck, go back to the lesson phrase; don\'t teach a new one.']},
  3:{say:'Read Mark: "I\'m from New York. What about you?" and pause: the child answers. Then the other panels. Model "What about you?" as a way to give the turn back.',does:'Answers, then says "What about you?"',tips:['Not perfect every time: the point is sharing the conversation.']},
  4:{say:'You are Lucy. Read her lines; the child fills the "You" bubbles with their own answers and asks you back. Respond naturally.',does:'Answers two questions and asks one back.',tips:['Recast grammar without stopping the flow.','Any sensible answer that works is fine.']},
  5:{say:'The child is a TV reporter and Nell is on camera. The child reads their script line, you unlock, they tap it, and Nell\'s answer plays in the news strip. In lines 3 and 4 Nell asks back, so the child answers too.',does:'Asks three questions and answers Nell\'s "What about you?"',rules:'Rule: say it first. A tap alone does nothing.',br:[['Says it','Unlock, the child taps the line. Star!'],['Taps first','The line shakes. Point to the script.'],['Stuck','Model once, they try again.']],tips:['Then swap roles: you are the reporter, the child is on camera.','Own answers are welcome: "I\'m Kenji. I\'m from Osaka."']},
  6:{say:'Read only: "You\'re meeting the crew. Start a conversation." Then let the child lead. Tap a friend\'s reply only when it helps.',does:'Greets, answers, asks a question and "What about you?" if ready.',tips:['This is the unit\'s main evidence: note how much help was needed.','One or two friends is plenty.']},
  7:{say:'Read "Ask. Answer. Ask back." Give specific feedback: "You asked Mark a question." "You used What about you? to keep it going."',does:'Says a favorite question or phrase once more.'}},
};
const _M=b2xMake(SP);
const {LESSON,LINES,LINE_ORDER,SHARED_FROM,STORY_SLIDE,FACE0,SLIDES,SKILLS,WORD_LIST,GUIDE,RECAP,RECAP_STEPS,BB_TYPE,BB_INIT,G}=_M;
const CAST={};for(let i=0;i<9;i++)CAST[i]=['mj']; // engine needs one speaker; its figures are hidden in Book 5 (comic art is drawn by the slides)
const STATE0=()=>Object.assign(_M.STATE0(),{active:'mj',expr:{}});
SLIDES.forEach(s=>{if(s.n===3)s.type='story';if(s.n===2)s.line='Three questions. Answer them!';});
LINES.p4a={t:"Hi! What's your name?",f:'happy'};LINES.p4b={t:'Where are you from?',f:'happy'};LINES.p4c={t:"I'm from Sydney.",f:'happy'};
function render1(add){c4bg(add,'paper');
  add(c4pan(40,140,1520,730,c4grpOn('all',1508,718,1.05),{cap:'Before the game…'}));
  add(bbLit('s1_0',1250,320,{t:LINES.s1_0.t,fs:50,r:1,tx:80}));
  add(bbLit('s1_1',820,170,{t:LINES.s1_1.t,fs:40,r:1,tx:120}));
  add(bbLit('s1_2',260,190,{t:LINES.s1_2.t,fs:40,tx:200}));}
function render2(add){c4bg(add,'paper');
  const Q=[['name','nell',"I'm ___."],['how','june',"I'm great, thanks. / I'm tired."],['from','lucy',"I'm from ___."]];
  Q.forEach(([k,c,a],i)=>{const x=36+i*522,on=S.cur===k;
    add(`<div class="c4p c4dots" style="left:${x}px;top:150px;width:490px;height:420px;background-color:${C4TINT[c]};cursor:pointer;${on?'box-shadow:0 0 0 8px #EF8A68,8px 8px 0 #111':''}" data-act="c:${k}"><div class="in"><img src="${EXPR_DIR}${c}_happy.png" alt="" style="position:absolute;bottom:0;left:90px;height:300px"></div></div>`);
    add(bbBub('w_'+k,x+20,170,{t:LINES['w_'+k].t,fs:38,tx:120,cls:on?'on':''}));
    add(c4you(x+20,610,a,{fs:a.length>16?30:40,tx:60}));});}
function render3(add){c4bg(add,'paper');
  add(c4pan(30,140,500,600,c4head('mark','happy',60,180,400),{num:1,rot:-1,bg:'#FFE0DC',dots:1}));
  add(c4pan(550,140,500,600,c4head('nell','happy',60,180,400,{flip:1}),{num:2,bg:'#E0EAF8',dots:1}));
  add(c4pan(1070,140,500,600,c4head('mj','happy',-10,300,280)+c4head('june','tired',220,300,280,{flip:1}),{num:3,rot:1,bg:'#FFF3B8',dots:1}));
  add(bbLit('d0_0',50,170,{t:LINES.d0_0.t,fs:34,tx:80}));
  add(bbLit('d1_0',600,330,{t:LINES.d1_0.t,fs:40,tx:200}));
  add(bbLit('d2_0',1090,170,{t:LINES.d2_0.t,fs:30,tx:60}));
  add(bbLit('d2_1',1300,330,{t:LINES.d2_1.t,fs:34,r:1,tx:60}));
  add(c4ex('example places',380,700));
  add(c4pills(["I'm ___.",'→','What about you?'],775,46,22));}
function render4(add){c4bg(add,'grid');
  const P=[['lucy','p4a'],['you',"I'm ___."],['lucy','p4b'],['you',"I'm from ___. What about you?"],['lucy','p4c']],XY=[[30,140],[560,140],[1090,140],[295,520],[825,520]];
  P.forEach(([w,k],i)=>{const [x,y]=XY[i],pw=480,ph=340;
    if(w==='you'){add(c4pan(x,y,pw,ph,`<div style="position:absolute;right:24px;bottom:10px;font:400 96px Bangers,Impact,sans-serif;color:#EF8A68;-webkit-text-stroke:2px #111">YOU</div>`,{bg:'#FFF3B8',num:i+1}));
      add(c4you(x+24,y+40,k,{fs:k.length>12?30:40,tx:60}));}
    else{add(c4pan(x,y,pw,ph,c4head('lucy',i===4?'happy':'kind',230,90,250),{bg:'#FDE3EE',dots:1,num:i+1}));
      add(bbLit(k,x+24,y+40,{t:LINES[k].t,fs:34,tx:60}));}});
  add(c4ex('example place',1360,800));}
const IV_MIC=`<svg viewBox="0 0 120 300" style="position:absolute;left:-10px;bottom:-20px;width:150px;height:360px;z-index:4;transform:rotate(28deg)" aria-hidden="true"><rect x="40" y="110" width="40" height="190" rx="10" fill="#333" stroke="#111" stroke-width="6"/><rect x="34" y="96" width="52" height="34" rx="6" fill="#EF8A68" stroke="#111" stroke-width="6"/><circle cx="60" cy="58" r="48" fill="#BFC6D1" stroke="#111" stroke-width="6"/><path d="M22 44h76M18 62h84M24 80h72" stroke="#111" stroke-width="3" opacity=".5"/></svg>`;
function render5(add){c4bg(add,'navy');const last=[3,2,1,0].find(r=>S.dopen.includes(r)),done=S.dopen.includes(3);
  // the reporter's script (left)
  add(`<div style="position:absolute;left:30px;top:132px;z-index:6;font:400 40px Bangers,Impact,sans-serif;letter-spacing:2px;color:#FFD84D">YOUR SCRIPT</div>`);
  IV.forEach((p,r)=>{const open=S.dopen.includes(r),cur=!open&&S.dr===r,ready=cur&&S.dsaid,y=190+r*140;
    add(`<div id="d${r}" data-act="d:${r}" style="position:absolute;z-index:6;left:30px;top:${y}px;width:500px;height:120px;box-sizing:border-box;cursor:pointer;background:${open?'#E3F4E9':ready?'#FFF3B8':'#fff'};border:5px solid #111;border-radius:12px;padding:10px 16px;${cur?'box-shadow:0 0 0 7px #EF8A68,6px 6px 0 #111;':'box-shadow:6px 6px 0 #111;'}${!open&&!cur?'opacity:.75;':''}">
      <div style="font:400 26px Bangers,Impact,sans-serif;letter-spacing:2px;color:${p.tag==='ASK'?'#2467C9':'#B5486A'}">${r+1} · ${p.tag}${open?' ✓':''}${ready?' · TAP!':''}</div>
      <div style="font:800 ${p.say.length>22?28:36}px/1.1 Nunito,system-ui,sans-serif;color:#16223F">${T(p.say).replace(/___/g,'<span style="display:inline-block;width:'+(p.say.length>22?60:90)+'px;border-bottom:5px solid #EF8A68;margin:0 4px">&nbsp;</span>')}</div></div>`);});
  // the camera (right)
  const X=570,Y=135,W=1000,H=640;
  add(`<div class="c4p" style="left:${X}px;top:${Y}px;width:${W}px;height:${H}px;background:#BFE3F5"><div class="in">
    <img src="${A}group.jpg" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 0;filter:blur(7px) brightness(1.05);opacity:.75">
    ${c4fig('nell',done?'cheer':'talk',330,H+40,640)}${IV_MIC}
    <div style="position:absolute;inset:22px;border:4px solid transparent;pointer-events:none;background:
      linear-gradient(#fff,#fff) left top/60px 6px no-repeat,linear-gradient(#fff,#fff) left top/6px 60px no-repeat,
      linear-gradient(#fff,#fff) right top/60px 6px no-repeat,linear-gradient(#fff,#fff) right top/6px 60px no-repeat,
      linear-gradient(#fff,#fff) left bottom/60px 6px no-repeat,linear-gradient(#fff,#fff) left bottom/6px 60px no-repeat,
      linear-gradient(#fff,#fff) right bottom/60px 6px no-repeat,linear-gradient(#fff,#fff) right bottom/6px 60px no-repeat;z-index:5"></div>
    <div style="position:absolute;left:44px;top:40px;z-index:6;display:flex;align-items:center;gap:12px;font:400 40px Bangers,Impact,sans-serif;color:#fff;-webkit-text-stroke:1px #111;letter-spacing:2px"><span style="width:30px;height:30px;border-radius:50%;background:#E8473B;border:3px solid #fff;animation:ivrec 1s steps(2) infinite"></span>REC</div>
    <div style="position:absolute;right:44px;top:40px;z-index:6;font:400 34px Bangers,Impact,sans-serif;color:#111;background:#FFD84D;border:3px solid #111;padding:0 12px;letter-spacing:2px">CREW NEWS · LIVE</div>
    <div style="position:absolute;left:0;right:0;bottom:0;z-index:6;height:118px;background:#16223F;border-top:6px solid #FFD84D;display:flex;align-items:center;padding:0 30px;gap:18px">
      <span style="font:400 34px Bangers,Impact,sans-serif;background:${C4COL.nell};border:3px solid #111;padding:0 12px;color:#111">NELL</span>
      <span style="font:700 38px/1.1 'Comic Neue','Comic Sans MS',sans-serif;color:#fff">${last!=null?T(IV[last].ans):'…'}</span></div></div></div>`);
  if(done)add(c4sfx("THAT'S A WRAP!",X+520,Y+120,{fs:70,rot:-6}));
  add(bbStars(S.stars,4,90,780));}
(function(){try{const s=document.createElement('style');s.textContent='@keyframes ivrec{50%{opacity:.15}}';document.head.appendChild(s);}catch(e){}})();
const R6={lucy:[1130,230],june:[760,170],mark:[330,160]};
function render6(add){c4bg(add,'paper');
  add(c4pan(30,140,1000,600,c4grpOn('all',988,588,1.1),{cap:'The crew'}));
  SP.talk.replies.forEach((r,i)=>{const k='r_'+i;if(S.lit===k){const [x,y]=r[0]==='lucy'?[560,240]:r[0]==='june'?[430,170]:[230,160];add(bbLit(k,x,y,{t:r[1],fs:34,tx:60}));}});
  add(c4sfx('YOUR TURN!',1110,170,{rot:-4,fs:70,col:'#EF8A68'}));
  add(c4you(1090,290,'',{fs:120,tx:80,w:440,h:240}));
  add(c4say(SP.talk.strip));}
function recapStage(add){c4bg(add,'paper');
  add(c4pan(30,140,640,440,c4grpOn('all',628,428,1.15)));
  add(c4sfx('ASK. ANSWER. ASK BACK.',40,610,{fs:56,rot:-2}));
  SP.recap.items.forEach((t,i)=>add(`<div class="bbb${S.rk===t?' on':''}" style="left:${710+(i%2)*40}px;top:${150+i*140}px;font-size:40px;cursor:pointer;white-space:nowrap" data-act="rk:${T(t)}">${T(t)}</div>`));
  recapBadgesB(add,1180,150,390);}
function renderSlide(n,add){({1:render1,2:render2,3:render3,4:render4,5:render5,6:render6})[n](add);}
function bbQ(){const q=b2xQ(SP);if(q&&q.t==='Tap the card!')q.t='Tap your line!';return q;}
function afterRender(n){c4After(n);}
function onAct(a){const n=SLIDES[S.slide].n,p=String(a.v).split(':');
  if(n===2&&p[0]==='c'){set({cur:p[1]});return;}
  if(n===7&&p[0]==='rk'){set({rk:p.slice(1).join(':')});return;}
  b2xAct(SP,a);}
function onDone(m){}
function stepsFor0(n,c,N){
  if(n===1)return[{l:'Play the lines (one at a time)',btns:chipBtns([['lucy','s1_0'],['june','s1_1'],['mark','s1_2']])}];
  if(n===4)return[{l:"Lucy's lines (wait for the child after each)",btns:chipBtns([['lucy','p4a'],['lucy','p4b'],['lucy','p4c']])}];
  if(n===5)return b2xSteps(SP,n).map(r=>Object.assign({},r,{l:String(r.l).replace(/the card/g,'the line')})).concat([]);
  return b2xSteps(SP,n);}
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]||'mj'));}
