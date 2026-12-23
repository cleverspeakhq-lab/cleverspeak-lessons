// Demo class, ages 5 to 7 (also 3 to 4): "Where Is Teddy?" Places Books 1 to 3. Pictures carry everything: the child does not need to read.
const DM={id:"demo-5-7",title:"Where Is Teddy?",ages:"Ages 5 to 7",books:['B1','B2','B3'],
 slides:[{title:'Welcome'},
  {title:'Say hi',type:'talk',line:'Say hi to Isla and Alex!',step:'hi',min:3,hint:["I'm ___.","I'm ___ years old.","I'm happy."],note:{ask:['"What\'s your name?"','"How old are you?"','"How are you?"'],stuck:'Wave and say it about yourself first: "I\'m happy! How are you?"'}},
  {title:'Oh no!',type:'look',line:'Oh no! What can you see?',look:1,min:2,note:{ask:['"What can you see?"'],sub:'Any word is a good start. Then say: "Isla is sad. Teddy is gone!"',stuck:'Point to something: "Is it a bed or a box?"'}},
  {title:'Clue 1',type:'talk',line:'Clue 1: What is it?',step:'c1',min:3,hint:["It's a ___.","It's red."],note:{ask:['"What is it?"','"What color is it?"'],sub:'One word is fine here: "ball", "red".'}},
  {title:'Clue 2',type:'talk',line:'Clue 2: What are they doing?',step:'c2',min:3,hint:["She's ___.","He's ___."],note:{ask:['"What is Isla doing?"'],sub:'Then ask about Leo and Zoe.'}},
  {title:'Make a guess',type:'listen',line:'Where is Teddy? Listen and say!',guess:1,min:3,note:{can:['Say each one. [name] says it after you:','"Is it in the box?"','This is the new thing they learn today.'],stuck:'Say it together and act it out with your hands.'}},
  {title:'Find Teddy',type:'play',line:'Say it, then tap!',min:4,note:{can:['Ask: "Where is Teddy?"','[name] says a guess: "Is it in the box?"','Tap the button, then they tap that card.'],stuck:'Give two choices: "In the box, or under the table?" Pointing and saying "box" is fine.'}},
  {title:'Hello, Teddy!',type:'look',line:'You found Teddy!',min:1,note:{ask:['"Is Isla happy now?"'],sub:'Clap and cheer together.'}},
  {title:'Tell the story',type:'talk',line:'Tell the story to Mom or Dad!',min:3,note:{can:['Invite Mom or Dad to watch.','Point to each picture. Start the sentence, and [name] finishes it.'],stuck:'Say it together. One word for each picture is fine.'}},
  {title:'The level'}],
 order:['hi','c1','c2'],
 steps:{hi:{name:'Say hi',book:'B1',from:'Start with Unit 1',ticks:['Says their name','Says their age','Says how they are ("I\'m happy.")']},
  c1:{name:'Clue 1',book:'B1',from:'Start with Unit 2',ticks:['Says "ball"','Says "car"','Says a color']},
  c2:{name:'Clue 2',book:'B2',ticks:['"She\'s painting."','"He\'s reading."','"She\'s singing."']}},
 pass:{book:'B3'},
 game:{pill:'Is it ___?',cards:[['table','under the table'],['shelf','on the shelf'],['box','in the box'],['sofa','behind the sofa'],['door','behind the door'],['bed','under the bed']].map(([k,t])=>({t,html:o=>place(k,196,o?'no':'')}))},
 draw:{
  0:add=>{add(`<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 30%,#2C4A85,#0E1838);z-index:8"></div><img src="${A}logo-white.png" alt="Cleverspeak" style="position:absolute;left:80px;top:44px;height:96px;z-index:10">`);
   add(`<div style="position:absolute;left:80px;top:200px;z-index:10;color:#fff;font:700 128px/1.04 ${F0}">Where Is<br>Teddy?</div><div style="position:absolute;left:84px;top:490px;z-index:10;color:#EF8A68;font:700 44px ${F0}">Free demo class · Ages 5 to 7</div>`);
   add(`<div style="position:absolute;left:960px;top:110px;width:540px;height:540px;z-index:10">${B2.svg('teddy bear')}</div>`);add(qm(1420,120,120).replace('z-index:5','z-index:11'));
   [['isla','sad',90,310],['alex','ok',300,330],['leo','ok',540,330],['zoe','ok',780,320]].forEach(([c,e,x,h])=>add(im(face(c,e),x,880-h,h,{z:12})));},
  1:add=>{bbRoom(add,'#EAF3FB');
   add(im(face('isla','happy'),90,380,470));add(im(face('alex','happy'),560,370,490));
   add(bub("Hi! What's your name?",50,170,{tx:150}));add(bub('How old are you?',500,270,{tx:150}));add(bub('How are you?',700,160,{tx:60}));
   add(badge('HELLO!',["I'm","I'm","I'm"],B2.svg('teddy bear')).replace(/>I'm<i style="flex:1;[^"]*"><\/i><\/div>/g,(m=>{let k=0;const ic=['<span style="font-size:30px;color:#4a5670;margin-left:8px">(name)</span>','<span style="font-size:30px;color:#4a5670;margin-left:8px">(5, 6, 7)</span>','<span style="font-size:30px;color:#4a5670;margin-left:8px">(happy)</span>'];return()=>`>I'm<i style="flex:1;border-bottom:5px solid #EF8A68;margin-left:14px;height:40px"></i>${ic[k++]}</div>`;})()));},
  2:add=>{bbRoom(add,'#FFF0F3');
   add(prop('bed',620,440,380));add(prop('shelf',1010,330,390));add(prop('box',1390,600,170,{z:5}));add(prop('sball',1010,760,90,{z:5}));
   add(im(face('isla','sad'),150,340,510));add(bub('Where is my teddy bear?',60,170,{tx:230,fs:50}));add(thought('teddy bear',470,300,170));},
  3:add=>{cork(add);const y=S.hint?176:200,w=460,h=S.hint?540:560;
   [['ball',"#EAF3FB"],['car',"#EAF3FB"],['book',"#EAF3FB"]].forEach(([k],i)=>add(photo(60+i*510,y+(i===1?12:0),w,h,`<div style="position:absolute;left:32px;top:${S.hint?62:72}px;width:350px;height:350px">${DEMO_OBJ[k]}</div>`,'',[-2,1.5,-1][i],i+1)));},
  4:add=>{cork(add);const y=S.hint?176:200,w=460,h=S.hint?540:560;
   add(photo(60,y,w,h,imgIn(A+'isla_paint.png',70,24,390),'Isla',-2,1));add(photo(570,y+12,w,h,imgIn(face('leo','happy'),30,24,390)+svgAt('a_reading',206,90,190),'Leo',1.5,2));
   add(photo(1080,y,w,h,imgIn(face('zoe','excited'),40,30,390)+svgAt('a_singing',222,60,180),'Zoe',-1,3));},
  5:add=>{bbRoom(add,'#FFF7E0');
   [['box','in the box'],['table','under the table'],['shelf','on the shelf'],['sofa','behind the sofa']].forEach(([k,t],i)=>add(pcardB(36+i*386,146,366,440,place(k,300,'q'),{t,fs:42})));
   add(PIL('Is it ___?',660,76));add(im(face('isla','happy'),110,610,270,{z:6}));add(im(face('alex','happy'),1320,600,280,{z:6}));},
  6:add=>{bbRoom(add,'#FFF7E0');drawGame(add);},
  7:add=>{add(`<div style="position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 62%,#FFD9E4 0 10deg,#FFC4D6 10deg 20deg)"></div>`);
   add(im(face('isla','excited'),300,330,540));add(prop('teddy bear',760,390,470));add(im(face('alex','excited'),1260,440,430));add(bub('Teddy! Thank you!',360,170,{tx:180,fs:60}));},
  8:add=>{bbRoom(add,'#F4F0FF');storyRow(add,[
    [imgIn(face('isla','sad'),50,24,330)+svgAt('teddy bear',270,30,170).replace('width:170px','opacity:.35;width:170px')+qm(320,220,84),'Isla is ___.'],
    [imgIn(face('alex','ok'),20,44,310)+`<div style="position:absolute;left:225px;top:80px;width:230px;height:230px">${B2.svg('box')}</div>`+qm(300,60,84),'Is it in the ___?'],
    [imgIn(face('isla','excited'),30,24,330)+svgAt('teddy bear',230,90,230),"Here is ___!"]]);add(PIL('Do you like our story?',740,50));},
  9:add=>{add(certificate('You did it!','Super helper',A+'logo.png'));
   [['isla','excited',4,290],['leo','happy',146,300],['zoe','happy',1284,295],['alex','excited',1408,300]].forEach(([c,e,x,h])=>add(im(face(c,e),x,880-h,h,{z:10})));}}};
// Simple, single-color things so "What color is it?" has one clear answer.
const DEMO_OBJ=(function(){const o='stroke="#1A1A1A" stroke-width="6" stroke-linejoin="round"',w=b=>`<svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">${b}</svg>`;return{
 ball:w(`<circle cx="100" cy="100" r="80" fill="#E53935" ${o}/><path d="M56 62q18-22 44-24" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`),
 car:w(`<path d="M14 138v-28q0-12 12-14l28-5 24-34q4-6 12-6h44q8 0 13 6l22 34 14 4q11 3 11 14v29q0 6-6 6H20q-6 0-6-6z" fill="#1E6FD9" ${o}/><path d="M74 90l17-24h20v24zM121 66h12l17 24h-29z" fill="#D6F0FF" ${o}/><circle cx="56" cy="146" r="20" fill="#3A3A4A" ${o}/><circle cx="146" cy="146" r="20" fill="#3A3A4A" ${o}/><circle cx="56" cy="146" r="7" fill="#fff"/><circle cx="146" cy="146" r="7" fill="#fff"/>`),
 book:w(`<path d="M40 30h112q10 0 10 10v122H54q-14 0-14 14z" fill="#2EA44F" ${o}/><path d="M40 176q0-14 14-14h108v22H54q-14 0-14-8z" fill="#fff" ${o}/><path d="M68 66h66M68 88h44" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`)};})();
