// Demo class, ages 12 to 13: "Who Took the Pizza?" with the comic crew. Places Books 5 to 7.
// Book 8 is never a demo result: it is about giving short talks, and its English is easier than Books 6 and 7.
const DM={id:"demo-12-13",title:"Who Took the Pizza?",ages:"Ages 12 to 13",books:['B5','B6','B7'],
 slides:[{title:'Welcome'},
  {title:'Say hi',type:'talk',line:'Meet the crew! Tell us about yourself.',step:'hi',min:3,hint:["I'm ___.","I'm from ___.",'I like ___.'],note:{ask:['"What\'s your name?"','"Where are you from?"','"What do you like?"'],stuck:'Say it about yourself first: "I like music. What do you like?"'}},
  {title:'Oh no!',type:'look',line:'Oh no! What happened?',look:1,min:2,note:{ask:['"What can you see? What happened?"'],sub:'Any idea is a good start. Then read what MJ says.',stuck:'Give two choices: "Is the box full or empty?"'}},
  {title:'Clue 1',type:'talk',line:'Clue 1: What did they do at five o\'clock?',step:'c1',min:3,hint:['He played ___.','She went to ___.','She watched ___.'],note:{ask:['"What did Mark do at five o\'clock?"'],sub:'Then ask about Nell and Lucy. Say "yesterday" if it helps.'}},
  {title:'Clue 2',type:'talk',line:'Clue 2: Tell the story. What happened?',step:'c2',min:4,hint:['First, MJ bought ___.','Then, they went ___ because ___.'],note:{ask:['"What happened first? And then?"','"Why did they go outside?"'],sub:'Let them talk. Do not correct every mistake.'}},
  {title:'Make a guess',type:'listen',line:'Who was it? Give a reason!',guess:1,min:3,note:{can:['Read each card. [name] says it after you:','"I think it was Mark because he was hungry."','This is the new thing they learn today.'],stuck:'Start with "I think it was Mark." Add the reason after.'}},
  {title:'Who was it?',type:'play',line:'Say your guess and why, then tap!',min:4,note:{can:['Ask: "Who took the pizza? Why?"','[name] gives a name and a reason.','Tap the button, then they tap that card.'],stuck:'Give a reason to finish: "I think it was June because he…"'}},
  {title:'Mystery solved',type:'look',line:'Mystery solved!',min:1,note:{ask:['"Were you surprised? Do you like dogs?"']}},
  {title:'Tell the story',type:'talk',line:'Tell the story to Mom or Dad!',min:3,note:{can:['Invite Mom or Dad to watch.','[name] tells the story with the pictures. The sentences are only there to help.'],stuck:'You say one picture, they say the next one.'}},
  {title:'The level'}],
 order:['hi','c1','c2'],
 steps:{hi:{name:'Say hi',book:'B5',from:'Start with Unit 1',ticks:['Says their name','Says where they are from','Says "I like ___."']},
  c1:{name:'Clue 1',book:'B5',from:'Start with Unit 2',ticks:['"He played soccer."','"She went to the park."','"She watched a movie."']},
  c2:{name:'Clue 2',book:'B6',ticks:['Tells it in order ("First… Then…")','Uses past words ("bought", "went")','Gives a reason ("because…")']}},
 pass:{book:'B7'},
 game:{pill:'I think it was ___ because ___.',fs:46,cards:[['mark','Mark'],['june','June'],['nell','Nell'],['lucy','Lucy'],['mj','MJ']].map(([c,t])=>({t,no:'Not me!',html:o=>`<div style="position:relative;width:196px;height:196px;margin:0 auto">${c4headBox(c,o?'laughing':'neutral')}${o?mark('no',[70,-4,34]):''}</div>`})).concat([{t:'Who is this?',html:()=>`<div style="width:190px;height:190px">${PAW}</div>`}])},
 draw:{
  0:add=>{add(`<div class="c4cover" style="z-index:8"><div class="c4rays"></div></div><img src="${A}logo-white.png" alt="Cleverspeak" style="position:absolute;left:70px;top:44px;height:92px;z-index:10">`);
   add(`<div class="c4ttl" style="left:70px;top:190px;z-index:11;font-size:120px">Who took<br>the pizza?</div><div style="position:absolute;left:84px;top:520px;z-index:11;color:#FFB199;font:700 44px ${F0}">Free demo class · Ages 12 to 13</div>`);
   add(`<div style="position:absolute;left:1000px;top:30px;width:420px;height:420px;z-index:10">${pizzaBox(0)}</div>`);
   [['mj','think',760,500],['mark','talk',930,510],['june','stand',1110,500],['lucy','listen',1270,500],['nell','arms',1420,505]].forEach(([c,p,x,h])=>add(c4fig(c,p,x,890,h*.92,{z:12})));},
  1:add=>{c4bg(add,'paper');
   add(c4fig('mj','talk',70,880,480));add(c4fig('mark','thumbs',400,880,480));add(c4fig('lucy','wave',730,880,470));
   add(bub("Hi! What's your name?",40,170,{tx:130}));add(bub('Where are you from?',330,285,{tx:150}));add(bub('What do you like?',600,165,{tx:200,fs:42}));
   add(badge('CREW PASS',["I'm","I'm from",'I like'],BB_STAR));},
  2:add=>{c4bg(add,'paper');
   add(c4pan(40,140,1520,730,c4fig('mj','think',90,700,500)+`<div style="position:absolute;left:540px;top:190px;width:480px;height:480px">${pizzaBox(1)}</div>`+c4fig('june','talk',1040,700,480)+c4fig('nell','arms',1280,700,490),{bg:'#D8EFFA',dots:1,cap:"Five thirty, at MJ's house…"}));
   add(bub('Hey! Who took my pizza?',130,235,{tx:120,fs:48}));add(c4sfx('EMPTY?!',1010,175,{rot:6,fs:76}));},
  3:add=>{c4bg(add,'paper');const h=S.hint?520:590;
   [['mark','ball','goal','#FFE0DC'],['nell','stand','park','#E0EAF8'],['lucy','listen','watch TV','#FDE3EE']].forEach(([c,p,k,bg],i)=>{const x=40+i*515;
    add(c4pan(x,160,490,h,c4fig(c,p,30,h+140,h+60)+(k==='goal'?`<div style="position:absolute;left:255px;top:${S.hint?120:160}px;width:210px;height:210px">${GOAL}</div>`:svgAt(k,235,S.hint?130:170,220)),{bg,num:i+1}));add(c4tag(c,x+330,140));
    add(`<div style="position:absolute;left:${x+375}px;top:${160+h-125}px;width:100px;height:100px;z-index:6">${CLOCK5}</div>`);});},
  4:add=>{c4bg(add,'paper');const h=S.hint?460:500,w=372;
   const P=[[c4fig('mj','cheer',0,h-6,h-120)+`<div style="position:absolute;left:180px;top:170px;width:180px;height:180px">${pizzaBox(0)}</div>`,'4:00','#FFF3B8'],
    [`<div style="position:absolute;left:200px;top:70px;width:150px;height:150px">${SUN}</div>`+c4fig('mark','ball',10,h-6,h-140)+c4fig('june','cheer',190,h-6,h-170),'4:30','#CFE9FF'],
    [`<div style="position:absolute;left:30px;top:90px;width:300px;height:300px">${pizzaBox(0)}</div>${qm(270,80,80)}`,'5:00','#E9E2F6'],
    [c4fig('mj','think',0,h-6,h-120)+`<div style="position:absolute;left:180px;top:190px;width:180px;height:180px">${pizzaBox(1)}</div>`,'5:30','#FFE0DC']];
   P.forEach(([html,t,bg],i)=>{const x=28+i*389;add(c4pan(x,170,w,h,html,{bg,num:i+1}));add(c4cap(t,x+66,182));});
   if(!S.hint)add(c4pills(['What happened?','→','Why?'],740,50));},
  5:add=>{c4bg(add,'grid');
   [['mark','he was hungry'],['june','he loves pizza'],['nell','she was near the box'],['lucy','she came back first']].forEach(([c,t],i)=>{const x=34+i*388;
    add(pcardB(x,150,366,450,`<div style="width:300px;height:300px">${c4headBox(c,['worried','laughing','thinking','surprised'][i])}</div>`,{t,fs:31}));add(c4tag(c,x+24,134));});
   add(PIL('I think it was ___ because ___.',680,64));},
  6:add=>{c4bg(add,'grid');drawGame(add);},
  7:add=>{add(`<div style="position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 62%,#FFE07A 0 10deg,#FFD24A 10deg 20deg)"></div>`);
   add(`<div style="position:absolute;left:560px;top:330px;width:500px;height:500px;z-index:4">${DOG}</div><div style="position:absolute;left:1010px;top:560px;width:230px;height:230px;z-index:5">${SLICE}</div>`);
   add(c4fig('mj','talk',150,880,560,{z:4}));add(c4fig('june','point',1290,880,540,{z:4,flip:1}));add(bub('It was my dog!',170,170,{tx:190,fs:60}));add(c4sfx('CRUNCH!',880,200,{rot:6,fs:110,col:'#fff'}));},
  8:add=>{c4bg(add,'paper');storyRow(add,[
    [`<div style="position:absolute;left:170px;top:90px;width:160px;height:160px">${pizzaBox(0)}</div><div style="position:absolute;left:0;bottom:0;width:190px;height:330px">${imgIn(A+'mj_cheer.png',0,20,330)}</div>`,'MJ bought ___.'],
    [`<div style="position:absolute;left:206px;top:10px;width:110px;height:110px">${SUN}</div>`+imgIn(A+'mark_ball.png',14,60,320)+imgIn(A+'june_cheer.png',160,90,290),'They went ___.'],
    [imgIn(A+'mj_think.png',4,40,330)+`<div style="position:absolute;left:160px;top:130px;width:170px;height:170px">${pizzaBox(1)}</div>`,'The box was ___.'],
    [`<div style="position:absolute;left:10px;top:70px;width:250px;height:250px">${DOG}</div>`+`<div style="position:absolute;left:215px;top:200px;width:110px;height:110px">${SLICE}</div>`,'It was ___!']],'#EAF3FB');add(PIL('What do you think of our story?',740,48));},
  9:add=>{add(certificate('Case closed!','Great job, Detective','../b1u1l1/assets/logo.png'));
   [['mj','cheer',0,310],['mark','thumbs',150,320],['nell','cheer',1290,315],['june','thumbs',1440,310]].forEach(([c,p,x,h])=>add(c4fig(c,p,x,880,h,{z:10})));}}};
