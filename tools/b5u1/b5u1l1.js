// SEARCH: An interactive online English lesson for older beginners (Book 5, comic style): Hi, I'm ___. What's your name? Nice to meet you. This is ___. The crew MJ, Mark, Nell, June and Lucy meet the student after school, a comic about meeting someone new, an Introduce the Crew speaking game, a join-the-crew chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 5 Unit 1 Lesson 1 "Hello, I'm..." (Jaypee's brief, 2026-12-19). Comic look (tools/b5_comic.js), Teacher Reads, 9 slides = cover + 7 stages + goodbye.
const SP={id:'b5u1l1',title:"Hello, I'm...",num:1,
 goal:"Hi. I'm ___. / What's your name? / Nice to meet you. / This is ___.",frames:["Hi. I'm ___.","What's your name?","Nice to meet you.","This is ___."],
 words:ORDER.map(c=>({k:c,t:`I'm ${CH[c].name}.`})),
 s1:{line:'Meet the crew! Say hello.',bub:[['mj','Hi!',230,190]]},
 dia:{line:'Read the comic. Who says what?',panels:[
  {lines:[['mj',"Hi. I'm MJ. What's your name?"]]},{lines:[['mark',"I'm Mark."]]},{lines:[['mj','Nice to meet you.']]}]},
 prac:{line:'Introduce a friend: "This is ___."',items:[],pills:['This is ___.']},
 game:{name:'Fill the Bubble',line:'Say your line, then tap your bubble!',ask:'What do you say?',done:'You met the crew!',w:340,h:500,fs:28,
  rounds:[
   {c:'june',name:'June',before:{html:()=>c4card([['june','happy']],"June: Hi! What's your name?")},after:{html:()=>c4card([['june','laughing']],'June: Nice to meet you!',{sfx:'COOL!'})},say:"I'm ___.",lab:'You said your name!'},
   {c:'lucy',name:'Lucy',before:{html:()=>c4card([['lucy','neutral']],'Ask her name.')},after:{html:()=>c4card([['lucy','happy']],"Lucy: I'm Lucy.")},say:"What's your name?",lab:'You asked her name!'},
   {c:'nell',name:'Nell + Mark',before:{html:()=>c4card([['nell','neutral'],['mark','happy']],'Introduce Mark to Nell.')},after:{html:()=>c4card([['nell','happy'],['mark','laughing']],'Nell: Hi, Mark!')},say:'Nell, this is Mark.',lab:'You introduced Mark!'},
   {c:'mark',name:'Mark',before:{html:()=>c4card([['mark','happy']],"Mark: Hi! I'm Mark.")},after:{html:()=>c4card([['mark','excited']],'Mark: Nice to meet you!',{sfx:'YES!'})},say:'Nice to meet you.',lab:'Nice to meet you!'}]},
 talk:{line:'Join the crew! What would you say?',strip:["Hi! I'm ___.","What's your name?","Nice to meet you.","This is ___."],
  replies:[['mj',"Hi! I'm MJ. What's your name?"],['june','Nice to meet you!'],['lucy',"Hi! I'm Lucy."],['nell',"This is Mark."]]},
 recap:{ask:'Say one thing from today.',items:['Hi.',"I'm ___.","What's your name?",'Nice to meet you.','This is ___.'],pills:[],badges:['Said hi and their name','Asked "What\'s your name?"','Said "Nice to meet you."','Introduced a friend']},
 skills:['Greets someone appropriately','Says their own name using "I\'m ___"','Asks "What\'s your name?"','Responds with "Nice to meet you"','Introduces another person using "This is ___"'],
 notes:{
  1:{say:'Read MJ\'s bubble: "Hi!" Then: "We\'re meeting the crew. Let\'s say hello." Invite the child to greet one friend.',does:'Says "Hi" or "Hello". If ready: "I\'m ___."',tips:['Low pressure: no need to learn all five names today.']},
  2:{say:'Read each friend: "I\'m MJ." "I\'m Mark."… Then ask "What\'s your name?" and pause. The child can then ask one friend "What\'s your name?"',does:'Says "I\'m ___." and asks one friend.',tips:['A name alone is fine: recast it, "I\'m Alex. Nice to meet you."','Not a name test: no matching or quizzing.']},
  3:{say:'Read the three panels, changing your voice for MJ and Mark. Then do it with the child: you are MJ, the child answers. Swap if ready.',does:'Answers "I\'m ___." and says "Nice to meet you."',tips:['If they say only "Nice", recast the whole phrase and invite another try.']},
  4:{say:'Read June: "Nell, this is Lucy." and Nell: "Hi, Lucy!" Then tap two friends on the right: the child introduces one to the other.',does:'Says "This is ___." and greets the friend.',tips:['Pointing is understanding: model "This is ___." and invite them to say it.']},
  5:{say:'Comic strip: the child writes the comic by speaking. Read the friend\'s bubble and the yellow caption. The child says their line, you unlock, they tap their bubble and the words appear.',does:'Says their name, asks a name, introduces a friend, says "Nice to meet you."',rules:'Rule: say it first. A tap alone does nothing.',br:[['Says it','Unlock, the child taps the bubble. Star!'],['Taps first','The bubble shakes. Read the caption again.'],['Stuck','Model once, they try again.']],tips:['Their name goes into panel 1 (type it at the top of this panel).','Want their exact words? Use the text box on the bubble.']},
  6:{say:'Read only: "You are meeting the crew. What would you say?" Then follow the child. Tap a friend\'s reply only when it helps.',does:'Starts the chat, says their name, asks a name, introduces a friend.',tips:['They can be themselves or a pretend person.','Assess communication, not a fixed order.']},
  7:{say:'Read the recap phrases. Give one specific comment: "You introduced yourself." "You asked Mark his name." Light what they did.',does:'Says one phrase again, then goodbye.'}},
};
const _M=b2xMake(SP);
const {LESSON,LINES,LINE_ORDER,SHARED_FROM,STORY_SLIDE,FACE0,SLIDES,SKILLS,WORD_LIST,GUIDE,RECAP,RECAP_STEPS,BB_TYPE,BB_INIT,G}=_M;
const CAST={};for(let i=0;i<9;i++)CAST[i]=['mj']; // engine needs one speaker; its figures are hidden in Book 5 (comic art is drawn by the slides)
const STATE0=()=>Object.assign(_M.STATE0(),{active:'mj',expr:{}});
SLIDES.forEach(s=>{if(s.n===3)s.type='story';if(s.n===2)s.line='Meet the crew. Say your name!';});
function render1(add){c4bg(add,'paper');
  add(c4pan(40,140,1520,730,c4grpOn('all',1508,718,1.05),{cap:'After school…'}));
  add(bbLit('s1_0',150,330,{t:LINES.s1_0.t,fs:54,tx:60}));
  add(c4sfx('NEW FRIEND?',1180,170,{rot:6,fs:64}));
  add(c4you(1180,700,"Hi! I'm ___.",{fs:44,tx:260}));}
