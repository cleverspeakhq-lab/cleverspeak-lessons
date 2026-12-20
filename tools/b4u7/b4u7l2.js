// SEARCH: An interactive online English lesson for children (Book 4): getting ready decorate, invite friends, blow up balloons, wrap presents, make a banner, We need to decorate. I can make the banner. Please bring the balloons. Let's get ready., a Party Planner game where each card opens only after the child says the job, a preparation-plan chat, a recap and a goodbye slide, with a student screen and a floating teacher panel.
// Book 4 Unit 7 Lesson 2 "Getting Ready" (Jaypee's Book 4 Units 5-8 manuscript, 2026-12-20). prepare, bring, invitation (Book 4 Unit 3) and practice (Book 4 Unit 1) are review; new: decorate, invite friends, blow up balloons, wrap presents, make a banner, "We need to ___."
const SP={id:'b4u7l2',title:"Getting Ready",num:2,
 goal:"We need to decorate. / Please bring the balloons.",frames:["We need to ___.","I can ___.","Please bring ___.","Let's get ready."],
 words:[{k:'decorate'},{k:'invite friends'},{k:'blow up balloons'},{k:'wrap presents'},{k:'make a banner'}],review:[{k:'prepare'},{k:'bring'},{k:'practice'}],
 s1:{line:'Festival tomorrow! What do we need to do?',bub:[['isla',"Let's get ready!",300,170],['leo','We need to decorate!',1020,170]],
  draw:add=>{add(prop('get ready',330,270,300)+prop('decorate',650,270,300)+prop('blow up balloons',970,270,300));add(figB('isla',40,420,{bot:780}));add(figB('leo',1340,420,{bot:780}));}},
 dia:{line:'We need to decorate.',fs:32,panels:[
  {pic:{f:[['isla','happy'],['leo','excited']],p:'decorate'},lines:[['isla',"Let's get ready."],['leo','We need to decorate.'],['isla','I can make the banner.']]},
  {pic:{f:[['zoe','happy'],['alex','happy']],p:'blow up balloons'},lines:[['zoe','Please bring the balloons.'],['alex','OK! I can blow up the balloons.']]}]},
 prac:{line:'What does each friend need to do?',h:450,items:[{p:{f:[['zoe','happy']],p:'wrap presents'},t:'Zoe'},{p:{f:[['alex','happy']],p:'invite friends'},t:'Alex'},{p:{f:[['leo','happy']],p:'make a banner'},t:'Leo'}],pills:["She needs to ___.","He can ___."]},
 game:{name:'Party Planner',line:'Say the job, then tap.',ask:'What do we need to do?',done:"We're ready!",w:270,h:460,fs:18,
  rounds:[['isla','decorate','We need to decorate.'],['alex','invite friends','I can invite friends.'],['zoe','blow up balloons','Please bring the balloons.'],['leo','wrap presents','We need to wrap presents.'],['isla','make a banner','I can make a banner.']].map(([c,k,say])=>({name:k,before:{comp:[[k,10,10,170],['q',140,140,56]]},after:{f:[[c,'excited']],p:k},say,lab:say,reply:'Great! Let\'s get ready!',rc:c}))},
 talk:{line:'Make a plan! Pick three jobs.',max:3,strip:["We need to ___.","I can ___.","Please bring ___."],replies:[['zoe','What do we need to do?'],['isla','Great plan! Let\'s get ready!']],
  items:[{k:'decorate'},{k:'invite friends',t:'invite friends'},{k:'blow up balloons',t:'balloons'},{k:'wrap presents',t:'presents'},{k:'make a banner',t:'a banner'},{k:'cake',t:'make a cake'},{k:'snacks'},{k:'music'}]},
 recap:{ask:'What do we need to do for the party?',items:['decorate','invite friends','blow up balloons','wrap presents','make a banner'],pills:["We need to ___. / Please bring ___."],badges:['decorate, invite friends','balloons, presents, a banner']},
 skills:['Says the 5 party jobs','Says "We need to ___."','Says "I can ___." / "Please bring ___."','Explains a plan with three jobs'],
 notes:{1:{say:'Ask: "What do they need to do?" Point to the checklist.',does:'Says "balloons" or "decorate".'},
  2:{say:'Act each job: hang things up (decorate), blow (balloons), wrap. The small cards are old words: prepare, bring, practice.',goal:'decorate, invite friends, blow up balloons, wrap presents, make a banner'},
  4:{say:'Point to each friend: "What does she need to do?"'},
  5:{say:'The child says the job, then taps. A friend says "Let\'s get ready!"'},
  6:{say:'The child picks three jobs and tells the plan with "We need to". Ask "Who can do it?"',tips:['Three jobs is the goal.']}},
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