const PZ='stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round"';
// An open pizza box: empty=1 leaves only crumbs.
const pizzaBox=e=>`<svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true"><path d="M30 14h140l10 80H20z" fill="#F3E3C6" ${PZ}/><text x="100" y="66" text-anchor="middle" font-family="Bangers,Impact,sans-serif" font-size="38" fill="#E5533A">PIZZA</text><path d="M20 94h160l10 88H10z" fill="#E1B77E" ${PZ}/><path d="M34 104h132l7 66H27z" fill="#F7EBD3" ${PZ}/>${e?`<g fill="#B5763A"><circle cx="70" cy="140" r="4"/><circle cx="92" cy="152" r="3"/><circle cx="126" cy="132" r="4"/><circle cx="140" cy="154" r="3"/><circle cx="106" cy="126" r="3"/></g><path d="M54 122q8 6 4 14" stroke="#E5533A" stroke-width="4" fill="none" stroke-linecap="round"/>`
 :`<ellipse cx="100" cy="137" rx="58" ry="29" fill="#D9883B" ${PZ}/><ellipse cx="100" cy="135" rx="47" ry="22" fill="#FFD24A" stroke="#1A1A1A" stroke-width="3"/><g fill="#E53935" stroke="#1A1A1A" stroke-width="2"><ellipse cx="78" cy="131" rx="9" ry="5"/><ellipse cx="106" cy="125" rx="9" ry="5"/><ellipse cx="123" cy="139" rx="9" ry="5"/><ellipse cx="94" cy="145" rx="9" ry="5"/></g>`}</svg>`;
