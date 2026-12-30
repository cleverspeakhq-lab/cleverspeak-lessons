// SEARCH: An interactive online English lesson for young children (Book 3): Were there any rulers on the desk? Yes, there were. No, there weren't., review school supplies, table, computer, wall, bookshelf, desk, chair, a Yes or No? game where each card opens only after the child answers, an ask-about-the-classroom chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 3 Unit 8 Lesson 3 "Were There Any?" (Jaypee's manuscript, 2026-12-19). All supplies are review; the new step is the question and the two short answers.
const ON=(l,o,no)=>({html:()=>B3B.on(l,o,{no})});
const ONH=(l,o,x,y,w)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w}px">${B3B.on(l,o)}</div>`;
const CLASS=(x,y)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:1020px;height:450px;background:#FFF4E6;border:6px solid #1A1A1A;border-radius:18px"></div>`+ONH('desk','pens',x+20,y+20,330)+ONH('table','books',x+345,y+20,330)+ONH('bookshelf','magazines',x+670,y+20,330)+
  `<div style="position:absolute;left:${x+180}px;top:${y+330}px;display:flex;gap:30px">${['computer','chair','paintbrushes'].map(k=>`<div style="width:110px;height:110px">${B2.svg(k)}</div>`).join('')}</div>`;
const SP={id:'b3u8l3',title:"Were There Any?",num:3,
 goal:"Were there any pens? / Yes, there were.",frames:["Were there any ___?","Yes, there were.","No, there weren't."],
 words:[{k:'Yes, there were.',p:'ready'},{k:"No, there weren't.",p:'no'}],review:[{k:'rulers'},{k:'pens'},{k:'books'},{k:'markers'},{k:'computer'},{k:'wall'},{k:'chair'}],
 s1:{line:"Yesterday's classroom! Were there any pens?",bub:[['isla','Were there any rulers?',300,170],['alex',"No, there weren't.",1150,170,280]],
  draw:add=>{add(CLASS(290,230));add(figB('isla',40,420,{bot:780}));add(figB('alex',1360,420,{bot:780}));}},
 dia:{line:"Were there any pens? Yes, there were.",panels:[
  {pic:{f:[['isla','happy'],['alex','happy']],p:ON('desk','rulers',1)},lines:[['isla','Were there any rulers on the desk?'],['alex',"No, there weren't."]]},
  {pic:{f:[['isla','happy'],['alex','happy']],p:ON('desk','pens')},lines:[['isla','Were there any pens?'],['alex','Yes, there were.','excited']]}]},
 prac:{line:'Yes or no?',h:450,items:[{p:ON('table','books'),t:'books?'},{p:ON('chair','markers',1),t:'markers?'},{p:ON('bookshelf','magazines'),t:'magazines?'}],pills:["Were there any ___?","Yes, there were. / No, there weren't."]},
 game:{name:'Yes or No?',line:'Answer, then tap.',ask:'Were there any ___?',done:'Super answers!',w:350,h:460,fs:22,
  rounds:[['pens','desk',0],['rulers','table',1],['books','bookshelf',0],['markers','chair',1]].map(([o,l,no])=>({name:`Any ${o}?`,before:{comp:[[l,0,60,140],[o,100,0,100],['q',150,110,46]]},after:ON(l,o,no),say:no?"No, there weren't.":'Yes, there were.',lab:`Any ${o}? ${no?"No, there weren't.":'Yes, there were.'}`}))},
 talk:{line:'Ask me two questions about the classroom!',max:1,strip:["Were there any ___?","Yes, there were.","No, there weren't."],replies:[['alex','Yes, there were!'],['isla',"No, there weren't."]],
  items:[],draw:add=>add(CLASS(290,140))},
 recap:{ask:'Ask me: Were there any ___?',items:['rulers','pens','books','markers'],pills:["Were there any ___?","Yes, there were. / No, there weren't."],badges:['Were there any ___?',"Yes, there were. / No, there weren't."]},
 skills:['Asks "Were there any ___?"','Answers "Yes, there were."','Answers "No, there weren\'t."','Names school things and places'],
 notes:{1:{say:'Say: "This is yesterday\'s classroom. Were there any pens?"',does:'Says yes, no or points.'},
  2:{say:'Thumbs up: "Yes, there were." Thumbs down: "No, there weren\'t." The small cards are review.',goal:"Yes, there were. / No, there weren't."},
  4:{say:'Point to each card: "Were there any books?" A red cross means no.'},
  5:{say:'Ask the question on the card. The child guesses yes or no, then taps to check.'},
  6:{say:'The child asks you two questions about the classroom picture. Answer from the picture (yes or no). Then swap.'}},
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
