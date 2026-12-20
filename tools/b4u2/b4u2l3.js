// SEARCH: An interactive online English lesson for children (Book 4): past tense saw, found, heard, met, bought, ate, went, had, Did you see the show? Yes, I did. Did you meet Alex? No, I didn't. What did you see?, a Show Day Questions game where the child asks and each card opens only after the child speaks, an ask-me-about-the-show chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 2 Lesson 3 "Did You See That?" (Jaypee's Book 4 manuscript, 2026-12-20). All new (irregular past and "Did you...?"). The school event is the talent show from Unit 1.
const W8=[['saw','see'],['found','find'],['heard','hear'],['met','meet'],['bought','buy'],['ate','eat'],['went','go'],['had','have']];
const YN=(k,y)=>({comp:[[k,0,0,160],[y?'yes':'no',130,130,66]]});
const SP={id:'b4u2l3',title:"Did You See That?",num:3,
 goal:"Did you see the show? / Yes, I did. / No, I didn't.",frames:["Did you ___?","Yes, I did.","No, I didn't.","What did you see?"],
 words:W8.map(([k,b])=>({k,t:`${b} → ${k}`})),
 s1:{line:'The school show was yesterday! Did you see it?',bub:[['alex','Did you see the show?',300,170],['isla','Yes, I did!',1150,170]],
  draw:add=>{add(prop('show',330,270,300)+prop('do magic tricks',650,270,300)+prop('juggle',970,270,300));add(figB('alex',40,420,{bot:780}));add(figB('isla',1340,420,{bot:780}));}},
 dia:{line:'Did you ___? Yes, I did. / No, I didn\'t.',panels:[
  {pic:{f:[['alex','happy'],['isla','excited']],p:'show'},lines:[['alex','Did you see the show?'],['isla','Yes, I did.'],['alex','What did you see?']]},
  {pic:{f:[['leo','happy'],['zoe','sad']],p:'met'},lines:[['leo','Did you meet Alex?'],['zoe',"No, I didn't."]]}]},
 prac:{line:'Ask and answer: Did you…?',h:450,items:[{p:YN('bought',1),t:'buy a ticket'},{p:YN('ate',0),t:'eat popcorn'},{p:YN('saw',1),t:'see the magic'}],pills:["Did you ___?","Yes, I did. / No, I didn't."]},
 game:{name:'Show Day Questions',line:'Ask the question, then tap.',ask:'Ask your friend: Did you ___?',done:'Great questions!',w:230,h:460,fs:19,
  rounds:[['isla','saw','Did you see the magic?',1],['leo','bought','Did you buy a ticket?',1],['zoe','ate','Did you eat popcorn?',0],['alex','heard','Did you hear the band?',1],['isla','found','Did you find your bag?',0],['leo','met','Did you meet the singer?',1]].map(([c,k,say,y])=>({name:c+k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,y?'excited':'sad']],p:YN(k,y)},say,lab:say,reply:y?'Yes, I did!':"No, I didn't.",rc:c}))},
 talk:{line:'Ask me about the show! Pick a picture.',max:1,strip:["Did you ___?","Yes, I did. / No, I didn't.","What did you see?"],replies:[['isla','Yes, I did!'],['leo',"No, I didn't."]],
  items:W8.map(([k,b])=>({k,t:`${b} → ${k}`})),draw:add=>wordGrid(add,SP.talk.items,{act:'s',on:S.sel[0]||'-',y:140,ch:250,cw:340})},
 recap:{ask:'Did you see the show?',items:W8.map(x=>x[0]),pills:["Did you ___? Yes, I did. / No, I didn't."],badges:['saw, found, heard, met','bought, ate, went, had']},
 skills:['Says the 8 past words','Asks "Did you ___?"','Answers "Yes, I did." / "No, I didn\'t."','Asks "What did you see?" and answers with a detail'],
 notes:{1:{say:'Ask: "Did you see the show?" Point to the stage.',does:'Says "yes" or "Yes, I did."'},
  2:{say:'Say both: "see, saw". The child says the past word. Then mix: "eat?" ("ate").',goal:'saw, found, heard, met, bought, ate, went, had'},
  4:{say:'The child asks you "Did you buy a ticket?" Then you ask. Tick = "Yes, I did." Cross = "No, I didn\'t."'},
  5:{say:'The child ASKS the question for the card, then taps. The friend answers. Note: in a question we say "Did you see…?", not "Did you saw…?"'},
  6:{say:'The child asks you about the show. Answer with a detail ("Yes, I did. I saw a magic trick!"), then ask back.',tips:['Pretend answers are fine.']}},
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
