// SEARCH: An interactive online English lesson for children (Book 4): adventure choices adventure, explore, destination, activity, vote, choose, Let's go to the forest. We can explore. I think we should go to the beach. Because it's exciting., an Adventure Planning game where each card opens only after the child gives a choice and a reason, a group-choice chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 8 Lesson 1 "Choose Our Adventure" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). team (Book 4 Unit 1) and because (Book 4 Unit 2) are review; team -> vote. New: adventure, explore, destination, activity, vote, choose, "I think we should ___."
const SP={id:'b4u8l1',title:"Choose Our Adventure",num:1,
 goal:"I think we should go to the forest. / Because it's exciting.",frames:["Let's go to ___.","We can ___.","I think we should ___.","Because ___."],
 words:[{k:'adventure',t:'an adventure'},{k:'explore'},{k:'destination',t:'a destination'},{k:'activity',t:'an activity'},{k:'vote'},{k:'choose'}],
 s1:{line:'An adventure challenge! Where should we go?',bub:[['zoe','Where should we go?',300,170],['alex','I think we should go to the forest!',900,170]],
  draw:add=>{add(prop('forest',330,270,300)+prop('the beach',650,270,300)+prop('the mountains',970,270,300));add(figB('zoe',40,420,{bot:780}));add(figB('alex',1340,420,{bot:780}));}},
 dia:{line:'I think we should ___.',fs:30,panels:[
  {pic:{f:[['zoe','happy'],['alex','excited']],p:'forest'},lines:[['zoe',"Let's go on an adventure!"],['alex',"Let's go to the forest."],['alex','We can explore because it\'s exciting.']]},
  {pic:{f:[['leo','happy'],['isla','excited']],p:'the beach'},lines:[['leo','I think we should go to the beach.'],['isla','Why?'],['leo','Because we can swim.']]}]},
 prac:{line:'Choose one! Then say why.',h:450,items:[{p:'cave',t:'a cave'},{p:'island',t:'an island'}],pills:["I think we should go to ___.","Because ___."]},
 game:{name:'Adventure Planning',line:'Choose and say why, then tap.',ask:'Where should we go?',done:'Our plan is ready!',w:350,h:460,fs:19,
  rounds:[['alex','destination','I think we should go to the forest.'],['isla','activity','We can explore the caves.'],['zoe','vote',"Let's vote! I choose the forest."],['leo','adventure',"Because it's exciting!"]].map(([c,k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'excited']],p:k},say,lab:say}))},
 talk:{line:'Plan with a friend! Pick a place and a thing to do.',max:2,strip:["What do you want to do?","I think we should ___."],replies:[['isla','I want to go to the mountains. And you?'],['leo','Good idea! Why?']],
  items:[{k:'forest',t:'go to the forest'},{k:'the beach',t:'go to the beach'},{k:'the mountains',t:'go to the mountains'},{k:'cave',t:'visit a cave'},{k:'explore'},{k:'camping',t:'go camping'},{k:'fishing',t:'go fishing'},{k:'taking photos',t:'take photos'}]},
 recap:{ask:'Where should we go? Why?',items:['adventure','explore','destination','activity','vote','choose'],pills:["I think we should ___ because ___."],badges:['adventure, explore, destination','activity, vote, choose']},
 skills:['Says adventure, explore, destination, activity, vote, choose','Says "I think we should ___."','Gives a reason with "because"','Asks a friend what they prefer'],
 notes:{1:{say:'Ask: "Where should they go?" Point to the three places.',does:'Says a place.'},
  2:{say:'Say each word. Vote = hands up! Choose = point to one sign.',goal:'an adventure, explore, a destination, an activity, vote, choose'},
  4:{say:'"A cave or an island?" The child chooses and says why.'},
  5:{say:'Each card is one choice for the plan. The child says it, then taps.'},
  6:{say:'The child asks you what you want to do, you answer, then the child gives their idea with a reason.',tips:['Let the child lead.']}},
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
