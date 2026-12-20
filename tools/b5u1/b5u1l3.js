// SEARCH: An interactive online English lesson for older beginners (Book 5, comic style): How are you? I'm great, thanks. I'm tired. What's wrong? That's great! That's too bad. The crew arrive after a busy day in different moods, comics about good and bad news, a How's the Crew speaking game, a check-in-with-a-friend chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 5 Unit 1 Lesson 3 "How Are You Today?" (Jaypee's brief, 2026-12-19). Tired face: no tired expression on the sheets yet (see FUTURE-ASSETS).
const SP={id:'b5u1l3',title:"How Are You Today?",num:3,
 goal:"How are you? / I'm great, thanks. / I'm tired. / What's wrong? / That's great! / That's too bad.",frames:['How are you?',"I'm great, thanks.","I'm tired.","What's wrong?","That's great!","That's too bad."],
 words:[{k:'great',t:"I'm great, thanks."},{k:'tired',t:"I'm tired."}],
 s1:{line:'A different kind of day. How are they?',bub:[['lucy','How are you?'],['mark',"I'm great, thanks!",'excited'],['mj',"I'm tired."]]},
 dia:{line:"Read the comic. What's wrong?",panels:[
  {lines:[['nell','How are you, MJ?']]},{lines:[['mj',"I'm tired."]]},{lines:[['nell',"What's wrong?"]]}]},
 prac:{line:'Good news or bad news? React!',items:[],pills:["That's great!","That's too bad."]},
 game:{name:"How's the Crew?",line:'Ask, then open the card. Then react!',ask:'How are you?',done:'You checked in with the crew!',w:340,h:500,fs:28,
  rounds:[
   {c:'june',name:'June',before:{html:()=>c4card([['june','neutral']],'Ask June.')},after:{html:()=>c4card([['june','laughing']],"June: I'm great, thanks!",{sfx:'HA!'})},say:'How are you?',lab:"→ That's great!"},
   {c:'mj',name:'MJ',before:{html:()=>c4card([['mj','neutral']],'Ask MJ.')},after:{html:()=>c4card([['mj','tired']],"MJ: I'm tired.",{sfx:'YAWN'})},say:'How are you?',lab:"→ What's wrong? / That's too bad."},
   {c:'nell',name:'Nell',before:{html:()=>c4card([['nell','neutral']],'Ask Nell.')},after:{html:()=>c4card([['nell','excited']],'Nell: I have new headphones!')},say:'How are you?',lab:"→ That's great!"},
   {c:'lucy',name:'Lucy',before:{html:()=>c4card([['lucy','neutral']],'Ask Lucy.')},after:{html:()=>c4card([['lucy','worried']],"Lucy: It's raining. No park today.")},say:'How are you?',lab:"→ That's too bad."}]},
 talk:{line:'Your friend has arrived. Ask how they are!',strip:['How are you?',"I'm great, thanks.","I'm tired.","What's wrong?","That's great!","That's too bad."],
  replies:[['june',"Hi! I'm great, thanks!"],['june',"I'm tired."],['june','I have a new skateboard!'],['june','How are you?']]},
 recap:{ask:'How are you today?',items:['How are you?',"I'm great, thanks.","I'm tired.","What's wrong?","That's great!","That's too bad."],pills:[],badges:['Said how they feel','Asked "How are you?"','Asked "What\'s wrong?"','Reacted kindly']},
 skills:['Answers "How are you?" with a feeling statement','Uses "I\'m great, thanks" or "I\'m tired"','Understands and asks "What\'s wrong?" in context','Uses "That\'s great!" appropriately','Uses "That\'s too bad" appropriately'],
 notes:{
  1:{say:'Read Lucy: "How are you?", Mark: "I\'m great, thanks!", MJ: "I\'m tired." Ask: "Who is great? Who is tired?"',does:'Says a feeling, theirs or a character\'s.',tips:['The child can talk about a character instead of themselves.']},
  2:{say:'Read each phrase with the face and voice that fit. Ask "How are you?" and pause.',does:'Says "I\'m great, thanks." or "I\'m tired."',tips:['Other feelings ("I\'m OK") are fine: accept, then keep practice on great / tired.','No feelings word list.']},
  3:{say:'Read the three panels. Then you are Nell: "How are you?" The child answers "I\'m tired." Then the child asks you "What\'s wrong?"',does:'Answers "I\'m tired." and asks "What\'s wrong?"',tips:['"What\'s wrong?" is a kind question. Never ask the child to explain why.']},
  4:{say:'Read Mark\'s news, then June\'s. Model the reactions. Then say your own little news ("I have a new phone!" / "My bike is broken.") and let the child react.',does:'Says "That\'s great!" or "That\'s too bad."',tips:['Never score a click: the child says the reaction.']},
  5:{say:'The child asks "How are you?" first; then open the card and read the friend\'s answer. The child reacts: "That\'s great!" / "That\'s too bad." (MJ: "What\'s wrong?")',does:'Asks, then reacts to the answer.',tips:['Two or three rounds is enough.']},
  6:{say:'Read: "Your friend has arrived. Ask how they are." Answer as June with a reply button, or as yourself. Offer a second situation if there is time.',does:'Asks, answers and reacts in a short chat.',tips:['Check the meaning: did they react to the news, not just repeat?']},
  7:{say:'Read the recap. Praise one thing: "You asked a follow-up question." "You were kind to MJ."',does:'Says one phrase, then goodbye.'}},
};
const _M=b2xMake(SP);
const {LESSON,LINES,LINE_ORDER,SHARED_FROM,STORY_SLIDE,FACE0,SLIDES,SKILLS,WORD_LIST,GUIDE,RECAP,RECAP_STEPS,BB_TYPE,BB_INIT,G}=_M;
const CAST={};for(let i=0;i<9;i++)CAST[i]=['mj']; // engine needs one speaker; its figures are hidden in Book 5 (comic art is drawn by the slides)
const STATE0=()=>Object.assign(_M.STATE0(),{active:'mj',expr:{}});
SLIDES.forEach(s=>{if(s.n===3)s.type='story';if(s.n===2)s.line='Listen and say. How are you?';});
LINES.n4a={t:'We won the game!',f:'excited'};LINES.n4b={t:"That's great!",f:'happy'};LINES.n4c={t:"It's raining. No football today.",f:'worried'};LINES.n4d={t:"That's too bad.",f:'happy'};
const ZZZ=(x,y)=>c4sfx('Z z z',x,y,{fs:54,rot:-12,col:'#B58AE6'});
function render1(add){c4bg(add,'paper');
  add(c4pan(40,140,740,730,c4fig('lucy','talk',20,720,500)+c4fig('mark','cheer',330,720,560),{bg:'#FFE7C2',dots:1,num:1,rot:-1}));
  add(c4pan(820,140,740,730,c4head('mj','tired',120,220,500),{bg:'#E0EAF8',dots:1,num:2,rot:1}));
  add(c4sfx('GREAT!',540,170,{rot:8}));add(ZZZ(1340,220));
  add(bbLit('s1_0',80,200,{t:LINES.s1_0.t,fs:40,tx:60}));
  add(bbLit('s1_1',300,290,{t:LINES.s1_1.t,fs:40,tx:200}));
  add(bbLit('s1_2',880,200,{t:LINES.s1_2.t,fs:48,tx:160}));}
