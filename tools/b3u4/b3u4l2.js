// SEARCH: An interactive online English lesson for young children (Book 3): ownership mine, his, hers with review fork, spoon, cup, plate, bowl, Whose ___ is this? It's mine. It's his. It's hers., colour-coded tableware on a shared table, a Mystery Owner game where the owner appears only after the child asks whose it is, a return-the-things chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 4 Lesson 2 "Whose Is It?" (Jaypee's manuscript, 2026-12-19). Each friend's things are in their own colour: Isla pink, Alex blue, Leo green, Zoe purple. "It's mine!" was in Book 2 Unit 2 Lesson 3 (review); his and hers are new.
const OW=(c,k,e)=>({f:[[c,e||'happy']],p:k+'_'+c});
const SP={id:'b3u4l2',title:"Whose Is It?",num:2,
 goal:"Whose cup is this? / It's his. / It's hers.",frames:["Whose ___ is this?","It's mine.","It's his.","It's hers."],
 words:[{k:'mine',p:OW('isla','cup','excited')},{k:'his',p:OW('alex','fork')},{k:'hers',p:OW('zoe','plate')}],review:['fork','spoon','cup','plate','bowl'].map(k=>({k,p:k+'_q'})),
 s1:{line:'Lunch together! Whose things are these?',bub:[['isla','Whose cup is this?',60,180,120],['leo','Hmm…',1360,220]],
  draw:add=>{add(figB('isla',100,440,{bot:760})+figB('alex',420,420,{bot:740})+figB('zoe',1000,420,{bot:740})+figB('leo',1300,440,{bot:760}));lunchTable(add,640);
   [['cup_isla',300],['fork_alex',480],['bowl_leo',650],['plate_zoe',830],['spoon_isla',1010],['cup_alex',1160]].forEach(([k,x])=>add(prop(k,x,500,150,{z:6})));}},
 dia:{line:"Whose cup is this? It's mine!",panels:[
  {pic:{f:[['leo','happy'],['isla','excited']],p:'cup_isla'},lines:[['leo','Whose cup is this?'],['isla',"It's mine!",'excited']]},
  {pic:{f:[['alex','happy'],['zoe','happy']],p:{comp:[['fork_alex',0,40,100],['plate_zoe',96,40,104]]}},lines:[['isla','Whose fork is this?'],['leo',"It's his."],['isla','Whose plate is this?'],['leo',"It's hers."]]}]},
 prac:{line:'Look at the color. Whose is it?',items:[{p:OW('leo','spoon')},{p:OW('isla','bowl')},{p:OW('alex','cup')}],pills:["Whose ___ is this?","It's his. / It's hers."]},
 game:{name:'Mystery Owner',line:'Mystery Owner! Ask, then tap.',ask:'Ask: Whose ___ is this?',done:'Everything has its owner!',w:360,fs:30,
  rounds:[['alex','bowl',"It's his."],['zoe','spoon',"It's hers."],['leo','cup',"It's his."],['isla','plate',"It's hers."]].map(([c,k,lab])=>({name:k,before:{comp:[[k+'_'+c,30,20,140],['q',130,130,60]]},after:OW(c,k,'excited'),say:`Whose ${k} is this?`,lab}))},
 talk:{line:'Give the things back! Whose is it?',max:1,strip:["Whose ___ is this?","It's his.","It's hers.","It's mine."],replies:[['zoe','Thank you!'],['alex',"It's mine!"]],
  items:[['cup','alex'],['spoon','isla'],['plate','leo'],['bowl','zoe'],['fork','you']].map(([k,c])=>({k:k+'_'+c,t:k,p:k+'_'+c})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:150,ch:400})},
 recap:{ask:'Point to a thing. Whose is it?',items:['mine','his','hers'],pills:["Whose ___ is this?","It's mine. / It's his. / It's hers."],badges:['mine, his, hers','Whose ___ is this?']},
 skills:['Asks "Whose ___ is this?"','Says "It\'s his." for a boy','Says "It\'s hers." for a girl','Says "It\'s mine." for their own thing'],
 notes:{1:{say:'Ask: "What can you see? Whose things are these?" Point out the colors: pink = Isla, blue = Alex, green = Leo, purple = Zoe.',does:'Names a thing or a friend.'},
  2:{say:'Point: "It\'s mine" (touch your chest), "It\'s his" (point to a boy), "It\'s hers" (point to a girl). The small cards are review.',goal:'mine, his, hers'},
  4:{say:'Point to a card: "Whose spoon is this?" The child: "It\'s his." (Leo). Wait before you give the starter.'},
  5:{say:'The child asks "Whose bowl is this?" and only then taps. The owner appears; the child says "It\'s his." or "It\'s hers."'},
  6:{say:'Hold up a thing (tap it): "Whose cup is this?" The child answers. The orange fork is the child\'s: "It\'s mine!"',tips:['Then swap: the child asks you.']}},
};
const {LESSON,LINES,LINE_ORDER,SHARED_FROM,STORY_SLIDE,CAST,FACE0,STATE0,SLIDES,SKILLS,WORD_LIST,GUIDE,RECAP,RECAP_STEPS,BB_TYPE,BB_INIT,G}=b2xMake(SP);
function recapStage(add){b2xRecap(SP,add);}
function renderSlide(n,add){b2xRender(SP,n,add);}
function bbQ(){return b2xQ(SP);}
function afterRender(n){bbAfter(n);}
function onAct(a){b2xAct(SP,a);}
function onDone(m){}
function stepsFor0(n,c,N){return b2xSteps(SP,n);}
function toolbox(n){return bbToolbox(n,bbRows(stepsAll(n),stageCast()[0]));}
