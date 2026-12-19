// SEARCH: An interactive online English lesson for young children (Book 3): spelling short words, cat, pen, bag, cup, hat, bus, sun, letter names, How do you spell cat? It's C-A-T., a Spelling Builder game where each card opens only after the child spells the word, an ask-how-to-spell chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 8 Lesson 4 "How Do You Spell It?" (Jaypee's manuscript, 2026-12-19). Three-letter words the child already knows; days of the week are an optional extra.
const SPL=(k,show)=>({html:()=>B3B.spell(k,show)});
const SP={id:'b3u8l4',title:"How Do You Spell It?",num:4,
 goal:"How do you spell cat? / It's C-A-T.",frames:["How do you spell ___?","It's ___."],
 words:['cat','pen','bag','cup','hat','bus'].map(k=>({k,p:SPL(k,1)})),
 s1:{line:'Zoe and Leo play a spelling game!',bub:[['zoe','How do you spell cat?',300,170],['leo','C-A-T!',1300,170]],
  draw:add=>{add(`<div style="position:absolute;left:470px;top:210px;width:660px;height:480px">${B3B.spell('cat',1).replace('<svg','<svg width="660" height="480"')}</div>`);add(figB('zoe',60,420,{bot:780}));add(figB('leo',1340,420,{bot:780}));}},
 dia:{line:"How do you spell cat? It's C-A-T.",panels:[
  {pic:{f:[['zoe','happy'],['leo','happy']],p:SPL('cat',1)},lines:[['zoe','How do you spell cat?'],['leo','C-A-T.']]},
  {pic:{f:[['zoe','excited'],['leo','happy']],p:SPL('pen',1)},lines:[['zoe','Great! Now spell pen.'],['leo','P-E-N.']]}]},
 prac:{line:'How do you spell it?',h:450,items:[{p:SPL('bag')},{p:SPL('cup')},{p:SPL('hat')}],pills:["How do you spell ___?","It's ___."]},
 game:{name:'Spelling Builder',line:'Say the word and the letters, then tap.',ask:'How do you spell it?',done:'Super speller!',w:350,h:460,fs:30,
  rounds:['bus','sun','cup','hat'].map(k=>({name:k,before:SPL(k),after:SPL(k,1),say:`${k}: ${k.toUpperCase().split('').join('-')}`,lab:k.toUpperCase().split('').join('-')}))},
 talk:{line:'Ask me how to spell a word! Then spell one for me.',max:1,strip:["How do you spell ___?","It's ___."],replies:[['zoe','Great spelling!'],['leo','Now you spell one!']],
  items:['cat','pen','bag','cup','hat','bus'].map(k=>({k,p:SPL(k)})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Point to a word. How do you spell it?',items:['cat','pen','bag','cup','hat','bus'],pills:["How do you spell ___?","It's ___."],badges:['letter names','How do you spell ___?']},
 skills:['Asks "How do you spell ___?"','Says the letter names in a short word','Spells a short word with help','Spells a short word alone'],
 notes:{1:{say:'Point to the cat: "What\'s this? How do you spell cat?"',does:'Says the word or a letter.'},
  2:{say:'Point to each letter and say its name. The child says it after you. Then the whole word.',goal:'cat, pen, bag, cup, hat, bus'},
  4:{say:'Point: "How do you spell bag?" Say the letters together and point to each empty box.'},
  5:{say:'The child says the word, then the letters. Tap to show the letters. Praise effort, not speed.'},
  6:{say:'The child asks you "How do you spell ___?" and you spell it. Then the child spells another word for you.',tips:['Days of the week are an extra for fast learners only.']}},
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
