// SEARCH: An interactive online English lesson for older beginners (Book 5, comic style): Where are you from? I'm from ___. Are you from ___? Yes, I am. No, I'm not. The crew chat about where they are from with example places (Tokyo, London, Sydney, New York), a comic, a Profile Unlock speaking game, a get-to-know-someone chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 5 Unit 1 Lesson 2 "Where Are You From?" (Jaypee's brief, 2026-12-19). Places are EXAMPLES only (no fixed hometowns for the crew).
const PL=['Tokyo','London','Sydney','New York'];
// Game: PROFILE UNLOCK (Marc 2026-12-20: a different game in every lesson). Two locked crew profiles; each question the student asks unlocks one fact.
const PU=[{c:'lucy',f:'name',name:'Lucy: name',say:"What's your name?",ans:"I'm Lucy."},{c:'lucy',f:'from',name:'Lucy: from',say:'Where are you from?',ans:"I'm from Sydney.",p:'Sydney'},
 {c:'mark',f:'name',name:'Mark: name',say:"What's your name?",ans:"I'm Mark."},{c:'mark',f:'from',name:'Mark: New York?',say:'Are you from New York?',ans:'Yes, I am!',p:'New York',clue:1}];
const SP={id:'b5u1l2',title:"Where Are You From?",num:2,
 goal:"Where are you from? / I'm from ___. / Are you from ___? / Yes, I am. / No, I'm not.",frames:['Where are you from?',"I'm from ___.",'Are you from ___?','Yes, I am.',"No, I'm not."],
 words:PL.map(k=>({k})),
 s1:{line:'Where are they from? Listen.',bub:[['june','Where are you from?'],['nell',"I'm from London."]]},
 dia:{line:'Read the comic. Who says what?',panels:[
  {lines:[['mark','Where are you from?'],['lucy',"I'm from Sydney."]]},
  {lines:[['june','Are you from Sydney?'],['mj','Yes, I am!','excited']]},
  {lines:[['nell','Are you from Tokyo?'],['mark',"No, I'm not."]]}]},
 prac:{line:'Ask a friend: "Where are you from?"',items:[],pills:['Where are you from?']},
 game:{name:'Profile Unlock',line:'Ask a question to unlock the profile!',ask:'What do you ask?',done:'Profiles unlocked!',
  rounds:PU.map(r=>({c:r.c,name:r.name,say:r.say,before:{html:()=>''}}))},
 talk:{line:'Get to know someone! Find out where they are from.',strip:['Where are you from?',"I'm from ___.",'Are you from ___?','Yes, I am.',"No, I'm not."],
  replies:[['nell','Hi! Where are you from?'],['nell',"I'm from London."],['nell','Yes, I am.'],['nell',"No, I'm not."]]},
 recap:{ask:'Ask me a question. Then answer mine.',items:['Where are you from?',"I'm from ___.",'Are you from ___?','Yes, I am.',"No, I'm not."],pills:[],badges:['Asked "Where are you from?"',"Said \"I'm from ___.\"",'Answered "Are you from ___?"','Had a short chat']},
 skills:['Asks "Where are you from?"','Answers "I\'m from ___"','Understands "Are you from ___?"','Uses "Yes, I am" or "No, I\'m not"','Participates in a short exchange without needing every line modeled'],
 notes:{
  1:{say:'Read June: "Where are you from?" and Nell: "I\'m from London." Ask the child the same question.',does:'Listens; says "I\'m from ___." if ready.',tips:['No one needs to share their real home: a pretend place is fine.','The places are examples, not the crew\'s real hometowns.']},
  2:{say:'Read each place, then model "I\'m from ___." Ask "Where are you from?" and pause. Swap in a place the child knows if you like.',does:'Says "I\'m from ___." (a real or pretend place).',tips:['Not a geography quiz.','If they say only a place, recast: "I\'m from Seoul."']},
  3:{say:'Read both sides of each panel. Pause after every question so the child can answer first. Panel 2 = yes, panel 3 = no.',does:'Answers "Where are you from?" and "Are you from ___?"',tips:['"Yes" or "No" alone is fine: recast "Yes, I am."']},
  4:{say:'Model "Where are you from?" The child answers. Then: "Now you ask me." Tap a friend on the right for the child to ask, and read an example answer.',does:'Asks "Where are you from?" and answers it.',tips:['The child asking is the big step today.']},
  5:{say:'Two locked crew profiles. The child asks the question on the locked box; you unlock, they tap it, and the fact appears. Read the friend\'s answer in the bubble. Mark\'s card has a clue: the child asks "Are you from New York?"',does:'Asks "What\'s your name?", "Where are you from?" and "Are you from ___?"',rules:'Rule: ask first. A tap alone does nothing.',br:[['Asks it','Unlock, the child taps the box. Star!'],['Taps first','The box shakes. Point to the question.'],['Stuck','Model once, they try again.']],tips:['Afterwards, swap: "Now I ask you. Where are you from?"','The places are examples, not the crew\'s real hometowns.']},
  6:{say:'Read: "You have just met someone. Find out where they are from." Let the child start. Tap Nell\'s answers if you want her to reply.',does:'Asks, answers, and adds a yes/no question if ready.',tips:['Do not check if the place is true. Assess asking and answering.']},
  7:{say:'Read the question and answers. Give specific feedback: "You asked Nell where she is from."',does:'Says one question and one answer.'}},
};
const _M=b2xMake(SP);
const {LESSON,LINES,LINE_ORDER,SHARED_FROM,STORY_SLIDE,FACE0,SLIDES,SKILLS,WORD_LIST,GUIDE,RECAP,RECAP_STEPS,BB_TYPE,BB_INIT,G}=_M;
const CAST={};for(let i=0;i<9;i++)CAST[i]=['mj']; // engine needs one speaker; its figures are hidden in Book 5 (comic art is drawn by the slides)
const STATE0=()=>Object.assign(_M.STATE0(),{active:'mj',expr:{}});
SLIDES.forEach(s=>{if(s.n===3)s.type='story';if(s.n===2)s.line='Places. Listen and say: "I\'m from ___."';});
function render1(add){c4bg(add,'paper');
  add(c4pan(40,140,1520,730,c4fig('lucy','listen',120,720,520)+c4fig('nell','talk',430,720,540)+c4fig('june','point',1150,720,520,{flip:1}),{bg:'#D8EFFA',dots:1,cap:'At the park…'}));
  add(`<div style="position:absolute;left:820px;top:430px;width:300px;height:220px;z-index:4;transform:rotate(-4deg)">${C4PLACE.London}</div>`);
  add(c4ex('example',880,660));
  add(bbLit('s1_0',980,200,{t:LINES.s1_0.t,fs:44,r:1,tx:120}));
  add(bbLit('s1_1',560,250,{t:LINES.s1_1.t,fs:44,tx:60}));}
