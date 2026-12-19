// SEARCH: An interactive online English lesson for young children (Book 3): school supplies posters, paintbrushes, glue sticks, sharpeners, magazines, plurals, What was on the desk? There were some pencils on the desk., a Sort It game where each card opens only after the child says the sentence, a describe-the-classroom chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 8 Lesson 2 "School Supplies" (Jaypee's manuscript, 2026-12-19). scissors left out (taught in Book 3 Unit 4); pencils and markers are review. The model asks "What was on the desk?" (not "What can you see?") so the answer matches "There were". "Were there any ___?" waits for Lesson 3.
const ON=(l,o)=>({html:()=>B3B.on(l,o)});
const ONH=(l,o,x,y,w)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w}px">${B3B.on(l,o)}</div>`;
const SP={id:'b3u8l2',title:"School Supplies",num:2,
 goal:"There were some pencils on the desk.",frames:["What was on the ___?","There were some ___ on the ___."],
 words:[{k:'posters'},{k:'paintbrushes'},{k:'glue sticks'},{k:'sharpeners'},{k:'magazines'}],review:[{k:'pencils'},{k:'markers'},{k:'wall'},{k:'desk'},{k:'bookshelf'}],
 s1:{line:"Yesterday's art room! What was on the desk?",bub:[['leo','What was on the desk?',300,170],['zoe','There were some pencils!',980,170]],
  draw:add=>{add(`<div style="position:absolute;left:290px;top:230px;width:1020px;height:450px;background:#FFF4E6;border:6px solid #1A1A1A;border-radius:18px"></div>`);
   add(ONH('wall','posters',310,250,420)+ONH('desk','pencils',600,250,420)+ONH('bookshelf','magazines',880,250,420));add(figB('leo',40,420,{bot:780}));add(figB('zoe',1360,420,{bot:780}));}},
 dia:{line:'There were some pencils on the desk.',panels:[
  {pic:{f:[['leo','happy'],['zoe','happy']],p:ON('desk','pencils')},lines:[['leo','What was on the desk?'],['zoe','There were some pencils on the desk.']]},
  {pic:{f:[['leo','happy'],['zoe','happy']],p:ON('bookshelf','magazines')},lines:[['leo','And on the bookshelf?'],['zoe','There were some magazines.']]}]},
 prac:{line:'What was there?',h:450,items:[{p:ON('table','paintbrushes')},{p:ON('wall','posters')},{p:ON('desk','glue sticks')}],pills:["There were some ___ on the ___."]},
 game:{name:'Sort It',line:'Say the sentence, then tap.',ask:'What was there?',done:'Great describing!',w:350,h:460,fs:20,
  rounds:[['sharpeners','desk'],['paintbrushes','table'],['magazines','bookshelf'],['glue sticks','table']].map(([o,l])=>({name:o,before:{comp:[[l,0,60,140],[o,60,0,140],['q',150,150,50]]},after:ON(l,o),say:`There were some ${o} on the ${l}.`,lab:`${o} on the ${l}`}))},
 talk:{line:'Pick a picture. What was there?',max:1,strip:["There were some ___ on the ___."],replies:[['zoe','Yes! Good!'],['leo','Cool!']],
  items:[['posters','wall'],['paintbrushes','desk'],['glue sticks','bookshelf'],['sharpeners','table'],['magazines','desk'],['markers','table']].map(([o,l])=>({k:o,p:ON(l,o)})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:300})},
 recap:{ask:'Point to a picture. What was there?',items:['posters','paintbrushes','glue sticks','sharpeners','magazines'],pills:["There were some ___ on the ___."],badges:['5 school things','There were some ___.']},
 skills:['Says posters, paintbrushes, glue sticks, sharpeners, magazines','Says plural words','Says "There were some ___ on the ___."','Answers "What was on the ___?"'],
 notes:{1:{say:'Say: "This is yesterday\'s art room. What was on the desk?"',does:'Names a thing.'},
  2:{say:'Point and say each word. Hold up fingers: one poster, three posters. The small cards are review.',goal:'posters, paintbrushes, glue sticks, sharpeners, magazines'},
  4:{say:'Point: "What was on the table?" ("There were some paintbrushes on the table.") Half a sentence is fine to start.'},
  5:{say:'The child says the sentence for the card, then taps.'},
  6:{say:'The child picks a picture and says one sentence. Then you ask: "What was on the ___?"',tips:['The question "Were there any ___?" comes in the next lesson.']}},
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
