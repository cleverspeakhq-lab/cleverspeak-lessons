// Demo class, ages 8 to 11: "The Case of the Lost Camera" (Marc approved the mockup 2026-12-23). Places Books 1 to 4.
// Clue slides show the question only. The sentence starters are the hint, so "without help" means something.
const DM={id:"demo-8-11",title:"The Case of the Lost Camera",ages:"Ages 8 to 11",books:['B1','B2','B3','B4','B5'],
 slides:[{title:'Welcome'},
  {title:'Say hi',type:'talk',line:'Say hi to your new team!',step:'hi',min:3,hint:['My name is ___.',"I'm ___.",'I like ___.'],note:{ask:['"What\'s your name?"','"How old are you?"','"What do you like?"'],stuck:'Say it about yourself first: "I like pizza. What do you like?"'}},
  {title:'Oh no!',type:'look',line:'Oh no! What can you see?',look:1,min:2,note:{ask:['"What can you see?"'],sub:'Any word is a good start. Then read what Alex says.',stuck:'Point to something: "Is it a bed or a box?"'}},
  {title:'Clue 1',type:'talk',line:'Clue 1: What are they doing?',step:'c1',min:3,hint:["She's ___.","He's ___."],note:{ask:['"What is Isla doing?"'],sub:'Then ask about Leo and Zoe.'}},
  {title:'Clue 2',type:'talk',line:'Clue 2: Where were they yesterday?',step:'c2',min:3,hint:['She was at the ___.','He was at the ___.'],note:{ask:['"Where was Isla yesterday?"'],sub:'Only says "library"? Ask for the whole sentence.'}},
  {title:'Clue 3',type:'talk',line:'Clue 3: What did Alex do yesterday?',step:'c3',min:3,hint:['First, he visited ___.','Then, he played ___.'],note:{ask:['"What did Alex do yesterday?"'],sub:'Only for children who can do Clue 2.'}},
  {title:'Make a guess',type:'listen',line:'Where is the camera? Make a guess!',guess:1,min:3,note:{can:['Say each one. [name] says it after you:','"Maybe it\'s in the box."','This is the new thing they learn today.'],stuck:'Say it together, a little at a time.'}},
  {title:'Find the camera',type:'play',line:'Say your guess, then tap!',min:4,note:{can:['Ask: "Where is the camera?"','[name] says a guess: "Maybe it\'s in the box."','Tap the button, then they tap that card.'],stuck:'Give two choices: "In the box, or under the table?"'}},
  {title:'You found it!',type:'look',line:'You found it!',min:1,note:{ask:['"Where was the camera?"'],sub:'Look at Alex\'s back. He had it all the time!'}},
  {title:'Tell the story',type:'talk',line:'Tell the story to Mom or Dad!',min:3,note:{can:['Invite Mom or Dad to watch.','Point to each picture. [name] finishes the sentence.'],stuck:'Say it together. One word for each picture is fine.'}},
  {title:'The level'}],
 order:['hi','c1','c2','c3'],
 steps:{hi:{name:'Say hi',book:'B1',older:{age:10,book:'B5',from:'Start with Unit 1'},ticks:['Says their name','Says their age','Says "I like ___."']},
  c1:{name:'Clue 1',book:'B2',ticks:['"She\'s painting."','"He\'s reading."','"She\'s singing."']},
  c2:{name:'Clue 2',book:'B3',ticks:['"She was at the library."','"He was at the beach."','"She was at the park."']},
  c3:{name:'Clue 3',book:'B4',from:'Start with Unit 1',ticks:['"He visited the museum."','"He played basketball."','"He watched TV."']}},
 pass:{book:'B4',from:'Start with Unit 3'},
 game:{pill:"Maybe it's ___.",cards:[['table','under the table'],['shelf','on the shelf'],['box','in the box'],['sofa','behind the sofa'],['bed','under the bed'],['backpack','in the backpack']].map(([k,t])=>({t,html:o=>place(k,196,o?'no':'')}))},
 draw:{
  0:add=>{add(`<div class="cover" style="z-index:9"><img src="${A}logo-white.png" alt="" style="position:absolute;left:80px;top:44px;height:96px;width:auto;margin:0"></div>`);
  add(`<div style="position:absolute;left:80px;top:176px;z-index:10;color:#fff;font:700 112px/1.04 ${F0};text-align:left">The Case of<br>the Lost Camera</div><div style="position:absolute;left:84px;top:432px;z-index:10;color:#EF8A68;font:700 44px ${F0}">Free demo class · Ages 8 to 11</div>`);
  add(`<div style="position:absolute;left:1030px;top:120px;width:520px;height:520px;z-index:10">${svgAt('magnifier',0,0,560)}</div><div style="position:absolute;left:1136px;top:206px;width:210px;height:210px;z-index:11">${B2.svg('camera')}</div>`);
  [['isla','happy',90,320],['leo','happy',310,340],['zoe','happy',560,330],['alex','worried',800,340]].forEach(([c,e,x,h])=>add(im(face(c,e),x,870-h,h,{z:12})));},
  1:add=>{bbRoom(add,'#EAF3FB');
  [['isla',60,430,'happy'],['leo',330,460,'happy'],['zoe',640,450,'excited']].forEach(([c,x,h,e])=>add(im(face(c,e),x,850-h,h)));
  add(bub("Hi! What's your name?",40,160,{tx:110}));add(bub('How old are you?',330,268,{tx:90}));add(bub('What do you like?',600,160,{tx:130}));
  add(badge('DETECTIVE',['My name is','I am','I like']));},
  2:add=>{bbRoom(add,'#E6F2EC');
  add(prop('shelf',1010,330,390));add(prop('bed',610,440,380));add(prop('box',1390,600,170,{z:5}));add(prop('sball',1010,760,90,{z:5}));add(prop('guitar',1180,700,170,{z:5}));
  add(im(face('alex','worried'),130,330,520));add(bub('My camera is gone! Can you help me?',60,170,{tx:230}));
  add(thought('camera',440,330,150));},
  3:add=>{cork(add);const y=S.hint?176:200,w=460,h=S.hint?540:560;
  add(photo(60,y,w,h,imgIn(A+'isla_paint.png',70,24,390),'Isla',-2,1));
  add(photo(570,y+12,w,h,imgIn(face('leo','happy'),30,24,390)+svgAt('a_reading',206,90,190),'Leo',1.5,2));
  add(photo(1080,y,w,h,imgIn(face('zoe','excited'),40,30,390)+svgAt('a_singing',222,60,180),'Zoe',-1,3));},
  4:add=>{cork(add);const y=S.hint?176:200,w=460,h=S.hint?540:560;
  const P2=(c,k)=>svgAt(k,70,6,280)+`<div style="position:absolute;left:10px;bottom:10px;width:190px;height:190px">${fp(c,'happy',190,{x:0,y:0})}</div><div style="position:absolute;right:12px;bottom:14px;width:110px;height:110px">${B2.svg('yesterday')}</div>`;
  add(photo(60,y,w,h,P2('isla','library'),'Isla',-1.5,1));add(photo(570,y+12,w,h,P2('leo','beach'),'Leo',1.5,2));add(photo(1080,y,w,h,P2('zoe','park'),'Zoe',-1,3));},
  5:add=>{cork(add);const h2=!!S.hint,y=h2?180:200,w=450,h=h2?500:560;const kk=h2?.86:1;
  const P3=(k,cam,e)=>svgAt(k,150,20,256*kk)+`<img src="${face('alex',e)}" alt="" style="position:absolute;left:0;bottom:-4px;height:${350*kk}px">`+(cam?`<div style="position:absolute;right:22px;bottom:14px;width:${120*kk}px;height:${120*kk}px">${B2.svg('camera')}</div>`:qm(275,h2?262:300,h2?90:104));
  add(photo(60,y,w,h,P3('museum',1,'happy'),'First',-1.5,1));add(photo(575,y+10,w,h,P3('basketball',1,'excited'),'Then',1,2));add(photo(1090,y,w,h,P3('watch TV',0,'worried'),'After that',-1,3));},
  6:add=>{bbRoom(add,'#EAF3FB');
  [['box','in the box'],['table','under the table'],['shelf','on the shelf'],['sofa','behind the sofa']].forEach(([k,t],i)=>add(pcardB(36+i*386,146,366,440,place(k,300,'q'),{t,fs:42})));
  add(PIL("Maybe it's ___.",660,70));add(im(face('isla','happy'),110,610,270,{z:6}));add(im(face('leo','ok'),1320,605,275,{z:6}));},
  7:add=>{bbRoom(add,'#EAF3FB');drawGame(add);},
  8:add=>{add(`<div style="position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 62%,#FFE07A 0 10deg,#FFD24A 10deg 20deg)"></div>`);
  add(im(face('alex','excited'),260,300,570));add(prop('backpack',800,400,440));add(`<div style="position:absolute;left:880px;top:236px;width:280px;height:280px;z-index:2;transform:rotate(-8deg)">${B2.svg('camera')}</div>`);
  add(im(face('zoe','excited'),1270,440,430));add(bub('It was in my backpack!',420,170,{tx:80,fs:54}));},
  9:add=>{bbRoom(add,'#F4F0FF');
  const S9=[[imgIn(face('alex','worried'),10,20,330)+`<div style="position:absolute;right:14px;top:60px;width:130px;height:130px;opacity:.35">${B2.svg('camera')}</div>`+qm(228,170,80),'Alex lost ___.'],
   [svgAt('museum',150,10,170)+svgAt('basketball',160,190,150)+imgIn(face('alex','happy'),-10,90,280),'He went to ___.'],
   [svgAt('sofa',140,16,180)+svgAt('box',170,200,130)+`<div style="position:absolute;left:4px;bottom:10px;width:170px;height:250px">${B2.svg('magnifier')}</div>`,'We looked ___.'],
   [svgAt('backpack',130,120,210)+svgAt('camera',170,20,130)+imgIn(face('alex','excited'),-10,70,300),'It was ___!']];
  storyRow(add,S9);add(PIL('Do you like our story?',740,50));},
  10:add=>{add(certificate('Case closed!','Great job, Detective',A+'logo.png'));
  [['isla','happy',4,290],['leo','excited',146,300],['zoe','excited',1284,295],['alex','excited',1408,300]].forEach(([c,e,x,h])=>add(im(face(c,e),x,880-h,h,{z:10})));}}};
