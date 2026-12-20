// SEARCH: An interactive online English lesson for children (Book 4): past tense played, watched, visited, walked, cooked, listened, helped, studied, What did you do yesterday? I played basketball. I watched a movie. Did you have fun? Yes, I did., a Yesterday Cards game where each card opens only after the child says the sentence, a tell-me-about-yesterday chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 2 Lesson 1 "Yesterday Was Fun!" (Jaypee's Book 4 manuscript, 2026-12-20). First past-tense verbs (Book 3 only had was/were). "I played soccer" -> "I played basketball" (soccer is Book 1). The small grey calendar on each picture = yesterday.
const P=B4.past;
const SP={id:'b4u2l1',title:"Yesterday Was Fun!",num:1,
 goal:"What did you do yesterday? / I played basketball.",frames:["What did you do yesterday?","I played ___.","I watched ___.","Did you have fun?","Yes, I did."],
 words:[{k:'played',p:P('basketball')},{k:'watched',p:P('watch TV')},{k:'visited',p:P('visit')},{k:'walked',p:P('footprints')},{k:'cooked',p:P('make food')},{k:'listened',p:P('headphones')},{k:'helped',p:P('a_carry')},{k:'studied',p:P('do homework')}],
 s1:{line:'Leo had a busy day yesterday! What did he do?',bub:[['isla','What did you do yesterday?',240,170],['leo','I played basketball!',1000,170]],
  draw:add=>{add(prop('yesterday',330,270,300)+prop('basketball',650,270,300)+prop('watch TV',970,270,300));add(figB('isla',40,420,{bot:780}));add(figB('leo',1340,420,{bot:780}));}},
 dia:{line:'What did you do yesterday?',panels:[
  {pic:{f:[['isla','happy'],['leo','excited']],p:P('basketball')},lines:[['isla','What did you do yesterday?'],['leo','I played basketball.']]},
  {pic:{f:[['isla','happy'],['leo','happy']],p:P('watch TV')},lines:[['leo','Then I watched a movie.'],['isla','Did you have fun?'],['leo','Yes, I did!']]}]},
 prac:{line:'This was yesterday. Say it!',h:450,items:[{p:P('make food'),t:'cook dinner'},{p:P('a_carry'),t:'help my dad'},{p:P('headphones'),t:'listen to music'}],pills:["I ___ed yesterday.","I cooked dinner. / I helped my dad."]},
 game:{name:'Yesterday Cards',line:'Say the sentence, then tap.',ask:'What did you do yesterday?',done:'What a busy day!',w:230,h:460,fs:20,
  rounds:[['leo','visit','I visited my grandma.'],['zoe','footprints','I walked to the park.'],['isla','make food','I cooked dinner.'],['alex','headphones','I listened to music.'],['leo','do homework','I studied English.'],['zoe','watch TV','I watched a movie.']].map(([c,k,say])=>({name:c+k,before:{comp:[[k,10,10,150],['yesterday',128,128,72],['q',4,140,56]]},after:{f:[[c,'excited']],p:P(k)},say,lab:say}))},
 talk:{line:'Tell me about yesterday! Pick two things.',max:2,strip:["Yesterday, I ___.","Did you have fun?","Yes, I did."],replies:[['leo','Did you have fun?'],['isla','Me too!']],
  items:[{k:'played',p:'basketball'},{k:'watched',p:'watch TV'},{k:'visited',p:'visit'},{k:'walked',p:'footprints'},{k:'cooked',p:'make food'},{k:'listened',p:'headphones'},{k:'helped',p:'a_carry'},{k:'studied',p:'do homework'}]},
 recap:{ask:'What did you do yesterday?',items:['played','watched','visited','walked','cooked','listened','helped','studied'],pills:["I played ___. / I watched ___."],badges:['8 past words (-ed)','What did you do yesterday?']},
 skills:['Says the 8 past words','Asks "What did you do yesterday?"','Says "I ___ed ___." (two things)','Answers "Did you have fun?" with "Yes, I did."'],
 notes:{1:{say:'Point to the grey calendar: "This is yesterday." Ask: "What did Leo do yesterday?"',does:'Says a word: "basketball".'},
  2:{say:'Say each word and show the -ed ending with your hand. The child says it after you. "play, played".',goal:'played, watched, visited, walked, cooked, listened, helped, studied'},
  4:{say:'Point: "What did you do yesterday?" ("I cooked dinner.") Give the -ed word if needed.'},
  5:{say:'The child says the sentence for the card, then taps.'},
  6:{say:'The child picks two pictures and says two things they did. Ask "Did you have fun?" Then the child asks you.',tips:['Pretend answers are fine. No questions about home life.']}},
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