function render2(add){c4bg(add,'paper');
  ORDER.forEach((c,i)=>{const x=36+i*312,on=S.cur===c;
    add(`<div class="c4p" style="left:${x}px;top:150px;width:290px;height:400px;cursor:pointer;${on?'box-shadow:0 0 0 8px #EF8A68,8px 8px 0 #111':''}" data-act="c:${c}"><div class="in">${c4thumbBox(c)}</div></div>`);
    add(c4tag(c,x+12,128));
    add(bbBub('w_'+c,x+20,470,{t:LINES['w_'+c].t,fs:38,tx:110,cls:on?'on':''}));});
  add(c4pills(["What's your name?",'→',"I'm ___."],700,52));}
function render3(add){c4bg(add,'paper');
  add(c4pan(30,140,500,600,c4grpOn('mj',488,588,1.7),{num:1,rot:-1}));
  add(c4pan(550,140,500,600,c4grpOn('mark',488,588,1.7),{num:2}));
  add(c4pan(1070,140,500,600,c4head('mj','happy',-10,250,290)+c4head('mark','happy',230,240,300,{flip:1}),{num:3,rot:1,bg:'#BFE3F5',dots:1}));
  add(bbLit('d0_0',60,470,{t:LINES.d0_0.t,fs:36,tx:80}));
  add(bbLit('d1_0',640,500,{t:LINES.d1_0.t,fs:40,tx:80}));
  add(bbLit('d2_0',1110,190,{t:LINES.d2_0.t,fs:40,tx:80}));
  add(c4pills(["What's your name?",'→',"I'm ___.",'→','Nice to meet you.'],775,40,18));}