const DOG=`<svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true"><path d="M150 150q34-10 30-46" fill="none" stroke="#1A1A1A" stroke-width="20" stroke-linecap="round"/><path d="M150 150q34-10 30-46" fill="none" stroke="#E1A04A" stroke-width="11" stroke-linecap="round"/><path d="M56 188q-8-74 44-78 58-2 58 78z" fill="#E1A04A" ${PZ}/><path d="M78 188q-2-46 22-48 24 2 22 48z" fill="#FFF3DC"/><path d="M50 188q0-16 16-16h12q12 0 12 16zM112 188q0-16 14-16h14q16 0 16 16z" fill="#E1A04A" ${PZ}/><path d="M46 62q2-48 54-48t54 48q2 56-54 56T46 62z" fill="#E1A04A" ${PZ}/><path d="M52 34q-32-8-34 34-2 34 18 34 18-4 18-40zM148 34q32-8 34 34 2 34-18 34-18-4-18-40z" fill="#8B5A2B" ${PZ}/><ellipse cx="100" cy="86" rx="33" ry="25" fill="#FFF3DC" ${PZ}/><path d="M90 92q10 26 20 0z" fill="#FF7A8A" stroke="#1A1A1A" stroke-width="4" stroke-linejoin="round"/><path d="M80 88q10 10 20 0 10 10 20 0" fill="none" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round"/><ellipse cx="100" cy="74" rx="11" ry="8" fill="#1A1A1A"/><circle cx="78" cy="52" r="8" fill="#1A1A1A"/><circle cx="122" cy="52" r="8" fill="#1A1A1A"/><circle cx="81" cy="49" r="2.6" fill="#fff"/><circle cx="125" cy="49" r="2.6" fill="#fff"/><path d="M70 122q30 12 60 0" fill="none" stroke="#E53935" stroke-width="10" stroke-linecap="round"/></svg>`;
const PAW=`<svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true"><g fill="#8B5A2B" ${PZ}><ellipse cx="100" cy="130" rx="44" ry="36"/><ellipse cx="46" cy="84" rx="18" ry="23"/><ellipse cx="80" cy="54" rx="18" ry="24"/><ellipse cx="120" cy="54" rx="18" ry="24"/><ellipse cx="154" cy="84" rx="18" ry="23"/></g></svg>`;
const GOAL=`<svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true"><path d="M20 160V50h160v110" fill="#fff" stroke="#1A1A1A" stroke-width="16" stroke-linejoin="round"/><path d="M20 160V50h160v110" fill="none" stroke="#fff" stroke-width="7"/><path d="M50 56v104M80 56v104M110 56v104M140 56v104M26 80h148M26 106h148M26 132h148" stroke="#8C97A6" stroke-width="3"/><path d="M6 164h188" stroke="#29965C" stroke-width="12" stroke-linecap="round"/></svg>`;
const SLICE=`<svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true"><path d="M100 184L30 56q70-34 140 0z" fill="#FFD24A" ${PZ}/><path d="M22 62q78-46 156 0l-8-24q-70-32-140 0z" fill="#D9883B" ${PZ}/><g fill="#E53935" stroke="#1A1A1A" stroke-width="4"><circle cx="82" cy="82" r="14"/><circle cx="124" cy="88" r="13"/><circle cx="100" cy="124" r="13"/></g></svg>`;
const SUN=`<svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true"><g stroke="#FF8C1A" stroke-width="12" stroke-linecap="round"><path d="M100 12v26M100 162v26M12 100h26M162 100h26M38 38l18 18M144 144l18 18M162 38l-18 18M38 162l18-18"/></g><circle cx="100" cy="100" r="48" fill="#FFD24A" ${PZ}/></svg>`;
const CLOCK5=`<svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true"><circle cx="100" cy="100" r="90" fill="#fff" stroke="#1A1A1A" stroke-width="10"/><g font-family="Fredoka,sans-serif" font-weight="700" font-size="34" text-anchor="middle" fill="#16223F"><text x="100" y="48">12</text><text x="168" y="112">3</text><text x="100" y="180">6</text><text x="34" y="112">9</text></g><path d="M100 100V44" stroke="#EF6A4C" stroke-width="9" stroke-linecap="round"/><path d="M100 100l22 40" stroke="#1A1A1A" stroke-width="12" stroke-linecap="round"/></svg>`;
