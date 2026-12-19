// SEARCH: An interactive online English lesson for young children (Book 3): friendly compliments, bow, headband, glasses, backpack, nice, cool, I like your backpack. Thank you., a Compliment Cards game where each card opens only after the child gives the compliment, a compliment role play, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 5 Lesson 3 "Nice Backpack!" (Jaypee's manuscript "Nice Shirt!", 2026-12-19). shirt, boots and hat were taught in Book 2 Unit 4, so the compliments are about the friends' own things (Isla's bow, Zoe's headband, Leo's glasses, Alex's backpack).
const PARK=a=>bbRoom(a,'#D6F0FF','#A8DC84');
const OWN={isla:'bow',zoe:'headband',leo:'glasses',alex:'backpack'};
const SP={id:'b3u5l3',title:"Nice Backpack!",num:3,
 goal:"I like your backpack. / Thank you.",frames:["I like your ___.","Thank you.","It's nice!","It's cool!"],
 words:[{k:'bow'},{k:'headband'},{k:'glasses'},{k:'backpack'},{k:'nice'},{k:'cool',p:'sunglasses'}],
 bg:PARK,
 s1:{line:"The friends' things! What can you see?",bub:[['isla','I like your backpack!',200,170],['alex','Thank you!',1220,170]],bg:PARK,
  draw:add=>{add(figB('isla',120,470,{bot:700})+figB('zoe',380,470,{bot:700}));add(figB('alex',1000,470,{bot:700})+figB('leo',1260,470,{bot:700}));
   add(prop('backpack',690,300,220));}},
 dia:{line:'I like your backpack. Thank you.',panels:[
  {pic:{f:[['isla','happy'],['alex','happy']],p:'backpack'},lines:[['isla','I like your backpack.'],['alex','Thank you.','excited']]},
  {pic:{f:[['leo','happy'],['zoe','happy']],p:'headband'},lines:[['leo',"I like your headband. It's nice!"],['zoe','Thank you. I like your glasses, too.','excited']]}]},
 prac:{line:'Say something nice!',h:450,items:[{p:{f:[['isla','happy']],p:'bow'}},{p:{f:[['zoe','happy']],p:'headband'}},{p:{f:[['leo','happy']],p:'glasses'}}],pills:["I like your ___.","Thank you."]},
 game:{name:'Compliment Cards',line:'Say something nice, then tap.',ask:'What do you like?',done:'So kind!',w:350,h:460,fs:26,
  rounds:['zoe','leo','alex','isla'].map(c=>({name:CH[c].name,before:{f:[[c,'happy']],p:{comp:[[OWN[c],10,10,170],['q',140,140,56]]}},after:{f:[[c,'excited']],p:OWN[c]},say:`I like your ${OWN[c]}.`,lab:`I like your ${OWN[c]}.`,reply:'Thank you!',rc:c}))},
 talk:{line:'Pick a friend. Say something nice!',max:1,strip:["I like your ___.","It's nice!","It's cool!"],replies:[['zoe','Thank you!'],['leo','Thank you! You are kind.']],
  items:['isla','zoe','leo','alex'].map(c=>({k:c,t:CH[c].name,p:{f:[[c,'happy']],p:OWN[c]}})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:430,cw:360})},
 recap:{ask:'Point to a friend. Say something nice!',items:['bow','headband','glasses','backpack'],pills:["I like your ___.","Thank you."],badges:['bow, headband, glasses, backpack','I like your ___. / Thank you.']},
 skills:['Says bow, headband, glasses, backpack','Says "I like your ___."','Answers "Thank you."','Adds "It\'s nice!" or "It\'s cool!"'],
 notes:{1:{say:'Ask: "What can you see? Whose backpack is it?" (Alex\'s.)',does:'Names a thing or a friend.'},
  2:{say:'Point and say each word. Nice = thumbs up. Cool = sunglasses. The child says it after you.',goal:'bow, headband, glasses, backpack, nice, cool'},
  4:{say:'Point to a friend: "Say something nice!" ("I like your bow.") You answer as the friend: "Thank you!"'},
  5:{say:'The child gives the compliment, then taps. The friend says "Thank you!"'},
  6:{say:'The child picks a friend and gives a compliment. You answer as the friend. Then swap: you say "I like your ___." and the child says "Thank you."',tips:['Keep it to the friends\' things. Never ask about the child\'s own clothes or body.']}},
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
