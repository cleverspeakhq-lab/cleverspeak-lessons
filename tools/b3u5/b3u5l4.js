// SEARCH: An interactive online English lesson for young children (Book 3): hard, soft, heavy, light, marble, pillow, sofa, balloon, teddy bear, Is the marble hard? Yes, it is. It's soft. The sofa is heavier., a Feel It! sort game where each card opens only after the child says the word, a describe-a-thing chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 5 Lesson 4 "Hard, Soft, Heavy, Light" (Jaypee's manuscript, 2026-12-19). The model uses the marble, not the ball (a ball can be soft). Nobody lifts anything heavy.
const SP={id:'b3u5l4',title:"Hard, Soft, Heavy, Light",num:4,
 goal:"Is the marble hard? / Yes, it is. It's hard.",frames:["Is the ___ hard?","Yes, it is.","It's ___.","The ___ is heavier."],
 words:[{k:'hard'},{k:'soft'},{k:'heavy'},{k:'light'}],review:[{k:'marble'},{k:'pillow'},{k:'sofa'},{k:'balloon'},{k:'teddy bear'},{k:'book'}],
 s1:{line:'Look at these things! What can you see?',bub:[['zoe','Is the marble hard?',260,170],['leo','Yes, it is!',1340,170]],
  draw:add=>{add(prop('sofa',480,360,420)+prop('pillow',580,420,150,{z:3})+prop('teddy bear',760,380,150,{z:3})+prop('balloon',980,180,240)+prop('marble',380,620,110));
   add(figB('zoe',60,420,{bot:780}));add(figB('leo',1340,420,{bot:780}));}},
 dia:{line:"Is the marble hard? Yes, it is.",panels:[
  {pic:{f:[['zoe','happy'],['leo','happy']],p:'marble'},lines:[['zoe','Is the marble hard?'],['leo','Yes, it is.']]},
  {pic:{f:[['zoe','happy'],['leo','happy']],p:'pillow'},lines:[['zoe','Is the pillow soft?'],['leo','Yes, it is.']]}]},
 prac:{line:'Hard or soft? Heavy or light?',h:450,items:[{p:'teddy bear',t:'teddy bear'},{p:'sofa',t:'sofa'},{p:'balloon',t:'balloon'}],pills:["It's hard. / It's soft.","It's heavy. / It's light."]},
 game:{name:'Feel It!',line:'Say the word, then tap.',ask:'Is it hard, soft, heavy or light?',done:'You know them all!',w:350,h:460,fs:30,
  rounds:[['marble','hard'],['pillow','soft'],['sofa','heavy'],['balloon','light']].map(([k,q])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:q,say:`It's ${q}.`,lab:`It's ${q}.`}))},
 talk:{line:'Pick a thing. Tell me about it!',max:1,strip:["It's ___.","The ___ is heavier."],replies:[['leo','Yes, it is!'],['zoe','Cool!']],
  items:['marble','pillow','sofa','balloon','teddy bear','big box'].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:240})},
 recap:{ask:'Point to a thing. Is it hard, soft, heavy or light?',items:['hard','soft','heavy','light'],pills:["It's ___."],badges:['hard, soft, heavy, light',"It's ___."]},
 skills:['Says hard, soft, heavy, light','Answers "Is the ___ hard?" with "Yes, it is."','Says "It\'s ___."','Says "The ___ is heavier." (extra)'],
 notes:{1:{say:'Ask: "What can you see?" Then: "Is the balloon heavy?"',does:'Names a thing.'},
  2:{say:'Say each word with a gesture: hard = knock, soft = squeeze, heavy = arms down, light = blow. The small cards are review.',goal:'hard, soft, heavy, light'},
  4:{say:'Point: "Is the teddy bear hard or soft?" ("It\'s soft.") "Is the sofa heavy or light?"'},
  5:{say:'The child says the word for the thing, then taps.'},
  6:{say:'The child picks a thing and says one word about it. If ready, compare two: "The sofa is heavier."',tips:['Never ask the child to lift something heavy.']}},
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
