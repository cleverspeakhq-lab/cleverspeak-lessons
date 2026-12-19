// SEARCH: An interactive online English lesson for young children (Book 3): describing people with tall, short, old, young, strong, weak, man, woman, He's tall. She's short., pretend people in the park, a Picture and Word Match game where each card opens only after the child says the word, a describe-the-park-people chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 5 Lesson 1 "What Do They Look Like?" (Jaypee's manuscript, 2026-12-19). Only made-up park people are described, never real students.
const PARK=a=>bbRoom(a,'#D6F0FF','#A8DC84');
const PK=(list,W,H)=>{const vw=1000,vh=400;return `<svg viewBox="0 0 ${vw} ${vh}" width="${W}" height="${H}" aria-hidden="true">${list.map(([n,x])=>B3B.fb(Object.assign({},B3B.PPL[n]||n,{x,h:(B3B.PPL[n]||n).h*1.75,foot:360}))+(B3B.PPL[n]?`<text x="${x}" y="394" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="34" fill="#16223F">${n}</text>`:'')).join('')}</svg>`;};
const SP={id:'b3u5l1',title:"What Do They Look Like?",num:1,
 goal:"He's tall. / She's short.",frames:["He's ___.","She's ___."],
 words:[{k:'tall'},{k:'short'},{k:'old'},{k:'young'},{k:'strong'},{k:'weak'},{k:'man'},{k:'woman'}],review:[{k:'boy'},{k:'girl'}],
 bg:PARK,
 s1:{line:'People in the park! What can you see?',bub:[['isla','Look at Mark!',250,170],['alex',"He's tall!",1350,170]],bg:PARK,
  draw:add=>{add(`<div style="position:absolute;left:300px;top:250px">${PK([['Mark',120],['Lucy',330],[{h:176,hs:'bald',hair:'#D9D9D9',shirt:'#8E6E53',pants:'#5F6B7A',glasses:'#3A3A3A',beard:'#EDEDED',cane:1},540],['Sam',720],[{h:170,arms:'up',bar:'up',shirt:'#E53935',pants:'#3F3F5A',hair:'#1A1A1A'},890]],1000,400)}</div>`);
   add(figB('isla',40,400,{bot:690}));add(figB('alex',1360,400,{bot:690}));}},
 dia:{line:"He's tall. She's short.",panels:[
  {pic:{f:[['isla','happy'],['alex','happy']],p:'n_Mark'},lines:[['isla',"Look at Mark. He's tall."]]},
  {pic:{f:[['alex','happy'],['isla','happy']],p:'n_Lucy'},lines:[['alex','And Lucy?'],['isla',"She's short."]]}]},
 prac:{line:'Look and say!',h:450,items:[{p:'old'},{p:'strong'},{p:'young'}],pills:["He's ___. / She's ___."]},
 game:{name:'Picture and Word Match',line:'Say the word, then tap.',ask:"What does he or she look like?",done:'You matched them all!',w:230,h:440,fs:26,
  rounds:[['tall',"He's tall."],['short',"She's short."],['old',"He's old."],['young',"He's young."],['strong',"He's strong."],['weak',"He's weak."]].map(([k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:k,say,lab:k}))},
 talk:{line:'Pick a park person. Tell me about them!',max:1,strip:["He's ___.","She's ___.","___ is tall."],replies:[['alex','Yes!'],['zoe','Cool!']],
  items:['Mark','Lucy','Amy','Tom','Sam','Kim'].map(n=>({k:n,p:'p_'+n})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:240})},
 recap:{ask:'Point to a picture. What does he or she look like?',items:['tall','short','old','young','strong','weak'],pills:["He's ___. / She's ___."],badges:['tall, short, old, young, strong, weak',"He's ___. / She's ___."]},
 skills:['Says tall, short, old, young, strong, weak','Says man and woman','Says "He\'s ___." / "She\'s ___."','Describes a pretend person'],
 notes:{1:{say:'Ask: "What can you see in the park?" Point to Mark: "Is he tall?"',does:'Names a word or points.'},
  2:{say:'Point and say each word with a gesture (tall = hand up high, strong = arms up). The child says it after you. Boy and girl are review.',goal:'tall, short, old, young, strong, weak, man, woman'},
  4:{say:'Point to each card: "What does he look like?" ("He\'s old.") Two choices help: "Old or young?"'},
  5:{say:'Point to the card: "What does he look like?" The child says the word or the sentence, then taps.'},
  6:{say:'The child taps a park person and says one thing: "Mark is tall." "He\'s tall." Then ask one more: "Is he old?"',tips:['Talk only about the park people, never about real people\'s bodies.']}},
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
