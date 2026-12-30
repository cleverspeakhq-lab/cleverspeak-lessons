// SEARCH: An interactive online English lesson for children (Book 4): animal features wings, fur, feathers, scales, beak, tail, climb, fly, What animal is it? It has wings. It can fly. It can't climb., a Guess the Animal game where each card opens only after the child describes it, a describe-an-animal chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 4 Lesson 1 "Amazing Animals" (Jaypee's Book 4 manuscript, 2026-12-20). fast/slow (Book 1 Unit 8) and swim (Book 1 Unit 6) are taught already, so beak and tail replace them; "It's fast." -> "It has a long tail."
const BG=a=>bbRoom(a,'#E6F6E0');
const SP={id:'b4u4l1',title:"Amazing Animals",num:1,bg:BG,
 goal:"What animal is it? / It has wings. / It can fly.",frames:["What animal is it?","It has ___.","It can ___.","It can't ___."],
 words:[{k:'wings'},{k:'fur'},{k:'feathers'},{k:'scales'},{k:'beak',t:'a beak'},{k:'tail',t:'a tail'},{k:'climb'},{k:'fly'}],
 s1:{line:'The wildlife center! What animals can you see?',bg:BG,bub:[['isla','What animal is it?',300,170],['leo','It has wings. It can fly!',950,170]],
  draw:add=>{add(prop('parrot',330,270,300)+prop('monkey',650,270,300)+prop('fish',970,270,300));add(figB('isla',40,420,{bot:780}));add(figB('leo',1340,420,{bot:780}));}},
 dia:{line:'It has ___. It can ___.',panels:[
  {pic:{f:[['isla','happy'],['leo','excited']],p:'parrot'},lines:[['isla','What animal is it?'],['leo','It has wings. It can fly.']]},
  {pic:{f:[['isla','happy'],['leo','happy']],p:'monkey'},lines:[['leo','It has a long tail.'],['isla',"It can climb. It can't fly!"]]}]},
 prac:{line:'Describe it! It has… It can…',h:450,items:[{p:'owl'},{p:'fish'},{p:'rabbit'}],pills:["It has ___.","It can ___. / It can't ___."]},
 game:{name:'Guess the Animal',line:'Describe the clues, then tap.',ask:'What animal is it?',done:'Animal expert!',w:270,h:460,fs:24,
  rounds:[['eagle','feathers','fly','It has feathers. It can fly.'],['fish','scales','a_swimming','It has scales. It can swim.'],['monkey','tail','climb','It has a tail. It can climb.'],['parrot','beak','wings','It has a beak and wings.'],['rabbit','fur',null,"It has fur. It can't fly."]].map(([a,f1,f2,say],i)=>({name:a,before:{comp:f2?[[f1,0,0,110],[f2,90,90,110]]:[[f1,0,0,110],['fly',90,90,100],['no',150,150,48]]},after:{f:[[['isla','alex','leo','zoe','isla'][i],'excited']],p:a},say,lab:`It's a${/^[aeiou]/.test(a)?'n':''} ${a}!`}))},
 talk:{line:'Pick an animal. Describe it! I will guess.',max:1,strip:["It has ___.","It can ___.","It can't ___."],replies:[['leo','Is it a parrot?'],['isla','Wow!']],
  items:['parrot','owl','fish','rabbit','monkey','snake','eagle','butterfly'].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Pick an animal. What does it have? What can it do?',items:['wings','fur','feathers','scales','beak','tail','climb','fly'],pills:["It has ___. It can ___."],badges:['wings, fur, feathers, scales','a beak, a tail, climb, fly']},
 skills:['Says wings, fur, feathers, scales, a beak, a tail','Says climb and fly','Says "It has ___." and "It can ___."','Describes an animal with two features and one ability'],
 notes:{1:{say:'Ask: "What animals can you see?" Point to the parrot: "What does it have?"',does:'Names an animal or a body part.'},
  2:{say:'Point to the yellow circle on each picture and say the word. The child says it after you.',goal:'wings, fur, feathers, scales, a beak, a tail, climb, fly'},
  4:{say:'Point: "What does it have? What can it do?" ("It has feathers. It can fly.")'},
  5:{say:'The child describes the two clue pictures, then taps to see the animal.'},
  6:{say:'The child picks an animal secretly (or points) and describes it. You guess: "Is it a parrot?" Then swap.',tips:['Two features and one ability is the goal.']}},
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
