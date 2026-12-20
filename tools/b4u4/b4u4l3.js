// SEARCH: An interactive online English lesson for children (Book 4): natural places mountain, waterfall, island, cave, higher, deeper, wider, beautiful, Which place is bigger? The island is bigger. The mountain is high. The waterfall is beautiful., a Planet Postcards game where each card opens only after the child says the sentence, a pick-a-place chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 4 Lesson 3 "Our Wonderful Planet" (Jaypee's Book 4 manuscript, 2026-12-20). beach (Book 3 Unit 7) and lake (Book 1 Unit 5) are known, so beach is dropped from the word cards; "The lake is bigger" -> "The island is bigger". Book 3 Unit 5 taught taller/shorter, so -er is review; higher, deeper, wider, bigger are new.
const BG=a=>bbRoom(a,'#E6F6E0');
const SP={id:'b4u4l3',title:"Our Wonderful Planet",num:3,bg:BG,
 goal:"Which place is bigger? / The island is bigger.",frames:["Which place is bigger?","The ___ is bigger.","The ___ is high.","The ___ is beautiful."],
 words:[{k:'mountain'},{k:'waterfall'},{k:'island'},{k:'cave'},{k:'higher'},{k:'deeper'},{k:'wider'},{k:'beautiful'}],review:[{k:'lake'}],
 s1:{line:"Our wonderful planet! Where shall we go?",bg:BG,bub:[['zoe','Which place is bigger?',300,170],['isla','The island is bigger.',1000,170]],
  draw:add=>{add(prop('lake',330,330,240)+prop('island',650,270,360)+prop('mountain',1050,270,300));add(figB('zoe',40,420,{bot:780}));add(figB('isla',1340,420,{bot:780}));}},
 dia:{line:'Which place is bigger?',panels:[
  {pic:{f:[['zoe','happy'],['isla','excited']],p:{comp:[['lake',0,90,80],['island',75,20,125]]}},lines:[['zoe','Which place is bigger?'],['isla','The island is bigger.']]},
  {pic:{f:[['zoe','happy'],['isla','happy']],p:{comp:[['mountain',0,40,100],['waterfall',100,40,100]]}},lines:[['zoe','The mountain is high.'],['isla','The waterfall is beautiful!']]}]},
 prac:{line:'Compare! Which one?',h:450,items:[{p:'higher',t:'higher'},{p:'deeper',t:'deeper'},{p:'wider',t:'wider'}],pills:["This mountain is higher.","This lake is deeper. / This river is wider."]},
 game:{name:'Planet Postcards',line:'Say the sentence, then tap.',ask:'Tell me about the place.',done:'What a wonderful planet!',w:270,h:460,fs:20,
  rounds:[['higher','This mountain is higher.'],['deeper','This lake is deeper.'],['wider','This river is wider.'],['waterfall','The waterfall is beautiful.'],['island','The island is big.']].map(([k,say],i)=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[['zoe','isla','alex','leo','zoe'][i],'excited']],p:k},say,lab:say}))},
 talk:{line:'Pick a place to visit! Tell me about it.',max:1,strip:["Let's visit the ___.","It's beautiful.","The ___ is bigger."],replies:[['isla','Good idea!'],['zoe','Which place is bigger?']],
  items:['mountain','waterfall','island','cave','volcano','lake','forest','ocean'].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Which place is bigger?',items:['mountain','waterfall','island','cave','higher','deeper','wider','beautiful'],pills:["The ___ is bigger. / The ___ is beautiful."],badges:['mountain, waterfall, island, cave','higher, deeper, wider, beautiful']},
 skills:['Says mountain, waterfall, island, cave','Says higher, deeper, wider, beautiful','Asks "Which place is bigger?"','Describes a place and makes one comparison'],
 notes:{1:{say:'Ask: "Which place is bigger?" Point to the lake and the island.',does:'Points or says "island".'},
  2:{say:'Say each word. For higher, deeper, wider, show with your hands. The child says it after you.',goal:'mountain, waterfall, island, cave, higher, deeper, wider, beautiful'},
  4:{say:'Point to the big one: "Which one?" ("This mountain is higher.")'},
  5:{say:'The child says the sentence for the card, then taps.'},
  6:{say:'The child picks a place to visit and describes it. Ask "Why?" and "Which place is bigger?"',tips:['One description and one comparison is the goal.']}},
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