function render2(add){c4bg(add,'paper');
  PL.concat(['other']).forEach((k,i)=>{const x=36+i*312,on=S.cur===k;
    add(pcardB(x,160,290,330,C4PLACE[k],{t:k==='other'?'Somewhere else!':k,on,act:'c:'+k,fs:k==='other'?28:36}));});
  add(c4pills(['Where are you from?','→',"I'm from ___."],600,52));
  add(c4ex('Any place is fine, real or pretend.',600,720));}
function render3(add){c4bg(add,'paper');
  const P=[['mark','lucy'],['june','mj'],['nell','mark']],E=[['happy','happy'],['happy','excited'],['thinking','happy']];
  P.forEach(([a,b],j)=>{const x=30+j*520;
    add(c4pan(x,140,500,600,c4head(a,E[j][0],-10,300,280)+c4head(b,E[j][1],210,280,300,{flip:1}),{num:j+1,bg:['#FFE7C2','#D8EFFA','#EEE4FA'][j],dots:1,rot:[-1,0,1][j]}));
    add(bbLit(`d${j}_0`,x+20,180,{t:LINES[`d${j}_0`].t,fs:36,tx:60}));
    add(bbLit(`d${j}_1`,x+150,300,{t:LINES[`d${j}_1`].t,fs:36,r:1,tx:60}));});
  add(c4ex('example places',1360,700));
  add(c4pills(['Are you from ___?','→','Yes, I am.',"No, I'm not."],775,40,18));}