function render2(add){c4bg(add,'paper');
  const B=[['great',[['mark','excited'],['june','laughing'],['nell','happy']],'#FFE7C2'],['tired',[['mj','tired']],'#E0EAF8']];
  B.forEach(([k,H,bg],i)=>{const x=40+i*780,on=S.cur===k;
    add(`<div class="c4p c4dots" style="left:${x}px;top:150px;width:740px;height:470px;background-color:${bg};cursor:pointer;${on?'box-shadow:0 0 0 8px #EF8A68,8px 8px 0 #111':''}" data-act="c:${k}"><div class="in">${H.map(([c,e],j)=>`<img src="${EXPR_DIR}${c}_${c4e(c,e)}.png" alt="" style="position:absolute;bottom:0;height:${H.length>1?300:420}px;left:${H.length>1?20+j*240:200}px">`).join('')}</div></div>`);
    add(bbBub('w_'+k,x+(i?60:200),170,{t:LINES['w_'+k].t,fs:46,tx:120,cls:on?'on':''}));});
  add(ZZZ(1400,260));
  add(c4pills(['How are you?','→',"I'm great, thanks.","I'm tired."],680,48,22));}
function render3(add){c4bg(add,'paper');
  add(c4pan(30,140,500,600,c4head('nell','happy',60,160,420),{num:1,rot:-1,bg:'#D8EFFA',dots:1}));
  add(c4pan(550,140,500,600,c4head('mj','tired',40,140,430),{num:2,bg:'#E0EAF8',dots:1}));
  add(c4pan(1070,140,500,600,c4head('nell','worried',60,160,420),{num:3,rot:1,bg:'#D8EFFA',dots:1}));
  add(ZZZ(900,190));
  add(bbLit('d0_0',70,560,{t:LINES.d0_0.t,fs:40,tx:80}));
  add(bbLit('d1_0',640,580,{t:LINES.d1_0.t,fs:44,tx:80}));
  add(bbLit('d2_0',1120,580,{t:LINES.d2_0.t,fs:44,tx:80}));
  add(c4pills(['How are you?','→',"I'm tired.",'→',"What's wrong?"],775,40,18));}
