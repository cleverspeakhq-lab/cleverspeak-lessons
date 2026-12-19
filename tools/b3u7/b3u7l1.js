// SEARCH: An interactive online English lesson for young children (Book 3): places beach, aquarium, pool, yesterday, Where were you yesterday? I was at the beach. Was it fun? Yes, it was., a Where Were You? game where each card opens only after the child answers for the friend, an ask-a-friend chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 7 Lesson 1 "Where Were You?" (Jaypee's manuscript, 2026-12-19). The child answers for a friend; "park" is review (Book 3 Unit 2). Only "was" is new, no other past forms.
const SP={id:'b3u7l1',title:"Where Were You?",num:1,
 goal:"Where were you yesterday? / I was at the beach.",frames:["Where were you yesterday?","I was at the ___.","Was it fun?","Yes, it was."],
 words:[{k:'beach'},{k:'aquarium'},{k:'pool'},{k:'yesterday'}],review:[{k:'park'},{k:'on Saturday'}],
 s1:{line:'Alex has a photo! Where was he?',bub:[['isla','Where were you yesterday?',300,170],['alex','I was at the beach!',1080,170]],
  draw:add=>{add(prop('beach',520,200,480));add(figB('isla',60,420,{bot:780}));add(figB('alex',1300,420,{bot:780}));add(prop('c_beach',1100,560,160));}},
 dia:{line:'Where were you yesterday?',panels:[
  {pic:{f:[['isla','happy'],['alex','happy']],p:'beach'},lines:[['isla','Where were you yesterday?'],['alex','I was at the beach.','excited']]},
  {pic:{f:[['isla','happy'],['alex','excited']],p:'beach'},lines:[['isla','Was it fun?'],['alex','Yes, it was!','excited']]}]},
 prac:{line:'You are the friend. Where were you?',h:450,items:[{p:{f:[['leo','happy']],p:'aquarium'}},{p:{f:[['zoe','happy']],p:'pool'}},{p:{f:[['isla','happy']],p:'park'}}],pills:["I was at the ___."]},
 game:{name:'Where Were You?',line:'Look at the clue. Say it, then tap.',ask:'Where were you yesterday?',done:'Great detective!',w:350,h:460,fs:24,
  rounds:[['leo','aquarium'],['zoe','pool'],['alex','beach'],['isla','park']].map(([c,k])=>({name:CH[c].name,before:{f:[[c,'happy']],p:{comp:[[k==='park'?'kite':'c_'+k,10,10,170],['q',140,140,56]]}},after:{f:[[c,'excited']],p:k},say:`I was at the ${k}.`,lab:`I was at the ${k}.`}))},
 talk:{line:'Ask a friend! Pick a place.',max:1,strip:["Where were you yesterday?","I was at the ___."],replies:[['alex','Yes, it was!'],['zoe','Where were you?']],
  items:['beach','aquarium','pool','park'].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:430,cw:340})},
 recap:{ask:'Point to a place. Where were you yesterday?',items:['beach','aquarium','pool'],pills:["Where were you yesterday?","I was at the ___."],badges:['beach, aquarium, pool','I was at the ___.']},
 skills:['Says beach, aquarium, pool','Asks "Where were you yesterday?"','Answers "I was at the ___." for a friend','Answers "Was it fun?" with "Yes, it was."'],
 notes:{1:{say:'Ask: "Look at Alex\'s photo. Where was he?"',does:'Names a place or points.'},
  2:{say:'Point and say each place. Yesterday = point back over your shoulder. Park and on Saturday are review.',goal:'beach, aquarium, pool, yesterday'},
  4:{say:'The child is the friend. Ask: "Where were you yesterday?" ("I was at the aquarium.")'},
  5:{say:'Ask "Where were you yesterday?" The child looks at the clue, answers for the friend, then taps.'},
  6:{say:'The child asks you "Where were you yesterday?" You tap a place and answer as a friend. Then swap. Add "Was it fun?"',tips:['Always for a pretend friend. Never ask where the child really was.']}},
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