function render4(add){c4bg(add,'grid');
  add(c4pan(30,140,860,620,c4fig('mj','talk',60,600,480)+c4fig('lucy','listen',480,600,470),{bg:'#FFF3B8',dots:1}));
  add(bbLit('d3_0',280,180,{t:'Where are you from?',fs:40,tx:60}));
  add(`<div style="position:absolute;left:930px;top:140px;font:400 44px Bangers,Impact,sans-serif;letter-spacing:2px;color:#16223F;z-index:5">NOW YOU ASK! TAP A FRIEND</div>`);
  ORDER.forEach((c,i)=>{const x=930+(i%3)*215,y=200+Math.floor(i/3)*250,on=S.sel.includes(c);
    add(pcardB(x,y,195,225,c4headBox(c,'happy'),{t:CH[c].name,on,act:'s:'+c,fs:30}));});
  const a=S.sel[0];add(c4pills([a?`${CH[a].name}, where are you from?`:'Where are you from?'],790,50));}
LINES.d3_0={t:'Where are you from?',f:'happy'};
const PU_LOCK=`<svg viewBox="0 0 40 48" style="width:38px;height:46px;flex:none" aria-hidden="true"><path d="M10 22v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#111" stroke-width="5"/><rect x="4" y="21" width="32" height="25" rx="4" fill="#FFD84D" stroke="#111" stroke-width="4"/><circle cx="20" cy="33" r="4" fill="#111"/></svg>`;
function render5(add){c4bg(add,'navy');
  [0,1].forEach(k=>{const r0=k*2,c=PU[r0].c,x=30+k*785,y=140,w=755,h=610,nm=S.dopen.includes(r0),rot=k?1:-1;
    add(`<div class="c4p" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${C4TINT[c]};transform:rotate(${rot*.6}deg)"><div class="in">
      <div style="position:absolute;left:0;right:0;top:0;height:64px;background:#111;color:#FFD84D;font:400 40px/64px Bangers,Impact,sans-serif;letter-spacing:3px;padding-left:24px">CREW PROFILE #${k+1}</div>
      <div style="position:absolute;left:24px;top:88px;width:300px;height:340px;background:#fff;border:5px solid #111;overflow:hidden">
        <img src="${EXPR_DIR}${c}_${nm?'happy':'neutral'}.png" alt="" style="position:absolute;inset:6%;width:88%;height:88%;object-fit:contain;${nm?'':'filter:brightness(0);opacity:.8'}">
        ${nm?'':`<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:400 170px Bangers,Impact,sans-serif;color:#FFD84D;-webkit-text-stroke:4px #111">?</div>`}</div></div></div>`);
    [r0,r0+1].forEach(r=>{const p=PU[r],open=S.dopen.includes(r),cur=!open&&S.dr===r,ready=cur&&S.dsaid,ry=p.f==='name'?y+90:y+260,rh=p.f==='name'?150:330,rx=x+350,rw=380;
      const lab=`<div style="position:absolute;left:14px;top:8px;font:400 30px Bangers,Impact,sans-serif;letter-spacing:2px;color:#555">${p.f==='name'?'NAME':'FROM'}</div>`;
      let body;
      if(open)body=p.f==='name'?`<div style="position:absolute;left:0;right:0;top:44px;text-align:center;font:400 72px Permanent Marker,'Comic Neue',sans-serif;color:#111">${T(CH[c].name)}</div>`:
        `<div style="position:absolute;left:30px;right:30px;top:46px;height:210px">${C4PLACE[p.p]}</div><div style="position:absolute;left:0;right:0;bottom:10px;text-align:center;font:400 46px Permanent Marker,'Comic Neue',sans-serif">${T(p.p)}</div>`;
      else body=(p.clue?`<div style="position:absolute;left:60px;right:60px;top:48px;height:160px;opacity:.55">${C4PLACE[p.p]}</div><div style="position:absolute;right:22px;top:40px;font:400 30px Bangers,Impact,sans-serif;background:#EF8A68;border:3px solid #111;padding:0 10px;transform:rotate(6deg)">CLUE</div>`:'')+
        `<div style="position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;gap:12px;font:800 ${p.say.length>20?28:32}px/1.1 Nunito,system-ui,sans-serif;color:#16223F">${PU_LOCK}<span>${ready?'TAP TO UNLOCK!':'Ask: "'+T(p.say)+'"'}</span></div>`;
      add(`<div id="d${r}" data-act="d:${r}" style="position:absolute;z-index:6;left:${rx}px;top:${ry}px;width:${rw}px;height:${rh}px;box-sizing:border-box;cursor:pointer;background:${open?'#fff':ready?'#FFF3B8':'#F3F3F3'};border:5px ${open?'solid':'dashed'} #111;border-radius:10px;${cur?'box-shadow:0 0 0 7px #EF8A68,6px 6px 0 #111;':'box-shadow:6px 6px 0 #111;'}">${lab}${body}</div>`);});
    const last=[r0+1,r0].find(r=>S.dopen.includes(r));
    if(last!=null)add(`<div class="bbb r" style="left:${x+40}px;top:${y+470}px;font-size:36px;--tx:150px">${T(PU[last].ans)}</div>`);});
  add(bbStars(S.stars,4,800-4*39,785));}
function render6(add){c4bg(add,'paper');
  add(c4pan(30,140,1000,600,c4fig('nell','talk',380,590,520)+`<div style="position:absolute;left:40px;top:300px;width:280px;height:205px;transform:rotate(-5deg)">${C4PLACE.London}</div>`,{bg:'#D8EFFA',dots:1,cap:'You meet Nell.'}));
  SP.talk.replies.forEach((r,i)=>{const k='r_'+i;if(S.lit===k)add(bbLit(k,520,180,{t:r[1],fs:38,tx:60}));});
  add(c4sfx('YOUR TURN!',1110,170,{rot:-4,fs:70,col:'#EF8A68'}));
  add(c4you(1090,290,'',{fs:120,tx:80,w:440,h:240}));
  add(c4say(SP.talk.strip));}
function recapStage(add){c4bg(add,'paper');
  add(c4pan(30,140,640,440,c4grpOn('all',628,428,1.15)));
  add(c4sfx('LOOK WHAT YOU CAN DO!',40,610,{fs:52,rot:-2}));
  SP.recap.items.forEach((t,i)=>add(`<div class="bbb${S.rk===t?' on':''}" style="left:${710+(i%2)*40}px;top:${150+i*118}px;font-size:38px;cursor:pointer;white-space:nowrap" data-act="rk:${T(t)}">${T(t).replace(/___/g,GAP)}</div>`));
  recapBadgesB(add,1180,150,390);}
function renderSlide(n,add){({1:render1,2:render2,3:render3,4:render4,5:render5,6:render6})[n](add);}
function bbQ(){const q=b2xQ(SP);if(q&&q.t==='Tap the card!')q.t='Tap the box to unlock!';return q;}
function afterRender(n){c4After(n);}
function onAct(a){const n=SLIDES[S.slide].n,p=String(a.v).split(':');
  if(n===2&&p[0]==='c'){set({cur:p[1]});return;}
  if(n===4&&p[0]==='s'){set({sel:[p[1]]});return;}
  if(n===7&&p[0]==='rk'){set({rk:p.slice(1).join(':')});return;}
  b2xAct(SP,a);}
function onDone(m){}
function stepsFor0(n,c,N){
  if(n===1)return[{l:'Play the lines',btns:chipBtns([['june','s1_0'],['nell','s1_1']])}];
  if(n===4)return[{l:'Play the line',btns:chipBtns([['mj','d3_0']])}];
  if(n===5)return b2xSteps(SP,n).map(r=>Object.assign({},r,{l:String(r.l).replace(/the card/g,'the box')})).concat([]);
  return b2xSteps(SP,n);}
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]||'mj'));}