function render4(add){c4bg(add,'grid');
  add(c4pan(30,140,860,620,c4fig('june','point',40,600,470)+c4fig('lucy','wave',330,600,450)+c4fig('nell','stand',600,600,460),{bg:'#D8EFFA',dots:1}));
  add(bbLit('d3_0',60,170,{t:'Nell, this is Lucy.',fs:38,tx:70}));
  add(bbLit('d3_1',560,240,{t:'Hi, Lucy!',fs:40,r:1,tx:60}));
  add(`<div style="position:absolute;left:930px;top:140px;font:400 44px Bangers,Impact,sans-serif;letter-spacing:2px;color:#16223F;z-index:5">YOUR TURN: TAP TWO FRIENDS</div>`);
  ORDER.forEach((c,i)=>{const x=930+(i%3)*215,y=200+Math.floor(i/3)*250,on=S.sel.includes(c);
    add(pcardB(x,y,195,225,c4headBox(c,'happy'),{t:CH[c].name,on,act:'s:'+c,fs:30}));});
  const [a,b]=S.sel;add(c4pills([a&&b?`${CH[b].name}, this is ${CH[a].name}.`:'This is ___.'],790,50));}
// ---- Game: FILL THE BUBBLE (Marc 2026-12-20: varied games). A 4-panel comic; the student's bubble in each panel is empty.
// The student says the line, the teacher unlocks it, the student taps the bubble and their words appear: they "write" the comic.
const FB=[
 {c:'june',cap:'Tell June your name.',said:"I'm ___.",them:[['june',"Hi! What's your name?",'happy']],sfx:'COOL!'},
 {c:'lucy',cap:'Ask her name.',said:"What's your name?",them:[],after:[['lucy',"I'm Lucy.",'happy']]},
 {c:'nell',cap:'Introduce Mark to Nell.',said:'Nell, this is Mark.',them:[],after:[['nell','Hi, Mark!','happy']],two:'mark'},
 {c:'mark',cap:'Answer Mark.',said:'Nice to meet you.',them:[['mark',"Hi! I'm Mark.",'happy']],sfx:'YES!'}];
function fbYou(i){const t=FB[i].said,nm=(S.name||'').trim();return t==="I'm ___."&&nm?`I'm ${nm}.`:t;}
function render5(add){c4bg(add,'paper');
  FB.forEach((p,i)=>{const x=30+i*392,y=140,w=370,h=600,open=S.dopen.includes(i),cur=!open&&S.dr===i,ready=cur&&S.dsaid;
    const e=open?(p.c==='lucy'||p.c==='nell'?'happy':'laughing'):(p.them.length?'happy':'neutral');
    const art=p.two?c4head(p.c,open?'happy':'neutral',-30,210,260)+c4head(p.two,'happy',150,190,260,{flip:1}):c4head(p.c,e,20,170,330);
    add(c4pan(x,y,w,h,art,{num:i+1,rot:[-1,1,-1,1][i],bg:['#FFF3B8','#FDE3EE','#E0EAF8','#FFE0DC'][i],dots:1}));
    if(cur)add(`<div style="position:absolute;left:${x-6}px;top:${y-6}px;width:${w+12}px;height:${h+12}px;z-index:1;box-shadow:0 0 0 8px #EF8A68;transform:rotate(${[-1,1,-1,1][i]}deg)"></div>`);
    add(c4cap(p.cap,x+50,y+12,{rot:-1}));
    p.them.concat(open&&p.after?p.after:[]).forEach(t=>add(`<div class="bbb" style="left:${x+24}px;top:${y+70}px;font-size:34px;--tx:70px;max-width:320px">${T(t[1])}</div>`));
    if(open&&p.sfx)add(c4sfx(p.sfx,x+220,y+170,{fs:50,rot:8}));
    // the student's bubble
    add(`<div id="d${i}" class="bbb ${open?'':'you '}r${ready?' on':''}" data-act="d:${i}" style="left:${x+16}px;top:${y+h-150}px;width:${w-32}px;height:110px;box-sizing:border-box;font-size:${open?(fbYou(i).length>16?30:36):56}px;cursor:pointer;--tx:60px;${open?'display:flex;align-items:center;justify-content:center;white-space:normal;text-align:center':''}">${open?T(fbYou(i)):ready?'TAP!':'…'}</div>`);
    if(!open)add(`<div style="position:absolute;left:${x+w-80}px;top:${y+h-182}px;z-index:8;font:400 28px Bangers,Impact,sans-serif;letter-spacing:1px;background:#111;color:#FFD84D;padding:2px 10px;transform:rotate(4deg)">YOU</div>`);});
  add(bbStars(S.stars,4,800-4*39,780));}
