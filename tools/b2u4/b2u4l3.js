// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): raincoat, boots, hat, scarf, weather words rainy, sunny, snowy, It's ___. Put on your ___., it starts to rain before the friends go outside, a Ready to Go game where each friend gets dressed only after the child says the weather and what to put on, a weather chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 4 Lesson 3 "A Coat for the Rain" (Jaypee's manuscript, 2026-12-19). "cold" -> "snowy" + scarf (cold was taught in Book 2 Unit 1 Lesson 1).
const SP={id:'b2u4l3',title:"A Coat for the Rain",num:3,
 goal:"It's rainy. / Put on your raincoat.",frames:["It's ___.","Put on your ___."],
 words:[{k:'raincoat'},{k:'boots'},{k:'hat'},{k:'scarf'},{k:'rainy'},{k:'sunny'},{k:'snowy'}],
 s1:{line:"Look out of the window! What can you see?",bub:[['alex','Oh no!',60,220],['zoe','Look!',1280,230]],
  draw:add=>{add(prop('win_rainy',560,130,480,{h:440}));add(figB('alex',150,460,{bot:740})+figB('zoe',1180,450,{bot:740}));add(prop('door',1400,290,200,{h:420}));}},
 dia:{line:"It's rainy. Put on your raincoat.",panels:[
  {pic:{f:[['zoe','worried'],['alex','happy']],p:'win_rainy'},lines:[['zoe',"It's rainy."],['alex','Put on your raincoat.'],['zoe','OK!']]},
  {pic:{f:[['leo','cold'],['isla','happy']],p:'win_snowy'},lines:[['leo',"It's snowy."],['isla','Put on your hat.'],['leo','OK!']]}]},
 prac:{line:"What's the weather? What can they put on?",items:[{p:{comp:[['win_sunny',0,20,120],['hat',90,80,110]]}},{p:{comp:[['win_rainy',0,20,120],['boots',90,80,110]]}},{p:{comp:[['win_snowy',0,20,120],['scarf',90,80,110]]}}],pills:["It's ___.","Put on your ___."]},
 game:{name:'Ready to Go',line:'Ready to Go! Say it, then tap.',ask:"What's the weather? What can they put on?",done:'Everyone is ready to go!',
  rounds:[{c:'isla',name:'Isla',before:{f:[['isla','hot']],p:'win_sunny'},after:{f:[['isla','excited']],p:'hat'},say:"It's sunny. Put on your hat."},
   {c:'alex',name:'Alex',before:{f:[['alex','worried']],p:'win_rainy'},after:{f:[['alex','excited']],p:'raincoat'},say:"It's rainy. Put on your raincoat."},
   {c:'leo',name:'Leo',before:{f:[['leo','cold']],p:'win_snowy'},after:{f:[['leo','excited']],p:'scarf'},say:"It's snowy. Put on your scarf."},
   {c:'zoe',name:'Zoe',before:{f:[['zoe','worried']],p:'win_rainy'},after:{f:[['zoe','excited']],p:'boots'},say:"It's rainy. Put on your boots."}]},
 talk:{line:'Choose the weather. What can your friend put on?',figs:['leo','isla'],max:3,strip:["It's ___.","Put on your ___.",'OK!'],
  items:[{k:'sunny',p:'win_sunny'},{k:'rainy',p:'win_rainy'},{k:'snowy',p:'win_snowy'},{k:'raincoat'},{k:'boots'},{k:'hat'},{k:'scarf'}],replies:[['leo','OK!'],['isla','Thank you!']]},
 recap:{ask:"Look at the weather. What can you say?",items:['rainy','sunny','snowy','raincoat','boots','hat','scarf'],pills:["It's ___.","Put on your ___."],badges:['rainy, sunny, snowy','Put on your ___.']},
 skills:['Says rainy, sunny, snowy','Says raincoat, boots, hat, scarf',"Says \"It's ___.\" for the weather","Gives one instruction: \"Put on your ___.\""],
 notes:{1:{say:'Ask: "What can you see? What is happening?" Point to the window. If needed: "Rain or sun?"'},
  4:{say:'Point to each window: "What\'s the weather?" ("It\'s sunny.") Then: "What can she put on?" ("Put on your hat.")'},
  5:{say:'"What\'s the weather? What can they put on?" The child says both lines, then taps. One of the two lines is fine at first.'},
  6:{say:'Tap a weather picture. The child tells the friend: "It\'s snowy. Put on your scarf." The friend answers "OK!" Then swap: you tell the child.'}},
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
