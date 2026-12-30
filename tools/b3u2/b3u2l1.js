// SEARCH: An interactive online English lesson for young children (Book 3): town places park, movie theater, supermarket, post office, department store, library, Where's the ___? It's across from the ___. It's between the ___ and the ___., a simple town map, a Map Detective game where each place card opens only after the child says where it is, a help-a-visitor map chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 2 Lesson 1 "Where Is It?" (Jaypee's manuscript, 2026-12-19). Park is review (Book 1 Unit 5).
const MP=(o)=>({html:(W,H)=>townMap(W,H,o)});
const SP={id:'b3u2l1',title:"Where Is It?",num:1,
 goal:"Where's the library? / It's across from the park.",frames:["Where's the ___?","It's across from the ___.","It's between the ___ and the ___."],
 words:[{k:'movie theater'},{k:'supermarket'},{k:'post office'},{k:'department store'},{k:'library'}],review:[{k:'park'}],
 s1:{line:'Around town! Where is the library?',bub:[['isla',"Where's the library?",30,200,150],['alex','Look!',1370,230]],
  draw:add=>{add(`<div style="position:absolute;left:480px;top:130px">${townMap(820,560)}</div>`);add(figB('isla',40,440,{bot:780})+figB('alex',1300,440,{bot:780}));}},
 dia:{line:"Where's the library? It's across from the park.",fs:31,panels:[
  {pic:MP({hl:['library','park']}),lines:[['isla',"Where's the library?"],['alex',"It's across from the park.",'excited']]},
  {pic:MP({hl:['post office','library','supermarket']}),lines:[['leo',"Where's the post office?"],['zoe',"It's between the library and the supermarket.",'excited']]}]},
 prac:{line:'Look at the map. Where is it?',h:470,items:[{p:MP({hl:['supermarket','department store']})},{p:MP({hl:['movie theater','park','department store']})},{p:MP({hl:['post office','movie theater']})}],pills:["It's across from the ___.","It's between the ___ and the ___."]},
 game:{name:'Map Detective',line:'Map Detective! Say where it is, then tap.',ask:"Where's the ___?",done:'You found every place!',w:360,h:470,fs:24,
  rounds:[['library',['park'],"It's across from the park."],['movie theater',['park','department store'],"It's between the park and the department store."],['department store',['supermarket'],"It's across from the supermarket."],['post office',['library','supermarket'],"It's between the library and the supermarket."]].map(([k,ref,say])=>({name:k,
   before:MP({hl:[k]}),after:MP({hl:[k].concat(ref)}),say,lab:k}))},
 talk:{line:'A visitor needs help! Where is it?',strip:["Where's the ___?","It's across from the ___.","It's between the ___ and the ___."],replies:[['leo','Where is it?'],['zoe','Thank you!']],
  draw:add=>{add(`<div style="position:absolute;left:330px;top:130px">${townMap(940,560)}</div>`);add(figB('leo',40,440,{bot:780})+figB('zoe',1300,440,{bot:780}));}},
 recap:{ask:'Find two places. Where are they?',items:['movie theater','supermarket','post office','department store','library','park'],pills:["It's across from the ___.","It's between the ___ and the ___."],badges:['6 town places','across from','between']},
 skills:['Names at least four town places','Asks "Where\'s the ___?"','Says "It\'s across from the ___."','Says "It\'s between the ___ and the ___."'],
 notes:{1:{say:'Ask: "What can you see? Where is the library?" Point to the places on the map.',does:'Names a place.'},
  2:{say:'Point and say each place. The child says it after you. Park is review.',goal:'movie theater, supermarket, post office, department store, library (+ park)'},
  3:{say:'Point to the rings while you read. Across from = the other side of the street. Between = in the middle of two places.'},
  4:{say:'Point to the ringed places: "Where\'s the supermarket?" The child answers with "across from" or "between".'},
  5:{say:'"Where\'s the library?" The child looks at the ringed place and says where it is, then taps. The card rings the places they named.'},
  6:{say:'You are a visitor: "I want to go to the library. Where is it?" The child answers from the map. Do two places, then swap.',tips:['Point together on the map. One clue is enough.']}},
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