const R6={mj:[110,170],june:[560,190],lucy:[760,250],nell:[360,180]};
function render6(add){c4bg(add,'paper');
  add(c4pan(30,140,1000,600,c4grpOn('all',988,588,1.1),{cap:'The crew'}));
  SP.talk.replies.forEach((r,i)=>{const k='r_'+i;if(S.lit===k)add(bbLit(k,R6[r[0]][0],R6[r[0]][1],{t:r[1],fs:34,tx:60}));});
  add(c4sfx('YOUR TURN!',1110,170,{rot:-4,fs:70,col:'#EF8A68'}));
  add(c4you(1090,290,'',{fs:120,tx:80,w:440,h:240}));
  add(c4say(SP.talk.strip));}
function recapStage(add){c4bg(add,'paper');
  add(c4pan(30,140,640,440,c4grpOn('all',628,428,1.15)));
  add(c4sfx('LOOK WHAT YOU CAN DO!',40,610,{fs:52,rot:-2,col:'#FFD84D'}));
  SP.recap.items.forEach((t,i)=>add(`<div class="bbb${S.rk===t?' on':''}" style="left:${710+(i%2)*40}px;top:${150+i*118}px;font-size:38px;cursor:pointer;white-space:nowrap" data-act="rk:${T(t)}">${T(t).replace(/___/g,GAP)}</div>`));
  recapBadgesB(add,1180,150,390);}
function renderSlide(n,add){({1:render1,2:render2,3:render3,4:render4,5:render5,6:render6})[n](add);}
// Lines that are only in the comic on slide 4 (teacher reads them; the buttons light the bubbles).
LINES.d3_0={t:'Nell, this is Lucy.',f:'happy'};LINES.d3_1={t:'Hi, Lucy!',f:'happy'};
function bbQ(){const q=b2xQ(SP);if(q&&q.t==='Tap the card!')q.t='Tap your bubble!';return q;}
function afterRender(n){c4After(n);}
function onAct(a){const n=SLIDES[S.slide].n,p=String(a.v).split(':');
  if(n===2&&p[0]==='c'){set({cur:p[1]});return;}
  if(n===4&&p[0]==='s'){const k=p[1];set({sel:S.sel.includes(k)?S.sel.filter(x=>x!==k):S.sel.concat([k]).slice(-2)});return;}
  if(n===7&&p[0]==='rk'){set({rk:p.slice(1).join(':')});return;}
  b2xAct(SP,a);}
function onDone(m){}
function stepsFor0(n,c,N){
  if(n===1)return[{l:'Play the line',btns:[{t:'MJ: Hi!',on:S.lit==='s1_0',f:()=>sayL('mj','s1_0')}]}];
  if(n===4)return[{l:'Play the comic',btns:chipBtns([['june','d3_0'],['nell','d3_1']])},{l:'Clear the two friends',f:()=>set({sel:[]})}];
  if(n===5)return b2xSteps(SP,n).map(r=>Object.assign({},r,{l:String(r.l).replace(/the card/g,'the bubble')}));
  return b2xSteps(SP,n);}
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]||'mj'));}
