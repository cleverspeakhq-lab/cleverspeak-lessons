// SEARCH: An interactive online English lesson for children (Book 4): habitats forest, ocean, desert, grassland, rainforest, the Arctic, habitat, Where does a dolphin live? It lives in the ocean. Where do monkeys live? They live in forests., an Animal Homes game where each card opens only after the child says the sentence, an ask-where-it-lives chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 4 Lesson 2 "Where Do They Live?" (Jaypee's Book 4 manuscript, 2026-12-20). river (Book 1 Unit 5), under (Book 1 Unit 6) and near (Book 4 Unit 3) are known, so rainforest and the Arctic are added.
const BG=a=>bbRoom(a,'#E6F6E0');
const AH=(a,h)=>({comp:[[h,0,30,120],[a,90,60,110]]});
const SP={id:'b4u4l2',title:"Where Do They Live?",num:2,bg:BG,
 goal:"Where does a dolphin live? / It lives in the ocean.",frames:["Where does a ___ live?","It lives in ___.","Where do ___ live?","They live in ___."],
 words:[{k:'forest',t:'the forest'},{k:'ocean',t:'the ocean'},{k:'desert',t:'the desert'},{k:'grassland',t:'the grassland'},{k:'rainforest',t:'the rainforest'},{k:'the Arctic'},{k:'habitat',t:'a habitat'}],
 s1:{line:'Leo matches animals to their homes!',bg:BG,bub:[['alex','Where does a dolphin live?',240,170],['leo','It lives in the ocean.',1000,170]],
  draw:add=>{add(prop('dolphin',330,270,300)+prop('ocean',650,270,300)+prop('camel',970,270,300));add(figB('alex',40,420,{bot:780}));add(figB('leo',1340,420,{bot:780}));}},
 dia:{line:'Where does it live?',panels:[
  {pic:{f:[['alex','happy'],['leo','excited']],p:AH('dolphin','ocean')},lines:[['alex','Where does a dolphin live?'],['leo','It lives in the ocean.']]},
  {pic:{f:[['zoe','happy'],['leo','happy']],p:AH('monkey','forest')},lines:[['zoe','Where do monkeys live?'],['leo','They live in forests.']]}]},
 prac:{line:'Where does it live? Say it!',h:450,items:[{p:AH('camel','desert')},{p:AH('polar bear','the Arctic')},{p:AH('zebra','grassland')}],pills:["It lives in ___."]},
 game:{name:'Animal Homes',line:'Say where it lives, then tap.',ask:'Where does it live?',done:'Every animal is home!',w:230,h:460,fs:20,
  rounds:[['dolphin','ocean','the ocean'],['camel','desert','the desert'],['polar bear','the Arctic','the Arctic'],['parrot','rainforest','the rainforest'],['deer','forest','the forest'],['zebra','grassland','the grassland']].map(([a,h,n])=>({name:a,before:{comp:[[a,10,10,170],['q',140,140,56]]},after:AH(a,h),say:`It lives in ${n}.`,lab:n}))},
 talk:{line:'Pick an animal. Ask me where it lives!',max:1,strip:["Where does it live?","It lives in ___.","They live in ___."],replies:[['leo','It lives in the ocean!'],['zoe','Good question!']],
  items:['dolphin','camel','polar bear','parrot','deer','zebra','fish','monkey'].map(k=>({k})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Where does a camel live?',items:['forest','ocean','desert','grassland','rainforest','the Arctic','habitat'],pills:["Where does a ___ live? It lives in ___."],badges:['the forest, the ocean','the desert, the grassland','the rainforest, the Arctic, a habitat']},
 skills:['Says the forest, the ocean, the desert, the grassland, the rainforest, the Arctic','Says a habitat','Asks "Where does a ___ live?"','Answers "It lives in ___." / "They live in ___."'],
 notes:{1:{say:'Ask: "Where does a dolphin live?" Point to the sea.',does:'Says "sea", "ocean" or points.'},
  2:{say:'Say each place. A habitat is an animal\'s home. The child says it after you.',goal:'the forest, the ocean, the desert, the grassland, the rainforest, the Arctic, a habitat'},
  4:{say:'Point: "Where does a camel live?" ("It lives in the desert.")'},
  5:{say:'The child says where the animal lives, then taps.'},
  6:{say:'The child picks an animal and asks you "Where does a ___ live?" Answer, then ask about another animal. Try plurals: "Where do zebras live?"',tips:['One animal = "It lives". Many = "They live".']}},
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
