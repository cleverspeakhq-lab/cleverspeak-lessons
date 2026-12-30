// SEARCH: An interactive online English lesson for young children (Book 3): lunch foods noodles, dumplings, beans, corn, What do you want? I want a sandwich. I want some ___. I don't want any ___. Here you are. Thank you., lunch at the cafe, a Build Your Lunch game where each food goes on the tray only after the child orders it, a pretend lunch order chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 1 Lesson 2 "What Do You Want?" (Jaypee's manuscript, 2026-12-19). sandwich/soup/rice/pasta -> noodles/dumplings/beans/corn (sandwich, soup, pasta = Book 2 Unit 3 Lesson 1; rice = Book 1 Unit 4 Lesson 4). Sandwich and soup stay as review.
const FW=(k,m)=>({comp:[[k,0,20,150],[m,120,110,80]]});
const SP={id:'b3u1l2',title:"What Do You Want?",num:2,
 goal:"I want some noodles. / I don't want any beans.",frames:['What do you want?','I want a ___.','I want some ___.',"I don't want any ___.",'Here you are.','Thank you.'],
 words:[{k:'noodles'},{k:'dumplings'},{k:'beans'},{k:'corn'}],review:[{k:'sandwich'},{k:'soup'}],
 s1:{line:'Lunchtime! What do you want?',bub:[['leo','What do you want?',200,200,120],['zoe','Hmm…',1300,240]],
  draw:add=>{cafe(add,{nomenu:1});add(figB('leo',180,430,{bot:760})+figB('zoe',1280,430,{bot:760}));counter(add,450,560,700);
   add(prop('noodles',500,440,150)+prop('dumplings',660,450,140)+prop('beans',810,450,140)+prop('corn',960,430,160));}},
 dia:{line:'What do you want? I want some noodles.',ph:300,panels:[
  {pic:{f:[['leo','happy'],['alex','excited']],p:'sandwich',pr:.36},lines:[['leo','What do you want?'],['alex','I want a sandwich, please.','excited'],['leo','Here you are.'],['alex','Thank you!','excited']]},
  {pic:{f:[['leo','happy'],['zoe','happy']],p:{comp:[['noodles_yes',0,40,110],['soup_no',96,40,110]]},pr:.42},lines:[['leo','What do you want?'],['zoe','I want some noodles.','excited'],['zoe',"I don't want any soup."]]}]},
 prac:{line:'Yes or no? What do you want?',items:[{p:FW('dumplings','yes')},{p:FW('beans','no')},{p:FW('corn','yes')}],pills:['I want some ___.',"I don't want any ___."]},
 game:{name:'Build Your Lunch',line:'Build Your Lunch! Say it, then tap.',ask:'What do you want?',done:'Lunch is ready!',w:340,
  rounds:[['noodles','yes','I want some noodles.'],['beans','no',"I don't want any beans."],['dumplings','yes','I want some dumplings.'],['sandwich','yes','I want a sandwich.']].map(([k,m,say],i)=>({name:k,
   before:FW(k,m),after:m==='yes'?{comp:[['tray',0,40,200],[k,40,10,120]]}:{comp:[['tray',0,40,200],['no',70,60,60]]},say,lab:say}))},
 talk:{line:"Let's choose lunch! What do you want?",figs:['leo','zoe'],max:4,strip:['What do you want?','I want a ___.','I want some ___.',"I don't want any ___."],
  items:[{k:'noodles'},{k:'dumplings'},{k:'beans'},{k:'corn'},{k:'sandwich'},{k:'soup'}],replies:[['leo','Here you are.'],['zoe','Thank you!']]},
 recap:{ask:"Tell me one thing you want and one thing you don't want.",items:['noodles','dumplings','beans','corn','sandwich','soup'],pills:['I want a ___. / I want some ___.',"I don't want any ___."],badges:['noodles, dumplings, beans, corn','I want some ___.',"I don't want any ___."]},
 skills:['Names the four new foods','Says "I want some ___." (and "I want a sandwich.")','Says "I don\'t want any ___."','Uses "Here you are." / "Thank you."'],
 notes:{1:{say:'Ask: "What can you see? What do you want for lunch?" Leo works at the cafe.',does:'Names a food.'},
  2:{say:'Point and say each word: "some noodles", "some corn". The child says it after you. Sandwich and soup are review.',goal:'noodles, dumplings, beans, corn'},
  3:{say:'Read picture 1, then picture 2. "a sandwich" but "some noodles". Yes = some, no = any.'},
  4:{say:'Green tick = yes: "I want some dumplings." Red cross = no: "I don\'t want any beans." Wait before you give the starter.'},
  5:{say:'You are the server: "What do you want?" The child orders (tick) or says no (cross), then taps. "Here you are!"'},
  6:{say:'Pretend cafe. You: "What do you want?" The child taps food and orders. Offer one more food so they can say "I don\'t want any ___." Swap: the child is the server.',tips:['Pretend choices are fine.']}},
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
