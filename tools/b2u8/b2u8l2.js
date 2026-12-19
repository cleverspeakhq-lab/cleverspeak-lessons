// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): favorite and review English, art, math, music, What is your favorite class? My favorite class is ___., each friend chooses a favorite class, a Class Choice game where each choice shows only after the child says the sentence, a favorites chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 8 Lesson 2 "My Favorite Class" (Jaypee's manuscript, 2026-12-19). No "because" (Revision 1 exclusions).
const SUBJ=['English','art','math','music'];
const CHO=(a,b)=>({comp:[[a,0,40,96],[b,104,40,96]]});
const SP={id:'b2u8l2',title:"My Favorite Class",num:2,
 goal:'What is your favorite class? / My favorite class is art.',frames:['What is your favorite class?','My favorite class is ___.'],
 words:[{k:'favorite',p:'heart'}],review:SUBJ.map(k=>({k})),
 s1:{line:'Which class might each friend choose?',bub:[['isla','Hmm…',90,200]],
  draw:add=>{[['isla',60,'art'],['alex',450,'math'],['leo',840,'music'],['zoe',1230,'English']].forEach(([c,x,k])=>{add(figB(c,x,420,{bot:740}));add(thought(k,x+200,190,150));});}},
 dia:{line:'My favorite class is art.',panels:[
  {pic:{f:[['zoe','happy'],['isla','excited']],p:'art'},lines:[['zoe','What is your favorite class?'],['isla','My favorite class is art.']]},
  {pic:{f:[['alex','happy'],['leo','excited']],p:'math'},lines:[['alex','What is your favorite class?'],['leo','My favorite class is math.']]}]},
 prac:{line:'Choose for the friend. My favorite class is…',items:[{p:{f:[['alex','happy']],p:CHO('music','art')}},{p:{f:[['zoe','happy']],p:CHO('English','math')}},{p:{f:[['isla','happy']],p:CHO('art','music')}}],pills:['My favorite class is ___.']},
 game:{name:'Class Choice',line:'Class Choice! Say it, then tap.',ask:'What is your favorite class?',done:'Everyone has a favorite!',
  rounds:[['leo','music'],['zoe','English'],['alex','math'],['isla','art']].map(([c,k])=>({name:CH[c]?CH[c].name:c,before:{f:[[c,'happy']],p:CHO(k,SUBJ[(SUBJ.indexOf(k)+1)%4])},after:{f:[[c,'excited']],p:k},say:`My favorite class is ${k}.`,lab:k.charAt(0).toUpperCase()+k.slice(1)+'!'}))},
 talk:{line:'What is your favorite class? Ask and answer!',figs:['zoe','leo'],max:1,ch:240,strip:['What is your favorite class?','My favorite class is ___.'],items:SUBJ.map(k=>({k})),replies:[['zoe','Me too!'],['leo','What is your favorite class?']]},
 recap:{ask:'What is your favorite class?',items:SUBJ.concat(['favorite']),pills:['My favorite class is ___.'],badges:['favorite','My favorite class…']},
 skills:['Says the word favorite','Asks "What is your favorite class?"','Says "My favorite class is ___."'],
 notes:{1:{say:'Ask: "Which class might each friend choose?" Point to the thought bubbles. Different choices are fine.'},
  2:{say:'Point to the heart: "favorite" = the one you like best. Then the four classes: "What is this?"',goal:'favorite (+ English, art, math, music)'},
  4:{say:'Point to a friend and the two classes. The child chooses for the friend: "My favorite class is music." Either one is right.'},
  5:{say:'"What is your favorite class?" The child answers for the friend: "My favorite class is music." and only then taps. Any choice the child says is fine; praise the full sentence.'},
  6:{say:'Ask "What is your favorite class?" A real or pretend answer is fine. No "why". Then the child asks you.'}},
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
