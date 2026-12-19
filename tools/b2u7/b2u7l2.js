// SEARCH: An interactive online English lesson for young children (Book 2, Beginner Plus): go home, watch TV, do homework, eat dinner, take a bath, What do you do after school? I ___ after school., Alex's afternoon, an After School Route game where Alex moves only after the child says the next activity, an after-school chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 2 Unit 7 Lesson 2 "After School" (Jaypee's manuscript, 2026-12-19). play -> watch TV, read -> take a bath (play: Book 2 Unit 1 + Unit 5; reading: Unit 5 Lesson 1).
const AF=['go home','watch TV','do homework','eat dinner','take a bath'];
const SP={id:'b2u7l2',title:"After School",num:2,
 goal:'What do you do after school? / I go home after school.',frames:['What do you do after school?','I ___ after school.'],
 words:AF.map(k=>({k})),
 s1:{line:'School is finished! What might Alex do next?',bub:[['alex','Bye!',90,220]],
  draw:add=>{add(prop('go to school',90,330,260,{h:260})+figB('alex',380,460,{bot:740}));['go home','watch TV','do homework','eat dinner'].forEach((k,i)=>add(thought(k,700+i*210,250,170)));}},
 dia:{line:'I go home after school.',panels:[
  {pic:{f:[['zoe','happy'],['alex','happy']],p:'go home'},lines:[['zoe','What do you do after school?'],['alex','I go home after school.']]},
  {pic:{f:[['leo','happy'],['alex','tired']],p:'do homework'},lines:[['leo','What do you do after school?'],['alex','I do homework after school.']]}]},
 prac:{line:'What do you do after school?',items:[{p:{f:[['isla','happy']],p:'watch TV'}},{p:{f:[['leo','happy']],p:'eat dinner'}},{p:{f:[['zoe','happy']],p:'take a bath'}}],pills:['I ___ after school.']},
 game:{name:'After School Route',line:'After School Route! Say it, then tap.',ask:'What does Alex do next?',done:'What a nice afternoon!',
  rounds:['go home','watch TV','do homework','eat dinner'].map((k,i)=>({name:String(i+1),before:k,after:{f:[['alex','excited']],p:k},say:`I ${k} after school.`,lab:`I ${k}.`}))},
 talk:{line:'Choose two things for a friend. Tell me!',figs:['alex','isla'],max:2,ch:240,strip:['What do you do after school?','I ___ after school.'],items:AF.map(k=>({k})),replies:[['isla','What do you do after school?'],['alex','Me too!']]},
 recap:{ask:'What do you do after school? Tell me two things.',items:AF,pills:['I ___ after school.'],badges:['5 after-school actions','I ___ after school.']},
 skills:['Says go home, watch TV, do homework, eat dinner, take a bath','Asks "What do you do after school?"','Says "I ___ after school." (two activities)'],
 notes:{1:{say:'Ask: "School is finished. What might Alex do next?" Point to the thought bubbles.'},
  5:{say:'"What does Alex do next?" The child says "I go home after school." (as Alex) and only then taps. Alex moves along.'},
  6:{say:'Ask "What do you do after school?" The child chooses two pictures for Alex or a pretend friend. Any order is fine. Then the child asks you.'}},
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
