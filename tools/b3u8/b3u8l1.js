// SEARCH: An interactive online English lesson for young children (Book 3): classroom things folder, globe, tablet, dictionary, calculator, stapler, on the table, on the bookshelf, Where was the globe? It was on the table., a Find It game where each card opens only after the child says where it was, an ask-where-it-was chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 8 Lesson 1 "Where Was It?" (Jaypee's manuscript, 2026-12-19). lunchbox and water bottle were taught in Book 2 Unit 2, so they are swapped for globe and tablet.
const ON=(l,o,x)=>({html:()=>B3B.on(l,o,x)});
const ONH=(l,o,x,y,w)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w}px">${B3B.on(l,o)}</div>`;
const SP={id:'b3u8l1',title:"Where Was It?",num:1,
 goal:"Where was the globe? / It was on the table.",frames:["Where was the ___?","It was on the ___."],
 words:[{k:'folder'},{k:'globe'},{k:'tablet'},{k:'dictionary'},{k:'calculator'},{k:'stapler'}],review:[{k:'table'},{k:'bookshelf'},{k:'desk'},{k:'chair'}],
 s1:{line:"Yesterday's classroom photo! Where was the globe?",bub:[['isla','Where was the globe?',300,170],['alex','It was on the table.',1130,170,300]],
  draw:add=>{add(`<div style="position:absolute;left:290px;top:230px;width:1020px;height:450px;background:#FFF4E6;border:6px solid #1A1A1A;border-radius:18px"></div>`);
   add(ONH('bookshelf','folder',310,250,420)+ONH('table','globe',600,250,420)+ONH('desk','tablet',880,250,420));add(figB('isla',40,420,{bot:780}));add(figB('alex',1360,420,{bot:780}));}},
 dia:{line:'Where was the globe? It was on the table.',panels:[
  {pic:{f:[['isla','happy'],['alex','happy']],p:ON('table','globe')},lines:[['isla','Where was the globe?'],['alex','It was on the table.']]},
  {pic:{f:[['isla','happy'],['alex','happy']],p:ON('bookshelf','folder')},lines:[['isla','And the folder?'],['alex','It was on the bookshelf.']]}]},
 prac:{line:'Where was it?',h:450,items:[{p:ON('desk','tablet'),t:'tablet'},{p:ON('bookshelf','dictionary'),t:'dictionary'},{p:ON('chair','calculator'),t:'calculator'}],pills:["Where was the ___?","It was on the ___."]},
 game:{name:'Find It',line:'Say where it was, then tap.',ask:'Where was it?',done:'You found everything!',w:350,h:460,fs:22,
  rounds:[['stapler','desk'],['globe','bookshelf'],['folder','chair'],['calculator','table']].map(([o,l])=>({name:o,before:{comp:[[o,10,10,170],['q',140,140,56]]},after:ON(l,o),say:`It was on the ${l}.`,lab:`It was on the ${l}.`}))},
 talk:{line:'Ask me! Where was it?',max:1,strip:["Where was the ___?","It was on the ___."],replies:[['alex','It was on the desk.'],['isla','Your turn!']],
  items:[['folder','table'],['globe','desk'],['tablet','bookshelf'],['dictionary','table'],['calculator','chair'],['stapler','bookshelf']].map(([o,l])=>({k:o,p:ON(l,o)})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Point to a thing. Where was it?',items:['folder','globe','tablet','dictionary','calculator','stapler'],pills:["Where was the ___?","It was on the ___."],badges:['6 classroom things','It was on the ___.']},
 skills:['Says folder, globe, tablet, dictionary, calculator, stapler','Asks "Where was the ___?"','Says "It was on the ___."','Says table, bookshelf, desk, chair'],
 notes:{1:{say:'Say: "This is yesterday\'s photo. Where was the globe?"',does:'Points or names a thing.'},
  2:{say:'Point and say each thing; the child says it after you. The small cards (table, bookshelf, desk, chair) are review.',goal:'folder, globe, tablet, dictionary, calculator, stapler'},
  4:{say:'Point: "Where was the tablet?" ("It was on the desk.")'},
  5:{say:'Ask "Where was it?" The child guesses with "It was on the ___.", then taps to see. Any guess is fine; say the right one together.'},
  6:{say:'The child asks you "Where was the ___?" You answer from the pictures. Then swap roles.',tips:['Was is the only new form. No other past words needed.']}},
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