function render4(add){c4bg(add,'grid');
  add(c4pan(30,140,760,560,c4fig('mark','cheer',60,550,460)+c4head('june','happy',450,250,300),{bg:'#FFE7C2',dots:1,num:1,rot:-1}));
  add(c4pan(810,140,760,560,c4head('june','worried',40,230,320)+c4head('lucy','kind',380,250,300,{flip:1})+`<svg viewBox="0 0 200 120" style="position:absolute;left:420px;top:125px;width:200px" aria-hidden="true"><path d="M40 80q-30 0-30-24t30-24q8-24 40-24t44 22q36-4 40 26q0 24-30 24z" fill="#B9C3D1" stroke="#111" stroke-width="5"/><path d="M50 96l-8 16M90 96l-8 16M130 96l-8 16" stroke="#3D8FD9" stroke-width="6" stroke-linecap="round"/></svg>`,{bg:'#E0EAF8',dots:1,num:2,rot:1}));
  add(c4sfx('YES!',250,300,{rot:-8}));
  add(bbLit('n4a',60,180,{t:LINES.n4a.t,fs:38,tx:60}));
  add(bbLit('n4b',480,430,{t:LINES.n4b.t,fs:38,r:1,tx:60}));
  add(bbLit('n4c',840,170,{t:LINES.n4c.t,fs:34,tx:60}));
  add(bbLit('n4d',1230,440,{t:LINES.n4d.t,fs:38,r:1,tx:60}));
  add(c4pills(["That's great!","That's too bad."],760,52,60));}
function render5(add){c4bg(add,'navy');gameCards(add,G,{w:SP.game.w,h:SP.game.h,fs:SP.game.fs,y:150});}
function render6(add){c4bg(add,'paper');
  add(c4pan(30,140,1000,600,c4fig('june','stand',380,590,520)+c4fig('lucy','listen',700,590,480),{bg:'#D8EFFA',dots:1,cap:'June arrives.'}));
  SP.talk.replies.forEach((r,i)=>{const k='r_'+i;if(S.lit===k)add(bbLit(k,140,180,{t:r[1],fs:38,tx:280}));});
  add(c4sfx('YOUR TURN!',1110,170,{rot:-4,fs:70,col:'#EF8A68'}));
  add(c4you(1090,290,'',{fs:120,tx:80,w:440,h:240}));
  add(c4say(SP.talk.strip));}
function recapStage(add){c4bg(add,'paper');
  add(c4pan(30,140,640,440,c4grpOn('all',628,428,1.15)));
  add(c4sfx('LOOK WHAT YOU CAN DO!',40,610,{fs:52,rot:-2}));
  SP.recap.items.forEach((t,i)=>add(`<div class="bbb${S.rk===t?' on':''}" style="left:${710+(i%2)*40}px;top:${140+i*102}px;font-size:36px;cursor:pointer;white-space:nowrap;padding:8px 22px" data-act="rk:${T(t)}">${T(t)}</div>`));
  recapBadgesB(add,1180,150,390);}
function renderSlide(n,add){({1:render1,2:render2,3:render3,4:render4,5:render5,6:render6})[n](add);}
function bbQ(){return b2xQ(SP);}
function afterRender(n){c4After(n);}
function onAct(a){const n=SLIDES[S.slide].n,p=String(a.v).split(':');
  if(n===2&&p[0]==='c'){set({cur:p[1]});return;}
  if(n===7&&p[0]==='rk'){set({rk:p.slice(1).join(':')});return;}
  b2xAct(SP,a);}
function onDone(m){}
function stepsFor0(n,c,N){
  if(n===1)return[{l:'Play the lines',btns:chipBtns([['lucy','s1_0'],['mark','s1_1'],['mj','s1_2']])}];
  if(n===4)return[{l:'Play the comic',btns:chipBtns([['mark','n4a'],['june','n4b'],['june','n4c'],['lucy','n4d']])}];
  return b2xSteps(SP,n);}
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]||'mj'));}
