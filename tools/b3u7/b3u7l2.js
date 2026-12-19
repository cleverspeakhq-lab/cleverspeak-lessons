// SEARCH: An interactive online English lesson for young children (Book 3): places bookstore, pharmacy, bakery, hair salon, coffee shop, flower shop, Where were they yesterday? They were at the bakery. Were they at the park? No, they weren't., a Story Detective game where each card opens only after the child says where the friends were, a where-were-they chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 7 Lesson 2 "Where Were They?" (Jaypee's manuscript, 2026-12-19). toy store -> bakery (The Toy Store was Book 1 Unit 8).
const P2=(a,b,k)=>({f:[[a,'happy'],[b,'happy']],p:k});
const SP={id:'b3u7l2',title:"Where Were They?",num:2,
 goal:"They were at the bakery. / No, they weren't.",frames:["Where were they yesterday?","They were at the ___.","Were they at the ___?","No, they weren't."],
 words:[{k:'bookstore'},{k:'pharmacy'},{k:'bakery'},{k:'hair salon'},{k:'coffee shop'},{k:'flower shop'}],review:[{k:'park'},{k:'library'},{k:'supermarket'}],
 s1:{line:'Where were Isla and Alex yesterday?',bub:[['leo','Where were they yesterday?',300,170],['zoe','They were at the bakery!',1010,170]],
  draw:add=>{add(prop('bookstore',300,300,320)+prop('bakery',640,260,360)+prop('flower shop',1020,300,320));add(figB('leo',40,420,{bot:780}));add(figB('zoe',1370,420,{bot:780}));}},
 dia:{line:"Where were they? They were at the bakery.",panels:[
  {pic:P2('isla','alex','bakery'),lines:[['leo','Where were they yesterday?'],['zoe','They were at the bakery.']]},
  {pic:P2('isla','alex',{comp:[['park',0,0,200],['no',130,0,70]]}),lines:[['leo','Were they at the park?'],['zoe',"No, they weren't."]]}]},
 prac:{line:'Where were they yesterday?',h:470,items:[{p:P2('alex','leo','bookstore')},{p:P2('zoe','isla','flower shop')},{p:P2('leo','zoe','hair salon')}],pills:["They were at the ___.","Were they at the ___? No, they weren't."]},
 game:{name:'Story Detective',line:'Look at the clue. Say it, then tap.',ask:'Where were they yesterday?',done:'Case closed!',w:360,h:470,fs:22,
  rounds:[['isla','zoe','pharmacy'],['alex','leo','coffee shop'],['leo','isla','bookstore'],['zoe','alex','flower shop']].map(([a,b,k])=>({name:`${CH[a].name} + ${CH[b].name}`,before:{f:[[a,'happy'],[b,'happy']],p:{comp:[['c_'+k,10,10,170],['q',140,140,56]]}},after:{f:[[a,'excited'],[b,'excited']],p:k},say:`They were at the ${k}.`,lab:`They were at the ${k}.`}))},
 talk:{line:'Pick a place. Where were they?',max:1,strip:["They were at the ___.","Were they at the ___?"],replies:[['zoe','Yes, they were!'],['leo',"No, they weren't."]],
  items:['bookstore','pharmacy','bakery','hair salon','coffee shop','flower shop'].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Point to a place. Where were they?',items:['bookstore','pharmacy','bakery','hair salon','coffee shop','flower shop'],pills:["They were at the ___.","No, they weren't."],badges:['6 places',"They were at the ___."]},
 skills:['Says the six places','Says "They were at the ___."','Answers "Were they at the ___?"','Asks "Where were they yesterday?"'],
 notes:{1:{say:'Ask: "What shops can you see? Where were Isla and Alex?"',does:'Names a place.'},
  2:{say:'Point and say each place. Ask "What can you buy there?" The small cards are review.',goal:'bookstore, pharmacy, bakery, hair salon, coffee shop, flower shop'},
  4:{say:'Point to a card: "Where were they yesterday?" Then ask a wrong one: "Were they at the park?" ("No, they weren\'t.")'},
  5:{say:'The clue shows what they got. The child says where they were, then taps.'},
  6:{say:'You think of a place for two friends. The child asks "Were they at the ___?" until they find it. Then swap.'}},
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
